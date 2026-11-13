import { i as __toESM } from "../_runtime.mjs";
import {
  a as require_jsx_runtime,
  o as require_react,
} from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/preferences-BVbsg6VO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Formatting + date helpers shared across pages. All dates are `YYYY-MM-DD`. */
var MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
/** Local (not UTC) day string, so "today" matches what the user sees. */
function toDay(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}
/**
 * Pure timezone-safe date-string arithmetic on `YYYY-MM-DD`.
 * Avoids any ISO/UTC string conversion or midnight timezone shifts.
 */
function shiftDateString(dayStr, offsetDays) {
  const parts = dayStr.split("-").map(Number);
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];
  if (!year || !month || !day) return dayStr;
  const d = new Date(year, month - 1, day + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
var SUPPORTED_CURRENCIES = [
  {
    code: "INR",
    symbol: "₹",
    locale: "en-IN",
    label: "Indian Rupee",
  },
  {
    code: "USD",
    symbol: "$",
    locale: "en-US",
    label: "US Dollar",
  },
  {
    code: "EUR",
    symbol: "€",
    locale: "de-DE",
    label: "Euro",
  },
  {
    code: "GBP",
    symbol: "£",
    locale: "en-GB",
    label: "British Pound",
  },
  {
    code: "AED",
    symbol: "AED ",
    locale: "en-AE",
    label: "UAE Dirham",
  },
  {
    code: "SGD",
    symbol: "S$",
    locale: "en-SG",
    label: "Singapore Dollar",
  },
  {
    code: "AUD",
    symbol: "A$",
    locale: "en-AU",
    label: "Australian Dollar",
  },
  {
    code: "CAD",
    symbol: "C$",
    locale: "en-CA",
    label: "Canadian Dollar",
  },
];
var displayCurrency = SUPPORTED_CURRENCIES[0];
/**
 * Set the currency every amount on screen is rendered in.
 * Called once the signed-in user's saved settings are known.
 */
function setDisplayCurrency(code) {
  displayCurrency =
    SUPPORTED_CURRENCIES.find((c) => c.code === (code ?? "").toUpperCase()) ??
    SUPPORTED_CURRENCIES[0];
}
/** ₹1,240.00 — grouped for the active currency's locale. */
function formatAmount(amount) {
  return `${displayCurrency.symbol}${new Intl.NumberFormat(displayCurrency.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0)}`;
}
/** "15 Mar 2025" */
function formatDate(day) {
  const [y, m, d] = day.split("-").map(Number);
  if (!y || !m || !d) return day;
  return `${String(d).padStart(2, "0")} ${MONTHS_SHORT[m - 1]} ${y}`;
}
/** Human name derived from an email address, e.g. rajesh@x.com -> "Rajesh". */
function displayName(email) {
  if (!email) return "there";
  const cleaned = (email.split("@")[0] ?? "").replace(/[._-]+/g, " ").trim();
  if (!cleaned) return "there";
  return cleaned
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
function initials(email) {
  return displayName(email)
    .split(" ")
    .map((p) => p.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
/**
 * Appearance + locale preferences that must apply instantly across the whole
 * app (theme, reduced motion, currency, timezone).
 *
 * The database is the source of truth; localStorage is only a cache so the
 * correct theme is painted before the authenticated snapshot arrives.
 */
var STORAGE_KEY = "billbuddy.preferences";
var LEGACY_STORAGE_KEY = "pocketpilot.preferences";
var DEFAULT_PREFERENCES = {
  theme: "system",
  reducedMotion: false,
  currency: "INR",
  timezone: "Asia/Kolkata",
};
var PreferencesContext = (0, import_react.createContext)(null);
function readCache() {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    return {
      ...DEFAULT_PREFERENCES,
      ...JSON.parse(raw),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}
function PreferencesProvider({ children }) {
  const [prefs, setPrefs] = (0, import_react.useState)(DEFAULT_PREFERENCES);
  const [systemDark, setSystemDark] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => setPrefs(readCache()), []);
  (0, import_react.useEffect)(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(query.matches);
    const onChange = (e) => setSystemDark(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  const resolvedTheme = prefs.theme === "system" ? (systemDark ? "dark" : "light") : prefs.theme;
  (0, import_react.useEffect)(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", resolvedTheme === "dark");
    root.classList.toggle("reduce-motion", prefs.reducedMotion);
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme, prefs.reducedMotion]);
  (0, import_react.useEffect)(() => {
    setDisplayCurrency(prefs.currency);
  }, [prefs.currency]);
  const apply = (0, import_react.useCallback)((patch) => {
    setPrefs((current) => {
      const next = {
        ...current,
        ...patch,
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        if (patch.theme) window.localStorage.setItem("billbuddy.theme", patch.theme);
      } catch {}
      setDisplayCurrency(next.currency);
      return next;
    });
  }, []);
  const value = (0, import_react.useMemo)(
    () => ({
      ...prefs,
      apply,
      resolvedTheme,
    }),
    [prefs, apply, resolvedTheme],
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreferencesContext.Provider, {
    value,
    children,
  });
}
function usePreferences() {
  const context = (0, import_react.useContext)(PreferencesContext);
  if (!context) throw new Error("usePreferences must be used inside PreferencesProvider");
  return context;
}
//#endregion
export {
  initials as a,
  usePreferences as c,
  formatDate as i,
  addDays as n,
  shiftDateString as o,
  formatAmount as r,
  toDay as s,
  PreferencesProvider as t,
};
