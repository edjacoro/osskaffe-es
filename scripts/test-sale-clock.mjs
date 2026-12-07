import assert from "node:assert/strict";
import "../app-sale-clock.js";
import { mergeBistroSaleDetail, selectBistroSalesForRange, fullBistroSalesMonths } from "../netlify/functions/_shared.mjs";
const { saleClock, splitByHour } = OssSaleClock;
const known = { time: "09:32", total: 2 };
const midnight = { time: 0 };
const recovered = { time: "", rawDate: "30-11-2026 14:37:59", total: 5 };
const unknown = { time: "", rawDate: "30-11-2026", total: 4 };
const summary = { _isSummary: true, time: "08:30", total: 3, count: 2 };
assert.deepEqual(saleClock(recovered), {hour: 14, time: "14:37:59"});
assert.equal(saleClock(midnight).hour, 0);
assert.equal(saleClock({ time: "3:22 PM" }).hour, 15);
for (const time of ["", "30-11-2026", "2026-12-01", "08:99", "mal 09", "24:15", "09:10:90"]) {
  assert.equal(saleClock({ time }), null, time);
}
assert.equal(saleClock({ hour: "08:41" }).hour, 8);
assert.deepEqual(splitByHour([known, midnight, recovered, unknown, summary], 8, 20, "hour"),
  { matching: [known, recovered], unknown: [unknown, summary] });
assert.deepEqual(splitByHour([known, midnight, unknown, summary], 0, 23, "day"),
  { matching: [known, midnight, unknown, summary], unknown: [] });
assert.deepEqual(splitByHour([known, unknown], 8, 20, "product"),
  { matching: [known], unknown: [unknown] });
assert.equal(mergeBistroSaleDetail(unknown, known).time, "09:32");
assert.equal(mergeBistroSaleDetail(recovered, known).time, "14:37:59");
console.log("Horas reales, registros sin hora y sincronización comprobados.");

const monthFrom = "2026-11-01";
const monthUntil = "2026-12-01";
const entry = { id: "t1", date: "2026-11-30", time: "16:30", locationId: "barcelona" };
const repeated = { ...entry, time: "" };
const outside = { ...entry, date: "2026-12-01" };
const otherDay = { ...entry, date: "2026-11-15" };
assert.deepEqual(selectBistroSalesForRange([entry, repeated, outside, otherDay], monthFrom, monthUntil)
  .map(sale => [sale.date, sale.time]), [["2026-11-30", "16:30"], ["2026-11-15", "16:30"]]);
assert.deepEqual(fullBistroSalesMonths("2026-10-29", "2026-12-03"), ["2026-11"]);
assert.deepEqual(fullBistroSalesMonths("2026-11-30", "2026-12-01"), []);
