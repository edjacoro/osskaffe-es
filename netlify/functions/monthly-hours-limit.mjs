import { requireSession, response, updateState } from "./_shared.mjs";

export function applyMonthlyHoursLimit(current, body = {}) {
  const { employeeId, month, enabled, contract, extra } = body;
  if (!(current?.employees || []).some((employee) => employee.id === employeeId)) {
    throw new Error("El empleado no existe.");
  }
  if (typeof month !== "string" || !/^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(month)
      || typeof enabled !== "boolean"
      || ![contract, extra, contract + extra].every((value) => Number.isFinite(value) && value >= 0)) {
    throw new Error("Indicá un mes válido y horas no negativas.");
  }
  const history = current.monthlyHoursLimits || {};
  return {
    ...current,
    monthlyHoursLimits: {
      ...history,
      [employeeId]: { ...(history[employeeId] || {}), [month]: { enabled, contract, extra } },
    },
  };
}

export default async (request) => {
  const session = requireSession(request, "admin");
  if (session instanceof Response) return session;
  if (request.method !== "PUT") return response({ ok: false }, 405);
  let body;
  try {
    body = await request.json();
  } catch {
    return response({ ok: false, error: "Solicitud inválida." }, 400);
  }
  try {
    const state = await updateState((current) => {
      try {
        return applyMonthlyHoursLimit(current, body);
      } catch (error) {
        error.status = 400;
        throw error;
      }
    });
    return response({
      ok: true,
      record: state.monthlyHoursLimits[body.employeeId][body.month],
      revision: state._meta.revision,
    });
  } catch (error) {
    return response({ ok: false, error: error.status === 400 ? error.message : "No se pudo guardar el límite." },
      error.status || 503);
  }
};
