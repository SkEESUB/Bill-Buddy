import { n as getAdminClient } from "./client.server-CkyqSFN_.mjs";
import { n as encryptSecret } from "./crypto.server-B4ueGaX4.mjs";
import crypto from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/devices.server-Dd3w5O8G.js
/**
 * Server-side management of linked devices and cryptographic pairing.
 *
 * Implements ephemeral single-use pairing tokens and device secret provisioning.
 */
/**
 * Generate a short-lived (5-minute), single-use pairing token for the QR code handshake.
 */
async function createDevicePairingToken(userId, baseUrl) {
  const token = `pair_${crypto.randomBytes(24).toString("hex")}`;
  const expiresAt = new Date(Date.now() + 300 * 1e3).toISOString();
  let admin;
  try {
    admin = getAdminClient();
    const { error } = await admin.from("device_pairing_tokens").insert({
      token,
      user_id: userId,
      expires_at: expiresAt,
    });
    if (error) console.error("[devices:pair] Failed to persist pairing token:", error);
  } catch (err) {
    console.warn("[devices:pair] Admin client unavailable for token storage:", err);
  }
  const qrData = {
    v: 1,
    endpoint: `${baseUrl.replace(/\/+$/, "")}/api/public/devices/pair`,
    ingestEndpoint: `${baseUrl.replace(/\/+$/, "")}/api/public/notifications/ingest`,
    token,
    expiresAt,
  };
  return {
    token,
    expiresAt,
    qrPayload: JSON.stringify(qrData),
  };
}
/**
 * Complete device pairing: validate the token, issue a 256-bit HMAC secret,
 * and register the device record.
 */
async function completeDevicePairing(params) {
  const { pairingToken, deviceName, deviceFingerprint, clientIp } = params;
  if (!pairingToken || !deviceFingerprint)
    throw new Error("INVALID_INPUT: pairingToken and deviceFingerprint are required.");
  const admin = getAdminClient();
  let userId = null;
  const nowIso = /* @__PURE__ */ new Date().toISOString();
  try {
    const { data: rpcUserId, error: rpcError } = await admin.rpc("consume_pairing_token", {
      p_token: pairingToken,
    });
    if (!rpcError && rpcUserId) userId = String(rpcUserId);
  } catch {}
  if (!userId) {
    const { data: updatedToken, error: tokenError } = await admin
      .from("device_pairing_tokens")
      .update({ used_at: nowIso })
      .eq("token", pairingToken)
      .is("used_at", null)
      .gt("expires_at", nowIso)
      .select("user_id")
      .maybeSingle();
    if (tokenError || !updatedToken || !updatedToken.user_id)
      throw new Error(
        "INVALID_OR_EXPIRED_TOKEN: The pairing token is invalid, expired, or has already been used.",
      );
    userId = String(updatedToken.user_id);
  }
  if (!userId)
    throw new Error(
      "INVALID_OR_EXPIRED_TOKEN: The pairing token is invalid, expired, or has already been used.",
    );
  const rawHmacKey = crypto.randomBytes(32).toString("hex");
  const encryptedHmacKey = encryptSecret(rawHmacKey);
  const sanitizedDeviceName = (deviceName || "Android Device").trim().slice(0, 100);
  const { data: device, error: deviceError } = await admin
    .from("linked_devices")
    .upsert(
      {
        user_id: userId,
        device_name: sanitizedDeviceName,
        device_fingerprint: deviceFingerprint.trim(),
        hmac_key: encryptedHmacKey,
        status: "active",
        last_sync_at: nowIso,
        last_ip: clientIp ?? null,
        revoked_at: null,
      },
      { onConflict: "user_id,device_fingerprint" },
    )
    .select("id, user_id, device_name")
    .single();
  if (deviceError || !device)
    throw new Error(
      `DEVICE_REGISTRATION_FAILED: ${deviceError?.message ?? "Unknown database error"}`,
    );
  return {
    deviceId: device.id,
    hmacKey: rawHmacKey,
    deviceName: device.device_name,
    userId: device.user_id,
  };
}
/**
 * List active & paused devices for a user. Never exposes hmac_key.
 */
async function listUserDevices(userId) {
  const { data, error } = await getAdminClient()
    .from("linked_devices")
    .select(
      "id, user_id, device_name, device_fingerprint, status, last_sync_at, last_ip, created_at, revoked_at",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[devices:list] Failed to fetch devices:", error);
    return [];
  }
  return data ?? [];
}
/**
 * Revoke device access immediately.
 */
async function revokeDevice(userId, deviceId) {
  const { error } = await getAdminClient()
    .from("linked_devices")
    .update({
      status: "revoked",
      revoked_at: /* @__PURE__ */ new Date().toISOString(),
    })
    .eq("id", deviceId)
    .eq("user_id", userId);
  if (error) throw new Error(`REVOKE_FAILED: ${error.message}`);
  return true;
}
/**
 * Toggle device status between active and paused.
 */
async function setDeviceStatus(userId, deviceId, status) {
  const { error } = await getAdminClient()
    .from("linked_devices")
    .update({ status })
    .eq("id", deviceId)
    .eq("user_id", userId)
    .neq("status", "revoked");
  if (error) throw new Error(`STATUS_UPDATE_FAILED: ${error.message}`);
  return true;
}
//#endregion
export {
  completeDevicePairing,
  createDevicePairingToken,
  listUserDevices,
  revokeDevice,
  setDeviceStatus,
};
