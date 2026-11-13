import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-CkEDgvEB.js
(typeof process !== "undefined" &&
  (process.env["SUPABASE_PROJECT_ID"] || process.env["VITE_SUPABASE_PROJECT_ID"])) ||
  (typeof import.meta !== "undefined" &&
    {
      BASE_URL: "/",
      DEV: false,
      MODE: "production",
      PROD: true,
      SSR: true,
      TSS_DEV_SERVER: "false",
      TSS_DEV_SSR_STYLES_BASEPATH: "/",
      TSS_DEV_SSR_STYLES_ENABLED: "true",
      TSS_DISABLE_CSRF_MIDDLEWARE_WARNING: "false",
      TSS_INLINE_CSS_ENABLED: "false",
      TSS_ROUTER_BASEPATH: "",
      TSS_SERVER_FN_BASE: "/_serverFn/",
      VITE_SUPABASE_PROJECT_ID: "xsytaixmyeypoiscfbim",
      VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_UIFyTcBEjaY-CjmupJEnNg__5rTgjKm",
      VITE_SUPABASE_URL: "https://xsytaixmyeypoiscfbim.supabase.co",
    }["VITE_SUPABASE_PROJECT_ID"]);
var SUPABASE_URL =
  (typeof process !== "undefined" &&
    (process.env["SUPABASE_URL"] || process.env["VITE_SUPABASE_URL"])) ||
  (typeof import.meta !== "undefined" &&
    {
      BASE_URL: "/",
      DEV: false,
      MODE: "production",
      PROD: true,
      SSR: true,
      TSS_DEV_SERVER: "false",
      TSS_DEV_SSR_STYLES_BASEPATH: "/",
      TSS_DEV_SSR_STYLES_ENABLED: "true",
      TSS_DISABLE_CSRF_MIDDLEWARE_WARNING: "false",
      TSS_INLINE_CSS_ENABLED: "false",
      TSS_ROUTER_BASEPATH: "",
      TSS_SERVER_FN_BASE: "/_serverFn/",
      VITE_SUPABASE_PROJECT_ID: "xsytaixmyeypoiscfbim",
      VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_UIFyTcBEjaY-CjmupJEnNg__5rTgjKm",
      VITE_SUPABASE_URL: "https://xsytaixmyeypoiscfbim.supabase.co",
    }["VITE_SUPABASE_URL"]) ||
  "https://xsytaixmyeypoiscfbim.supabase.co";
var SUPABASE_PUBLISHABLE_KEY =
  (typeof process !== "undefined" &&
    (process.env["SUPABASE_PUBLISHABLE_KEY"] || process.env["VITE_SUPABASE_PUBLISHABLE_KEY"])) ||
  (typeof import.meta !== "undefined" &&
    {
      BASE_URL: "/",
      DEV: false,
      MODE: "production",
      PROD: true,
      SSR: true,
      TSS_DEV_SERVER: "false",
      TSS_DEV_SSR_STYLES_BASEPATH: "/",
      TSS_DEV_SSR_STYLES_ENABLED: "true",
      TSS_DISABLE_CSRF_MIDDLEWARE_WARNING: "false",
      TSS_INLINE_CSS_ENABLED: "false",
      TSS_ROUTER_BASEPATH: "",
      TSS_SERVER_FN_BASE: "/_serverFn/",
      VITE_SUPABASE_PROJECT_ID: "xsytaixmyeypoiscfbim",
      VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_UIFyTcBEjaY-CjmupJEnNg__5rTgjKm",
      VITE_SUPABASE_URL: "https://xsytaixmyeypoiscfbim.supabase.co",
    }["VITE_SUPABASE_PUBLISHABLE_KEY"]) ||
  "sb_publishable_UIFyTcBEjaY-CjmupJEnNg__5rTgjKm";
function isNewSupabaseApiKey(value) {
  return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function createSupabaseFetch(supabaseKey) {
  return (input, init) => {
    const headers = new Headers(
      typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0,
    );
    if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    if (
      isNewSupabaseApiKey(supabaseKey) &&
      headers.get("Authorization") === `Bearer ${supabaseKey}`
    )
      headers.delete("Authorization");
    headers.set("apikey", supabaseKey);
    return fetch(input, {
      ...init,
      headers,
    });
  };
}
function createSupabaseClient() {
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    global: { fetch: createSupabaseFetch(SUPABASE_PUBLISHABLE_KEY) },
    auth: {
      storage: typeof window !== "undefined" ? window.localStorage : void 0,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: "billbuddy.auth.token",
    },
  });
}
var _supabase;
var supabase = new Proxy(
  {},
  {
    get(_, prop, receiver) {
      if (!_supabase) _supabase = createSupabaseClient();
      return Reflect.get(_supabase, prop, receiver);
    },
  },
);
//#endregion
export { SUPABASE_URL as n, supabase as r, SUPABASE_PUBLISHABLE_KEY as t };
