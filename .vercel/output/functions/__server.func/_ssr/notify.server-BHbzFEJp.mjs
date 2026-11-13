import { DEFAULT_CHANNELS, DEFAULT_SCHEDULE, isDuplicateKey } from "./scheduler-C4t2BF6r.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notify.server-BHbzFEJp.js
/** Insert a draft. Returns false when it already existed. */
async function insertDraft(db, userId, draft) {
  const { error } = await db.from("notifications").insert({
    user_id: userId,
    type: draft.type,
    title: draft.title,
    body: draft.body,
    dedupe_key: draft.dedupeKey,
    related_bill_id: draft.billId ?? null,
    related_transaction_id: draft.transactionId ?? null,
    related_budget_id: draft.budgetId ?? null,
  });
  if (!error) return true;
  if (isDuplicateKey(error)) return false;
  throw new Error(error.message);
}
/**
 * Create a notification for an event that just happened, honouring the user's
 * preferences. Never throws into the caller's flow: a failed notification must
 * not roll back a settled payment.
 */
async function notifyUser(db, userId, draft, gate = {}) {
  try {
    const [{ data: prefs }, { data: settings }] = await Promise.all([
      db.from("notification_preferences").select("*").eq("user_id", userId).maybeSingle(),
      db.from("user_settings").select("*").eq("user_id", userId).maybeSingle(),
    ]);
    if (gate.channel) {
      if (!(prefs?.[gate.channel] ?? DEFAULT_CHANNELS[gate.channel]))
        return {
          delivered: false,
          reason: "channel_off",
        };
    }
    if (gate.schedule) {
      if (!(settings?.[gate.schedule] ?? DEFAULT_SCHEDULE[gate.schedule]))
        return {
          delivered: false,
          reason: "schedule_off",
        };
    }
    return {
      delivered: true,
      duplicate: !(await insertDraft(db, userId, draft)),
    };
  } catch (error) {
    console.error("[notify] failed", draft.type, error instanceof Error ? error.message : error);
    return {
      delivered: false,
      reason: "error",
    };
  }
}
//#endregion
export { insertDraft, notifyUser };
