import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import endpoint, { applyMonthlyHoursLimit } from "../netlify/functions/monthly-hours-limit.mjs";
import { createSessionCookie, employeeState, mergeAdminState, mergeEmployeeState, visitorState } from "../netlify/functions/_shared.mjs";
import "../app-alerts.js";

const { limitFor, createSession } = globalThis.OssAlerts;
const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const employee = { id: "a", label: "Empleado A" };
const second = { id: "b", label: "Empleado B" };
const contracts = { a: { payrollMonthlyHours: 100 } };
const initial = { employees: [employee, second], contracts };
const december = { employeeId: "a", month: "2026-12", enabled: true, contract: 120, extra: 20 };
let saved = applyMonthlyHoursLimit(initial, december);
saved = applyMonthlyHoursLimit(saved, { ...december, employeeId: "b" });
saved = applyMonthlyHoursLimit(saved, { ...december, month: "2027-01", contract: 130.5, extra: 0 });
const history = JSON.parse(JSON.stringify(saved)).monthlyHoursLimits;
assert.equal(limitFor(history, "a", "2026-11").enabled, false);
assert.equal(limitFor(history, "a", "2026-12").contract, 120);
assert.equal(limitFor(history, "a", "2027-02").contract, 130.5);
assert.equal(saved.contracts, contracts);
assert.throws(() => applyMonthlyHoursLimit(saved, { ...december, extra: -1 }));
assert.throws(() => applyMonthlyHoursLimit(saved, { ...december, contract: "120" }));
assert.throws(() => applyMonthlyHoursLimit(saved, { ...december, month: "2026-13" }));
assert.equal(mergeAdminState(saved, { ...saved, monthlyHoursLimits: {} }).monthlyHoursLimits, saved.monthlyHoursLimits);
assert.equal(mergeEmployeeState(saved, { monthlyHoursLimits: {} }, "a").monthlyHoursLimits, saved.monthlyHoursLimits);
assert.equal(JSON.parse(JSON.stringify(employeeState(saved, "a"))).monthlyHoursLimits, undefined);
assert.equal(JSON.parse(JSON.stringify(visitorState(saved))).monthlyHoursLimits, undefined);

for (const role of ["employee", "visitor", "admin"]) {
  const cookie = createSessionCookie(role, "a").split(";")[0];
  const request = new Request("https://example.test/api/monthly-hours-limit", {
    method: role === "admin" ? "GET" : "PUT", headers: { cookie },
  });
  assert.equal((await endpoint(request)).status, role === "admin" ? 405 : 401);
}

// Run the actual legend renderer with deterministic shifts supplied by the grid.
let assigned = { a: 130, b: 130 };
let period = "2026-12";
let currentAlerts;
const legend = {};
const context = vm.createContext({
  OssAlerts: globalThis.OssAlerts, state: { monthlyHoursLimits: history }, appRole: "admin",
  activeLocationId: "madrid", activeMonth: {}, els: { employeeLegend: legend },
  getHiddenGridEmployees: () => new Set(), getMonthDays: () => [0], toDateInput: String,
  monthInputValue: () => period, getEmployeesForMonth: () =>
    context.activeLocationId === "madrid" ? [employee, second] : [],
  getShiftsForDate: () => Object.entries(assigned).map(([employeeId, end]) => ({ employeeId, start: 0, end })),
  escapeHtml: String, formatHours: String, hoursAlertValue: String,
  renderMonthlyHoursWarning: () => { currentAlerts = vm.runInContext("monthlyHoursAlerts", context); },
});
vm.runInContext("let monthlyHoursAlerts = [];", context);
vm.runInContext(app.slice(app.indexOf("function renderLegend()"), app.indexOf("function getHiddenGridEmployees")), context);
const render = () => vm.runInContext("renderLegend()", context);
render();
assert.equal(currentAlerts.length, 0);
assigned.a = 140;
render();
assert.equal(currentAlerts.length, 0);
assigned.a = 140.5;
render();
assert.equal(currentAlerts[0].excess, 0.5);
assigned = { a: 148, b: 152 };
render();
assert.equal(currentAlerts.length, 2);
assert.equal(currentAlerts[0].excess, 8);
assert.match(legend.innerHTML, /data-hours-warning/);
const session = createSession();
const scope = "madrid:2026-12";
assert.equal(session.evaluate(scope, currentAlerts).filter((alert) => !alert.seen).length, 2);
session.acknowledge(scope, currentAlerts);
assert.ok(session.evaluate(scope, currentAlerts).every((alert) => alert.seen));
assert.ok(createSession().evaluate(scope, currentAlerts).every((alert) => !alert.seen));
assigned.a = 149;
render();
assert.equal(session.evaluate(scope, currentAlerts)[0].seen, false);
assigned = { a: 140, b: 140 };
render();
assert.doesNotMatch(legend.innerHTML, /data-hours-warning/);
assert.equal(session.evaluate(scope, currentAlerts).length, 0);
assigned.a = 148;
render();
assert.equal(session.evaluate(scope, currentAlerts)[0].seen, false);
session.reset();
assert.equal(session.evaluate(scope, currentAlerts)[0].seen, false);
period = "2027-01";
render();
assert.equal(currentAlerts[0].permitted, 130.5);
period = "2026-11";
render();
assert.equal(currentAlerts.length, 0);
period = "2026-12";
context.activeLocationId = "barcelona";
render();
assert.equal(currentAlerts.length, 0);
context.activeLocationId = "madrid";
context.appRole = "visitor";
render();
assert.equal(currentAlerts.length, 0);
context.appRole = "admin";
context.state.monthlyHoursLimits = applyMonthlyHoursLimit(saved, { ...december, enabled: false }).monthlyHoursLimits;
render();
assert.equal(currentAlerts.length, 0);
console.log("Alertas mensuales: umbrales, grilla, sesión, historial, serialización, permisos y nómina verificados.");
