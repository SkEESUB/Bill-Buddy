import { a as TSS_SERVER_FUNCTION, d as createServerFn } from "./createServerFn-CCVj4HW3.mjs";
import { t as requireActiveAccount } from "./active-account-hPz3jQOx.mjs";
import {
  a as objectType,
  i as numberType,
  o as stringType,
  r as enumType,
  t as arrayType,
} from "../_libs/zod.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-v1os3ho7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spends.functions-BSBJGRcz.js
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId, { origin: "server" }))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true,
  });
};
/**
 * Server-authoritative spend operations.
 *
 * Every mutation is validated and executed on the server under the authenticated
 * user's session. The browser cannot forge user_id or inject negative amounts.
 */
var dayString = stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a YYYY-MM-DD date");
var spendSourceSchema = enumType([
  "cash",
  "bank",
  "statement",
  "email",
  "notification",
  "card",
  "upi",
  "other",
]);
/**
 * Deterministic deduplication hash based on user, date, amount, and trimmed lowercased name.
 * Safe to run universally on client and server.
 */
function computeSpendDedupeHash(userId, spendDate, amount, name) {
  const norm = `${userId}|${spendDate}|${Number(amount).toFixed(2)}|${name.trim().toLowerCase()}`;
  let h1 = 3735928559;
  let h2 = 1103547991;
  for (let i = 0; i < norm.length; i++) {
    const ch = norm.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `dh_${(h2 >>> 0).toString(16).padStart(8, "0")}${(h1 >>> 0).toString(16).padStart(8, "0")}`;
}
var spendInputSchema = objectType({
  name: stringType().trim().min(1, "Spend name is required").max(120),
  amount: numberType().positive("Amount must be greater than zero").max(1e9),
  spend_date: dayString,
  notes: stringType().trim().max(1e3).nullable().optional(),
  source: spendSourceSchema.default("cash"),
  dedupe_hash: stringType().max(128).nullable().optional(),
});
var spendUpdateSchema = objectType({
  id: stringType().min(1, "Spend ID is required"),
  name: stringType().trim().min(1, "Spend name is required").max(120),
  amount: numberType().positive("Amount must be greater than zero").max(1e9),
  spend_date: dayString,
  notes: stringType().trim().max(1e3).nullable().optional(),
  source: spendSourceSchema.optional(),
  dedupe_hash: stringType().max(128).nullable().optional(),
});
var spendDeleteSchema = objectType({ id: stringType().min(1, "Spend ID is required") });
/** Create a new daily spend */
var createSpend = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => spendInputSchema.parse(data))
  .handler(createSsrRpc("aa4d2757c6fcb94a3f92bddcdc6c07dbd598080726cd55af3ad46a78c459a223"));
/** Update an existing daily spend (preserves source if not explicitly provided) */
var updateSpend = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => spendUpdateSchema.parse(data))
  .handler(createSsrRpc("7b9b9de9f4b153c7ec045531d8a3b228cb01f48e01d87277cba4b1ff596840a2"));
createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      name: stringType().trim().min(1),
      amount: numberType().positive(),
      spend_date: dayString,
      dedupe_hash: stringType().max(128).optional(),
    }).parse(data),
  )
  .handler(createSsrRpc("aa7e556931b4621d1023a34b572d54af2c72050a39abe834e029095140682c91"));
/** Delete a daily spend */
var deleteSpend = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => spendDeleteSchema.parse(data))
  .handler(createSsrRpc("cd329797100278221d1de47b5165ac454d7aef511f457e8cefc48cc6adac51db"));
createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(createSsrRpc("70e8e5b31807488a6e89dc72a0ddc24a18042aabb70b7b72d74dfaba348361b0"));
var checkStatementDuplicatesSchema = objectType({
  candidates: arrayType(
    objectType({
      id: stringType(),
      name: stringType().trim().min(1).max(120),
      amount: numberType().positive(),
      spend_date: dayString,
      reference: stringType().nullable().optional(),
    }),
  ).max(500),
});
/** Check for potential duplicate transactions in spends and transactions */
var checkStatementDuplicates = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => checkStatementDuplicatesSchema.parse(data))
  .handler(createSsrRpc("637f2a8374465a5ce0c21064dd96d6f51fd33fabe7febd785aee0e07e84da024"));
var importStatementSpendsSchema = objectType({
  spends: arrayType(
    objectType({
      name: stringType().trim().min(1).max(120),
      amount: numberType().positive().max(1e9),
      spend_date: dayString,
      notes: stringType().trim().max(1e3).nullable().optional(),
      reference: stringType().trim().max(120).nullable().optional(),
    }),
  )
    .min(1)
    .max(500),
});
var importStatementSpends = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => importStatementSpendsSchema.parse(data))
  .handler(createSsrRpc("9fbe3df19140c1cc21630b510ec28cef02a67bbf4fd4b761bf2c4696905ffc3a"));
//#endregion
export {
  deleteSpend as a,
  createSsrRpc as i,
  computeSpendDedupeHash as n,
  importStatementSpends as o,
  createSpend as r,
  updateSpend as s,
  checkStatementDuplicates as t,
};
