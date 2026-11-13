import { d as createServerFn } from "./createServerFn-CCVj4HW3.mjs";
import { t as createServerRpc } from "./createServerRpc-NM0Q_IN9.mjs";
import { t as requireActiveAccount } from "./active-account-hPz3jQOx.mjs";
import { a as objectType, i as numberType, o as stringType, r as enumType } from "../_libs/zod.mjs";
import {
  a as TRANSACTION_TYPES,
  c as toLedgerJson,
  i as TRANSACTION_STATUSES,
  n as MANUAL_TYPES,
  o as reversalTypeFor,
  r as PAYMENT_METHODS,
  s as toLedgerCsv,
  t as EXPORT_ROW_LIMIT,
} from "./transactions-DhCcptUy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/transactions.functions-D5SVPx-E.js
/**
 * Server-authoritative ledger API.
 *
 * Every read is filtered, paginated and RLS-scoped in the database; every
 * write is validated here and performed with a privileged client only after
 * the caller's ownership has been proven. The browser has no write grant on
 * `transactions`, so this module is the only mutation path.
 */
var day = stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date");
var optionalText = (max) => stringType().trim().max(max).nullable().optional();
var filterSchema = objectType({
  search: stringType().trim().max(120).nullable().optional(),
  type: enumType(["all", ...TRANSACTION_TYPES]).default("all"),
  status: enumType(["all", ...TRANSACTION_STATUSES]).default("all"),
  category: stringType().trim().max(60).nullable().optional(),
  payment_method: stringType().trim().max(40).nullable().optional(),
  from: day.nullable().optional(),
  to: day.nullable().optional(),
});
var listSchema = filterSchema.extend({
  page: numberType().int().min(0).max(1e4).default(0),
  pageSize: numberType().int().min(1).max(200).default(50),
});
var listTransactions_createServerFn_handler = createServerRpc(
  {
    id: "622240c5a819b7cd3a6041395326cb503accbc27c894289c987c22bef9ffa5d5",
    name: "listTransactions",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => listTransactions.__executeServer(opts),
);
var listTransactions = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .validator((data) => listSchema.parse(data ?? {}))
  .handler(listTransactions_createServerFn_handler, async ({ data, context }) => {
    const { ledgerQuery } = await import("./transactions.server-Dol86nvk.mjs");
    const from = data.page * data.pageSize;
    const {
      data: rows,
      count,
      error,
    } = await ledgerQuery(context.supabase, context.userId, data, true).range(
      from,
      from + data.pageSize - 1,
    );
    if (error) throw new Error(error.message);
    const total = count ?? 0;
    return {
      rows: rows ?? [],
      total,
      page: data.page,
      pageSize: data.pageSize,
      hasMore: from + (rows?.length ?? 0) < total,
    };
  });
var getTransaction_createServerFn_handler = createServerRpc(
  {
    id: "8e084478adb8eff83f635e4e82c31098aaefd43b9ffb8173bb04d89047fa066f",
    name: "getTransaction",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => getTransaction.__executeServer(opts),
);
var getTransaction = createServerFn({ method: "GET" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(getTransaction_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: txn, error } = await supabase
      .from("transactions")
      .select("*")
      .eq("id", data.id)
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!txn) throw new Error("Transaction not found.");
    const row = txn;
    let bill = null;
    let occurrence = null;
    if (row.bill_occurrence_id) {
      const { data: occ } = await supabase
        .from("bill_occurrences")
        .select("id, scheduled_date, status, expected_amount, bill:bills(id, title, category)")
        .eq("id", row.bill_occurrence_id)
        .eq("user_id", userId)
        .maybeSingle();
      const record = occ;
      if (record) {
        occurrence = {
          id: record.id,
          scheduled_date: record.scheduled_date,
          status: record.status,
          expected_amount: Number(record.expected_amount),
        };
        bill = record.bill;
      }
    }
    const linkedIds = [row.reversal_of, row.reversed_by].filter(Boolean);
    const linked = linkedIds.length
      ? ((
          await supabase
            .from("transactions")
            .select("id, date, amount, type")
            .eq("user_id", userId)
            .in("id", linkedIds)
        ).data ?? [])
      : [];
    const findLinked = (id) => {
      const found = linked.find((l) => l.id === id);
      return found
        ? {
            ...found,
            amount: Number(found.amount),
          }
        : null;
    };
    const { data: attachments } = await supabase
      .from("attachments")
      .select("id, file_name, mime_type, file_size, created_at")
      .eq("user_id", userId)
      .eq("transaction_id", row.id)
      .order("created_at");
    return {
      transaction: row,
      bill,
      occurrence,
      providerReference: row.external_reference ?? null,
      reversal: findLinked(row.reversed_by),
      original: findLinked(row.reversal_of),
      attachments: (attachments ?? []).map((a) => ({
        ...a,
        file_size: Number(a.file_size),
      })),
    };
  });
var createSchema = objectType({
  type: enumType(MANUAL_TYPES),
  amount: numberType()
    .finite()
    .refine((v) => Math.abs(v) > 0 && Math.abs(v) <= 1e9, {
      message: "Enter an amount greater than 0",
    }),
  category: stringType().trim().min(1).max(60),
  description: optionalText(200),
  date: day,
  payment_method: enumType(PAYMENT_METHODS).nullable().optional(),
  notes: optionalText(500),
  currency: stringType().trim().length(3).default("INR"),
  client_request_id: stringType().trim().min(8).max(64),
});
var createTransaction_createServerFn_handler = createServerRpc(
  {
    id: "ab919334af3252f8a52f2cb3574efee04b3c61004549b6412acfc52219f70f69",
    name: "createTransaction",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => createTransaction.__executeServer(opts),
);
var createTransaction = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => createSchema.parse(data))
  .handler(createTransaction_createServerFn_handler, async ({ data, context }) => {
    const { userId, supabase } = context;
    if (data.type !== "adjustment" && data.amount <= 0)
      throw new Error("Enter an amount greater than 0");
    const { privilegedDb, audit } = await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const basePayload = {
      user_id: userId,
      type: data.type,
      amount: data.type === "adjustment" ? data.amount : Math.abs(data.amount),
      category: data.category,
      description: data.description ?? null,
      date: data.date,
      payment_method: data.payment_method ?? "manual",
      notes: data.notes ?? null,
      currency: data.currency,
      source: "manual",
      client_request_id: data.client_request_id,
    };
    let { data: row, error } = await db
      .from("transactions")
      .insert({
        ...basePayload,
        status: "settled",
      })
      .select("*")
      .single();
    if (error && (error.code === "23514" || /check constraint/i.test(error.message))) {
      const fallback = await db
        .from("transactions")
        .insert({
          ...basePayload,
          status: "completed",
        })
        .select("*")
        .single();
      row = fallback.data;
      error = fallback.error;
    }
    if (error) {
      if (error.code === "23505") {
        const { data: existing } = await db
          .from("transactions")
          .select("*")
          .eq("user_id", userId)
          .eq("client_request_id", data.client_request_id)
          .maybeSingle();
        if (existing) return existing;
      }
      throw new Error(error.message);
    }
    await audit(db, userId, "transaction.create", "transaction", row.id, { type: data.type });
    return row;
  });
var updateSchema = objectType({
  id: stringType().uuid(),
  amount: numberType().finite().optional(),
  category: stringType().trim().min(1).max(60).optional(),
  description: optionalText(200),
  date: day.optional(),
  payment_method: enumType(PAYMENT_METHODS).nullable().optional(),
  notes: optionalText(500),
});
var updateTransaction_createServerFn_handler = createServerRpc(
  {
    id: "579ad3577862a3ff4e0e7fb0c8500a26ac0d6d61f4d659e1ab5121cc93fed5af",
    name: "updateTransaction",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => updateTransaction.__executeServer(opts),
);
var updateTransaction = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => updateSchema.parse(data))
  .handler(updateTransaction_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { id, ...patch } = data;
    const { data: existing, error: readError } = await supabase
      .from("transactions")
      .select("id, type, source, reversed_by, reversal_of, status")
      .eq("id", id)
      .eq("user_id", userId)
      .maybeSingle();
    if (readError) throw new Error(readError.message);
    if (!existing) throw new Error("Transaction not found.");
    const record = existing;
    if (record.type === "bill_payment" || (record.source ?? "manual") !== "manual")
      throw new Error("Settled payment records can't be edited. Use a reversal instead.");
    if (record.reversed_by || record.reversal_of)
      throw new Error("Reversal records can't be edited — they preserve history.");
    if (patch.amount !== void 0) {
      const abs = Math.abs(patch.amount);
      if (!(abs > 0) || abs > 1e9) throw new Error("Enter an amount greater than 0");
      patch.amount = record.type === "adjustment" ? patch.amount : abs;
    }
    const { privilegedDb, audit } = await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const { data: row, error } = await db
      .from("transactions")
      .update(patch)
      .eq("id", id)
      .eq("user_id", userId)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    await audit(db, userId, "transaction.update", "transaction", id, {});
    return row;
  });
var deleteTransaction_createServerFn_handler = createServerRpc(
  {
    id: "22b105e4b63762296b8e0ff8656acd903d312c8032d6ba8fb1f52c71da843028",
    name: "deleteTransaction",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => deleteTransaction.__executeServer(opts),
);
var deleteTransaction = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(deleteTransaction_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: existing, error: readError } = await supabase
      .from("transactions")
      .select("id, type, source, reversed_by, reversal_of")
      .eq("id", data.id)
      .eq("user_id", userId)
      .maybeSingle();
    if (readError) throw new Error(readError.message);
    if (!existing) throw new Error("Transaction not found.");
    const record = existing;
    if (record.type === "bill_payment" || (record.source ?? "manual") !== "manual")
      throw new Error("Settled payment records can't be deleted. Use a reversal instead.");
    if (record.reversed_by || record.reversal_of)
      throw new Error("Reversed records are kept for audit. Delete is not available.");
    const { privilegedDb, audit } = await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const { error } = await db
      .from("transactions")
      .delete()
      .eq("id", data.id)
      .eq("user_id", userId);
    if (error) throw new Error(error.message);
    await audit(db, userId, "transaction.delete", "transaction", data.id, {});
    return { ok: true };
  });
var reverseTransaction_createServerFn_handler = createServerRpc(
  {
    id: "fade59900229deace52f8d06b23e7d1514f49a735d2ba46be0850623037c4482",
    name: "reverseTransaction",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => reverseTransaction.__executeServer(opts),
);
var reverseTransaction = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      id: stringType().uuid(),
      reason: stringType().trim().max(200).optional(),
      client_request_id: stringType().trim().min(8).max(64),
    }).parse(data),
  )
  .handler(reverseTransaction_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: existing, error: readError } = await supabase
      .from("transactions")
      .select("*")
      .eq("id", data.id)
      .eq("user_id", userId)
      .maybeSingle();
    if (readError) throw new Error(readError.message);
    if (!existing) throw new Error("Transaction not found.");
    const original = existing;
    if ((original.status ?? "completed") !== "completed")
      throw new Error("Only completed records can be reversed.");
    if (original.reversed_by) throw new Error("This record has already been reversed.");
    if (original.reversal_of) throw new Error("A reversal can't itself be reversed.");
    if (original.type === "transfer") throw new Error("Transfers can't be reversed.");
    const { privilegedDb, audit } = await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const type = reversalTypeFor(original);
    const amount = Math.abs(Number(original.amount));
    const reversalPayload = {
      user_id: userId,
      type,
      amount: type === "adjustment" ? -amount : amount,
      category: original.category,
      description: data.reason?.trim()
        ? `Reversal: ${data.reason.trim()}`
        : `Reversal of ${original.description || original.category}`,
      date: /* @__PURE__ */ new Date().toISOString().slice(0, 10),
      currency: original.currency ?? "INR",
      payment_method: original.payment_method ?? null,
      external_reference: original.external_reference ?? null,
      source: "system",
      reversal_of: original.id,
      client_request_id: data.client_request_id,
    };
    let { data: created, error } = await db
      .from("transactions")
      .insert({
        ...reversalPayload,
        status: "settled",
      })
      .select("*")
      .single();
    if (error && (error.code === "23514" || /check constraint/i.test(error.message))) {
      const fallback = await db
        .from("transactions")
        .insert({
          ...reversalPayload,
          status: "completed",
        })
        .select("*")
        .single();
      created = fallback.data;
      error = fallback.error;
    }
    if (error) {
      if (error.code === "23505") {
        const { data: dupe } = await db
          .from("transactions")
          .select("*")
          .eq("user_id", userId)
          .eq("reversal_of", original.id)
          .maybeSingle();
        if (dupe) return dupe;
      }
      throw new Error(error.message);
    }
    const reversalId = created.id;
    const { error: linkError } = await db
      .from("transactions")
      .update({ reversed_by: reversalId })
      .eq("id", original.id)
      .eq("user_id", userId);
    if (linkError) throw new Error(linkError.message);
    await audit(db, userId, "transaction.reverse", "transaction", original.id, {
      reversal_id: reversalId,
    });
    return created;
  });
var exportSchema = filterSchema.extend({ format: enumType(["csv", "json"]).default("csv") });
var exportTransactions_createServerFn_handler = createServerRpc(
  {
    id: "0c9b47f9eb9d16d840169d87ce0d46c0707260f54ca63de6388f8720da8b45b8",
    name: "exportTransactions",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => exportTransactions.__executeServer(opts),
);
var exportTransactions = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => exportSchema.parse(data ?? {}))
  .handler(exportTransactions_createServerFn_handler, async ({ data, context }) => {
    const { ledgerQuery, billTitlesForOccurrences } =
      await import("./transactions.server-Dol86nvk.mjs");
    const { data: rows, error } = await ledgerQuery(context.supabase, context.userId, data).limit(
      EXPORT_ROW_LIMIT,
    );
    if (error) throw new Error(error.message);
    const list = rows ?? [];
    const titles = await billTitlesForOccurrences(
      context.supabase,
      context.userId,
      list.map((r) => r.bill_occurrence_id ?? "").filter(Boolean),
    );
    const enriched = list.map((row) => ({
      ...row,
      bill_title: row.bill_occurrence_id ? (titles.get(row.bill_occurrence_id) ?? null) : null,
    }));
    const stamp = /* @__PURE__ */ new Date().toISOString().slice(0, 10);
    return data.format === "json"
      ? {
          filename: `billbuddy-transactions-${stamp}.json`,
          mime: "application/json;charset=utf-8",
          content: toLedgerJson(enriched),
          count: enriched.length,
          truncated: enriched.length === EXPORT_ROW_LIMIT,
        }
      : {
          filename: `billbuddy-transactions-${stamp}.csv`,
          mime: "text/csv;charset=utf-8",
          content: toLedgerCsv(enriched),
          count: enriched.length,
          truncated: enriched.length === EXPORT_ROW_LIMIT,
        };
  });
var ALLOWED_MIME = ["image/png", "image/jpeg", "image/webp", "image/heic", "application/pdf"];
var MAX_FILE_BYTES = 5 * 1024 * 1024;
/**
 * Issue a one-time signed upload URL under the caller's own private prefix.
 * A user can never write to (or guess) another user's path.
 */
var createAttachmentUpload_createServerFn_handler = createServerRpc(
  {
    id: "ea7b5a696c7d4d403c128dfbee2653fca55b5adaa50312efbfb55139deaaa1b9",
    name: "createAttachmentUpload",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => createAttachmentUpload.__executeServer(opts),
);
var createAttachmentUpload = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      transaction_id: stringType().uuid(),
      file_name: stringType().trim().min(1).max(120),
      mime_type: enumType(ALLOWED_MIME),
      file_size: numberType().int().positive().max(MAX_FILE_BYTES),
    }).parse(data),
  )
  .handler(createAttachmentUpload_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: owned, error } = await supabase
      .from("transactions")
      .select("id")
      .eq("id", data.transaction_id)
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!owned) throw new Error("Transaction not found.");
    const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
      .then((n) => n.t)
      .then((n) => n.t);
    const safeName = data.file_name.replace(/[^\w.-]+/g, "_").slice(-80);
    const path = `${userId}/${data.transaction_id}/${crypto.randomUUID()}-${safeName}`;
    const { data: signed, error: signError } = await supabaseAdmin.storage
      .from("receipts")
      .createSignedUploadUrl(path);
    if (signError) throw new Error(signError.message);
    return {
      path,
      token: signed.token,
      signedUrl: signed.signedUrl,
    };
  });
var confirmAttachment_createServerFn_handler = createServerRpc(
  {
    id: "abe0e99452a9aaf42795bc0bc5f53ea7fcee13735bdc3a1208f5fe262c5bc270",
    name: "confirmAttachment",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => confirmAttachment.__executeServer(opts),
);
var confirmAttachment = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      transaction_id: stringType().uuid(),
      storage_path: stringType().min(3).max(400),
      file_name: stringType().trim().min(1).max(120),
      mime_type: enumType(ALLOWED_MIME),
      file_size: numberType().int().positive().max(MAX_FILE_BYTES),
    }).parse(data),
  )
  .handler(confirmAttachment_createServerFn_handler, async ({ data, context }) => {
    const { userId, supabase } = context;
    if (!data.storage_path.startsWith(`${userId}/${data.transaction_id}/`))
      throw new Error("This file does not belong to your account.");
    const { privilegedDb } = await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const { data: owned } = await db
      .from("transactions")
      .select("id")
      .eq("id", data.transaction_id)
      .eq("user_id", userId)
      .maybeSingle();
    if (!owned) throw new Error("Transaction not found.");
    const { data: row, error } = await db
      .from("attachments")
      .insert({
        user_id: userId,
        transaction_id: data.transaction_id,
        storage_path: data.storage_path,
        file_name: data.file_name,
        mime_type: data.mime_type,
        file_size: data.file_size,
      })
      .select("id, file_name, mime_type, file_size, created_at")
      .single();
    if (error) throw new Error(error.message);
    return row;
  });
var getAttachmentUrl_createServerFn_handler = createServerRpc(
  {
    id: "af58c07481dd1665a212650c11f39f7213f1b499b9c36b7229b2d687504a3042",
    name: "getAttachmentUrl",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => getAttachmentUrl.__executeServer(opts),
);
var getAttachmentUrl = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(getAttachmentUrl_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: row, error } = await supabase
      .from("attachments")
      .select("id, storage_path")
      .eq("id", data.id)
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!row) throw new Error("Attachment not found.");
    const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
      .then((n) => n.t)
      .then((n) => n.t);
    const { data: signed, error: signError } = await supabaseAdmin.storage
      .from("receipts")
      .createSignedUrl(row.storage_path, 60);
    if (signError) throw new Error(signError.message);
    return { url: signed.signedUrl };
  });
var deleteAttachment_createServerFn_handler = createServerRpc(
  {
    id: "b869a643f4cc1a112944269ffba60f3514b301d188740a78bd778ea25f9f9434",
    name: "deleteAttachment",
    filename: "src/lib/transactions.functions.ts",
  },
  (opts) => deleteAttachment.__executeServer(opts),
);
var deleteAttachment = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(deleteAttachment_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: row, error } = await supabase
      .from("attachments")
      .select("id, storage_path")
      .eq("id", data.id)
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!row) throw new Error("Attachment not found.");
    const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
      .then((n) => n.t)
      .then((n) => n.t);
    await supabaseAdmin.storage.from("receipts").remove([row.storage_path]);
    const { privilegedDb } = await import("./bills.server-BlV-IJdo.mjs");
    const { error: deleteError } = await (
      await privilegedDb(supabase)
    )
      .from("attachments")
      .delete()
      .eq("id", data.id)
      .eq("user_id", userId);
    if (deleteError) throw new Error(deleteError.message);
    return { ok: true };
  });
//#endregion
export {
  confirmAttachment_createServerFn_handler,
  createAttachmentUpload_createServerFn_handler,
  createTransaction_createServerFn_handler,
  deleteAttachment_createServerFn_handler,
  deleteTransaction_createServerFn_handler,
  exportTransactions_createServerFn_handler,
  getAttachmentUrl_createServerFn_handler,
  getTransaction_createServerFn_handler,
  listTransactions_createServerFn_handler,
  reverseTransaction_createServerFn_handler,
  updateTransaction_createServerFn_handler,
};
