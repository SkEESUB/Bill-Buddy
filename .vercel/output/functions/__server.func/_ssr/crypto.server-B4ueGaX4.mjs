import crypto from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/crypto.server-B4ueGaX4.js
/**
 * Application-level cryptographic utilities for protecting sensitive credentials at rest.
 *
 * Implements AES-256-GCM authenticated encryption with a unique 96-bit IV and 128-bit authentication
 * tag per operation. Protects device HMAC keys stored in the database.
 */
var ALGORITHM = "aes-256-gcm";
var IV_LENGTH = 12;
var PREFIX = "enc:v1:";
/**
 * Determines whether the current execution context is strictly local development/testing.
 * Any cloud platform, preview environment, staging, or production deployment is NOT local.
 */
function isLocalEnvironment() {
  return false;
}
/**
 * Validates and parses exactly 32 bytes of key material.
 * Supports 64-character hex strings or 44-character base64 strings.
 */
function parseAndValidateKey(rawKey) {
  if (!rawKey || typeof rawKey !== "string")
    throw new Error("INVALID_ENCRYPTION_KEY: SERVER_ENCRYPTION_KEY is missing or empty.");
  const trimmed = rawKey.trim();
  if (trimmed.length === 64 && /^[0-9a-fA-F]+$/.test(trimmed)) {
    const buf = Buffer.from(trimmed, "hex");
    if (buf.length === 32) return buf;
  }
  if (trimmed.length === 44 && /^[A-Za-z0-9+/]+={0,2}$/.test(trimmed)) {
    const buf = Buffer.from(trimmed, "base64");
    if (buf.length === 32) return buf;
  }
  throw new Error(
    "INVALID_ENCRYPTION_KEY: SERVER_ENCRYPTION_KEY must be exactly 32 bytes (64 hex characters or 44 base64 characters).",
  );
}
/**
 * Derives a 32-byte (256-bit) encryption key.
 * Fails closed in production, Vercel preview, staging, and deployed environments if unset or invalid.
 */
function getEncryptionKey() {
  const envKey = process.env["SERVER_ENCRYPTION_KEY"];
  if (envKey) return parseAndValidateKey(envKey);
  if (!isLocalEnvironment())
    throw new Error(
      "SECURITY_ERROR: SERVER_ENCRYPTION_KEY must be configured in deployed, preview, staging, and production environments to protect credentials at rest.",
    );
  return crypto.createHash("sha256").update("billbuddy-dev-encryption-seed-2026-local").digest();
}
/**
 * Encrypt a plaintext secret (such as a device HMAC key) using AES-256-GCM.
 * Output format: enc:v1:<iv_hex>:<authTag_hex>:<ciphertext_hex>
 */
function encryptSecret(plaintext) {
  if (!plaintext) throw new Error("INVALID_INPUT: Plaintext secret cannot be empty.");
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  let ciphertext = cipher.update(plaintext, "utf8", "hex");
  ciphertext += cipher.final("hex");
  const authTag = cipher.getAuthTag();
  return `${PREFIX}${iv.toString("hex")}:${authTag.toString("hex")}:${ciphertext}`;
}
/**
 * Decrypt a secret.
 * Supports a non-destructive migration path: if the stored value is not prefixed
 * with `enc:v1:`, it is treated as a legacy plaintext secret and returned safely.
 */
function decryptSecret(storedValue) {
  if (!storedValue) return "";
  if (!storedValue.startsWith(PREFIX)) return storedValue;
  const parts = storedValue.slice(7).split(":");
  if (parts.length !== 3)
    throw new Error("MALFORMED_CIPHERTEXT: Expected enc:v1:<iv>:<authTag>:<ciphertext>");
  const [ivHex, authTagHex, ciphertextHex] = parts;
  if (!ivHex || !authTagHex || !ciphertextHex)
    throw new Error("MALFORMED_CIPHERTEXT: One or more encryption segments are missing.");
  const key = getEncryptionKey();
  const iv = Buffer.from(ivHex, "hex");
  const authTag = Buffer.from(authTagHex, "hex");
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(authTag);
  let decrypted = decipher.update(ciphertextHex, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
}
/**
 * Returns whether a stored value is already encrypted.
 */
function isSecretEncrypted(value) {
  return typeof value === "string" && value.startsWith(PREFIX);
}
//#endregion
export { encryptSecret as n, isSecretEncrypted as r, decryptSecret as t };
