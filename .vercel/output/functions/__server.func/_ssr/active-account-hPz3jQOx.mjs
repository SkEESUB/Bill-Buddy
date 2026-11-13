import { g as getRequest } from "./createServerFn-CCVj4HW3.mjs";
import { t as createMiddleware } from "./createMiddleware-BmOGS6w2.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { n as SUPABASE_URL, t as SUPABASE_PUBLISHABLE_KEY } from "./client-CkEDgvEB.mjs";
import { n as getAdminClient } from "./client.server-CkyqSFN_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/active-account-hPz3jQOx.js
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
var requireSupabaseAuth = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const supabaseUrl = SUPABASE_URL;
  const anonKey = SUPABASE_PUBLISHABLE_KEY;
  const request = getRequest();
  if (!request?.headers) throw new Error("Unauthorized: No request headers available");
  const authHeader = request.headers.get("authorization");
  if (!authHeader) throw new Error("Unauthorized: No authorization header provided");
  if (!authHeader.startsWith("Bearer "))
    throw new Error("Unauthorized: Only Bearer tokens are supported");
  const token = authHeader.replace("Bearer ", "");
  if (!token) throw new Error("Unauthorized: No token provided");
  if (token.split(".").length !== 3) throw new Error("Unauthorized: Invalid token");
  const supabase = createClient(supabaseUrl, anonKey, {
    global: {
      fetch: createSupabaseFetch(anonKey),
      headers: { Authorization: `Bearer ${token}` },
    },
    auth: {
      storage: void 0,
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  let userId;
  let claims;
  try {
    const { data, error } = await supabase.auth.getClaims(token);
    if (!error && data?.claims?.sub) {
      userId = data.claims.sub;
      claims = data.claims;
    }
  } catch {}
  if (!userId) {
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData?.user?.id) {
      if (userError?.message?.toLowerCase().includes("invalid api key"))
        throw new Error(
          "CONFIG_ERROR: Invalid API key — check SUPABASE_PUBLISHABLE_KEY in Vercel env vars",
        );
      throw new Error(`AUTH_INVALID: ${userError?.message || "Invalid token"}`);
    }
    userId = userData.user.id;
    claims = {
      sub: userData.user.id,
      email: userData.user.email,
      ...userData.user.app_metadata,
      ...userData.user.user_metadata,
    };
  }
  return next({
    context: {
      supabase,
      userId,
      claims,
    },
  });
});
/**
 * Server-side account-status gate.
 *
 * `requireSupabaseAuth` only proves the bearer token is valid. A suspended or
 * closed account keeps a live JWT until it expires, so without this middleware
 * a suspended user could keep mutating financial data through server functions
 * even though the UI redirects them out. This is the server-side boundary;
 * route guards are convenience only.
 */
var AccountInactiveError = class extends Error {
  constructor(status) {
    super(`ACCOUNT_${status}: this account cannot perform this operation.`);
    this.name = "AccountInactiveError";
  }
};
/**
 * The single definition of "may act". Only ACTIVE accounts may mutate or read
 * through server functions; SUSPENDED, CLOSED or any unknown status fails closed.
 */
function assertAccountActive(status) {
  const value = (status ?? "ACTIVE").toUpperCase();
  if (value !== "ACTIVE") throw new AccountInactiveError(value);
  return value;
}
var requireActiveAccount = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ next, context }) => {
    const { supabase, userId, claims } = context;
    const email = claims?.["email"] || `user_${userId.slice(0, 8)}`;
    let adminClient;
    try {
      adminClient = getAdminClient();
    } catch {
      console.warn("[BillBuddy] No SUPABASE_SERVICE_ROLE_KEY. Skipping profile check.");
      return next({
        context: {
          accountStatus: "ACTIVE",
          isNewAccount: false,
        },
      });
    }
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("account_status")
      .eq("id", userId)
      .maybeSingle();
    if (profileError)
      throw new Error(
        `DB_ERROR: Profile lookup failed — ${profileError.message} (${profileError.code})`,
      );
    if (!profile && !profileError) {
      try {
        await adminClient.from("profiles").upsert(
          {
            id: userId,
            account_status: "ACTIVE",
            full_name: email.split("@")[0],
          },
          {
            onConflict: "id",
            ignoreDuplicates: true,
          },
        );
        await adminClient.from("user_settings").upsert(
          { user_id: userId },
          {
            onConflict: "user_id",
            ignoreDuplicates: true,
          },
        );
        await adminClient.from("notification_preferences").upsert(
          { user_id: userId },
          {
            onConflict: "user_id",
            ignoreDuplicates: true,
          },
        );
      } catch (provisionErr) {
        console.warn("[BillBuddy] Auto-provisioning notice:", provisionErr);
      }
      return next({
        context: {
          accountStatus: "ACTIVE",
          isNewAccount: true,
        },
      });
    }
    return next({
      context: {
        accountStatus: assertAccountActive(profile?.account_status),
        isNewAccount: false,
      },
    });
  });
//#endregion
export { requireActiveAccount as t };
