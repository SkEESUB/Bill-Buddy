//#region node_modules/.nitro/vite/services/ssr/assets/transactions.server-Dol86nvk.js
var SELECT_COLUMNS =
  "id, type, status, amount, currency, category, description, notes, date, payment_method, external_reference, bill_occurrence_id, reversal_of, reversed_by, source, created_at, updated_at";
/** Escape PostgREST `or()` special characters in a user-supplied search term. */
function safeTerm(term) {
  return term
    .replace(/[,()\\]/g, " ")
    .replace(/%/g, "")
    .trim();
}
/**
 * Build the filtered ledger query for one user. Every filter is applied in the
 * database — the browser never receives rows it is not allowed to see and
 * never filters a full history locally.
 */
function ledgerQuery(db, userId, filters, count = false) {
  let query = db
    .from("transactions")
    .select(SELECT_COLUMNS, count ? { count: "exact" } : void 0)
    .eq("user_id", userId);
  if (filters.type && filters.type !== "all") query = query.eq("type", filters.type);
  if (filters.status && filters.status !== "all") query = query.eq("status", filters.status);
  if (filters.category && filters.category !== "all")
    query = query.eq("category", filters.category);
  if (filters.payment_method && filters.payment_method !== "all")
    query = query.eq("payment_method", filters.payment_method);
  if (filters.from) query = query.gte("date", filters.from);
  if (filters.to) query = query.lte("date", filters.to);
  const term = safeTerm(filters.search ?? "");
  if (term)
    query = query.or(
      [
        `description.ilike.*${term}*`,
        `category.ilike.*${term}*`,
        `notes.ilike.*${term}*`,
        `external_reference.ilike.*${term}*`,
      ].join(","),
    );
  return query.order("date", { ascending: false }).order("created_at", { ascending: false });
}
/** Bill titles for a set of occurrence ids, used by detail views and exports. */
async function billTitlesForOccurrences(db, userId, occurrenceIds) {
  const ids = [...new Set(occurrenceIds.filter(Boolean))];
  if (ids.length === 0) return /* @__PURE__ */ new Map();
  const { data, error } = await db
    .from("bill_occurrences")
    .select("id, bill:bills(title)")
    .eq("user_id", userId)
    .in("id", ids);
  if (error) throw new Error(error.message);
  const map = /* @__PURE__ */ new Map();
  for (const row of data ?? []) if (row.bill?.title) map.set(row.id, row.bill.title);
  return map;
}
//#endregion
export { billTitlesForOccurrences, ledgerQuery };
