import { d as round2 } from "./money-CxWl_n6J.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/transactions-DhCcptUy.js
var TRANSACTION_TYPES = ["income", "expense", "bill_payment", "transfer", "refund", "adjustment"];
var TRANSACTION_STATUSES = ["settled", "completed", "pending", "failed", "cancelled", "reversed"];
/** Types a person can create by hand. `bill_payment` is written by the engine only. */
var MANUAL_TYPES = ["income", "expense", "transfer", "refund", "adjustment"];
var PAYMENT_METHODS = [
  "upi",
  "manual",
  "cash",
  "card",
  "netbanking",
  "wallet",
  "bank_transfer",
  "other",
];
/** Hard ceiling for a single export so a request can never exhaust memory. */
var EXPORT_ROW_LIMIT = 5e3;
/**
 * The direction a row moves money in the ledger:
 *  +1 money in, -1 money out, 0 neutral (transfers never change net worth).
 */
function direction(type, amount = 1) {
  switch (type) {
    case "income":
    case "refund":
      return 1;
    case "expense":
    case "bill_payment":
      return -1;
    case "adjustment":
      return amount < 0 ? -1 : 1;
    default:
      return 0;
  }
}
/** Amount with its ledger sign applied (transfers stay unsigned). */
function signedAmount(row) {
  const amount = Number(row.amount);
  return round2(direction(row.type, amount) * Math.abs(amount));
}
/** The offsetting row type used when reversing `row`. */
function reversalTypeFor(row) {
  return row.type === "expense" || row.type === "bill_payment" ? "refund" : "adjustment";
}
var EXPORT_HEADERS = [
  "date",
  "description",
  "amount",
  "signed_amount",
  "currency",
  "type",
  "category",
  "status",
  "payment_method",
  "reference",
  "related_bill",
  "notes",
  "created_at",
];
/** One export record — never includes ids, tokens or provider secrets. */
function toExportRow(row) {
  return [
    row.date,
    row.description ?? "",
    round2(Math.abs(Number(row.amount))),
    signedAmount(row),
    row.currency ?? "INR",
    row.type,
    row.category,
    row.status,
    row.payment_method ?? "",
    row.external_reference ?? "",
    row.bill_title ?? "",
    row.notes ?? "",
    row.created_at ?? "",
  ];
}
function escapeCell(value) {
  return `"${(value === null || value === void 0 ? "" : String(value)).replace(/"/g, '""')}"`;
}
/** RFC-4180 style CSV of real ledger rows. */
function toLedgerCsv(rows) {
  return [[...EXPORT_HEADERS], ...rows.map(toExportRow)]
    .map((row) => row.map(escapeCell).join(","))
    .join("\r\n");
}
/** JSON export payload with the same safe field set as the CSV. */
function toLedgerJson(rows) {
  const records = rows.map((row) => {
    const values = toExportRow(row);
    return Object.fromEntries(EXPORT_HEADERS.map((header, i) => [header, values[i]]));
  });
  return JSON.stringify(
    {
      exported_at: /* @__PURE__ */ new Date().toISOString(),
      count: records.length,
      transactions: records,
    },
    null,
    2,
  );
}
//#endregion
export {
  TRANSACTION_TYPES as a,
  toLedgerJson as c,
  TRANSACTION_STATUSES as i,
  MANUAL_TYPES as n,
  reversalTypeFor as o,
  PAYMENT_METHODS as r,
  toLedgerCsv as s,
  EXPORT_ROW_LIMIT as t,
};
