//#region node_modules/.nitro/vite/services/ssr/assets/money-CxWl_n6J.js
var TERMINAL_STATUSES = ["paid", "cancelled", "skipped"];
/** Parse a `YYYY-MM-DD` day string into its calendar parts (no timezone shift). */
function parseDay(day) {
  const [year, month, date] = day.split("-").map(Number);
  if (!year || !month || !date) throw new Error(`Invalid day string: ${day}`);
  return {
    year,
    month,
    date,
  };
}
/** Format calendar parts back into a `YYYY-MM-DD` day string. */
function formatDay(year, month, date) {
  return `${year}-${String(month).padStart(2, "0")}-${String(date).padStart(2, "0")}`;
}
/** Number of days in a given month, leap-year aware. */
function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}
/** Today as a `YYYY-MM-DD` day string in the given IANA timezone. */
function todayInTimeZone(timeZone = "Asia/Kolkata", now = /* @__PURE__ */ new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
/** Whole days between two day strings (`to - from`); negative when `to` is earlier. */
function daysBetween(from, to) {
  const a = parseDay(from);
  const b = parseDay(to);
  const ms = Date.UTC(b.year, b.month - 1, b.date) - Date.UTC(a.year, a.month - 1, a.date);
  return Math.round(ms / 864e5);
}
/** Add days to a day string. */
function addDays(day, count) {
  const { year, month, date } = parseDay(day);
  const d = new Date(Date.UTC(year, month - 1, date + count));
  return formatDay(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}
/**
 * Add months to a day string, clamping to the last valid day of the target
 * month. Jan 31 + 1 month => Feb 28 (or Feb 29 in a leap year).
 */
function addMonthsClamped(day, count) {
  const { year, month, date } = parseDay(day);
  const zeroBased = month - 1 + count;
  const targetYear = year + Math.floor(zeroBased / 12);
  const targetMonth = (((zeroBased % 12) + 12) % 12) + 1;
  return formatDay(targetYear, targetMonth, Math.min(date, daysInMonth(targetYear, targetMonth)));
}
/**
 * The next scheduled date after `from`, or `null` when the bill does not
 * repeat or the series has ended.
 */
function nextOccurrenceDate(from, rule) {
  const interval = Math.max(1, Math.floor(rule.repeat_interval ?? 1));
  let next = null;
  switch (rule.repeat_type) {
    case "weekly":
      next = addDays(from, 7 * interval);
      break;
    case "monthly":
      next = addMonthsClamped(from, interval);
      break;
    case "quarterly":
      next = addMonthsClamped(from, 3 * interval);
      break;
    case "yearly":
      next = addMonthsClamped(from, 12 * interval);
      break;
    case "custom":
      next = addDays(from, interval);
      break;
    default:
      return null;
  }
  if (rule.repeat_end_date && next > rule.repeat_end_date) return null;
  return next;
}
/**
 * Every scheduled date for a bill from `start` up to and including `until`.
 * Bounded by `maxCount` so a misconfigured rule can never loop forever.
 */
function occurrenceDatesThrough(start, until, rule, maxCount = 120) {
  const dates = [];
  if (start > until) return dates;
  dates.push(start);
  if (rule.repeat_type === "none") return dates;
  let cursor = start;
  while (dates.length < maxCount) {
    const next = nextOccurrenceDate(cursor, rule);
    if (!next || next > until) break;
    dates.push(next);
    cursor = next;
  }
  return dates;
}
/**
 * Derive the display status of an occurrence from its stored status and the
 * current day. Terminal statuses (paid/cancelled/skipped) and in-flight
 * payment states are never overridden by the clock.
 */
function deriveOccurrenceStatus(stored, scheduledDate, today, dueSoonDays = 3) {
  if (
    stored === "paid" ||
    stored === "cancelled" ||
    stored === "skipped" ||
    stored === "payment_pending" ||
    stored === "payment_failed"
  )
    return stored;
  const delta = daysBetween(today, scheduledDate);
  if (delta < 0) return "overdue";
  if (delta === 0) return "due_today";
  if (delta <= dueSoonDays) return "due_soon";
  return "upcoming";
}
/** Sort weight so the most urgent obligations render first. */
function statusPriority(status) {
  return {
    overdue: 0,
    due_today: 1,
    payment_failed: 2,
    due_soon: 3,
    payment_pending: 4,
    upcoming: 5,
    pending: 5,
    paid: 6,
    skipped: 7,
    cancelled: 8,
  }[status];
}
/** Round to 2 decimal places without floating-point drift. */
function round2(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
/** Only settled money movements count towards balances. Accepts 'completed' or 'settled'. */
function counts(txn) {
  const s = txn.status ?? "settled";
  return s === "completed" || s === "settled";
}
/** Total spending in a period. Transfers and refunds are not spending. */
function totalSpending(transactions, from, to) {
  let total = 0;
  for (const txn of transactions) {
    if (!counts(txn)) continue;
    if (txn.type !== "expense" && txn.type !== "bill_payment") continue;
    if (from && txn.date < from) continue;
    if (to && txn.date > to) continue;
    total += txn.amount;
  }
  return round2(total);
}
/** Total income in a period. Refunds count as money back in, transfers do not. */
function totalIncome(transactions, from, to) {
  let total = 0;
  for (const txn of transactions) {
    if (!counts(txn)) continue;
    if (txn.type !== "income" && txn.type !== "refund") continue;
    if (from && txn.date < from) continue;
    if (to && txn.date > to) continue;
    total += txn.amount;
  }
  return round2(total);
}
/**
 * Unpaid obligations still owed on or before `until` (defaults to open-ended).
 * Overdue items are always included because the money is still owed.
 */
function upcomingObligations(occurrences, today, until) {
  let total = 0;
  for (const occ of occurrences) {
    if (TERMINAL_STATUSES.includes(occ.status)) continue;
    if (until && occ.scheduled_date > until && occ.scheduled_date >= today) continue;
    total += occ.actual_amount ?? occ.expected_amount;
  }
  return round2(total);
}
/**
 * What the user can spend without missing an obligation:
 * available balance − unpaid bills in the period − savings commitment.
 * Never reported as negative-safe: a shortfall is surfaced as a negative
 * number so the UI can warn rather than silently clamp to zero.
 */
function safeToSpend(input) {
  const savingsCommitment = input.savingsCommitment ?? 0;
  const safe = round2(input.available - input.reserved - savingsCommitment);
  const days = Math.max(1, Math.floor(input.daysRemaining));
  return {
    available: round2(input.available),
    reserved: round2(input.reserved),
    savingsCommitment: round2(savingsCommitment),
    safeToSpend: safe,
    daysRemaining: days,
    dailySafeSpend: round2(Math.max(0, safe) / days),
  };
}
/** Days left in the calendar month containing `today`, including today. */
function daysRemainingInMonth(today) {
  const { year, month, date } = parseDay(today);
  return daysInMonth(year, month) - date + 1;
}
/** Budget health from spend vs limit, using the 50/80/100% thresholds. */
function budgetProgress(
  budget,
  spent,
  thresholds = {
    warning: 50,
    nearLimit: 80,
  },
) {
  const safeBudget = budget > 0 ? budget : 0;
  const percentageUsed = safeBudget === 0 ? 0 : round2((spent / safeBudget) * 100);
  let status = "healthy";
  if (percentageUsed >= 100) status = "over_budget";
  else if (percentageUsed >= thresholds.nearLimit) status = "near_limit";
  else if (percentageUsed >= thresholds.warning) status = "warning";
  return {
    budget: round2(safeBudget),
    spent: round2(spent),
    remaining: round2(safeBudget - spent),
    percentageUsed,
    status,
  };
}
/** First and last day of the calendar month containing `day`. */
function monthBounds(day) {
  const { year, month } = parseDay(day);
  return {
    start: formatDay(year, month, 1),
    end: formatDay(year, month, daysInMonth(year, month)),
  };
}
/** Same for the month before `day`. */
function previousMonthBounds(day) {
  const { year, month } = parseDay(day);
  const prevMonth = month === 1 ? 12 : month - 1;
  const prevYear = month === 1 ? year - 1 : year;
  return {
    start: formatDay(prevYear, prevMonth, 1),
    end: formatDay(prevYear, prevMonth, daysInMonth(prevYear, prevMonth)),
  };
}
/** Spending grouped by category label, highest first. */
function spendingByCategory(transactions, from, to) {
  const totals = /* @__PURE__ */ new Map();
  for (const txn of transactions) {
    if (!counts(txn)) continue;
    if (txn.type !== "expense" && txn.type !== "bill_payment") continue;
    if (from && txn.date < from) continue;
    if (to && txn.date > to) continue;
    const key = txn.category ?? "Uncategorised";
    totals.set(key, (totals.get(key) ?? 0) + txn.amount);
  }
  return [...totals.entries()]
    .map(([category, amount]) => ({
      category,
      amount: round2(amount),
    }))
    .sort((a, b) => b.amount - a.amount);
}
//#endregion
export {
  totalSpending as _,
  daysBetween as a,
  monthBounds as c,
  round2 as d,
  safeToSpend as f,
  totalIncome as g,
  todayInTimeZone as h,
  budgetProgress as i,
  occurrenceDatesThrough as l,
  statusPriority as m,
  addDays as n,
  daysRemainingInMonth as o,
  spendingByCategory as p,
  addMonthsClamped as r,
  deriveOccurrenceStatus as s,
  TERMINAL_STATUSES as t,
  previousMonthBounds as u,
  upcomingObligations as v,
};
