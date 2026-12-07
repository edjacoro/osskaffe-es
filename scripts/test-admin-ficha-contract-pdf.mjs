import assert from "node:assert/strict";
import { updateAdminFichaState } from "../netlify/functions/_team.mjs";
import "../app-contract-pdf.js";

const initial = {
  employees: [{ id: "a", label: "En grilla", preferredName: "En grilla", locationId: "madrid", active: false }],
  profiles: { a: { fullName: "Nombre anterior", notesLegacy: "Conservar", payrollRegistered: true } },
  contracts: { a: { hourlyRate: 23 } },
  baseSchedules: { a: { mode: "weekly", versions: [{ effectiveFrom: "2026-01-01" }] } },
};
const state = updateAdminFichaState(initial, {
  employeeId: "a",
  profile: { fullName: "Persona de Prueba", preferredName: "En grilla", payrollRegistered: false, phone: "", adminNotes: "revisado" },
  contract: { hourlyRate: 0 },
});
assert.equal(state.profiles.a.fullName, "Persona de Prueba");
assert.equal(state.profiles.a.payrollRegistered, false);
assert.equal(state.profiles.a.phone, "");
assert.equal(state.profiles.a.adminNotes, "revisado");
assert.equal(state.profiles.a.notesLegacy, "Conservar");
assert.equal(state.profiles.a.adminFichaSaved, true);
assert.equal(state.employees[0].label, "En grilla");
assert.equal(state.employees[0].active, false);
assert.strictEqual(state.contracts, initial.contracts);
assert.strictEqual(state.baseSchedules, initial.baseSchedules);
assert.equal(updateAdminFichaState(state, { employeeId: "a", profile: { preferredName: "" } }).employees[0].preferredName, "");
assert.throws(() => updateAdminFichaState({ ...initial, deletedTeamIds: ["a"] }, { employeeId: "a", profile: {} }));
const example = [
  "Nombre completo: Persona de Prueba", "Nombre en Grilla: Ignorar",
  "DNI / NIE: 12345678Z", "Correo electrónico: ejemplo@example.test",
  "Fecha de inicio: 01/12/2026", "Teléfono de emergencia: 600 987 654",
  "Teléfono del trabajador: 600 123 456", "Tipo de contrato: Indefinido",
  "Sucursal: Madrid", "Alta en nómina: No", "Área: Pastelería",
].join("\n");
assert.deepEqual(OssContractPdf.extract(example), {
  fullName: "Persona de Prueba", phone: "600 123 456", email: "ejemplo@example.test", dni: "12345678Z",
  area: "Pastelería", locationId: "madrid", contractType: "Indefinido", startDate: "2026-12-01",
  emergencyPhone: "600 987 654", payrollRegistered: false,
});
assert.deepEqual(OssContractPdf.extract("DNI: 12345678Z\nDNI: 12345679S\nFecha inicio: 31/02/2026"), {});
console.log("OK: edición de ficha independiente de nómina y extracción de campos de contrato.");
