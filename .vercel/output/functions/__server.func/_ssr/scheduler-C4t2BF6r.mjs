import { a as daysBetween, d as round2 } from "./money-CxWl_n6J.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scheduler-C4t2BF6r.js
/**
 * Deterministic automation engine.
 *
 * Pure functions only: no I/O, no clock reads except where a `Date` is passed
 * in explicitly. The scheduler runner (`jobs.server.ts`) supplies the data and
 * persists whatever these functions decide, so every automation rule is unit
 * testable and produces the same result however many times a job runs.
 */
var DEFAULT_CHANNELS = {
  bill_reminders: true,
  overdue_alerts: true,
  payment_confirmations: true,
  budget_alerts: true,
  weekly_summary: true,
  security_alerts: true,
};
var DEFAULT_SCHEDULE = {
  notify_bill_reminders: true,
  notify_due_tomorrow: true,
  notify_due_today: true,
  notify_overdue: true,
  notify_payment_recorded: true,
  notify_weekly_summary: false,
  notify_monthly_summary: true,
};
/** Statuses that must never produce a reminder of any kind. */
var NON_REMINDABLE = ["paid", "skipped", "cancelled", "payment_pending"];
/**
 * The wall-clock day, hour and weekday (1 = Monday) in an IANA timezone.
 * Falls back to UTC when the zone is unknown rather than throwing mid-run.
 */
function localTime(timeZone, now) {
  let zone = timeZone;
  let parts;
  try {
    parts = formatParts(zone, now);
  } catch {
    zone = "UTC";
    parts = formatParts(zone, now);
  }
  const get = (t) => parts.find((p) => p.type === t)?.value ?? "";
  const hour = Number(get("hour")) % 24;
  return {
    day: `${get("year")}-${get("month")}-${get("day")}`,
    hour,
    weekday: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday")) + 1 || 1,
  };
}
function formatParts(timeZone, now) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
    weekday: "short",
  }).formatToParts(now);
}
/**
 * Which batches are due for a user right now, in their own timezone. The job
 * runs hourly in UTC; each user only gets work when their local clock reaches
 * the configured hour, so 9 AM means 9 AM where they are.
 */
function slotsFor(local) {
  const slots = [];
  if (local.hour === 9) slots.push("morning");
  if (local.hour === 18) slots.push("evening");
  if (local.hour === 9 && local.weekday === 1) slots.push("weekly");
  return slots;
}
/** Money for notification copy. Pure: no dependency on the UI's active locale. */
function money(amount, currency = "INR") {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}
/**
 * Reminders for a single instalment.
 *
 * - settled or in-flight instalments never generate anything;
 * - the lead reminder uses the bill's own `reminder_days_before` window;
 * - "due tomorrow" is an evening heads-up, everything else runs in the morning;
 * - each dedupe key is stable, so re-running the job creates nothing new.
 */
function occurrenceDrafts(occurrence, ctx) {
  const status = occurrence.status;
  if (NON_REMINDABLE.includes(status)) return [];
  if (occurrence.bill_active === false) return [];
  const label = money(
    round2(Number(occurrence.actual_amount ?? occurrence.expected_amount)),
    ctx.currency ?? "INR",
  );
  const days = daysBetween(ctx.today, occurrence.scheduled_date);
  const lead = Math.max(0, Math.floor(occurrence.reminder_days_before ?? 3));
  const base = { billId: occurrence.bill_id };
  if (days < 0) {
    if (ctx.slot !== "morning") return [];
    if (!ctx.channels.overdue_alerts || !ctx.schedule.notify_overdue) return [];
    const late = Math.abs(days);
    return [
      {
        ...base,
        type: "bill_overdue",
        title: `${occurrence.title} is overdue`,
        body: `${occurrence.title} of ${label} was due ${late} day${late === 1 ? "" : "s"} ago and is still unpaid.`,
        dedupeKey: `bill_overdue:${occurrence.id}`,
      },
    ];
  }
  if (days === 0) {
    if (ctx.slot !== "morning") return [];
    if (!ctx.channels.bill_reminders || !ctx.schedule.notify_due_today) return [];
    return [
      {
        ...base,
        type: "bill_due",
        title: `${occurrence.title} is due today`,
        body: `${occurrence.title} of ${label} is due today.`,
        dedupeKey: `bill_due_today:${occurrence.id}`,
      },
    ];
  }
  if (days === 1) {
    if (ctx.slot !== "evening") return [];
    if (!ctx.channels.bill_reminders || !ctx.schedule.notify_due_tomorrow) return [];
    return [
      {
        ...base,
        type: "bill_due",
        title: `${occurrence.title} is due tomorrow`,
        body: `${occurrence.title} of ${label} is due tomorrow.`,
        dedupeKey: `bill_due_1:${occurrence.id}`,
      },
    ];
  }
  if (ctx.slot === "morning" && lead > 1 && days === lead) {
    if (!ctx.channels.bill_reminders || !ctx.schedule.notify_bill_reminders) return [];
    return [
      {
        ...base,
        type: "bill_due",
        title: `${occurrence.title} is due in ${days} days`,
        body: `${occurrence.title} of ${label} is due on ${occurrence.scheduled_date}.`,
        dedupeKey: `bill_due_${days}:${occurrence.id}`,
      },
    ];
  }
  return [];
}
/** Reminders for a whole schedule, ordered by due date. */
function reminderDrafts(occurrences, ctx) {
  return [...occurrences]
    .sort((a, b) => a.scheduled_date.localeCompare(b.scheduled_date))
    .flatMap((occurrence) => occurrenceDrafts(occurrence, ctx));
}
/**
 * At most one warning and one exceeded alert per budget cycle.
 *
 * The cycle start is part of the dedupe key, so the next cycle starts clean
 * while the current one never repeats an alert as spending climbs.
 */
function budgetAlertDrafts(budget, ctx) {
  if (ctx.slot !== "morning") return [];
  if (!ctx.channels.budget_alerts) return [];
  if (budget.state !== "active") return [];
  if (!(budget.amount > 0)) return [];
  const used = (budget.spent / budget.amount) * 100;
  const currency = ctx.currency ?? "INR";
  const spent = money(round2(budget.spent), currency);
  const cap = money(round2(budget.amount), currency);
  const pct = Math.round(used);
  if (used >= 100)
    return [
      {
        type: "budget_exceeded",
        budgetId: budget.id,
        title: `${budget.name} budget exceeded`,
        body: `You've spent ${spent} of your ${cap} ${budget.name} budget (${pct}%).`,
        dedupeKey: `budget_exceeded:${budget.id}:${budget.cycleStart}`,
      },
    ];
  if (used >= Math.min(99, Math.max(1, Math.round(budget.warnThreshold))))
    return [
      {
        type: "budget_warning",
        budgetId: budget.id,
        title: `${budget.name} budget at ${pct}%`,
        body: `You've spent ${spent} of your ${cap} ${budget.name} budget.`,
        dedupeKey: `budget_warning:${budget.id}:${budget.cycleStart}`,
      },
    ];
  return [];
}
/**
 * The Monday recap. Built only from real recorded activity — a week with
 * nothing in it produces no notification rather than an empty-looking one.
 */
function weeklySummaryDraft(input, ctx) {
  if (!ctx.channels.weekly_summary)
    return {
      draft: null,
      skipped: true,
      reason: "channel_off",
    };
  if (!ctx.schedule.notify_weekly_summary)
    return {
      draft: null,
      skipped: true,
      reason: "schedule_off",
    };
  if (!(input.transactionCount > 0 && input.income + input.spent + input.billsPaid > 0))
    return {
      draft: null,
      skipped: true,
      reason: "insufficient_data",
    };
  const currency = ctx.currency ?? "INR";
  const lines = [
    `Income ${money(round2(input.income), currency)}`,
    `Spent ${money(round2(input.spent), currency)}`,
    `Bills ${money(round2(input.billsPaid), currency)}`,
    `Upcoming ${money(round2(input.upcoming), currency)}`,
  ];
  if (input.topCategory)
    lines.push(
      `Largest category ${input.topCategory.category} — ${money(round2(input.topCategory.amount), currency)}`,
    );
  return {
    skipped: false,
    draft: {
      type: "weekly_summary",
      title: "Your weekly BillBuddy summary",
      body: lines.join(" · "),
      dedupeKey: `weekly_summary:${input.weekStart}`,
    },
  };
}
/** Stable identifier for one scheduled execution — the idempotency anchor. */
function runKey(now) {
  return `${now.toISOString().slice(0, 13)}:00Z`;
}
/**
 * Transient infrastructure problems are worth another attempt; bad data and
 * rejected constraints are not, and must be recorded instead of retried.
 */
function classifyFailure(error) {
  const message = (error instanceof Error ? error.message : String(error ?? "")).toLowerCase();
  return [
    "timeout",
    "timed out",
    "econnreset",
    "econnrefused",
    "fetch failed",
    "network",
    "socket hang up",
    "503",
    "502",
    "504",
    "too many connections",
    "deadlock",
    "could not serialize",
  ].some((needle) => message.includes(needle))
    ? "retryable"
    : "permanent";
}
/** A duplicate insert is a success for an idempotent job, never an error. */
function isDuplicateKey(error) {
  if (!error) return false;
  const record = error;
  if (record.code === "23505") return true;
  const message =
    error instanceof Error
      ? error.message
      : [record.message, record.code, record.details].filter(Boolean).join(" ");
  return /duplicate key|23505|already exists/i.test(message);
}
//#endregion
export {
  DEFAULT_CHANNELS,
  DEFAULT_SCHEDULE,
  budgetAlertDrafts,
  classifyFailure,
  isDuplicateKey,
  localTime,
  reminderDrafts,
  runKey,
  slotsFor,
  weeklySummaryDraft,
};
