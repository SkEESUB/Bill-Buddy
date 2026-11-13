import { d as createServerFn } from "./createServerFn-CCVj4HW3.mjs";
import { t as createServerRpc } from "./createServerRpc-NM0Q_IN9.mjs";
import { t as requireActiveAccount } from "./active-account-hPz3jQOx.mjs";
import {
  a as objectType,
  i as numberType,
  o as stringType,
  r as enumType,
  t as arrayType,
} from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spends.functions-DxVGQVA4.js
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
var createSpend_createServerFn_handler = createServerRpc(
  {
    id: "aa4d2757c6fcb94a3f92bddcdc6c07dbd598080726cd55af3ad46a78c459a223",
    name: "createSpend",
    filename: "src/lib/spends.functions.ts",
  },
  (opts) => createSpend.__executeServer(opts),
);
var createSpend = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => spendInputSchema.parse(data))
  .handler(createSpend_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const dedupeHash =
      data.dedupe_hash ?? computeSpendDedupeHash(userId, data.spend_date, data.amount, data.name);
    const payload = {
      user_id: userId,
      name: data.name,
      amount: data.amount,
      spend_date: data.spend_date,
      notes: data.notes ?? null,
      source: data.source ?? "cash",
      dedupe_hash: dedupeHash,
    };
    const { data: spendRow, error: spendError } = await supabase
      .from("spends")
      .insert(payload)
      .select("*")
      .single();
    if (!spendError && spendRow)
      return {
        ...spendRow,
        source: spendRow.source || data.source || "other",
      };
    if (
      spendError &&
      (spendError.code === "PGRST205" ||
        spendError.code === "42P01" ||
        spendError.message?.includes("spends"))
    ) {
      console.warn(
        "[spends] public.spends not in cache, fallback to transactions:",
        spendError.message,
      );
      const { data: txnRow, error: txnError } = await supabase
        .from("transactions")
        .insert({
          user_id: userId,
          type: "expense",
          amount: data.amount,
          description: data.name,
          category: "general",
          date: data.spend_date,
          notes: data.notes ?? null,
          status: "settled",
          payment_method: data.source === "cash" ? "cash" : "upi",
          source: data.source ?? "manual",
        })
        .select("*")
        .single();
      if (txnError) throw new Error(txnError.message);
      return {
        id: txnRow.id,
        user_id: txnRow.user_id,
        name: txnRow.description || "Expense",
        amount: Number(txnRow.amount),
        spend_date: txnRow.date,
        notes: txnRow.notes ?? null,
        source: data.source ?? "other",
        dedupe_hash: dedupeHash,
        created_at: txnRow.created_at,
      };
    }
    throw new Error(spendError?.message || "Failed to create spend record");
  });
var updateSpend_createServerFn_handler = createServerRpc(
  {
    id: "7b9b9de9f4b153c7ec045531d8a3b228cb01f48e01d87277cba4b1ff596840a2",
    name: "updateSpend",
    filename: "src/lib/spends.functions.ts",
  },
  (opts) => updateSpend.__executeServer(opts),
);
var updateSpend = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => spendUpdateSchema.parse(data))
  .handler(updateSpend_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const updatePayload = {
      name: data.name,
      amount: data.amount,
      spend_date: data.spend_date,
      notes: data.notes ?? null,
      updated_at: /* @__PURE__ */ new Date().toISOString(),
    };
    if (data.source !== void 0) updatePayload["source"] = data.source;
    if (data.dedupe_hash !== void 0) updatePayload["dedupe_hash"] = data.dedupe_hash;
    else
      updatePayload["dedupe_hash"] = computeSpendDedupeHash(
        userId,
        data.spend_date,
        data.amount,
        data.name,
      );
    const { data: updatedSpend, error: spendError } = await supabase
      .from("spends")
      .update(updatePayload)
      .eq("id", data.id)
      .eq("user_id", userId)
      .select("*")
      .maybeSingle();
    if (!spendError && updatedSpend)
      return {
        ...updatedSpend,
        source: updatedSpend.source || data.source || "other",
      };
    const txnUpdatePayload = {
      description: data.name,
      amount: data.amount,
      date: data.spend_date,
      notes: data.notes ?? null,
      updated_at: /* @__PURE__ */ new Date().toISOString(),
    };
    if (data.source !== void 0)
      txnUpdatePayload["payment_method"] = data.source === "cash" ? "cash" : "upi";
    const { data: updatedTxn, error: txnError } = await supabase
      .from("transactions")
      .update(txnUpdatePayload)
      .eq("id", data.id)
      .eq("user_id", userId)
      .select("*")
      .maybeSingle();
    if (!txnError && updatedTxn)
      return {
        id: updatedTxn.id,
        user_id: updatedTxn.user_id,
        name: updatedTxn.description || "Expense",
        amount: Number(updatedTxn.amount),
        spend_date: updatedTxn.date,
        notes: updatedTxn.notes ?? null,
        source: data.source || (updatedTxn.payment_method === "cash" ? "cash" : "bank"),
        created_at: updatedTxn.created_at,
      };
    throw new Error(spendError?.message || txnError?.message || "Failed to update spend record");
  });
var findDuplicateSpend_createServerFn_handler = createServerRpc(
  {
    id: "aa7e556931b4621d1023a34b572d54af2c72050a39abe834e029095140682c91",
    name: "findDuplicateSpend",
    filename: "src/lib/spends.functions.ts",
  },
  (opts) => findDuplicateSpend.__executeServer(opts),
);
var findDuplicateSpend = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      name: stringType().trim().min(1),
      amount: numberType().positive(),
      spend_date: dayString,
      dedupe_hash: stringType().max(128).optional(),
    }).parse(data),
  )
  .handler(findDuplicateSpend_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const hash =
      data.dedupe_hash || computeSpendDedupeHash(userId, data.spend_date, data.amount, data.name);
    const { data: matchByHash } = await supabase
      .from("spends")
      .select("*")
      .eq("user_id", userId)
      .eq("dedupe_hash", hash)
      .limit(1)
      .maybeSingle();
    if (matchByHash)
      return {
        isDuplicate: true,
        matchedBy: "hash",
        spend: {
          ...matchByHash,
          source: matchByHash.source || "other",
        },
      };
    const { data: matchDetails } = await supabase
      .from("spends")
      .select("*")
      .eq("user_id", userId)
      .eq("spend_date", data.spend_date)
      .eq("amount", data.amount)
      .ilike("name", data.name.trim())
      .limit(1)
      .maybeSingle();
    if (matchDetails)
      return {
        isDuplicate: true,
        matchedBy: "details",
        spend: {
          ...matchDetails,
          source: matchDetails.source || "other",
        },
      };
    return {
      isDuplicate: false,
      matchedBy: null,
      spend: null,
    };
  });
var deleteSpend_createServerFn_handler = createServerRpc(
  {
    id: "cd329797100278221d1de47b5165ac454d7aef511f457e8cefc48cc6adac51db",
    name: "deleteSpend",
    filename: "src/lib/spends.functions.ts",
  },
  (opts) => deleteSpend.__executeServer(opts),
);
var deleteSpend = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => spendDeleteSchema.parse(data))
  .handler(deleteSpend_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error: spendError } = await supabase
      .from("spends")
      .delete()
      .eq("id", data.id)
      .eq("user_id", userId);
    if (!spendError) return { success: true };
    const { error: txnError } = await supabase
      .from("transactions")
      .delete()
      .eq("id", data.id)
      .eq("user_id", userId);
    if (txnError && spendError) throw new Error(spendError.message || txnError.message);
    return { success: true };
  });
var listSpends_createServerFn_handler = createServerRpc(
  {
    id: "70e8e5b31807488a6e89dc72a0ddc24a18042aabb70b7b72d74dfaba348361b0",
    name: "listSpends",
    filename: "src/lib/spends.functions.ts",
  },
  (opts) => listSpends.__executeServer(opts),
);
var listSpends = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .handler(listSpends_createServerFn_handler, async ({ context }) => {
    const { supabase, userId } = context;
    const { data, error } = await supabase
      .from("spends")
      .select("*")
      .eq("user_id", userId)
      .order("spend_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(1e3);
    if (!error && data)
      return data.map((s) => ({
        ...s,
        source: s.source || "other",
      }));
    const { data: txnData } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", userId)
      .eq("type", "expense")
      .order("date", { ascending: false })
      .limit(1e3);
    return (txnData || []).map((t) => ({
      id: t.id,
      user_id: t.user_id,
      name: t.description || t.category || "Expense",
      amount: Number(t.amount) || 0,
      spend_date: t.date,
      notes: t.notes ?? null,
      source: t.payment_method === "cash" ? "cash" : "bank",
      created_at: t.created_at,
    }));
  });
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
var checkStatementDuplicates_createServerFn_handler = createServerRpc(
  {
    id: "637f2a8374465a5ce0c21064dd96d6f51fd33fabe7febd785aee0e07e84da024",
    name: "checkStatementDuplicates",
    filename: "src/lib/spends.functions.ts",
  },
  (opts) => checkStatementDuplicates.__executeServer(opts),
);
var checkStatementDuplicates = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => checkStatementDuplicatesSchema.parse(data))
  .handler(checkStatementDuplicates_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    if (data.candidates.length === 0) return [];
    const dates = Array.from(new Set(data.candidates.map((c) => c.spend_date)));
    const { data: existingSpends } = await supabase
      .from("spends")
      .select("id, name, amount, spend_date, dedupe_hash, notes, source")
      .eq("user_id", userId)
      .in("spend_date", dates);
    const { data: existingTxns } = await supabase
      .from("transactions")
      .select("id, description, amount, date, type, bill_occurrence_id, external_reference")
      .eq("user_id", userId)
      .in("date", dates);
    const spendsList = existingSpends || [];
    const txnsList = existingTxns || [];
    return data.candidates.map((candidate) => {
      const candidateHash = computeSpendDedupeHash(
        userId,
        candidate.spend_date,
        candidate.amount,
        candidate.name,
      );
      const matchHash = spendsList.find((s) => s.dedupe_hash && s.dedupe_hash === candidateHash);
      if (matchHash)
        return {
          candidateId: candidate.id,
          isDuplicate: true,
          duplicateReason: `Already recorded on ${matchHash.spend_date} ("${matchHash.name}")`,
          matchedId: matchHash.id,
        };
      if (candidate.reference && candidate.reference.length >= 4) {
        const refMatch = spendsList.find(
          (s) => s.notes && s.notes.toLowerCase().includes(candidate.reference.toLowerCase()),
        );
        if (refMatch)
          return {
            candidateId: candidate.id,
            isDuplicate: true,
            duplicateReason: `Matches existing reference ${candidate.reference}`,
            matchedId: refMatch.id,
          };
        const txnRefMatch = txnsList.find(
          (t) =>
            (t.external_reference &&
              t.external_reference.toLowerCase().includes(candidate.reference.toLowerCase())) ||
            (t.description &&
              t.description.toLowerCase().includes(candidate.reference.toLowerCase())),
        );
        if (txnRefMatch)
          return {
            candidateId: candidate.id,
            isDuplicate: true,
            duplicateReason: `Matches ledger transaction reference ${candidate.reference}`,
            matchedId: txnRefMatch.id,
          };
      }
      const matchExactSpend = spendsList.find(
        (s) =>
          s.spend_date === candidate.spend_date &&
          Math.abs(Number(s.amount) - candidate.amount) < 0.001,
      );
      if (matchExactSpend) {
        const sName = (matchExactSpend.name || "").toLowerCase();
        const cName = candidate.name.toLowerCase();
        if (sName === cName || sName.includes(cName) || cName.includes(sName))
          return {
            candidateId: candidate.id,
            isDuplicate: true,
            duplicateReason: `Same date, amount and similar description ("${matchExactSpend.name}")`,
            matchedId: matchExactSpend.id,
          };
      }
      const matchBillPayment = txnsList.find(
        (t) =>
          t.date === candidate.spend_date &&
          Math.abs(Number(t.amount) - candidate.amount) < 0.001 &&
          (t.type === "bill_payment" || t.bill_occurrence_id != null),
      );
      if (matchBillPayment)
        return {
          candidateId: candidate.id,
          isDuplicate: true,
          duplicateReason: `Matches Bill Payment of ₹${candidate.amount} on ${candidate.spend_date}`,
          matchedId: matchBillPayment.id,
        };
      return {
        candidateId: candidate.id,
        isDuplicate: false,
      };
    });
  });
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
var importStatementSpends_createServerFn_handler = createServerRpc(
  {
    id: "9fbe3df19140c1cc21630b510ec28cef02a67bbf4fd4b761bf2c4696905ffc3a",
    name: "importStatementSpends",
    filename: "src/lib/spends.functions.ts",
  },
  (opts) => importStatementSpends.__executeServer(opts),
);
var importStatementSpends = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => importStatementSpendsSchema.parse(data))
  .handler(importStatementSpends_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const payloads = data.spends.map((item) => {
      const hash = computeSpendDedupeHash(userId, item.spend_date, item.amount, item.name);
      const noteWithRef = [item.notes, item.reference ? `Ref: ${item.reference}` : null]
        .filter(Boolean)
        .join(" | ");
      return {
        user_id: userId,
        name: item.name,
        amount: item.amount,
        spend_date: item.spend_date,
        notes: noteWithRef || null,
        source: "statement",
        dedupe_hash: hash,
      };
    });
    const { data: insertedSpends, error: spendsError } = await supabase
      .from("spends")
      .insert(payloads)
      .select("id");
    if (!spendsError && insertedSpends) return { importedCount: insertedSpends.length };
    if (
      spendsError &&
      (spendsError.code === "PGRST205" ||
        spendsError.code === "42P01" ||
        spendsError.message?.includes("spends"))
    ) {
      console.warn("[importStatementSpends] Falling back to transactions:", spendsError.message);
      const txnPayloads = payloads.map((p) => ({
        user_id: userId,
        type: "expense",
        amount: p.amount,
        description: p.name,
        category: "statement",
        date: p.spend_date,
        notes: p.notes,
        status: "settled",
        payment_method: "upi",
        source: "statement",
      }));
      const { data: insertedTxns, error: txnError } = await supabase
        .from("transactions")
        .insert(txnPayloads)
        .select("id");
      if (txnError) throw new Error(txnError.message);
      return { importedCount: insertedTxns?.length ?? 0 };
    }
    throw new Error(spendsError?.message || "Failed to import statement expenses");
  });
//#endregion
export {
  checkStatementDuplicates_createServerFn_handler,
  createSpend_createServerFn_handler,
  deleteSpend_createServerFn_handler,
  findDuplicateSpend_createServerFn_handler,
  importStatementSpends_createServerFn_handler,
  listSpends_createServerFn_handler,
  updateSpend_createServerFn_handler,
};
