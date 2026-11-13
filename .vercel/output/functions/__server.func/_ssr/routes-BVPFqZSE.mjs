import { i as __toESM } from "../_runtime.mjs";
import {
  S as useRouter,
  U as isRedirect,
  b as Navigate,
  x as useNavigate,
} from "../_libs/@tanstack/react-router+[...].mjs";
import { d as createServerFn } from "./createServerFn-CCVj4HW3.mjs";
import { r as supabase } from "./client-CkEDgvEB.mjs";
import { t as requireActiveAccount } from "./active-account-hPz3jQOx.mjs";
import {
  a as objectType,
  i as numberType,
  n as booleanType,
  o as stringType,
  r as enumType,
} from "../_libs/zod.mjs";
import {
  _ as totalSpending,
  c as monthBounds,
  d as round2,
  f as safeToSpend,
  g as totalIncome,
  h as todayInTimeZone,
  i as budgetProgress,
  m as statusPriority,
  n as addDays,
  o as daysRemainingInMonth,
  p as spendingByCategory,
  s as deriveOccurrenceStatus,
  t as TERMINAL_STATUSES,
  u as previousMonthBounds,
  v as upcomingObligations,
} from "./money-CxWl_n6J.mjs";
import {
  a as deleteSpend,
  i as createSsrRpc,
  o as importStatementSpends,
  r as createSpend,
  s as updateSpend,
  t as checkStatementDuplicates,
} from "./spends.functions-BSBJGRcz.mjs";
import {
  a as require_jsx_runtime,
  i as useQueryClient,
  n as useQuery,
  o as require_react,
  t as useMutation,
} from "../_libs/react+tanstack__react-query.mjs";
import {
  $ as BookOpen,
  A as Laptop,
  B as Clock,
  C as Pen,
  D as LogOut,
  E as Mail,
  F as Gift,
  G as CircleAlert,
  H as CirclePause,
  I as Flame,
  J as ChevronDown,
  K as ChevronRight,
  L as FileSpreadsheet,
  M as Info,
  N as House,
  O as LoaderCircle,
  P as Heart,
  Q as Briefcase,
  R as Droplets,
  S as Pencil,
  T as MonitorPlay,
  U as CircleDot,
  V as CirclePlay,
  W as CircleCheck,
  X as Car,
  Y as Check,
  Z as Calendar,
  _ as Repeat,
  a as Utensils,
  b as QrCode,
  c as Tv,
  d as Trash2,
  et as Bell,
  f as Smartphone,
  g as RotateCcw,
  h as ShieldCheck,
  i as Wallet,
  j as Landmark,
  k as Lightbulb,
  l as TriangleAlert,
  m as ShoppingBag,
  n as Wifi,
  nt as ArrowRight,
  o as User,
  p as SlidersHorizontal,
  q as ChevronLeft,
  r as WifiOff,
  s as Upload,
  t as X,
  tt as Banknote,
  u as TrendingUp,
  v as RefreshCw,
  x as Plus,
  y as Receipt,
  z as CreditCard,
} from "../_libs/lucide-react.mjs";
import {
  a as initials,
  c as usePreferences,
  i as formatDate,
  n as addDays$1,
  o as shiftDateString,
  r as formatAmount,
  s as toDay,
} from "./preferences-BVbsg6VO.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import {
  a as TRANSACTION_TYPES,
  i as TRANSACTION_STATUSES,
  n as MANUAL_TYPES,
  r as PAYMENT_METHODS,
} from "./transactions-DhCcptUy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BVPFqZSE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
  const router = useRouter();
  return import_react.useCallback(
    async (...args) => {
      try {
        const res = await serverFn(...args);
        if (isRedirect(res)) throw res;
        return res;
      } catch (err) {
        if (isRedirect(err)) {
          err.options._fromLocation = router.stores.location.get();
          return router.navigate(router.resolveRedirect(err).options);
        }
        throw err;
      }
    },
    [router, serverFn],
  );
}
/**
 * Global Network Error Modal matching Phase 8 Screen 5.
 * Triggers when the browser goes offline, offering retry or offline mode handoff.
 */
function NetworkErrorModal() {
  const [isOffline, setIsOffline] = (0, import_react.useState)(false);
  const [dismissed, setDismissed] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    setIsOffline(!navigator.onLine);
    const handleOnline = () => {
      setIsOffline(false);
      setDismissed(false);
    };
    const handleOffline = () => {
      setIsOffline(true);
      setDismissed(false);
    };
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
  if (!isOffline || dismissed) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in",
    role: "alertdialog",
    "aria-modal": "true",
    "aria-label": "Connection Lost",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "w-full max-w-sm rounded-[32px] border border-border-light bg-surface p-7 text-center shadow-2xl animate-scale-in",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className:
            "mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-rose-50 text-rose-500 border border-rose-100 shadow-md shadow-rose-500/10 dark:bg-rose-950/30 dark:border-rose-900/40",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
            className: "h-10 w-10 stroke-[2]",
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "text-xl font-bold text-text-primary",
          children: "Connection lost",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-xs text-text-secondary leading-relaxed px-2",
          children: "Looks like you're offline, please check your internet connection.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-6 space-y-2.5",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
              type: "button",
              onClick: () => window.location.reload(),
              className:
                "btn btn-primary w-full !min-h-12 !rounded-2xl text-xs font-bold shadow-lg shadow-primary/25 cursor-pointer flex items-center justify-center gap-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }),
                " Try Again",
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              onClick: () => setDismissed(true),
              className:
                "btn btn-secondary w-full !min-h-12 !rounded-2xl text-xs font-semibold cursor-pointer",
              children: "Go to Offline Mode",
            }),
          ],
        }),
      ],
    }),
  });
}
/**
 * Single-Screen Application Shell for BillBuddy.
 *
 * Provides the soft icy-blue Smart Home ambient background,
 * centered responsive column (optimized for 360px-430px mobile,
 * beautifully centered on desktop viewports), and mobile safe area insets.
 */
function Layout({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className:
      "min-h-screen bg-gradient-to-b from-[#f2f7fd] via-[#ebf3fc] to-[#e2edf9] text-text-primary antialiased relative overflow-x-hidden flex flex-col items-center selection:bg-blue-200",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[480px] rounded-full ambient-glow opacity-80 blur-3xl z-0",
        "aria-hidden": "true",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "pointer-events-none fixed top-1/3 -right-40 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl z-0",
        "aria-hidden": "true",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "pointer-events-none fixed bottom-10 -left-40 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl z-0",
        "aria-hidden": "true",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "relative z-10 w-full max-w-lg min-h-screen flex flex-col px-4 sm:px-6",
        style: {
          paddingTop: "max(0.75rem, env(safe-area-inset-top, 0px))",
          paddingBottom: "max(7rem, calc(5.5rem + env(safe-area-inset-bottom, 0px)))",
        },
        children,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetworkErrorModal, {}),
    ],
  });
}
function classifyError(error) {
  const raw = error instanceof Error ? error.message : String(error ?? "Unknown error");
  const lower = raw.toLowerCase();
  if (lower.includes("already marked as paid") || lower.includes("already settled"))
    return {
      kind: "already_settled",
      message: "This bill has already been settled.",
      technical: raw,
      retryable: false,
    };
  if (lower.includes("cancelled or skipped"))
    return {
      kind: "not_settleable",
      message: "This instalment was cancelled or skipped, so it can't be paid.",
      technical: raw,
      retryable: false,
    };
  if (
    lower.includes("config_error") ||
    lower.includes("invalid api key") ||
    lower.includes("no api key") ||
    lower.includes("apikey") ||
    lower.includes("missing supabase environment variable")
  )
    return {
      kind: "invalid_api_key",
      message: "App configuration error.",
      action: "Please contact support.",
      technical: raw,
      retryable: false,
    };
  if (
    lower.includes("pgrst205") ||
    lower.includes("schema cache") ||
    lower.includes("could not find the table") ||
    (lower.includes("relation") && lower.includes("does not exist"))
  ) {
    console.error("[BillBuddy Database Error] Schema/table missing:", raw);
    return {
      kind: "missing_table",
      message: "Service temporarily unavailable.",
      action: "Please try again in a few minutes.",
      technical: raw,
      retryable: true,
    };
  }
  if (lower.includes("account_suspended") || lower.includes("account suspended"))
    return {
      kind: "account_suspended",
      message: "Your account has been suspended.",
      action: "Contact support for help.",
      technical: raw,
      retryable: false,
    };
  if (lower.includes("account_deactivated") || lower.includes("account_closed"))
    return {
      kind: "account_deactivated",
      message: "Your account has been deactivated.",
      action: "Contact support for help.",
      technical: raw,
      retryable: false,
    };
  if (
    lower.includes("missing_account") ||
    lower.includes("account not found") ||
    lower.includes("account status could not be verified") ||
    lower.includes("db_error: profile lookup")
  )
    return {
      kind: "missing_account",
      message: "Setting up your account...",
      action: "Please wait a moment and refresh.",
      technical: raw,
      retryable: true,
    };
  if (
    lower.includes("permission denied") ||
    lower.includes("42501") ||
    lower.includes("insufficient_privilege") ||
    lower.includes("violates row-level security") ||
    lower.includes("rls")
  )
    return {
      kind: "rls_denied",
      message: "You do not have permission to do this.",
      technical: raw,
      retryable: false,
    };
  if (
    lower.includes("auth_missing") ||
    lower.includes("authorization header") ||
    lower.includes("no authorization header provided") ||
    lower.includes("must be signed in")
  )
    return {
      kind: "auth_missing",
      message: "Please sign in to continue.",
      action: "Sign in",
      technical: raw,
      retryable: false,
    };
  if (
    lower.includes("jwt expired") ||
    lower.includes("token is expired") ||
    lower.includes("token has expired") ||
    lower.includes("token expired") ||
    lower.includes("refresh_token_not_found") ||
    lower.includes("auth_invalid:")
  )
    return {
      kind: "session_expired",
      message: "Your session has expired.",
      action: "Sign in again",
      technical: raw,
      retryable: false,
    };
  if (lower.includes("rate limit") || lower.includes("429") || lower.includes("too many requests"))
    return {
      kind: "rate_limit",
      message: "Too many requests.",
      action: "Wait a moment and try again.",
      technical: raw,
      retryable: true,
    };
  if (
    lower.includes("failed to fetch") ||
    lower.includes("network error") ||
    lower.includes("networkerror") ||
    lower.includes("econnrefused") ||
    lower.includes("load failed") ||
    lower.includes("timeout")
  )
    return {
      kind: "network",
      message: "Network error.",
      action: "Check your connection and try again.",
      technical: raw,
      retryable: true,
    };
  if (
    lower.includes("validation") ||
    lower.includes("invalid input") ||
    lower.includes("must be") ||
    lower.includes("required")
  )
    return {
      kind: "validation",
      message: raw.length < 160 ? raw : "Please check the details and try again.",
      technical: raw,
      retryable: false,
    };
  return {
    kind: "unknown",
    message: "Something went wrong.",
    action: "Please try again.",
    technical: raw,
    retryable: true,
  };
}
function toUserMessage(error) {
  const c = classifyError(error);
  return c.action ? `${c.message} ${c.action}` : c.message;
}
/**
 * View helpers that turn raw `bill_occurrences` rows into what the UI renders.
 * All status and money maths delegates to `src/lib/money.ts` so every screen
 * agrees on the numbers.
 */
/** Map one occurrence row into its rendered view for `today`. */
function toView(row, today) {
  const stored = row.status ?? "pending";
  const status = deriveOccurrenceStatus(stored, row.scheduled_date, today);
  const amount = Number(row.actual_amount ?? row.expected_amount);
  return {
    id: row.id,
    billId: row.bill_id,
    title: row.bill?.title ?? "Bill",
    category: row.bill?.category ?? "other",
    amount,
    dueDate: row.scheduled_date,
    status,
    storedStatus: stored,
    isRecurring: (row.bill?.repeat_type ?? "none") !== "none",
    repeatType: row.bill?.repeat_type ?? "none",
    upiId: row.bill?.upi_id ?? null,
    notes: row.bill?.notes ?? null,
    paidAt: row.paid_at,
    reminderDaysBefore: row.bill?.reminder_days_before ?? 3,
    reminderTime: row.bill?.reminder_time ?? "09:00",
    reminderEmail: row.bill?.reminder_email ?? null,
    isActive: row.bill?.is_active ?? true,
    isSettled: TERMINAL_STATUSES.includes(stored),
    createdAt: row.bill?.created_at ?? row.scheduled_date,
  };
}
function toViews(rows, today) {
  return rows.map((row) => toView(row, today));
}
/** Most urgent first, then earliest due date. */
function byUrgency(a, b) {
  const byStatus = statusPriority(a.status) - statusPriority(b.status);
  return byStatus !== 0 ? byStatus : a.dueDate.localeCompare(b.dueDate);
}
/** Unsettled instalments only — what the user still owes. */
function openOccurrences(views) {
  return views.filter((view) => !view.isSettled);
}
/**
 * Tracks auth state, exposes the current user and a signOut helper.
 *
 * Pass `redirectTo` to auto-redirect once the auth state is known:
 *   useAuth({ redirectTo: "/login", when: "signed-out" })
 *   useAuth({ redirectTo: "/", when: "signed-in" })
 */
function useAuth(options) {
  const navigate = useNavigate();
  const router = useRouter();
  const [session, setSession] = (0, import_react.useState)(null);
  const [loading, setLoading] = (0, import_react.useState)(true);
  (0, import_react.useEffect)(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setLoading(false);
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);
  const { redirectTo, when = "signed-out" } = options ?? {};
  (0, import_react.useEffect)(() => {
    if (loading || !redirectTo) return;
    if (when === "signed-out" ? !session : !!session)
      navigate({
        to: redirectTo,
        replace: true,
      });
  }, [loading, session, redirectTo, when, navigate]);
  const signOut = (0, import_react.useCallback)(async () => {
    await supabase.auth.signOut();
    await router.invalidate();
    navigate({
      to: "/login",
      replace: true,
    });
  }, [navigate, router]);
  return {
    session,
    user: session?.user ?? null,
    loading,
    isAuthenticated: !!session,
    signOut,
  };
}
/**
 * Server-authoritative bill operations.
 *
 * Every write is validated and executed on the server as the signed-in user,
 * so the browser can never set `user_id`, invent an amount, or mark a bill
 * paid without a corresponding recorded transaction.
 */
var dayString = stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a YYYY-MM-DD date");
var repeatType = enumType(["none", "weekly", "monthly", "quarterly", "yearly", "custom"]);
var billInput = objectType({
  title: stringType().trim().min(1, "Title is required").max(120),
  amount: numberType().positive("Amount must be greater than zero").max(1e9),
  category: stringType().trim().min(1).max(60).default("general"),
  due_date: dayString,
  repeat_type: repeatType.default("none"),
  repeat_interval: numberType().int().min(1).max(365).default(1),
  repeat_end_date: dayString.nullable().optional(),
  reminder_days_before: numberType().int().min(0).max(60).default(3),
  reminder_time: stringType().trim().default("09:00"),
  reminder_email: stringType().trim().email("Valid email required").nullable().optional(),
  upi_id: stringType().trim().max(120).nullable().optional(),
  notes: stringType().trim().max(1e3).nullable().optional(),
  amount_type: enumType(["fixed", "variable"]).default("fixed"),
});
/** Create a bill and materialise its schedule. */
var createBill = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => billInput.parse(data))
  .handler(createSsrRpc("bd51883b8bdc04a3d1f92f5a189ab5159b6d7c5bbbe7e1ba15d91f22eb8c7c7a"));
var billUpdate = billInput.partial().extend({
  id: stringType().uuid(),
  is_active: booleanType().optional(),
});
/** Update a bill and reconcile its future schedule. */
var updateBill = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => billUpdate.parse(data))
  .handler(createSsrRpc("c0ec70a4d11699d6a8f98d4b41d01ac58198cfcf4a9669bc57c8bd7743ce5dbf"));
/**
 * Delete a bill. Refused once any instalment has been settled — deleting then
 * would cascade away paid occurrences and orphan their transactions. Callers
 * should archive (pause) such bills instead.
 */
var deleteBill = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(createSsrRpc("bb510b492382fcdacf2f057e6c5016c45f4358942794fea686df0fc51146667a"));
/**
 * Pause or resume a bill. Pausing stops future instalments from being
 * scheduled while keeping every settled and open past instalment intact.
 */
var setBillActive = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      id: stringType().uuid(),
      is_active: booleanType(),
    }).parse(data),
  )
  .handler(createSsrRpc("b724ab14b08d60a758c78aca2a1da587c2daf057c58af4a0b1d33e7d3421e9ed"));
/**
 * Record a real, user-confirmed payment against one occurrence.
 *
 * The server writes the money movement (`transactions`) and the schedule state
 * (`bill_occurrences`) together, and refuses to settle an occurrence twice.
 * `payment_method` is recorded verbatim so a UPI handoff is never presented as
 * an automatically verified payment.
 */
var paymentInput = objectType({
  occurrence_id: stringType().uuid(),
  amount: numberType().positive().max(1e9),
  paid_on: dayString,
  payment_method: enumType(["upi", "cash", "card", "netbanking", "autopay", "other"]),
  external_reference: stringType().trim().max(120).nullable().optional(),
  notes: stringType().trim().max(500).nullable().optional(),
});
var recordOccurrencePayment = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => paymentInput.parse(data))
  .handler(createSsrRpc("fdd2330fe72feb9a8bde572b7f9c75ae94c6df6858848d58a49dbbf6f9d2bd40"));
/** Skip a single instalment without paying it (e.g. a month you were not billed). */
var skipOccurrence = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ occurrence_id: stringType().uuid() }).parse(data))
  .handler(createSsrRpc("89dd2d75718ea0096023ace60767b941a5c375c3f18722c026269bceee62a804"));
/**
 * Refresh schedules for every active bill of the signed-in user. Safe to call
 * repeatedly — it is idempotent by construction.
 */
var syncSchedules = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("664a205c346e20a332682aa729e1f6edf9a0c734dcb5107ad709c41c6d0b021a"));
/**
 * Server-authoritative money operations and the single read snapshot the app
 * renders from. Components never write to the database directly.
 */
stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a YYYY-MM-DD date");
/**
 * Everything the dashboard, bills, money, history and analytics screens need,
 * read in one authenticated round trip so no two screens can disagree.
 */
var getFinanceSnapshot = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("230d40f633954a76cea531b47caa3687070fef87b7b7fdf50516fc96eddb60fb"));
var budgetInput = objectType({
  category: stringType().trim().min(1).max(60),
  amount: numberType().positive("Enter a valid amount.").max(1e9),
  period: enumType(["weekly", "monthly", "yearly"]).default("monthly"),
});
var saveBudget = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => budgetInput.parse(data))
  .handler(createSsrRpc("8e88b37c58d2b3511ef2bd45f25ea063d43f061b84cf7e6cfd239ebc40f91ae9"));
var removeBudget = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(createSsrRpc("c136a13b63d9772e55b4ac285818970d6bdb7979ebdce6d4c8bf4fc0a27c4070"));
var profileInput = objectType({
  full_name: stringType().trim().max(120).nullable().optional(),
  mobile: stringType().trim().max(20).nullable().optional(),
  default_upi_id: stringType().trim().max(120).nullable().optional(),
  avatar_url: stringType().trim().max(500).nullable().optional(),
  onboarding_completed: booleanType().optional(),
  onboarding_step: numberType().int().min(0).max(10).optional(),
});
var saveProfile = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => profileInput.parse(data))
  .handler(createSsrRpc("89bf3607065c49f85aa2ce8b436aff1444770828741e86fb279f040cd2ba2357"));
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
var saveSettings = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => settingsInput.parse(data))
  .handler(createSsrRpc("0b98e5c74c23bbdb2cac6fbbba6d33fee875c81a4658520069afe92f1339a86d"));
/**
 * Server-authoritative ledger API.
 *
 * Every read is filtered, paginated and RLS-scoped in the database; every
 * write is validated here and performed with a privileged client only after
 * the caller's ownership has been proven. The browser has no write grant on
 * `transactions`, so this module is the only mutation path.
 */
var day = stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date");
var optionalText = (max) => stringType().trim().max(max).nullable().optional();
var filterSchema = objectType({
  search: stringType().trim().max(120).nullable().optional(),
  type: enumType(["all", ...TRANSACTION_TYPES]).default("all"),
  status: enumType(["all", ...TRANSACTION_STATUSES]).default("all"),
  category: stringType().trim().max(60).nullable().optional(),
  payment_method: stringType().trim().max(40).nullable().optional(),
  from: day.nullable().optional(),
  to: day.nullable().optional(),
});
var listSchema = filterSchema.extend({
  page: numberType().int().min(0).max(1e4).default(0),
  pageSize: numberType().int().min(1).max(200).default(50),
});
createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .validator((data) => listSchema.parse(data ?? {}))
  .handler(createSsrRpc("622240c5a819b7cd3a6041395326cb503accbc27c894289c987c22bef9ffa5d5"));
createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(createSsrRpc("8e084478adb8eff83f635e4e82c31098aaefd43b9ffb8173bb04d89047fa066f"));
var createSchema = objectType({
  type: enumType(MANUAL_TYPES),
  amount: numberType()
    .finite()
    .refine((v) => Math.abs(v) > 0 && Math.abs(v) <= 1e9, {
      message: "Enter an amount greater than 0",
    }),
  category: stringType().trim().min(1).max(60),
  description: optionalText(200),
  date: day,
  payment_method: enumType(PAYMENT_METHODS).nullable().optional(),
  notes: optionalText(500),
  currency: stringType().trim().length(3).default("INR"),
  client_request_id: stringType().trim().min(8).max(64),
});
/**
 * Record a manual money movement. `client_request_id` makes the write
 * idempotent: a double click, a retry or a refresh mid-request all resolve to
 * the same single row.
 */
var createTransaction = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => createSchema.parse(data))
  .handler(createSsrRpc("ab919334af3252f8a52f2cb3574efee04b3c61004549b6412acfc52219f70f69"));
var updateSchema = objectType({
  id: stringType().uuid(),
  amount: numberType().finite().optional(),
  category: stringType().trim().min(1).max(60).optional(),
  description: optionalText(200),
  date: day.optional(),
  payment_method: enumType(PAYMENT_METHODS).nullable().optional(),
  notes: optionalText(500),
});
/** Edit a manual entry. Engine/provider records are immutable from the client. */
var updateTransaction = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => updateSchema.parse(data))
  .handler(createSsrRpc("579ad3577862a3ff4e0e7fb0c8500a26ac0d6d61f4d659e1ab5121cc93fed5af"));
/** Delete a manual entry. Settled bill payments and reversals stay auditable. */
var deleteTransaction = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(createSsrRpc("22b105e4b63762296b8e0ff8656acd903d312c8032d6ba8fb1f52c71da843028"));
/**
 * Reverse a settled movement by writing an offsetting record and linking the
 * two. The original row is never rewritten or deleted, so history stays true.
 */
var reverseTransaction = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      id: stringType().uuid(),
      reason: stringType().trim().max(200).optional(),
      client_request_id: stringType().trim().min(8).max(64),
    }).parse(data),
  )
  .handler(createSsrRpc("fade59900229deace52f8d06b23e7d1514f49a735d2ba46be0850623037c4482"));
var exportSchema = filterSchema.extend({ format: enumType(["csv", "json"]).default("csv") });
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => exportSchema.parse(data ?? {}))
  .handler(createSsrRpc("0c9b47f9eb9d16d840169d87ce0d46c0707260f54ca63de6388f8720da8b45b8"));
var ALLOWED_MIME = ["image/png", "image/jpeg", "image/webp", "image/heic", "application/pdf"];
var MAX_FILE_BYTES = 5 * 1024 * 1024;
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      transaction_id: stringType().uuid(),
      file_name: stringType().trim().min(1).max(120),
      mime_type: enumType(ALLOWED_MIME),
      file_size: numberType().int().positive().max(MAX_FILE_BYTES),
    }).parse(data),
  )
  .handler(createSsrRpc("ea7b5a696c7d4d403c128dfbee2653fca55b5adaa50312efbfb55139deaaa1b9"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      transaction_id: stringType().uuid(),
      storage_path: stringType().min(3).max(400),
      file_name: stringType().trim().min(1).max(120),
      mime_type: enumType(ALLOWED_MIME),
      file_size: numberType().int().positive().max(MAX_FILE_BYTES),
    }).parse(data),
  )
  .handler(createSsrRpc("abe0e99452a9aaf42795bc0bc5f53ea7fcee13735bdc3a1208f5fe262c5bc270"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(createSsrRpc("af58c07481dd1665a212650c11f39f7213f1b499b9c36b7229b2d687504a3042"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(createSsrRpc("b869a643f4cc1a112944269ffba60f3514b301d188740a78bd778ea25f9f9434"));
/**
 * Tiny broadcast channel so every mounted screen refetches after any screen
 * performs a financial mutation. Prevents one tab/page showing stale money.
 */
var listeners = /* @__PURE__ */ new Map();
/** Notify subscribers that server-side financial state changed. */
function bumpFinance(sourceId) {
  for (const [id, listener] of listeners) {
    if (sourceId && id === sourceId) continue;
    listener(sourceId);
  }
}
/** Subscribe a refresh callback for the lifetime of the component. */
function useFinanceSync(onChange, subscriberId) {
  (0, import_react.useEffect)(() => {
    const id = subscriberId || Math.random().toString(36).slice(2);
    listeners.set(id, () => onChange());
    return () => {
      listeners.delete(id);
    };
  }, [onChange, subscriberId]);
}
/**
 * The app's single financial data source.
 *
 * Reads come from one authenticated server snapshot; every mutation goes
 * through a server function and is followed by a full refresh, so the screen
 * can never show a state the server did not confirm.
 */
var EMPTY = {
  bills: [],
  occurrences: [],
  transactions: [],
  spends: [],
  ledgerDelta: 0,
  budgets: [],
  settings: null,
  profile: null,
};
/**
 * Schedule materialisation runs at most once per page session and is awaited
 * before the first read, so React renders never trigger schedule writes.
 */
var scheduleSyncPromise = null;
function useFinance() {
  const snapshotFn = useServerFn(getFinanceSnapshot);
  const syncFn = useServerFn(syncSchedules);
  const [snapshot, setSnapshot] = (0, import_react.useState)(EMPTY);
  const snapshotRef = (0, import_react.useRef)(snapshot);
  snapshotRef.current = snapshot;
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [refreshing, setRefreshing] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const mounted = (0, import_react.useRef)(true);
  const instanceId = (0, import_react.useRef)(Math.random().toString(36).slice(2)).current;
  (0, import_react.useEffect)(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const load = (0, import_react.useCallback)(
    async (mode = "refresh") => {
      if (mode === "initial") setLoading(true);
      else setRefreshing(true);
      try {
        const firstRun = !scheduleSyncPromise;
        if (firstRun)
          scheduleSyncPromise = syncFn({}).catch((e) => {
            console.error("[schedule sync]", e);
            return null;
          });
        const data = await snapshotFn({});
        if (!mounted.current) return;
        setSnapshot(data);
        setError(null);
        if (firstRun)
          scheduleSyncPromise?.then((result) => {
            if (
              (result && typeof result === "object" && "created" in result
                ? result.created > 0 || result.removed > 0
                : false) &&
              mounted.current
            )
              load("refresh");
          });
      } catch (e) {
        console.error("[useFinance] Error loading financial data:", e);
        if (!mounted.current) return;
        setError(classifyError(e).message);
      } finally {
        if (mounted.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [snapshotFn, syncFn],
  );
  (0, import_react.useEffect)(() => {
    load("initial");
  }, [load]);
  const reload = (0, import_react.useCallback)(() => load("refresh"), [load]);
  useFinanceSync(reload, instanceId);
  /** Run a server mutation, then refresh authoritative data before resolving. */
  const mutate = (0, import_react.useCallback)(
    async (action) => {
      const result = await action();
      await load("refresh");
      bumpFinance(instanceId);
      return result;
    },
    [load, instanceId],
  );
  const createBill$1 = useServerFn(createBill);
  const updateBill$1 = useServerFn(updateBill);
  const deleteBill$1 = useServerFn(deleteBill);
  const setBillActive$1 = useServerFn(setBillActive);
  const recordPayment = useServerFn(recordOccurrencePayment);
  const skip = useServerFn(skipOccurrence);
  const createTransaction$1 = useServerFn(createTransaction);
  const updateTransaction$1 = useServerFn(updateTransaction);
  const deleteTransaction$1 = useServerFn(deleteTransaction);
  const reverseTransaction$1 = useServerFn(reverseTransaction);
  const saveBudget$1 = useServerFn(saveBudget);
  const removeBudget$1 = useServerFn(removeBudget);
  const createSpend$1 = useServerFn(createSpend);
  const updateSpend$1 = useServerFn(updateSpend);
  const deleteSpend$1 = useServerFn(deleteSpend);
  const actions = (0, import_react.useMemo)(
    () => ({
      createBill: (data) => mutate(() => createBill$1({ data })),
      updateBill: (data) => mutate(() => updateBill$1({ data })),
      createSpend: (data) => mutate(() => createSpend$1({ data })),
      updateSpend: (data) => mutate(() => updateSpend$1({ data })),
      deleteSpend: (id) => mutate(() => deleteSpend$1({ data: { id } })),
      deleteBill: async (id) => {
        const prev = snapshotRef.current;
        setSnapshot((current) => ({
          ...current,
          bills: current.bills.filter((b) => b.id !== id),
          occurrences: current.occurrences.filter((o) => o.bill_id !== id || o.status === "paid"),
        }));
        try {
          const result = await deleteBill$1({ data: { id } });
          await load("refresh");
          bumpFinance(instanceId);
          return result;
        } catch (err) {
          setSnapshot(prev);
          throw err;
        }
      },
      setBillActive: async (id, isActive) => {
        const prev = snapshotRef.current;
        setSnapshot((current) => ({
          ...current,
          bills: current.bills.map((b) =>
            b.id === id
              ? {
                  ...b,
                  is_active: isActive,
                }
              : b,
          ),
        }));
        try {
          const result = await setBillActive$1({
            data: {
              id,
              is_active: isActive,
            },
          });
          await load("refresh");
          bumpFinance(instanceId);
          return result;
        } catch (err) {
          setSnapshot(prev);
          throw err;
        }
      },
      recordPayment: async (data) => {
        const prev = snapshotRef.current;
        setSnapshot((current) => {
          const idx = current.occurrences.findIndex((o) => o.id === data.occurrence_id);
          if (idx === -1) return current;
          const target = current.occurrences[idx];
          if (!target) return current;
          const updatedOcc = {
            ...target,
            status: "paid",
            actual_amount: data.amount,
            paid_at: /* @__PURE__ */ new Date().toISOString(),
          };
          const nextOccurrences = [...current.occurrences];
          nextOccurrences[idx] = updatedOcc;
          return {
            ...current,
            occurrences: nextOccurrences,
            ledgerDelta: round2(Number(current.ledgerDelta ?? 0) - data.amount),
          };
        });
        try {
          const result = await recordPayment({ data });
          await load("refresh");
          bumpFinance(instanceId);
          return result;
        } catch (err) {
          setSnapshot(prev);
          throw err;
        }
      },
      skipOccurrence: (occurrenceId) =>
        mutate(() => skip({ data: { occurrence_id: occurrenceId } })),
      createTransaction: (data) => mutate(() => createTransaction$1({ data })),
      updateTransaction: (data) => mutate(() => updateTransaction$1({ data })),
      deleteTransaction: (id) => mutate(() => deleteTransaction$1({ data: { id } })),
      reverseTransaction: (id, reason) =>
        mutate(() =>
          reverseTransaction$1({
            data: {
              id,
              client_request_id: crypto.randomUUID(),
              ...(reason ? { reason } : {}),
            },
          }),
        ),
      saveBudget: (data) => mutate(() => saveBudget$1({ data })),
      removeBudget: (id) => mutate(() => removeBudget$1({ data: { id } })),
    }),
    [
      mutate,
      load,
      instanceId,
      createBill$1,
      updateBill$1,
      deleteBill$1,
      setBillActive$1,
      recordPayment,
      skip,
      createTransaction$1,
      updateTransaction$1,
      deleteTransaction$1,
      reverseTransaction$1,
      saveBudget$1,
      removeBudget$1,
      createSpend$1,
      updateSpend$1,
      deleteSpend$1,
    ],
  );
  const today = todayInTimeZone();
  return {
    ...(0, import_react.useMemo)(() => deriveFinance(snapshot, today), [snapshot, today]),
    snapshot,
    today,
    loading,
    refreshing,
    error,
    reload,
    actions,
  };
}
/**
 * Every headline number the app shows, computed once from the snapshot with
 * the shared engine. Exported so it can be unit-tested without React.
 */
function deriveFinance(snapshot, today) {
  const occurrences = toViews(snapshot.occurrences, today);
  const open = openOccurrences(occurrences);
  const transactions = snapshot.transactions;
  const month = monthBounds(today);
  const prevMonth = previousMonthBounds(today);
  const weekEnd = addDays(today, 7);
  const available = round2(
    Number(snapshot.settings?.starting_balance ?? 0) + Number(snapshot.ledgerDelta ?? 0),
  );
  const overdue = open.filter((o) => o.status === "overdue");
  const dueToday = open.filter((o) => o.status === "due_today");
  const dueThisWeek = open.filter((o) => o.dueDate >= today && o.dueDate <= weekEnd);
  const paid = occurrences.filter((o) => o.storedStatus === "paid");
  const obligationRows = snapshot.occurrences.map((row) => ({
    scheduled_date: row.scheduled_date,
    expected_amount: Number(row.expected_amount),
    actual_amount: row.actual_amount === null ? null : Number(row.actual_amount),
    status: row.status,
  }));
  const obligationsThisMonth = upcomingObligations(obligationRows, today, month.end);
  const obligationsAll = upcomingObligations(obligationRows, today);
  const monthSpending = totalSpending(transactions, month.start, month.end);
  const monthIncomeActual = totalIncome(transactions, month.start, month.end);
  const prevMonthSpending = totalSpending(transactions, prevMonth.start, prevMonth.end);
  const monthlyIncome = Number(snapshot.settings?.monthly_income ?? 0) || monthIncomeActual;
  const monthlyBudgetLimit = Number(snapshot.settings?.monthly_budget ?? 0);
  const spend = safeToSpend({
    available,
    reserved: obligationsThisMonth,
    savingsCommitment: 0,
    daysRemaining: daysRemainingInMonth(today),
  });
  const categorySpend = spendingByCategory(transactions, month.start, month.end);
  const spentByCategory = new Map(categorySpend.map((c) => [c.category, c.amount]));
  const budgets = snapshot.budgets.map((budget) => ({
    ...budget,
    progress: budgetProgress(Number(budget.amount), spentByCategory.get(budget.category) ?? 0),
  }));
  const overallBudget = budgetProgress(monthlyBudgetLimit, monthSpending);
  return {
    occurrences,
    openOccurrences: open,
    overdue,
    dueToday,
    dueThisWeek,
    paidOccurrences: paid,
    totals: {
      available,
      overdueAmount: round2(overdue.reduce((sum, o) => sum + o.amount, 0)),
      dueTodayAmount: round2(dueToday.reduce((sum, o) => sum + o.amount, 0)),
      dueThisWeekAmount: round2(dueThisWeek.reduce((sum, o) => sum + o.amount, 0)),
      obligationsThisMonth,
      obligationsAll,
      monthSpending,
      monthIncome: monthIncomeActual,
      prevMonthSpending,
      monthlyIncome,
      monthlyBudgetLimit,
    },
    spend,
    budgets,
    overallBudget,
    categorySpend,
    month,
  };
}
/**
 * Single source of truth for bill categories: outline icon, label and accent color.
 * Shared by the dashboard, modals, history and analytics so a category always
 * looks identical everywhere.
 */
var CATEGORY_OPTIONS = [
  {
    key: "electricity",
    label: "Electricity",
    icon: Lightbulb,
    color: "#4B1D3F",
  },
  {
    key: "water",
    label: "Water",
    icon: Droplets,
    color: "#5E3A70",
  },
  {
    key: "internet",
    label: "Internet",
    icon: Wifi,
    color: "#8E6FA8",
  },
  {
    key: "mobile",
    label: "Mobile",
    icon: Smartphone,
    color: "#7A4A6B",
  },
  {
    key: "rent",
    label: "Rent",
    icon: House,
    color: "#6B2C59",
  },
  {
    key: "gas",
    label: "Gas",
    icon: Flame,
    color: "#93627F",
  },
  {
    key: "subscription",
    label: "Subscription",
    icon: Tv,
    color: "#A98AC0",
  },
  {
    key: "insurance",
    label: "Insurance",
    icon: ShieldCheck,
    color: "#3F5E52",
  },
  {
    key: "loan",
    label: "Loan",
    icon: Banknote,
    color: "#37132D",
  },
  {
    key: "other",
    label: "Other",
    icon: Receipt,
    color: "#6E5B69",
  },
];
var BY_KEY = new Map(CATEGORY_OPTIONS.map((c) => [c.key, c]));
var FALLBACK = CATEGORY_OPTIONS[CATEGORY_OPTIONS.length - 1];
/** Look up a category descriptor, falling back to "Other" for unknown keys. */
function category(key) {
  return (
    BY_KEY.get(key) ?? {
      ...FALLBACK,
      key,
      label: key || FALLBACK.label,
    }
  );
}
/** Money-tracking categories (separate from bill categories). */
var EXPENSE_CATEGORIES = [
  {
    key: "food",
    label: "Food",
    icon: Utensils,
    color: "#4B1D3F",
  },
  {
    key: "transport",
    label: "Transport",
    icon: Car,
    color: "#5E3A70",
  },
  {
    key: "shopping",
    label: "Shopping",
    icon: ShoppingBag,
    color: "#A98AC0",
  },
  {
    key: "entertainment",
    label: "Fun",
    icon: MonitorPlay,
    color: "#8E6FA8",
  },
  {
    key: "health",
    label: "Health",
    icon: Heart,
    color: "#3F5E52",
  },
  {
    key: "education",
    label: "Education",
    icon: BookOpen,
    color: "#6B2C59",
  },
  {
    key: "other_expense",
    label: "Other",
    icon: CreditCard,
    color: "#6E5B69",
  },
];
var INCOME_CATEGORIES = [
  {
    key: "salary",
    label: "Salary",
    icon: Briefcase,
    color: "#278A63",
  },
  {
    key: "freelance",
    label: "Freelance",
    icon: Laptop,
    color: "#3F5E52",
  },
  {
    key: "investment",
    label: "Investment",
    icon: TrendingUp,
    color: "#5E3A70",
  },
  {
    key: "gift",
    label: "Gift",
    icon: Gift,
    color: "#A98AC0",
  },
  {
    key: "other_income",
    label: "Other",
    icon: Wallet,
    color: "#6E5B69",
  },
];
new Map([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].map((c) => [c.key, c]));
/**
 * BillBuddy Official Branding Components
 * Derived directly from the official mascot artwork and wordmark.
 */
function BillBuddyLogo({ size = 24, className = "", alt = "BillBuddy Mascot" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
    src: "/billbuddy-icon.png",
    alt,
    width: size,
    height: size,
    className: `shrink-0 object-contain select-none ${className}`,
    loading: "lazy",
    decoding: "async",
  });
}
var REPEAT_LABEL$1 = {
  weekly: "Weekly",
  monthly: "Monthly",
  quarterly: "3 mo",
  yearly: "Yearly",
  custom: "Custom",
};
/** Compute human-friendly due status text, badge styling, and animation category */
function getStatusDetails(dueDate, today, isSettled) {
  if (isSettled)
    return {
      statusType: "completed",
      label: "Completed",
      className:
        "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60",
    };
  const parts1 = dueDate.split("-").map(Number);
  const parts2 = today.split("-").map(Number);
  const y1 = parts1[0] ?? 0;
  const m1 = parts1[1] ?? 1;
  const d1 = parts1[2] ?? 1;
  const y2 = parts2[0] ?? 0;
  const m2 = parts2[1] ?? 1;
  const d2 = parts2[2] ?? 1;
  const due = new Date(y1, m1 - 1, d1).getTime();
  const now = new Date(y2, m2 - 1, d2).getTime();
  const diffDays = Math.round((due - now) / (1e3 * 60 * 60 * 24));
  if (diffDays < 0) {
    const overdueDays = Math.abs(diffDays);
    return {
      statusType: "overdue",
      label: overdueDays === 1 ? "Overdue 1 day" : `Overdue ${overdueDays} days`,
      className:
        "bg-rose-50 text-rose-700 border-rose-200/90 font-medium dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60",
    };
  }
  if (diffDays === 0)
    return {
      statusType: "due-soon",
      label: "Due today",
      className:
        "bg-amber-50 text-amber-700 border-amber-200/90 font-medium dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60",
    };
  if (diffDays === 1)
    return {
      statusType: "due-soon",
      label: "Due tomorrow",
      className:
        "bg-amber-50/80 text-amber-800 border-amber-200/70 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-800/50",
    };
  if (diffDays <= 7)
    return {
      statusType: "upcoming",
      label: `Due in ${diffDays} days`,
      className:
        "bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800/60",
    };
  return {
    statusType: "upcoming",
    label: `Due ${d1} ${
      ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m1 - 1]
    }`,
    className:
      "bg-slate-100/80 text-slate-700 border-slate-200/80 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-700/60",
  };
}
function BillCard({ occurrence, today, index = 0, onSelect }) {
  const cat = category(occurrence.category);
  const settled = occurrence.isSettled;
  const statusDetails = getStatusDetails(occurrence.dueDate, today, settled);
  const statusClass = `status-${statusDetails.statusType}`;
  const floatClass = !settled ? "bill-card-floating" : "";
  const floatDelay = `${((index % 5) * 0.4).toFixed(1)}s`;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
    onClick: () => onSelect?.(occurrence),
    className: `group bill-card-premium ${statusClass} ${floatClass} flex items-center justify-between gap-3.5 p-3.5 sm:p-4 cursor-pointer`,
    style: { animationDelay: floatDelay },
    role: "button",
    tabIndex: 0,
    onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect?.(occurrence);
      }
    },
    "aria-label": `${occurrence.title}, ${formatAmount(occurrence.amount)}, ${statusDetails.label}`,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "flex items-center gap-3 min-w-0",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
            "aria-hidden": "true",
            className:
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-200/60 overflow-hidden p-1 transition-all duration-200 group-hover:scale-108 group-hover:shadow-md",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillBuddyLogo, {
              size: 28,
              className: "h-full w-full object-contain",
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "min-w-0",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                className:
                  "truncate text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-indigo-400 transition-colors leading-snug",
                children: occurrence.title,
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "mt-1 flex items-center gap-1.5 flex-wrap",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: `inline-flex items-center rounded-full px-2 py-0.5 text-[11px] border transition-colors duration-200 ${statusDetails.className}`,
                    children: settled
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                          className: "inline-flex items-center gap-1",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                              className: "h-3 w-3 stroke-[2.5]",
                            }),
                            " Paid",
                          ],
                        })
                      : occurrence.isRecurring
                        ? `Next: ${statusDetails.label}`
                        : statusDetails.label,
                  }),
                  occurrence.isRecurring &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                      className:
                        "inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-full border border-indigo-200/70 dark:border-indigo-800/50",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, {
                          className: "h-3 w-3 text-indigo-500 dark:text-indigo-400 stroke-[2.2]",
                        }),
                        REPEAT_LABEL$1[occurrence.repeatType] ?? "Recurring",
                      ],
                    }),
                  occurrence.reminderTime &&
                    !settled &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                      className:
                        "inline-flex items-center gap-0.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
                          className: "h-3 w-3 text-slate-400 dark:text-slate-500 stroke-[2]",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          children: occurrence.reminderTime.slice(0, 5),
                        }),
                      ],
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "flex items-center gap-2.5 shrink-0 text-right",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className:
                  "text-sm sm:text-base font-bold tabular-nums text-slate-900 dark:text-slate-100",
                children: formatAmount(occurrence.amount),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5",
                children: cat.label,
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className:
              "flex items-center text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-indigo-400 transition-all duration-200 group-hover:translate-x-0.5 pl-1",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
              className: "h-4 w-4 stroke-[2.2]",
            }),
          }),
        ],
      }),
    ],
  });
}
var REPEAT_LABEL = {
  none: "Does not repeat",
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
  quarterly: "Every 3 months",
  yearly: "Yearly",
  custom: "Custom",
};
function BillDetailsModal({
  open,
  occurrence,
  bill,
  today,
  working = false,
  onClose,
  onPay,
  onEdit,
  onDelete,
}) {
  if (!open || !occurrence) return null;
  const isCompleted = occurrence.isSettled || occurrence.storedStatus === "paid";
  const repeatText =
    bill?.repeat_type === "custom" && bill?.repeat_interval === 1
      ? "Daily"
      : (REPEAT_LABEL[bill?.repeat_type ?? occurrence.repeatType] ?? "Does not repeat");
  const reminderDays = bill?.reminder_days_before ?? occurrence.reminderDaysBefore ?? 3;
  bill?.reminder_time?.slice(0, 5) ?? occurrence.reminderTime;
  const reminderEmail = bill?.reminder_email ?? occurrence.reminderEmail;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm p-3 pb-6 sm:items-center sm:pb-3 animate-fade-in",
    onClick: onClose,
    role: "presentation",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "w-full max-w-md rounded-3xl glass-panel bg-white/95 border border-white/90 p-5 sm:p-6 shadow-2xl relative max-h-[92vh] overflow-y-auto animate-scale-in",
      onClick: (e) => e.stopPropagation(),
      role: "dialog",
      "aria-labelledby": "details-title",
      "aria-modal": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex items-center justify-between pb-3 border-b border-slate-100",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "min-w-0 pr-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  id: "details-title",
                  className: "text-lg font-bold text-slate-900 truncate leading-tight",
                  children: occurrence.title,
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-slate-500 mt-0.5",
                  children: "Bill Details & Settings",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              onClick: onClose,
              className:
                "flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer",
              "aria-label": "Close",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "mt-4 rounded-2xl bg-gradient-to-br from-blue-50/80 to-indigo-50/50 p-4 text-center border border-blue-100/80",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
              className: `inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-semibold mb-1.5 border ${isCompleted ? "bg-emerald-50 text-emerald-700 border-emerald-200" : occurrence.status === "overdue" ? "bg-rose-50 text-rose-700 border-rose-200 font-bold animate-pulse-soft" : "bg-amber-50 text-amber-700 border-amber-200"}`,
              children: isCompleted
                ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                        className: "h-3.5 w-3.5",
                      }),
                      " Completed",
                    ],
                  })
                : occurrence.status === "overdue"
                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
                          className: "h-3.5 w-3.5",
                        }),
                        " Overdue",
                      ],
                    })
                  : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
                          className: "h-3.5 w-3.5",
                        }),
                        " Due Soon",
                      ],
                    }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              className: "text-3xl font-extrabold text-slate-900 tabular-nums tracking-tight",
              children: formatAmount(occurrence.amount),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
              className: "text-xs text-slate-500 mt-1 font-medium",
              children: ["Due on ", occurrence.dueDate],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-4 space-y-2.5 divide-y divide-slate-100 text-xs",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center justify-between pt-1",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                  className: "flex items-center gap-2 text-slate-500 font-medium",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                      className: "h-4 w-4 text-slate-400",
                    }),
                    " Payment Deadline",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "font-semibold text-slate-900 tabular-nums",
                  children: occurrence.dueDate,
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center justify-between pt-2.5",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                  className: "flex items-center gap-2 text-slate-500 font-medium",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, {
                      className: "h-4 w-4 text-slate-400",
                    }),
                    " Recurrence",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "font-semibold text-slate-900",
                  children: repeatText,
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center justify-between pt-2.5",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                  className: "flex items-center gap-2 text-slate-500 font-medium",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
                      className: "h-4 w-4 text-slate-400",
                    }),
                    " Reminder Notice",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "font-semibold text-slate-900",
                  children:
                    reminderDays === 0
                      ? "On due date"
                      : `${reminderDays} days before & on due date`,
                }),
              ],
            }),
            reminderEmail &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center justify-between pt-2.5",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                    className: "flex items-center gap-2 text-slate-500 font-medium",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
                        className: "h-4 w-4 text-slate-400",
                      }),
                      " Reminder Email",
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "font-semibold text-slate-900 truncate max-w-[200px]",
                    children: reminderEmail,
                  }),
                ],
              }),
            occurrence.notes &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "pt-2.5",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "text-slate-500 font-medium block mb-1",
                    children: "Notes",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className:
                      "text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed",
                    children: occurrence.notes,
                  }),
                ],
              }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-6 flex flex-col gap-2",
          children: [
            !isCompleted
              ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                  type: "button",
                  disabled: working,
                  onClick: () => onPay(occurrence),
                  className:
                    "flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
                  children: working
                    ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                            className: "h-4 w-4 stroke-[2.5] animate-spin",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            children: "Completing...",
                          }),
                        ],
                      })
                    : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                            className: "h-4 w-4 stroke-[2.5]",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            children: "Mark as Completed",
                          }),
                        ],
                      }),
                })
              : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className:
                    "flex items-center justify-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 py-2.5 text-xs font-semibold text-emerald-700",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                      className: "h-4 w-4 stroke-[2.5]",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Completed" }),
                  ],
                }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "grid grid-cols-2 gap-2 mt-1",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: () => {
                    if (bill) onEdit(bill);
                  },
                  className:
                    "flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
                      className: "h-3.5 w-3.5 text-slate-500",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Bill" }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: () => onDelete(occurrence),
                  className:
                    "flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/50 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
                      className: "h-3.5 w-3.5 text-rose-500",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delete" }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
var REPEAT_OPTIONS = [
  {
    label: "Does not repeat",
    value: "none",
  },
  {
    label: "Daily",
    value: "daily",
  },
  {
    label: "Weekly",
    value: "weekly",
  },
  {
    label: "Monthly",
    value: "monthly",
  },
  {
    label: "Yearly",
    value: "yearly",
  },
];
var REMINDER_BEFORE_OPTIONS = [
  {
    label: "Due date only",
    days: 0,
  },
  {
    label: "1 day before",
    days: 1,
  },
  {
    label: "3 days before",
    days: 3,
  },
  {
    label: "7 days before",
    days: 7,
  },
];
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function BillFormModal({ open, bill, onClose, onSubmit }) {
  const { user } = useAuth();
  const isEdit = !!bill;
  const tomorrow = (0, import_react.useMemo)(
    () => toDay(addDays$1(/* @__PURE__ */ new Date(), 1)),
    [],
  );
  const [title, setTitle] = (0, import_react.useState)("");
  const [amount, setAmount] = (0, import_react.useState)("");
  const [dueDate, setDueDate] = (0, import_react.useState)(tomorrow);
  const [reminderEmail, setReminderEmail] = (0, import_react.useState)("");
  const [repeat, setRepeat] = (0, import_react.useState)("none");
  const [reminderDaysBefore, setReminderDaysBefore] = (0, import_react.useState)(3);
  const [notes, setNotes] = (0, import_react.useState)("");
  const [showNotes, setShowNotes] = (0, import_react.useState)(false);
  const [errors, setErrors] = (0, import_react.useState)({});
  const [submitting, setSubmitting] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (!open) return;
    if (bill) {
      setTitle(bill.title ?? "");
      setAmount(bill.amount ? String(bill.amount) : "");
      setDueDate(bill.due_date ?? tomorrow);
      setReminderEmail(bill.reminder_email ?? user?.email ?? "");
      if (bill.repeat_type === "custom" && bill.repeat_interval === 1) setRepeat("daily");
      else if (
        bill.repeat_type === "weekly" ||
        bill.repeat_type === "monthly" ||
        bill.repeat_type === "yearly"
      )
        setRepeat(bill.repeat_type);
      else setRepeat("none");
      setReminderDaysBefore(bill.reminder_days_before ?? 3);
      setNotes(bill.notes ?? "");
      setShowNotes(Boolean(bill.notes));
    } else {
      setTitle("");
      setAmount("");
      setDueDate(tomorrow);
      setReminderEmail(user?.email ?? "");
      setRepeat("none");
      setReminderDaysBefore(3);
      setNotes("");
      setShowNotes(false);
    }
    setErrors({});
  }, [open, bill, tomorrow, user?.email]);
  if (!open) return null;
  const validateForm = () => {
    const errs = {};
    if (!title.trim()) errs.title = "Bill name is required";
    const numAmount = Number(amount);
    if (!amount.trim() || Number.isNaN(numAmount) || !Number.isFinite(numAmount) || numAmount <= 0)
      errs.amount = "Enter a valid amount > ₹0";
    if (!dueDate) errs.dueDate = "Please select a due date";
    if (reminderEmail.trim() && !EMAIL_REGEX.test(reminderEmail.trim()))
      errs.reminderEmail = "Enter a valid email address";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!validateForm()) return;
    setSubmitting(true);
    try {
      let repeatType = "none";
      let repeatInterval = 1;
      if (repeat === "daily") {
        repeatType = "custom";
        repeatInterval = 1;
      } else if (repeat !== "none") repeatType = repeat;
      const preservedReminderTime = bill?.reminder_time?.slice(0, 5) ?? "09:00";
      await onSubmit({
        title: title.trim(),
        amount: Number(amount),
        category: "general",
        due_date: dueDate,
        reminder_time: preservedReminderTime,
        reminder_email: reminderEmail.trim() || null,
        repeat_type: repeatType,
        repeat_interval: repeatInterval,
        reminder_days_before: reminderDaysBefore,
        notes: notes.trim() || null,
        amount_type: "fixed",
      });
      onClose();
    } catch {
    } finally {
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm p-3 pb-safe sm:items-center animate-fade-in",
    onClick: onClose,
    role: "presentation",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "w-full max-w-md rounded-3xl glass-panel bg-white/95 border border-white/90 p-4 sm:p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-scale-in",
      onClick: (e) => e.stopPropagation(),
      role: "dialog",
      "aria-labelledby": "modal-title",
      "aria-modal": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex items-center justify-between pb-2.5 border-b border-slate-100",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  id: "modal-title",
                  className: "text-base sm:text-lg font-bold text-slate-900 leading-tight",
                  children: isEdit ? "Edit Bill" : "Add Bill",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-[11px] sm:text-xs text-slate-500 mt-0.5",
                  children: isEdit
                    ? "Update your bill details"
                    : "Schedule your bill and reminders",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              onClick: onClose,
              className:
                "flex h-7.5 w-7.5 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer",
              "aria-label": "Close",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
          onSubmit: handleSubmit,
          className: "mt-3 flex flex-col gap-3",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                  className: "block text-xs font-semibold text-slate-700 mb-1",
                  children: [
                    "Bill Name ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-rose-500",
                      children: "*",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  type: "text",
                  value: title,
                  onChange: (e) => setTitle(e.target.value),
                  placeholder: "e.g. Electricity, WiFi, Rent, College Fee",
                  className: `w-full h-10 px-3 rounded-xl border text-xs sm:text-sm font-medium bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.title ? "border-rose-400 ring-rose-200" : "border-slate-200"}`,
                  autoFocus: true,
                }),
                errors.title &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "text-[11px] text-rose-600 font-medium mt-0.5",
                    children: errors.title,
                  }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "grid grid-cols-2 gap-2.5 sm:gap-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                      className: "block text-xs font-semibold text-slate-700 mb-1",
                      children: [
                        "Amount (₹) ",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "text-rose-500",
                          children: "*",
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "relative",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className:
                            "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs sm:text-sm",
                          children: "₹",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                          type: "number",
                          step: "any",
                          min: "0",
                          value: amount,
                          onChange: (e) => setAmount(e.target.value),
                          placeholder: "0.00",
                          className: `w-full h-10 pl-7 pr-2.5 rounded-xl border text-xs sm:text-sm font-semibold tabular-nums bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.amount ? "border-rose-400 ring-rose-200" : "border-slate-200"}`,
                        }),
                      ],
                    }),
                    errors.amount &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-[11px] text-rose-600 font-medium mt-0.5",
                        children: errors.amount,
                      }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                      className: "block text-xs font-semibold text-slate-700 mb-1",
                      children: [
                        "Due Date ",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "text-rose-500",
                          children: "*",
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "relative",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                        type: "date",
                        value: dueDate,
                        onChange: (e) => setDueDate(e.target.value),
                        className: `w-full h-10 px-2.5 rounded-xl border text-xs sm:text-sm font-medium bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.dueDate ? "border-rose-400" : "border-slate-200"}`,
                      }),
                    }),
                    errors.dueDate &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-[11px] text-rose-600 font-medium mt-0.5",
                        children: errors.dueDate,
                      }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                  className: "block text-xs font-semibold text-slate-700 mb-1",
                  children: "Reminder Email",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "relative",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
                      className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                      type: "email",
                      value: reminderEmail,
                      onChange: (e) => setReminderEmail(e.target.value),
                      placeholder: "Where should reminders be sent?",
                      className: `w-full h-10 pl-9 pr-3 rounded-xl border text-xs sm:text-sm font-medium bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.reminderEmail ? "border-rose-400" : "border-slate-200"}`,
                    }),
                  ],
                }),
                errors.reminderEmail &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "text-[11px] text-rose-600 font-medium mt-0.5",
                    children: errors.reminderEmail,
                  }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                  className: "block text-xs font-semibold text-slate-700 mb-1",
                  children: "Repeat",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "flex flex-wrap gap-1.5",
                  children: REPEAT_OPTIONS.map((opt) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => setRepeat(opt.value),
                        className: `px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${repeat === opt.value ? "bg-blue-600 text-white shadow-sm" : "bg-slate-100 hover:bg-slate-200 text-slate-600"}`,
                        children: opt.label,
                      },
                      opt.value,
                    ),
                  ),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center justify-between mb-1",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                      className: "text-xs font-semibold text-slate-700",
                      children: "Advance Reminder",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-[10px] text-slate-400 font-medium",
                      children: "Due-date reminder is always sent",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "grid grid-cols-2 gap-1.5 sm:grid-cols-4",
                  children: REMINDER_BEFORE_OPTIONS.map((opt) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => setReminderDaysBefore(opt.days),
                        className: `py-1.5 px-2 rounded-lg text-xs font-medium text-center transition-all cursor-pointer ${reminderDaysBefore === opt.days ? "bg-blue-600 text-white shadow-sm" : "bg-slate-100 hover:bg-slate-200 text-slate-600"}`,
                        children: opt.label,
                      },
                      opt.days,
                    ),
                  ),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                  type: "button",
                  onClick: () => setShowNotes(!showNotes),
                  className:
                    "inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      children: showNotes ? "Hide Notes" : "+ Add Note",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
                      className: `h-3 w-3 transition-transform ${showNotes ? "rotate-180" : ""}`,
                    }),
                  ],
                }),
                showNotes &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
                    value: notes,
                    onChange: (e) => setNotes(e.target.value),
                    placeholder: "Optional payment reference, customer ID, or notes...",
                    rows: 2,
                    className:
                      "mt-1.5 w-full p-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none",
                  }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "pt-1",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                type: "submit",
                disabled: submitting,
                className:
                  "w-full h-10.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-md shadow-blue-500/25 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2",
                children: submitting
                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                          className: "h-4 w-4 animate-spin",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          children: "Saving...",
                        }),
                      ],
                    })
                  : isEdit
                    ? "Save Changes"
                    : "Add Bill",
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
/**
 * Premium Floating Bottom Navigation for BillBuddy.
 * Exactly three primary actions:
 *  1. LEFT: [ Bills ] (Receipt icon + "Bills", active indicator pill)
 *  2. CENTER: [ + ] (Prominent 3D raised blue-to-purple plus button, opens choice sheet)
 *  3. RIGHT: [ Spends ] (Cartoon wallet logo + "Spends", active indicator pill)
 */
function BottomNav({ activeSection, onSelectSection, onOpenAddChoice, onAddBill }) {
  const isBills = activeSection === "bills";
  const isSpends = activeSection === "spends";
  const handleCenterClick = () => {
    if (onOpenAddChoice) onOpenAddChoice();
    else if (onAddBill) onAddBill();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
    "aria-label": "BillBuddy navigation",
    className:
      "fixed bottom-3 sm:bottom-4 inset-x-0 z-40 flex justify-center px-3 sm:px-4 pointer-events-none safe-bottom",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "pointer-events-auto flex items-center justify-between gap-2 w-full max-w-[390px] p-2 rounded-full glass-nav bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/80 dark:border-slate-800/80 shadow-[0_16px_40px_-6px_rgba(15,35,75,0.18)]",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
          type: "button",
          onClick: () => onSelectSection("bills"),
          className: `nav-pill-btn flex-1 ${isBills ? "active" : ""}`,
          "aria-label": "Bills Section",
          "aria-pressed": isBills,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "w-[19px] h-[19px] shrink-0 flex items-center justify-center",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillBuddyLogo, {
                size: 19,
                alt: "",
                className: `w-full h-full object-contain transition-transform duration-200 ${isBills ? "scale-110" : "opacity-80"}`,
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
              className: "truncate",
              children: "Bills",
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "px-1 shrink-0 -my-1",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
            type: "button",
            onClick: handleCenterClick,
            className:
              "group relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white font-bold shadow-[0_10px_25px_-4px_rgba(79,70,229,0.5),0_4px_10px_-2px_rgba(37,99,235,0.35)] border border-white/30 transition-all duration-200 active:scale-95 hover:scale-105 hover:shadow-[0_14px_30px_-4px_rgba(79,70,229,0.6)] cursor-pointer",
            "aria-label": "What would you like to add?",
            title: "Add Bill or Spend",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className:
                  "absolute inset-x-2 top-0.5 h-3 rounded-full bg-gradient-to-b from-white/35 to-transparent pointer-events-none",
                "aria-hidden": "true",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
                className:
                  "w-6 h-6 stroke-[2.8] transition-transform duration-200 group-hover:rotate-90 group-active:scale-90",
              }),
            ],
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
          type: "button",
          onClick: () => onSelectSection("spends"),
          className: `nav-pill-btn flex-1 ${isSpends ? "active" : ""}`,
          "aria-label": "Spends Section",
          "aria-pressed": isSpends,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "w-[19px] h-[19px] shrink-0 flex items-center justify-center",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                src: "/spends-icon.png",
                alt: "",
                className: `w-full h-full object-contain transition-transform duration-200 ${isSpends ? "scale-110" : "opacity-80"}`,
                "aria-hidden": "true",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
              className: "truncate",
              children: "Spends",
            }),
          ],
        }),
      ],
    }),
  });
}
var FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
/**
 * Keeps keyboard focus inside an open dialog and returns it to the element
 * that opened the dialog once it closes.
 */
function useModalA11y(open) {
  const ref = (0, import_react.useRef)(null);
  const opener = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    if (!open) return;
    opener.current = document.activeElement;
    const onKeyDown = (e) => {
      if (e.key !== "Tab") return;
      const root = ref.current;
      if (!root) return;
      const items = [...root.querySelectorAll(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (items.length === 0) {
        e.preventDefault();
        root.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!root.contains(active)) {
        e.preventDefault();
        first.focus();
        return;
      }
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      const previous = opener.current;
      if (previous && document.contains(previous)) previous.focus();
    };
  }, [open]);
  return ref;
}
/** Accessible confirmation dialog used for destructive actions. */
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  destructive = true,
  busy = false,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useModalA11y(open);
  (0, import_react.useEffect)(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);
  if (!open) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center bg-[#281522]/35 p-4 backdrop-blur-[4px]",
    onClick: onCancel,
    role: "presentation",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      ref: dialogRef,
      tabIndex: -1,
      role: "alertdialog",
      "aria-modal": "true",
      "aria-label": title,
      className:
        "animate-scale-in w-full max-w-sm rounded-[28px] bg-surface p-6 shadow-[0_24px_60px_-12px_rgba(75,29,63,0.28)]",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "text-lg font-bold text-text-primary",
          children: title,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-text-secondary",
          children: message,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-6 flex gap-3",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              className: "btn btn-secondary flex-1",
              onClick: onCancel,
              children: cancelLabel,
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              disabled: busy,
              className: "btn flex-1 text-white",
              style: { backgroundColor: destructive ? "var(--status-error)" : "var(--primary)" },
              onClick: onConfirm,
              children: busy ? "Working…" : confirmLabel,
            }),
          ],
        }),
      ],
    }),
  });
}
/** Shimmering placeholders that mirror the real bill card layout. */
function SkeletonBar({ className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: `shimmer rounded-lg ${className}`,
  });
}
function BillCardSkeleton() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "card flex items-center gap-4 p-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonBar, {
        className: "h-12 w-12 shrink-0 rounded-2xl",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "flex-1 space-y-2",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonBar, { className: "h-4 w-2/5" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonBar, { className: "h-3 w-1/4" }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "space-y-2 text-right",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonBar, { className: "h-5 w-24" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonBar, { className: "h-3 w-16" }),
        ],
      }),
    ],
  });
}
function BillListSkeleton({ count = 4 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "space-y-3",
    role: "status",
    "aria-label": "Loading bills",
    children: Array.from({ length: count }).map((_, i) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillCardSkeleton, {}, i),
    ),
  });
}
/**
 * Account layer: profile identity, notification preferences, security activity,
 * support tickets, full data export and permanent account deletion.
 *
 * Every function is authenticated and scoped to the calling user.
 */
var getAccountOverview = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("98b6a2c352b047ea0e32c9d91808b20c7ec05b0cdf1cfccc10203b580049fcd9"));
var notificationPrefsInput = objectType({
  bill_reminders: booleanType().optional(),
  overdue_alerts: booleanType().optional(),
  payment_confirmations: booleanType().optional(),
  budget_alerts: booleanType().optional(),
  weekly_summary: booleanType().optional(),
  security_alerts: booleanType().optional(),
});
var saveNotificationPreferences = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => notificationPrefsInput.parse(data))
  .handler(createSsrRpc("c59ebc5b78a845b27637861c54782f8d8314247e95f44026f04f18e26e6c0609"));
var AVATAR_MIME = ["image/png", "image/jpeg", "image/webp"];
var MAX_AVATAR_BYTES = 2 * 1024 * 1024;
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      mime_type: enumType(AVATAR_MIME),
      file_size: numberType().int().positive().max(MAX_AVATAR_BYTES),
    }).parse(data),
  )
  .handler(createSsrRpc("5cc4438d0b797807ab3245a584fc94e4444e9ade7078dc1d8e4eb181f8f15d9b"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({ storage_path: stringType().min(3).max(400).nullable() }).parse(data),
  )
  .handler(createSsrRpc("91b392a388b80ef516475c9a2e28e1290534a83094c03efb583d4e93dbfa93ce"));
/** Short-lived link for the caller's own avatar. */
var getAvatarUrl = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("db03d6175f4390703935b97588bf4b9e66843bab02acea77cf3fab0408c1ca97"));
createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("41224702fb811cff62da5d48d41e1c48d6c1fdb677d86e93a0dc757901d3a140"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      subject: stringType().trim().min(4).max(140),
      description: stringType().trim().min(10).max(4e3),
      priority: enumType(["low", "normal", "high"]).default("normal"),
    }).parse(data),
  )
  .handler(createSsrRpc("88d3d2a6a592da688b49702be90e7f280b204a6fcccf83ca51db40b6f8347882"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("8e859feb03e76671a8dde78683f35f248fc115e8fcfe0dd0ef6d9d70e808448e"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      confirmation: stringType(),
      reason: stringType().trim().max(500).optional(),
    })
      .refine((v) => v.confirmation.trim().toUpperCase() === "DELETE", {
        message: "Type DELETE to confirm.",
        path: ["confirmation"],
      })
      .parse(data),
  )
  .handler(createSsrRpc("605045233debcf4fbca7c93f06a21eab51d31e90e5fab3208ca6233b08e8f1d1"));
/**
 * Single source for the account screens: profile, settings, notification
 * preferences, identity and recent security activity.
 *
 * Saved settings are pushed into the preferences context so theme, motion and
 * currency follow the account on every device.
 */
var ACCOUNT_QUERY_KEY = ["account", "overview"];
function useAccount() {
  const fetchOverview = useServerFn(getAccountOverview);
  const saveSettingsFn = useServerFn(saveSettings);
  const saveProfileFn = useServerFn(saveProfile);
  const savePrefsFn = useServerFn(saveNotificationPreferences);
  const queryClient = useQueryClient();
  const { apply } = usePreferences();
  const query = useQuery({
    queryKey: ACCOUNT_QUERY_KEY,
    queryFn: () => fetchOverview(),
    staleTime: 3e4,
  });
  const settings = query.data?.settings ?? null;
  (0, import_react.useEffect)(() => {
    if (!settings) return;
    apply({
      theme: settings.theme ?? "system",
      reducedMotion: Boolean(settings.reduced_motion),
      currency: settings.currency ?? "INR",
      timezone: settings.timezone ?? "Asia/Kolkata",
    });
  }, [settings, apply]);
  const settingsMutation = useMutation({
    mutationFn: (patch) => saveSettingsFn({ data: patch }),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ACCOUNT_QUERY_KEY }),
    onError: (error) => toast.error(toUserMessage(error)),
  });
  const profileMutation = useMutation({
    mutationFn: (patch) => saveProfileFn({ data: patch }),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ACCOUNT_QUERY_KEY }),
    onError: (error) => toast.error(toUserMessage(error)),
  });
  const notificationMutation = useMutation({
    mutationFn: (patch) => savePrefsFn({ data: patch }),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ACCOUNT_QUERY_KEY }),
    onError: (error) => toast.error(toUserMessage(error)),
  });
  const updateSettings = (0, import_react.useCallback)(
    async (patch) => {
      await settingsMutation.mutateAsync(patch);
    },
    [settingsMutation],
  );
  const refresh = (0, import_react.useCallback)(
    () => queryClient.invalidateQueries({ queryKey: ACCOUNT_QUERY_KEY }),
    [queryClient],
  );
  return {
    ...query,
    overview: query.data ?? null,
    settings,
    updateSettings,
    updateProfile: profileMutation.mutateAsync,
    updateNotificationPreferences: notificationMutation.mutateAsync,
    savingSettings: settingsMutation.isPending,
    savingProfile: profileMutation.isPending,
    savingNotifications: notificationMutation.isPending,
    refresh,
  };
}
var PRESET_AVATARS = [
  {
    id: "avatar:cartoon-fox",
    name: "Cute Fox",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#FFF7ED",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "10,18 13,6 21,14",
            fill: "#EA580C",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "30,18 27,6 19,14",
            fill: "#EA580C",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "12,16 14,9 19,14",
            fill: "#FFEDD5",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "28,16 26,9 21,14",
            fill: "#FFEDD5",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M11 18 C11 13 29 13 29 18 C33 22 32 30 20 33 C8 30 7 22 11 18 Z",
            fill: "#F97316",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M11 20 C14 21 16 26 20 28 C24 26 26 21 29 20 C32 26 26 33 20 33 C14 33 8 26 11 20 Z",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "14",
            cy: "24",
            r: "2",
            fill: "#FCA5A5",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "26",
            cy: "24",
            r: "2",
            fill: "#FCA5A5",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "16",
            cy: "20",
            r: "2",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15.4",
            cy: "19.4",
            r: "0.7",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24",
            cy: "20",
            r: "2",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "23.4",
            cy: "19.4",
            r: "0.7",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "24.5",
            rx: "2",
            ry: "1.4",
            fill: "#0F172A",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M19 26 Q20 27.5 21 26",
            stroke: "#0F172A",
            strokeWidth: "1",
            strokeLinecap: "round",
            fill: "none",
          }),
        ],
      }),
  },
  {
    id: "avatar:cartoon-cat",
    name: "Kitty Cat",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#EEF2FF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "9,18 12,7 20,13",
            fill: "#818CF8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "31,18 28,7 20,13",
            fill: "#818CF8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "11,16 13,9 18,13",
            fill: "#F472B6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "29,16 27,9 22,13",
            fill: "#F472B6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "22",
            r: "12",
            fill: "#A5B4FC",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "15.5",
            cy: "21",
            rx: "2.5",
            ry: "3",
            fill: "#1E1B4B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15",
            cy: "20",
            r: "1",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "16.5",
            cy: "22.5",
            r: "0.5",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "24.5",
            cy: "21",
            rx: "2.5",
            ry: "3",
            fill: "#1E1B4B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24",
            cy: "20",
            r: "1",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "25.5",
            cy: "22.5",
            r: "0.5",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "19,24.5 21,24.5 20,25.8",
            fill: "#EC4899",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M18.5 26.5 Q20 28 20 26 Q20 28 21.5 26.5",
            stroke: "#4338CA",
            strokeWidth: "1",
            strokeLinecap: "round",
            fill: "none",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
            x1: "8",
            y1: "23",
            x2: "13",
            y2: "23.5",
            stroke: "#6366F1",
            strokeWidth: "1",
            strokeLinecap: "round",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
            x1: "8",
            y1: "26",
            x2: "13",
            y2: "25.5",
            stroke: "#6366F1",
            strokeWidth: "1",
            strokeLinecap: "round",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
            x1: "32",
            y1: "23",
            x2: "27",
            y2: "23.5",
            stroke: "#6366F1",
            strokeWidth: "1",
            strokeLinecap: "round",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
            x1: "32",
            y1: "26",
            x2: "27",
            y2: "25.5",
            stroke: "#6366F1",
            strokeWidth: "1",
            strokeLinecap: "round",
          }),
        ],
      }),
  },
  {
    id: "avatar:cartoon-panda",
    name: "Panda Bear",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#ECFDF5",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "11",
            cy: "12",
            r: "5",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "29",
            cy: "12",
            r: "5",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "22",
            r: "12.5",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "14.5",
            cy: "20.5",
            rx: "3.5",
            ry: "4",
            transform: "rotate(-15 14.5 20.5)",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "25.5",
            cy: "20.5",
            rx: "3.5",
            ry: "4",
            transform: "rotate(15 25.5 20.5)",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "14.5",
            cy: "20.5",
            r: "1.5",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15",
            cy: "20",
            r: "0.8",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "25.5",
            cy: "20.5",
            r: "1.5",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "25",
            cy: "20",
            r: "0.8",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "24.5",
            rx: "2",
            ry: "1.3",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M18.5 26.5 Q20 28 21.5 26.5",
            stroke: "#1E293B",
            strokeWidth: "1.2",
            strokeLinecap: "round",
            fill: "none",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "10.5",
            cy: "24.5",
            r: "2",
            fill: "#FCA5A5",
            opacity: "0.6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "29.5",
            cy: "24.5",
            r: "2",
            fill: "#FCA5A5",
            opacity: "0.6",
          }),
        ],
      }),
  },
  {
    id: "avatar:cartoon-dog",
    name: "Happy Pup",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#FEF3C7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "9",
            cy: "20",
            rx: "4",
            ry: "8",
            transform: "rotate(-10 9 20)",
            fill: "#B45309",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "31",
            cy: "20",
            rx: "4",
            ry: "8",
            transform: "rotate(10 31 20)",
            fill: "#B45309",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "12",
            fill: "#F59E0B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "24",
            rx: "6.5",
            ry: "4.5",
            fill: "#FFFBEB",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15",
            cy: "18",
            r: "2",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "14.3",
            cy: "17.3",
            r: "0.7",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "25",
            cy: "18",
            r: "2",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24.3",
            cy: "17.3",
            r: "0.7",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "22",
            rx: "2.4",
            ry: "1.6",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M19.5 25 Q20 28 21.5 27.5 Q22.5 25.5 21 24.5 Z",
            fill: "#FB7185",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M17.5 23.5 Q20 25.5 22.5 23.5",
            stroke: "#1E293B",
            strokeWidth: "1",
            strokeLinecap: "round",
            fill: "none",
          }),
        ],
      }),
  },
  {
    id: "avatar:cartoon-astronaut",
    name: "Astro Buddy",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#0F172A",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "7",
            cy: "10",
            r: "0.8",
            fill: "#FFFFFF",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "33",
            cy: "12",
            r: "1",
            fill: "#FDE047",
            opacity: "0.9",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "31",
            cy: "30",
            r: "0.7",
            fill: "#FFFFFF",
            opacity: "0.7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "9",
            cy: "28",
            r: "0.6",
            fill: "#FFFFFF",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
            x1: "20",
            y1: "5",
            x2: "20",
            y2: "8",
            stroke: "#E2E8F0",
            strokeWidth: "2",
            strokeLinecap: "round",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "5",
            r: "2",
            fill: "#EF4444",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "21",
            r: "13",
            fill: "#F8FAFC",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "21",
            rx: "9.5",
            ry: "7.5",
            fill: "#1E1B4B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "21",
            rx: "8.5",
            ry: "6.5",
            fill: "#3B82F6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M14 17 Q20 15 25 18",
            stroke: "#93C5FD",
            strokeWidth: "1.8",
            strokeLinecap: "round",
            fill: "none",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15",
            cy: "22",
            r: "1",
            fill: "#FFFFFF",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24",
            cy: "22",
            r: "1",
            fill: "#FFFFFF",
            opacity: "0.8",
          }),
        ],
      }),
  },
  {
    id: "avatar:cartoon-robot",
    name: "Beep Bot",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#E0F2FE",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
            x1: "20",
            y1: "7",
            x2: "20",
            y2: "11",
            stroke: "#0284C7",
            strokeWidth: "2",
            strokeLinecap: "round",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "6",
            r: "2.5",
            fill: "#FACC15",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            x: "5.5",
            y: "18",
            width: "3",
            height: "6",
            rx: "1.5",
            fill: "#0284C7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            x: "31.5",
            y: "18",
            width: "3",
            height: "6",
            rx: "1.5",
            fill: "#0284C7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            x: "8",
            y: "11",
            width: "24",
            height: "20",
            rx: "6",
            fill: "#38BDF8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            x: "11",
            y: "14",
            width: "18",
            height: "12",
            rx: "3",
            fill: "#0F172A",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15",
            cy: "19",
            r: "2.2",
            fill: "#22D3EE",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "14.3",
            cy: "18.3",
            r: "0.7",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "25",
            cy: "19",
            r: "2.2",
            fill: "#22D3EE",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24.3",
            cy: "18.3",
            r: "0.7",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            x: "17",
            y: "22.5",
            width: "6",
            height: "1.5",
            rx: "0.75",
            fill: "#4ADE80",
          }),
        ],
      }),
  },
  {
    id: "avatar:nature-leaf",
    name: "Sprout Leaf",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#F0FDF4",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M20 12 C18 6 12 7 13 11 C14 13 18 12 20 12 Z",
            fill: "#22C55E",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M20 12 C22 5 28 6 27 10 C26 13 22 12 20 12 Z",
            fill: "#4ADE80",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "23",
            r: "11",
            fill: "#86EFAC",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M14 21 Q16 19 18 21",
            stroke: "#14532D",
            strokeWidth: "1.8",
            strokeLinecap: "round",
            fill: "none",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M22 21 Q24 19 26 21",
            stroke: "#14532D",
            strokeWidth: "1.8",
            strokeLinecap: "round",
            fill: "none",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "14",
            cy: "24.5",
            r: "2.2",
            fill: "#F87171",
            opacity: "0.6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "26",
            cy: "24.5",
            r: "2.2",
            fill: "#F87171",
            opacity: "0.6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M19 25.5 Q20 27.5 21 25.5",
            stroke: "#14532D",
            strokeWidth: "1.4",
            strokeLinecap: "round",
            fill: "none",
          }),
        ],
      }),
  },
  {
    id: "avatar:mountain-explorer",
    name: "Explorer",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#FEF9C3",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "11",
            cy: "14",
            r: "3.5",
            fill: "#92400E",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "29",
            cy: "14",
            r: "3.5",
            fill: "#92400E",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M10 16 Q20 11 30 16 Z",
            fill: "#15803D",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "16",
            rx: "12",
            ry: "2.5",
            fill: "#166534",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "23",
            r: "10",
            fill: "#B45309",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "26",
            rx: "5",
            ry: "3.5",
            fill: "#FDE68A",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "16",
            cy: "22",
            r: "1.6",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15.5",
            cy: "21.5",
            r: "0.6",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24",
            cy: "22",
            r: "1.6",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "23.5",
            cy: "21.5",
            r: "0.6",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "18.5,24.5 21.5,24.5 20,26",
            fill: "#1E293B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M19 27.5 Q20 28.5 21 27.5",
            stroke: "#1E293B",
            strokeWidth: "1",
            strokeLinecap: "round",
            fill: "none",
          }),
        ],
      }),
  },
  {
    id: "avatar:ocean-wave",
    name: "Aqua Wave",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#E0F2FE",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M20 5 C17 10 23 10 20 5 Z",
            fill: "#0284C7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "21",
            r: "12",
            fill: "#06B6D4",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M8 21 C12 25 16 18 20 22 C24 18 28 25 32 21 C32 29 26 33 20 33 C14 33 8 29 8 21 Z",
            fill: "#22D3EE",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15",
            cy: "19",
            r: "2.2",
            fill: "#083344",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "14.3",
            cy: "18.3",
            r: "0.8",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "25",
            cy: "19",
            r: "2.2",
            fill: "#083344",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24.3",
            cy: "18.3",
            r: "0.8",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "13",
            cy: "23",
            r: "2",
            fill: "#67E8F9",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "27",
            cy: "23",
            r: "2",
            fill: "#67E8F9",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M18 23 Q20 26 22 23",
            stroke: "#083344",
            strokeWidth: "1.3",
            strokeLinecap: "round",
            fill: "none",
          }),
        ],
      }),
  },
  {
    id: "avatar:sunflower",
    name: "Sunny Bloom",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#FFFBEB",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
            transform: "translate(20, 20)",
            children: [0, 45, 90, 135, 180, 225, 270, 315].map((angle) =>
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "ellipse",
                {
                  cx: "0",
                  cy: "-13",
                  rx: "3.5",
                  ry: "5",
                  fill: "#F59E0B",
                  transform: `rotate(${angle})`,
                },
                angle,
              ),
            ),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "10.5",
            fill: "#78350F",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "16",
            cy: "19",
            r: "1.8",
            fill: "#FEF3C7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "16.5",
            cy: "18.5",
            r: "0.8",
            fill: "#78350F",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24",
            cy: "19",
            r: "1.8",
            fill: "#FEF3C7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "23.5",
            cy: "18.5",
            r: "0.8",
            fill: "#78350F",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "14",
            cy: "22",
            r: "1.8",
            fill: "#F87171",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "26",
            cy: "22",
            r: "1.8",
            fill: "#F87171",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M18.5 22.5 Q20 24.5 21.5 22.5",
            stroke: "#FEF3C7",
            strokeWidth: "1.2",
            strokeLinecap: "round",
            fill: "none",
          }),
        ],
      }),
  },
  {
    id: "avatar:cartoon-planet",
    name: "Cosmo Planet",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#1E1B4B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "8",
            cy: "9",
            r: "0.9",
            fill: "#FDE047",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "32",
            cy: "11",
            r: "0.8",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "10",
            cy: "31",
            r: "0.7",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "20",
            rx: "16",
            ry: "5.5",
            stroke: "#C084FC",
            strokeWidth: "2.5",
            opacity: "0.6",
            transform: "rotate(-20 20 20)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "11",
            fill: "#818CF8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M7 25 C12 29 28 23 33 15",
            stroke: "#E9D5FF",
            strokeWidth: "2",
            strokeLinecap: "round",
            fill: "none",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "16",
            cy: "19.5",
            r: "1.8",
            fill: "#1E1B4B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15.5",
            cy: "19",
            r: "0.6",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24",
            cy: "19.5",
            r: "1.8",
            fill: "#1E1B4B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "23.5",
            cy: "19",
            r: "0.6",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "13",
            cy: "22",
            r: "1.5",
            fill: "#F472B6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "27",
            cy: "22",
            r: "1.5",
            fill: "#F472B6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M18.5 22.5 Q20 24 21.5 22.5",
            stroke: "#1E1B4B",
            strokeWidth: "1.2",
            strokeLinecap: "round",
            fill: "none",
          }),
        ],
      }),
  },
  {
    id: "avatar:fantasy-creature",
    name: "Baby Dragon",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "20",
            fill: "#F5F3FF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "12,14 14,7 17,13",
            fill: "#F59E0B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "28,14 26,7 23,13",
            fill: "#F59E0B",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "22",
            r: "12",
            fill: "#A855F7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "26",
            rx: "6",
            ry: "4",
            fill: "#C084FC",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "18.5",
            cy: "25",
            r: "0.7",
            fill: "#581C87",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "21.5",
            cy: "25",
            r: "0.7",
            fill: "#581C87",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "15",
            cy: "19",
            r: "2.2",
            fill: "#3B0764",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "14.3",
            cy: "18.3",
            r: "0.8",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "25",
            cy: "19",
            r: "2.2",
            fill: "#3B0764",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "24.3",
            cy: "18.3",
            r: "0.8",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "11.5",
            cy: "23.5",
            r: "2",
            fill: "#F472B6",
            opacity: "0.7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "28.5",
            cy: "23.5",
            r: "2",
            fill: "#F472B6",
            opacity: "0.7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M18 28 Q20 30 22 28",
            stroke: "#581C87",
            strokeWidth: "1.2",
            strokeLinecap: "round",
            fill: "none",
          }),
        ],
      }),
  },
  {
    id: "avatar:cosmic-indigo",
    name: "Cosmic Indigo",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "cosmicBg",
                x1: "0",
                y1: "0",
                x2: "40",
                y2: "40",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#1E1B4B",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "50%",
                    stopColor: "#312E81",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#4338CA",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "cosmicRing",
                x1: "0",
                y1: "20",
                x2: "40",
                y2: "20",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#818CF8",
                    stopOpacity: "0.8",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#C084FC",
                    stopOpacity: "0.8",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
                id: "cosmicGlow",
                cx: "20",
                cy: "20",
                r: "16",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#6366F1",
                    stopOpacity: "0.9",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#312E81",
                    stopOpacity: "0",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            width: "40",
            height: "40",
            rx: "20",
            fill: "url(#cosmicBg)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "15",
            fill: "url(#cosmicGlow)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
            cx: "20",
            cy: "20",
            rx: "17",
            ry: "6",
            stroke: "url(#cosmicRing)",
            strokeWidth: "2",
            transform: "rotate(-25 20 20)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "9",
            fill: "#4F46E5",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "17",
            cy: "17",
            r: "4",
            fill: "#818CF8",
            opacity: "0.6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "10",
            cy: "11",
            r: "1",
            fill: "#FFFFFF",
            opacity: "0.9",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "31",
            cy: "29",
            r: "1.2",
            fill: "#E0E7FF",
            opacity: "0.8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "29",
            cy: "9",
            r: "0.8",
            fill: "#FFFFFF",
            opacity: "0.7",
          }),
        ],
      }),
  },
  {
    id: "avatar:violet-prism",
    name: "Violet Prism",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "prismBg",
                x1: "0",
                y1: "0",
                x2: "40",
                y2: "40",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#581C87",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "60%",
                    stopColor: "#7E22CE",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#9333EA",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "facet1",
                x1: "20",
                y1: "7",
                x2: "10",
                y2: "24",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#DDD6FE",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#A855F7",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "facet2",
                x1: "20",
                y1: "7",
                x2: "30",
                y2: "24",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#C084FC",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#7E22CE",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            width: "40",
            height: "40",
            rx: "20",
            fill: "url(#prismBg)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "20,7 29,15 20,33 11,15",
            fill: "#6B21A8",
            opacity: "0.7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "20,7 11,15 20,24",
            fill: "url(#facet1)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "20,7 29,15 20,24",
            fill: "url(#facet2)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "11,15 20,33 20,24",
            fill: "#9333EA",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "29,15 20,33 20,24",
            fill: "#7E22CE",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
            points: "20,11 21.5,13.5 24,14 21.5,14.5 20,17 18.5,14.5 16,14 18.5,13.5",
            fill: "#FFFFFF",
            opacity: "0.9",
          }),
        ],
      }),
  },
  {
    id: "avatar:azure-wave",
    name: "Azure Wave",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "azureBg",
                x1: "0",
                y1: "0",
                x2: "40",
                y2: "40",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#0369A1",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "50%",
                    stopColor: "#0284C7",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#38BDF8",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "waveLight",
                x1: "0",
                y1: "20",
                x2: "40",
                y2: "30",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#E0F2FE",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#7DD3FC",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            width: "40",
            height: "40",
            rx: "20",
            fill: "url(#azureBg)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M0 24 C10 18, 16 30, 26 22 C32 16, 36 21, 40 19 L40 40 L0 40 Z",
            fill: "#0C4A6E",
            opacity: "0.6",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M0 27 C8 23, 14 31, 24 25 C32 20, 36 26, 40 23 L40 40 L0 40 Z",
            fill: "#0284C7",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M0 32 C12 28, 20 34, 40 29 L40 40 L0 40 Z",
            fill: "url(#waveLight)",
            opacity: "0.85",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "28",
            cy: "12",
            r: "5",
            fill: "#BAE6FD",
            opacity: "0.8",
          }),
        ],
      }),
  },
  {
    id: "avatar:aurora-pastel",
    name: "Aurora Pastel",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "auroraBg",
                x1: "0",
                y1: "0",
                x2: "40",
                y2: "40",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#C4B5FD",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "50%",
                    stopColor: "#A5B4FC",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#93C5FD",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
                id: "auroraGlow1",
                cx: "12",
                cy: "14",
                r: "14",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#FBCFE8",
                    stopOpacity: "0.9",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#FBCFE8",
                    stopOpacity: "0",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
                id: "auroraGlow2",
                cx: "28",
                cy: "26",
                r: "15",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#A7F3D0",
                    stopOpacity: "0.8",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#A7F3D0",
                    stopOpacity: "0",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            width: "40",
            height: "40",
            rx: "20",
            fill: "url(#auroraBg)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "12",
            cy: "14",
            r: "14",
            fill: "url(#auroraGlow1)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "28",
            cy: "26",
            r: "15",
            fill: "url(#auroraGlow2)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "11",
            stroke: "#FFFFFF",
            strokeWidth: "1.5",
            opacity: "0.6",
            strokeDasharray: "2 3",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "20",
            r: "6",
            fill: "#FFFFFF",
            opacity: "0.85",
          }),
        ],
      }),
  },
  {
    id: "avatar:cyber-shield",
    name: "Cyber Shield",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "shieldBg",
                x1: "0",
                y1: "0",
                x2: "40",
                y2: "40",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#0F172A",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "50%",
                    stopColor: "#1E1B4B",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#0F172A",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "shieldGrad",
                x1: "20",
                y1: "7",
                x2: "20",
                y2: "33",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#38BDF8",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "50%",
                    stopColor: "#818CF8",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#C084FC",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            width: "40",
            height: "40",
            rx: "20",
            fill: "url(#shieldBg)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M20 8 C25 8, 30 11, 30 16 C30 25, 24 30, 20 33 C16 30, 10 25, 10 16 C10 11, 15 8, 20 8Z",
            fill: "url(#shieldGrad)",
            opacity: "0.25",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
            d: "M20 8 C25 8, 30 11, 30 16 C30 25, 24 30, 20 33 C16 30, 10 25, 10 16 C10 11, 15 8, 20 8Z",
            stroke: "url(#shieldGrad)",
            strokeWidth: "2",
            strokeLinecap: "round",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "19",
            r: "4",
            fill: "#38BDF8",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
            cx: "20",
            cy: "19",
            r: "2",
            fill: "#FFFFFF",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
            x1: "20",
            y1: "12",
            x2: "20",
            y2: "15",
            stroke: "#38BDF8",
            strokeWidth: "1.5",
            strokeLinecap: "round",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
            x1: "20",
            y1: "23",
            x2: "20",
            y2: "28",
            stroke: "#818CF8",
            strokeWidth: "1.5",
            strokeLinecap: "round",
          }),
        ],
      }),
  },
  {
    id: "avatar:zen-blossom",
    name: "Zen Blossom",
    svg: (size = 40) =>
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
        width: size,
        height: size,
        viewBox: "0 0 40 40",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "shrink-0 rounded-full",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "zenBg",
                x1: "0",
                y1: "0",
                x2: "40",
                y2: "40",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#EEF2FF",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "50%",
                    stopColor: "#E0E7FF",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#F5F3FF",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
                id: "petalGrad",
                x1: "0",
                y1: "0",
                x2: "40",
                y2: "40",
                gradientUnits: "userSpaceOnUse",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "0%",
                    stopColor: "#818CF8",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
                    offset: "100%",
                    stopColor: "#C084FC",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
            width: "40",
            height: "40",
            rx: "20",
            fill: "url(#zenBg)",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
            transform: "translate(20, 20)",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
                cx: "0",
                cy: "-7",
                rx: "3.5",
                ry: "6",
                fill: "url(#petalGrad)",
                opacity: "0.85",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
                cx: "0",
                cy: "7",
                rx: "3.5",
                ry: "6",
                fill: "url(#petalGrad)",
                opacity: "0.85",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
                cx: "-7",
                cy: "0",
                rx: "6",
                ry: "3.5",
                fill: "url(#petalGrad)",
                opacity: "0.85",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
                cx: "7",
                cy: "0",
                rx: "6",
                ry: "3.5",
                fill: "url(#petalGrad)",
                opacity: "0.85",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
                cx: "-5",
                cy: "-5",
                rx: "3.5",
                ry: "5.5",
                transform: "rotate(-45 -5 -5)",
                fill: "url(#petalGrad)",
                opacity: "0.65",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
                cx: "5",
                cy: "-5",
                rx: "3.5",
                ry: "5.5",
                transform: "rotate(45 5 -5)",
                fill: "url(#petalGrad)",
                opacity: "0.65",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
                cx: "-5",
                cy: "5",
                rx: "3.5",
                ry: "5.5",
                transform: "rotate(45 -5 5)",
                fill: "url(#petalGrad)",
                opacity: "0.65",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
                cx: "5",
                cy: "5",
                rx: "3.5",
                ry: "5.5",
                transform: "rotate(-45 5 5)",
                fill: "url(#petalGrad)",
                opacity: "0.65",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
                cx: "0",
                cy: "0",
                r: "3.5",
                fill: "#FFFFFF",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
                cx: "0",
                cy: "0",
                r: "2",
                fill: "#4F46E5",
              }),
            ],
          }),
        ],
      }),
  },
];
/** Lookup preset avatar by id */
function getPresetAvatar(avatarId) {
  if (!avatarId) return null;
  return PRESET_AVATARS.find((a) => a.id === avatarId) ?? null;
}
/**
 * Avatar Selector Grid Component
 * Compact, tactile responsive grid of premium illustrated cartoon avatars for the User Menu.
 */
function AvatarPicker({ selectedId, onSelect, disabled = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "grid grid-cols-4 gap-2 py-1 max-h-60 overflow-y-auto px-0.5",
    role: "radiogroup",
    "aria-label": "Choose profile avatar",
    children: PRESET_AVATARS.map((avatar) => {
      const isSelected = selectedId === avatar.id;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          onClick: () => onSelect(avatar.id),
          disabled,
          className: `group relative flex flex-col items-center justify-center p-1.5 rounded-2xl border transition-all cursor-pointer ${isSelected ? "border-blue-600 bg-blue-50/80 shadow-md ring-2 ring-blue-500/30 scale-102" : "border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/80 hover:scale-102"}`,
          title: avatar.name,
          "aria-label": `Select ${avatar.name} avatar`,
          "aria-pressed": isSelected,
          role: "radio",
          "aria-checked": isSelected,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "relative",
              children: [
                avatar.svg(38),
                isSelected &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm ring-1 ring-white",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
                      className: "h-2.5 w-2.5 stroke-[3]",
                    }),
                  }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
              className:
                "mt-1 text-[9.5px] font-bold text-slate-700 truncate max-w-full leading-tight text-center",
              children: avatar.name.split(" ")[0],
            }),
          ],
        },
        avatar.id,
      );
    }),
  });
}
var AVATAR_QUERY_KEY = ["account", "avatar"];
function Avatar({ fallback, avatarId, size = 64, alt = "Your profile avatar" }) {
  const fetchUrl = useServerFn(getAvatarUrl);
  const { data } = useQuery({
    queryKey: AVATAR_QUERY_KEY,
    queryFn: () => fetchUrl(),
    staleTime: 10 * 6e4,
  });
  const effectiveId = avatarId ?? data?.url;
  if (effectiveId && effectiveId.startsWith("avatar:")) {
    const preset = getPresetAvatar(effectiveId);
    if (preset)
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
        style: {
          width: size,
          height: size,
        },
        className:
          "inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden shadow-sm ring-1 ring-slate-200/60 dark:ring-slate-700/60 transition-transform",
        children: preset.svg(size),
      });
  }
  if (data?.url && !data.url.startsWith("avatar:"))
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
      src: data.url,
      alt,
      style: {
        height: size,
        width: size,
        borderRadius: "9999px",
      },
      className: "shrink-0 object-cover rounded-full shadow-sm ring-1 ring-slate-200/60",
    });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
    style: {
      height: size,
      width: size,
      borderRadius: "9999px",
    },
    className:
      "flex shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 font-bold text-white shadow-sm ring-1 ring-white/30 text-xs sm:text-sm select-none",
    children: fallback,
  });
}
function UserMenu() {
  const [open, setOpen] = (0, import_react.useState)(false);
  const menuRef = (0, import_react.useRef)(null);
  const { user, signOut } = useAuth();
  const { overview, updateProfile, refresh } = useAccount();
  const navigate = useNavigate();
  const profile = overview?.profile;
  const currentFullName = profile?.full_name?.trim() || "";
  const currentAvatar = profile?.avatar_url || "";
  const userInitials = initials(currentFullName || user?.email);
  const [editingName, setEditingName] = (0, import_react.useState)(false);
  const [nameInput, setNameInput] = (0, import_react.useState)(currentFullName);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [savingAvatar, setSavingAvatar] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (open) {
      setNameInput(currentFullName);
      setEditingName(false);
    }
  }, [open, currentFullName]);
  (0, import_react.useEffect)(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);
  const handleSaveName = async (e) => {
    e?.preventDefault();
    const trimmed = nameInput.trim();
    setSaving(true);
    try {
      await updateProfile({ full_name: trimmed || null });
      toast.success(trimmed ? "Name updated" : "Name cleared");
      setEditingName(false);
      refresh();
      bumpFinance();
    } catch {
      toast.error("Failed to update name");
    } finally {
      setSaving(false);
    }
  };
  const handleSelectAvatar = async (avatarId) => {
    setSavingAvatar(true);
    try {
      await updateProfile({ avatar_url: avatarId || null });
      toast.success(avatarId ? "Avatar updated" : "Avatar reset to default");
      refresh();
      bumpFinance();
    } catch {
      toast.error("Failed to update avatar");
    } finally {
      setSavingAvatar(false);
    }
  };
  const handleSignOut = async () => {
    setOpen(false);
    await signOut();
    navigate({ to: "/login" });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "relative",
    ref: menuRef,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
        type: "button",
        onClick: () => setOpen((prev) => !prev),
        className:
          "flex items-center gap-2 rounded-full p-0.5 ring-offset-background transition-all hover:ring-2 hover:ring-primary/40 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer",
        "aria-expanded": open,
        "aria-haspopup": "true",
        "aria-label": "User account menu",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
          fallback: userInitials,
          avatarId: currentAvatar,
          size: 36,
        }),
      }),
      open &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          role: "menu",
          className:
            "animate-scale-in absolute right-0 top-full mt-2 w-80 origin-top-right rounded-2xl border border-border-light bg-surface p-2 shadow-xl ring-1 ring-black/5 z-50 max-h-[85vh] overflow-y-auto",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "px-3 py-2.5 border-b border-border-light mb-1",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2.5",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
                    fallback: userInitials,
                    avatarId: currentAvatar,
                    size: 40,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "min-w-0 flex-1",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "truncate text-sm font-bold text-text-primary leading-tight",
                        children: currentFullName || "No name set",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "truncate text-xs text-text-secondary mt-0.5",
                        children: user?.email,
                      }),
                    ],
                  }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "my-1 px-3 py-1.5",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center justify-between mb-1",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                      htmlFor: "user-menu-name-input",
                      className:
                        "text-[11px] font-bold text-text-tertiary uppercase tracking-wider",
                      children: "Display Name",
                    }),
                    !editingName &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: () => setEditingName(true),
                        className:
                          "flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, {
                            className: "h-3 w-3",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            children: currentFullName ? "Edit" : "Set Name",
                          }),
                        ],
                      }),
                  ],
                }),
                editingName
                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
                      onSubmit: handleSaveName,
                      className: "space-y-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "relative",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
                              className:
                                "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                              id: "user-menu-name-input",
                              type: "text",
                              value: nameInput,
                              onChange: (e) => setNameInput(e.target.value),
                              placeholder: "Enter your name (e.g. Arun)",
                              maxLength: 60,
                              className:
                                "w-full rounded-xl border border-border-light bg-muted/60 pl-8 pr-3 py-1.5 text-xs text-text-primary outline-none focus:border-primary focus:bg-surface focus:ring-2 focus:ring-primary/20 transition-all",
                              autoFocus: true,
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "flex items-center justify-end gap-1.5",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                              type: "button",
                              onClick: () => {
                                setNameInput(currentFullName);
                                setEditingName(false);
                              },
                              disabled: saving,
                              className:
                                "rounded-lg px-2.5 py-1 text-xs text-slate-500 hover:text-slate-700 transition-colors cursor-pointer",
                              children: "Cancel",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                              type: "submit",
                              disabled: saving,
                              className:
                                "inline-flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 text-xs font-semibold shadow-sm transition-transform active:scale-95 disabled:opacity-50 cursor-pointer",
                              children: [
                                saving
                                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                                      className: "h-3 w-3 animate-spin",
                                    })
                                  : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
                                      className: "h-3 w-3 stroke-[2.5]",
                                    }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                  children: "Save",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    })
                  : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className:
                        "text-xs text-text-secondary bg-muted/50 rounded-xl px-3 py-1.5 border border-border-light/60",
                      children:
                        currentFullName ||
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "text-slate-400 italic",
                          children: "No name provided yet",
                        }),
                    }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "my-1 px-3 py-2 border-t border-border-light/70",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center justify-between mb-1.5",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className:
                        "text-[11px] font-bold text-text-tertiary uppercase tracking-wider",
                      children: "Profile Avatar",
                    }),
                    currentAvatar &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                        type: "button",
                        onClick: () => void handleSelectAvatar(""),
                        disabled: savingAvatar,
                        className:
                          "text-[10px] font-semibold text-slate-400 hover:text-slate-600 transition-colors cursor-pointer",
                        children: "Use Initials",
                      }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarPicker, {
                  selectedId: currentAvatar,
                  onSelect: (id) => void handleSelectAvatar(id),
                  disabled: savingAvatar,
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "border-t border-border-light mt-1 pt-1",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                type: "button",
                onClick: () => void handleSignOut(),
                className:
                  "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-status-error transition-colors hover:bg-soft-red/60 cursor-pointer",
                role: "menuitem",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }),
                  "Sign out",
                ],
              }),
            }),
          ],
        }),
    ],
  });
}
/**
 * Compact selection sheet presented when user taps the central Add button.
 * Allows choosing between adding a Bill, a daily Spend, importing a CSV, or automatic tracking.
 */
function AddChoiceSheet({
  open,
  onClose,
  onSelectAddBill,
  onSelectAddSpend,
  onSelectImportStatement,
  onSelectAutoTracking,
}) {
  if (!open) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs p-3 pb-6 sm:items-center sm:pb-3 animate-fade-in",
    onClick: onClose,
    role: "presentation",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "w-full max-w-sm rounded-3xl glass-panel bg-white/95 border border-white/90 p-5 shadow-2xl relative animate-scale-in",
      onClick: (e) => e.stopPropagation(),
      role: "dialog",
      "aria-labelledby": "choice-sheet-title",
      "aria-modal": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex items-center justify-between pb-3 border-b border-slate-100 mb-4",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  id: "choice-sheet-title",
                  className: "text-base font-bold text-slate-900 leading-tight",
                  children: "What would you like to add?",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-slate-500 mt-0.5",
                  children: "Select an action to continue",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              onClick: onClose,
              className:
                "flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer",
              "aria-label": "Close",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex flex-col gap-2.5",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
              type: "button",
              onClick: () => {
                onClose();
                onSelectAddBill();
              },
              className:
                "flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-blue-50/50 hover:border-blue-200 transition-all text-left group cursor-pointer shadow-xs active:scale-[0.99]",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 p-1.5 group-hover:bg-blue-600/10 transition-colors overflow-hidden",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillBuddyLogo, {
                    size: 36,
                    alt: "Add Bill",
                    className:
                      "h-full w-full object-contain group-hover:scale-110 transition-transform",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex-1 min-w-0",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors",
                      children: "Add Bill",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "text-xs text-slate-500 line-clamp-1 mt-0.5",
                      children: "Electricity, rent, internet or subscriptions",
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
              type: "button",
              onClick: () => {
                onClose();
                onSelectAddSpend();
              },
              className:
                "flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-indigo-50/50 hover:border-indigo-200 transition-all text-left group cursor-pointer shadow-xs active:scale-[0.99]",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 p-1.5 group-hover:bg-indigo-600/10 transition-colors overflow-hidden",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                    src: "/spends-icon.png",
                    alt: "Add Spend",
                    className:
                      "h-full w-full object-contain group-hover:scale-110 transition-transform",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex-1 min-w-0",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors",
                      children: "Add Spend",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "text-xs text-slate-500 line-clamp-1 mt-0.5",
                      children: "Breakfast, petrol, coffee, groceries or shopping",
                    }),
                  ],
                }),
              ],
            }),
            onSelectImportStatement &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                type: "button",
                onClick: () => {
                  onClose();
                  onSelectImportStatement();
                },
                className:
                  "flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-amber-50/50 hover:border-amber-200 transition-all text-left group cursor-pointer shadow-xs active:scale-[0.99]",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 p-2 group-hover:bg-amber-600/10 transition-colors overflow-hidden",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
                      className:
                        "h-full w-full text-amber-600 group-hover:scale-110 transition-transform",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex-1 min-w-0",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors",
                        children: "Import Bank Statement (CSV)",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-xs text-slate-500 line-clamp-1 mt-0.5",
                        children: "Bank of Baroda, SBI, HDFC, ICICI debit extracts",
                      }),
                    ],
                  }),
                ],
              }),
            onSelectAutoTracking &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                type: "button",
                onClick: () => {
                  onClose();
                  onSelectAutoTracking();
                },
                className:
                  "flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:bg-cyan-50/50 hover:border-cyan-200 transition-all text-left group cursor-pointer shadow-xs active:scale-[0.99]",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 p-2 group-hover:bg-cyan-600/10 transition-colors overflow-hidden",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
                      className:
                        "h-full w-full text-cyan-600 group-hover:scale-110 transition-transform",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex-1 min-w-0",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "text-sm font-bold text-slate-900 group-hover:text-cyan-600 transition-colors",
                        children: "Automatic Notification Tracking",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-xs text-slate-500 line-clamp-1 mt-0.5",
                        children: "Pair Android phone for PhonePe, GPay, Paytm & BOB",
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
      ],
    }),
  });
}
function SpendSourceBadge({ source }) {
  if (!source) return null;
  const s = source.toLowerCase();
  if (s === "cash")
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
      className:
        "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, {
          className: "h-2.5 w-2.5 shrink-0 stroke-[2.2]",
        }),
        "Cash",
      ],
    });
  if (s === "bank" || s === "upi")
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
      className:
        "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/40",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, {
          className: "h-2.5 w-2.5 shrink-0 stroke-[2.2]",
        }),
        "Bank",
      ],
    });
  if (s === "card")
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
      className:
        "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/40",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
          className: "h-2.5 w-2.5 shrink-0 stroke-[2.2]",
        }),
        "Card",
      ],
    });
  if (s === "statement")
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
      className:
        "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/40",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
          className: "h-2.5 w-2.5 shrink-0 stroke-[2.2]",
        }),
        "Statement",
      ],
    });
  if (s === "email")
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
      className:
        "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/40",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
          className: "h-2.5 w-2.5 shrink-0 stroke-[2.2]",
        }),
        "Email",
      ],
    });
  if (s === "notification")
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
      className:
        "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300 border border-cyan-200/60 dark:border-cyan-800/40",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
          className: "h-2.5 w-2.5 shrink-0 stroke-[2.2]",
        }),
        "Notification",
      ],
    });
  return null;
}
/**
 * Dedicated Spends Dashboard for BillBuddy.
 * Features:
 *  - Timezone-safe daily date selector with Prev/Next controls and calendar trigger
 *  - Prominent Total Spent summary card with cartoon wallet illustration
 *  - Filtered daily expenses list with name, ₹ amount, notes, edit and delete actions
 *  - Compact daily total summary footer
 *  - Empty state with direct Add Spend CTA
 */
function SpendsDashboard({
  selectedDate,
  onDateChange,
  today,
  spends,
  loading = false,
  onAddSpend,
  onEditSpend,
  onDeleteSpend,
  onImportStatement,
  onOpenAutoTracking,
}) {
  const dateInputRef = (0, import_react.useRef)(null);
  const isToday = selectedDate === today;
  const canGoForward = selectedDate < today;
  const handlePrevDay = () => {
    onDateChange(shiftDateString(selectedDate, -1));
  };
  const handleNextDay = () => {
    if (!canGoForward) return;
    const next = shiftDateString(selectedDate, 1);
    if (next <= today) onDateChange(next);
  };
  const handleDateSelect = (e) => {
    const val = e.target.value;
    if (val && val <= today) onDateChange(val);
  };
  const dailyTotal = (0, import_react.useMemo)(() => {
    return spends.reduce((sum, s) => {
      const amt = Number(s.amount);
      return sum + (Number.isFinite(amt) ? amt : 0);
    }, 0);
  }, [spends]);
  const spendsCount = spends.length;
  const listHeading = (0, import_react.useMemo)(() => {
    if (isToday) return "Today's Spends";
    return `Spends for ${formatDate(selectedDate)}`;
  }, [isToday, selectedDate]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "flex flex-col gap-3.5 w-full animate-fade-in",
    "aria-label": "Spends Dashboard",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "flex items-center justify-between gap-2 p-1.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-[0_2px_10px_-2px_rgba(15,35,75,0.05)]",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
            type: "button",
            onClick: handlePrevDay,
            className:
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer active:scale-95",
            "aria-label": "Previous day",
            title: "Previous day",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
              className: "h-4 w-4 stroke-[2.5]",
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "relative flex-1 flex justify-center",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                type: "button",
                onClick: () => {
                  try {
                    dateInputRef.current?.showPicker();
                  } catch {
                    dateInputRef.current?.click();
                  }
                },
                className:
                  "flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors cursor-pointer group",
                "aria-label": "Choose specific date",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                    className:
                      "h-4 w-4 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100",
                    children: isToday
                      ? `Today, ${formatDate(selectedDate)}`
                      : formatDate(selectedDate),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                ref: dateInputRef,
                type: "date",
                value: selectedDate,
                max: today,
                onChange: handleDateSelect,
                className: "absolute inset-0 opacity-0 pointer-events-none w-full h-full",
                "aria-label": "Calendar date picker",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
            type: "button",
            onClick: handleNextDay,
            disabled: !canGoForward,
            className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${canGoForward ? "bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer active:scale-95" : "bg-slate-50 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 cursor-not-allowed opacity-50"}`,
            "aria-label": "Next day",
            title: canGoForward ? "Next day" : "Future dates disabled",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
              className: "h-4 w-4 stroke-[2.5]",
            }),
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "glass-panel rounded-3xl p-5 border border-white/90 dark:border-slate-800/90 shadow-[0_10px_30px_-8px_rgba(15,39,66,0.06)] relative overflow-hidden",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className:
              "absolute -top-10 -right-10 w-32 h-32 rounded-full bg-indigo-400/15 blur-2xl pointer-events-none",
            "aria-hidden": "true",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className:
              "absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-blue-400/15 blur-2xl pointer-events-none",
            "aria-hidden": "true",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center justify-between relative z-10",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "flex items-center gap-1.5 mb-1.5",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className:
                        "text-[11px] font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400",
                      children: "TOTAL SPENT",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className:
                      "text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-white",
                    children: formatAmount(dailyTotal),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                    className: "text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium",
                    children: [spendsCount, " ", spendsCount === 1 ? "expense" : "expenses"],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className:
                  "flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl bg-white/80 dark:bg-slate-800/80 p-1.5 shadow-xs border border-white/90 dark:border-slate-700/80 overflow-hidden",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                  src: "/spends-icon.png",
                  alt: "BillBuddy Wallet Mascot",
                  className:
                    "h-full w-full object-contain animate-gentle-float hover:scale-105 transition-transform",
                }),
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "flex flex-col gap-2.5 mt-1",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center justify-between px-1",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                    className: "text-sm sm:text-base font-bold text-slate-900 dark:text-white",
                    children: listHeading,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className:
                      "text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300",
                    children: spendsCount,
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-1.5",
                children: [
                  onOpenAutoTracking &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: onOpenAutoTracking,
                      className:
                        "inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 hover:bg-cyan-100/80 dark:hover:bg-cyan-900/60 px-2.5 py-1 rounded-full transition-colors cursor-pointer",
                      title: "Automatic Notification Tracking",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
                          className: "h-3.5 w-3.5 stroke-[2.2]",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "hidden xs:inline",
                          children: "Auto Track",
                        }),
                      ],
                    }),
                  onImportStatement &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: onImportStatement,
                      className:
                        "inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100/80 dark:hover:bg-amber-900/60 px-2.5 py-1 rounded-full transition-colors cursor-pointer",
                      title: "Import Bank Statement CSV",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
                          className: "h-3.5 w-3.5 stroke-[2.2]",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "hidden xs:inline",
                          children: "Import CSV",
                        }),
                      ],
                    }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    onClick: onAddSpend,
                    className:
                      "inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/60 px-2.5 py-1 rounded-full transition-colors cursor-pointer",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
                        className: "h-3.5 w-3.5 stroke-[2.5]",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        children: "Add Spend",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          loading &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className:
                "glass-card rounded-2xl p-6 border border-white/80 dark:border-slate-800 text-center animate-pulse",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-xs text-slate-400",
                children: "Loading daily expenses...",
              }),
            }),
          !loading &&
            spendsCount === 0 &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className:
                "glass-card rounded-3xl p-8 border border-white/80 dark:border-slate-800 text-center flex flex-col items-center justify-center my-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/50 p-2 mb-3",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                    src: "/spends-icon.png",
                    alt: "No spends",
                    className: "h-full w-full object-contain animate-gentle-float",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                  className: "text-sm font-bold text-slate-900 dark:text-white mb-1",
                  children: isToday ? "No spends logged today" : "No spends for this date",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-slate-500 dark:text-slate-400 max-w-xs mb-4",
                  children:
                    "Track your daily meals, petrol, bus fare, or groceries to monitor your daily cash flow.",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex flex-col sm:flex-row items-center gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: onAddSpend,
                      className:
                        "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-sm transition-transform active:scale-95 cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
                          className: "h-4 w-4 stroke-[2.5]",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          children: "Add Your First Spend",
                        }),
                      ],
                    }),
                    onImportStatement &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: onImportStatement,
                        className:
                          "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-transform active:scale-95 cursor-pointer",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
                            className:
                              "h-3.5 w-3.5 stroke-[2.2] text-amber-600 dark:text-amber-400",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            children: "Import Statement (CSV)",
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
          !loading &&
            spendsCount > 0 &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex flex-col gap-2.5",
              children: [
                spends.map((spend, index) => {
                  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "div",
                    {
                      className:
                        "spend-card-premium spend-card-floating flex items-center justify-between p-3.5 sm:p-4 rounded-2xl transition-all group",
                      style: { animationDelay: `${((index % 5) * 0.35).toFixed(1)}s` },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "flex items-center gap-3 min-w-0 pr-2",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                              className:
                                "flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-white/95 dark:bg-slate-800/95 border border-indigo-100/80 dark:border-indigo-900/60 shadow-xs p-1.5 transition-all duration-200 group-hover:scale-105 group-hover:shadow-sm",
                              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                                src: "/spends-icon.png",
                                alt: "",
                                className: "h-full w-full object-contain animate-gentle-float",
                                "aria-hidden": "true",
                              }),
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: "min-w-0",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                  className: "flex items-center gap-1.5 flex-wrap",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                      className:
                                        "text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug",
                                      children: spend.name,
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpendSourceBadge, {
                                      source: spend.source,
                                    }),
                                  ],
                                }),
                                spend.notes &&
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                    className:
                                      "text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5 font-medium",
                                    children: spend.notes,
                                  }),
                              ],
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "flex items-center gap-2.5 shrink-0",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              className:
                                "text-sm sm:text-base font-extrabold tabular-nums text-slate-900 dark:text-white",
                              children: formatAmount(Number(spend.amount)),
                            }),
                            (onEditSpend || onDeleteSpend) &&
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className:
                                  "flex items-center gap-1 ml-1 opacity-90 sm:opacity-75 sm:group-hover:opacity-100 transition-opacity",
                                children: [
                                  onEditSpend &&
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                                      type: "button",
                                      onClick: (e) => {
                                        e.stopPropagation();
                                        onEditSpend(spend);
                                      },
                                      className:
                                        "flex h-7 w-7 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition-colors cursor-pointer",
                                      "aria-label": `Edit ${spend.name}`,
                                      title: "Edit spend",
                                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                        Pencil,
                                        { className: "h-3.5 w-3.5" },
                                      ),
                                    }),
                                  onDeleteSpend &&
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                                      type: "button",
                                      onClick: (e) => {
                                        e.stopPropagation();
                                        onDeleteSpend(spend);
                                      },
                                      className:
                                        "flex h-7 w-7 items-center justify-center rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer",
                                      "aria-label": `Delete ${spend.name}`,
                                      title: "Delete spend",
                                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                        Trash2,
                                        { className: "h-3.5 w-3.5" },
                                      ),
                                    }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    },
                    spend.id,
                  );
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className:
                    "mt-1 p-3.5 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs sm:text-sm font-bold shadow-xs",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-slate-600 dark:text-slate-400",
                      children: isToday
                        ? "Total spent today:"
                        : `Total spent on ${formatDate(selectedDate)}:`,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className:
                        "text-base sm:text-lg font-extrabold tabular-nums text-slate-900 dark:text-white",
                      children: formatAmount(dailyTotal),
                    }),
                  ],
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function SpendFormModal({ open, spend, defaultDate, today, onClose, onSubmit }) {
  const isEdit = !!spend;
  const [name, setName] = (0, import_react.useState)("");
  const [amount, setAmount] = (0, import_react.useState)("");
  const [spendDate, setSpendDate] = (0, import_react.useState)(defaultDate);
  const [notes, setNotes] = (0, import_react.useState)("");
  const [source, setSource] = (0, import_react.useState)("cash");
  const [errors, setErrors] = (0, import_react.useState)({});
  const [submitting, setSubmitting] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (open) {
      if (spend) {
        setName(spend.name);
        setAmount(String(spend.amount));
        setSpendDate(spend.spend_date);
        setNotes(spend.notes || "");
        setSource(spend.source || "cash");
      } else {
        setName("");
        setAmount("");
        setSpendDate(defaultDate || today);
        setNotes("");
        setSource("cash");
      }
      setErrors({});
      setSubmitting(false);
    }
  }, [open, spend, defaultDate, today]);
  if (!open) return null;
  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = "Spend name is required";
    const numAmount = Number(amount);
    if (!amount.trim() || Number.isNaN(numAmount) || !Number.isFinite(numAmount) || numAmount <= 0)
      errs.amount = "Enter a valid amount > ₹0";
    if (!spendDate) errs.spendDate = "Please select a date";
    else if (spendDate > today) errs.spendDate = "Future dates are not permitted";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        amount: Number(amount),
        spend_date: spendDate,
        notes: notes.trim() || null,
        source,
      });
      onClose();
    } catch {
    } finally {
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs p-3 pb-6 sm:items-center sm:pb-3 animate-fade-in",
    onClick: onClose,
    role: "presentation",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "w-full max-w-md rounded-3xl glass-panel bg-white/95 border border-white/90 p-4 sm:p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto animate-scale-in",
      onClick: (e) => e.stopPropagation(),
      role: "dialog",
      "aria-labelledby": "spend-form-title",
      "aria-modal": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex items-center justify-between pb-2.5 border-b border-slate-100",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center gap-2.5",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100/60 p-1",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                    src: "/spends-icon.png",
                    alt: "Spend",
                    className: "h-full w-full object-contain",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                      id: "spend-form-title",
                      className: "text-base sm:text-lg font-bold text-slate-900 leading-tight",
                      children: isEdit ? "Edit Spend" : "Add Spend",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "text-[11px] sm:text-xs text-slate-500 mt-0.5",
                      children: isEdit ? "Update your expense record" : "Record your daily expense",
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              onClick: onClose,
              className:
                "flex h-7.5 w-7.5 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer",
              "aria-label": "Close",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
          onSubmit: handleSubmit,
          className: "mt-3 flex flex-col gap-3",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                  className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1",
                  children: [
                    "Spend Name ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-rose-500",
                      children: "*",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  type: "text",
                  value: name,
                  onChange: (e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((prev) => ({
                        ...prev,
                        name: void 0,
                      }));
                  },
                  placeholder: "e.g. Breakfast, Petrol, Bus fare, Coffee, Shopping",
                  className: `w-full h-10 px-3 rounded-xl border text-xs sm:text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 bg-slate-50/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${errors.name ? "border-rose-400 ring-rose-200" : "border-slate-200 dark:border-slate-700"}`,
                  autoFocus: true,
                }),
                errors.name &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "text-[11px] text-rose-600 font-medium mt-0.5",
                    children: errors.name,
                  }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "grid grid-cols-2 gap-2.5 sm:gap-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                      className:
                        "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1",
                      children: [
                        "Amount (₹) ",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "text-rose-500",
                          children: "*",
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "relative",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className:
                            "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs sm:text-sm",
                          children: "₹",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                          type: "number",
                          step: "any",
                          min: "0",
                          value: amount,
                          onChange: (e) => {
                            setAmount(e.target.value);
                            if (errors.amount)
                              setErrors((prev) => ({
                                ...prev,
                                amount: void 0,
                              }));
                          },
                          placeholder: "0.00",
                          className: `w-full h-10 pl-7 pr-2.5 rounded-xl border text-xs sm:text-sm font-bold tabular-nums text-slate-900 dark:text-white placeholder:text-slate-400 bg-slate-50/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${errors.amount ? "border-rose-400 ring-rose-200" : "border-slate-200 dark:border-slate-700"}`,
                        }),
                      ],
                    }),
                    errors.amount &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-[11px] text-rose-600 font-medium mt-0.5",
                        children: errors.amount,
                      }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                      className:
                        "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1",
                      children: [
                        "Date ",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "text-rose-500",
                          children: "*",
                        }),
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "relative",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                        type: "date",
                        value: spendDate,
                        max: today,
                        onChange: (e) => {
                          setSpendDate(e.target.value);
                          if (errors.spendDate)
                            setErrors((prev) => ({
                              ...prev,
                              spendDate: void 0,
                            }));
                        },
                        className: `w-full h-10 px-2.5 rounded-xl border text-xs sm:text-sm font-semibold text-slate-900 dark:text-white bg-slate-50/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${errors.spendDate ? "border-rose-400 ring-rose-200" : "border-slate-200 dark:border-slate-700"}`,
                      }),
                    }),
                    errors.spendDate &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-[11px] text-rose-600 font-medium mt-0.5",
                        children: errors.spendDate,
                      }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                  className:
                    "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5",
                  children: "Payment Source",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60",
                  children: [
                    {
                      id: "cash",
                      label: "Cash",
                      icon: Banknote,
                    },
                    {
                      id: "bank",
                      label: "UPI/Bank",
                      icon: Landmark,
                    },
                    {
                      id: "card",
                      label: "Card",
                      icon: CreditCard,
                    },
                    {
                      id: "other",
                      label: "Other",
                      icon: CircleDot,
                    },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "button",
                      {
                        type: "button",
                        onClick: () => setSource(opt.id),
                        className: `flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${source === opt.id || (opt.id === "bank" && source === "upi") ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
                            className: "h-3.5 w-3.5 shrink-0 stroke-[2.2]",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            children: opt.label,
                          }),
                        ],
                      },
                      opt.id,
                    );
                  }),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
                  className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1",
                  children: [
                    "Note ",
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-slate-400 font-normal",
                      children: "(optional)",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                  type: "text",
                  value: notes,
                  onChange: (e) => setNotes(e.target.value),
                  placeholder: "e.g. Paid with UPI, snacks with friends",
                  maxLength: 200,
                  className:
                    "w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 bg-slate-50/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "pt-2",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                type: "submit",
                disabled: submitting,
                className:
                  "w-full h-11 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white font-bold text-sm shadow-[0_8px_20px_-4px_rgba(79,70,229,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(79,70,229,0.5)] transition-all duration-200 active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer",
                children: submitting
                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                          className: "h-4 w-4 animate-spin",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          children: "Saving...",
                        }),
                      ],
                    })
                  : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      children: isEdit ? "Save Changes" : "Add Spend",
                    }),
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
/**
 * Protect against Spreadsheet Formula Injection (CSV Injection).
 * If a string starts with =, +, -, @, \t, or \r, strip or neutralize it.
 */
function sanitizeFormulaInjection(value) {
  if (!value) return "";
  const trimmed = value.trim();
  if (/^[=+\-@\t\r]/.test(trimmed)) return `'${trimmed}`;
  return trimmed;
}
/**
 * RFC-4180 compliant CSV tokenizer.
 * Properly handles quotes, commas inside quotes, multiline values, and CRLF.
 */
function parseCsvRecords(csvText) {
  const records = [];
  let currentRecord = [];
  let currentField = "";
  let insideQuotes = false;
  const text = csvText.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];
    if (insideQuotes)
      if (char === '"')
        if (nextChar === '"') {
          currentField += '"';
          i++;
        } else insideQuotes = false;
      else currentField += char;
    else if (char === '"') insideQuotes = true;
    else if (char === ",") {
      currentRecord.push(currentField.trim());
      currentField = "";
    } else if (char === "\r") {
      if (nextChar === "\n") i++;
      currentRecord.push(currentField.trim());
      records.push(currentRecord);
      currentRecord = [];
      currentField = "";
    } else if (char === "\n") {
      currentRecord.push(currentField.trim());
      records.push(currentRecord);
      currentRecord = [];
      currentField = "";
    } else currentField += char;
  }
  if (currentField.length > 0 || currentRecord.length > 0) {
    currentRecord.push(currentField.trim());
    records.push(currentRecord);
  }
  return records.filter((row) => row.some((cell) => cell.length > 0));
}
/**
 * Normalizes header names for fuzzy matching.
 */
function normalizeHeader(h) {
  return h.toLowerCase().replace(/[^a-z0-9]/g, "");
}
/**
 * Find the most likely header row by looking for key banking keywords.
 */
function findHeaderRow(records) {
  const dateKeywords = [
    "date",
    "txndate",
    "transactiondate",
    "valuedate",
    "transdate",
    "bookingdate",
  ];
  const descKeywords = [
    "narration",
    "description",
    "particulars",
    "details",
    "remarks",
    "merchant",
    "payee",
  ];
  const debitKeywords = [
    "debit",
    "withdrawal",
    "withdrawalamt",
    "dr",
    "withdrawalamount",
    "debitamt",
    "paidout",
  ];
  const creditKeywords = [
    "credit",
    "deposit",
    "depositamt",
    "cr",
    "depositamount",
    "creditamt",
    "paidin",
  ];
  const amountKeywords = ["amount", "txnamount", "transactionamount", "netamount"];
  const typeKeywords = ["type", "drcr", "crdr", "txntype", "transactiontype"];
  const refKeywords = [
    "refno",
    "reference",
    "utr",
    "chequeno",
    "chqno",
    "referenceno",
    "txnid",
    "transactionid",
    "tranid",
  ];
  let bestScore = -1;
  let bestRowIndex = 0;
  let bestMapping = {
    date: null,
    description: null,
    debit: null,
    credit: null,
    amount: null,
    type: null,
    reference: null,
  };
  const limit = Math.min(records.length, 25);
  for (let r = 0; r < limit; r++) {
    const row = records[r] || [];
    const norm = row.map((c) => normalizeHeader(c));
    let score = 0;
    const mapping = {
      date: null,
      description: null,
      debit: null,
      credit: null,
      amount: null,
      type: null,
      reference: null,
    };
    for (let c = 0; c < norm.length; c++) {
      const header = norm[c] || "";
      const rawHeader = row[c] || "";
      if (!mapping.date && dateKeywords.some((k) => header.includes(k))) {
        mapping.date = rawHeader;
        score += 3;
      } else if (!mapping.description && descKeywords.some((k) => header.includes(k))) {
        mapping.description = rawHeader;
        score += 3;
      } else if (!mapping.debit && debitKeywords.some((k) => header.includes(k))) {
        mapping.debit = rawHeader;
        score += 2;
      } else if (!mapping.credit && creditKeywords.some((k) => header.includes(k))) {
        mapping.credit = rawHeader;
        score += 2;
      } else if (!mapping.amount && amountKeywords.some((k) => header.includes(k))) {
        mapping.amount = rawHeader;
        score += 2;
      } else if (!mapping.type && typeKeywords.some((k) => header.includes(k))) {
        mapping.type = rawHeader;
        score += 1;
      } else if (!mapping.reference && refKeywords.some((k) => header.includes(k))) {
        mapping.reference = rawHeader;
        score += 1;
      }
    }
    if (mapping.date && mapping.description && (mapping.debit || mapping.amount)) score += 4;
    if (score > bestScore) {
      bestScore = score;
      bestRowIndex = r;
      bestMapping = mapping;
    }
  }
  return {
    index: bestRowIndex,
    mapping: bestMapping,
    confidence: bestScore >= 8 ? "high" : bestScore >= 5 ? "medium" : "low",
  };
}
/**
 * Parse an Indian or International numeric string to clean float.
 */
function parseAmount(value) {
  if (!value) return 0;
  let clean = value.trim();
  if (clean.startsWith("(") && clean.endsWith(")")) clean = `-${clean.slice(1, -1)}`;
  let isDebit = false;
  let isCredit = false;
  if (/\bdr\.?$/i.test(clean) || /dr$/i.test(clean)) {
    isDebit = true;
    clean = clean.replace(/\bdr\.?$/i, "").replace(/dr$/i, "");
  } else if (/\bcr\.?$/i.test(clean) || /cr$/i.test(clean)) {
    isCredit = true;
    clean = clean.replace(/\bcr\.?$/i, "").replace(/cr$/i, "");
  }
  clean = clean.replace(/^(rs\.?|inr|₹|\$|€|£)\s*/gi, "");
  clean = clean.replace(/[₹$€£\s,]/gi, "");
  const num = parseFloat(clean);
  if (isNaN(num)) return 0;
  if (isDebit && num > 0) return -num;
  if (isCredit && num < 0) return Math.abs(num);
  return num;
}
var MONTHS = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};
/**
 * Parses diverse bank date formats into standard YYYY-MM-DD.
 */
function parseDate(rawDate) {
  if (!rawDate) return null;
  const clean = rawDate.trim().replace(/[/\\]/g, "-");
  const isoMatch = clean.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch && isoMatch[1] && isoMatch[2] && isoMatch[3])
    return `${isoMatch[1]}-${isoMatch[2].padStart(2, "0")}-${isoMatch[3].padStart(2, "0")}`;
  const textMonthMatch = clean.match(/^(\d{1,2})-([a-zA-Z]{3})-(\d{2,4})/);
  if (textMonthMatch && textMonthMatch[1] && textMonthMatch[2] && textMonthMatch[3]) {
    const d = textMonthMatch[1].padStart(2, "0");
    const m = MONTHS[textMonthMatch[2].toLowerCase()];
    let y = textMonthMatch[3];
    if (y.length === 2) y = `20${y}`;
    if (m) return `${y}-${m}-${d}`;
  }
  const numericMatch = clean.match(/^(\d{1,2})-(\d{1,2})-(\d{2,4})/);
  if (numericMatch && numericMatch[1] && numericMatch[2] && numericMatch[3]) {
    const part1 = parseInt(numericMatch[1], 10);
    const part2 = parseInt(numericMatch[2], 10);
    let y = numericMatch[3];
    if (y.length === 2) y = `20${y}`;
    let d = part1;
    let m = part2;
    if (part1 > 12 && part2 <= 12) {
      d = part1;
      m = part2;
    } else if (part2 > 12 && part1 <= 12) {
      m = part1;
      d = part2;
    }
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31)
      return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  return null;
}
/**
 * Classify a statement row based on amounts and narration patterns.
 */
function classifyTransaction(debit, credit, description) {
  const desc = description.toLowerCase();
  if (
    credit > 0 &&
    ["refund", "reversal", "cashback", "rev:", "chargeback", "reversed", "failed txn rev"].some(
      (p) => desc.includes(p),
    )
  )
    return "refund";
  if (
    [
      "self transfer",
      "own account",
      "sweep",
      "auto sweep",
      "mod transfer",
      "transfer to own",
      "fd closure",
      "rd transfer",
    ].some((p) => desc.includes(p))
  )
    return "transfer";
  if (debit > 0 && credit === 0) return "expense";
  if (credit > 0 && debit === 0) return "income";
  if (debit > 0 && credit > 0) return "unknown";
  return "unknown";
}
/**
 * Main parser entry point.
 */
function parseBankStatementCsv(csvText, customMapping) {
  const records = parseCsvRecords(csvText);
  const errors = [];
  if (records.length === 0)
    return {
      success: false,
      rows: [],
      headerRowIndex: -1,
      headers: [],
      columnMapping: {
        date: null,
        description: null,
        debit: null,
        credit: null,
        amount: null,
        type: null,
        reference: null,
      },
      confidence: "low",
      summary: {
        totalRows: 0,
        eligibleExpenses: 0,
        income: 0,
        refunds: 0,
        transfers: 0,
        unknown: 0,
        invalid: 0,
        totalExpenseAmount: 0,
      },
      errors: ["Empty CSV file"],
    };
  const detected = findHeaderRow(records);
  const headerRowIndex = detected.index;
  const headers = records[headerRowIndex] || [];
  const mapping = {
    date: customMapping?.dateCol ?? detected.mapping.date,
    description: customMapping?.descCol ?? detected.mapping.description,
    debit: customMapping?.debitCol ?? detected.mapping.debit,
    credit: customMapping?.creditCol ?? detected.mapping.credit,
    amount: customMapping?.amountCol ?? detected.mapping.amount,
    type: customMapping?.typeCol ?? detected.mapping.type,
    reference: customMapping?.refCol ?? detected.mapping.reference,
  };
  const getColIndex = (name) => {
    if (!name) return -1;
    return headers.findIndex((h) => h.trim().toLowerCase() === name.trim().toLowerCase());
  };
  const dateIdx = getColIndex(mapping.date);
  const descIdx = getColIndex(mapping.description);
  const debitIdx = getColIndex(mapping.debit);
  const creditIdx = getColIndex(mapping.credit);
  const amountIdx = getColIndex(mapping.amount);
  const typeIdx = getColIndex(mapping.type);
  const refIdx = getColIndex(mapping.reference);
  if (dateIdx === -1) errors.push("Missing Date column");
  if (descIdx === -1) errors.push("Missing Description/Narration column");
  if (debitIdx === -1 && amountIdx === -1) errors.push("Missing Debit or Amount column");
  const rows = [];
  let eligibleExpenses = 0;
  let incomeCount = 0;
  let refundCount = 0;
  let transferCount = 0;
  let unknownCount = 0;
  let invalidCount = 0;
  let totalExpenseAmount = 0;
  for (let r = headerRowIndex + 1; r < records.length; r++) {
    const rawRow = records[r] || [];
    if (rawRow.length === 0 || rawRow.every((c) => !c.trim())) continue;
    const rawDate = dateIdx >= 0 ? rawRow[dateIdx] || "" : "";
    const rawDesc = descIdx >= 0 ? rawRow[descIdx] || "" : "";
    const rawDebit = debitIdx >= 0 ? rawRow[debitIdx] || "" : "";
    const rawCredit = creditIdx >= 0 ? rawRow[creditIdx] || "" : "";
    const rawAmount = amountIdx >= 0 ? rawRow[amountIdx] || "" : "";
    const rawType = typeIdx >= 0 ? rawRow[typeIdx] || "" : "";
    const rawRef = refIdx >= 0 ? rawRow[refIdx] || "" : "";
    const parsedDate = parseDate(rawDate);
    const sanitizedDesc = sanitizeFormulaInjection(rawDesc);
    const sanitizedRef = rawRef ? sanitizeFormulaInjection(rawRef) : null;
    let debit = 0;
    let credit = 0;
    if (debitIdx >= 0 || creditIdx >= 0) {
      const d = parseAmount(rawDebit);
      const c = parseAmount(rawCredit);
      debit = Math.abs(d);
      credit = Math.abs(c);
    } else if (amountIdx >= 0) {
      const parsedAmt = parseAmount(rawAmount);
      const isDebitFromType = /^(dr|debit|withdrawal)/i.test(rawType.trim());
      const isCreditFromType = /^(cr|credit|deposit)/i.test(rawType.trim());
      if (parsedAmt < 0 || isDebitFromType) debit = Math.abs(parsedAmt);
      else if (parsedAmt > 0 || isCreditFromType) credit = Math.abs(parsedAmt);
    }
    let error;
    if (!parsedDate) {
      error = "Invalid date format";
      invalidCount++;
    } else if (!sanitizedDesc) {
      error = "Missing description";
      invalidCount++;
    } else if (debit === 0 && credit === 0) {
      error = "Zero or invalid transaction amount";
      invalidCount++;
    }
    const type = error ? "unknown" : classifyTransaction(debit, credit, sanitizedDesc);
    const isEligible = !error && type === "expense" && debit > 0;
    if (isEligible) {
      eligibleExpenses++;
      totalExpenseAmount += debit;
    } else if (type === "income") incomeCount++;
    else if (type === "refund") refundCount++;
    else if (type === "transfer") transferCount++;
    else if (!error) unknownCount++;
    rows.push({
      index: r,
      rawDate,
      date: parsedDate || "",
      rawDescription: rawDesc,
      description: sanitizedDesc || "Bank Transaction",
      debit,
      credit,
      amount: debit > 0 ? debit : credit,
      reference: sanitizedRef,
      type,
      isEligibleExpense: isEligible,
      notes: sanitizedRef ? `Ref: ${sanitizedRef}` : null,
      error,
    });
  }
  return {
    success: errors.length === 0,
    rows,
    headerRowIndex,
    headers,
    columnMapping: mapping,
    confidence: detected.confidence,
    summary: {
      totalRows: rows.length,
      eligibleExpenses,
      income: incomeCount,
      refunds: refundCount,
      transfers: transferCount,
      unknown: unknownCount,
      invalid: invalidCount,
      totalExpenseAmount: Math.round(totalExpenseAmount * 100) / 100,
    },
    errors,
  };
}
function StatementImportModal({ open, onClose, onImportSuccess }) {
  const fileInputRef = (0, import_react.useRef)(null);
  const checkDuplicatesFn = useServerFn(checkStatementDuplicates);
  const importSpendsFn = useServerFn(importStatementSpends);
  const [dragActive, setDragActive] = (0, import_react.useState)(false);
  const [file, setFile] = (0, import_react.useState)(null);
  const [csvContent, setCsvContent] = (0, import_react.useState)("");
  const [parseResult, setParseResult] = (0, import_react.useState)(null);
  const [showColumnMapping, setShowColumnMapping] = (0, import_react.useState)(false);
  const [customMapping, setCustomMapping] = (0, import_react.useState)({});
  const [checkingDuplicates, setCheckingDuplicates] = (0, import_react.useState)(false);
  const [duplicateMap, setDuplicateMap] = (0, import_react.useState)(/* @__PURE__ */ new Map());
  const [selectedIndices, setSelectedIndices] = (0, import_react.useState)(
    /* @__PURE__ */ new Set(),
  );
  const [importing, setImporting] = (0, import_react.useState)(false);
  const handleReset = () => {
    setFile(null);
    setCsvContent("");
    setParseResult(null);
    setShowColumnMapping(false);
    setCustomMapping({});
    setDuplicateMap(/* @__PURE__ */ new Map());
    setSelectedIndices(/* @__PURE__ */ new Set());
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  const processCsvFile = async (selectedFile) => {
    if (selectedFile.size > 5 * 1024 * 1024) {
      toast.error("File is too large. Maximum supported CSV size is 5MB.");
      return;
    }
    if (!selectedFile.name.toLowerCase().endsWith(".csv")) {
      toast.error("Please upload a valid .csv bank statement.");
      return;
    }
    try {
      const text = await selectedFile.text();
      setFile(selectedFile);
      setCsvContent(text);
      const parsed = parseBankStatementCsv(text);
      setParseResult(parsed);
      if (!parsed.success || parsed.confidence === "low") setShowColumnMapping(true);
      await runDuplicateCheck(parsed);
    } catch (err) {
      toast.error("Failed to read CSV file. Please verify the file format.");
    }
  };
  const runDuplicateCheck = async (parsed, mappingOverride) => {
    const candidateExpenses = parsed.rows.filter((r) => r.isEligibleExpense && !r.error);
    if (candidateExpenses.length === 0) {
      setSelectedIndices(/* @__PURE__ */ new Set());
      return;
    }
    setCheckingDuplicates(true);
    try {
      const candidatesPayload = candidateExpenses.map((row) => ({
        id: String(row.index),
        name: row.description,
        amount: row.debit,
        spend_date: row.date,
        reference: row.reference,
      }));
      const duplicateResults = await checkDuplicatesFn({ data: { candidates: candidatesPayload } });
      const dupMap = /* @__PURE__ */ new Map();
      const initialSelected = /* @__PURE__ */ new Set();
      for (const res of duplicateResults) {
        const rowIndex = parseInt(res.candidateId, 10);
        dupMap.set(rowIndex, res);
        if (!res.isDuplicate) initialSelected.add(rowIndex);
      }
      setDuplicateMap(dupMap);
      setSelectedIndices(initialSelected);
    } catch (e) {
      console.warn("[duplicateCheck] Notice:", e);
      const fallbackSelected = new Set(candidateExpenses.map((r) => r.index));
      setSelectedIndices(fallbackSelected);
    } finally {
      setCheckingDuplicates(false);
    }
  };
  const handleApplyCustomMapping = () => {
    if (!csvContent) return;
    const reParsed = parseBankStatementCsv(csvContent, customMapping);
    setParseResult(reParsed);
    runDuplicateCheck(reParsed, customMapping);
    setShowColumnMapping(false);
  };
  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) processCsvFile(e.dataTransfer.files[0]);
  };
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) processCsvFile(e.target.files[0]);
  };
  const toggleSelectRow = (index) => {
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };
  const toggleSelectAllEligible = () => {
    if (!parseResult) return;
    const eligibleIndices = parseResult.rows.filter((r) => r.isEligibleExpense).map((r) => r.index);
    if (selectedIndices.size === eligibleIndices.length)
      setSelectedIndices(/* @__PURE__ */ new Set());
    else setSelectedIndices(new Set(eligibleIndices));
  };
  const handleCommitImport = async () => {
    if (!parseResult || selectedIndices.size === 0 || importing) return;
    setImporting(true);
    try {
      const spendsToImport = parseResult.rows
        .filter((r) => selectedIndices.has(r.index))
        .map((r) => ({
          name: r.description,
          amount: r.debit,
          spend_date: r.date,
          notes: r.notes,
          reference: r.reference,
        }));
      const res = await importSpendsFn({ data: { spends: spendsToImport } });
      toast.success(
        `Successfully imported ${res.importedCount} expense${res.importedCount === 1 ? "" : "s"} into Spends!`,
      );
      await onImportSuccess();
      onClose();
    } catch (e) {
      toast.error(e?.message || "Failed to import expenses. Please try again.");
    } finally {
      setImporting(false);
    }
  };
  const eligibleRowsCount = (0, import_react.useMemo)(() => {
    return parseResult?.rows.filter((r) => r.isEligibleExpense).length ?? 0;
  }, [parseResult]);
  const selectedTotalAmount = (0, import_react.useMemo)(() => {
    if (!parseResult) return 0;
    return parseResult.rows
      .filter((r) => selectedIndices.has(r.index))
      .reduce((sum, r) => sum + r.debit, 0);
  }, [parseResult, selectedIndices]);
  if (!open) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs p-3 pb-6 sm:items-center sm:pb-3 animate-fade-in",
    onClick: onClose,
    role: "presentation",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "w-full max-w-2xl rounded-3xl glass-panel bg-white/95 dark:bg-slate-900/95 border border-white/90 dark:border-slate-800 p-4 sm:p-6 shadow-2xl relative max-h-[92vh] flex flex-col animate-scale-in",
      onClick: (e) => e.stopPropagation(),
      role: "dialog",
      "aria-labelledby": "statement-import-title",
      "aria-modal": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center gap-2.5",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/60 dark:border-amber-800/60 p-2",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
                    className: "h-full w-full text-amber-600 dark:text-amber-400 object-contain",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                      id: "statement-import-title",
                      className:
                        "text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight",
                      children: "Import Bank Statement (CSV)",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5",
                      children:
                        "Automatically extract and review eligible debit expenses from your bank CSV",
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              onClick: onClose,
              className:
                "flex h-7.5 w-7.5 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer",
              "aria-label": "Close",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex-1 overflow-y-auto mt-3 pr-1 flex flex-col gap-3.5",
          children: [
            !parseResult &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                onDragOver: (e) => {
                  e.preventDefault();
                  setDragActive(true);
                },
                onDragLeave: () => setDragActive(false),
                onDrop: handleFileDrop,
                onClick: () => fileInputRef.current?.click(),
                className: `border-2 border-dashed rounded-3xl p-6 sm:p-8 text-center flex flex-col items-center justify-center transition-all cursor-pointer ${dragActive ? "border-amber-500 bg-amber-50/60 dark:bg-amber-950/30 scale-[1.01]" : "border-slate-200 dark:border-slate-700 hover:border-amber-400 bg-slate-50/50 dark:bg-slate-800/40"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                    ref: fileInputRef,
                    type: "file",
                    accept: ".csv,text/csv,text/plain",
                    onChange: handleFileChange,
                    className: "hidden",
                    "aria-label": "Upload CSV Bank Statement",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100/70 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 mb-3 shadow-xs",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
                      className: "h-6 w-6 stroke-[2.2]",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
                    className: "text-sm font-bold text-slate-900 dark:text-white mb-1",
                    children: [
                      "Drop your CSV statement here, or",
                      " ",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "text-amber-600 dark:text-amber-400 underline",
                        children: "browse",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                    className: "text-xs text-slate-500 dark:text-slate-400 max-w-sm mb-3",
                    children:
                      "Supports Bank of Baroda, SBI, HDFC, ICICI, Axis and other standard bank CSV exports (Max 5MB).",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className:
                      "flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-full",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
                        className: "h-3.5 w-3.5",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        children:
                          "Zero bank credentials or passwords requested. Processed privately.",
                      }),
                    ],
                  }),
                ],
              }),
            parseResult &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex flex-col gap-3",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className:
                      "flex items-center justify-between p-2.5 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 text-xs",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-2 min-w-0",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
                            className: "h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className: "font-semibold text-slate-800 dark:text-slate-200 truncate",
                            children: file?.name || "Uploaded Statement",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                            className: "text-[11px] text-slate-400",
                            children: ["(", parseResult.rows.length, " total transactions)"],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-1.5 shrink-0",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                            type: "button",
                            onClick: () => setShowColumnMapping(!showColumnMapping),
                            className:
                              "inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-700 px-2 py-1 rounded-lg border border-slate-200/80 dark:border-slate-600 shadow-xs cursor-pointer",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {
                                className: "h-3 w-3",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                children: "Columns",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                            type: "button",
                            onClick: handleReset,
                            className:
                              "inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 px-2 py-1 rounded-lg transition-colors cursor-pointer",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
                                className: "h-3 w-3",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                children: "Reset",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  showColumnMapping &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className:
                        "p-3.5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 flex flex-col gap-2.5 animate-fade-in",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className:
                            "flex items-center justify-between text-xs font-bold text-amber-900 dark:text-amber-200",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              children: "Confirm Column Mapping",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                              className:
                                "text-[10px] font-medium text-amber-700 dark:text-amber-300",
                              children: [
                                "Detection confidence: ",
                                parseResult.confidence.toUpperCase(),
                              ],
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                                  className:
                                    "block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1",
                                  children: "Date Column",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
                                  value:
                                    customMapping.dateCol ?? parseResult.columnMapping.date ?? "",
                                  onChange: (e) =>
                                    setCustomMapping((prev) => ({
                                      ...prev,
                                      dateCol: e.target.value,
                                    })),
                                  className:
                                    "w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                                      value: "",
                                      children: "Auto-detected",
                                    }),
                                    parseResult.headers.map((h) =>
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                        "option",
                                        {
                                          value: h,
                                          children: h,
                                        },
                                        h,
                                      ),
                                    ),
                                  ],
                                }),
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                                  className:
                                    "block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1",
                                  children: "Description",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
                                  value:
                                    customMapping.descCol ??
                                    parseResult.columnMapping.description ??
                                    "",
                                  onChange: (e) =>
                                    setCustomMapping((prev) => ({
                                      ...prev,
                                      descCol: e.target.value,
                                    })),
                                  className:
                                    "w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                                      value: "",
                                      children: "Auto-detected",
                                    }),
                                    parseResult.headers.map((h) =>
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                        "option",
                                        {
                                          value: h,
                                          children: h,
                                        },
                                        h,
                                      ),
                                    ),
                                  ],
                                }),
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                                  className:
                                    "block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1",
                                  children: "Debit Column",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
                                  value:
                                    customMapping.debitCol ?? parseResult.columnMapping.debit ?? "",
                                  onChange: (e) =>
                                    setCustomMapping((prev) => ({
                                      ...prev,
                                      debitCol: e.target.value,
                                    })),
                                  className:
                                    "w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                                      value: "",
                                      children: "Auto-detected",
                                    }),
                                    parseResult.headers.map((h) =>
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                        "option",
                                        {
                                          value: h,
                                          children: h,
                                        },
                                        h,
                                      ),
                                    ),
                                  ],
                                }),
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                                  className:
                                    "block text-[10px] font-semibold text-slate-600 dark:text-slate-400 mb-1",
                                  children: "Credit Column",
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
                                  value:
                                    customMapping.creditCol ??
                                    parseResult.columnMapping.credit ??
                                    "",
                                  onChange: (e) =>
                                    setCustomMapping((prev) => ({
                                      ...prev,
                                      creditCol: e.target.value,
                                    })),
                                  className:
                                    "w-full h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                                      value: "",
                                      children: "Auto-detected",
                                    }),
                                    parseResult.headers.map((h) =>
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                        "option",
                                        {
                                          value: h,
                                          children: h,
                                        },
                                        h,
                                      ),
                                    ),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className: "flex justify-end pt-1",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: handleApplyCustomMapping,
                            className:
                              "px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer",
                            children: "Apply & Re-parse",
                          }),
                        }),
                      ],
                    }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-center",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "p-2 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "block text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase",
                            children: "Eligible Spends",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "text-sm font-extrabold text-indigo-900 dark:text-indigo-200",
                            children: parseResult.summary.eligibleExpenses,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "p-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "block text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase",
                            children: "Income (Skipped)",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "text-sm font-extrabold text-emerald-900 dark:text-emerald-200",
                            children: parseResult.summary.income,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "p-2 rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/60",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "block text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase",
                            children: "Refunds/Transfers",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "text-sm font-extrabold text-purple-900 dark:text-purple-200",
                            children: parseResult.summary.refunds + parseResult.summary.transfers,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "p-2 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/60",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "block text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase",
                            children: "Duplicates",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className: "text-sm font-extrabold text-amber-900 dark:text-amber-200",
                            children: Array.from(duplicateMap.values()).filter((d) => d.isDuplicate)
                              .length,
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 col-span-2 sm:col-span-1",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase",
                            children: "Selected",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                            className: "text-sm font-extrabold text-slate-900 dark:text-white",
                            children: [selectedIndices.size, " / ", eligibleRowsCount],
                          }),
                        ],
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className:
                      "border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden bg-white/70 dark:bg-slate-900/70",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "flex items-center justify-between p-2 px-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800 text-xs",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                                type: "button",
                                onClick: toggleSelectAllEligible,
                                className:
                                  "font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer",
                                children:
                                  selectedIndices.size === eligibleRowsCount
                                    ? "Deselect All"
                                    : "Select All Eligible",
                              }),
                              checkingDuplicates &&
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                  className:
                                    "inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 animate-pulse",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                                      className: "h-3 w-3 animate-spin",
                                    }),
                                    "Checking duplicates...",
                                  ],
                                }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "font-semibold text-slate-500 dark:text-slate-400 text-[11px]",
                            children: "Only confirmed debit expenses are imported",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className:
                          "max-h-[36vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80",
                        children: parseResult.rows.map((row) => {
                          const isSelected = selectedIndices.has(row.index);
                          const duplicateInfo = duplicateMap.get(row.index);
                          const isDuplicate = duplicateInfo?.isDuplicate;
                          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                            "div",
                            {
                              onClick: () => row.isEligibleExpense && toggleSelectRow(row.index),
                              className: `p-2.5 px-3 flex items-center justify-between gap-3 text-xs transition-colors ${!row.isEligibleExpense ? "opacity-50 bg-slate-50/50 dark:bg-slate-800/20 cursor-not-allowed" : isDuplicate ? "bg-amber-50/40 dark:bg-amber-950/20 hover:bg-amber-50/70 cursor-pointer" : "hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 cursor-pointer"}`,
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                  className: "flex items-center gap-2.5 min-w-0",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                                      type: "checkbox",
                                      checked: isSelected,
                                      disabled: !row.isEligibleExpense,
                                      onChange: () => toggleSelectRow(row.index),
                                      className:
                                        "h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700 cursor-pointer disabled:cursor-not-allowed",
                                      "aria-label": `Select ${row.description}`,
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                      className: "min-w-0",
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                          className: "flex items-center gap-1.5 flex-wrap",
                                          children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                              className:
                                                "font-mono text-[11px] text-slate-500 dark:text-slate-400",
                                              children: row.date || row.rawDate,
                                            }),
                                            row.type === "expense" &&
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                                className:
                                                  "text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200/60 dark:border-rose-800/60",
                                                children: "Debit",
                                              }),
                                            row.type === "income" &&
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                                className:
                                                  "text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60",
                                                children: "Income",
                                              }),
                                            row.type === "refund" &&
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                                className:
                                                  "text-[9px] font-bold px-1.5 py-0.2 rounded bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200/60 dark:border-purple-800/60",
                                                children: "Refund",
                                              }),
                                            row.type === "transfer" &&
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                                className:
                                                  "text-[9px] font-bold px-1.5 py-0.2 rounded bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60",
                                                children: "Transfer",
                                              }),
                                            isDuplicate &&
                                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                                className:
                                                  "inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200 border border-amber-300 dark:border-amber-700",
                                                title: duplicateInfo.duplicateReason,
                                                children: [
                                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                                    TriangleAlert,
                                                    { className: "h-2.5 w-2.5 shrink-0" },
                                                  ),
                                                  "Duplicate Warning",
                                                ],
                                              }),
                                          ],
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                          className:
                                            "font-semibold text-slate-900 dark:text-white truncate mt-0.5",
                                          children: row.description,
                                        }),
                                        isDuplicate &&
                                          duplicateInfo.duplicateReason &&
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                            className:
                                              "text-[10px] text-amber-700 dark:text-amber-300 font-medium truncate",
                                            children: duplicateInfo.duplicateReason,
                                          }),
                                        row.reference &&
                                          !isDuplicate &&
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                            className:
                                              "text-[10px] text-slate-400 font-mono truncate",
                                            children: ["Ref: ", row.reference],
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                  className: "shrink-0 text-right",
                                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                    className: `text-xs sm:text-sm font-extrabold tabular-nums ${row.type === "expense" ? "text-slate-900 dark:text-white" : "text-emerald-600 dark:text-emerald-400"}`,
                                    children: [
                                      row.type === "expense" ? "-" : "+",
                                      formatAmount(row.amount),
                                    ],
                                  }),
                                }),
                              ],
                            },
                            row.index,
                          );
                        }),
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
        parseResult &&
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className:
              "pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "text-xs",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "text-slate-500 dark:text-slate-400 block text-[11px]",
                    children: "Total Selected:",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className:
                      "font-extrabold text-sm sm:text-base text-slate-900 dark:text-white tabular-nums",
                    children: formatAmount(selectedTotalAmount),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: onClose,
                    className:
                      "px-4 h-10 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer",
                    children: "Cancel",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    disabled: selectedIndices.size === 0 || importing,
                    onClick: handleCommitImport,
                    className:
                      "px-5 h-10 rounded-xl bg-gradient-to-r from-amber-600 via-amber-600 to-indigo-600 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2 cursor-pointer",
                    children: importing
                      ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                              className: "h-4 w-4 animate-spin",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              children: "Importing...",
                            }),
                          ],
                        })
                      : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                              children: ["Import ", selectedIndices.size, " Spends"],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
                              className: "h-3.5 w-3.5",
                            }),
                          ],
                        }),
                  }),
                ],
              }),
            ],
          }),
      ],
    }),
  });
}
/**
 * Minimal, zero-dependency QR Code SVG Generator in pure TypeScript.
 *
 * Implements ISO/IEC 18004 QR code matrix encoding with Error Correction Level M/L
 * for compact payloads (pairing tokens & endpoints) without requiring external npm packages.
 */
var PAD0 = 236;
var PAD1 = 17;
var GF_EXP = /* @__PURE__ */ new Uint8Array(512);
var GF_LOG = /* @__PURE__ */ new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 285;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255] ?? 0;
})();
function gfMul(x, y) {
  if (x === 0 || y === 0) return 0;
  return GF_EXP[(GF_LOG[x] ?? 0) + (GF_LOG[y] ?? 0)] ?? 0;
}
function rsGeneratorPoly(degree) {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i] ?? 0;
    for (let j = 0; j < poly.length; j++) {
      const p = poly[j] ?? 0;
      next[j] = (next[j] ?? 0) ^ gfMul(p, root);
      next[j + 1] = (next[j + 1] ?? 0) ^ p;
    }
    poly = next;
  }
  return poly;
}
function rsCalculateEcc(data, eccLen) {
  const gen = rsGeneratorPoly(eccLen);
  const res = new Uint8Array(eccLen);
  for (let i = 0; i < data.length; i++) {
    const factor = (data[i] ?? 0) ^ (res[0] ?? 0);
    for (let j = 0; j < eccLen - 1; j++) res[j] = (res[j + 1] ?? 0) ^ gfMul(gen[j] ?? 0, factor);
    res[eccLen - 1] = gfMul(gen[eccLen - 1] ?? 0, factor);
  }
  return res;
}
/**
 * Generates an SVG string representation of a QR Code for the given text.
 */
function generateQrSvg(text, size = 200) {
  const bytes = new TextEncoder().encode(text);
  const dataLen = bytes.length;
  const version = dataLen <= 84 ? 4 : 6;
  const moduleCount = version * 4 + 17;
  const totalCodewords = version === 4 ? 80 : 136;
  const eccCodewords = version === 4 ? 18 : 28;
  const dataCodewordsCount = totalCodewords - eccCodewords;
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(4, 4);
  pushBits(dataLen, 8);
  for (const b of bytes) pushBits(b, 8);
  for (let i = 0; i < 4 && bits.length < dataCodewordsCount * 8; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataBytes.push(byte);
  }
  let padToggle = false;
  while (dataBytes.length < dataCodewordsCount) {
    dataBytes.push(padToggle ? PAD1 : PAD0);
    padToggle = !padToggle;
  }
  const dataArr = new Uint8Array(dataBytes);
  const eccArr = rsCalculateEcc(dataArr, eccCodewords);
  const allCodewords = new Uint8Array(totalCodewords);
  allCodewords.set(dataArr, 0);
  allCodewords.set(eccArr, dataArr.length);
  const matrix = Array.from({ length: moduleCount }, () => Array(moduleCount).fill(false));
  const isFunction = Array.from({ length: moduleCount }, () => Array(moduleCount).fill(false));
  const setModule = (r, c, val) => {
    matrix[r][c] = val;
    isFunction[r][c] = true;
  };
  const drawFinder = (row, col) => {
    for (let r = -1; r <= 7; r++)
      for (let c = -1; c <= 7; c++) {
        const tr = row + r;
        const tc = col + c;
        if (tr >= 0 && tr < moduleCount && tc >= 0 && tc < moduleCount)
          setModule(
            tr,
            tc,
            (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
              (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
              (r >= 2 && r <= 4 && c >= 2 && c <= 4),
          );
      }
  };
  drawFinder(0, 0);
  drawFinder(0, moduleCount - 7);
  drawFinder(moduleCount - 7, 0);
  for (let i = 8; i < moduleCount - 8; i++) {
    setModule(6, i, i % 2 === 0);
    setModule(i, 6, i % 2 === 0);
  }
  setModule(moduleCount - 8, 8, true);
  const alignCoords = version === 4 ? [6, 26] : [6, 34];
  for (const ar of alignCoords)
    for (const ac of alignCoords) {
      if (isFunction[ar][ac]) continue;
      for (let r = -2; r <= 2; r++)
        for (let c = -2; c <= 2; c++) {
          const isBlack = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
          setModule(ar + r, ac + c, isBlack);
        }
    }
  for (let i = 0; i < 9; i++) {
    if (!isFunction[8][i]) isFunction[8][i] = true;
    if (!isFunction[i][8]) isFunction[i][8] = true;
    if (!isFunction[8][moduleCount - 1 - i]) isFunction[8][moduleCount - 1 - i] = true;
    if (!isFunction[moduleCount - 1 - i][8]) isFunction[moduleCount - 1 - i][8] = true;
  }
  let bitIdx = 0;
  const totalBits = totalCodewords * 8;
  const getBit = (idx) => {
    if (idx >= totalBits) return 0;
    return (allCodewords[idx >>> 3] >>> (7 - (idx & 7))) & 1;
  };
  let upward = true;
  for (let right = moduleCount - 1; right > 0; right -= 2) {
    if (right === 6) right--;
    const rows = upward
      ? Array.from({ length: moduleCount }, (_, i) => moduleCount - 1 - i)
      : Array.from({ length: moduleCount }, (_, i) => i);
    for (const r of rows)
      for (let c = 0; c < 2; c++) {
        const col = right - c;
        if (!isFunction[r][col]) {
          const bitVal = getBit(bitIdx++) === 1;
          const mask = (r + col) % 2 === 0;
          matrix[r][col] = bitVal !== mask;
        }
      }
    upward = !upward;
  }
  const formatBits = [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0];
  for (let i = 0; i < 6; i++) matrix[8][i] = formatBits[i] === 1;
  matrix[8][7] = formatBits[6] === 1;
  matrix[8][8] = formatBits[7] === 1;
  matrix[7][8] = formatBits[8] === 1;
  for (let i = 9; i < 15; i++) matrix[14 - i][8] = formatBits[i] === 1;
  for (let i = 0; i < 8; i++) matrix[moduleCount - 1 - i][8] = formatBits[i] === 1;
  for (let i = 8; i < 15; i++) matrix[8][moduleCount - 15 + i] = formatBits[i] === 1;
  const quietZone = 2;
  const viewSize = moduleCount + quietZone * 2;
  let path = "";
  for (let r = 0; r < moduleCount; r++)
    for (let c = 0; c < moduleCount; c++)
      if (matrix[r][c]) path += `M${c + quietZone},${r + quietZone}h1v1h-1z `;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewSize} ${viewSize}" width="${size}" height="${size}" shape-rendering="crispEdges">
    <rect width="${viewSize}" height="${viewSize}" fill="#ffffff" rx="1"/>
    <path d="${path}" fill="#0f172a"/>
  </svg>`;
}
createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("c017b24a4940a916334ff23b3f3461893d7b3f151e06bac76f968dd27c3f187b"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      id: stringType().uuid(),
      read: booleanType().default(true),
    }).parse(data),
  )
  .handler(createSsrRpc("9bf2bf72fdc24908a9d1452dc071c9cfb062d7350cbf20429dc6f5d739f9772c"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("9450c15293c0a6ae5fe14448bd9f3e0ad58f596f22af371b91f88b98002e414b"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(createSsrRpc("f06422965368cb200c820397c3202e17a495c2d964e585a6d01ab01406020d27"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("c84c223180fb2eafd850ec15bb0bb0a2f1fcc99cbfef3b1bd46bf901b3a62428"));
var createPairingTokenSchema = objectType({ baseUrl: stringType().url().optional() });
var revokeDeviceSchema = objectType({ deviceId: stringType().uuid("Invalid device ID") });
var toggleDeviceStatusSchema = objectType({
  deviceId: stringType().uuid("Invalid device ID"),
  status: enumType(["active", "paused"]),
});
/**
 * Generate a new QR pairing token for the authenticated user.
 */
var createDevicePairingTokenFn = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((d) => createPairingTokenSchema.parse(d ?? {}))
  .handler(createSsrRpc("36ef658e066083fb6a3e500532f934cf58610c245cccd828d0078a067af2ae68"));
/**
 * List all linked devices for the authenticated user (never reveals secret keys).
 */
var listUserDevicesFn = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("6fef04859ce72ee14cc038604896c7e783cf79c56140d1b1c869787aa323c849"));
/**
 * Revoke device access immediately.
 */
var revokeDeviceFn = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((d) => revokeDeviceSchema.parse(d))
  .handler(createSsrRpc("e087f9ee71f23bf39bc0fb779019337b9e24646fd28b76c0aaee803d6c1a3e14"));
/**
 * Toggle device status (active vs paused).
 */
var toggleDeviceStatusFn = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((d) => toggleDeviceStatusSchema.parse(d))
  .handler(createSsrRpc("ef33137014c4abb8c72f5d3cc83797d1d6f34033df148421574040bd3c6dbe24"));
/**
 * Retrieve recent notification ingestion audit logs for the user.
 * Zero sensitive text or account numbers are included.
 */
var getNotificationAuditLogsFn = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("0ea22643a946c3563404cc3e647fbf5c8654c96af072f0eccf897c90ba877f28"));
function AutomaticTrackingModal({ open, onClose }) {
  const [activeTab, setActiveTab] = (0, import_react.useState)("devices");
  const [devices, setDevices] = (0, import_react.useState)([]);
  const [auditLogs, setAuditLogs] = (0, import_react.useState)([]);
  const [loading, setLoading] = (0, import_react.useState)(false);
  const [showPairingQr, setShowPairingQr] = (0, import_react.useState)(false);
  const [pairingData, setPairingData] = (0, import_react.useState)(null);
  const [pairingLoading, setPairingLoading] = (0, import_react.useState)(false);
  const [actionInProgress, setActionInProgress] = (0, import_react.useState)(null);
  const [lanHostIp, setLanHostIp] = (0, import_react.useState)("");
  const isLocalhost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
  (0, import_react.useEffect)(() => {
    if (!open) return;
    loadData();
  }, [open]);
  const loadData = async () => {
    setLoading(true);
    try {
      const [fetchedDevices, fetchedLogs] = await Promise.all([
        listUserDevicesFn(),
        getNotificationAuditLogsFn(),
      ]);
      setDevices(fetchedDevices);
      setAuditLogs(fetchedLogs);
    } catch (err) {
      console.error("[auto-track:load] Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };
  const handleStartPairing = async () => {
    setPairingLoading(true);
    try {
      let targetBaseUrl = typeof window !== "undefined" ? window.location.origin : void 0;
      if (isLocalhost && lanHostIp.trim())
        targetBaseUrl = `http://${lanHostIp
          .trim()
          .replace(/^https?:\/\//, "")
          .replace(/\/.*$/, "")}${window.location.port ? `:${window.location.port}` : ""}`;
      const result = await createDevicePairingTokenFn({ data: { baseUrl: targetBaseUrl } });
      setPairingData(result);
      setShowPairingQr(true);
    } catch (err) {
      console.error("[auto-track:pairing] Failed to generate token:", err);
    } finally {
      setPairingLoading(false);
    }
  };
  const handleToggleStatus = async (deviceId, currentStatus) => {
    setActionInProgress(deviceId);
    try {
      await toggleDeviceStatusFn({
        data: {
          deviceId,
          status: currentStatus === "active" ? "paused" : "active",
        },
      });
      await loadData();
    } catch (err) {
      console.error("[auto-track:toggle] Error toggling status:", err);
    } finally {
      setActionInProgress(null);
    }
  };
  const handleRevokeDevice = async (deviceId) => {
    if (!window.confirm("Disconnect this device? Future payment notifications will be rejected."))
      return;
    setActionInProgress(deviceId);
    try {
      await revokeDeviceFn({ data: { deviceId } });
      await loadData();
    } catch (err) {
      console.error("[auto-track:revoke] Error revoking device:", err);
    } finally {
      setActionInProgress(null);
    }
  };
  if (!open) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 animate-fade-in",
    onClick: onClose,
    role: "presentation",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "w-full max-w-lg rounded-3xl glass-panel bg-white/95 dark:bg-slate-900/95 border border-white/90 dark:border-slate-800 p-5 sm:p-6 shadow-2xl relative max-h-[90vh] flex flex-col animate-scale-in",
      onClick: (e) => e.stopPropagation(),
      role: "dialog",
      "aria-labelledby": "auto-track-modal-title",
      "aria-modal": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800/80 mb-4",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex items-center gap-2.5",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 border border-cyan-200/50 dark:border-cyan-800/40",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
                    className: "h-5 w-5 stroke-[2.2]",
                  }),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                      id: "auto-track-modal-title",
                      className:
                        "text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight",
                      children: "Automatic Spend Tracking",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                      className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5",
                      children: "Android payment notification companion",
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              type: "button",
              onClick: onClose,
              className:
                "flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 transition-colors cursor-pointer",
              "aria-label": "Close",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/70 mb-4 shrink-0",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
              type: "button",
              onClick: () => {
                setActiveTab("devices");
                setShowPairingQr(false);
              },
              className: `flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === "devices" ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs" : "text-slate-500 hover:text-slate-700 dark:text-slate-400"}`,
              children: [
                "Linked Devices (",
                devices.filter((d) => d.status !== "revoked").length,
                ")",
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
              type: "button",
              onClick: () => {
                setActiveTab("logs");
                setShowPairingQr(false);
              },
              className: `flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === "logs" ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs" : "text-slate-500 hover:text-slate-700 dark:text-slate-400"}`,
              children: ["Sync Activity (", auditLogs.length, ")"],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "overflow-y-auto flex-1 pr-0.5 -mr-0.5",
          children: [
            activeTab === "devices" &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "space-y-4",
                children: [
                  showPairingQr &&
                    pairingData &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className:
                        "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700 text-center animate-fade-in",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
                          className: "text-sm font-bold text-slate-900 dark:text-white mb-1",
                          children: "Scan with BillBuddy Companion",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className:
                            "text-xs text-slate-500 dark:text-slate-400 mb-3 max-w-xs mx-auto",
                          children:
                            'Open BillBuddy Companion on your Android phone, tap "Scan Web QR Code", and align camera.',
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className:
                            "flex items-center justify-center p-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs max-w-[210px] mx-auto mb-3",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            dangerouslySetInnerHTML: {
                              __html: generateQrSvg(pairingData.qrPayload, 180),
                            },
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className:
                            "text-[11px] text-amber-600 dark:text-amber-400 font-medium mb-3",
                          children: "Single-use token expires in 5 minutes",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "flex gap-2 justify-center",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                              type: "button",
                              onClick: () => setShowPairingQr(false),
                              className:
                                "px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 cursor-pointer",
                              children: "Done / Close QR",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                              type: "button",
                              onClick: loadData,
                              className:
                                "px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-cyan-600 text-white hover:bg-cyan-700 cursor-pointer",
                              children: "Check Connection",
                            }),
                          ],
                        }),
                      ],
                    }),
                  !showPairingQr &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "space-y-2",
                      children: [
                        isLocalhost &&
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className:
                              "p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/50 text-left",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className:
                                  "text-[11px] font-bold text-amber-800 dark:text-amber-300 block mb-1",
                                children: "Local Wi-Fi Testing (Optional)",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                                className:
                                  "text-[11px] text-amber-700/80 dark:text-amber-400 mb-2 leading-relaxed",
                                children:
                                  "Since BillBuddy is opened on localhost, enter your PC's LAN IP so your phone can reach this server:",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                                type: "text",
                                placeholder: "e.g. 192.168.1.45",
                                value: lanHostIp,
                                onChange: (e) => setLanHostIp(e.target.value),
                                className:
                                  "w-full text-xs px-3 py-1.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono",
                              }),
                            ],
                          }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                          type: "button",
                          onClick: handleStartPairing,
                          disabled: pairingLoading,
                          className:
                            "w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer active:scale-[0.99] disabled:opacity-60",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {
                              className: "h-4 w-4 stroke-[2.2]",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              children: pairingLoading
                                ? "Generating Token..."
                                : "Link Android Phone via QR",
                            }),
                          ],
                        }),
                      ],
                    }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className:
                      "p-3.5 rounded-2xl bg-cyan-50/50 dark:bg-cyan-950/30 border border-cyan-100 dark:border-cyan-900/50",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex items-center gap-1.5 mb-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
                            className: "h-4 w-4 text-cyan-600 dark:text-cyan-400",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className: "text-xs font-bold text-slate-800 dark:text-slate-200",
                            children: "Supported Payment Apps",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex flex-wrap gap-1.5",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 shadow-2xs",
                            children: "PhonePe",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 shadow-2xs",
                            children: "Google Pay",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 shadow-2xs",
                            children: "Paytm",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                            className:
                              "px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700 shadow-2xs",
                            children: "BOB bob World",
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className:
                          "text-[10px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed",
                        children:
                          "Only outgoing debit expenses enter daily spending. OTPs, passwords, and promotional messages are discarded immediately in memory.",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "space-y-2.5",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
                        className: "text-xs font-bold uppercase tracking-wider text-slate-400 px-1",
                        children: "Registered Devices",
                      }),
                      devices.length === 0 &&
                        !loading &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className:
                            "p-6 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
                              className:
                                "h-8 w-8 mx-auto text-slate-300 dark:text-slate-600 mb-2 stroke-[1.5]",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className: "text-xs font-bold text-slate-700 dark:text-slate-300",
                              children: "No Android devices linked",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                              className: "text-[11px] text-slate-400 mt-0.5",
                              children:
                                "Install the companion app on your phone and scan the QR code above.",
                            }),
                          ],
                        }),
                      devices.map((device) => {
                        const isRevoked = device.status === "revoked";
                        const isPaused = device.status === "paused";
                        const isActive = device.status === "active";
                        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          "div",
                          {
                            className: `p-3.5 rounded-2xl border transition-all ${isRevoked ? "bg-slate-50/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60" : "bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/80 shadow-xs"}`,
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: "flex items-center justify-between",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                  className: "flex items-center gap-2.5",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                      className: `flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold ${isActive ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 border border-emerald-200/60" : isPaused ? "bg-amber-50 dark:bg-amber-950/60 text-amber-600 border border-amber-200/60" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`,
                                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                        Smartphone,
                                        { className: "h-4 w-4" },
                                      ),
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                          className: "flex items-center gap-1.5",
                                          children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                              className:
                                                "text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100",
                                              children: device.device_name,
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                              className: `text-[10px] font-bold px-1.5 py-0.2 rounded-md uppercase tracking-wider ${isActive ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : isPaused ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400"}`,
                                              children: device.status,
                                            }),
                                          ],
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                                          className: "text-[11px] text-slate-400 mt-0.5",
                                          children: [
                                            "Last synced:",
                                            " ",
                                            device.last_sync_at
                                              ? new Date(device.last_sync_at).toLocaleTimeString(
                                                  [],
                                                  {
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                  },
                                                )
                                              : "Never",
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                !isRevoked &&
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                                        type: "button",
                                        onClick: () => handleToggleStatus(device.id, device.status),
                                        disabled: actionInProgress === device.id,
                                        className:
                                          "p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer",
                                        title: isActive ? "Pause Monitoring" : "Resume Monitoring",
                                        children: isActive
                                          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                              CirclePause,
                                              { className: "h-4 w-4" },
                                            )
                                          : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                              CirclePlay,
                                              { className: "h-4 w-4 text-emerald-600" },
                                            ),
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                                        type: "button",
                                        onClick: () => handleRevokeDevice(device.id),
                                        disabled: actionInProgress === device.id,
                                        className:
                                          "p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer",
                                        title: "Disconnect & Revoke",
                                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                          Trash2,
                                          { className: "h-4 w-4" },
                                        ),
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          },
                          device.id,
                        );
                      }),
                    ],
                  }),
                ],
              }),
            activeTab === "logs" &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "space-y-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center justify-between px-1 mb-1",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "text-xs font-bold text-slate-500 dark:text-slate-400",
                        children: "Recent Ingestion Events (Privacy-Safe)",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: loadData,
                        className:
                          "inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
                            className: "h-3 w-3",
                          }),
                          "Refresh",
                        ],
                      }),
                    ],
                  }),
                  auditLogs.length === 0 &&
                    !loading &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "p-8 text-center rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800",
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                        className: "text-xs text-slate-500 dark:text-slate-400",
                        children: "No payment notification events received yet.",
                      }),
                    }),
                  auditLogs.map((log) => {
                    const isImported = log.status === "imported";
                    const isDuplicate = log.status === "duplicate";
                    const isCredit = log.status === "ignored_credit";
                    log.status;
                    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "div",
                      {
                        className:
                          "p-3 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between shadow-2xs",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                              className: "flex items-center gap-2",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                  className: "text-xs font-bold text-slate-800 dark:text-slate-100",
                                  children: log.package_name
                                    .replace("com.", "")
                                    .replace(".app", ""),
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                  className: `text-[10px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider ${isImported ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : isDuplicate ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" : isCredit ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400" : "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300"}`,
                                  children: log.status.replace("_", " "),
                                }),
                              ],
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                              className: "text-[10px] text-slate-400 mt-0.5",
                              children: [
                                new Date(log.created_at).toLocaleString(),
                                log.error_reason && ` • ${log.error_reason}`,
                              ],
                            }),
                          ],
                        }),
                      },
                      log.id,
                    );
                  }),
                ],
              }),
          ],
        }),
      ],
    }),
  });
}
function HomePage() {
  const { user } = useAuth();
  const { snapshot, today, loading, error, reload, actions } = useFinance();
  const [activeTab, setActiveTab] = (0, import_react.useState)("bills");
  const [billsFilter, setBillsFilter] = (0, import_react.useState)("remaining");
  const [selectedSpendDate, setSelectedSpendDate] = (0, import_react.useState)(today);
  const [spendModalOpen, setSpendModalOpen] = (0, import_react.useState)(false);
  const [importModalOpen, setImportModalOpen] = (0, import_react.useState)(false);
  const [autoTrackingModalOpen, setAutoTrackingModalOpen] = (0, import_react.useState)(false);
  const [editingSpend, setEditingSpend] = (0, import_react.useState)(null);
  const [deleteSpendTarget, setDeleteSpendTarget] = (0, import_react.useState)(null);
  const [choiceSheetOpen, setChoiceSheetOpen] = (0, import_react.useState)(false);
  const [formOpen, setFormOpen] = (0, import_react.useState)(false);
  const [editing, setEditing] = (0, import_react.useState)(null);
  const [detailsTarget, setDetailsTarget] = (0, import_react.useState)(null);
  const [deleteTarget, setDeleteTarget] = (0, import_react.useState)(null);
  const [working, setWorking] = (0, import_react.useState)(false);
  const profileName = snapshot.profile?.full_name?.trim();
  const dateSpends = (0, import_react.useMemo)(() => {
    return (
      snapshot.spends && snapshot.spends.length > 0
        ? snapshot.spends
        : (snapshot.transactions || [])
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
            }))
    )
      .filter((s) => s.spend_date === selectedSpendDate)
      .sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
  }, [snapshot.spends, snapshot.transactions, selectedSpendDate]);
  const views = (0, import_react.useMemo)(
    () => toViews(snapshot.occurrences, today),
    [snapshot.occurrences, today],
  );
  const billsById = (0, import_react.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const b of snapshot.bills) map.set(b.id, b);
    return map;
  }, [snapshot.bills]);
  const primaryRemainingOccurrences = (0, import_react.useMemo)(() => {
    const sorted = [...views.filter((o) => !o.isSettled)].sort(byUrgency);
    const seenBills = /* @__PURE__ */ new Set();
    const result = [];
    for (const occ of sorted)
      if (!occ.isRecurring) result.push(occ);
      else if (!seenBills.has(occ.billId)) {
        seenBills.add(occ.billId);
        result.push(occ);
      }
    return result;
  }, [views]);
  const remainingAmount = (0, import_react.useMemo)(
    () =>
      primaryRemainingOccurrences.reduce(
        (sum, o) => sum + (Number.isFinite(o.amount) ? o.amount : 0),
        0,
      ),
    [primaryRemainingOccurrences],
  );
  const remainingCount = primaryRemainingOccurrences.length;
  const completedOccurrences = (0, import_react.useMemo)(
    () => views.filter((o) => o.isSettled),
    [views],
  );
  const completedAmount = (0, import_react.useMemo)(
    () =>
      completedOccurrences.reduce((sum, o) => sum + (Number.isFinite(o.amount) ? o.amount : 0), 0),
    [completedOccurrences],
  );
  const completedCount = completedOccurrences.length;
  const displayedBills = (0, import_react.useMemo)(() => {
    if (billsFilter === "completed")
      return [...completedOccurrences].sort((a, b) => b.dueDate.localeCompare(a.dueDate));
    return [...primaryRemainingOccurrences].sort(byUrgency);
  }, [billsFilter, completedOccurrences, primaryRemainingOccurrences]);
  const handleSubmitBill = async (values) => {
    try {
      if (editing) {
        await actions.updateBill({
          ...values,
          id: editing.id,
        });
        toast.success("Bill updated successfully");
      } else {
        await actions.createBill(values);
        toast.success("Bill added successfully");
      }
      setEditing(null);
      setFormOpen(false);
    } catch (e) {
      toast.error(toUserMessage(e));
      throw e;
    }
  };
  const handleMarkCompleted = async (occurrence) => {
    if (working) return;
    try {
      setWorking(true);
      setDetailsTarget(null);
      await actions.recordPayment({
        occurrence_id: occurrence.id,
        amount: occurrence.amount,
        paid_on: today,
        payment_method: "other",
      });
      toast.success(`${occurrence.title} marked as completed`);
    } catch (e) {
      toast.error(toUserMessage(e));
    } finally {
      setWorking(false);
    }
  };
  const handleDeleteBill = async () => {
    if (!deleteTarget || working) return;
    setWorking(true);
    try {
      await actions.deleteBill(deleteTarget.billId);
      toast.success("Bill deleted successfully");
      setDeleteTarget(null);
      if (detailsTarget?.id === deleteTarget.id) setDetailsTarget(null);
    } catch (e) {
      toast.error(toUserMessage(e));
    } finally {
      setWorking(false);
    }
  };
  const handleSubmitSpend = async (values) => {
    try {
      if (editingSpend) {
        await actions.updateSpend({
          ...values,
          id: editingSpend.id,
        });
        toast.success("Spend updated successfully");
      } else {
        await actions.createSpend(values);
        toast.success("Spend added successfully");
      }
      if (values.spend_date && values.spend_date !== selectedSpendDate)
        setSelectedSpendDate(values.spend_date);
      setEditingSpend(null);
      setSpendModalOpen(false);
    } catch (e) {
      toast.error(toUserMessage(e));
      throw e;
    }
  };
  const handleDeleteSpend = async () => {
    if (!deleteSpendTarget || working) return;
    setWorking(true);
    try {
      await actions.deleteSpend(deleteSpendTarget.id);
      toast.success("Spend deleted successfully");
      setDeleteSpendTarget(null);
    } catch (e) {
      toast.error(toUserMessage(e));
    } finally {
      setWorking(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
    className: "flex flex-col gap-4 w-full",
    "aria-label": "BillBuddy Home",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
        className: "flex items-center justify-between pt-2 pb-1",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center gap-2.5",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className:
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-200/60 overflow-hidden p-1",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                  src: "/billbuddy-icon.png",
                  alt: "BillBuddy",
                  className: "h-full w-full object-contain animate-gentle-float",
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "flex items-center gap-1.5",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-xs font-bold tracking-wider uppercase text-blue-600",
                      children: "BillBuddy",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center gap-2 flex-wrap",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                        className:
                          "text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-tight",
                        children: profileName ? `Hi, ${profileName}` : "Hi there",
                      }),
                      !profileName &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                          type: "button",
                          onClick: () => {
                            document
                              .querySelector('button[aria-label="User account menu"]')
                              ?.click();
                          },
                          className:
                            "text-[11px] font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100/70 px-2 py-0.5 rounded-full transition-colors cursor-pointer",
                          title: "Click to set your display name",
                          children: "+ Add name",
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "flex items-center gap-2",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMenu, {}),
          }),
        ],
      }),
      activeTab === "bills"
        ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            id: "bills-panel",
            role: "tabpanel",
            "aria-label": "Bills Section",
            className: "flex flex-col gap-4 animate-fade-in",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "glass-panel rounded-3xl p-4 sm:p-5 border border-white/90 shadow-[0_10px_30px_-8px_rgba(15,39,66,0.06)] relative overflow-hidden",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className:
                      "absolute -top-12 -right-12 w-32 h-32 rounded-full bg-blue-400/10 blur-2xl pointer-events-none",
                    "aria-hidden": "true",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "grid grid-cols-2 divide-x divide-slate-200/80",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: () => setBillsFilter("remaining"),
                        className: `text-left pr-3 sm:pr-4 rounded-2xl p-1.5 -m-1.5 transition-all cursor-pointer ${billsFilter === "remaining" ? "bg-blue-50/70 ring-1 ring-blue-200/60" : "hover:bg-slate-50/60"}`,
                        "aria-label": "Filter Remaining Bills",
                        "aria-pressed": billsFilter === "remaining",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-1.5 mb-1",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className:
                                  "flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600",
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
                                  className: "h-3 w-3 stroke-[2.5]",
                                }),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className:
                                  "text-[11px] font-semibold tracking-wide uppercase text-slate-500",
                                children: "Remaining",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className:
                              "text-xl sm:text-2xl font-bold tracking-tight tabular-nums text-slate-900",
                            children: formatAmount(remainingAmount),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                            className: "text-xs text-slate-500 mt-0.5 font-medium",
                            children: [
                              remainingCount,
                              " ",
                              remainingCount === 1 ? "bill" : "bills",
                              " due",
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                        type: "button",
                        onClick: () => setBillsFilter("completed"),
                        className: `text-left pl-3 sm:pr-2 sm:pl-4 rounded-2xl p-1.5 -my-1.5 -mr-1.5 transition-all cursor-pointer ${billsFilter === "completed" ? "bg-emerald-50/70 ring-1 ring-emerald-200/60" : "hover:bg-slate-50/60"}`,
                        "aria-label": "Filter Completed Bills",
                        "aria-pressed": billsFilter === "completed",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex items-center gap-1.5 mb-1",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className:
                                  "flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600",
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                                  className: "h-3 w-3 stroke-[2.5]",
                                }),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                className:
                                  "text-[11px] font-semibold tracking-wide uppercase text-slate-500",
                                children: "Completed",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                            className:
                              "text-xl sm:text-2xl font-bold tracking-tight tabular-nums text-slate-900",
                            children: formatAmount(completedAmount),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
                            className: "text-xs text-slate-500 mt-0.5 font-medium",
                            children: [
                              completedCount,
                              " ",
                              completedCount === 1 ? "bill" : "bills",
                              " paid",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "relative flex items-center p-2 rounded-full glass-nav bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/80 dark:border-slate-800/80 shadow-[0_16px_40px_-6px_rgba(15,35,75,0.18)] gap-2 select-none",
                role: "tablist",
                "aria-label": "Bill status filter",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: `absolute top-2 bottom-2 w-[calc(50%-0.75rem)] rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 shadow-[0_10px_25px_-4px_rgba(79,70,229,0.5),0_4px_10px_-2px_rgba(37,99,235,0.35)] border border-white/30 transition-transform duration-250 ease-out pointer-events-none motion-reduce:transition-none ${billsFilter === "remaining" ? "left-2 translate-x-0" : "left-2 translate-x-[calc(100%+0.5rem)]"}`,
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className:
                        "absolute inset-x-3 top-0.5 h-3 rounded-full bg-gradient-to-b from-white/35 to-transparent pointer-events-none",
                      "aria-hidden": "true",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": billsFilter === "remaining",
                    onClick: () => setBillsFilter("remaining"),
                    className: `relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-full min-h-[44px] text-xs sm:text-[13px] font-semibold tracking-tight transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 focus-visible:ring-offset-2 active:scale-[0.98] ${billsFilter === "remaining" ? "text-white font-bold" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/40"}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
                        className: `w-[18px] h-[18px] stroke-[2.3] shrink-0 transition-transform duration-200 ${billsFilter === "remaining" ? "scale-105 text-white" : "opacity-80"}`,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "truncate",
                        children: "Remaining",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: `text-[11px] px-2 py-0.5 rounded-full font-bold transition-all shrink-0 ${billsFilter === "remaining" ? "bg-white/25 text-white border border-white/30 backdrop-blur-xs shadow-xs" : "bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-slate-700/50"}`,
                        children: remainingCount,
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": billsFilter === "completed",
                    onClick: () => setBillsFilter("completed"),
                    className: `relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-full min-h-[44px] text-xs sm:text-[13px] font-semibold tracking-tight transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 focus-visible:ring-offset-2 active:scale-[0.98] ${billsFilter === "completed" ? "text-white font-bold" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/50 dark:hover:bg-slate-800/40"}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
                        className: `w-[18px] h-[18px] stroke-[2.3] shrink-0 transition-transform duration-200 ${billsFilter === "completed" ? "scale-105 text-white" : "opacity-80"}`,
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: "truncate",
                        children: "Completed",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className: `text-[11px] px-2 py-0.5 rounded-full font-bold transition-all shrink-0 ${billsFilter === "completed" ? "bg-white/25 text-white border border-white/30 backdrop-blur-xs shadow-xs" : "bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-slate-700/50"}`,
                        children: completedCount,
                      }),
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex flex-col gap-2.5 mt-0.5",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "flex items-center justify-between px-1",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                          className: "text-sm sm:text-base font-bold text-slate-900",
                          children:
                            billsFilter === "completed" ? "Completed Bills" : "Remaining Bills",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className:
                            "text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700",
                          children: displayedBills.length,
                        }),
                      ],
                    }),
                  }),
                  error &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className:
                        "rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 flex items-center justify-between",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                          className: "flex items-center gap-2",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
                              className: "h-4 w-4 shrink-0 text-rose-600",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              children: error || "Unable to refresh bills.",
                            }),
                          ],
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                          type: "button",
                          onClick: () => reload(),
                          className:
                            "px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 font-semibold cursor-pointer",
                          children: "Retry",
                        }),
                      ],
                    }),
                  loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillListSkeleton, {}),
                  !loading &&
                    displayedBills.length === 0 &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className:
                        "glass-card rounded-3xl p-8 border border-white/80 text-center flex flex-col items-center justify-center my-4",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                          className:
                            "flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 mb-3",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
                            className: "h-6 w-6 stroke-[1.8]",
                          }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
                          className: "text-sm font-bold text-slate-900 mb-1",
                          children:
                            billsFilter === "completed"
                              ? "No completed bills yet"
                              : "No remaining bills due",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                          className: "text-xs text-slate-500 max-w-xs mb-4",
                          children:
                            billsFilter === "completed"
                              ? "Bills you mark as completed will appear here for your records."
                              : "Add your electricity, internet, rent, or credit card bills to receive timely reminders.",
                        }),
                        billsFilter === "remaining" &&
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                            type: "button",
                            onClick: () => {
                              setEditing(null);
                              setFormOpen(true);
                            },
                            className:
                              "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-transform active:scale-95 cursor-pointer",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
                                className: "h-4 w-4 stroke-[2.5]",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                children: "Add Your First Bill",
                              }),
                            ],
                          }),
                      ],
                    }),
                  !loading &&
                    displayedBills.length > 0 &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "flex flex-col gap-2.5",
                      children: displayedBills.map((occurrence, index) =>
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                          BillCard,
                          {
                            index,
                            occurrence,
                            today,
                            onSelect: (o) => setDetailsTarget(o),
                          },
                          occurrence.id,
                        ),
                      ),
                    }),
                ],
              }),
            ],
          })
        : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            id: "spends-panel",
            role: "tabpanel",
            "aria-label": "Spends Section",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpendsDashboard, {
              selectedDate: selectedSpendDate,
              onDateChange: (d) => setSelectedSpendDate(d),
              today,
              spends: dateSpends,
              loading,
              onAddSpend: () => {
                setEditingSpend(null);
                setSpendModalOpen(true);
              },
              onEditSpend: (spend) => {
                setEditingSpend(spend);
                setSpendModalOpen(true);
              },
              onDeleteSpend: (spend) => setDeleteSpendTarget(spend),
              onImportStatement: () => setImportModalOpen(true),
              onOpenAutoTracking: () => setAutoTrackingModalOpen(true),
            }),
          }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {
        activeSection: activeTab,
        onSelectSection: (section) => setActiveTab(section),
        onOpenAddChoice: () => setChoiceSheetOpen(true),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillDetailsModal, {
        open: !!detailsTarget,
        occurrence: detailsTarget,
        bill: detailsTarget ? billsById.get(detailsTarget.billId) : null,
        today,
        working,
        onClose: () => setDetailsTarget(null),
        onPay: (o) => void handleMarkCompleted(o),
        onEdit: (b) => {
          setDetailsTarget(null);
          setEditing(b);
          setFormOpen(true);
        },
        onDelete: (o) => {
          setDetailsTarget(null);
          setDeleteTarget(o);
        },
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BillFormModal, {
        open: formOpen,
        bill: editing,
        onClose: () => {
          setFormOpen(false);
          setEditing(null);
        },
        onSubmit: handleSubmitBill,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
        open: !!deleteTarget,
        title: "Delete bill?",
        message: `Are you sure you want to delete ${deleteTarget?.title ?? "this bill"}? All pending reminders will be cancelled.`,
        busy: working,
        onCancel: () => setDeleteTarget(null),
        onConfirm: () => void handleDeleteBill(),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddChoiceSheet, {
        open: choiceSheetOpen,
        onClose: () => setChoiceSheetOpen(false),
        onSelectAddBill: () => {
          setActiveTab("bills");
          setEditing(null);
          setFormOpen(true);
        },
        onSelectAddSpend: () => {
          setActiveTab("spends");
          setEditingSpend(null);
          setSpendModalOpen(true);
        },
        onSelectImportStatement: () => {
          setActiveTab("spends");
          setImportModalOpen(true);
        },
        onSelectAutoTracking: () => {
          setActiveTab("spends");
          setAutoTrackingModalOpen(true);
        },
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpendFormModal, {
        open: spendModalOpen,
        spend: editingSpend,
        defaultDate: selectedSpendDate,
        today,
        onClose: () => {
          setSpendModalOpen(false);
          setEditingSpend(null);
        },
        onSubmit: handleSubmitSpend,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatementImportModal, {
        open: importModalOpen,
        onClose: () => setImportModalOpen(false),
        onImportSuccess: async () => {
          await reload();
        },
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutomaticTrackingModal, {
        open: autoTrackingModalOpen,
        onClose: () => {
          setAutoTrackingModalOpen(false);
          reload();
        },
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
        open: !!deleteSpendTarget,
        title: "Delete spend?",
        message: `Are you sure you want to delete ${deleteSpendTarget?.name ?? "this spend"} of ₹${deleteSpendTarget?.amount ?? 0}?`,
        busy: working,
        onCancel: () => setDeleteSpendTarget(null),
        onConfirm: () => void handleDeleteSpend(),
      }),
    ],
  });
}
function LoadingScreen({ message = "Loading..." }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className:
      "fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 antialiased select-none",
    role: "status",
    "aria-live": "polite",
    "aria-label": "Loading BillBuddy",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className:
          "pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-orange-100/40 via-blue-50/50 to-indigo-100/40 blur-3xl",
        "aria-hidden": "true",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "relative z-10 flex flex-col items-center text-center",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "animate-fade-in flex items-center justify-center",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
              src: "/billbuddy-logo.png",
              alt: "BillBuddy — build by Eesub labs",
              className: "w-[280px] sm:w-[340px] max-w-[85vw] h-auto object-contain drop-shadow-sm",
              loading: "eager",
              decoding: "async",
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "mt-8 flex flex-col items-center gap-2.5",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "h-1.5 w-32 overflow-hidden rounded-full bg-slate-100",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "h-full w-1/3 rounded-full bg-gradient-to-r from-orange-500 via-indigo-600 to-blue-500 animate-pulse",
                  style: { animation: "shimmerSlide 1.4s ease-in-out infinite" },
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "text-xs font-medium text-slate-400 tracking-wide",
                children: message,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
/**
 * Renders children only for signed-in users.
 * Shows the branded BillBuddy loading screen while the session is being resolved,
 * then renders children or redirects to /login.
 */
function ProtectedRoute({ children }) {
  const { loading, isAuthenticated } = useAuth();
  if (loading)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingScreen, {
      message: "Checking session...",
    });
  if (!isAuthenticated)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
      to: "/login",
      replace: true,
    });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var SplitComponent = () =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProtectedRoute, {
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layout, {
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, {}),
    }),
  });
//#endregion
export { SplitComponent as component };
