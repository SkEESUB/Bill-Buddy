import { n as getAdminClient } from "./client.server-CkyqSFN_.mjs";
import {
  n as encryptSecret,
  r as isSecretEncrypted,
  t as decryptSecret,
} from "./crypto.server-B4ueGaX4.mjs";
import { n as computeSpendDedupeHash } from "./spends.functions-BSBJGRcz.mjs";
import crypto from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/ingest.server-C6CgfS5d.js
/**
 * Notification Ingestion and Verification Pipeline.
 *
 * Implements HMAC-SHA256 signature verification, replay protection with safe retry recovery,
 * timestamp drift boundaries, spend deduplication, and minimal audit logging.
 */
var MAX_DRIFT_MS = 300 * 1e3;
/**
 * Verify HMAC-SHA256 signature and replay prevention.
 */
async function authenticateNotificationRequest(headers, rawBody) {
  const { deviceId, timestamp, nonce, signature } = headers;
  if (!deviceId || !timestamp || !nonce || !signature)
    throw new Error(
      "MISSING_AUTH_HEADERS: deviceId, timestamp, nonce, and signature are required.",
    );
  const tsNum = Number(timestamp);
  if (Number.isNaN(tsNum))
    throw new Error("INVALID_TIMESTAMP: Header x-timestamp must be an epoch millisecond integer.");
  const drift = Math.abs(Date.now() - tsNum);
  if (drift > MAX_DRIFT_MS)
    throw new Error(
      `TIMESTAMP_EXPIRED: Request timestamp drift of ${Math.round(drift / 1e3)}s exceeds 300s window.`,
    );
  const admin = getAdminClient();
  const { data: device, error: deviceError } = await admin
    .from("linked_devices")
    .select("*")
    .eq("id", deviceId)
    .maybeSingle();
  if (deviceError || !device)
    throw new Error("UNAUTHORIZED_DEVICE: The specified device was not found.");
  if (device.status === "revoked")
    throw new Error(
      "DEVICE_REVOKED: This device has been disconnected and its credentials revoked.",
    );
  if (device.status === "paused")
    throw new Error("DEVICE_PAUSED: Sync for this device is currently paused.");
  const rawHmacKey = decryptSecret(device.hmac_key);
  const expectedSig = crypto
    .createHmac("sha256", rawHmacKey)
    .update(`${timestamp}.${nonce}.${rawBody}`)
    .digest("hex");
  const sigBuf = Buffer.from(signature.toLowerCase(), "hex");
  const expBuf = Buffer.from(expectedSig.toLowerCase(), "hex");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf))
    throw new Error("INVALID_SIGNATURE: HMAC signature verification failed.");
  if (!isSecretEncrypted(device.hmac_key))
    try {
      const encryptedKey = encryptSecret(device.hmac_key);
      await admin.from("linked_devices").update({ hmac_key: encryptedKey }).eq("id", device.id);
    } catch (err) {
      console.warn("[ingest:lazy_reencrypt] Failed lazy re-encryption:", err);
    }
  const { data: existingNonce } = await admin
    .from("notification_ingest_logs")
    .select("id, status, spend_id, device_id")
    .eq("nonce", nonce)
    .maybeSingle();
  if (existingNonce) {
    if (existingNonce.device_id !== device.id)
      throw new Error("REPLAY_DETECTED: Nonce claimed by another device.");
  }
  return device;
}
/**
 * Ingest validated notification payload.
 */
async function processNotificationPayload(device, payload, headers) {
  const admin = getAdminClient();
  const { packageName, amount, direction, payee, timestamp, reference } = payload;
  const { nonce, timestamp: requestTimestamp, clientIp } = headers;
  const cleanPackage = (packageName || "unknown").trim().slice(0, 150);
  const cleanAmount = Number(amount);
  const cleanPayee = (payee || "Payment").trim().slice(0, 120);
  if (!cleanAmount || Number.isNaN(cleanAmount) || cleanAmount <= 0) {
    await logIngestEvent(admin, {
      userId: device.user_id,
      deviceId: device.id,
      nonce,
      requestTimestamp: Number(requestTimestamp),
      packageName: cleanPackage,
      status: "rejected",
      errorReason: "Invalid or non-positive amount",
    });
    return {
      status: "rejected",
      message: "Amount must be a positive number",
    };
  }
  let spendDate = /* @__PURE__ */ new Date().toISOString().slice(0, 10);
  if (timestamp) {
    const parsedDate = new Date(timestamp);
    if (!Number.isNaN(parsedDate.getTime())) spendDate = parsedDate.toISOString().slice(0, 10);
  }
  if (direction !== "DEBIT") {
    const status = direction === "CREDIT" ? "ignored_credit" : "needs_review";
    await logIngestEvent(admin, {
      userId: device.user_id,
      deviceId: device.id,
      nonce,
      requestTimestamp: Number(requestTimestamp),
      packageName: cleanPackage,
      status,
      errorReason:
        direction === "CREDIT" ? "Ignored incoming credit" : "Uncertain transaction direction",
    });
    return {
      status,
      message:
        direction === "CREDIT"
          ? "Incoming credit ignored for Spends"
          : "Transaction flagged for review",
    };
  }
  const dedupeHash = computeSpendDedupeHash(device.user_id, spendDate, cleanAmount, cleanPayee);
  const notes = reference ? `Ref: ${reference.slice(0, 100)}` : null;
  try {
    const { data: rpcResult, error: rpcError } = await admin.rpc("ingest_notification_spend", {
      p_user_id: device.user_id,
      p_device_id: device.id,
      p_nonce: nonce,
      p_request_timestamp: Number(requestTimestamp),
      p_package_name: cleanPackage,
      p_amount: cleanAmount,
      p_spend_date: spendDate,
      p_name: cleanPayee,
      p_dedupe_hash: dedupeHash,
      p_notes: notes,
      p_client_ip: clientIp ?? null,
    });
    if (!rpcError && rpcResult) {
      const res = rpcResult;
      if (res.status === "replay_detected")
        throw new Error(res.message || "REPLAY_DETECTED: Nonce has already been processed.");
      return {
        status: res.status,
        message: res.message,
        spendId: res.spend_id ?? null,
      };
    }
  } catch (rpcErr) {
    if (rpcErr instanceof Error && rpcErr.message.includes("REPLAY_DETECTED")) throw rpcErr;
  }
  const { data: existingLog } = await admin
    .from("notification_ingest_logs")
    .select("id, status, spend_id, user_id, device_id")
    .eq("nonce", nonce)
    .maybeSingle();
  if (existingLog) {
    if (existingLog.user_id !== device.user_id || existingLog.device_id !== device.id)
      throw new Error("REPLAY_DETECTED: Nonce claimed by another device or user.");
    if (existingLog.status === "imported" && existingLog.spend_id)
      return {
        status: "imported",
        message: "Expense already recorded (idempotent replay)",
        spendId: existingLog.spend_id,
      };
    if (existingLog.status === "duplicate")
      return {
        status: "duplicate",
        message: "Transaction already recorded as an expense",
        spendId: existingLog.spend_id ?? null,
      };
    if (existingLog.status === "ignored_credit")
      return {
        status: "ignored_credit",
        message: "Incoming credit ignored for Spends",
      };
    if (existingLog.status === "processing" || existingLog.status === "rejected")
      await admin
        .from("notification_ingest_logs")
        .update({
          status: "processing",
          error_reason: null,
          request_timestamp: Number(requestTimestamp),
        })
        .eq("id", existingLog.id);
    else throw new Error("REPLAY_DETECTED: Nonce has already been processed.");
  } else {
    const claimInsert = admin.from("notification_ingest_logs").insert({
      user_id: device.user_id,
      device_id: device.id,
      nonce,
      request_timestamp: Number(requestTimestamp),
      package_name: cleanPackage,
      status: "processing",
    });
    if (
      (typeof claimInsert?.select === "function"
        ? await claimInsert.select("id").maybeSingle()
        : await claimInsert
      )?.error
    )
      throw new Error("REPLAY_DETECTED: Nonce has already been processed.");
  }
  const { data: existingSpend } = await admin
    .from("spends")
    .select("id")
    .eq("user_id", device.user_id)
    .or(`dedupe_hash.eq.${dedupeHash},and(spend_date.eq.${spendDate},amount.eq.${cleanAmount})`)
    .limit(1)
    .maybeSingle();
  if (existingSpend) {
    await admin
      .from("notification_ingest_logs")
      .update({
        status: "duplicate",
        spend_id: existingSpend.id,
      })
      .eq("nonce", nonce);
    return {
      status: "duplicate",
      message: "Transaction already recorded as an expense",
      spendId: existingSpend.id,
    };
  }
  const { data: existingBillTxn } = await admin
    .from("transactions")
    .select("id")
    .eq("user_id", device.user_id)
    .eq("date", spendDate)
    .eq("amount", cleanAmount)
    .eq("type", "bill_payment")
    .limit(1)
    .maybeSingle();
  if (existingBillTxn) {
    await admin
      .from("notification_ingest_logs")
      .update({
        status: "duplicate",
        error_reason: "Matches existing bill payment in ledger",
      })
      .eq("nonce", nonce);
    return {
      status: "duplicate",
      message: "Matches an existing bill payment already recorded in ledger",
    };
  }
  const { data: newSpend, error: spendError } = await admin
    .from("spends")
    .insert({
      user_id: device.user_id,
      name: cleanPayee,
      amount: cleanAmount,
      spend_date: spendDate,
      source: "notification",
      dedupe_hash: dedupeHash,
      notes,
    })
    .select("id")
    .single();
  if (spendError || !newSpend) {
    console.error("[ingest:error] Failed to insert spend:", spendError);
    await admin
      .from("notification_ingest_logs")
      .update({
        status: "rejected",
        error_reason: spendError?.message ?? "Database insert failed",
      })
      .eq("nonce", nonce);
    return {
      status: "rejected",
      message: "Failed to persist expense",
    };
  }
  await admin
    .from("linked_devices")
    .update({
      last_sync_at: /* @__PURE__ */ new Date().toISOString(),
      last_ip: clientIp ?? null,
    })
    .eq("id", device.id);
  await admin
    .from("notification_ingest_logs")
    .update({
      status: "imported",
      spend_id: newSpend.id,
    })
    .eq("nonce", nonce);
  return {
    status: "imported",
    message: "Expense successfully imported from notification",
    spendId: newSpend.id,
  };
}
async function logIngestEvent(admin, data) {
  try {
    await admin.from("notification_ingest_logs").insert({
      user_id: data.userId,
      device_id: data.deviceId,
      nonce: data.nonce,
      request_timestamp: data.requestTimestamp,
      package_name: data.packageName,
      status: data.status,
      spend_id: data.spendId ?? null,
      error_reason: data.errorReason ?? null,
    });
  } catch (err) {
    console.error("[ingest:audit_log_error] Could not write audit log:", err);
  }
}
//#endregion
export { authenticateNotificationRequest, processNotificationPayload };
