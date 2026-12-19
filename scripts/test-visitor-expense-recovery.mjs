import assert from "node:assert/strict";
import fs from "node:fs";
import { visitorState } from "../netlify/functions/_shared.mjs";
const date = new Date("2026-12-14T23:15:00Z");
const view = visitorState({
  sales: [{ date: "2026-12-15", total: 15.2, locationId: "barcelona" },
    { date: "2026-12-15", total: 20, locationId: "madrid" },
    { date: "2026-12-14", total: 8, locationId: "barcelona" }],
  expenses: [{ id: "private" }], employees: [{ id: "private" }],
}, date);
assert.deepEqual(view.visitorDaily, { locationId: "barcelona", date: "2026-12-15", total: 15.2 });
assert.equal(view.visitorHomeMadridSales["2026-12-15"], 20);
assert.equal(view.sales.length, 2);
assert.deepEqual(view.expenses, []);
assert.deepEqual(view.employees, []);
assert.equal(view.pastryProposals, undefined);
const app = fs.readFileSync(new URL("../app.js", import.meta.url), "utf8");
const localStorage = { setItem(){}, getItem(){ return null; } };
const guard = new Function("localStorage", app.slice(app.indexOf("const EXPENSE_RECEIPTS_KEY"), app.indexOf("function renderExpenseRecoveryWarning"))
  + "return { getExpenseReceipts, protectConfirmedExpenses, missing: () => [...unconfirmedExpenseIds] };")(localStorage);
guard.getExpenseReceipts().one = { expense: { id: "one", amount: 32 }, checkedAt: Date.now() };
const missing = { expenses: [] };
guard.protectConfirmedExpenses(missing);
assert.deepEqual(missing.expenses, [{ id: "one", amount: 32 }]);
assert.deepEqual(guard.missing(), ["one"]);
const present = { expenses: [{ id: "one", amount: 34 }] };
guard.protectConfirmedExpenses(present);
assert.deepEqual(present.expenses, [{ id: "one", amount: 34 }]);
assert.deepEqual(guard.missing(), []);
const deleted = { expenses: [], expenseDeletionTombstones: { one: "2026-12-15" } };
guard.protectConfirmedExpenses(deleted);
assert.deepEqual(deleted.expenses, []);
assert.equal(guard.getExpenseReceipts().one, undefined);
console.log("OK: facturación de visita y detección de gastos ausentes.");
