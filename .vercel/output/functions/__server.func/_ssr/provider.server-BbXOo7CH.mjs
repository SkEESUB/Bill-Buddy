//#region node_modules/.nitro/vite/services/ssr/assets/provider.server-BbXOo7CH.js
/**
 * Payment provider adapter (server-only).
 *
 * BillBuddy is India-first, so the implemented provider is Razorpay and the
 * checkout uses Razorpay's own UPI flow. We never see, request or store a UPI
 * PIN, bank password, banking OTP or card CVV — those are entered only inside
 * the provider's checkout or the user's own bank/UPI app.
 *
 * Credentials come from server environment variables and are read inside
 * functions (never at module scope, never in the browser bundle):
 *   RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET
 * When they are absent the app reports a configuration error instead of
 * pretending a payment happened.
 */
var PROVIDER = "razorpay";
async function hmacSha256Hex(secret, message) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    {
      name: "HMAC",
      hash: "SHA-256",
    },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
/** Constant-time comparison of two hex digests. */
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
/** Verify a webhook body against `x-razorpay-signature`. Raw body only. */
async function verifyWebhookSignature(rawBody, signature) {
  const secret = process.env["RAZORPAY_WEBHOOK_SECRET"];
  if (!secret || !signature) return false;
  return safeEqual(await hmacSha256Hex(secret, rawBody), signature.trim().toLowerCase());
}
function webhookConfigured() {
  return !!process.env["RAZORPAY_WEBHOOK_SECRET"];
}
//#endregion
export { PROVIDER, verifyWebhookSignature, webhookConfigured };
