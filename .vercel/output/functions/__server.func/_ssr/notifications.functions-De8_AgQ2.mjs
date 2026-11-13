import { d as createServerFn } from "./createServerFn-CCVj4HW3.mjs";
import { t as createServerRpc } from "./createServerRpc-NM0Q_IN9.mjs";
import { t as requireActiveAccount } from "./active-account-hPz3jQOx.mjs";
import {
  a as objectType,
  n as booleanType,
  o as stringType,
  r as enumType,
} from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications.functions-De8_AgQ2.js
/**
 * Server functions for In-App Notifications and Automatic Spend Tracking device management.
 *
 * All operations require an authenticated, active user session.
 */
var listNotifications_createServerFn_handler = createServerRpc(
  {
    id: "c017b24a4940a916334ff23b3f3461893d7b3f151e06bac76f968dd27c3f187b",
    name: "listNotifications",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => listNotifications.__executeServer(opts),
);
var listNotifications = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(listNotifications_createServerFn_handler, async ({ context }) => {
    const { data, error } = await context.supabase
      .from("notifications")
      .select(
        "id, type, title, body, related_bill_id, related_transaction_id, related_budget_id, read_at, created_at",
      )
      .eq("user_id", context.userId)
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    const rows = data ?? [];
    return {
      rows,
      unread: rows.filter((r) => !r.read_at).length,
    };
  });
var setNotificationRead_createServerFn_handler = createServerRpc(
  {
    id: "9bf2bf72fdc24908a9d1452dc071c9cfb062d7350cbf20429dc6f5d739f9772c",
    name: "setNotificationRead",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => setNotificationRead.__executeServer(opts),
);
var setNotificationRead = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      id: stringType().uuid(),
      read: booleanType().default(true),
    }).parse(data),
  )
  .handler(setNotificationRead_createServerFn_handler, async ({ data, context }) => {
    const { error } = await context.supabase
      .from("notifications")
      .update({ read_at: data.read ? /* @__PURE__ */ new Date().toISOString() : null })
      .eq("id", data.id)
      .eq("user_id", context.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
var markAllNotificationsRead_createServerFn_handler = createServerRpc(
  {
    id: "9450c15293c0a6ae5fe14448bd9f3e0ad58f596f22af371b91f88b98002e414b",
    name: "markAllNotificationsRead",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => markAllNotificationsRead.__executeServer(opts),
);
var markAllNotificationsRead = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .handler(markAllNotificationsRead_createServerFn_handler, async ({ context }) => {
    const { error } = await context.supabase
      .from("notifications")
      .update({ read_at: /* @__PURE__ */ new Date().toISOString() })
      .eq("user_id", context.userId)
      .is("read_at", null);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
var deleteNotification_createServerFn_handler = createServerRpc(
  {
    id: "f06422965368cb200c820397c3202e17a495c2d964e585a6d01ab01406020d27",
    name: "deleteNotification",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => deleteNotification.__executeServer(opts),
);
var deleteNotification = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(deleteNotification_createServerFn_handler, async ({ data, context }) => {
    const { error } = await context.supabase
      .from("notifications")
      .delete()
      .eq("id", data.id)
      .eq("user_id", context.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
var clearNotifications_createServerFn_handler = createServerRpc(
  {
    id: "c84c223180fb2eafd850ec15bb0bb0a2f1fcc99cbfef3b1bd46bf901b3a62428",
    name: "clearNotifications",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => clearNotifications.__executeServer(opts),
);
var clearNotifications = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .handler(clearNotifications_createServerFn_handler, async ({ context }) => {
    const { error } = await context.supabase
      .from("notifications")
      .delete()
      .eq("user_id", context.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
var createPairingTokenSchema = objectType({ baseUrl: stringType().url().optional() });
function validatePairingBaseUrl(rawUrl) {
  if (!rawUrl)
    return typeof process !== "undefined" && process.env["VERCEL_URL"]
      ? `https://${process.env["VERCEL_URL"]}`
      : "https://billbuddy.app";
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("INVALID_URL: The provided pairing host URL is invalid.");
  }
  if (parsed.username || parsed.password)
    throw new Error("SECURITY_ERROR: URL credentials are not allowed.");
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:")
    throw new Error("SECURITY_ERROR: Only http and https protocols are supported.");
  if (typeof process !== "undefined" && parsed.protocol !== "https:")
    throw new Error(
      "SECURITY_ERROR: In production, HTTPS is strictly required for device pairing.",
    );
  const hostname = parsed.hostname.toLowerCase();
  if (hostname === "localhost" || hostname === "127.0.0.1")
    return `${parsed.protocol}//${parsed.host}`;
  if (
    /^192\.168\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
    /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(hostname)
  )
    return `${parsed.protocol}//${parsed.host}`;
  if (/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(hostname))
    return `${parsed.protocol}//${parsed.host}`;
  throw new Error("SECURITY_ERROR: Invalid or untrusted host for device pairing.");
}
var revokeDeviceSchema = objectType({ deviceId: stringType().uuid("Invalid device ID") });
var toggleDeviceStatusSchema = objectType({
  deviceId: stringType().uuid("Invalid device ID"),
  status: enumType(["active", "paused"]),
});
var createDevicePairingTokenFn_createServerFn_handler = createServerRpc(
  {
    id: "36ef658e066083fb6a3e500532f934cf58610c245cccd828d0078a067af2ae68",
    name: "createDevicePairingTokenFn",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => createDevicePairingTokenFn.__executeServer(opts),
);
var createDevicePairingTokenFn = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((d) => createPairingTokenSchema.parse(d ?? {}))
  .handler(createDevicePairingTokenFn_createServerFn_handler, async ({ context, data }) => {
    const { userId } = context;
    const { createDevicePairingToken } = await import("./devices.server-Dd3w5O8G.mjs");
    return await createDevicePairingToken(userId, validatePairingBaseUrl(data.baseUrl));
  });
var listUserDevicesFn_createServerFn_handler = createServerRpc(
  {
    id: "6fef04859ce72ee14cc038604896c7e783cf79c56140d1b1c869787aa323c849",
    name: "listUserDevicesFn",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => listUserDevicesFn.__executeServer(opts),
);
var listUserDevicesFn = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(listUserDevicesFn_createServerFn_handler, async ({ context }) => {
    const { userId } = context;
    const { listUserDevices } = await import("./devices.server-Dd3w5O8G.mjs");
    return await listUserDevices(userId);
  });
var revokeDeviceFn_createServerFn_handler = createServerRpc(
  {
    id: "e087f9ee71f23bf39bc0fb779019337b9e24646fd28b76c0aaee803d6c1a3e14",
    name: "revokeDeviceFn",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => revokeDeviceFn.__executeServer(opts),
);
var revokeDeviceFn = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((d) => revokeDeviceSchema.parse(d))
  .handler(revokeDeviceFn_createServerFn_handler, async ({ context, data }) => {
    const { userId } = context;
    const { revokeDevice } = await import("./devices.server-Dd3w5O8G.mjs");
    return await revokeDevice(userId, data.deviceId);
  });
var toggleDeviceStatusFn_createServerFn_handler = createServerRpc(
  {
    id: "ef33137014c4abb8c72f5d3cc83797d1d6f34033df148421574040bd3c6dbe24",
    name: "toggleDeviceStatusFn",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => toggleDeviceStatusFn.__executeServer(opts),
);
var toggleDeviceStatusFn = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((d) => toggleDeviceStatusSchema.parse(d))
  .handler(toggleDeviceStatusFn_createServerFn_handler, async ({ context, data }) => {
    const { userId } = context;
    const { setDeviceStatus } = await import("./devices.server-Dd3w5O8G.mjs");
    return await setDeviceStatus(userId, data.deviceId, data.status);
  });
var getNotificationAuditLogsFn_createServerFn_handler = createServerRpc(
  {
    id: "0ea22643a946c3563404cc3e647fbf5c8654c96af072f0eccf897c90ba877f28",
    name: "getNotificationAuditLogsFn",
    filename: "src/lib/notifications.functions.ts",
  },
  (opts) => getNotificationAuditLogsFn.__executeServer(opts),
);
var getNotificationAuditLogsFn = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(getNotificationAuditLogsFn_createServerFn_handler, async ({ context }) => {
    const { userId } = context;
    const { getAdminClient } = await import("./client.server-CkyqSFN_.mjs")
      .then((n) => n.t)
      .then((n) => n.t);
    let admin;
    try {
      admin = getAdminClient();
    } catch {
      return [];
    }
    const { data, error } = await admin
      .from("notification_ingest_logs")
      .select(
        "id, user_id, device_id, nonce, request_timestamp, package_name, status, spend_id, error_reason, created_at",
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(30);
    if (error) {
      console.error("[audit_logs] Failed to load notification audit logs:", error);
      return [];
    }
    return data ?? [];
  });
//#endregion
export {
  clearNotifications_createServerFn_handler,
  createDevicePairingTokenFn_createServerFn_handler,
  deleteNotification_createServerFn_handler,
  getNotificationAuditLogsFn_createServerFn_handler,
  listNotifications_createServerFn_handler,
  listUserDevicesFn_createServerFn_handler,
  markAllNotificationsRead_createServerFn_handler,
  revokeDeviceFn_createServerFn_handler,
  setNotificationRead_createServerFn_handler,
  toggleDeviceStatusFn_createServerFn_handler,
};
