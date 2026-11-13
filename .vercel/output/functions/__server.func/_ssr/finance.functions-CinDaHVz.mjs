import { d as createServerFn } from "./createServerFn-CCVj4HW3.mjs";
import { t as createServerRpc } from "./createServerRpc-NM0Q_IN9.mjs";
import { t as requireActiveAccount } from "./active-account-hPz3jQOx.mjs";
import {
  a as objectType,
  i as numberType,
  n as booleanType,
  o as stringType,
  r as enumType,
} from "../_libs/zod.mjs";
import {
  c as monthBounds,
  h as todayInTimeZone,
  n as addDays,
  u as previousMonthBounds,
} from "./money-CxWl_n6J.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/finance.functions-CinDaHVz.js
/** Read every matching row in 1,000-row pages, with a hard safety ceiling. */
async function fetchAllRows(page, options = {}) {
  const pageSize = options.pageSize ?? 1e3;
  const max = options.max ?? 1e5;
  const rows = [];
  for (let from = 0; from < max; from += pageSize) {
    const { data, error } = await page(from, from + pageSize - 1);
    if (error) throw new Error(error.message);
    const batch = data ?? [];
    rows.push(...batch);
    if (batch.length < pageSize) break;
  }
  return rows;
}
/**
 * Server-authoritative money operations and the single read snapshot the app
 * renders from. Components never write to the database directly.
 */
stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a YYYY-MM-DD date");
var getFinanceSnapshot_createServerFn_handler = createServerRpc(
  {
    id: "230d40f633954a76cea531b47caa3687070fef87b7b7fdf50516fc96eddb60fb",
    name: "getFinanceSnapshot",
    filename: "src/lib/finance.functions.ts",
  },
  (opts) => getFinanceSnapshot.__executeServer(opts),
);
var getFinanceSnapshot = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(getFinanceSnapshot_createServerFn_handler, async ({ context }) => {
    const { supabase, userId } = context;
    const today = todayInTimeZone();
    const txnFrom = previousMonthBounds(today).start;
    const txnTo = monthBounds(today).end;
    const occFrom = addDays(today, -400);
    const occTo = addDays(today, 400);
    const [bills, occurrences, transactions, budgets, settings, profile, balance, spendsResult] =
      await Promise.all([
        supabase.from("bills").select("*").eq("user_id", userId).order("due_date").limit(1e3),
        fetchAllRows((from, to) =>
          supabase
            .from("bill_occurrences")
            .select(
              "id, bill_id, scheduled_date, expected_amount, actual_amount, status, paid_at, transaction_id, bill:bills(*)",
            )
            .eq("user_id", userId)
            .gte("scheduled_date", occFrom)
            .lte("scheduled_date", occTo)
            .order("scheduled_date")
            .range(from, to),
        ),
        fetchAllRows((from, to) =>
          supabase
            .from("transactions")
            .select("*")
            .eq("user_id", userId)
            .gte("date", txnFrom)
            .lte("date", txnTo)
            .order("date", { ascending: false })
            .range(from, to),
        ),
        supabase.from("budgets").select("*").eq("user_id", userId).limit(1e3),
        supabase.from("user_settings").select("*").eq("user_id", userId).maybeSingle(),
        supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
        supabase.rpc("ledger_balance_delta"),
        supabase
          .from("spends")
          .select("*")
          .eq("user_id", userId)
          .order("spend_date", { ascending: false })
          .order("created_at", { ascending: false })
          .limit(2e3),
      ]);
    const firstError =
      bills.error ?? budgets.error ?? settings.error ?? profile.error ?? balance.error;
    if (firstError) throw new Error(firstError.message);
    let spends = [];
    if (!spendsResult.error && spendsResult.data)
      spends = spendsResult.data.map((s) => ({
        ...s,
        source: s.source || "other",
      }));
    else if (transactions && transactions.length > 0)
      spends = transactions
        .filter((t) => t.type === "expense")
        .map((t) => ({
          id: t.id,
          user_id: t.user_id,
          name: t.description || t.category || "Expense",
          amount: Number(t.amount) || 0,
          spend_date: t.date,
          notes: t.notes ?? null,
          source: t.payment_method === "cash" ? "cash" : "bank",
          created_at: t.created_at,
        }));
    return {
      bills: bills.data ?? [],
      occurrences,
      transactions,
      spends,
      /** All-time settled inflow minus outflow, aggregated in the database. */
      ledgerDelta: Number(balance.data ?? 0),
      budgets: budgets.data ?? [],
      settings: settings.data ?? null,
      profile: profile.data ?? null,
    };
  });
var budgetInput = objectType({
  category: stringType().trim().min(1).max(60),
  amount: numberType().positive("Enter a valid amount.").max(1e9),
  period: enumType(["weekly", "monthly", "yearly"]).default("monthly"),
});
var saveBudget_createServerFn_handler = createServerRpc(
  {
    id: "8e88b37c58d2b3511ef2bd45f25ea063d43f061b84cf7e6cfd239ebc40f91ae9",
    name: "saveBudget",
    filename: "src/lib/finance.functions.ts",
  },
  (opts) => saveBudget.__executeServer(opts),
);
var saveBudget = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => budgetInput.parse(data))
  .handler(saveBudget_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: existing, error: lookupError } = await supabase
      .from("budgets")
      .select("id")
      .eq("user_id", userId)
      .eq("category", data.category)
      .eq("period", data.period)
      .eq("status", "active")
      .maybeSingle();
    if (lookupError) throw new Error(lookupError.message);
    const { data: row, error } = await (
      existing
        ? supabase
            .from("budgets")
            .update({ amount: data.amount })
            .eq("id", existing.id)
            .eq("user_id", userId)
        : supabase.from("budgets").insert({
            ...data,
            user_id: userId,
          })
    )
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return row;
  });
var removeBudget_createServerFn_handler = createServerRpc(
  {
    id: "c136a13b63d9772e55b4ac285818970d6bdb7979ebdce6d4c8bf4fc0a27c4070",
    name: "removeBudget",
    filename: "src/lib/finance.functions.ts",
  },
  (opts) => removeBudget.__executeServer(opts),
);
var removeBudget = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(removeBudget_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error } = await supabase
      .from("budgets")
      .delete()
      .eq("id", data.id)
      .eq("user_id", userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
var profileInput = objectType({
  full_name: stringType().trim().max(120).nullable().optional(),
  mobile: stringType().trim().max(20).nullable().optional(),
  default_upi_id: stringType().trim().max(120).nullable().optional(),
  avatar_url: stringType().trim().max(500).nullable().optional(),
  onboarding_completed: booleanType().optional(),
  onboarding_step: numberType().int().min(0).max(10).optional(),
});
var saveProfile_createServerFn_handler = createServerRpc(
  {
    id: "89bf3607065c49f85aa2ce8b436aff1444770828741e86fb279f040cd2ba2357",
    name: "saveProfile",
    filename: "src/lib/finance.functions.ts",
  },
  (opts) => saveProfile.__executeServer(opts),
);
var saveProfile = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => profileInput.parse(data))
  .handler(saveProfile_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: row, error } = await supabase
      .from("profiles")
      .upsert(
        {
          id: userId,
          ...data,
        },
        { onConflict: "id" },
      )
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return row;
  });
var settingsInput = objectType({
  currency: stringType().trim().length(3).optional(),
  monthly_income: numberType().min(0).max(1e9).optional(),
  monthly_budget: numberType().min(0).max(1e9).optional(),
  starting_balance: numberType().min(-1e9).max(1e9).optional(),
  theme: enumType(["light", "dark", "system"]).optional(),
  timezone: stringType().trim().min(1).max(60).optional(),
  reduced_motion: booleanType().optional(),
  default_budget_period: enumType([
    "weekly",
    "monthly",
    "quarterly",
    "yearly",
    "custom",
  ]).optional(),
  default_warn_threshold: numberType().min(1).max(98).optional(),
  default_near_limit_threshold: numberType().min(2).max(99).optional(),
  notify_bill_reminders: booleanType().optional(),
  notify_due_today: booleanType().optional(),
  notify_due_tomorrow: booleanType().optional(),
  notify_overdue: booleanType().optional(),
  notify_payment_recorded: booleanType().optional(),
  notify_weekly_summary: booleanType().optional(),
  notify_monthly_summary: booleanType().optional(),
});
var saveSettings_createServerFn_handler = createServerRpc(
  {
    id: "0b98e5c74c23bbdb2cac6fbbba6d33fee875c81a4658520069afe92f1339a86d",
    name: "saveSettings",
    filename: "src/lib/finance.functions.ts",
  },
  (opts) => saveSettings.__executeServer(opts),
);
var saveSettings = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => settingsInput.parse(data))
  .handler(saveSettings_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: row, error } = await supabase
      .from("user_settings")
      .upsert(
        {
          user_id: userId,
          ...data,
        },
        { onConflict: "user_id" },
      )
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return row;
  });
//#endregion
export {
  getFinanceSnapshot_createServerFn_handler,
  removeBudget_createServerFn_handler,
  saveBudget_createServerFn_handler,
  saveProfile_createServerFn_handler,
  saveSettings_createServerFn_handler,
};
