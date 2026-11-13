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
//#region node_modules/.nitro/vite/services/ssr/assets/bills.functions-BmE7hvUV.js
/**
 * Server-authoritative bill operations.
 *
 * Every write is validated and executed on the server as the signed-in user,
 * so the browser can never set `user_id`, invent an amount, or mark a bill
 * paid without a corresponding recorded transaction.
 */
var dayString = stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a YYYY-MM-DD date");
var repeatType = enumType(["none", "weekly", "monthly", "quarterly", "yearly", "custom"]);
var billInput = objectType({
  title: stringType().trim().min(1, "Title is required").max(120),
  amount: numberType().positive("Amount must be greater than zero").max(1e9),
  category: stringType().trim().min(1).max(60).default("general"),
  due_date: dayString,
  repeat_type: repeatType.default("none"),
  repeat_interval: numberType().int().min(1).max(365).default(1),
  repeat_end_date: dayString.nullable().optional(),
  reminder_days_before: numberType().int().min(0).max(60).default(3),
  reminder_time: stringType().trim().default("09:00"),
  reminder_email: stringType().trim().email("Valid email required").nullable().optional(),
  upi_id: stringType().trim().max(120).nullable().optional(),
  notes: stringType().trim().max(1e3).nullable().optional(),
  amount_type: enumType(["fixed", "variable"]).default("fixed"),
});
var createBill_createServerFn_handler = createServerRpc(
  {
    id: "bd51883b8bdc04a3d1f92f5a189ab5159b6d7c5bbbe7e1ba15d91f22eb8c7c7a",
    name: "createBill",
    filename: "src/lib/bills.functions.ts",
  },
  (opts) => createBill.__executeServer(opts),
);
var createBill = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => billInput.parse(data))
  .handler(createBill_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { syncBillOccurrences, audit, privilegedDb } =
      await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    console.log(`[createBill] Creating bill for user ${userId}:`, data.title);
    const basePayload = {
      user_id: userId,
      title: data.title,
      amount: data.amount,
      category: data.category,
      due_date: data.due_date,
      repeat_type: data.repeat_type,
      repeat_interval: data.repeat_interval,
      repeat_end_date: data.repeat_end_date ?? null,
      reminder_days_before: data.reminder_days_before,
      upi_id: data.upi_id ?? null,
      notes: data.notes ?? null,
      amount_type: data.amount_type,
      is_recurring: data.repeat_type !== "none",
      recurring_type: data.repeat_type === "none" ? null : data.repeat_type,
      is_active: true,
    };
    let { data: bill, error } = await supabase
      .from("bills")
      .insert({
        ...basePayload,
        reminder_time: data.reminder_time ?? "09:00:00",
        reminder_email: data.reminder_email ?? null,
      })
      .select("*")
      .single();
    if (
      error &&
      (error.code === "PGRST204" ||
        error.code === "42703" ||
        error.message?.includes("reminder_time") ||
        error.message?.includes("reminder_email"))
    ) {
      console.warn(
        "[createBill] reminder columns not present in DB schema cache, retrying without them:",
        error.message,
      );
      const retry = await supabase.from("bills").insert(basePayload).select("*").single();
      bill = retry.data;
      error = retry.error;
    }
    if (error || !bill) {
      console.error("[createBill] Supabase INSERT error:", error);
      throw new Error(
        `Failed to create bill: ${error?.message || "Unknown error"} (${error?.code || "UNKNOWN"})`,
      );
    }
    const finalBill = bill;
    const hydratedBill = {
      ...finalBill,
      id: finalBill.id,
      reminder_time: finalBill.reminder_time ?? data.reminder_time ?? "09:00:00",
      reminder_email: finalBill.reminder_email ?? data.reminder_email ?? null,
    };
    try {
      await syncBillOccurrences(db, userId, hydratedBill);
    } catch (syncErr) {
      console.error("[createBill] syncBillOccurrences error:", syncErr);
      const msg = syncErr instanceof Error ? syncErr.message : String(syncErr);
      throw new Error(`Bill created, but occurrence schedule failed: ${msg}`);
    }
    try {
      await audit(supabase, userId, "bill.created", "bill", hydratedBill.id, {
        title: hydratedBill.title,
      });
    } catch (auditErr) {
      console.warn("[createBill] Audit logging notice:", auditErr);
    }
    return hydratedBill;
  });
var billUpdate = billInput.partial().extend({
  id: stringType().uuid(),
  is_active: booleanType().optional(),
});
var updateBill_createServerFn_handler = createServerRpc(
  {
    id: "c0ec70a4d11699d6a8f98d4b41d01ac58198cfcf4a9669bc57c8bd7743ce5dbf",
    name: "updateBill",
    filename: "src/lib/bills.functions.ts",
  },
  (opts) => updateBill.__executeServer(opts),
);
var updateBill = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => billUpdate.parse(data))
  .handler(updateBill_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { syncBillOccurrences, audit, privilegedDb } =
      await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const { id, ...patch } = data;
    const changes = { ...patch };
    if (patch.repeat_type) {
      changes["is_recurring"] = patch.repeat_type !== "none";
      changes["recurring_type"] = patch.repeat_type === "none" ? null : patch.repeat_type;
    }
    let { data: bill, error } = await supabase
      .from("bills")
      .update(changes)
      .eq("id", id)
      .eq("user_id", userId)
      .select("*")
      .single();
    if (
      error &&
      (error.code === "PGRST204" ||
        error.code === "42703" ||
        error.message?.includes("reminder_time") ||
        error.message?.includes("reminder_email"))
    ) {
      console.warn(
        "[updateBill] reminder columns not present in DB, retrying without them:",
        error.message,
      );
      delete changes["reminder_time"];
      delete changes["reminder_email"];
      const retry = await supabase
        .from("bills")
        .update(changes)
        .eq("id", id)
        .eq("user_id", userId)
        .select("*")
        .single();
      bill = retry.data;
      error = retry.error;
    }
    if (error || !bill) {
      console.error("[updateBill] Supabase UPDATE error:", error);
      throw new Error(`Failed to update bill: ${error?.message || "Unknown error"}`);
    }
    const finalBill = bill;
    const hydratedBill = {
      ...finalBill,
      id: finalBill.id ?? id,
      ...(patch.reminder_time ? { reminder_time: patch.reminder_time } : {}),
      ...(patch.reminder_email !== void 0 ? { reminder_email: patch.reminder_email } : {}),
    };
    await syncBillOccurrences(db, userId, hydratedBill);
    await audit(supabase, userId, "bill.updated", "bill", hydratedBill.id, changes);
    return hydratedBill;
  });
var deleteBill_createServerFn_handler = createServerRpc(
  {
    id: "bb510b492382fcdacf2f057e6c5016c45f4358942794fea686df0fc51146667a",
    name: "deleteBill",
    filename: "src/lib/bills.functions.ts",
  },
  (opts) => deleteBill.__executeServer(opts),
);
var deleteBill = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ id: stringType().uuid() }).parse(data))
  .handler(deleteBill_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { audit, privilegedDb } = await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const { data: billOccurrences } = await db
      .from("bill_occurrences")
      .select("id")
      .eq("bill_id", data.id)
      .eq("user_id", userId);
    const occIds = (billOccurrences ?? []).map((o) => o.id);
    if (occIds.length > 0)
      await db
        .from("bill_reminders")
        .update({ status: "cancelled" })
        .eq("user_id", userId)
        .in("bill_occurrence_id", occIds)
        .eq("status", "pending");
    await db
      .from("bill_occurrences")
      .delete()
      .eq("bill_id", data.id)
      .eq("user_id", userId)
      .neq("status", "paid");
    const { count, error: countError } = await supabase
      .from("bill_occurrences")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq("bill_id", data.id)
      .eq("user_id", userId)
      .eq("status", "paid");
    if (countError) throw new Error(countError.message);
    if ((count ?? 0) > 0) {
      const { error: archiveError } = await supabase
        .from("bills")
        .update({ is_active: false })
        .eq("id", data.id)
        .eq("user_id", userId);
      if (archiveError) throw new Error(archiveError.message);
      await audit(supabase, userId, "bill.archived", "bill", data.id);
      return {
        ok: true,
        archived: true,
      };
    }
    const { error } = await supabase.from("bills").delete().eq("id", data.id).eq("user_id", userId);
    if (error) throw new Error(error.message);
    await audit(supabase, userId, "bill.deleted", "bill", data.id);
    return {
      ok: true,
      deleted: true,
    };
  });
var setBillActive_createServerFn_handler = createServerRpc(
  {
    id: "b724ab14b08d60a758c78aca2a1da587c2daf057c58af4a0b1d33e7d3421e9ed",
    name: "setBillActive",
    filename: "src/lib/bills.functions.ts",
  },
  (opts) => setBillActive.__executeServer(opts),
);
var setBillActive = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) =>
    objectType({
      id: stringType().uuid(),
      is_active: booleanType(),
    }).parse(data),
  )
  .handler(setBillActive_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { syncBillOccurrences, audit, privilegedDb } =
      await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const { data: bill, error } = await supabase
      .from("bills")
      .update({ is_active: data.is_active })
      .eq("id", data.id)
      .eq("user_id", userId)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    await syncBillOccurrences(db, userId, bill);
    await audit(supabase, userId, data.is_active ? "bill.resumed" : "bill.paused", "bill", bill.id);
    return bill;
  });
/**
 * Record a real, user-confirmed payment against one occurrence.
 *
 * The server writes the money movement (`transactions`) and the schedule state
 * (`bill_occurrences`) together, and refuses to settle an occurrence twice.
 * `payment_method` is recorded verbatim so a UPI handoff is never presented as
 * an automatically verified payment.
 */
var paymentInput = objectType({
  occurrence_id: stringType().uuid(),
  amount: numberType().positive().max(1e9),
  paid_on: dayString,
  payment_method: enumType(["upi", "cash", "card", "netbanking", "autopay", "other"]),
  external_reference: stringType().trim().max(120).nullable().optional(),
  notes: stringType().trim().max(500).nullable().optional(),
});
var recordOccurrencePayment_createServerFn_handler = createServerRpc(
  {
    id: "fdd2330fe72feb9a8bde572b7f9c75ae94c6df6858848d58a49dbbf6f9d2bd40",
    name: "recordOccurrencePayment",
    filename: "src/lib/bills.functions.ts",
  },
  (opts) => recordOccurrencePayment.__executeServer(opts),
);
var recordOccurrencePayment = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => paymentInput.parse(data))
  .handler(recordOccurrencePayment_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { audit, privilegedDb } = await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const { data: occurrence, error: readError } = await supabase
      .from("bill_occurrences")
      .select("*, bill:bills(*)")
      .eq("id", data.occurrence_id)
      .eq("user_id", userId)
      .single();
    if (readError) throw new Error(readError.message);
    if (occurrence.status === "paid")
      throw new Error("This bill instalment is already marked as paid.");
    if (occurrence.status === "cancelled" || occurrence.status === "skipped")
      throw new Error("This bill instalment was cancelled or skipped.");
    const bill = occurrence.bill;
    const baseTxn = {
      user_id: userId,
      type: "bill_payment",
      amount: data.amount,
      category: bill?.category ?? "general",
      description: bill?.title ?? "Bill payment",
      date: data.paid_on,
      payment_method: data.payment_method,
      external_reference: data.external_reference ?? null,
      notes: data.notes ?? null,
      bill_occurrence_id: occurrence.id,
    };
    let { data: txn, error: txnError } = await db
      .from("transactions")
      .insert({
        ...baseTxn,
        status: "settled",
      })
      .select("*")
      .single();
    if (txnError && (txnError.code === "23514" || /check constraint/i.test(txnError.message))) {
      const fallback = await db
        .from("transactions")
        .insert({
          ...baseTxn,
          status: "completed",
        })
        .select("*")
        .single();
      txn = fallback.data;
      txnError = fallback.error;
    }
    if (txnError) throw new Error(txnError.message);
    if (!txn) throw new Error("Transaction could not be recorded.");
    const { data: updated, error: updateError } = await db
      .from("bill_occurrences")
      .update({
        status: "paid",
        actual_amount: data.amount,
        paid_at: /* @__PURE__ */ new Date().toISOString(),
        transaction_id: txn.id,
      })
      .eq("id", occurrence.id)
      .eq("user_id", userId)
      .select("*")
      .single();
    if (updateError) {
      await db.from("transactions").delete().eq("id", txn.id).eq("user_id", userId);
      throw new Error(updateError.message);
    }
    const cancelRemindersPromise = db
      .from("bill_reminders")
      .update({ status: "cancelled" })
      .eq("bill_occurrence_id", occurrence.id)
      .eq("status", "pending");
    const auditPromise = audit(
      supabase,
      userId,
      "bill.payment_recorded",
      "bill_occurrence",
      occurrence.id,
      {
        amount: data.amount,
        payment_method: data.payment_method,
      },
    );
    const notifyPromise = (async () => {
      try {
        const { notifyUser } = await import("./notify.server-BHbzFEJp.mjs");
        await notifyUser(
          db,
          userId,
          {
            type: "payment_success",
            title: "Payment recorded",
            body: `${bill?.title ?? "Bill"} — ${data.amount.toFixed(2)} marked as paid.`,
            dedupeKey: `payment_recorded:${occurrence.id}`,
            billId: occurrence.bill_id,
            transactionId: txn.id,
          },
          {
            channel: "payment_confirmations",
            schedule: "notify_payment_recorded",
          },
        );
      } catch (notifyErr) {
        console.warn("[recordOccurrencePayment] Notification notice:", notifyErr);
      }
    })();
    await Promise.allSettled([cancelRemindersPromise, auditPromise, notifyPromise]);
    return {
      occurrence: updated,
      transaction: txn,
    };
  });
var skipOccurrence_createServerFn_handler = createServerRpc(
  {
    id: "89dd2d75718ea0096023ace60767b941a5c375c3f18722c026269bceee62a804",
    name: "skipOccurrence",
    filename: "src/lib/bills.functions.ts",
  },
  (opts) => skipOccurrence.__executeServer(opts),
);
var skipOccurrence = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .validator((data) => objectType({ occurrence_id: stringType().uuid() }).parse(data))
  .handler(skipOccurrence_createServerFn_handler, async ({ data, context }) => {
    const { supabase, userId } = context;
    const { audit, privilegedDb } = await import("./bills.server-BlV-IJdo.mjs");
    const { data: updated, error } = await (
      await privilegedDb(supabase)
    )
      .from("bill_occurrences")
      .update({ status: "skipped" })
      .eq("id", data.occurrence_id)
      .eq("user_id", userId)
      .neq("status", "paid")
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    await audit(supabase, userId, "bill.occurrence_skipped", "bill_occurrence", data.occurrence_id);
    return updated;
  });
var syncSchedules_createServerFn_handler = createServerRpc(
  {
    id: "664a205c346e20a332682aa729e1f6edf9a0c734dcb5107ad709c41c6d0b021a",
    name: "syncSchedules",
    filename: "src/lib/bills.functions.ts",
  },
  (opts) => syncSchedules.__executeServer(opts),
);
var syncSchedules = createServerFn({ method: "POST" })
  .middleware([requireActiveAccount])
  .handler(syncSchedules_createServerFn_handler, async ({ context }) => {
    const { supabase, userId } = context;
    const { syncBillOccurrences, privilegedDb } = await import("./bills.server-BlV-IJdo.mjs");
    const db = await privilegedDb(supabase);
    const { data: bills, error } = await supabase
      .from("bills")
      .select("*")
      .eq("user_id", userId)
      .eq("is_active", true);
    if (error) throw new Error(error.message);
    let created = 0;
    let removed = 0;
    const queue = [...(bills ?? [])];
    const workers = Array.from({ length: Math.min(8, queue.length) }, async () => {
      for (let bill = queue.shift(); bill; bill = queue.shift()) {
        const result = await syncBillOccurrences(db, userId, bill);
        created += result.created;
        removed += result.removed;
      }
    });
    await Promise.all(workers);
    return {
      bills: (bills ?? []).length,
      created,
      removed,
    };
  });
//#endregion
export {
  createBill_createServerFn_handler,
  deleteBill_createServerFn_handler,
  recordOccurrencePayment_createServerFn_handler,
  setBillActive_createServerFn_handler,
  skipOccurrence_createServerFn_handler,
  syncSchedules_createServerFn_handler,
  updateBill_createServerFn_handler,
};
