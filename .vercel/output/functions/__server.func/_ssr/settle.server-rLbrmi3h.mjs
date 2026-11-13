import { PROVIDER } from "./provider.server-BbXOo7CH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settle.server-rLbrmi3h.js
/**
 * Payment state machine.
 *
 * Pure, dependency-free and therefore unit-testable. Every payment state
 * change in the app — server function, webhook or reconciliation — goes
 * through `transition()`, so an invalid or client-forged jump is impossible.
 */
var PAYMENT_STATES = [
  "CREATED",
  "ORDER_CREATED",
  "CHECKOUT_OPENED",
  "USER_PROCESSING",
  "AUTHORIZED",
  "CAPTURED",
  "FAILED",
  "CANCELLED",
  "EXPIRED",
  "REFUNDED",
  "UNKNOWN",
];
var ALLOWED = {
  CREATED: ["ORDER_CREATED", "FAILED", "CANCELLED", "EXPIRED", "UNKNOWN"],
  ORDER_CREATED: [
    "CHECKOUT_OPENED",
    "USER_PROCESSING",
    "FAILED",
    "CANCELLED",
    "EXPIRED",
    "UNKNOWN",
  ],
  CHECKOUT_OPENED: ["USER_PROCESSING", "FAILED", "CANCELLED", "EXPIRED", "UNKNOWN"],
  USER_PROCESSING: ["AUTHORIZED", "CAPTURED", "FAILED", "CANCELLED", "EXPIRED", "UNKNOWN"],
  AUTHORIZED: ["CAPTURED", "FAILED", "EXPIRED", "UNKNOWN"],
  CAPTURED: ["REFUNDED"],
  FAILED: [],
  CANCELLED: [],
  EXPIRED: [],
  REFUNDED: [],
  UNKNOWN: ["AUTHORIZED", "CAPTURED", "FAILED", "CANCELLED", "EXPIRED", "REFUNDED"],
};
function isPaymentState(value) {
  return typeof value === "string" && PAYMENT_STATES.includes(value);
}
function canTransition(from, to) {
  if (from === to) return true;
  return ALLOWED[from].includes(to);
}
/**
 * Same as `transition`, but never throws: used by webhook processing where an
 * out-of-order event must be ignored rather than crash the endpoint.
 */
function tryTransition(from, to) {
  if (!canTransition(from, to))
    return {
      ok: false,
      state: from,
      reason: `Ignored out-of-order transition ${from} → ${to}.`,
    };
  return {
    ok: true,
    state: to,
  };
}
/** Money equality in minor units, guarding against float drift. */
function amountsMatch(expectedMajor, providerMinor) {
  return Math.round(expectedMajor * 100) === Math.round(providerMinor);
}
async function adminDb() {
  const { supabaseAdmin } = await import("./client.server-CkyqSFN_.mjs")
    .then((n) => n.t)
    .then((n) => n.t);
  return supabaseAdmin;
}
function orderState(order) {
  return isPaymentState(order.status) ? order.status : "UNKNOWN";
}
async function loadOrderByProviderOrderId(db, providerOrderId) {
  const { data } = await db
    .from("payment_orders")
    .select("*")
    .eq("provider", PROVIDER)
    .eq("provider_order_id", providerOrderId)
    .maybeSingle();
  return data ?? null;
}
/** Apply a state change through the machine. Out-of-order moves are ignored. */
async function applyOrderState(db, order, next, patch = {}) {
  const current = orderState(order);
  const result = tryTransition(current, next);
  if (!result.ok)
    return {
      applied: false,
      state: current,
      reason: result.reason,
    };
  const { error } = await db
    .from("payment_orders")
    .update({
      status: result.state,
      ...patch,
    })
    .eq("id", order.id);
  if (error) throw new Error(error.message);
  order.status = result.state;
  return {
    applied: true,
    state: result.state,
  };
}
/** Insert or update the attempt row for one provider payment id. */
async function upsertAttempt(db, order, input) {
  if (input.providerPaymentId) {
    const { data: existing } = await db
      .from("payment_attempts")
      .select("id, status")
      .eq("provider", PROVIDER)
      .eq("provider_payment_id", input.providerPaymentId)
      .maybeSingle();
    if (existing) {
      const current = isPaymentState(existing.status) ? existing.status : "UNKNOWN";
      const next = tryTransition(current, input.status);
      await db
        .from("payment_attempts")
        .update({
          status: next.ok ? next.state : current,
          method: input.method ?? null,
          failure_code: input.failureCode ?? null,
          failure_message: input.failureMessage ?? null,
        })
        .eq("id", existing.id);
      return;
    }
  }
  await db.from("payment_attempts").insert({
    payment_order_id: order.id,
    user_id: order.user_id,
    provider: PROVIDER,
    provider_payment_id: input.providerPaymentId,
    status: input.status,
    method: input.method ?? null,
    amount: order.amount,
    currency: order.currency,
    failure_code: input.failureCode ?? null,
    failure_message: input.failureMessage ?? null,
  });
}
async function audit(db, userId, action, entityId, metadata = {}) {
  const { error } = await db.from("audit_logs").insert({
    user_id: userId,
    actor_type: "system",
    action,
    entity_type: "payment_order",
    entity_id: entityId,
    metadata,
  });
  if (error) console.error("[payment audit]", action, error.message);
}
/**
 * Payment notifications go through the shared preference-aware writer, so a
 * user who switched payment confirmations off never receives one, and a
 * replayed webhook never produces a second row.
 */
async function notify(db, userId, input) {
  const { notifyUser } = await import("./notify.server-BHbzFEJp.mjs");
  await notifyUser(
    db,
    userId,
    {
      type: input.type,
      title: input.title,
      body: input.body,
      dedupeKey: input.dedupeKey,
      billId: input.billId ?? null,
      transactionId: input.transactionId ?? null,
    },
    {
      channel: "payment_confirmations",
      schedule: "notify_payment_recorded",
    },
  );
}
/**
 * The ONLY path that marks a bill instalment paid.
 *
 * Requires a provider-confirmed captured payment whose amount and currency
 * match the authoritative order. Idempotent: a duplicate call (retry, replayed
 * webhook, reconciliation after the webhook) creates no second transaction —
 * a unique index on `transactions.bill_occurrence_id` is the backstop.
 */
async function settleCapturedPayment(db, order, payment) {
  if (!amountsMatch(Number(order.amount), Number(payment.amount))) {
    await applyOrderState(db, order, "UNKNOWN", {
      failure_code: "AMOUNT_MISMATCH",
      failure_message: "Provider amount does not match the bill instalment amount.",
    });
    await audit(db, order.user_id, "payment.amount_mismatch", order.id, {
      expected: order.amount,
      provider_minor: payment.amount,
    });
    return {
      state: "UNKNOWN",
      settled: false,
      duplicate: false,
      message: "AMOUNT_MISMATCH",
    };
  }
  if (payment.currency && payment.currency !== order.currency) {
    await applyOrderState(db, order, "UNKNOWN", {
      failure_code: "CURRENCY_MISMATCH",
      failure_message: "Provider currency does not match the payment order.",
    });
    return {
      state: "UNKNOWN",
      settled: false,
      duplicate: false,
      message: "CURRENCY_MISMATCH",
    };
  }
  await upsertAttempt(db, order, {
    providerPaymentId: payment.id,
    status: "CAPTURED",
    method: payment.method ?? null,
  });
  if (order.status === "CAPTURED" && order.transaction_id)
    return {
      state: "CAPTURED",
      settled: true,
      duplicate: true,
    };
  const { data: occurrence, error: occError } = await db
    .from("bill_occurrences")
    .select("*, bill:bills(title, category)")
    .eq("id", order.bill_occurrence_id)
    .maybeSingle();
  if (occError) throw new Error(occError.message);
  if (!occurrence) throw new Error("Bill instalment no longer exists.");
  const bill = occurrence.bill ?? null;
  const paidOn = /* @__PURE__ */ new Date().toISOString();
  let transactionId = null;
  const baseSettlePayload = {
    user_id: order.user_id,
    type: "bill_payment",
    amount: Number(order.amount),
    category: bill?.category ?? "general",
    description: bill?.title ?? "Bill payment",
    date: paidOn.slice(0, 10),
    payment_method: payment.method ?? "upi",
    external_reference: payment.id,
    bill_occurrence_id: order.bill_occurrence_id,
    notes: `${PROVIDER}:${payment.id}`,
  };
  let { data: txn, error: txnError } = await db
    .from("transactions")
    .insert({
      ...baseSettlePayload,
      status: "settled",
    })
    .select("id")
    .single();
  if (txnError && (txnError.code === "23514" || /check constraint/i.test(txnError.message))) {
    const fallback = await db
      .from("transactions")
      .insert({
        ...baseSettlePayload,
        status: "completed",
      })
      .select("id")
      .single();
    txn = fallback.data;
    txnError = fallback.error;
  }
  let duplicate = false;
  if (txnError) {
    if (!/duplicate key|unique constraint/i.test(txnError.message))
      throw new Error(txnError.message);
    duplicate = true;
    const { data: existing } = await db
      .from("transactions")
      .select("id")
      .eq("bill_occurrence_id", order.bill_occurrence_id)
      .eq("type", "bill_payment")
      .maybeSingle();
    transactionId = existing?.id ?? null;
  } else if (txn) transactionId = txn.id;
  const { error: occUpdateError } = await db
    .from("bill_occurrences")
    .update({
      status: "paid",
      actual_amount: Number(order.amount),
      paid_at: paidOn,
      transaction_id: transactionId,
    })
    .eq("id", order.bill_occurrence_id);
  if (occUpdateError) {
    if (!duplicate && transactionId) await db.from("transactions").delete().eq("id", transactionId);
    throw new Error(occUpdateError.message);
  }
  await applyOrderState(db, order, "CAPTURED", {
    captured_at: paidOn,
    transaction_id: transactionId,
    failure_code: null,
    failure_message: null,
  });
  await audit(db, order.user_id, "payment.captured", order.id, {
    provider_payment_id: payment.id,
    amount: order.amount,
    duplicate,
  });
  await notify(db, order.user_id, {
    type: "payment_success",
    title: "Payment successful",
    body: `${bill?.title ?? "Your bill"} — ${order.currency} ${Number(order.amount).toFixed(2)} paid.`,
    dedupeKey: `payment_captured:${order.id}`,
    transactionId,
  });
  return {
    state: "CAPTURED",
    settled: true,
    duplicate,
  };
}
/** Record a provider-reported failure. The instalment stays unpaid. */
async function recordFailure(db, order, payment, state) {
  await upsertAttempt(db, order, {
    providerPaymentId: payment.id ?? null,
    status: state,
    method: payment.method ?? null,
    failureCode: payment.error_code ?? state,
    failureMessage: payment.error_description ?? null,
  });
  const applied = await applyOrderState(db, order, state, {
    failure_code: payment.error_code ?? state,
    failure_message: payment.error_description ?? null,
  });
  await audit(db, order.user_id, `payment.${state.toLowerCase()}`, order.id, {
    provider_payment_id: payment.id ?? null,
  });
  await notify(db, order.user_id, {
    type: "payment_failed",
    title: state === "FAILED" ? "Payment failed" : `Payment ${state.toLowerCase()}`,
    body:
      payment.error_description ??
      `Your payment of ${order.currency} ${Number(order.amount).toFixed(2)} did not go through. The bill is still unpaid.`,
    dedupeKey: `payment_${state.toLowerCase()}:${order.id}:${payment.id ?? "none"}`,
  });
  return {
    state: applied.state,
    settled: false,
    duplicate: !applied.applied,
  };
}
/** Record a refund against a captured payment and reverse it in the ledger. */
async function recordRefund(db, order, input) {
  const refundedMajor = Math.round(input.refundedMinor) / 100;
  if (Number(order.refunded_amount) >= refundedMajor)
    return {
      state: orderState(order),
      settled: false,
      duplicate: true,
    };
  const delta = refundedMajor - Number(order.refunded_amount);
  const full = refundedMajor >= Number(order.amount);
  const baseRefundPayload = {
    user_id: order.user_id,
    type: "refund",
    amount: delta,
    category: "refund",
    description: "Bill payment refund",
    date: /* @__PURE__ */ new Date().toISOString().slice(0, 10),
    payment_method: "upi",
    external_reference: input.refundId,
    client_request_id: `refund:${input.refundId}`,
    notes: `${PROVIDER}:refund:${input.refundId}`,
  };
  let { error: refundTxnError } = await db.from("transactions").insert({
    ...baseRefundPayload,
    status: "settled",
  });
  if (
    refundTxnError &&
    (refundTxnError.code === "23514" || /check constraint/i.test(refundTxnError.message))
  )
    refundTxnError = (
      await db.from("transactions").insert({
        ...baseRefundPayload,
        status: "completed",
      })
    ).error;
  if (refundTxnError && !/duplicate key/i.test(refundTxnError.message))
    throw new Error(refundTxnError.message);
  await applyOrderState(db, order, full ? "REFUNDED" : orderState(order), {
    refunded_amount: refundedMajor,
  });
  if (full)
    await db
      .from("bill_occurrences")
      .update({
        status: "pending",
        paid_at: null,
        actual_amount: null,
        transaction_id: null,
      })
      .eq("id", order.bill_occurrence_id);
  await audit(db, order.user_id, "payment.refunded", order.id, {
    refund_id: input.refundId,
    refunded_amount: refundedMajor,
    full,
  });
  return {
    state: full ? "REFUNDED" : orderState(order),
    settled: false,
    duplicate: false,
  };
}
//#endregion
export {
  adminDb,
  applyOrderState,
  loadOrderByProviderOrderId,
  recordFailure,
  recordRefund,
  settleCapturedPayment,
};
