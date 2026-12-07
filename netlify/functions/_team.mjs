const LOCATION_IDS = ["barcelona", "madrid"];

export const DEFAULT_TEAM = [
  { id: "chelo", label: "Chelo", role: "Encargado", color: "#416877", active: true, canLogin: true, locationId: "barcelona" },
  { id: "sebastian", label: "Sebastian", role: "Barista", color: "#2d4f5c", active: true, canLogin: true, locationId: "barcelona" },
  { id: "third", label: "Paloma", role: "Barista", color: "#c46d47", active: true, canLogin: true, locationId: "barcelona" },
  { id: "bonnie", label: "Bonnie", role: "Barista", color: "#6f7f46", active: true, canLogin: true, locationId: "madrid" },
  { id: "micaela", label: "Micaela", role: "Encargada", color: "#8d5a73", active: true, canLogin: true, locationId: "madrid" },
  { id: "perla", label: "Perla", role: "Barista", color: "#547f87", active: true, canLogin: true, locationId: "madrid" },
  { id: "guillermo", label: "Guillermina", role: "Barista", color: "#9a7041", active: true, canLogin: true, locationId: "madrid" },
  { id: "mechi", label: "Mechi", role: "Pastelera", color: "#ff942f", active: true, canLogin: true, activeFrom: "2026-08-31", locationId: "madrid" },
];

function normalizeLocationId(value) {
  return LOCATION_IDS.includes(value) ? value : "barcelona";
}

function validEmployeeId(value) {
  return /^[a-z0-9_-]{1,40}$/i.test(String(value || ""));
}

function validDateKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function cleanEmployee(input = {}, existing = {}) {
  const id = String(input.id || existing.id || "").trim();
  const label = String(input.label || existing.label || "").trim().slice(0, 80);
  const role = String(input.role || existing.role || "Barista").trim().slice(0, 80);
  const preferredName = String(input.preferredName ?? existing.preferredName ?? "").trim().slice(0, 80);
  const color = /^#[0-9a-f]{6}$/i.test(String(input.color || ""))
    ? String(input.color).toLowerCase()
    : existing.color || "#416877";
  const activeFrom = Object.hasOwn(input, "activeFrom")
    ? (validDateKey(input.activeFrom) ? input.activeFrom : null)
    : (validDateKey(existing.activeFrom) ? existing.activeFrom : null);
  const inactiveFrom = Object.hasOwn(input, "inactiveFrom")
    ? (validDateKey(input.inactiveFrom) ? input.inactiveFrom : null)
    : (validDateKey(existing.inactiveFrom) ? existing.inactiveFrom : null);

  return {
    ...existing,
    id,
    label,
    preferredName,
    role,
    color,
    locationId: normalizeLocationId(input.locationId || existing.locationId),
    active: typeof input.active === "boolean" ? input.active : existing.active !== false,
    canLogin: typeof input.canLogin === "boolean" ? input.canLogin : existing.canLogin !== false,
    system: input.system === true || existing.system === true,
    testEmployee: existing.id ? existing.testEmployee === true : input.testEmployee === true,
    activeFrom,
    inactiveFrom,
  };
}

function cleanNestedRecord(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const clean = JSON.parse(JSON.stringify(value));
  delete clean.password;
  delete clean.passwordHash;
  return clean;
}

const FICHA_FIELDS = [
  "fullName", "preferredName", "phone", "email", "address", "dni", "ssNumber",
  "iban", "area", "contractType", "startDate", "emergencyName", "emergencyPhone", "adminNotes",
];

export function updateAdminFichaState(current, body = {}) {
  const id = String(body.employeeId || "");
  const employee = (current?.employees || []).find((item) => item.id === id);
  // Algunos miembros de la plantilla inicial todavía no tienen un registro remoto.
  const fallback = DEFAULT_TEAM.find((item) => item.id === id);
  const existing = employee || fallback;
  if (!existing) throw new Error("Empleado invalido.");
  const submitted = body.profile;
  if (!submitted || typeof submitted !== "object" || Array.isArray(submitted)) {
    throw new Error("Perfil invalido.");
  }
  const profile = { ...current?.profiles?.[id] };
  for (const field of FICHA_FIELDS) {
    if (Object.hasOwn(submitted, field)) profile[field] = String(submitted[field] ?? "").trim();
  }
  if (typeof submitted.payrollRegistered === "boolean") profile.payrollRegistered = submitted.payrollRegistered;
  const locationId = LOCATION_IDS.includes(submitted.locationId) ? submitted.locationId : existing.locationId;
  const preferredName = Object.hasOwn(submitted, "preferredName")
    ? profile.preferredName.slice(0, 80)
    : existing.preferredName || "";
  profile.preferredName = preferredName;
  const label = preferredName || (Object.hasOwn(submitted, "preferredName") && existing.preferredName
    ? profile.fullName?.split(/\s+/)[0] || existing.label
    : existing.label);
  const next = upsertTeamMemberState(current, {
    employee: { ...existing, locationId, preferredName, label },
    profile: { ...profile, adminFichaSaved: true },
    baseSchedule: body.baseSchedule,
  });
  return next;
}

export function upsertTeamMemberState(current, body = {}) {
  const incoming = body.employee || {};
  const id = String(incoming.id || "").trim();
  if (!validEmployeeId(id) || id === "pablo") throw new Error("Empleado invalido.");
  if ((current?.deletedTeamIds || []).includes(id)) throw new Error("Este empleado fue eliminado definitivamente.");

  const employees = Array.isArray(current?.employees) ? [...current.employees] : [];
  const index = employees.findIndex((employee) => employee.id === id);
  const existing = index >= 0 ? employees[index] : {};
  const employee = cleanEmployee(incoming, existing);
  if (!employee.label) throw new Error("El nombre del empleado es obligatorio.");
  if (employee.inactiveFrom && employee.activeFrom && employee.inactiveFrom < employee.activeFrom) {
    throw new Error("La baja no puede ser anterior a la fecha de alta.");
  }
  if (index >= 0) employees[index] = employee;
  else employees.push(employee);

  const next = { ...(current || {}), employees };
  const profile = cleanNestedRecord(body.profile);
  const baseSchedule = cleanNestedRecord(body.baseSchedule);
  const contract = cleanNestedRecord(body.contract);
  if (profile) {
    next.profiles = {
      ...(current?.profiles || {}),
      [id]: { ...(current?.profiles?.[id] || {}), ...profile, locationId: employee.locationId },
    };
  }
  if (baseSchedule) {
    next.baseSchedules = { ...(current?.baseSchedules || {}), [id]: baseSchedule };
  }
  if (contract) {
    next.contracts = { ...(current?.contracts || {}), [id]: contract };
    if (!existing.id && current?.contractHistory?.baselineMonth) {
      next.contractHistory = {
        ...current.contractHistory,
        baseline: {
          ...(current.contractHistory.baseline || {}),
          [id]: { ...contract },
        },
      };
    }
  }
  return next;
}

function removeTeamMemberData(current, id) {
  const next = {
    ...(current || {}),
    deletedTeamIds: [...new Set([...(current?.deletedTeamIds || []), id])],
    employees: (current?.employees || []).filter((item) => item.id !== id),
    punches: (current?.punches || []).filter((item) => item.employeeId !== id),
    wasteRecords: (current?.wasteRecords || []).filter((item) => item.employeeId !== id),
    changes: (current?.changes || []).filter((item) =>
      item.employeeId !== id && item.replacementEmployeeId !== id
    ),
    profiles: { ...(current?.profiles || {}) },
    baseSchedules: { ...(current?.baseSchedules || {}) },
    contracts: { ...(current?.contracts || {}) },
    contractHistory: JSON.parse(JSON.stringify(current?.contractHistory || {})),
    schedulePlans: JSON.parse(JSON.stringify(current?.schedulePlans || {})),
    payrollSettlements: JSON.parse(JSON.stringify(current?.payrollSettlements || {})),
  };
  delete next.profiles[id];
  delete next.baseSchedules[id];
  delete next.contracts[id];
  if (next.contractHistory.baseline) delete next.contractHistory.baseline[id];
  Object.values(next.contractHistory.months || {}).forEach((month) => {
    if (month) delete month[id];
  });
  Object.values(next.schedulePlans).forEach((plans) => {
    (plans || []).forEach((plan) => {
      (plan.weeks || []).forEach((week) => {
        week.shifts = (week.shifts || []).filter((shift) => shift.employeeId !== id);
      });
    });
  });
  Object.values(next.payrollSettlements).forEach((locationMonths) => {
    Object.values(locationMonths || {}).forEach((month) => {
      if (month) delete month[id];
    });
  });
  return next;
}

export function deleteTestTeamMemberState(current, employeeId) {
  const id = String(employeeId || "").trim();
  if (!validEmployeeId(id)) throw new Error("Empleado invalido.");
  const employee = (current?.employees || []).find((item) => item.id === id);
  if (!employee) throw new Error("El empleado de prueba no existe.");
  if (employee.system || employee.testEmployee !== true) {
    throw new Error("Solo se pueden borrar definitivamente los empleados de prueba.");
  }
  return removeTeamMemberData(current, id);
}

function normalizedIdentity(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .trim().replace(/\s+/g, " ").toLowerCase();
}

export function deleteRetiredBarcelonaEncargadoState(current) {
  const today = new Date().toISOString().slice(0, 10);
  const matches = (current?.employees || []).filter((employee) =>
    !employee.system
    && employee.locationId === "barcelona"
    && normalizedIdentity(employee.label) === "encargado"
    && normalizedIdentity(current?.profiles?.[employee.id]?.fullName) === "pablo bonavita"
    && (employee.active === false || Boolean(employee.inactiveFrom && employee.inactiveFrom <= today))
  );
  if (matches.length > 1) throw new Error("Hay más de una ficha coincidente; no se borró ninguna.");
  return matches.length ? removeTeamMemberData(current, matches[0].id) : current;
}

export function purgeDeletedTeamMembersState(current) {
  return (current?.deletedTeamIds || []).reduce(
    (state, employeeId) => removeTeamMemberData(state, employeeId), current
  );
}

export function publicTeamEmployees(state, today = new Date().toISOString().slice(0, 10)) {
  const storedEmployees = Array.isArray(state?.employees) && state.employees.length
    ? state.employees
    : [];
  const byId = new Map(DEFAULT_TEAM.map((employee) => [employee.id, employee]));
  storedEmployees.forEach((employee) => {
    if (!employee?.id || employee.id === "pablo" || (state?.deletedTeamIds || []).includes(employee.id)) return;
    byId.set(employee.id, {
      ...(byId.get(employee.id) || {}),
      ...employee,
    });
  });

  return [...byId.values()]
    .map((employee) => employee.id === "guillermo"
      ? { ...employee, label: employee.preferredName || "Guillermina" }
      : employee)
    .filter((employee) => {
      if (employee.canLogin === false) return false;
      if (employee.activeFrom && employee.activeFrom > today) return false;
      return employee.active !== false || (employee.inactiveFrom && employee.inactiveFrom > today);
    })
    .map((employee) => ({
      id: employee.id,
      label: employee.label,
      role: employee.role,
      color: employee.color,
      locationId: normalizeLocationId(employee.locationId),
      active: true,
      canLogin: employee.canLogin !== false,
      system: !!employee.system,
      testEmployee: !!employee.testEmployee,
      activeFrom: employee.activeFrom || null,
    }));
}

export function mergeFullStatePreservingTeam(current, submitted) {
  if (!submitted || typeof submitted !== "object") return submitted;
  if (!Array.isArray(current?.employees) || !current.employees.length) return submitted;
  return {
    ...submitted,
    // Altas, nombres y bajas se escriben antes mediante /api/team. Una copia
    // completa y antigua de otro navegador nunca debe borrar ese directorio.
    employees: current.employees,
  };
}
