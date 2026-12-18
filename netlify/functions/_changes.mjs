import { normalizeLocationId } from "./_shared.mjs";

function validId(value) {
  return /^[a-z0-9_-]{1,80}$/i.test(String(value || ""));
}

function validDateKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function validTime(value) {
  return typeof value === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function normalizedText(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function employeeLocation(current, employeeId, fallback = "barcelona") {
  const employee = (current?.employees || []).find((item) => item.id === employeeId);
  return normalizeLocationId(employee?.locationId || fallback);
}

function cleanChange(current, input = {}, session = {}) {
  const employeeId = session.role === "employee"
    ? String(session.employeeId || "")
    : String(input.employeeId || "");
  if (!validId(input.id) || !validId(employeeId)) throw new Error("Solicitud invalida.");
  if (!(current?.employees || []).some((employee) => employee.id === employeeId)) {
    throw new Error("El empleado no existe.");
  }

  const date = String(input.date || "");
  const endDate = String(input.endDate || date);
  if (!validDateKey(date) || !validDateKey(endDate) || endDate < date) {
    throw new Error("El intervalo de fechas es invalido.");
  }

  const reason = String(input.reason || "Otro").trim().slice(0, 80);
  const normalizedReason = normalizedText(reason);
  const fullDay = input.fullDay === true || ["vacaciones", "licencia"].includes(normalizedReason);
  const action = fullDay
    ? "absence"
    : normalizedReason === "extra"
      ? "extra"
      : ["absence", "replace", "extra"].includes(input.action)
        ? input.action
        : "absence";
  const start = fullDay ? "00:00" : String(input.start || "");
  const end = fullDay ? "23:59" : String(input.end || "");
  if (!validTime(start) || !validTime(end) || (!fullDay && start >= end)) {
    throw new Error("El horario de la solicitud es invalido.");
  }

  let replacementEmployeeId = action === "replace" ? String(input.replacementEmployeeId || "") : "";
  if (replacementEmployeeId && !(current?.employees || []).some((employee) => employee.id === replacementEmployeeId)) {
    replacementEmployeeId = "";
  }

  const approvedByAdmin = session.role === "admin";
  return {
    id: String(input.id),
    locationId: employeeLocation(current, employeeId, input.locationId),
    date,
    endDate,
    employeeId,
    replacementEmployeeId,
    reason,
    action,
    start,
    end,
    fullDay,
    ...(session.role === "admin" && input.exactShift === true ? { exactShift: true } : {}),
    note: String(input.note || "").trim().slice(0, 500),
    status: approvedByAdmin ? "approved" : "pending",
    createdAt: String(input.createdAt || new Date().toISOString()),
    ...(approvedByAdmin ? {
      reviewedAt: String(input.reviewedAt || new Date().toISOString()),
      reviewedBy: "Administrador",
    } : {}),
  };
}

function endOfChange(change) {
  const end = change.endDate || change.dateEnd || change.dateTo || change.until;
  return validDateKey(end) ? end : change.date;
}

function assertAssignmentAvailable(changes, change) {
  const employeeId = change.action === "extra" ? change.employeeId
    : change.action === "replace" ? change.replacementEmployeeId : "";
  if (!employeeId) return;
  const onVacation = changes.some((existing) => existing.employeeId === employeeId
    && existing.status === "approved" && normalizedText(existing.reason) === "vacaciones"
    && existing.date <= endOfChange(change) && endOfChange(existing) >= change.date);
  if (onVacation) {
    throw Object.assign(new Error("La persona está de vacaciones en las fechas seleccionadas."), { status: 409 });
  }
}

function assertOriginalShiftUnchanged(changes, original) {
  if (!original) return;
  const { employeeId, date, signature } = original;
  if (!validId(employeeId) || !validDateKey(date) || typeof signature !== "string") {
    throw new Error("Referencia de turno invalida.");
  }
  const current = changes.filter((change) => change.status === "approved"
    && change.date <= date && endOfChange(change) >= date
    && (change.employeeId === employeeId || change.replacementEmployeeId === employeeId))
    .map((change) => change.id).sort().join("|");
  if (signature !== current) {
    throw Object.assign(new Error("Otra sesión cambió los turnos de esta persona ese día. Cerrá el editor y volvé a abrir el turno actualizado."), { status: 409 });
  }
}

export function applyChangeMutation(current, body = {}, session = {}) {
  const next = { ...(current || {}) };
  const changes = Array.isArray(current?.changes) ? [...current.changes] : [];
  if (body.action === "create") {
    const change = cleanChange(current, body.change, session);
    if (!changes.some((item) => item.id === change.id)) {
      if (change.status === "approved") assertAssignmentAvailable(changes, change);
      changes.push(change);
    }
    next.changes = changes;
    return next;
  }

  if (body.action === "batch-create") {
    if (session.role !== "admin") throw new Error("Solo un administrador puede editar turnos directamente.");
    const inputs = Array.isArray(body.changes) ? body.changes : [];
    if (!inputs.length || inputs.length > 12) throw new Error("El lote de cambios es invalido.");
    if (inputs.every((input) => changes.some((item) => item.id === input?.id))) return current;
    assertOriginalShiftUnchanged(changes, body.original);
    inputs.forEach((input) => {
      const change = cleanChange(current, input, session);
      if (!changes.some((item) => item.id === change.id)) {
        assertAssignmentAvailable(changes, change);
        changes.push({ ...change, batchId: String(inputs[0].id) });
      }
    });
    next.changes = changes;
    return next;
  }

  if (body.action === "cancel") {
    if (session.role !== "admin") throw new Error("Solo un administrador puede anular cambios.");
    if (!validId(body.id)) throw new Error("Solicitud invalida.");
    const selected = changes.find((change) => change.id === body.id);
    if (!selected) throw new Error("La solicitud ya no existe.");
    if (selected.status === "cancelled") return current;
    if (!["approved", "pending"].includes(selected.status)) {
      throw Object.assign(new Error("Este cambio ya no se puede anular."), { status: 409 });
    }
    const cancelledAt = new Date().toISOString();
    next.changes = changes.map((change) => {
      const sameChange = change.id === selected.id || (selected.batchId && change.batchId === selected.batchId);
      return sameChange && ["approved", "pending"].includes(change.status)
        ? { ...change, status: "cancelled", cancelledAt, cancelledBy: "Administrador" }
        : change;
    });
    return next;
  }

  if (body.action === "review") {
    if (session.role !== "admin") throw new Error("Solo un administrador puede aprobar cambios.");
    const id = String(body.id || "");
    const status = String(body.status || "");
    if (!validId(id) || !["approved", "rejected"].includes(status)) throw new Error("Revision invalida.");
    const index = changes.findIndex((change) => change.id === id);
    if (index < 0) throw new Error("La solicitud ya no existe.");
    if (changes[index].status === "cancelled") throw Object.assign(new Error("El cambio fue anulado."), { status: 409 });
    if (status === "approved") assertAssignmentAvailable(changes, changes[index]);
    changes[index] = {
      ...changes[index],
      status,
      reviewedAt: new Date().toISOString(),
      reviewedBy: "Administrador",
    };
    next.changes = changes;
    return next;
  }

  throw new Error("Accion invalida.");
}
