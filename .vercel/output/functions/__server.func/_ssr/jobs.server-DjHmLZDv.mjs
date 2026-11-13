import {
  d as round2,
  n as addDays,
  p as spendingByCategory,
  r as addMonthsClamped,
} from "./money-CxWl_n6J.mjs";
import {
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
} from "./scheduler-C4t2BF6r.mjs";
import { insertDraft } from "./notify.server-BHbzFEJp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/jobs.server-DjHmLZDv.js
/**
 * Deterministic financial intelligence.
 *
 * Cash flow, category analysis, period comparison, recurring commitments,
 * obligations, safe-to-spend and straight-line projection. Pure functions
 * only — every number is derived from real ledger/bill rows passed in, and
 * all primitive maths comes from `src/lib/money.ts`.
 */
/**
 * Completed inflows minus completed outflows for a window.
 * Transfers are reported but stay net-neutral; pending, failed, cancelled and
 * reversed rows never move the totals.
 */
function cashFlow(transactions, from, to) {
  let income = 0;
  let expenses = 0;
  let billPayments = 0;
  let transfers = 0;
  let refunds = 0;
  let adjustments = 0;
  let count = 0;
  for (const txn of transactions) {
    if ((txn.status ?? "completed") !== "completed") continue;
    if (txn.date < from || txn.date > to) continue;
    count += 1;
    const amount = Math.abs(txn.amount);
    switch (txn.type) {
      case "income":
        income += amount;
        break;
      case "expense":
        expenses += amount;
        break;
      case "bill_payment":
        billPayments += amount;
        break;
      case "refund":
        refunds += amount;
        break;
      case "transfer":
        transfers += amount;
        break;
      case "adjustment":
        adjustments += txn.amount;
        break;
    }
  }
  const net = income + refunds + adjustments - expenses - billPayments;
  return {
    income: round2(income),
    expenses: round2(expenses),
    billPayments: round2(billPayments),
    transfers: round2(transfers),
    refunds: round2(refunds),
    adjustments: round2(adjustments),
    net: round2(net),
    count,
  };
}
/**
 * Deterministic budget rules.
 *
 * Pure functions only. Period cycles, spend attribution and health thresholds
 * live here so the budgets screen, the insights screen, the server functions
 * and the tests can never disagree. All money maths delegates to
 * `src/lib/money.ts` — this module adds no second engine.
 */
var BUDGET_PERIODS = ["weekly", "monthly", "quarterly", "yearly", "custom"];
var BUDGET_STATES = ["active", "paused", "archived"];
/**
 * Business-layer defaults. UI components must read thresholds from the budget
 * record (or from here) instead of hardcoding percentages.
 */
var DEFAULT_THRESHOLDS = {
  warning: 50,
  nearLimit: 80,
  overBudget: 100,
};
function normalisePeriod(period) {
  return BUDGET_PERIODS.includes(period) ? period : "monthly";
}
function budgetState(budget) {
  const status = budget.status;
  if (BUDGET_STATES.includes(status)) return status;
  return budget.is_active ? "active" : "paused";
}
/**
 * Walk fixed-length cycles from `start` and return the one containing `today`.
 * Before the first cycle begins, the first cycle is returned.
 */
function walkCycles(start, today, step, maxCycles = 4e3) {
  if (today < start)
    return {
      start,
      end: addDays(step(start), -1),
    };
  let cursor = start;
  for (let i = 0; i < maxCycles; i += 1) {
    const next = step(cursor);
    if (next > today)
      return {
        start: cursor,
        end: addDays(next, -1),
      };
    cursor = next;
  }
  return {
    start: cursor,
    end: addDays(step(cursor), -1),
  };
}
/**
 * The cycle of a budget that `today` falls in, clamped to the budget's own
 * start/end dates. A custom budget has exactly one cycle.
 */
function currentCycle(budget, today) {
  const period = normalisePeriod(budget.period);
  const start = budget.start_date;
  let cycle;
  switch (period) {
    case "weekly":
      cycle = walkCycles(start, today, (d) => addDays(d, 7));
      break;
    case "monthly":
      cycle = walkCycles(start, today, (d) => addMonthsClamped(d, 1));
      break;
    case "quarterly":
      cycle = walkCycles(start, today, (d) => addMonthsClamped(d, 3));
      break;
    case "yearly":
      cycle = walkCycles(start, today, (d) => addMonthsClamped(d, 12));
      break;
    default:
      cycle = {
        start,
        end: budget.end_date ?? today,
      };
      break;
  }
  const end = budget.end_date && budget.end_date < cycle.end ? budget.end_date : cycle.end;
  return {
    start: cycle.start,
    end: end < cycle.start ? cycle.start : end,
  };
}
/**
 * What a category actually consumed in a window.
 *
 * Counted: completed expenses and bill payments.
 * Not counted: income, transfers, adjustments, and anything not completed
 * (pending, failed, cancelled, reversed).
 * Refunds in the same category (including the offsetting rows written by a
 * reversal) reduce the spend, so a reversed ₹1,000 expense nets to ₹0.
 */
function categorySpend(transactions, category, from, to) {
  let gross = 0;
  let refunds = 0;
  for (const txn of transactions) {
    if ((txn.status ?? "completed") !== "completed") continue;
    if (txn.date < from || txn.date > to) continue;
    if ((txn.category ?? "uncategorised") !== category) continue;
    if (txn.type === "expense" || txn.type === "bill_payment") gross += Math.abs(txn.amount);
    else if (txn.type === "refund") refunds += Math.abs(txn.amount);
  }
  return {
    gross: round2(gross),
    refunds: round2(refunds),
    net: round2(Math.max(0, gross - refunds)),
  };
}
var SWEEP_JOB = "notification_sweep";
var RETENTION_JOB = "notification_retention";
/** A claim older than this is treated as a crashed run and may be taken over. */
var STALE_CLAIM_MS = 900 * 1e3;
/** Notification types kept regardless of age — they document account integrity. */
var RETAINED_TYPES = ["security", "payment_success", "payment_failed"];
async function adminDb() {
  const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
    .then((n) => n.t)
    .then((n) => n.t);
  return supabaseAdmin;
}
/**
 * Take exclusive ownership of one (job, run key) pair.
 *
 * The unique index does the locking: a second worker for the same hour loses
 * the insert and returns `null` instead of duplicating the work. A run that
 * died mid-flight is reclaimed after `STALE_CLAIM_MS` with its retry count
 * incremented, so a crash never wedges the schedule permanently.
 */
async function claimRun(db, job, key) {
  const { data, error } = await db
    .from("job_runs")
    .insert({
      job,
      run_key: key,
      status: "running",
    })
    .select("id, retry_count")
    .maybeSingle();
  if (!error && data)
    return {
      id: data.id,
      retryCount: data.retry_count,
    };
  if (error && !isDuplicateKey(error)) throw new Error(error.message);
  const cutoff = /* @__PURE__ */ new Date(Date.now() - STALE_CLAIM_MS).toISOString();
  const { data: existing } = await db
    .from("job_runs")
    .select("id, retry_count, status, started_at")
    .eq("job", job)
    .eq("run_key", key)
    .maybeSingle();
  if (!existing || existing.status !== "running" || existing.started_at > cutoff) return null;
  const { data: taken } = await db
    .from("job_runs")
    .update({
      started_at: /* @__PURE__ */ new Date().toISOString(),
      retry_count: existing.retry_count + 1,
    })
    .eq("id", existing.id)
    .eq("status", "running")
    .lt("started_at", cutoff)
    .select("id, retry_count")
    .maybeSingle();
  return taken
    ? {
        id: taken.id,
        retryCount: taken.retry_count,
      }
    : null;
}
async function finishRun(db, id, startedAt, result) {
  const status =
    result.failed > 0
      ? result.created > 0 || result.processed > result.failed
        ? "partial"
        : "failed"
      : "success";
  const { error } = await db
    .from("job_runs")
    .update({
      status,
      finished_at: /* @__PURE__ */ new Date().toISOString(),
      duration_ms: Date.now() - startedAt,
      processed: result.processed,
      created: result.created,
      failed: result.failed,
      error: result.error ?? null,
      details: result.details ?? {},
    })
    .eq("id", id);
  if (error) console.error("[jobs] could not finalise run", id, error.message);
}
function scheduleOf(row) {
  return {
    notify_bill_reminders: row.notify_bill_reminders,
    notify_due_tomorrow: row.notify_due_tomorrow,
    notify_due_today: row.notify_due_today,
    notify_overdue: row.notify_overdue,
    notify_payment_recorded: row.notify_payment_recorded,
    notify_weekly_summary: row.notify_weekly_summary,
    notify_monthly_summary: row.notify_monthly_summary,
  };
}
function channelsOf(row) {
  if (!row) return DEFAULT_CHANNELS;
  return {
    bill_reminders: row["bill_reminders"] ?? DEFAULT_CHANNELS.bill_reminders,
    overdue_alerts: row["overdue_alerts"] ?? DEFAULT_CHANNELS.overdue_alerts,
    payment_confirmations: row["payment_confirmations"] ?? DEFAULT_CHANNELS.payment_confirmations,
    budget_alerts: row["budget_alerts"] ?? DEFAULT_CHANNELS.budget_alerts,
    weekly_summary: row["weekly_summary"] ?? DEFAULT_CHANNELS.weekly_summary,
    security_alerts: row["security_alerts"] ?? DEFAULT_CHANNELS.security_alerts,
  };
}
/** Everything one user needs generated for one slot. Returns the drafts only. */
async function draftsForUser(db, userId, input) {
  const { today, slot, schedule, channels, currency } = input;
  const drafts = [];
  const { data: occurrences, error: occErr } = await db
    .from("bill_occurrences")
    .select(
      "id, bill_id, scheduled_date, expected_amount, actual_amount, status, bill:bills(title, reminder_days_before, is_active)",
    )
    .eq("user_id", userId)
    .gte("scheduled_date", addDays(today, -120))
    .lte("scheduled_date", addDays(today, 45));
  if (occErr) throw new Error(occErr.message);
  const rows = (occurrences ?? []).map((o) => {
    const bill = o.bill;
    return {
      id: o.id,
      bill_id: o.bill_id,
      scheduled_date: o.scheduled_date,
      expected_amount: Number(o.expected_amount),
      actual_amount: o.actual_amount === null ? null : Number(o.actual_amount),
      status: o.status,
      title: bill?.title ?? "Bill",
      reminder_days_before: bill?.reminder_days_before ?? 3,
      bill_active: bill?.is_active ?? true,
    };
  });
  drafts.push(
    ...reminderDrafts(rows, {
      today,
      slot,
      schedule,
      channels,
      currency,
    }),
  );
  if (slot === "evening") return drafts;
  const { data: budgets, error: budgetErr } = await db
    .from("budgets")
    .select("*")
    .eq("user_id", userId);
  if (budgetErr) throw new Error(budgetErr.message);
  const txns =
    (budgets ?? []).length > 0 || slot === "weekly"
      ? await loadTransactions(db, userId, addDays(today, -400), today)
      : [];
  for (const budget of budgets ?? []) {
    const cycle = currentCycle(budget, today);
    const spend = categorySpend(txns, budget.category, cycle.start, cycle.end);
    drafts.push(
      ...budgetAlertDrafts(
        {
          id: budget.id,
          name: budget.name?.trim() || budget.category,
          amount: Number(budget.amount),
          spent: spend.net,
          cycleStart: cycle.start,
          warnThreshold: Number(budget.warn_threshold) || DEFAULT_THRESHOLDS.nearLimit,
          state: budgetState(budget),
        },
        {
          channels,
          slot,
          currency,
        },
      ),
    );
  }
  if (slot !== "weekly") return drafts;
  const weekStart = addDays(today, -7);
  const weekEnd = addDays(today, -1);
  const flow = cashFlow(txns, weekStart, weekEnd);
  const top = spendingByCategory(txns, weekStart, weekEnd)[0] ?? null;
  const { data: upcomingRows, error: upErr } = await db
    .from("bill_occurrences")
    .select("expected_amount, actual_amount, status")
    .eq("user_id", userId)
    .gte("scheduled_date", today)
    .lte("scheduled_date", addDays(today, 7));
  if (upErr) throw new Error(upErr.message);
  const upcoming = round2(
    (upcomingRows ?? [])
      .filter((o) => !["paid", "skipped", "cancelled"].includes(o.status))
      .reduce((sum, o) => sum + Number(o.actual_amount ?? o.expected_amount), 0),
  );
  const summary = weeklySummaryDraft(
    {
      weekStart,
      weekEnd,
      income: flow.income,
      spent: flow.expenses,
      billsPaid: flow.billPayments,
      upcoming,
      topCategory: top,
      transactionCount: flow.count,
    },
    {
      channels,
      schedule,
      currency,
    },
  );
  if (summary.draft) drafts.push(summary.draft);
  return drafts;
}
async function loadTransactions(db, userId, from, to) {
  const { data, error } = await db
    .from("transactions")
    .select("type, amount, category, date, status")
    .eq("user_id", userId)
    .gte("date", from)
    .lte("date", to);
  if (error) throw new Error(error.message);
  return (data ?? []).map((t) => ({
    type: t.type,
    amount: Number(t.amount),
    category: t.category,
    date: t.date,
    status: t.status,
  }));
}
/** The hourly sweep: schedules, reminders, budget alerts and weekly summaries. */
async function runNotificationSweep(now = /* @__PURE__ */ new Date()) {
  const db = await adminDb();
  const key = runKey(now);
  const claim = await claimRun(db, SWEEP_JOB, key);
  if (!claim)
    return {
      ran: false,
      reason: "already_claimed",
      processed: 0,
      created: 0,
      failed: 0,
      retryable: 0,
      users: 0,
    };
  const startedAt = Date.now();
  let processed = 0;
  let created = 0;
  let failed = 0;
  let retryable = 0;
  const failures = [];
  const { data: users, error } = await db.from("user_settings").select("*");
  if (error) {
    await finishRun(db, claim.id, startedAt, {
      processed: 0,
      created: 0,
      failed: 1,
      error: error.message,
    });
    throw new Error(error.message);
  }
  const { data: prefRows } = await db.from("notification_preferences").select("*");
  const prefsByUser = /* @__PURE__ */ new Map();
  for (const row of prefRows ?? []) prefsByUser.set(row.user_id, row);
  for (const settings of users ?? []) {
    const local = localTime(settings.timezone ?? "UTC", now);
    const slots = slotsFor(local);
    if (slots.length === 0) continue;
    processed += 1;
    try {
      const schedule = {
        ...DEFAULT_SCHEDULE,
        ...scheduleOf(settings),
      };
      const channels = channelsOf(prefsByUser.get(settings.user_id));
      const currency = settings.currency ?? "INR";
      if (slots.includes("morning")) await syncUserSchedules(db, settings.user_id, local.day);
      const seen = /* @__PURE__ */ new Set();
      for (const slot of slots) {
        const drafts = await draftsForUser(db, settings.user_id, {
          today: local.day,
          slot,
          schedule,
          channels,
          currency,
        });
        for (const draft of drafts) {
          if (seen.has(draft.dedupeKey)) continue;
          seen.add(draft.dedupeKey);
          if (await insertDraft(db, settings.user_id, draft)) created += 1;
        }
      }
    } catch (userError) {
      failed += 1;
      const category = classifyFailure(userError);
      if (category === "retryable") retryable += 1;
      const message = userError instanceof Error ? userError.message : String(userError);
      failures.push({
        user: settings.user_id,
        category,
        message: message.slice(0, 300),
      });
      console.error(`[jobs:${SWEEP_JOB}] user ${settings.user_id} ${category}:`, message);
    }
  }
  let emailReminders = {
    processed: 0,
    sent: 0,
    failed: 0,
    skipped: 0,
  };
  try {
    emailReminders = await processDueEmailReminders(db, now);
  } catch (emailErr) {
    console.error("[jobs:email_reminders] processing error:", emailErr);
  }
  await finishRun(db, claim.id, startedAt, {
    processed,
    created,
    failed,
    error: failures[0]?.message ?? null,
    details: {
      failures: failures.slice(0, 20),
      retryable,
      users: (users ?? []).length,
      run_key: key,
      emailReminders,
    },
  });
  return {
    ran: true,
    processed,
    created,
    failed,
    retryable,
    users: (users ?? []).length,
    emailReminders,
  };
}
/**
 * Keep every active bill's schedule materialised. `syncBillOccurrences` never
 * touches paid, skipped, cancelled or in-flight instalments, so this is safe
 * to run on every sweep.
 */
async function syncUserSchedules(db, userId, today) {
  const { syncBillOccurrences } = await import("./bills.server-BlV-IJdo.mjs");
  const { data: bills, error } = await db
    .from("bills")
    .select("*")
    .eq("user_id", userId)
    .eq("is_active", true);
  if (error) throw new Error(error.message);
  for (const bill of bills ?? []) await syncBillOccurrences(db, userId, bill, today);
}
/**
 * Deliver due email reminders across all users independently of website visitor sessions.
 */
async function processDueEmailReminders(db, now = /* @__PURE__ */ new Date()) {
  const nowIso = now.toISOString();
  console.log(`[jobs:email_reminders] Starting reminder processing at ${nowIso}`);
  const { data: dueReminders, error } = await db
    .from("bill_reminders")
    .select(
      `
      id,
      user_id,
      bill_occurrence_id,
      reminder_type,
      scheduled_for,
      occurrence:bill_occurrences(
        id,
        scheduled_date,
        expected_amount,
        actual_amount,
        status,
        bill:bills(id, title, reminder_email, is_active, notes, upi_id)
      )
    `,
    )
    .eq("status", "pending")
    .eq("reminder_type", "email")
    .lte("scheduled_for", nowIso)
    .limit(50);
  if (error || !dueReminders) {
    if (error) console.error("[jobs:email_reminders] Query error:", error.message);
    return {
      processed: 0,
      sent: 0,
      failed: 0,
      skipped: 0,
    };
  }
  console.log(
    `[jobs:email_reminders] Found ${dueReminders.length} pending reminder(s) eligible at ${nowIso}`,
  );
  let sent = 0;
  let failed = 0;
  let skipped = 0;
  for (const reminder of dueReminders)
    try {
      const occ = reminder.occurrence;
      if (!occ || occ.status === "paid" || occ.status === "cancelled" || occ.status === "skipped") {
        console.log(
          `[jobs:email_reminders] Skipping reminder ${reminder.id}: occurrence status is ${occ?.status ?? "missing"} (cancelled reminder)`,
        );
        await db.from("bill_reminders").update({ status: "cancelled" }).eq("id", reminder.id);
        skipped += 1;
        continue;
      }
      const bill = occ.bill;
      if (bill && bill.is_active === false) {
        console.log(
          `[jobs:email_reminders] Skipping reminder ${reminder.id}: bill "${bill?.title}" is inactive (cancelled reminder)`,
        );
        await db.from("bill_reminders").update({ status: "cancelled" }).eq("id", reminder.id);
        skipped += 1;
        continue;
      }
      let recipientEmail = bill?.reminder_email?.trim();
      if (!recipientEmail)
        try {
          const { data: userAuth } = await db.auth.admin.getUserById(reminder.user_id);
          recipientEmail = userAuth?.user?.email?.trim();
        } catch {}
      if (!recipientEmail) {
        console.warn(
          `[jobs:email_reminders] No destination email for reminder ${reminder.id} ("${bill?.title}")`,
        );
        await db.from("bill_reminders").update({ status: "failed" }).eq("id", reminder.id);
        failed += 1;
        continue;
      }
      const amount = Number(occ.actual_amount ?? occ.expected_amount);
      const { sendReminderEmail } = await import("./email.server-B0GE5Ytn.mjs");
      const result = await sendReminderEmail({
        to: recipientEmail,
        billTitle: bill?.title ?? "Bill",
        amount,
        dueDate: occ.scheduled_date,
        notes: bill?.notes,
        upiId: bill?.upi_id,
      });
      if (result.delivered) {
        sent += 1;
        console.log(
          `[jobs:email_reminders] Provider accepted reminder for "${bill?.title}" to ${recipientEmail} (messageId: ${result.messageId ?? "none"})`,
        );
        await db
          .from("bill_reminders")
          .update({
            status: "sent",
            sent_at: /* @__PURE__ */ new Date().toISOString(),
          })
          .eq("id", reminder.id);
        await insertDraft(db, reminder.user_id, {
          type: "bill_due",
          title: `${bill?.title ?? "Bill"} reminder sent`,
          body: `Email reminder sent to ${recipientEmail} for ₹${amount} due on ${occ.scheduled_date}.`,
          dedupeKey: `email_sent:${reminder.id}`,
          billId: bill?.id,
        });
      } else {
        failed += 1;
        console.warn(
          `[jobs:email_reminders] Provider delivery failed for "${bill?.title}" to ${recipientEmail}: ${result.error}`,
        );
        await db.from("bill_reminders").update({ status: "failed" }).eq("id", reminder.id);
      }
    } catch (reminderErr) {
      console.error(
        `[jobs:email_reminders] Error processing reminder ${reminder.id}:`,
        reminderErr,
      );
      failed += 1;
      try {
        await db.from("bill_reminders").update({ status: "failed" }).eq("id", reminder.id);
      } catch {}
    }
  console.log(
    `[jobs:email_reminders] Finished: ${dueReminders.length} processed, ${sent} sent, ${skipped} skipped, ${failed} failed.`,
  );
  return {
    processed: dueReminders.length,
    sent,
    failed,
    skipped,
  };
}
/**
 * Prune read, non-critical notifications older than the retention window.
 * Security and payment records are kept: they document account integrity.
 */
async function runNotificationRetention(now = /* @__PURE__ */ new Date()) {
  const db = await adminDb();
  const claim = await claimRun(db, RETENTION_JOB, now.toISOString().slice(0, 10));
  if (!claim)
    return {
      ran: false,
      reason: "already_claimed",
      processed: 0,
      created: 0,
      failed: 0,
      retryable: 0,
      users: 0,
    };
  const startedAt = Date.now();
  const cutoff = /* @__PURE__ */ new Date(now.getTime() - 90 * 864e5).toISOString();
  const { data, error } = await db
    .from("notifications")
    .delete()
    .lt("created_at", cutoff)
    .not("read_at", "is", null)
    .not("type", "in", `(${RETAINED_TYPES.join(",")})`)
    .select("id");
  const removed = data?.length ?? 0;
  await finishRun(db, claim.id, startedAt, {
    processed: removed,
    created: 0,
    failed: error ? 1 : 0,
    error: error?.message ?? null,
    details: {
      cutoff,
      retained_types: RETAINED_TYPES,
    },
  });
  if (error) throw new Error(error.message);
  return {
    ran: true,
    processed: removed,
    created: 0,
    failed: 0,
    retryable: 0,
    users: 0,
  };
}
//#endregion
export { processDueEmailReminders, runNotificationRetention, runNotificationSweep };
