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
//#region node_modules/.nitro/vite/services/ssr/assets/account.functions-CIE2-k1w.js
/**
 * Account layer: profile identity, notification preferences, security activity,
 * support tickets, full data export and permanent account deletion.
 *
 * Every function is authenticated and scoped to the calling user.
 */
var getAccountOverview_createServerFn_handler = createServerRpc(
  {
    id: "98b6a2c352b047ea0e32c9d91808b20c7ec05b0cdf1cfccc10203b580049fcd9",
    name: "getAccountOverview",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => getAccountOverview.__executeServer(opts),
);
var getAccountOverview = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(getAccountOverview_createServerFn_handler, async ({ context }) => {
    const { supabase, userId } = context;
    const [profile, settings, prefs, user, activity, counts] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
      supabase.from("user_settings").select("*").eq("user_id", userId).maybeSingle(),
      supabase.from("notification_preferences").select("*").eq("user_id", userId).maybeSingle(),
      supabase.auth.getUser(),
      supabase
        .from("audit_logs")
        .select("id, action, entity_type, created_at, metadata")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(25),
      Promise.all([
        supabase
          .from("bills")
          .select("id", {
            count: "exact",
            head: true,
          })
          .eq("user_id", userId),
        supabase
          .from("transactions")
          .select("id", {
            count: "exact",
            head: true,
          })
          .eq("user_id", userId),
        supabase
          .from("budgets")
          .select("id", {
            count: "exact",
            head: true,
          })
          .eq("user_id", userId),
        supabase
          .from("attachments")
          .select("id", {
            count: "exact",
            head: true,
          })
          .eq("user_id", userId),
      ]),
    ]);
    const firstError = profile.error ?? settings.error ?? prefs.error ?? activity.error;
    if (firstError) throw new Error(firstError.message);
    const authUser = user.data.user;
    return {
      profile: profile.data ?? null,
      settings: settings.data ?? null,
      notificationPreferences: prefs.data ?? null,
      activity: activity.data ?? [],
      identity: {
        email: authUser?.email ?? null,
        emailConfirmed: Boolean(authUser?.email_confirmed_at),
        phone: authUser?.phone ?? null,
        createdAt: authUser?.created_at ?? null,
        lastSignInAt: authUser?.last_sign_in_at ?? null,
        providers: authUser?.app_metadata?.["providers"] ?? [],
      },
      counts: {
        bills: counts[0].count ?? 0,
        transactions: counts[1].count ?? 0,
        budgets: counts[2].count ?? 0,
        attachments: counts[3].count ?? 0,
      },
    };
  });
var notificationPrefsInput = objectType({
  bill_reminders: booleanType().optional(),
  overdue_alerts: booleanType().optional(),
  payment_confirmations: booleanType().optional(),
  budget_alerts: booleanType().optional(),
  weekly_summary: booleanType().optional(),
  security_alerts: booleanType().optional(),
});
var saveNotificationPreferences_createServerFn_handler = createServerRpc(
  {
    id: "c59ebc5b78a845b27637861c54782f8d8314247e95f44026f04f18e26e6c0609",
    name: "saveNotificationPreferences",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => saveNotificationPreferences.__executeServer(opts),
);
var saveNotificationPreferences = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => notificationPrefsInput.parse(data))
  .handler(saveNotificationPreferences_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: row, error } = await supabase
      .from("notification_preferences")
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
var AVATAR_MIME = ["image/png", "image/jpeg", "image/webp"];
var MAX_AVATAR_BYTES = 2 * 1024 * 1024;
/** One-time signed upload URL under the caller's own avatar folder. */
var createAvatarUpload_createServerFn_handler = createServerRpc(
  {
    id: "5cc4438d0b797807ab3245a584fc94e4444e9ade7078dc1d8e4eb181f8f15d9b",
    name: "createAvatarUpload",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => createAvatarUpload.__executeServer(opts),
);
var createAvatarUpload = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      mime_type: enumType(AVATAR_MIME),
      file_size: numberType().int().positive().max(MAX_AVATAR_BYTES),
    }).parse(data),
  )
  .handler(createAvatarUpload_createServerFn_handler, async ({ data, context }) => {
    const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
      .then((n) => n.t)
      .then((n) => n.t);
    const ext =
      data.mime_type === "image/png" ? "png" : data.mime_type === "image/webp" ? "webp" : "jpg";
    const path = `${context.userId}/${crypto.randomUUID()}.${ext}`;
    const { data: signed, error } = await supabaseAdmin.storage
      .from("avatars")
      .createSignedUploadUrl(path);
    if (error) throw new Error(error.message);
    return {
      path,
      token: signed.token,
    };
  });
var setAvatar_createServerFn_handler = createServerRpc(
  {
    id: "91b392a388b80ef516475c9a2e28e1290534a83094c03efb583d4e93dbfa93ce",
    name: "setAvatar",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => setAvatar.__executeServer(opts),
);
var setAvatar = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({ storage_path: stringType().min(3).max(400).nullable() }).parse(data),
  )
  .handler(setAvatar_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    if (data.storage_path && !data.storage_path.startsWith(`${userId}/`))
      throw new Error("That file does not belong to your account.");
    const { data: existing } = await supabase
      .from("profiles")
      .select("avatar_url")
      .eq("id", userId)
      .maybeSingle();
    const previous = existing?.avatar_url ?? null;
    const { data: row, error } = await supabase
      .from("profiles")
      .upsert(
        {
          id: userId,
          avatar_url: data.storage_path,
        },
        { onConflict: "id" },
      )
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    if (previous && previous !== data.storage_path && previous.startsWith(`${userId}/`)) {
      const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
        .then((n) => n.t)
        .then((n) => n.t);
      await supabaseAdmin.storage.from("avatars").remove([previous]);
    }
    return row;
  });
var getAvatarUrl_createServerFn_handler = createServerRpc(
  {
    id: "db03d6175f4390703935b97588bf4b9e66843bab02acea77cf3fab0408c1ca97",
    name: "getAvatarUrl",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => getAvatarUrl.__executeServer(opts),
);
var getAvatarUrl = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(getAvatarUrl_createServerFn_handler, async ({ context }) => {
    const { supabase, userId } = context;
    const { data } = await supabase
      .from("profiles")
      .select("avatar_url")
      .eq("id", userId)
      .maybeSingle();
    const path = data?.avatar_url ?? null;
    if (!path) return { url: null };
    if (path.startsWith("avatar:")) return { url: path };
    const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
      .then((n) => n.t)
      .then((n) => n.t);
    const { data: signed, error } = await supabaseAdmin.storage
      .from("avatars")
      .createSignedUrl(path, 3600);
    if (error) return { url: null };
    return { url: signed.signedUrl };
  });
var listSupportTickets_createServerFn_handler = createServerRpc(
  {
    id: "41224702fb811cff62da5d48d41e1c48d6c1fdb677d86e93a0dc757901d3a140",
    name: "listSupportTickets",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => listSupportTickets.__executeServer(opts),
);
var listSupportTickets = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(listSupportTickets_createServerFn_handler, async ({ context }) => {
    const { data, error } = await context.supabase
      .from("support_tickets")
      .select("*")
      .eq("user_id", context.userId)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw new Error(error.message);
    return data ?? [];
  });
var createSupportTicket_createServerFn_handler = createServerRpc(
  {
    id: "88d3d2a6a592da688b49702be90e7f280b204a6fcccf83ca51db40b6f8347882",
    name: "createSupportTicket",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => createSupportTicket.__executeServer(opts),
);
var createSupportTicket = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      subject: stringType().trim().min(4).max(140),
      description: stringType().trim().min(10).max(4e3),
      priority: enumType(["low", "normal", "high"]).default("normal"),
    }).parse(data),
  )
  .handler(createSupportTicket_createServerFn_handler, async ({ data, context }) => {
    const { data: row, error } = await context.supabase
      .from("support_tickets")
      .insert({
        ...data,
        user_id: context.userId,
      })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return row;
  });
var EXPORT_TABLES = [
  "profiles",
  "user_settings",
  "notification_preferences",
  "bills",
  "bill_occurrences",
  "transactions",
  "budgets",
  "categories",
  "payments",
  "notifications",
  "attachments",
  "audit_logs",
];
/** Every row the caller owns, as a single JSON archive built from the database. */
var exportAccountData_createServerFn_handler = createServerRpc(
  {
    id: "8e859feb03e76671a8dde78683f35f248fc115e8fcfe0dd0ef6d9d70e808448e",
    name: "exportAccountData",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => exportAccountData.__executeServer(opts),
);
var exportAccountData = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .handler(exportAccountData_createServerFn_handler, async ({ context }) => {
    const { supabase, userId } = context;
    const archive = {
      exported_at: /* @__PURE__ */ new Date().toISOString(),
      user_id: userId,
    };
    const db = supabase;
    for (const table of EXPORT_TABLES) {
      const column = table === "profiles" ? "id" : "user_id";
      const { data, error } = await db.from(table).select("*").eq(column, userId).limit(2e4);
      if (error) throw new Error(`${table}: ${error.message}`);
      archive[table] = data ?? [];
    }
    return {
      filename: `billbuddy-account-${/* @__PURE__ */ new Date().toISOString().slice(0, 10)}.json`,
      mime: "application/json;charset=utf-8",
      content: JSON.stringify(archive, null, 2),
    };
  });
var deleteAccount_createServerFn_handler = createServerRpc(
  {
    id: "605045233debcf4fbca7c93f06a21eab51d31e90e5fab3208ca6233b08e8f1d1",
    name: "deleteAccount",
    filename: "src/lib/account.functions.ts",
  },
  (opts) => deleteAccount.__executeServer(opts),
);
var deleteAccount = createServerFn({ method: "POST" })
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
  .handler(deleteAccount_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const [bills, transactions] = await Promise.all([
      supabase
        .from("bills")
        .select("id", {
          count: "exact",
          head: true,
        })
        .eq("user_id", userId),
      supabase
        .from("transactions")
        .select("id", {
          count: "exact",
          head: true,
        })
        .eq("user_id", userId),
    ]);
    const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
      .then((n) => n.t)
      .then((n) => n.t);
    await supabaseAdmin.from("closed_accounts").insert({
      reason: data.reason ?? null,
      retained_summary: {
        bills: bills.count ?? 0,
        transactions: transactions.count ?? 0,
      },
    });
    for (const bucket of ["receipts", "avatars"]) {
      const { data: files } = await supabaseAdmin.storage.from(bucket).list(userId, { limit: 1e3 });
      const paths = (files ?? []).map((f) => `${userId}/${f.name}`);
      if (paths.length > 0) await supabaseAdmin.storage.from(bucket).remove(paths);
    }
    const { error } = await supabaseAdmin.auth.admin.deleteUser(userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
//#endregion
export {
  createAvatarUpload_createServerFn_handler,
  createSupportTicket_createServerFn_handler,
  deleteAccount_createServerFn_handler,
  exportAccountData_createServerFn_handler,
  getAccountOverview_createServerFn_handler,
  getAvatarUrl_createServerFn_handler,
  listSupportTickets_createServerFn_handler,
  saveNotificationPreferences_createServerFn_handler,
  setAvatar_createServerFn_handler,
};
