const STORAGE_KEY = "oss-barcelona-grid-v1";
const DAY_NAMES = ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"];
const MONTH_NAMES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const DEFAULT_LOCATION_ID = "barcelona";
const LOCATIONS = {
  barcelona: {
    id: "barcelona",
    label: "Barcelona",
    shortLabel: "BCN",
    address: "",
  },
  madrid: {
    id: "madrid",
    label: "Madrid",
    shortLabel: "MAD",
    address: "Calle de Manuel Cortina, 1, Chamberí, 28010 Madrid, España",
  },
};
const LOCATION_IDS = Object.keys(LOCATIONS);

const DEFAULT_EMPLOYEES = [
  {
    id: "chelo",
    label: "Chelo",
    role: "Encargado",
    color: "#416877",
    active: true,
    canLogin: true,
    locationId: "barcelona",
  },
  {
    id: "sebastian",
    label: "Sebastian",
    role: "Barista",
    color: "#2d4f5c",
    active: true,
    canLogin: true,
    locationId: "barcelona",
  },
  {
    id: "third",
    label: "Paloma",
    role: "Barista",
    color: "#c46d47",
    active: true,
    canLogin: true,
    locationId: "barcelona",
  },
  {
    id: "bonnie",
    label: "Bonnie",
    role: "Barista",
    color: "#6f7f46",
    active: true,
    canLogin: true,
    locationId: "madrid",
  },
  {
    id: "micaela",
    label: "Micaela",
    role: "Encargada",
    color: "#8d5a73",
    active: true,
    canLogin: true,
    locationId: "madrid",
  },
  {
    id: "perla",
    label: "Perla",
    role: "Barista",
    color: "#547f87",
    active: true,
    canLogin: true,
    locationId: "madrid",
  },
  {
    id: "guillermo",
    label: "Guillermina",
    role: "Barista",
    color: "#9a7041",
    active: true,
    canLogin: true,
    locationId: "madrid",
  },
  {
    id: "mechi",
    label: "Mechi",
    role: "Pastelera",
    color: "#ff942f",
    active: true,
    canLogin: true,
    activeFrom: "2026-08-31",
    locationId: "madrid",
  },
];

const DEFAULT_PROFILES = {
  guillermo: {
    fullName: "Guillermo",
    preferredName: "Guillermina",
    area: "Barista",
    locationId: "madrid",
  },
  mechi: {
    preferredName: "Mechi",
    area: "Pastelería",
    locationId: "madrid",
  },
};

const SCHEDULE_DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
const DEFAULT_SCHEDULE_ANCHOR = "2026-01-05";
const SCHEDULE_TIMELINE_START = 7;
const SCHEDULE_TIMELINE_END = 22;
const SCHEDULE_TIMELINE_HOURS = SCHEDULE_TIMELINE_END - SCHEDULE_TIMELINE_START;

function scheduleWeek(entries = {}) {
  return SCHEDULE_DAY_ORDER.reduce((week, day) => {
    const value = entries[day];
    week[day] = value ? [{ start: value[0], end: value[1] }] : [];
    return week;
  }, {});
}

function baseSchedule(weekA = {}, options = {}) {
  return {
    mode: options.mode || "weekly",
    anchorDate: options.anchorDate || DEFAULT_SCHEDULE_ANCHOR,
    weeks: {
      a: scheduleWeek(weekA),
      b: scheduleWeek(options.weekB || weekA),
    },
  };
}

const DEFAULT_BASE_SCHEDULES = {
  chelo: baseSchedule({
    1: ["14:00", "20:00"],
    2: ["14:00", "20:00"],
    3: ["14:00", "20:00"],
    4: ["14:00", "20:00"],
    5: ["14:00", "20:00"],
  }),
  sebastian: baseSchedule({
    3: ["08:00", "14:00"],
    4: ["08:00", "14:00"],
    5: ["08:00", "14:00"],
    6: ["08:30", "14:30"],
    0: ["09:30", "14:30"],
  }),
  third: baseSchedule({
    1: ["08:00", "14:00"],
    2: ["08:00", "14:00"],
    6: ["12:00", "20:00"],
    0: ["12:00", "20:00"],
  }),
  micaela: baseSchedule({
    1: ["08:30", "14:00"],
    2: ["08:30", "14:00"],
    3: ["08:30", "14:00"],
    4: ["08:30", "14:00"],
    5: ["08:30", "14:00"],
  }),
  bonnie: baseSchedule({
    1: ["16:00", "19:00"],
    0: ["15:00", "20:00"],
  }),
  perla: baseSchedule({
    2: ["16:00", "20:00"],
    4: ["16:00", "20:00"],
    6: ["09:00", "14:00"],
  }),
  guillermo: baseSchedule({
    3: ["16:00", "20:00"],
    5: ["16:00", "20:00"],
    6: ["16:00", "20:00"],
    0: ["10:00", "15:00"],
  }),
  mechi: baseSchedule({}),
};

const MADRID_SCHEDULE_SEED_VERSION = 2;
const MADRID_SCHEDULE_PLAN_ID = "madrid-2026-08-31-8-semanas";
const MADRID_OCTOBER_SCHEDULE_MIGRATION_VERSION = 1;
const MADRID_OCTOBER_SCHEDULE_PLAN_ID = "madrid-2026-10-12-4-semanas";
const MADRID_CONTINUOUS_HOURS_EFFECTIVE_FROM = "2026-08-31";
const BARCELONA_REGULAR_OPENING_SCHEDULES = {
  "2026-11-01": {
    weekdays: { open: "08:30", close: "18:00" },
    saturday: { open: "09:00", close: "19:00" },
    sunday: { open: "10:00", close: "19:00" },
  },
};

function buildMadridScheduleWeek({ tuesdayEmployee = "perla", saturday = [], sunday = [] } = {}) {
  const shifts = [];
  const add = (day, employeeId, start, end) => shifts.push({ day, employeeId, start, end });

  [1, 2, 3, 4].forEach((day) => add(day, "micaela", "07:30", "14:30"));
  [1, 4, 5].forEach((day) => add(day, "guillermo", "09:00", "14:00"));
  [1, 2, 3, 4, 5].forEach((day) => add(day, "barista-tarde", "14:30", "19:30"));
  add(2, tuesdayEmployee, "09:00", "14:00");
  add(5, "perla", "07:30", "14:30");

  // Mechi trabaja con un régimen por horas, por fuera de las 124 h del PDF.
  add(2, "mechi", "09:00", "13:00");
  add(5, "mechi", "09:00", "13:00");

  add(6, "bonnie", "09:30", "16:30");
  add(0, "bonnie", "09:30", "16:30");
  saturday.forEach(([employeeId, start, end]) => add(6, employeeId, start, end));
  sunday.forEach(([employeeId, start, end]) => add(0, employeeId, start, end));
  return { shifts };
}

const MADRID_SCHEDULE_PLAN_2026_08_31 = {
  id: MADRID_SCHEDULE_PLAN_ID,
  locationId: "madrid",
  effectiveFrom: "2026-08-31",
  cycleLength: 8,
  sourceLabel: "Ciclo 8 semanas",
  weeks: [
    buildMadridScheduleWeek({
      saturday: [
        ["perla", "09:30", "15:30"],
        ["micaela", "15:30", "20:30"],
        ["guillermo", "16:30", "20:30"],
      ],
      sunday: [
        ["perla", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
    }),
    buildMadridScheduleWeek({
      saturday: [
        ["perla", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
      sunday: [
        ["micaela", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
    }),
    buildMadridScheduleWeek({
      saturday: [
        ["micaela", "09:30", "15:30"],
        ["perla", "15:30", "20:30"],
        ["guillermo", "16:30", "20:30"],
      ],
      sunday: [
        ["perla", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
    }),
    buildMadridScheduleWeek({
      saturday: [
        ["perla", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
      sunday: [
        ["perla", "09:30", "15:30"],
        ["micaela", "15:30", "20:30"],
        ["guillermo", "16:30", "20:30"],
      ],
    }),
    buildMadridScheduleWeek({
      saturday: [
        ["perla", "09:30", "15:30"],
        ["micaela", "15:30", "20:30"],
        ["guillermo", "16:30", "20:30"],
      ],
      sunday: [
        ["perla", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
    }),
    buildMadridScheduleWeek({
      saturday: [
        ["perla", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
      sunday: [
        ["micaela", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
    }),
    buildMadridScheduleWeek({
      saturday: [
        ["micaela", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
      sunday: [
        ["perla", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
    }),
    buildMadridScheduleWeek({
      tuesdayEmployee: "bonnie",
      saturday: [
        ["perla", "09:30", "15:30"],
        ["guillermo", "15:30", "20:30"],
        ["perla", "16:30", "20:30"],
      ],
      sunday: [
        ["perla", "09:30", "15:30"],
        ["micaela", "15:30", "20:30"],
        ["guillermo", "16:30", "20:30"],
      ],
    }),
  ],
};

function buildMadridOctoberScheduleWeek(entries) {
  const shifts = [];
  Object.entries(entries).forEach(([employeeId, dayEntries]) => {
    dayEntries.forEach(([day, start, end]) => shifts.push({ employeeId, day, start, end }));
  });
  return { shifts };
}

const MADRID_SCHEDULE_PLAN_2026_10_12 = {
  id: MADRID_OCTOBER_SCHEDULE_PLAN_ID,
  locationId: "madrid",
  effectiveFrom: "2026-10-12",
  cycleLength: 4,
  // El 12/10 cae en la semana 2; el 02/11 vuelve a ser semana 1.
  weekOffset: 1,
  managedEmployeeIds: ["micaela", "ignacio", "perla", "guillermo", "bonnie", "mechi"],
  sourceLabel: "Ciclo 4 semanas",
  weeks: [
    buildMadridOctoberScheduleWeek({
      micaela: [[1, "07:30", "14:30"], [2, "07:30", "14:30"], [3, "07:30", "14:30"], [4, "07:30", "14:30"], [0, "09:30", "15:30"]],
      ignacio: [[1, "09:00", "13:00"], [3, "14:30", "19:30"], [4, "14:30", "19:30"], [5, "14:30", "19:30"], [0, "15:30", "20:30"]],
      perla: [[2, "09:00", "14:00"], [5, "07:30", "14:30"], [6, "09:30", "15:30"], [6, "16:30", "20:30"], [0, "16:30", "20:30"]],
      guillermo: [[1, "14:30", "19:30"], [2, "14:30", "19:30"], [4, "09:00", "13:00"], [5, "09:00", "13:00"], [6, "15:30", "20:30"]],
      bonnie: [[6, "09:30", "16:30"], [0, "09:30", "16:30"]],
      mechi: [[2, "09:00", "13:00"], [5, "09:00", "13:00"]],
    }),
    buildMadridOctoberScheduleWeek({
      micaela: [[1, "07:30", "14:30"], [2, "07:30", "14:30"], [3, "07:30", "14:30"], [4, "07:30", "14:30"], [6, "09:30", "15:30"]],
      ignacio: [[1, "09:00", "13:00"], [3, "14:30", "19:30"], [4, "14:30", "19:30"], [5, "14:30", "19:30"], [6, "16:30", "20:30"], [0, "16:30", "20:30"]],
      perla: [[2, "09:00", "14:00"], [5, "07:30", "14:30"], [6, "15:30", "20:30"], [0, "09:30", "15:30"]],
      guillermo: [[1, "14:30", "19:30"], [2, "14:30", "19:30"], [4, "09:00", "13:00"], [5, "09:00", "13:00"], [0, "15:30", "20:30"]],
      bonnie: [[6, "09:30", "16:30"], [0, "09:30", "16:30"]],
      mechi: [[2, "09:00", "13:00"], [5, "09:00", "13:00"]],
    }),
    buildMadridOctoberScheduleWeek({
      micaela: [[1, "07:30", "14:30"], [2, "07:30", "14:30"], [3, "07:30", "14:30"], [4, "07:30", "14:30"], [0, "16:30", "20:30"]],
      ignacio: [[1, "09:00", "13:00"], [3, "14:30", "19:30"], [4, "14:30", "19:30"], [5, "14:30", "19:30"], [0, "15:30", "20:30"]],
      perla: [[2, "09:00", "14:00"], [5, "07:30", "14:30"], [6, "09:30", "15:30"], [6, "16:30", "20:30"], [0, "09:30", "15:30"]],
      guillermo: [[1, "14:30", "19:30"], [2, "14:30", "19:30"], [4, "09:00", "13:00"], [5, "09:00", "13:00"], [6, "15:30", "20:30"]],
      bonnie: [[6, "09:30", "16:30"], [0, "09:30", "16:30"]],
      mechi: [[2, "09:00", "13:00"], [5, "09:00", "13:00"]],
    }),
    buildMadridOctoberScheduleWeek({
      micaela: [[1, "07:30", "14:30"], [2, "07:30", "14:30"], [3, "07:30", "14:30"], [4, "07:30", "14:30"], [6, "16:30", "20:30"]],
      ignacio: [[1, "09:00", "13:00"], [3, "14:30", "19:30"], [4, "14:30", "19:30"], [5, "14:30", "19:30"], [6, "15:30", "20:30"], [0, "16:30", "20:30"]],
      perla: [[2, "09:00", "14:00"], [5, "07:30", "14:30"], [6, "09:30", "15:30"], [0, "09:30", "15:30"]],
      guillermo: [[1, "14:30", "19:30"], [2, "14:30", "19:30"], [4, "09:00", "13:00"], [5, "09:00", "13:00"], [0, "15:30", "20:30"]],
      bonnie: [[6, "09:30", "16:30"], [0, "09:30", "16:30"]],
      mechi: [[2, "09:00", "13:00"], [5, "09:00", "13:00"]],
    }),
  ],
};

const DEFAULT_SCHEDULE_PLANS = {
  madrid: [MADRID_SCHEDULE_PLAN_2026_08_31],
};
DEFAULT_SCHEDULE_PLANS.madrid.push(MADRID_SCHEDULE_PLAN_2026_10_12);

const HOLIDAY_SEED_VERSION = 1;
const DEFAULT_HOLIDAYS_2026 = [
  { date: "2026-01-01", name: "Año Nuevo", open: "10:00", close: "19:00" },
  { date: "2026-01-06", name: "Reyes", open: "10:00", close: "19:00" },
  { date: "2026-04-03", name: "Viernes Santo", open: "10:00", close: "19:00" },
  { date: "2026-04-06", name: "Lunes de Pascua", open: "10:00", close: "19:00" },
  { date: "2026-05-01", name: "Fiesta del Trabajo", open: "10:00", close: "19:00" },
  { date: "2026-05-25", name: "Segunda Pascua", open: "10:00", close: "19:00" },
  { date: "2026-06-24", name: "Sant Joan", open: "10:00", close: "19:00" },
  { date: "2026-08-15", name: "Asunción de la Virgen", open: "10:00", close: "19:00" },
  { date: "2026-09-11", name: "Diada de Cataluña", open: "10:00", close: "19:00" },
  { date: "2026-09-24", name: "La Mercè", open: "10:00", close: "19:00" },
  { date: "2026-10-12", name: "Día de la Hispanidad", open: "10:00", close: "19:00" },
  { date: "2026-12-08", name: "Inmaculada", open: "10:00", close: "19:00" },
  { date: "2026-12-25", name: "Navidad", open: "10:00", close: "19:00" },
  { date: "2026-12-26", name: "Sant Esteve", open: "10:00", close: "19:00" },
];

const MADRID_HOLIDAYS_2026 = [
  { date: "2026-01-01", name: "Año Nuevo", open: "10:00", close: "19:00" },
  { date: "2026-01-06", name: "Epifanía del Señor", open: "10:00", close: "19:00" },
  { date: "2026-04-02", name: "Jueves Santo", open: "10:00", close: "19:00" },
  { date: "2026-04-03", name: "Viernes Santo", open: "10:00", close: "19:00" },
  { date: "2026-05-01", name: "Fiesta del Trabajo", open: "10:00", close: "19:00" },
  { date: "2026-05-02", name: "Fiesta de la Comunidad de Madrid", open: "10:00", close: "19:00" },
  { date: "2026-05-15", name: "San Isidro Labrador", open: "10:00", close: "19:00" },
  { date: "2026-08-15", name: "Asunción de la Virgen", open: "10:00", close: "19:00" },
  { date: "2026-10-12", name: "Fiesta Nacional de España", open: "10:00", close: "19:00" },
  { date: "2026-11-02", name: "Traslado de Todos los Santos", open: "10:00", close: "19:00" },
  { date: "2026-11-09", name: "Nuestra Señora de La Almudena", open: "10:00", close: "19:00" },
  { date: "2026-12-07", name: "Traslado del Día de la Constitución", open: "10:00", close: "19:00" },
  { date: "2026-12-08", name: "Inmaculada Concepción", open: "10:00", close: "19:00" },
  { date: "2026-12-25", name: "Navidad", open: "10:00", close: "19:00" },
];

const DEFAULT_SETTINGS = {
  adminEmail: "",
  storeAddress: "",
  storeLat: "",
  storeLng: "",
  geoRadius: 120,
  lateTolerance: 5,
  adminPin: "",
  palomaLeaveDate: "2026-07-01",
  holidaySeedVersion: HOLIDAY_SEED_VERSION,
  holidays: DEFAULT_HOLIDAYS_2026,
  monthlyOpeningHours: {},
  regularOpeningSchedules: {},
};

const DEFAULT_LOCATION_SETTINGS = {
  barcelona: {
    ...DEFAULT_SETTINGS,
    holidays: DEFAULT_HOLIDAYS_2026,
    regularOpeningSchedules: BARCELONA_REGULAR_OPENING_SCHEDULES,
  },
  madrid: {
    ...DEFAULT_SETTINGS,
    storeAddress: LOCATIONS.madrid.address,
    storeLat: "40.43073",
    storeLng: "-3.69918",
    holidays: MADRID_HOLIDAYS_2026,
  },
};

const PASTRY_RECIPES = [
  {
    id: "banana-bread",
    name: "Banana Bread",
    yieldLabel: "1 budín · 7 porciones",
    ingredients: [
      { name: "Manteca", quantity: 90, unit: "g" },
      { name: "Azúcar blanca", quantity: 85, unit: "g" },
      { name: "Azúcar rubia", quantity: 85, unit: "g" },
      { name: "Huevos", quantity: 1, unit: "u" },
      { name: "Vainilla", quantity: 5, unit: "ml" },
      { name: "Harina de repostería", quantity: 225, unit: "g" },
      { name: "Sal", quantity: 5, unit: "g" },
      { name: "Bicarbonato", quantity: 5, unit: "g" },
      { name: "Queso crema", quantity: 90, unit: "g" },
      { name: "Banana", quantity: 375, unit: "g" },
      { name: "Chocolate", quantity: 133, unit: "g" },
      { name: "Papel de horno", quantity: 0.5, unit: "u" },
    ],
    procedures: [
      {
        title: "Procedimiento",
        note: "Trabajar con todos los ingredientes a temperatura ambiente.",
        steps: [
          "Precalentar el horno a 150 °C.",
          "Agregar papel de horno a las budineras.",
          "Pisar la banana con el queso crema.",
          "Cremar la manteca pomada con los azúcares.",
          "Agregar los huevos y la vainilla en dos partes.",
          "Mezclar aparte los secos: harina, bicarbonato y sal.",
          "Agregar los secos en tres partes, intercalando con la mezcla de banana y queso crema.",
          "Incorporar por último el chocolate picado grueso con espátula.",
          "Hornear aproximadamente una hora, o hasta que al pinchar salga limpio.",
          "Enfriar sobre rejilla. Enfilmar, etiquetar y guardar en la heladera.",
        ],
      },
    ],
  },
  {
    id: "chipa",
    name: "Chipá",
    yieldLabel: "18 unidades de 80 g o 29 unidades de 50 g",
    sourceNote: "La planilla indica pasar a unidades de 60 g a partir del 1/4.",
    ingredients: [
      { name: "Fécula de mandioca", quantity: 500, unit: "g" },
      { name: "Manteca", quantity: 100, unit: "g" },
      { name: "Leche", quantity: 200, unit: "ml" },
      { name: "Huevos", quantity: 3, unit: "u" },
      { name: "Sal", quantity: 8, unit: "g" },
      { name: "Polvo de hornear", quantity: 5, unit: "g" },
      { name: "Reggianito / Parmesano", quantity: 250, unit: "g" },
      { name: "Edam", quantity: 250, unit: "g" },
    ],
    procedures: [
      {
        title: "Procedimiento",
        steps: [
          "Rallar los quesos.",
          "Integrar en un recipiente grande la fécula, la sal y el polvo de hornear.",
          "Agregar la manteca fría cortada en cubos y mezclar con las manos hasta lograr un arenado.",
          "Agregar los huevos y la leche e integrar hasta lograr una masa que no quede ni muy líquida ni muy seca.",
          "Incorporar por último los quesos.",
          "Porcionar según el gramaje elegido, congelar y rotular.",
          "Cocinar en horno precalentado a 180 °C hasta dorar.",
        ],
      },
    ],
  },
  {
    id: "dates",
    name: "Dátiles",
    yieldLabel: "1 kilo · 50 unidades",
    ingredients: [
      { name: "Dátiles", quantity: 1, unit: "caja" },
      { name: "Mantequilla de maní", quantity: 100, unit: "g" },
      { name: "Chocolate", quantity: 250, unit: "g" },
      { name: "Aceite de coco", quantity: 25, unit: "g" },
      { name: "Sal Maldon", quantity: 10, unit: "g" },
    ],
    procedures: [
      {
        title: "Procedimiento",
        steps: [
          "Colocar agua hasta un cuarto de la olla pequeña y poner a calentar.",
          "En un bol metálico pequeño, colocar el chocolate con el aceite de coco y llevar a baño María hasta derretir por completo.",
          "Quitar el carozo de todos los dátiles.",
          "Con ayuda de una manga, rellenar cada dátil con mantequilla de maní. Cerrar y limpiar el excedente.",
          "Bañar los dátiles con el chocolate derretido usando un tenedor, quitar el excedente y colocar a secar sobre una placa antiadherente.",
          "Decorar con sal Maldon mientras el chocolate aún no haya solidificado.",
          "Conservar en un recipiente hermético hasta su exposición.",
        ],
      },
    ],
  },
  {
    id: "lemon-poppy",
    name: "Budín de limón y amapola",
    yieldLabel: "1 budín",
    ingredients: [
      { name: "Azúcar", quantity: 250, unit: "g" },
      { name: "Mantequilla", quantity: 125, unit: "g" },
      { name: "Aceite", quantity: 35, unit: "ml" },
      { name: "Huevos", quantity: 3, unit: "u" },
      { name: "Jugo de limón", quantity: 150, unit: "ml" },
      { name: "Harina", quantity: 240, unit: "g" },
      { name: "Sal", quantity: 0.33, unit: "g" },
      { name: "Polvo de hornear", quantity: 8, unit: "g" },
      { name: "Leche", quantity: 150, unit: "ml" },
      { name: "Ralladura", quantity: 150, unit: "g" },
      { name: "Amapolas", quantity: 8.33, unit: "g" },
      { group: "Glasé", name: "Jugo de limón", quantity: 1, unit: "u" },
      { group: "Glasé", name: "Azúcar impalpable", quantity: 83.33, unit: "g" },
      { name: "Papel de horno", quantity: 0.5, unit: "u" },
    ],
    procedures: [
      {
        title: "Procedimiento",
        steps: [
          "Precalentar el horno a 150 °C.",
          "Mezclar el jugo de limón con la leche y reservar; debe cortarse para formar una buttermilk.",
          "Cremar la manteca pomada con el azúcar.",
          "Agregar los huevos de a uno.",
          "Mezclar la harina, el polvo de hornear, la sal y las amapolas.",
          "Agregar los secos intercalados con la leche cortada hasta obtener una mezcla homogénea.",
          "Forrar cada molde con papel de horno.",
          "Agregar aproximadamente 960 g de preparación en cada molde.",
          "Hornear durante 55 minutos o hasta que el palillo salga seco.",
          "Dejar enfriar sobre rejilla, desmoldar, enfilmar, etiquetar y guardar en la heladera.",
        ],
      },
    ],
  },
  {
    id: "cardamom-loaf",
    name: "Budín de Cardamomo (sin TACC)",
    yieldLabel: "1 budín",
    ingredients: [
      { name: "Naranjas hervidas", quantity: 150, unit: "g" },
      { name: "Azúcar mascabo", quantity: 50, unit: "g" },
      { name: "Azúcar", quantity: 100, unit: "g" },
      { name: "Huevos", quantity: 180, quantityMax: 200, unit: "g" },
      { name: "Harina de almendras", quantity: 75, unit: "g" },
      { name: "Harina de arroz", quantity: 75, unit: "g" },
      { name: "Aceite de oliva", quantity: 55, unit: "g" },
      { name: "Polvo de hornear", quantity: 5, unit: "g" },
      { name: "Cardamomo en polvo", quantity: 5, unit: "g" },
      { name: "Semillas de cardamomo", quantity: 1, unit: "g" },
      { name: "Jengibre en polvo", quantity: 2.5, unit: "g" },
      { name: "Canela", quantity: 4, unit: "g" },
    ],
    procedures: [
      {
        title: "Procedimiento",
        steps: [
          "Blanquear los huevos con ambos azúcares.",
          "Agregar el aceite de oliva en forma de hilo y luego incorporar las naranjas hervidas en pedacitos.",
          "Integrar los ingredientes secos en tres partes.",
          "Forrar una budinera con papel de horno y colocar rodajas de naranja en el fondo.",
          "Poner entre 650 y 700 g de preparación en la budinera.",
          "Hornear a 160 °C durante 55 minutos.",
          "Desmoldar dando vuelta el molde.",
        ],
      },
    ],
  },
  {
    id: "carrot-cake",
    name: "Carrot Cake",
    yieldLabel: "1 budín",
    ingredients: [
      { name: "Zanahoria rallada", quantity: 266, unit: "g" },
      { name: "Azúcar", quantity: 133.3, unit: "g" },
      { name: "Azúcar moreno", quantity: 106, unit: "g" },
      { name: "Harina de almendras", quantity: 133.3, unit: "g" },
      { name: "Harina de arroz", quantity: 66.6, unit: "g" },
      { name: "Bicarbonato", quantity: 2.3, unit: "g" },
      { name: "Canela", quantity: 1.5, unit: "g" },
      { name: "Jengibre", quantity: 0.83, unit: "g" },
      { name: "Nuez moscada", quantity: 0.25, unit: "g" },
      { name: "Huevos", quantity: 3, unit: "u" },
      { name: "Aceite de coco", quantity: 60, unit: "g" },
      { name: "Nueces picadas", quantity: 33.3, unit: "g" },
      { name: "Papel de horno", quantity: 0.5, unit: "u" },
      { group: "Frosting", name: "Azúcar glas", quantity: 50, unit: "g" },
      { group: "Frosting", name: "Manteca", quantity: 50, unit: "g" },
      { group: "Frosting", name: "Queso crema", quantity: 100, unit: "g" },
      { group: "Frosting", name: "Vainilla", quantity: 5, unit: "ml" },
      { group: "Presentación", name: "Nueces", quantity: 30, unit: "g" },
    ],
    procedures: [
      {
        title: "Budín",
        steps: [
          "Precalentar el horno a 150 °C y colocar papel de horno en el molde.",
          "Pelar y rallar las zanahorias.",
          "Blanquear los huevos con los azúcares hasta duplicar el volumen y obtener un color claro.",
          "Incorporar el aceite en forma de hilo hasta integrar.",
          "Agregar los secos, la zanahoria y las nueces troceadas con espátula.",
          "Hornear aproximadamente 50 minutos o hasta que al pinchar el palillo salga seco.",
          "Enfriar a temperatura ambiente; luego enfilmar, etiquetar y conservar en la heladera hasta su uso.",
        ],
      },
      {
        title: "Frosting",
        steps: [
          "Cremar la manteca pomada con el azúcar impalpable.",
          "Una vez integrado, agregar el queso crema y la vainilla.",
          "Mezclar hasta obtener una preparación homogénea.",
          "Conservar en un recipiente hermético etiquetado con fecha.",
        ],
      },
      {
        title: "Presentación",
        steps: [
          "Colocar aproximadamente 200 g de frosting sobre el budín, emparejar con una cuchara o espátula y decorar con 20 a 30 g de nueces picadas.",
        ],
      },
    ],
  },
  {
    id: "chocolate-cookies",
    name: "Cookies de chocolate",
    yieldLabel: "12 cookies de 70 g",
    ingredients: [
      { name: "Manteca", quantity: 140, unit: "g" },
      { name: "Azúcar rubia", quantity: 140, unit: "g" },
      { name: "Azúcar blanca", quantity: 110, unit: "g" },
      { name: "Huevos", quantity: 1, unit: "u" },
      { name: "Polvo de hornear", quantity: 4, unit: "g" },
      { name: "Bicarbonato", quantity: 5, unit: "g" },
      { name: "Sal rosa", quantity: 3, unit: "g" },
      { name: "Harina 0000", quantity: 250, unit: "g" },
      { name: "Vainilla", quantity: 2, unit: "ml" },
      { name: "Chocolate picado", quantity: 133, unit: "g" },
    ],
    procedures: [
      {
        title: "Procedimiento",
        steps: [
          "Blanquear la manteca con los azúcares.",
          "Agregar el huevo de a poco y luego la vainilla.",
          "Agregar los ingredientes secos previamente integrados.",
          "Incorporar por último el chocolate picado.",
          "Porcionar en unidades de 70 g, congelar y rotular. Hornear luego de 12 horas de frío y descanso.",
          "Hornear a 150 °C durante siete minutos de cada lado.",
          "Agregar una pizca de sal Maldon al retirar del horno.",
        ],
      },
    ],
  },
  {
    id: "raw-coconut-orange-date-bars",
    name: "Barritas raw de coco, naranja y dátiles",
    yieldLabel: "Molde de 200 g · corte de 10 × 2,5 cm",
    ingredients: [
      { group: "Base", name: "Dátiles hidratados y escurridos", quantity: 180, unit: "g" },
      { group: "Base", name: "Harina de almendra", quantity: 120, unit: "g" },
      { group: "Base", name: "Coco rallado", quantity: 40, unit: "g" },
      { group: "Base", name: "Cacao", quantity: 20, unit: "g" },
      { group: "Base", name: "Aceite de coco", quantity: 15, unit: "g" },
      { group: "Base", name: "Sal", quantity: 1, unit: "pizca" },
      { group: "Relleno", name: "Crema de coco", quantity: 250, unit: "g" },
      { group: "Relleno", name: "Coco fino", quantity: 120, unit: "g" },
      { group: "Relleno", name: "Miel", quantity: 40, unit: "g" },
      { group: "Relleno", name: "Aceite de coco", quantity: 25, unit: "g" },
      { group: "Relleno", name: "Ralladura de naranja", quantity: 0, unit: "a gusto", asNeeded: true },
      { group: "Relleno", name: "Manteca de cacao", quantity: 20, unit: "g" },
      { group: "Cobertura", name: "Chocolate negro 70%", quantity: 180, unit: "g" },
      { group: "Cobertura", name: "Aceite de coco", quantity: 10, unit: "g" },
    ],
    procedures: [
      {
        title: "Base",
        steps: [
          "Procesar todos los ingredientes de la base hasta obtener una pasta.",
          "Extender 200 g de preparación por molde o budinera con papel de horno.",
          "Compactar y refrigerar.",
        ],
      },
      {
        title: "Relleno",
        note: "Retirar la crema de coco de la nevera con anticipación.",
        steps: [
          "Mezclar la crema de coco con la miel y la ralladura de naranja.",
          "Añadir el coco fino, la manteca de cacao fundida y el aceite de coco.",
          "Extender el relleno sobre la base y refrigerar.",
        ],
      },
      {
        title: "Cobertura y corte",
        steps: [
          "Fundir el chocolate negro con el aceite de coco.",
          "Colocar la cobertura sobre el relleno y dejar que tome frío.",
          "Cortar las barritas en piezas de 10 × 2,5 cm.",
        ],
      },
    ],
  },
];

const DEFAULT_STATE = {
  punches: [],
  changes: [],
  trafficData: [],
  employees: DEFAULT_EMPLOYEES,
  profiles: DEFAULT_PROFILES,
  sales: [],
  expenses: [],
  expenseCategoryOverrides: {},
  expenseDeletionTombstones: {},
  wasteRecords: [],
  contracts: {},
  contractHistory: null,
  deletedTeamIds: [],
  baseSchedules: DEFAULT_BASE_SCHEDULES,
  schedulePlans: DEFAULT_SCHEDULE_PLANS,
  madridScheduleSeedVersion: 0,
  madridOctoberScheduleMigrationVersion: 0,
  budgets: {},
  payrollSettlements: {},
  locations: LOCATIONS,
  locationSettings: DEFAULT_LOCATION_SETTINGS,
  settings: DEFAULT_SETTINGS,
};

let state = loadState();
let activeMonth = firstDayOfMonth(new Date());
let selectedPdfWeekStart = "";
let storeHoursActiveMonth = firstDayOfMonth(new Date());
const storeHoursDrafts = new Map();
const storeHoursSaveFeedback = new Map();
const storeHoursGeneralDrafts = new Map();
let storeHoursGeneralFormLocationId = null;
const hiddenGridEmployees = new Map();
let trafficActiveMonth = firstDayOfMonth(new Date());
let appRole = null;
let activeEmployeeId = null;
let activeLocationId = DEFAULT_LOCATION_ID;
let pendingLocationRole = null;
let pendingEmployeeLocationId = null;
let activePastryRecipeId = PASTRY_RECIPES[0].id;
const pastryRecipeQuantities = Object.fromEntries(PASTRY_RECIPES.map((recipe) => [recipe.id, 1]));
let activeAdminTab = "home";
let adminHomeScope = "both";
let adminHomeSelectedDate = null;
let activeEmployeeTab = "today";
let selectedMobileWeekStart = "";
let mobileScheduleFullMonth = false;
let adminInited = false;
let empEventsInited = false;
let activeFichasTab = 'fichas';
let contratosActiveMonth = firstDayOfMonth(new Date());
let activeAdminFichaEditId = null;
let adminFichaEditDraft = null;
let adminBaseScheduleEditDraft = null;
let sharedStateEnabled = false;
let sharedStateSaveTimer = null;
let sharedStateSaving = false;
let sharedStatePending = false;
let sharedStateRetryCount = 0;
let sharedStateRevision = 0;
let sharedStateEtag = null;
let sharedStateMutationId = null;
let suppressSharedStateSave = false;
let sharedMutationQueue = Promise.resolve();
let sharedMutationEpoch = 0;
let sharedMutationsInFlight = 0;
let madridScheduleRetryTimer = null;
let madridScheduleRetryCount = 0;
let pendingTeamRecoverySnapshot = { employees: [], profiles: {}, baseSchedules: {}, contracts: {} };
let pendingEmployeeId = null;
let empHoursMonth = firstDayOfMonth(new Date());
let activeShiftEdit = null;
const notifiedShiftKeys = new Set();
const derivedDataCache = OssAppCore.createRevisionedCache();
const backgroundCoordinator = OssAppCore.createBackgroundCoordinator();
const bistroStatusByLocation = {
  barcelona: { configured: null, connected: false, lastSyncAt: null, lastError: null },
  madrid: { configured: null, connected: false, lastSyncAt: null, lastError: null },
};

const els = {
  monthTitle: document.querySelector("#monthTitle"),
  monthPicker: document.querySelector("#monthPicker"),
  prevMonth: document.querySelector("#prevMonth"),
  nextMonth: document.querySelector("#nextMonth"),
  exportCsv: document.querySelector("#exportCsv"),
  printPdf: document.querySelector("#printPdf"),
  printWeekPdf: document.querySelector("#printWeekPdf"),
  pdfWeekPicker: document.querySelector("#pdfWeekPicker"),
  printGridRoot: document.querySelector("#printGridRoot"),
  employeeLegend: document.querySelector("#employeeLegend"),
  addScheduleShift: document.querySelector("#addScheduleShift"),
  storeHoursEditor: document.querySelector("#storeHoursEditor"),
  storeHoursMonth: document.querySelector("#storeHoursMonth"),
  storeHoursPrevMonth: document.querySelector("#storeHoursPrevMonth"),
  storeHoursNextMonth: document.querySelector("#storeHoursNextMonth"),
  storeHoursDays: document.querySelector("#storeHoursDays"),
  storeHoursGeneralForm: document.querySelector("#storeHoursGeneralForm"),
  storeHoursGeneralFrom: document.querySelector("#storeHoursGeneralFrom"),
  storeHoursGeneralHistory: document.querySelector("#storeHoursGeneralHistory"),
  storeHoursGeneralFeedback: document.querySelector("#storeHoursGeneralFeedback"),
  scheduleTable: document.querySelector("#scheduleTable"),
  schedulePanel: document.querySelector("#schedulePanel"),
  mobileScheduleList: document.querySelector("#mobileScheduleList"),
  mobileSchedulePrevWeek: document.querySelector("#mobileSchedulePrevWeek"),
  mobileScheduleNextWeek: document.querySelector("#mobileScheduleNextWeek"),
  mobileScheduleWeekLabel: document.querySelector("#mobileScheduleWeekLabel"),
  mobileScheduleMode: document.querySelector("#mobileScheduleMode"),
  shiftEditorModal: document.querySelector("#shiftEditorModal"),
  shiftEditorForm: document.querySelector("#shiftEditorForm"),
  shiftEditorEyebrow: document.querySelector("#shiftEditorEyebrow"),
  shiftEditorTitle: document.querySelector("#shiftEditorTitle"),
  shiftEditorClose: document.querySelector("#shiftEditorClose"),
  shiftEditorEmployee: document.querySelector("#shiftEditorEmployee"),
  shiftEditorDate: document.querySelector("#shiftEditorDate"),
  shiftEditorStart: document.querySelector("#shiftEditorStart"),
  shiftEditorEnd: document.querySelector("#shiftEditorEnd"),
  shiftEditorDuration: document.querySelector("#shiftEditorDuration"),
  shiftEditorStatus: document.querySelector("#shiftEditorStatus"),
  shiftEditorDuplicate: document.querySelector("#shiftEditorDuplicate"),
  shiftEditorDelete: document.querySelector("#shiftEditorDelete"),
  plannedHours: document.querySelector("#plannedHours"),
  pendingCount: document.querySelector("#pendingCount"),
  suggestionCount: document.querySelector("#suggestionCount"),
  adminHomeTitle: document.querySelector("#adminHomeTitle"),
  adminHomeSubtitle: document.querySelector("#adminHomeSubtitle"),
  adminHomeDate: document.querySelector("#adminHomeDate"),
  adminHomeDateCaption: document.querySelector("#adminHomeDateCaption"),
  adminHomeDateTrigger: document.querySelector("#adminHomeDateTrigger"),
  adminHomeDateControls: document.querySelector("#adminHomeDateControls"),
  adminHomeDateInput: document.querySelector("#adminHomeDateInput"),
  adminHomeToday: document.querySelector("#adminHomeToday"),
  adminHomeSync: document.querySelector("#adminHomeSync"),
  adminHomeKpis: document.querySelector("#adminHomeKpis"),
  adminHomeStatus: document.querySelector("#adminHomeStatus"),
  adminHomeComparison: document.querySelector("#adminHomeComparison"),
  adminHomeConfidence: document.querySelector("#adminHomeConfidence"),
  punchForm: document.querySelector("#punchForm"),
  punchEmployee: document.querySelector("#punchEmployee"),
  punchType: document.querySelector("#punchType"),
  punchList: document.querySelector("#punchList"),
  geoStatus: document.querySelector("#geoStatus"),
  mockOnTime: document.querySelector("#mockOnTime"),
  emailLateReport: document.querySelector("#emailLateReport"),
  changeForm: document.querySelector("#changeForm"),
  changeDate: document.querySelector("#changeDate"),
  changeDateEnd: document.querySelector("#changeDateEnd"),
  changeEmployee: document.querySelector("#changeEmployee"),
  changeReason: document.querySelector("#changeReason"),
  changeAction: document.querySelector("#changeAction"),
  changeStart: document.querySelector("#changeStart"),
  changeEnd: document.querySelector("#changeEnd"),
  replacementEmployee: document.querySelector("#replacementEmployee"),
  changeNote: document.querySelector("#changeNote"),
  changeList: document.querySelector("#changeList"),
  approvalSummary: document.querySelector("#approvalSummary"),
  trafficForm: document.querySelector("#trafficForm"),
  trafficCsv: document.querySelector("#trafficCsv"),
  visitorThreshold: document.querySelector("#visitorThreshold"),
  minimumVisitors: document.querySelector("#minimumVisitors"),
  loadTrafficSample: document.querySelector("#loadTrafficSample"),
  trafficSummary: document.querySelector("#trafficSummary"),
  suggestionList: document.querySelector("#suggestionList"),
  trafficPrevMonth: document.querySelector("#trafficPrevMonth"),
  trafficNextMonth: document.querySelector("#trafficNextMonth"),
  trafficMonthDisplay: document.querySelector("#trafficMonthDisplay"),
  saveSettings: document.querySelector("#saveSettings"),
  adminEmail: document.querySelector("#adminEmail"),
  storeLat: document.querySelector("#storeLat"),
  storeLng: document.querySelector("#storeLng"),
  geoRadius: document.querySelector("#geoRadius"),
  lateTolerance: document.querySelector("#lateTolerance"),
  holidayName: document.querySelector("#holidayName"),
  holidayDate: document.querySelector("#holidayDate"),
  holidayOpen: document.querySelector("#holidayOpen"),
  holidayClose: document.querySelector("#holidayClose"),
  addHoliday: document.querySelector("#addHoliday"),
  holidayList: document.querySelector("#holidayList"),
  backupExport: document.querySelector("#backupExport"),
  backupImportButton: document.querySelector("#backupImportButton"),
  backupImportFile: document.querySelector("#backupImportFile"),
  backupStatus: document.querySelector("#backupStatus"),
};

let monthlyHoursAlerts = [];
const monthlyHoursSession = OssAlerts.createSession();
startApp();

function startApp() {
  initResponsiveNavigation();
  initRoleScreen();
  window.addEventListener("focus", () => { if (appRole === "admin") refreshSharedState(); });
  refreshTeamDirectory();
}

async function refreshTeamDirectory() {
  try {
    const response = await fetch('/api/team', { cache: 'no-store' });
    if (!response.ok) return;
    const payload = await response.json();
    if (!payload.ok || !Array.isArray(payload.employees)) return;
    // Si durante esta lectura ya se inicio una sesion, /api/state contiene una
    // vista mas completa (incluye altas futuras y bajas historicas) y prevalece.
    if (sharedStateEnabled || appRole) return;
    const serverIds = new Set(payload.employees.map((employee) => employee.id));
    const localOnlyEmployees = (state.employees || []).filter((employee) =>
      employee.id !== 'pablo'
      && employee.testEmployee !== true
      && !(state.deletedTeamIds || []).includes(employee.id)
      && !serverIds.has(employee.id)
      && !DEFAULT_EMPLOYEES.some((defaultEmployee) => defaultEmployee.id === employee.id)
    );
    if (localOnlyEmployees.length) {
      const recoveryById = new Map(pendingTeamRecoverySnapshot.employees.map((employee) => [employee.id, employee]));
      localOnlyEmployees.forEach((employee) => recoveryById.set(employee.id, structuredClone(employee)));
      pendingTeamRecoverySnapshot.employees = [...recoveryById.values()];
      ['profiles', 'baseSchedules', 'contracts'].forEach((key) => {
        localOnlyEmployees.forEach((employee) => {
          if (state[key]?.[employee.id]) {
            pendingTeamRecoverySnapshot[key][employee.id] = structuredClone(state[key][employee.id]);
          }
        });
      });
    }
    // Cuando Netlify responde, su directorio es la fuente firme. No mezclar altas
    // que solo existan en el cache local porque eso oculta un guardado fallido.
    state.employees = payload.employees;
    state.baseSchedules = mergeBaseSchedules(DEFAULT_BASE_SCHEDULES, state.baseSchedules, state.employees);
    addDefaultProfilesForNewEmployees(state);
    renderEmployeeChoiceButtons();
  } catch (_) {
    // En uso local sin backend se conserva el Team guardado en el navegador.
  }
}

function init() {
  // Migrate state: ensure new keys exist for older stored data
  if (!state.contracts) state.contracts = {};
  if (!state.budgets) state.budgets = {};
  if (!state.payrollSettlements) state.payrollSettlements = {};
  if (!state.locationBudgets) state.locationBudgets = { [DEFAULT_LOCATION_ID]: state.budgets };
  if (!state.locationSettings) state.locationSettings = structuredClone(DEFAULT_LOCATION_SETTINGS);
  if (!Array.isArray(state.employees)) state.employees = structuredClone(DEFAULT_EMPLOYEES);
  if (!Array.isArray(state.wasteRecords)) state.wasteRecords = [];
  state.employees = mergeDefaultEmployees(state.employees);
  removePabloFromState(state);
  state.baseSchedules = mergeBaseSchedules(DEFAULT_BASE_SCHEDULES, state.baseSchedules, state.employees);
  addDefaultProfilesForNewEmployees(state);
  tagLegacyRecordsWithLocation(state);
  mountRrhhPanels();
  populateSelectors();
  bindEvents();
  initFichasContratos();
  hydrateSettingsForm();
  setTodayDefaults();
  initFinanzas();
  render();
  // Carga automática de datos históricos (o re-carga si la versión cambió)
  const HIST_VERSION = '2';
  if (appRole !== 'visitor' && state.historicalLoaded !== HIST_VERSION) {
    loadHistoricalData(HIST_VERSION);
  }
}

async function loadHistoricalData(version) {
  try {
    const resp = await fetch('/historical_data.json');
    if (!resp.ok) return;
    const hist = await resp.json();
    // Reemplazar todos los registros históricos con los del JSON actualizado
    state.sales    = [
      ...state.sales.filter(s => !s.id?.startsWith('hist-')),
      ...hist.sales.map((sale) => ({ ...sale, locationId: DEFAULT_LOCATION_ID })),
    ];
    state.expenses = [
      ...state.expenses.filter(e => !e.id?.startsWith('hist-')),
      ...hist.expenses.map((expense) => ({ ...expense, locationId: DEFAULT_LOCATION_ID })),
    ];
    state.historicalLoaded = version;
    saveState();
    render();
  } catch (e) {
    // silencioso — si no hay archivo simplemente no carga
  }
}

function bindEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setActiveTab(button.dataset.tab));
  });

  document.querySelectorAll("[data-home-scope]").forEach((button) => {
    button.addEventListener("click", () => {
      adminHomeScope = button.dataset.homeScope === "store" ? "store" : "both";
      document.querySelectorAll("[data-home-scope]").forEach((candidate) => {
        candidate.classList.toggle("is-active", candidate.dataset.homeScope === adminHomeScope);
      });
      renderAdminHome();
    });
  });

  els.adminHomeDateTrigger?.addEventListener("click", () => {
    const controls = els.adminHomeDateControls;
    const input = els.adminHomeDateInput;
    if (!controls || !input) return;
    controls.hidden = false;
    els.adminHomeDateTrigger.setAttribute("aria-expanded", "true");
    input.max = toDateInput(new Date());
    input.value = adminHomeSelectedDate || input.max;
    try {
      if (typeof input.showPicker === "function") input.showPicker();
      else input.focus();
    } catch (_error) {
      input.focus();
    }
  });
  els.adminHomeDateInput?.addEventListener("change", (event) => {
    const selectedKey = event.target.value;
    const selectedDate = selectedKey ? parseDateKey(selectedKey) : null;
    const todayKey = toDateInput(new Date());
    if (!selectedDate || toDateInput(selectedDate) !== selectedKey || selectedKey > todayKey) {
      event.target.value = adminHomeSelectedDate || todayKey;
      return;
    }
    adminHomeSelectedDate = selectedKey === todayKey ? null : selectedKey;
    els.adminHomeDateControls.hidden = true;
    els.adminHomeDateTrigger.setAttribute("aria-expanded", "false");
    renderAdminHome();
  });
  els.adminHomeToday?.addEventListener("click", () => {
    adminHomeSelectedDate = null;
    els.adminHomeDateControls.hidden = true;
    els.adminHomeDateTrigger.setAttribute("aria-expanded", "false");
    renderAdminHome();
  });

  els.prevMonth.addEventListener("click", () => {
    activeMonth = addMonths(activeMonth, -1);
    storeHoursActiveMonth = firstDayOfMonth(activeMonth);
    render();
  });

  els.nextMonth.addEventListener("click", () => {
    activeMonth = addMonths(activeMonth, 1);
    storeHoursActiveMonth = firstDayOfMonth(activeMonth);
    render();
  });

  els.monthPicker.addEventListener("change", (event) => {
    if (!event.target.value) return;
    const [year, month] = event.target.value.split("-").map(Number);
    activeMonth = new Date(year, month - 1, 1);
    storeHoursActiveMonth = firstDayOfMonth(activeMonth);
    render();
  });

  els.employeeLegend.addEventListener("click", (event) => {
    if (event.target.closest("[data-hours-warning]")) {
      renderMonthlyHoursWarning(true);
      return;
    }
    const button = event.target.closest("[data-grid-employee]");
    if (!button) return;
    const hidden = getHiddenGridEmployees();
    const employeeId = button.dataset.gridEmployee;
    if (hidden.has(employeeId)) hidden.delete(employeeId);
    else hidden.add(employeeId);
    renderLegend();
    renderSchedule();
    renderMetrics();
  });

  els.addScheduleShift?.addEventListener("click", openNewShiftEditor);

  els.scheduleTable.addEventListener("click", (event) => {
    const shiftButton = event.target.closest("[data-edit-shift]");
    if (!shiftButton || appRole !== "admin") return;
    openShiftEditor(shiftButton);
  });
  els.mobileScheduleList?.addEventListener("click", (event) => {
    const shiftButton = event.target.closest("[data-edit-shift]");
    if (!shiftButton || appRole !== "admin") return;
    openShiftEditor(shiftButton);
  });
  els.mobileSchedulePrevWeek?.addEventListener("click", () => changeMobileScheduleWeek(-1));
  els.mobileScheduleNextWeek?.addEventListener("click", () => changeMobileScheduleWeek(1));
  els.mobileScheduleMode?.addEventListener("click", () => {
    mobileScheduleFullMonth = !mobileScheduleFullMonth;
    renderSchedule();
  });
  els.shiftEditorClose.addEventListener("click", closeShiftEditor);
  els.shiftEditorModal.addEventListener("click", (event) => {
    if (event.target === els.shiftEditorModal) closeShiftEditor();
  });
  els.shiftEditorForm.addEventListener("submit", saveShiftEditorChanges);
  [els.shiftEditorStart, els.shiftEditorEnd].forEach((input) => {
    input.addEventListener("input", syncShiftEditorDuration);
  });
  els.shiftEditorDate.addEventListener("change", () => {
    populateShiftEditorEmployees(els.shiftEditorDate.value, els.shiftEditorEmployee.value);
    syncShiftEditorHeading();
  });
  els.shiftEditorEmployee.addEventListener("change", syncShiftEditorHeading);
  els.shiftEditorForm.querySelectorAll("[data-shift-move]").forEach((button) => {
    button.addEventListener("click", () => adjustShiftEditorMove(Number(button.dataset.shiftMove)));
  });
  els.shiftEditorForm.querySelectorAll("[data-shift-duration]").forEach((button) => {
    button.addEventListener("click", () => adjustShiftEditorDuration(Number(button.dataset.shiftDuration)));
  });
  els.shiftEditorDuplicate.addEventListener("click", duplicateShiftFromEditor);
  els.shiftEditorDelete.addEventListener("click", deleteShiftFromEditor);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !els.shiftEditorModal.hidden) closeShiftEditor();
  });

  els.storeHoursPrevMonth.addEventListener("click", () => {
    storeHoursActiveMonth = addMonths(storeHoursActiveMonth, -1);
    renderStoreHoursEditor();
  });
  els.storeHoursNextMonth.addEventListener("click", () => {
    storeHoursActiveMonth = addMonths(storeHoursActiveMonth, 1);
    renderStoreHoursEditor();
  });
  els.storeHoursMonth.addEventListener("change", (event) => {
    if (!event.target.value) return;
    const [year, month] = event.target.value.split("-").map(Number);
    storeHoursActiveMonth = new Date(year, month - 1, 1);
    renderStoreHoursEditor();
  });
  const markRegularOpeningPending = () => {
    storeHoursGeneralDrafts.set(activeLocationId, {
      effectiveFrom: els.storeHoursGeneralFrom.value,
      periods: readRegularOpeningForm(),
    });
    setRegularOpeningFeedback("Cambios sin guardar", "pending");
  };
  els.storeHoursGeneralForm.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", markRegularOpeningPending);
    input.addEventListener("change", markRegularOpeningPending);
  });
  els.storeHoursGeneralHistory.addEventListener("click", (event) => {
    const button = event.target.closest("[data-general-rule-date]");
    if (!button) return;
    const locationId = activeLocationId;
    if (storeHoursGeneralDrafts.has(locationId)
      && !confirm("Hay cambios de horario general sin guardar. ¿Querés descartarlos?")) return;
    storeHoursGeneralDrafts.delete(locationId);
    const dateKey = button.dataset.generalRuleDate;
    fillRegularOpeningForm(dateKey, regularOpeningPeriodsForForm(dateKey, locationId));
    setRegularOpeningFeedback("", "");
  });
  els.storeHoursGeneralForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const locationId = activeLocationId;
    const effectiveFrom = els.storeHoursGeneralFrom.value;
    const periods = readRegularOpeningForm();
    if (!effectiveFrom || Object.values(periods).some((hours) => !hours.open || !hours.close || hours.open >= hours.close)) {
      setRegularOpeningFeedback("Revisá la fecha y que cada cierre sea posterior a la apertura.", "error");
      return;
    }
    const controls = [...els.storeHoursGeneralForm.querySelectorAll("input, button")];
    controls.forEach((control) => { control.disabled = true; });
    setRegularOpeningFeedback("Guardando en Netlify...", "saving");
    const result = await saveRegularOpeningSchedule(effectiveFrom, periods, locationId);
    controls.forEach((control) => { control.disabled = false; });
    if (result.ok) storeHoursGeneralDrafts.delete(locationId);
    if (activeLocationId !== locationId) return;
    if (!result.ok) {
      setRegularOpeningFeedback(`${result.error || "No se pudo confirmar en Netlify."} Reintentá guardar.`, "error");
      return;
    }
    renderStoreHoursEditor();
    setRegularOpeningFeedback(result.local
      ? "Guardado sólo en este navegador; Netlify no está conectado."
      : "Horario general confirmado en Netlify.", result.local ? "pending" : "success");
  });

  els.exportCsv.addEventListener("click", exportCsv);
  els.printWeekPdf.addEventListener("click", exportSelectedWeekPdf);
  els.printPdf.addEventListener("click", exportActiveMonthPdf);
  els.pdfWeekPicker.addEventListener("change", (event) => {
    selectedPdfWeekStart = event.target.value;
  });
  els.punchForm.addEventListener("submit", handlePunch);
  els.mockOnTime.addEventListener("click", createMockPunches);
  els.emailLateReport.addEventListener("click", sendLateReport);
  els.changeForm.addEventListener("submit", handleChangeRequest);
  document.querySelector("#changeSearch").addEventListener("input", renderChanges);
  document.querySelector("#vacationYear").addEventListener("input", () => renderVacationSummary(getLocationChanges()));
  els.changeReason.addEventListener("change", syncAdminChangeForm);
  els.changeDate.addEventListener("change", syncAdminChangeForm);
  els.changeDateEnd.addEventListener("change", syncAdminChangeForm);
  els.trafficForm.addEventListener("submit", handleTrafficImport);
  els.loadTrafficSample.addEventListener("click", loadTrafficSample);
  els.trafficPrevMonth?.addEventListener("click", () => {
    trafficActiveMonth = addMonths(trafficActiveMonth, -1);
    renderTraffic();
    if (appRole === 'admin') syncBistrosoftTrafficMonth(true);
  });
  els.trafficNextMonth?.addEventListener("click", () => {
    trafficActiveMonth = addMonths(trafficActiveMonth, 1);
    renderTraffic();
    if (appRole === 'admin') syncBistrosoftTrafficMonth(true);
  });
  els.saveSettings.addEventListener("click", saveSettings);
  els.addHoliday.addEventListener("click", addHoliday);
  els.backupExport.addEventListener("click", exportStateBackup);
  els.backupImportButton.addEventListener("click", chooseStateBackupFile);
  els.backupImportFile.addEventListener("change", importStateBackupFile);
  bindPastryEvents(document.querySelector("#pastryContent"));
}

function populateSelectors() {
  const employees = getEmployees();
  const employeeOptions = employees.map((employee) => {
    return `<option value="${employee.id}">${employee.label} - ${employee.role}</option>`;
  }).join("");

  els.punchEmployee.innerHTML = employeeOptions;
  els.changeEmployee.innerHTML = employeeOptions;
  els.replacementEmployee.innerHTML = [
    `<option value="">Sin reemplazo</option>`,
    ...employees.map((employee) => `<option value="${employee.id}">${employee.label}</option>`),
  ].join("");
}

function setTodayDefaults() {
  const today = toDateInput(new Date());
  els.changeDate.value = today;
  els.changeDateEnd.value = today;
  els.holidayDate.value = today;
  document.querySelector('#finExpDate').value = today;
  const manualSaleDate = document.querySelector('#finManualSaleDate');
  if (manualSaleDate) manualSaleDate.value = today;
  const teamActiveFrom = document.querySelector('#teamMemberActiveFrom');
  if (teamActiveFrom) teamActiveFrom.value = today;
  syncAdminChangeForm();
}

function syncAdminChangeForm() {
  const leave = isLeaveReason(els.changeReason?.value);
  const extra = isExtraReason(els.changeReason?.value);
  const ranged = isRangeChangeReason(els.changeReason?.value);
  const dateEndField = document.querySelector("[data-change-end-date]");
  const rangeNote = document.querySelector("[data-change-range-note]");
  if (!els.changeDateEnd) return;
  els.changeDateEnd.min = els.changeDate.value || "";
  if (!els.changeDateEnd.value || els.changeDateEnd.value < els.changeDate.value) {
    els.changeDateEnd.value = els.changeDate.value;
  }
  els.changeDateEnd.required = ranged;
  dateEndField.hidden = !ranged;
  rangeNote.hidden = !ranged;
  rangeNote.textContent = leave
    ? "VACACIONES y LICENCIA se aplican a jornada completa durante todo el intervalo."
    : "El horario extra se repetirá en cada día del intervalo elegido.";
  document.querySelectorAll("[data-change-time-field]").forEach((field) => {
    field.hidden = leave;
    field.querySelector("input").disabled = leave;
  });
  document.querySelector("[data-change-action-field]").hidden = leave || extra;
  document.querySelector("[data-change-replacement-field]").hidden = leave || extra;
  const selected = els.replacementEmployee.value;
  const from = els.changeDate.value;
  const until = ranged ? els.changeDateEnd.value : from;
  const replacements = getEmployees().filter((employee) => !isEmployeeOnVacation(employee.id, from, until));
  els.replacementEmployee.innerHTML = '<option value="">Sin reemplazo</option>' + replacements.map((employee) =>
    `<option value="${employee.id}">${escapeHtml(employee.label)}</option>`).join("");
  if (replacements.some((employee) => employee.id === selected)) els.replacementEmployee.value = selected;
  els.replacementEmployee.disabled = leave || extra;
  if (leave) els.changeAction.value = "absence";
  if (extra) els.changeAction.value = "extra";
}

function syncEmployeeChangeForm() {
  const reason = document.querySelector("#empChangeReason");
  const date = document.querySelector("#empChangeDate");
  const dateEnd = document.querySelector("#empChangeDateEnd");
  if (!reason || !date || !dateEnd) return;
  const leave = isLeaveReason(reason.value);
  const extra = isExtraReason(reason.value);
  const ranged = isRangeChangeReason(reason.value);
  dateEnd.min = date.value || "";
  if (!dateEnd.value || dateEnd.value < date.value) dateEnd.value = date.value;
  dateEnd.required = ranged;
  document.querySelector("[data-emp-change-end-date]").hidden = !ranged;
  const rangeNote = document.querySelector("[data-emp-change-range-note]");
  rangeNote.hidden = !ranged;
  rangeNote.textContent = leave
    ? "VACACIONES y LICENCIA se aplican a jornada completa durante todo el intervalo."
    : "El horario extra se repetirá en cada día del intervalo elegido.";
  document.querySelectorAll("[data-emp-change-time]").forEach((field) => {
    field.hidden = leave;
    field.querySelector("input").disabled = leave;
  });
}

function normalizedAccessText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function canAccessPastry() {
  if (appRole === "admin" || appRole === "visitor") return true;
  if (appRole !== "employee" || !activeEmployeeId) return false;
  const employee = getEmployee(activeEmployeeId);
  const profile = getProfile(activeEmployeeId);
  const role = normalizedAccessText(employee?.role);
  const area = normalizedAccessText(profile?.area);
  return role.includes("encargad") || role.includes("pasteler") || area.includes("pasteler");
}

function updatePastryAccessVisibility() {
  const adminButton = document.querySelector('.nav-item[data-tab="pastry"]');
  if (adminButton) adminButton.hidden = appRole !== "admin";
  const employeeButton = document.querySelector('.emp-tab[data-emp-tab="pastry"]');
  if (employeeButton) employeeButton.hidden = !(appRole === "employee" && canAccessPastry());
  const adminMobileButton = document.querySelector('[data-admin-mobile-tab="pastry"]');
  if (adminMobileButton) adminMobileButton.hidden = appRole !== "admin";
  const employeeMobileButton = document.querySelector('#employeeMobilePastry');
  if (employeeMobileButton) employeeMobileButton.hidden = !(appRole === "employee" && canAccessPastry());
}

function formatPastryQuantity(value, unit, asNeeded = false, maxValue = null) {
  if (asNeeded) return "A gusto";
  const amount = Number.isFinite(value) ? value : 0;
  const formatter = new Intl.NumberFormat("es-ES", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  });
  const formatted = Number.isFinite(maxValue) && maxValue !== amount
    ? `${formatter.format(amount)}–${formatter.format(maxValue)}`
    : formatter.format(amount);
  return `${formatted} ${unit}`;
}

function renderPastryIngredientRows(recipe, multiplier) {
  let currentGroup = "";
  return recipe.ingredients.map((ingredient) => {
    const nextGroup = ingredient.group || "";
    const groupRow = nextGroup && nextGroup !== currentGroup
      ? `<tr class="pastry-ingredient-group"><th colspan="3">${escapeHtml(nextGroup)}</th></tr>`
      : "";
    currentGroup = nextGroup;
    return `${groupRow}
      <tr>
        <td>${escapeHtml(ingredient.name)}</td>
        <td>${formatPastryQuantity(ingredient.quantity, ingredient.unit, ingredient.asNeeded, ingredient.quantityMax)}</td>
        <td class="pastry-required" data-pastry-total data-quantity="${ingredient.quantity}" data-quantity-max="${ingredient.quantityMax ?? ""}" data-unit="${escapeHtml(ingredient.unit)}" data-as-needed="${ingredient.asNeeded ? "true" : "false"}">
          ${formatPastryQuantity(ingredient.quantity * multiplier, ingredient.unit, ingredient.asNeeded, ingredient.quantityMax == null ? null : ingredient.quantityMax * multiplier)}
        </td>
      </tr>`;
  }).join("");
}

function renderPastryProcedure(procedure) {
  return `
    <article class="pastry-procedure-card">
      <h4>${escapeHtml(procedure.title)}</h4>
      ${procedure.note ? `<p class="pastry-procedure-note">${escapeHtml(procedure.note)}</p>` : ""}
      <ol>${procedure.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
    </article>`;
}

function getPastryRecipes() {
  const saved = state.pastryRecipes || {};
  const defaults = new Set(PASTRY_RECIPES.map((recipe) => recipe.id));
  return [...PASTRY_RECIPES.map((recipe) => saved[recipe.id] || recipe),
    ...Object.values(saved).filter((recipe) => !defaults.has(recipe.id))];
}

function openPastryEditor(recipe = null, proposalId = null) {
  const proposing = appRole === "visitor" && !recipe;
  if ((!proposing && appRole !== "admin") || document.querySelector("#pastryEditor")) return;
  const dialog = document.createElement("dialog");
  dialog.id = "pastryEditor";
  dialog.className = "pastry-editor";
  dialog.setAttribute("aria-labelledby", "pastryEditorTitle");
  dialog.innerHTML = `
    <form>
      <h2 id="pastryEditorTitle">${proposing ? "Proponer receta" : proposalId ? "Revisar propuesta" : recipe ? "Editar receta" : "Nueva receta"}</h2>
      <label>Nombre<input name="name" required maxlength="120" value="${escapeHtml(recipe?.name || "")}"></label>
      <label>Rinde por preparación<input name="yieldLabel" required maxlength="160" value="${escapeHtml(recipe?.yieldLabel || "")}"></label>
      <label>Nota de la receta<textarea name="sourceNote" maxlength="800" rows="2">${escapeHtml(recipe?.sourceNote || "")}</textarea></label>
      <h3>Ingredientes para 1 preparación</h3>
      <div data-pastry-edit-list="ingredient"></div>
      <button type="button" class="mini-button" data-add-row="ingredient">+ Ingrediente</button>
      <h3>Procedimiento</h3>
      <div data-pastry-edit-list="procedure"></div>
      <button type="button" class="mini-button" data-add-row="procedure">+ Etapa</button>
      <p data-pastry-editor-status role="status"></p>
      <footer><button type="submit" class="primary-button">${proposing ? "Enviar propuesta" : "Guardar receta"}</button>
      <button type="button" class="ghost-button" data-pastry-editor-close>Cancelar</button></footer>
    </form>`;
  const form = dialog.querySelector("form");
  const status = form.querySelector("[data-pastry-editor-status]");
  const text = (value) => escapeHtml(String(value ?? ""));
  function addRow(kind, item = {}) {
    const row = document.createElement("fieldset");
    row.className = "pastry-editor-row";
    const ingredient = kind === "ingredient";
    row.innerHTML = ingredient ? `
      <legend>Ingrediente</legend>
      <div class="pastry-editor-fields">
        <label>Nombre<input data-value="name" required maxlength="120" value="${text(item.name)}"></label>
        <label>Grupo (opcional)<input data-value="group" maxlength="80" value="${text(item.group)}"></label>
        <label>Cantidad<input data-value="quantity" required type="number" min="0" step="any" value="${text(item.quantity)}"></label>
        <label>Máximo (opcional)<input data-value="quantityMax" type="number" min="0" step="any" value="${text(item.quantityMax)}"></label>
        <label>Unidad<input data-value="unit" required maxlength="30" placeholder="g, ml, u" value="${text(item.unit)}"></label>
        <label><input data-value="asNeeded" type="checkbox" ${item.asNeeded ? "checked" : ""}> A gusto</label>
      </div>` : `
      <legend>Etapa</legend>
      <label>Título<input data-value="title" required maxlength="100" value="${text(item.title || "Procedimiento")}"></label>
      <label>Nota (opcional)<textarea data-value="note" maxlength="800" rows="2">${text(item.note)}</textarea></label>
      <label>Pasos (uno por línea)<textarea data-value="steps" required rows="4">${text(item.steps?.join("\n"))}</textarea></label>`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "mini-button";
    remove.textContent = ingredient ? "Quitar ingrediente" : "Quitar etapa";
    remove.addEventListener("click", () => row.remove());
    row.append(remove);
    if (ingredient) {
      const checkbox = row.querySelector('[data-value="asNeeded"]');
      const sync = () => row.querySelectorAll('[data-value="quantity"], [data-value="quantityMax"], [data-value="unit"]')
        .forEach((input) => { input.disabled = checkbox.checked; });
      checkbox.addEventListener("change", sync);
      sync();
    }
    form.querySelector(`[data-pastry-edit-list="${kind}"]`).append(row);
  }
  (recipe?.ingredients || [{}]).forEach((item) => addRow("ingredient", item));
  (recipe?.procedures || [{}]).forEach((item) => addRow("procedure", item));
  form.querySelectorAll("[data-add-row]").forEach((button) => button.onclick = () => addRow(button.dataset.addRow));
  form.querySelector("[data-pastry-editor-close]").onclick = () => dialog.close();
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  const id = recipe?.id || `recipe-${crypto.randomUUID()}`;
  const expectedVersion = proposalId ? null : recipe?.version || null;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (appRole !== "admin" && !proposing) return;
    const rows = (kind) => Array.from(form.querySelectorAll(`[data-pastry-edit-list="${kind}"] fieldset`),
      (row) => Object.fromEntries(Array.from(row.querySelectorAll("[data-value]"), (input) =>
        [input.dataset.value, input.type === "checkbox" ? input.checked : input.value.trim()])));
    const fields = Object.fromEntries(new FormData(form));
    const next = {
      id, ...fields,
      ingredients: rows("ingredient").map((item) => ({
        ...item, quantity: item.asNeeded ? 0 : Number(item.quantity),
        quantityMax: item.asNeeded || item.quantityMax === "" ? null : Number(item.quantityMax),
      })),
      procedures: rows("procedure").map((section) => ({
        ...section, steps: section.steps.split(/\r?\n/).map((step) => step.trim()).filter(Boolean),
      })),
    };
    if (!next.name.trim() || !next.yieldLabel.trim() || !next.ingredients.length
      || !next.procedures.length || next.procedures.some((section) => !section.steps.length)
      || next.ingredients.some((item) => !item.asNeeded && item.quantityMax !== null && item.quantityMax < item.quantity)) {
      status.textContent = "Revisá el nombre, el rendimiento, los ingredientes, las cantidades y los pasos.";
      return;
    }
    const version = crypto.randomUUID();
    const controls = Array.from(form.elements).filter((item) => !item.disabled && item.tagName !== "FIELDSET");
    controls.forEach((item) => { item.disabled = true; });
    const preventClose = (cancel) => cancel.preventDefault();
    dialog.addEventListener("cancel", preventClose);
    status.textContent = "Guardando receta…";
    const result = await sendSharedMutation("/api/pastry-recipe", { recipe: next, expectedVersion, version, proposalId },
      proposing ? "No se pudo enviar la propuesta." : "No se pudo guardar la receta.", proposing ? "POST" : "PUT");
    dialog.removeEventListener("cancel", preventClose);
    controls.forEach((item) => { item.disabled = false; });
    if (proposing && result.ok && result.payload?.proposed) {
      dialog.close();
      alert("Propuesta enviada para revisión.");
      return;
    }
    if (!result.ok || (!result.local && !result.payload?.recipe)) {
      status.textContent = result.error || "El servidor no confirmó el guardado.";
      return;
    }
    (state.pastryRecipes ||= {})[id] = result.payload?.recipe || { ...next, version };
    if (proposalId) delete state.pastryProposals?.[proposalId];
    if (!result.local) sharedStateEtag = null;
    saveState({ shared: false });
    activePastryRecipeId = id;
    dialog.close();
    renderPasteleria();
  });
  document.body.append(dialog);
  dialog.showModal();
}

function renderPastryContainer(container) {
  if (!container) return;
  const recipes = getPastryRecipes();
  const recipe = recipes.find((entry) => entry.id === activePastryRecipeId) || recipes[0];
  const multiplier = pastryRecipeQuantities[recipe.id] ?? 1;
  container.innerHTML = `
    <div class="pastry-page-heading">
      <div>
        <p class="eyebrow">Producción del día</p>
        <h2>Pastelería</h2>
        <p>Elegí una receta e indicá cuántas preparaciones vas a hacer. La materia prima se calcula en el momento.</p>
      </div>
    </div>
    <div class="pastry-actions">
      <button type="button" class="ghost-button" data-pastry-print>Imprimir recetario completo · PDF</button>
      ${appRole === "admin" ? '<button type="button" class="ghost-button" data-pastry-edit>Editar receta</button><button type="button" class="primary-button" data-pastry-new>Nueva receta</button>' : appRole === "visitor" ? '<button type="button" class="ghost-button" data-pastry-new>Proponer receta</button>' : ""}
    </div>
    ${appRole === "admin" && Object.keys(state.pastryProposals || {}).length ? `<section class="list-surface"><h3>Recetas propuestas</h3>
      ${Object.values(state.pastryProposals).map((item) => `<div class="event-topline"><span>${escapeHtml(item.name)}</span>
        <button type="button" class="mini-button" data-review-recipe="${escapeHtml(item.id)}">Revisar</button>
        <button type="button" class="mini-button danger" data-reject-recipe="${escapeHtml(item.id)}">Descartar</button></div>`).join("")}</section>` : ""}
    <div class="pastry-recipe-tabs" role="tablist" aria-label="Recetas de pastelería">
      ${recipes.map((entry) => `
        <button class="pastry-recipe-tab${entry.id === recipe.id ? " is-active" : ""}" type="button"
          data-pastry-recipe="${entry.id}" role="tab" aria-selected="${entry.id === recipe.id}">
          ${escapeHtml(entry.name)}
        </button>`).join("")}
    </div>
    <article class="pastry-recipe-card" data-pastry-card="${recipe.id}">
      <div class="pastry-recipe-header">
        <div>
          <p class="eyebrow">Receta base</p>
          <h3>${escapeHtml(recipe.name)}</h3>
          <p class="pastry-yield">Rinde: <strong>${escapeHtml(recipe.yieldLabel)}</strong></p>
        </div>
        <label class="pastry-batch-control">
          <span>Recetas a preparar</span>
          <input type="number" min="0.25" step="0.25" value="${multiplier}" data-pastry-batches="${recipe.id}" inputmode="decimal" />
        </label>
      </div>
      ${recipe.sourceNote ? `<p class="pastry-source-note">${escapeHtml(recipe.sourceNote)}</p>` : ""}
      <div class="pastry-recipe-layout">
        <section class="pastry-ingredients">
          <h4>Ingredientes y materia prima</h4>
          <div class="pastry-table-wrap">
            <table class="pastry-table">
              <thead><tr><th>Ingrediente</th><th>Receta base</th><th>Necesario ahora</th></tr></thead>
              <tbody>${renderPastryIngredientRows(recipe, multiplier)}</tbody>
            </table>
          </div>
        </section>
        <section class="pastry-procedures">
          <h4>Procedimiento</h4>
          <div class="pastry-procedure-list">
            ${recipe.procedures.map(renderPastryProcedure).join("")}
          </div>
        </section>
      </div>
    </article>`;
}

function printPastryRecipes() {
  if (!canAccessPastry()) return;
  const printable = window.open("", "_blank");
  if (!printable) {
    alert("Permití las ventanas emergentes para abrir el recetario.");
    return;
  }
  const recipes = getPastryRecipes();
  const pages = recipes.map((recipe, index) => `
    <article class="recipe">
      <header><p>ÖSS KAFFE · RECETARIO DE PASTELERÍA · ${index + 1} / ${recipes.length}</p>
      <h1>${escapeHtml(recipe.name)}</h1>
      <p><strong>1 preparación</strong> · Rinde: ${escapeHtml(recipe.yieldLabel)}</p></header>
      ${recipe.sourceNote ? `<p class="note">${escapeHtml(recipe.sourceNote)}</p>` : ""}
      <div class="recipe-layout">
        <section><h2>Ingredientes</h2><table><tbody>${renderPastryIngredientRows(recipe, 1)}</tbody></table></section>
        <section><h2>Procedimiento</h2>${recipe.procedures.map(renderPastryProcedure).join("")}</section>
      </div>
    </article>`).join("");
  printable.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8">
    <title>Recetario ÖSS Kaffe · 1 preparación</title>
    <style>
      @page { size: A4; margin: 13mm; }
      body { font: 11pt/1.36 system-ui, sans-serif; color: #192c33; max-width: 185mm; margin: 0 auto; }
      .toolbar { padding: 12px 0; }
      .recipe { break-after: page; }
      .recipe:last-child { break-after: auto; }
      header { border-bottom: 2px solid #416877; margin-bottom: 10px; }
      header p:first-child { color: #416877; font-size: 9pt; font-weight: 700; letter-spacing: .05em; }
      h1 { font-size: 24pt; margin: 4px 0; }
      h2 { font-size: 12pt; margin: 0 0 8px; }
      h4 { font-size: 10pt; margin: 0 0 5px; }
      .note, .pastry-procedure-note { font-size: 9pt; color: #416877; }
      .recipe-layout { display: grid; grid-template-columns: 38% 1fr; gap: 5mm; align-items: start; }
      table { border-collapse: collapse; width: 100%; font-size: 9pt; }
      th, td { border-bottom: 1px solid #d4e6ec; padding: 3px 0; text-align: left; }
      td:nth-child(2) { text-align: right; padding-left: 4px; }
      td[data-pastry-total] { display: none; }
      ol { padding-left: 18px; margin: 0 0 10px; }
      li { margin-bottom: 4px; }
      @media print { .toolbar { display: none; } body { font-size: 10pt; } }
    </style></head><body><div class="toolbar"><button type="button">Imprimir o guardar como PDF</button></div>
    ${pages}</body></html>`);
  printable.document.close();
  printable.document.querySelector("button").onclick = () => printable.print();
  printable.focus();
  printable.print();
}

function renderPasteleria() {
  updatePastryAccessVisibility();
  const adminContainer = document.querySelector("#pastryContent");
  const employeeContainer = document.querySelector("#empPastryContent");
  if (["admin", "visitor"].includes(appRole)) renderPastryContainer(adminContainer);
  else if (adminContainer) adminContainer.innerHTML = "";
  if (appRole === "employee" && canAccessPastry()) renderPastryContainer(employeeContainer);
  else if (employeeContainer) employeeContainer.innerHTML = "";
}

function updatePastryCalculation(container, recipeId, value) {
  const recipe = getPastryRecipes().find((entry) => entry.id === recipeId);
  if (!container || !recipe) return;
  const multiplier = Number.isFinite(value) && value >= 0 ? value : 0;
  pastryRecipeQuantities[recipeId] = multiplier;
  container.querySelectorAll("[data-pastry-total]").forEach((cell) => {
    const baseQuantity = Number(cell.dataset.quantity || 0);
    const maxQuantity = cell.dataset.quantityMax ? Number(cell.dataset.quantityMax) : null;
    cell.textContent = formatPastryQuantity(baseQuantity * multiplier, cell.dataset.unit || "", cell.dataset.asNeeded === "true", maxQuantity == null ? null : maxQuantity * multiplier);
  });
}

function bindPastryEvents(container) {
  if (!container || container.dataset.pastryBound === "true") return;
  container.dataset.pastryBound = "true";
  container.addEventListener("click", (event) => {
    const review = event.target.closest("[data-review-recipe]");
    if (review && appRole === "admin") {
      const id = review.dataset.reviewRecipe;
      return openPastryEditor(state.pastryProposals?.[id], id);
    }
    const reject = event.target.closest("[data-reject-recipe]");
    if (reject && appRole === "admin") {
      if (!confirm("¿Descartar esta propuesta?")) return;
      const proposalId = reject.dataset.rejectRecipe;
      reject.disabled = true;
      sendSharedMutation("/api/pastry-recipe", { action: "reject-proposal", proposalId }, "No se pudo descartar la propuesta.")
        .then((result) => {
          if (!result.ok) { reject.disabled = false; alert(result.error); return; }
          delete state.pastryProposals?.[proposalId];
          sharedStateEtag = null;
          renderPasteleria();
        });
      return;
    }
    if (event.target.closest("[data-pastry-new]")) return openPastryEditor();
    if (event.target.closest("[data-pastry-edit]")) {
      const id = container.querySelector("[data-pastry-card]")?.dataset.pastryCard;
      return openPastryEditor(getPastryRecipes().find((recipe) => recipe.id === id));
    }
    if (event.target.closest("[data-pastry-print]")) {
      printPastryRecipes();
      return;
    }
    const button = event.target.closest("[data-pastry-recipe]");
    if (!button) return;
    activePastryRecipeId = button.dataset.pastryRecipe;
    renderPasteleria();
  });
  container.addEventListener("input", (event) => {
    const input = event.target.closest("[data-pastry-batches]");
    if (!input) return;
    updatePastryCalculation(container, input.dataset.pastryBatches, Number(input.value));
  });
}

function setActiveTab(tab) {
  if (tab === "pastry" && !["admin", "visitor"].includes(appRole)) return;
  if (appRole === "visitor" && !["home", "schedule", "pastry", "fichas", "traffic", "finanzas", "reports"].includes(tab)) return;
  if (tab === 'punch' || tab === 'changes') {
    setActiveFichasTab(tab);
    tab = 'fichas';
  }
  activeAdminTab = tab;
  if (tab !== "schedule") document.querySelector("#monthlyHoursWarning").close();
  if (tab === "finanzas") resetFinTodayView();
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tab);
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("is-visible", panel.dataset.panel === tab);
  });

  // Topbar y KPIs solo visibles en Grilla
  const isSchedule = tab === "schedule";
  const metricsGrid = document.querySelector(".metrics-grid");
  if (metricsGrid) metricsGrid.style.display = isSchedule ? "" : "none";
  const topbar = document.querySelector(".topbar");
  if (topbar) topbar.style.display = isSchedule ? "" : "none";
  syncAdminMobileNavigation();
  closeMobileMore("admin");
  if (tab === "reports") {
    setActiveFinTab(activeReportTab);
    return;
  }
  renderActiveAdminPanel(tab);
}

function renderActiveAdminPanel(tab = activeAdminTab) {
  if (tab === "home") renderAdminHome();
  else if (tab === "schedule") {
    renderPdfWeekPicker();
    renderLegend();
    renderSchedule();
    if (appRole !== "visitor") renderStoreHoursEditor();
    renderMetrics();
  } else if (tab === "pastry") renderPasteleria();
  else if (tab === "fichas") {
    renderAdminFichas();
    if (appRole === "visitor") {
      if (activeFichasTab === "vacations") renderVacationSummary(getLocationChanges(), "visitorVacationYear", "visitorVacationSummary");
      return;
    }
    // Una sincronización en segundo plano no debe borrar un importe que se está escribiendo.
    if (!document.activeElement?.matches('#contratosPanel .contratos-input, #contratosPanel .settlement-input')) renderContratosPanel();
    renderPersonnelPanel();
    if (activeFichasTab === 'punch') renderPunches();
    if (activeFichasTab === 'changes') renderChanges();
  } else if (tab === "traffic") renderTraffic();
  else if (tab === "finanzas" || tab === "reports") renderFinanzas();
  else if (tab === "settings") renderHolidays();
}

const EXPENSE_RECEIPTS_KEY = "oss-expense-receipts-v1";
let expenseReceipts;
let unconfirmedExpenseIds = new Set();
let pendingExpenseDraft = null;
let expenseVerificationPending = false;

function getExpenseReceipts() {
  if (!expenseReceipts) {
    try { expenseReceipts = JSON.parse(localStorage.getItem(EXPENSE_RECEIPTS_KEY)) || {}; }
    catch (_) { expenseReceipts = {}; }
  }
  return expenseReceipts;
}

function saveExpenseReceipts() {
  try { localStorage.setItem(EXPENSE_RECEIPTS_KEY, JSON.stringify(getExpenseReceipts())); }
  catch (_) { /* La copia en memoria sigue disponible. */ }
}

function protectConfirmedExpenses(nextState) {
  const receipts = getExpenseReceipts();
  nextState.expenses = [...(nextState.expenses || [])];
  const present = new Set(nextState.expenses.map((expense) => expense.id));
  const missing = new Set();
  let receiptsChanged = false;
  for (const [id, receipt] of Object.entries(receipts)) {
    if (nextState.expenseDeletionTombstones?.[id] ||
        (present.has(id) && Date.now() - receipt.checkedAt > 7 * 86400000)) {
      delete receipts[id];
      receiptsChanged = true;
    } else if (!present.has(id)) {
      nextState.expenses.push(receipt.expense);
      missing.add(id);
    }
  }
  if (receiptsChanged) saveExpenseReceipts();
  unconfirmedExpenseIds = missing;
  expenseVerificationPending = false;
}

function renderExpenseRecoveryWarning() {
  const warning = document.querySelector("#expenseRecoveryWarning");
  const visible = appRole === "admin" && unconfirmedExpenseIds.size > 0;
  warning.hidden = !visible;
  if (!visible) return;
  const details = [...unconfirmedExpenseIds].map((id) => {
    const expense = getExpenseReceipts()[id].expense;
    return `${getLocation(expense.locationId).label} · ${expense.date} · ${formatEur(expense.amount)}`;
  }).join(" | ");
  warning.querySelector("span").textContent =
    `Netlify dejó de mostrar ${unconfirmedExpenseIds.size} gasto(s) confirmado(s). Conservamos la copia en este navegador. ${details}`;
  const button = warning.querySelector("button");
  button.onclick = async () => {
    button.disabled = true;
    try {
      for (const id of [...unconfirmedExpenseIds]) {
        const receipt = getExpenseReceipts()[id];
        if (!receipt) continue;
        const result = await persistExpenseMutation({ action: "upsert", expense: receipt.expense, expectedUpdatedAt: null });
        if (!result.ok) { alert(result.error || "Netlify no confirmó la recuperación."); break; }
        state.expenses = state.expenses.map((expense) => expense.id === id ? result.payload.expense : expense);
        unconfirmedExpenseIds.delete(id);
      }
      saveState({ shared: false });
      render();
    } finally { button.disabled = false; }
  };
}

function render() {
  renderExpenseRecoveryWarning();
  const year = activeMonth.getFullYear();
  const month = activeMonth.getMonth();
  els.monthTitle.textContent = `Grilla ${getLocation().label} · ${MONTH_NAMES[month]} ${year}`;
  els.monthPicker.value = `${year}-${String(month + 1).padStart(2, "0")}`;
  renderActiveAdminPanel();
}

function getMondayForDate(date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const offset = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - offset);
  return monday;
}

function addCalendarDays(date, amount) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  result.setDate(result.getDate() + amount);
  return result;
}

function getMonthWeekRanges(monthDate = activeMonth) {
  const first = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
  const last = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0);
  const ranges = [];
  let monday = getMondayForDate(first);
  while (monday <= last) {
    const sunday = addCalendarDays(monday, 6);
    ranges.push({
      start: toDateInput(monday),
      end: toDateInput(sunday),
    });
    monday = addCalendarDays(monday, 7);
  }
  return ranges;
}

function getDateKeysInRange(startKey, endKey) {
  const dates = [];
  const cursor = parseDateKey(startKey);
  const last = parseDateKey(endKey);
  while (cursor <= last) {
    dates.push(toDateInput(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function formatWeekPickerRange(range) {
  const start = parseDateKey(range.start);
  const end = parseDateKey(range.end);
  const startMonth = MONTH_NAMES[start.getMonth()].slice(0, 3).toUpperCase();
  const endMonth = MONTH_NAMES[end.getMonth()].slice(0, 3).toUpperCase();
  return `${start.getDate()} ${startMonth} - ${end.getDate()} ${endMonth}`;
}

function renderPdfWeekPicker() {
  if (!els.pdfWeekPicker) return;
  const ranges = getMonthWeekRanges(activeMonth);
  const values = new Set(ranges.map((range) => range.start));
  if (!values.has(selectedPdfWeekStart)) {
    const todayKey = toDateInput(new Date());
    selectedPdfWeekStart = ranges.find((range) => todayKey >= range.start && todayKey <= range.end)?.start
      || ranges[0]?.start
      || "";
  }
  els.pdfWeekPicker.innerHTML = ranges.map((range) => `
    <option value="${range.start}"${range.start === selectedPdfWeekStart ? " selected" : ""}>${formatWeekPickerRange(range)}</option>
  `).join("");
}

function renderLegend() {
  const hidden = getHiddenGridEmployees();
  const monthDays = getMonthDays(activeMonth).map(toDateInput);
  const alerts = [];
  const period = monthInputValue(activeMonth);
  els.employeeLegend.innerHTML = getEmployeesForMonth(activeMonth).map((employee) => {
    const totals = monthDays.reduce((result, dateKey) => {
      const dayShifts = getShiftsForDate(dateKey).filter((shift) => shift.employeeId === employee.id);
      result.hours += dayShifts.reduce((sum, shift) => sum + shift.end - shift.start, 0);
      if (dayShifts.length) result.days += 1;
      return result;
    }, { hours: 0, days: 0 });
    const warning = appRole === "admin" && OssAlerts.rules.monthlyHours({
      employee, assigned: totals.hours, history: state.monthlyHoursLimits,
      location: activeLocationId, period,
    });
    if (warning) alerts.push(warning);
    const isHidden = hidden.has(employee.id);
    return `
      <div class="monthly-hours-legend"><button class="legend-item legend-toggle${isHidden ? " is-off" : ""}" type="button"
        data-grid-employee="${employee.id}" aria-pressed="${isHidden ? "false" : "true"}"
        title="${isHidden ? "Mostrar" : "Ocultar"} a ${escapeHtml(employee.label)} en esta grilla">
        <span class="legend-swatch" style="background:${employee.color}"></span>
        <span class="legend-copy">
          <strong>${escapeHtml(employee.label)}</strong>
          ${appRole === "admin"
            ? `<small class="${warning ? "monthly-hours-excess" : ""}" title="Días con turnos programados o aprobados">${formatHours(totals.hours)}/mes (${totals.days} d)</small>`
            : `<small>${formatHours(totals.hours)} este mes</small>`}
        </span>
      </button>
      ${warning ? `<button class="mini-button monthly-hours-excess" type="button" data-hours-warning aria-label="Ver exceso de ${escapeHtml(employee.label)}" title="${hoursAlertValue(warning.assigned)} / ${hoursAlertValue(warning.permitted)}. Exceso: ${hoursAlertValue(warning.excess)}">⚠</button>` : ""}
      </div>
    `;
  }).join("");
  monthlyHoursAlerts = alerts;
  renderMonthlyHoursWarning();
}

function getHiddenGridEmployees() {
  const key = `${activeLocationId}:${monthInputValue(activeMonth)}`;
  if (!hiddenGridEmployees.has(key)) hiddenGridEmployees.set(key, new Set());
  return hiddenGridEmployees.get(key);
}

function getVisibleShiftsForDate(dateKey) {
  const hidden = getHiddenGridEmployees();
  return getShiftsForDate(dateKey).filter((shift) => !hidden.has(shift.employeeId));
}

function renderSchedule() {
  const days = getMonthDays(activeMonth);
  const rows = days.map((date) => renderDayRow(date)).join("");

  els.scheduleTable.innerHTML = `
    <div class="schedule-ruler">
      <div class="ruler-spacer">Dia</div>
      <div class="hour-grid">
        ${range(SCHEDULE_TIMELINE_START, SCHEDULE_TIMELINE_END - 1).map((hour) => `<div class="hour-cell">${String(hour).padStart(2, "0")}:00</div>`).join("")}
      </div>
      <div class="hours-total">Horas</div>
    </div>
    ${rows}
  `; 
  renderMobileSchedule();
}

function ensureMobileScheduleWeek() {
  const ranges = getMonthWeekRanges(activeMonth);
  if (!ranges.some((range) => range.start === selectedMobileWeekStart)) {
    const todayKey = toDateInput(new Date());
    selectedMobileWeekStart = ranges.find((range) => todayKey >= range.start && todayKey <= range.end)?.start
      || ranges[0]?.start
      || "";
  }
  return ranges;
}

function changeMobileScheduleWeek(direction) {
  const ranges = ensureMobileScheduleWeek();
  const index = ranges.findIndex((range) => range.start === selectedMobileWeekStart);
  const next = Math.max(0, Math.min(ranges.length - 1, index + direction));
  if (next === index || !ranges[next]) return;
  selectedMobileWeekStart = ranges[next].start;
  renderSchedule();
}

function renderMobileSchedule() {
  if (!els.mobileScheduleList || !els.schedulePanel) return;
  const ranges = ensureMobileScheduleWeek();
  const activeRange = ranges.find((range) => range.start === selectedMobileWeekStart) || ranges[0];
  const rangeIndex = Math.max(0, ranges.findIndex((range) => range.start === activeRange?.start));

  els.schedulePanel.classList.toggle("is-mobile-month-view", mobileScheduleFullMonth);
  if (els.mobileScheduleWeekLabel) {
    els.mobileScheduleWeekLabel.textContent = mobileScheduleFullMonth
      ? `${MONTH_NAMES[activeMonth.getMonth()]} ${activeMonth.getFullYear()}`
      : activeRange
        ? formatWeekPickerRange(activeRange)
        : "Sin semana";
  }
  if (els.mobileScheduleMode) {
    els.mobileScheduleMode.textContent = mobileScheduleFullMonth ? "Ver semana" : "Ver mes";
    els.mobileScheduleMode.setAttribute("aria-pressed", mobileScheduleFullMonth ? "true" : "false");
  }
  if (els.mobileSchedulePrevWeek) {
    els.mobileSchedulePrevWeek.disabled = mobileScheduleFullMonth || rangeIndex <= 0;
  }
  if (els.mobileScheduleNextWeek) {
    els.mobileScheduleNextWeek.disabled = mobileScheduleFullMonth || rangeIndex >= ranges.length - 1;
  }

  if (!activeRange) {
    els.mobileScheduleList.innerHTML = '<div class="empty-state">No hay días para mostrar.</div>';
    return;
  }

  const days = [];
  const firstWeekDay = parseDateKey(activeRange.start);
  const lastWeekDay = parseDateKey(activeRange.end);
  for (let date = new Date(firstWeekDay); date <= lastWeekDay; date.setDate(date.getDate() + 1)) {
    days.push(new Date(date));
  }

  els.mobileScheduleList.innerHTML = days.map((date) => {
    const dateKey = toDateInput(date);
    const shifts = getVisibleShiftsForDate(dateKey);
    const totalHours = shifts.reduce((sum, shift) => sum + shift.end - shift.start, 0);
    const shiftRows = shifts.map((shift) => {
      const employee = getEmployee(shift.employeeId, dateKey);
      const editable = appRole === "admin";
      const tag = editable ? "button" : "div";
      const attributes = editable
        ? `type="button" data-edit-shift data-shift-date="${dateKey}" data-shift-employee="${employee.id}" data-shift-start="${formatHour(shift.start)}" data-shift-end="${formatHour(shift.end)}"`
        : "";
      return `
        <${tag} class="mobile-schedule-shift${editable ? " is-editable" : ""}" ${attributes} style="--shift-color:${employee.color}">
          <span class="mobile-schedule-shift-swatch" aria-hidden="true"></span>
          <span class="mobile-schedule-shift-copy">
            <strong>${escapeHtml(employee.label)}</strong>
            <small>${formatHour(shift.start)} – ${formatHour(shift.end)}</small>
          </span>
          <span class="mobile-schedule-shift-hours">${formatHours(shift.end - shift.start)}</span>
        </${tag}>`;
    }).join("");
    const weekend = date.getDay() === 0 || date.getDay() === 6;
    const holiday = getHoliday(dateKey);
    return `
      <article class="mobile-schedule-day${weekend ? " is-weekend" : ""}${holiday ? " is-holiday" : ""}">
        <header>
          <div>
            <strong>${DAY_NAMES[date.getDay()]} ${date.getDate()}</strong>
            <small>Atención ${escapeHtml(getOpenLabelForDate(dateKey).replace(" local", ""))}</small>
          </div>
          <span>${formatHours(totalHours)} equipo</span>
        </header>
        <div class="mobile-schedule-shifts">
          ${shiftRows || '<p class="mobile-schedule-empty">Sin turnos visibles</p>'}
        </div>
      </article>`;
  }).join("");
}

function renderDayRow(date) {
  const dateKey = toDateInput(date);
  const day = date.getDay();
  const shifts = getVisibleShiftsForDate(dateKey);
  const openingBands = getOpeningPeriodsForDate(dateKey)
    .map((period) => ({
      start: Math.max(SCHEDULE_TIMELINE_START, Math.min(SCHEDULE_TIMELINE_END, period.open)),
      end: Math.max(SCHEDULE_TIMELINE_START, Math.min(SCHEDULE_TIMELINE_END, period.close)),
    }))
    .filter((period) => period.end > period.start)
    .map((period) => {
      const left = ((period.start - SCHEDULE_TIMELINE_START) / SCHEDULE_TIMELINE_HOURS) * 100;
      const width = ((period.end - period.start) / SCHEDULE_TIMELINE_HOURS) * 100;
      return `<span class="timeline-open-period" aria-hidden="true" style="left:${left}%;width:${width}%"></span>`;
    })
    .join("");
  const dayHours = shifts.reduce((sum, shift) => sum + shift.end - shift.start, 0);
  const lanes = layoutShifts(shifts);
  const height = Math.max(104, 18 + lanes.length * 33);
  const holiday = getHoliday(dateKey);
  const rowClasses = [
    "day-row",
    day === 0 || day === 6 ? "is-weekend" : "",
    holiday ? "is-holiday" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return `
    <div class="${rowClasses}" data-schedule-date="${dateKey}" style="min-height:${height}px">
      <div class="day-info">
        <span class="day-name">${DAY_NAMES[day]}</span>
        <span class="day-date">${formatNumericDate(dateKey)}</span>
        <span class="day-meta">Atención ${escapeHtml(getOpenLabelForDate(dateKey).replace(" local", ""))}</span>
      </div>
      <div class="timeline" style="min-height:${height}px">
        ${openingBands}
        ${lanes
          .map((shift, index) => {
            const employee = getEmployee(shift.employeeId, dateKey);
            const visibleStart = Math.max(SCHEDULE_TIMELINE_START, Math.min(SCHEDULE_TIMELINE_END, shift.start));
            const visibleEnd = Math.max(SCHEDULE_TIMELINE_START, Math.min(SCHEDULE_TIMELINE_END, shift.end));
            const startPercent = ((visibleStart - SCHEDULE_TIMELINE_START) / SCHEDULE_TIMELINE_HOURS) * 100;
            const widthPercent = Math.max(0.5, ((visibleEnd - visibleStart) / SCHEDULE_TIMELINE_HOURS) * 100);
            const top = 13 + index * 33;
            const editable = appRole === "admin";
            const tag = editable ? "button" : "div";
            const editAttributes = editable
              ? `type="button" class="shift-bar is-editable" data-edit-shift data-shift-date="${dateKey}" data-shift-employee="${employee.id}" data-shift-start="${formatHour(shift.start)}" data-shift-end="${formatHour(shift.end)}"`
              : `class="shift-bar"`;
            return `
              <${tag} ${editAttributes} title="${escapeHtml(employee.label)} ${formatHour(shift.start)}-${formatHour(shift.end)}${editable ? " · Editar turno" : ""}" style="left:${startPercent}%; width:${widthPercent}%; top:${top}px; background:${employee.color}">
                <span>${escapeHtml(employee.label)}</span>
                <small>${formatHour(shift.start)}-${formatHour(shift.end)}</small>
              </${tag}>
            `;
          })
          .join("")}
      </div>
      <div class="day-hours"><strong>${formatHours(dayHours)}</strong><small>equipo</small></div>
    </div>
  `;
}

function populateShiftEditorEmployees(dateKey, selectedEmployeeId = "") {
  const employees = getEmployees(true).filter((employee) => isEmployeeActiveOnDate(employee, dateKey) && !isEmployeeOnVacation(employee.id, dateKey));
  els.shiftEditorEmployee.innerHTML = employees.map((employee) => `
    <option value="${employee.id}">${escapeHtml(employee.label)}</option>
  `).join("");
  if (selectedEmployeeId && !employees.some((employee) => employee.id === selectedEmployeeId)) {
    els.shiftEditorEmployee.selectedIndex = -1;
  }
  if (employees.some((employee) => employee.id === selectedEmployeeId)) {
    els.shiftEditorEmployee.value = selectedEmployeeId;
  }
}

function openShiftEditor(button) {
  const date = button.dataset.shiftDate;
  const employeeId = button.dataset.shiftEmployee;
  const start = button.dataset.shiftStart;
  const end = button.dataset.shiftEnd;
  if (!isDateKey(date) || !employeeId || !start || !end) return;

  activeShiftEdit = { mode: "edit", date, employeeId, start, end,
    signature: gridDayChangeSignature(getLocationChanges(), employeeId, date) };
  const employee = getEmployee(employeeId, date);
  if (els.shiftEditorEyebrow) els.shiftEditorEyebrow.textContent = "Editar turno";
  els.shiftEditorTitle.textContent = `${employee.label} · ${formatHumanDate(date)}`;
  els.shiftEditorDate.value = date;
  populateShiftEditorEmployees(date, employeeId);
  els.shiftEditorStart.value = start;
  els.shiftEditorEnd.value = end;
  els.shiftEditorStatus.textContent = "";
  els.shiftEditorDuplicate.hidden = false;
  els.shiftEditorDelete.hidden = false;
  syncShiftEditorDuration();
  els.shiftEditorModal.hidden = false;
  setTimeout(() => els.shiftEditorEmployee.focus(), 0);
}

function getDefaultNewShiftDate() {
  const today = new Date();
  if (
    today.getFullYear() === activeMonth.getFullYear()
    && today.getMonth() === activeMonth.getMonth()
  ) return toDateInput(today);
  return toDateInput(firstDayOfMonth(activeMonth));
}

function openNewShiftEditor() {
  if (appRole !== "admin") return;
  const date = getDefaultNewShiftDate();
  activeShiftEdit = { mode: "create" };
  if (els.shiftEditorEyebrow) els.shiftEditorEyebrow.textContent = "Agregar refuerzo";
  els.shiftEditorDate.value = date;
  populateShiftEditorEmployees(date);
  els.shiftEditorStart.value = "";
  els.shiftEditorEnd.value = "";
  els.shiftEditorStatus.textContent = "";
  els.shiftEditorDuplicate.hidden = true;
  els.shiftEditorDelete.hidden = true;
  syncShiftEditorHeading();
  syncShiftEditorDuration();
  els.shiftEditorModal.hidden = false;
  setTimeout(() => els.shiftEditorEmployee.focus(), 0);
}

function syncShiftEditorHeading() {
  if (!activeShiftEdit || !isDateKey(els.shiftEditorDate.value)) return;
  const employeeId = els.shiftEditorEmployee.value;
  if (activeShiftEdit.mode === "create") {
    const employee = employeeId ? getEmployee(employeeId, els.shiftEditorDate.value) : null;
    els.shiftEditorTitle.textContent = employee
      ? `Nuevo turno · ${employee.label}`
      : `Nuevo turno · ${formatHumanDate(els.shiftEditorDate.value)}`;
    return;
  }
  const employee = employeeId ? getEmployee(employeeId, els.shiftEditorDate.value) : null;
  if (employee) els.shiftEditorTitle.textContent = `${employee.label} · ${formatHumanDate(els.shiftEditorDate.value)}`;
}

function closeShiftEditor() {
  if (!els.shiftEditorModal || els.shiftEditorModal.hidden) return;
  els.shiftEditorModal.hidden = true;
  els.shiftEditorStatus.textContent = "";
  activeShiftEdit = null;
}

function getShiftEditorValues() {
  const date = els.shiftEditorDate.value;
  const employeeId = els.shiftEditorEmployee.value;
  const start = els.shiftEditorStart.value;
  const end = els.shiftEditorEnd.value;
  const startDecimal = timeToDecimal(start);
  const endDecimal = timeToDecimal(end);
  if (!isDateKey(date) || !employeeId || !start || !end || !Number.isFinite(startDecimal) || !Number.isFinite(endDecimal)) {
    return { error: "Completá persona, fecha y horario." };
  }
  if (isEmployeeOnVacation(employeeId, date)) return { error: "Esta persona está de vacaciones en esa fecha." };
  if (endDecimal <= startDecimal) return { error: "La hora de salida debe ser posterior a la entrada." };
  return { date, employeeId, start, end, startDecimal, endDecimal };
}

function syncShiftEditorDuration() {
  const start = timeToDecimal(els.shiftEditorStart.value || "00:00");
  const end = timeToDecimal(els.shiftEditorEnd.value || "00:00");
  els.shiftEditorDuration.textContent = Number.isFinite(start) && Number.isFinite(end) && end > start
    ? formatHours(end - start)
    : "—";
}

function setShiftEditorTimes(start, end) {
  if (start < 0 || end >= 24 || end <= start) {
    els.shiftEditorStatus.textContent = "Ese movimiento deja un horario inválido.";
    return false;
  }
  els.shiftEditorStart.value = formatHour(start);
  els.shiftEditorEnd.value = formatHour(end);
  els.shiftEditorStatus.textContent = "";
  syncShiftEditorDuration();
  return true;
}

function adjustShiftEditorMove(delta) {
  const values = getShiftEditorValues();
  if (values.error) {
    els.shiftEditorStatus.textContent = values.error;
    return;
  }
  setShiftEditorTimes(values.startDecimal + delta, values.endDecimal + delta);
}

function adjustShiftEditorDuration(delta) {
  const values = getShiftEditorValues();
  if (values.error) {
    els.shiftEditorStatus.textContent = values.error;
    return;
  }
  setShiftEditorTimes(values.startDecimal, values.endDecimal + delta);
}

function makeApprovedGridChange({ date, employeeId, action, start, end, note }) {
  const timestamp = new Date().toISOString();
  return {
    id: createId(),
    locationId: activeLocationId,
    date,
    endDate: date,
    employeeId,
    replacementEmployeeId: "",
    reason: "Edición rápida de grilla",
    action,
    start,
    end,
    fullDay: false,
    exactShift: action === "absence",
    note,
    status: "approved",
    createdAt: timestamp,
    reviewedAt: timestamp,
    reviewedBy: "Administrador",
  };
}

function setShiftEditorBusy(busy, message = "") {
  els.shiftEditorForm.querySelectorAll("button, input, select").forEach((control) => {
    control.disabled = busy;
  });
  els.shiftEditorClose.disabled = busy;
  els.shiftEditorStatus.textContent = message;
}

async function persistGridShiftChanges(changes, successMessage) {
  setShiftEditorBusy(true, "Guardando en Netlify...");
  const original = activeShiftEdit?.mode === "edit" && changes.some((change) => change.action === "absence")
    ? { date: activeShiftEdit.date, employeeId: activeShiftEdit.employeeId, signature: activeShiftEdit.signature }
    : null;
  const result = await persistChangeMutation({ action: "batch-create", changes, original });
  if (!result.ok) {
    setShiftEditorBusy(false, result.error || "No se pudo guardar el cambio. Volvé a intentarlo.");
    return false;
  }
  const storedChanges = Array.isArray(result.payload?.changes) && result.payload.changes.length
    ? result.payload.changes
    : changes;
  if (!result.local) {
    const confirmedIds = new Set(storedChanges.map((change) => change?.id).filter(Boolean));
    const missingIds = changes.map((change) => change.id).filter((id) => !confirmedIds.has(id));
    if (missingIds.length) {
      setShiftEditorBusy(false, "Netlify no confirmó todos los turnos. Volvé a guardar el cambio.");
      setSharedSaveStatus("Grilla sin confirmar", "error");
      return false;
    }
  }
  const existingIds = new Set((state.changes || []).map((change) => change.id));
  state.changes.push(...storedChanges.filter((change) => !existingIds.has(change.id)));
  saveState({ shared: false });
  setShiftEditorBusy(false, result.local ? `${successMessage} Copia local.` : `${successMessage} Confirmado en Netlify.`);
  closeShiftEditor();
  render();
  return true;
}

async function saveShiftEditorChanges(event) {
  event.preventDefault();
  if (!activeShiftEdit) return;
  const values = getShiftEditorValues();
  if (values.error) {
    els.shiftEditorStatus.textContent = values.error;
    return;
  }
  if (activeShiftEdit.mode === "create") {
    const employee = getEmployee(values.employeeId, values.date);
    const reinforcement = makeApprovedGridChange({
      date: values.date,
      employeeId: values.employeeId,
      action: "extra",
      start: values.start,
      end: values.end,
      note: `Refuerzo agregado desde Grilla para ${employee.label}.`,
    });
    await persistGridShiftChanges([reinforcement], "Turno agregado.");
    return;
  }
  if (
    values.date === activeShiftEdit.date
    && values.employeeId === activeShiftEdit.employeeId
    && values.start === activeShiftEdit.start
    && values.end === activeShiftEdit.end
  ) {
    els.shiftEditorStatus.textContent = "El turno no tiene cambios.";
    return;
  }

  const previousEmployee = getEmployee(activeShiftEdit.employeeId, activeShiftEdit.date);
  const nextEmployee = getEmployee(values.employeeId, values.date);
  const changes = [
    makeApprovedGridChange({
      date: activeShiftEdit.date,
      employeeId: activeShiftEdit.employeeId,
      action: "absence",
      start: activeShiftEdit.start,
      end: activeShiftEdit.end,
      note: `Edición desde Grilla: quitar ${previousEmployee.label} ${activeShiftEdit.start}-${activeShiftEdit.end}.`,
    }),
    makeApprovedGridChange({
      date: values.date,
      employeeId: values.employeeId,
      action: "extra",
      start: values.start,
      end: values.end,
      note: `Edición desde Grilla: asignar ${nextEmployee.label} ${values.start}-${values.end}.`,
    }),
  ];
  await persistGridShiftChanges(changes, "Turno guardado.");
}

async function duplicateShiftFromEditor() {
  if (activeShiftEdit?.mode === "create") return;
  const values = getShiftEditorValues();
  if (values.error) {
    els.shiftEditorStatus.textContent = values.error;
    return;
  }
  const employee = getEmployee(values.employeeId, values.date);
  const duplicate = makeApprovedGridChange({
    date: values.date,
    employeeId: values.employeeId,
    action: "extra",
    start: values.start,
    end: values.end,
    note: `Turno duplicado desde Grilla para ${employee.label}.`,
  });
  await persistGridShiftChanges([duplicate], "Turno duplicado.");
}

async function deleteShiftFromEditor() {
  if (!activeShiftEdit || activeShiftEdit.mode === "create") return;
  const employee = getEmployee(activeShiftEdit.employeeId, activeShiftEdit.date);
  if (!window.confirm(`¿Eliminar el turno de ${employee.label} ${activeShiftEdit.start}-${activeShiftEdit.end}?`)) return;
  const removal = makeApprovedGridChange({
    date: activeShiftEdit.date,
    employeeId: activeShiftEdit.employeeId,
    action: "absence",
    start: activeShiftEdit.start,
    end: activeShiftEdit.end,
    note: `Turno eliminado desde Grilla para ${employee.label}.`,
  });
  await persistGridShiftChanges([removal], "Turno eliminado.");
}

function renderMetrics() {
  const coverage = getMonthlyStoreCoverage(activeMonth);
  const suggestions = getSuggestions();

  els.plannedHours.textContent = formatHours(coverage.openHours);
  els.plannedHours.title = `${formatHours(coverage.openHours)} de apertura programada para el local`;
  els.pendingCount.textContent = formatHours(coverage.freeHours);
  els.pendingCount.title = coverage.freeHours > 0
    ? `${formatHours(coverage.freeHours)} de apertura sin ningún empleado asignado`
    : "Todas las horas de apertura tienen al menos un empleado asignado";
  els.suggestionCount.textContent = String(suggestions.length);
}

const EXECUTIVE_LOCATION_IDS = Object.keys(LOCATIONS);

function saleTicketCount(sale) {
  if (sale?._source === 'course') return 0;
  const count = Number(sale?.count ?? 1);
  return Number.isFinite(count) && count > 0 ? count : 0;
}

function saleTicketRevenue(sale) {
  return sale?._source === 'course' ? 0 : Number(sale?.total || 0);
}

function getMonthMetricsForLocation(monthDate, locationId) {
  const monthKey = monthInputValue(monthDate);
  const sales = getLocationSales(locationId).filter((sale) => sale.date.startsWith(monthKey));
  const expenses = getLocationExpenses(locationId).filter((expense) => {
    const effectiveDate = expense.accountingDate || (expense.isDiferido && expense.dueDate ? expense.dueDate : expense.date);
    return String(effectiveDate || "").startsWith(monthKey);
  });
  const totalSales = sales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const ticketSales = sales.reduce((sum, sale) => sum + saleTicketRevenue(sale), 0);
  const ticketCount = sales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  return {
    locationId,
    totalSales,
    ticketSales,
    ticketCount,
    avgTicket: ticketCount > 0 ? ticketSales / ticketCount : 0,
    totalExpenses,
    result: totalSales - totalExpenses,
    sales,
    expenses,
  };
}

function getScheduledHoursForLocationMonth(monthDate, locationId) {
  return getMonthDays(monthDate).reduce((total, date) => {
    const dateKey = toDateInput(date);
    return total + getShiftsForDate(dateKey, locationId)
      .reduce((dayTotal, shift) => dayTotal + Math.max(0, shift.end - shift.start), 0);
  }, 0);
}

function getRecordedLaborCost(monthMetrics) {
  const laborCategories = new Set(["nominas", "mano_obra", "seguridad_social"]);
  return monthMetrics.expenses
    .filter((expense) => laborCategories.has(expense.category))
    .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
}

function getEstimatedLaborExtras(monthDate, locationId) {
  const monthKey = monthInputValue(monthDate);
  const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
  const monthFactor = daysInMonth / 7;
  const holidays = new Set(
    (getLocationSettings(locationId).holidays || [])
      .filter((holiday) => holiday.date.startsWith(monthKey))
      .map((holiday) => holiday.date)
  );
  const monthEnd = toDateInput(new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0));
  const monthStart = `${monthKey}-01`;
  let overtimeCost = 0;
  let holidayCost = 0;
  let configuredEmployees = 0;
  let incompleteEmployees = 0;
  let provisionalEmployees = 0;

  // Recorremos la grilla mensual una sola vez. Antes se volvía a calcular
  // el mes completo por cada empleado (y otra vez por los feriados), algo muy
  // costoso en el informe ejecutivo.
  const plannedHoursByEmployee = new Map();
  const holidayHoursByEmployee = new Map();
  getMonthDays(monthDate).forEach((date) => {
    const dateKey = toDateInput(date);
    const isHoliday = holidays.has(dateKey);
    getShiftsForDate(dateKey, locationId).forEach((shift) => {
      const duration = Math.max(0, shift.end - shift.start);
      plannedHoursByEmployee.set(
        shift.employeeId,
        (plannedHoursByEmployee.get(shift.employeeId) || 0) + duration
      );
      if (isHoliday) {
        holidayHoursByEmployee.set(
          shift.employeeId,
          (holidayHoursByEmployee.get(shift.employeeId) || 0) + duration
        );
      }
    });
  });

  getAllEmployees(true)
    .filter((employee) => !employee.system && employee.testEmployee !== true)
    .filter((employee) => normalizeLocationId(employee.locationId) === normalizeLocationId(locationId))
    .filter((employee) => (!employee.activeFrom || employee.activeFrom <= monthEnd) && (!employee.inactiveFrom || employee.inactiveFrom > monthStart))
    .forEach((employee) => {
      const contractView = getContractForMonth(employee.id, monthDate);
      const contract = contractView.contract;
      const regularRate = Number(contract.hourlyRate || 0);
      const overtimeRate = Number(contract.overtimeRate || (regularRate * Number(contract.overtimeMultiplier || 1.25)));
      const holidayRate = Number(contract.holidayRate || 0);
      if (regularRate > 0 || overtimeRate > 0 || holidayRate > 0 || Number(contract.extraHourlyRate ?? 0) > 0) configuredEmployees += 1;
      const plannedHours = plannedHoursByEmployee.get(employee.id) || 0;
      const holidayHours = holidayHoursByEmployee.get(employee.id) || 0;
      if (monthKey >= PAYROLL_NEW_FORMULA_FROM) {
        const cost = calculateMonthlyPayroll(contract, plannedHours, holidayHours);
        if (!cost.complete) incompleteEmployees += 1;
        else overtimeCost += cost.costB + cost.costExtra;
        holidayCost += cost.costHoliday;
        if (contractView.payrollProvisional || contractView.provisional) provisionalEmployees += 1;
      } else {
        const contractedHours = Number(contract.hoursPerWeek ?? 40) * monthFactor;
        overtimeCost += Math.max(0, plannedHours - contractedHours) * overtimeRate;
        holidayCost += holidayHours * holidayRate;
      }
    });

  return { overtimeCost, holidayCost, configuredEmployees, incompleteEmployees, provisionalEmployees };
}

function getLaborProductivityForLocation(monthDate, locationId, monthMetrics = null) {
  const metrics = monthMetrics || getMonthMetricsForLocation(monthDate, locationId);
  const plannedHours = getScheduledHoursForLocationMonth(monthDate, locationId);
  const punchedHours = getRealHoursForMonth(monthDate, locationId);
  const laborCost = getRecordedLaborCost(metrics);
  return {
    ...OssInsights.calculateLaborProductivity({
      sales: metrics.totalSales,
      plannedHours,
      punchedHours,
      laborCost,
    }),
    ...getEstimatedLaborExtras(monthDate, locationId),
  };
}

function getDataConfidenceForLocation(monthDate, locationId) {
  const monthKey = monthInputValue(monthDate);
  const monthStart = `${monthKey}-01`;
  const monthEnd = toDateInput(new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0));
  const today = toDateInput(new Date());
  const observedEnd = monthStart > today ? null : (monthEnd > today ? today : monthEnd);
  const sales = getLocationSales(locationId).filter((sale) => sale.date.startsWith(monthKey));
  const ticketCount = sales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  const detailTickets = sales.reduce((sum, sale) =>
    sum + (Array.isArray(sale.items) && sale.items.length ? saleTicketCount(sale) : 0), 0);
  const salesDates = new Set(sales.filter((sale) => saleTicketCount(sale) > 0).map((sale) => sale.date));
  const missingOpenDates = [];
  if (observedEnd) {
    const cursor = parseDateKey(monthStart);
    const last = parseDateKey(observedEnd);
    while (cursor <= last) {
      const dateKey = toDateInput(cursor);
      if (getOpeningPeriodsForDate(dateKey, locationId).length && !salesDates.has(dateKey)) missingOpenDates.push(dateKey);
      cursor.setDate(cursor.getDate() + 1);
    }
  }
  const syncStatus = bistroStatusByLocation[locationId] || {};
  const status = OssInsights.buildConfidenceStatus({
    ticketCount,
    detailTickets,
    missingOpenDays: missingOpenDates.length,
    syncError: syncStatus.lastError,
  });
  return {
    locationId,
    ticketCount,
    detailTickets,
    missingOpenDates,
    lastSaleDate: sales.map((sale) => sale.date).sort().at(-1) || null,
    lastSyncAt: syncStatus.lastSyncAt || null,
    configured: syncStatus.configured,
    connected: syncStatus.connected,
    syncError: syncStatus.lastError || null,
    ...status,
  };
}

function formatSyncMoment(value) {
  if (!value) return "Sin confirmación reciente";
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function renderDataConfidenceCard(confidence) {
  const location = getLocation(confidence.locationId);
  const missingLabel = confidence.missingOpenDates.length
    ? `${confidence.missingOpenDates.length} día${confidence.missingOpenDates.length === 1 ? "" : "s"}`
    : "0 días";
  return `
    <article class="data-confidence-card is-${confidence.tone}">
      <div class="data-confidence-title">
        <div><span>${escapeHtml(location.shortLabel || location.label)}</span><strong>${escapeHtml(location.label)}</strong></div>
        <span class="confidence-badge">${escapeHtml(confidence.label)}</span>
      </div>
      <dl>
        <div><dt>Última sincronización</dt><dd>${escapeHtml(formatSyncMoment(confidence.lastSyncAt))}</dd></div>
        <div><dt>Detalle de productos</dt><dd>${confidence.detailTickets.toLocaleString("es-ES")} / ${confidence.ticketCount.toLocaleString("es-ES")} tickets</dd></div>
        <div><dt>Días abiertos sin ventas</dt><dd>${missingLabel}</dd></div>
        <div><dt>Último día con ventas</dt><dd>${confidence.lastSaleDate ? formatNumericDate(confidence.lastSaleDate) : "—"}</dd></div>
      </dl>
    </article>`;
}

function renderExecutiveStoreCard(locationId, dayMetrics, monthMetrics, coverage, projection, isHistoricalDay) {
  const location = getLocation(locationId);
  const resultClass = monthMetrics.result >= 0 ? "is-positive" : "is-negative";
  return `
    <article class="executive-store-card">
      <header><div><span>${escapeHtml(location.shortLabel || location.label)}</span><h3>${escapeHtml(location.label)}</h3></div><strong>${dayMetrics.totalSales ? formatEur(dayMetrics.totalSales) : "—"}<small>${isHistoricalDay ? "día consultado" : "hoy"}</small></strong></header>
      <div class="executive-store-metrics">
        <div><span>Ventas mes</span><strong>${monthMetrics.totalSales ? formatEur(monthMetrics.totalSales) : "—"}</strong></div>
        <div><span>Tickets mes</span><strong>${monthMetrics.ticketCount ? monthMetrics.ticketCount.toLocaleString("es-ES") : "—"}</strong></div>
        <div><span>${isHistoricalDay ? "Proyección mes a esa fecha" : "Proyección mes"}</span><strong>${projection.projected > 0 ? formatEur(projection.projected) : "—"}</strong></div>
        <div><span>Ticket promedio mes</span><strong>${monthMetrics.ticketCount ? formatEur(monthMetrics.avgTicket) : "—"}</strong></div>
        <div class="${resultClass}"><span>Resultado mes</span><strong>${monthMetrics.totalSales || monthMetrics.totalExpenses ? `${monthMetrics.result >= 0 ? "+" : ""}${formatEur(monthMetrics.result)}` : "—"}</strong></div>
        <div class="${coverage.freeHours > 0 ? "is-warning" : "is-positive"}"><span>H. libres</span><strong>${formatHours(coverage.freeHours)}</strong></div>
      </div>
    </article>`;
}

function renderAdminHome() {
  if (!els.adminHomeKpis || !els.adminHomeStatus) return;
  const now = new Date();
  const todayKey = toDateInput(now);
  const selectedKey = adminHomeSelectedDate && adminHomeSelectedDate <= todayKey ? adminHomeSelectedDate : todayKey;
  const selectedDate = parseDateKey(selectedKey);
  const isHistoricalDay = selectedKey !== todayKey;
  const monthDate = firstDayOfMonth(selectedDate);
  const locationIds = appRole !== "visitor" && adminHomeScope === "both" ? EXECUTIVE_LOCATION_IDS : [activeLocationId];
  const dayRows = locationIds.map((locationId) => calcDayMetricsForLocation(selectedKey, locationId));
  const metrics = OssInsights.combineFinancialMetrics(dayRows);
  const monthRows = locationIds.map((locationId) => getMonthMetricsForLocation(monthDate, locationId));
  const projections = locationIds.map((locationId) => getMonthSalesProjection(selectedDate, locationId));
  const coverages = locationIds.map((locationId) => getMonthlyStoreCoverage(monthDate, locationId));
  const coverage = coverages.reduce((total, item) => ({
    openHours: total.openHours + item.openHours,
    coveredHours: total.coveredHours + item.coveredHours,
    freeHours: total.freeHours + item.freeHours,
  }), { openHours: 0, coveredHours: 0, freeHours: 0 });
  const projected = projections.reduce((sum, item) => sum + item.projected, 0);
  const hasDayData = metrics.totalSales > 0 || metrics.totalExpenses > 0;
  const resultClass = metrics.result >= 0 ? "is-positive" : "is-negative";
  const dateText = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(selectedDate);

  document.querySelectorAll("[data-home-scope]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.homeScope === adminHomeScope);
  });
  if (els.adminHomeTitle) els.adminHomeTitle.textContent = adminHomeScope === "both" ? "Inicio ÖSS Kaffe" : `Inicio ${getLocation().label}`;
  if (els.adminHomeSubtitle) {
    els.adminHomeSubtitle.textContent = adminHomeScope === "both"
      ? "Resumen consolidado de Barcelona y Madrid."
      : "Resumen del día y estado operativo de la tienda.";
  }
  if (els.adminHomeDate) {
    els.adminHomeDate.textContent = dateText.charAt(0).toUpperCase() + dateText.slice(1);
  }
  if (els.adminHomeDateCaption) els.adminHomeDateCaption.textContent = isHistoricalDay ? "Día consultado" : "Hoy";
  if (els.adminHomeDateInput) {
    els.adminHomeDateInput.max = todayKey;
    els.adminHomeDateInput.value = selectedKey;
  }
  if (els.adminHomeToday) els.adminHomeToday.hidden = !isHistoricalDay;

  els.adminHomeKpis.innerHTML = `
    <article class="admin-home-kpi">
      <span class="admin-home-kpi-icon">${uiIcon("finance")}</span>
      <span>${isHistoricalDay ? "Ventas del día" : "Ventas hoy"}</span>
      <strong>${metrics.totalSales > 0 ? formatEur(metrics.totalSales) : "—"}</strong>
    </article>
    <article class="admin-home-kpi">
      <span class="admin-home-kpi-icon">${uiIcon("ticket")}</span>
      <span>Nº de tickets</span>
      <strong>${metrics.ticketCount || "—"}</strong>
    </article>
    <article class="admin-home-kpi ${resultClass}">
      <span class="admin-home-kpi-icon">${uiIcon("result")}</span>
      <span>${isHistoricalDay ? "Resultado del día" : "Resultado hoy"}</span>
      <strong>${hasDayData ? `${metrics.result >= 0 ? "+" : ""}${formatEur(metrics.result)}` : "—"}</strong>
    </article>
    <article class="admin-home-kpi ${coverage.freeHours > 0 ? "is-warning" : "is-positive"}">
      <span class="admin-home-kpi-icon">${uiIcon("hours")}</span>
      <span>H. libres del mes</span>
      <strong>${formatHours(coverage.freeHours)}</strong>
    </article>
  `;

  els.adminHomeStatus.innerHTML = `
    <div class="admin-home-status-item">
      <span>Ticket promedio</span>
      <strong>${metrics.ticketCount ? formatEur(metrics.avgTicket) : "—"}</strong>
    </div>
    <div class="admin-home-status-item">
      <span>${isHistoricalDay ? "Proyección del mes a esa fecha" : "Proyección del mes"}</span>
      <strong>${projected > 0 ? formatEur(projected) : "—"}</strong>
    </div>
    <div class="admin-home-status-item">
      <span>${isHistoricalDay ? "Horas de tienda del mes" : "Horas de tienda este mes"}</span>
      <strong>${formatHours(coverage.openHours)}</strong>
    </div>
  `;

  if (els.adminHomeComparison) {
    els.adminHomeComparison.classList.toggle('is-single', locationIds.length === 1);
    els.adminHomeComparison.innerHTML = locationIds.map((locationId, index) =>
      renderExecutiveStoreCard(locationId, dayRows[index], monthRows[index], coverages[index], projections[index], isHistoricalDay)
    ).join("");
    if (appRole === "visitor") {
      const madrid = Number(state.visitorHomeMadridSales?.[selectedKey] || 0);
      els.adminHomeComparison.classList.remove("is-single");
      els.adminHomeComparison.insertAdjacentHTML("beforeend", `<article class="form-surface"><h3>Madrid</h3><p>Ventas del día</p><strong>${formatEur(madrid)}</strong></article>`);
    }
  }
  if (els.adminHomeConfidence) {
    els.adminHomeConfidence.innerHTML = locationIds
      .map((locationId) => renderDataConfidenceCard(getDataConfidenceForLocation(monthDate, locationId)))
      .join("");
  }

  renderAdminHomeSyncStatus();
}

function renderAdminHomeSyncStatus() {
  if (!els.adminHomeSync || typeof finBistroSync === "undefined") return;
  if (sharedStateSaving || sharedStatePending) {
    els.adminHomeSync.textContent = "Guardando cambios en Netlify…";
    return;
  }
  if (finBistroSync.syncing) {
    els.adminHomeSync.textContent = "Bistrosoft sincronizando…";
    return;
  }
  if (adminHomeScope === "both") {
    els.adminHomeSync.textContent = EXECUTIVE_LOCATION_IDS.map((locationId) => {
      const status = bistroStatusByLocation[locationId] || {};
      const code = getLocation(locationId).shortLabel || getLocation(locationId).label;
      return `${code}: ${status.lastSyncAt ? formatSyncMoment(status.lastSyncAt) : "sin confirmar"}`;
    }).join(" · ");
    return;
  }
  if (finBistroSync.connected && finBistroSync.lastSyncAt) {
    const syncDate = new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(finBistroSync.lastSyncAt));
    els.adminHomeSync.textContent = `Bistrosoft actualizado ${syncDate}`;
    return;
  }
  els.adminHomeSync.textContent = finBistroSync.error
    ? "Mostrando los últimos datos guardados"
    : "Datos disponibles en la aplicación";
}

async function refreshBistroStatusOverview() {
  if (appRole !== "admin") return;
  await Promise.all(EXECUTIVE_LOCATION_IDS.map(async (locationId) => {
    try {
      const response = await fetch(`/api/bistrosoft/status?location=${encodeURIComponent(locationId)}`, {
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const status = await response.json();
      bistroStatusByLocation[locationId] = {
        configured: !!status.configured,
        connected: !!status.connected,
        lastSyncAt: status.lastSyncAt || null,
        lastError: status.lastError || null,
      };
    } catch (error) {
      bistroStatusByLocation[locationId] = {
        ...bistroStatusByLocation[locationId],
        lastError: error?.message || "No se pudo consultar Bistrosoft.",
      };
    }
  }));
  if (activeAdminTab === "home") renderAdminHome();
  else if (activeAdminTab === "reports" && activeFinTab === "executive") renderFinExecutive();
}

function startBistroStatusOverview() {
  if (appRole !== "admin") return;
  refreshBistroStatusOverview();
  backgroundCoordinator.start("bistro-status-overview", refreshBistroStatusOverview, 60000);
}

function renderPunches() {
  const punches = getLocationPunches()
    .slice()
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 12);

  if (!punches.length) {
    renderEmpty(els.punchList);
    return;
  }

  els.punchList.innerHTML = punches
    .map((punch) => {
      const employee = getEmployee(punch.employeeId, punch.date);
      const statusClass = punch.status === "late" ? "status-late" : punch.status === "outside" ? "status-outside" : "status-approved";
      const statusText = punch.status === "late" ? "Tarde" : punch.status === "outside" ? "Fuera de radio" : "OK";
      return `
        <article class="event-item${punch.autoClosed ? ' auto-closed-punch' : ''}">
          <div class="event-topline">
            <span>${employee.label} - ${punch.type === "in" ? "Entrada" : "Salida"}</span>
            <span class="status-pill ${statusClass}">${statusText}</span>
          </div>
          <div class="event-meta">${formatDateTime(punch.timestamp)} · ${punch.geoLabel || "Sin ubicacion"}</div>
        </article>
      `;
    })
    .join("");
}

function isEmployeeOnVacation(employeeId, from, until = from) {
  return getLocationChanges().some((change) => change.employeeId === employeeId
    && change.status === "approved" && normalizedAccessText(change.reason) === "vacaciones"
    && change.date <= until && getChangeEndDate(change) >= from);
}

function summarizeVacationDays(changes, year) {
  const first = `${year}-01-01`;
  const last = `${year}-12-31`;
  const employees = new Map();
  for (const change of changes) {
    if (change.status !== "approved" || normalizedAccessText(change.reason) !== "vacaciones") continue;
    const start = change.date > first ? change.date : first;
    const end = getChangeEndDate(change) < last ? getChangeEndDate(change) : last;
    if (!isDateKey(start) || !isDateKey(end) || start > end) continue;
    const days = employees.get(change.employeeId) || new Set();
    for (let day = dateKeyToUtcDay(start); day <= dateKeyToUtcDay(end); day++) days.add(day);
    employees.set(change.employeeId, days);
  }
  const dateOf = (day) => new Date(day * 86400000).toISOString().slice(0, 10);
  return [...employees.entries()].map(([id, days]) => {
    const ranges = [];
    for (const day of [...days].sort((a, b) => a - b)) {
      const lastRange = ranges.at(-1);
      if (lastRange && lastRange.end + 1 === day) lastRange.end = day;
      else ranges.push({ start: day, end: day });
    }
    return { id, days: days.size, ranges: ranges.map(({ start, end }) => `${dateOf(start)} a ${dateOf(end)}`) };
  }).sort((a, b) => b.days - a.days);
}

function renderVacationSummary(changes, yearId = "vacationYear", summaryId = "vacationSummary") {
  const input = document.getElementById(yearId);
  if (!input.value) input.value = String(new Date().getFullYear());
  if (!/^\d{4}$/.test(input.value) || !input.validity.valid) return;
  const rows = summarizeVacationDays(changes, input.value);
  const max = Math.max(1, ...rows.map((row) => row.days));
  document.getElementById(summaryId).innerHTML = rows.map((row) => `
    <div class="event-item">
      <div class="event-topline"><strong>${escapeHtml(getEmployee(row.id).label)}</strong><span>${row.days} días</span></div>
      <progress style="width:100%" max="${max}" value="${row.days}" aria-label="Días de vacaciones"></progress>
      <div class="event-meta">${row.ranges.join(" · ")}</div>
    </div>`).join("") || '<p class="empty-state">Sin vacaciones aprobadas en este año.</p>';
}

function gridDayChangeSignature(changes, employeeId, date) {
  return changes.filter((change) => change.status === "approved" && changeAppliesToDate(change, date)
    && (change.employeeId === employeeId || change.replacementEmployeeId === employeeId))
    .map((change) => change.id).sort().join("|");
}

function renderChanges() {
  const pending = getLocationChanges().filter((change) => change.status === "pending").length;
  els.approvalSummary.textContent = `${pending} pendientes`;

  const allChanges = getLocationChanges();
  renderVacationSummary(allChanges);
  const terms = normalizedAccessText(document.querySelector("#changeSearch").value).split(/\s+/).filter(Boolean);
  const changes = allChanges.filter((change) => {
    const name = getEmployee(change.employeeId, change.date).label;
    const replacement = change.replacementEmployeeId ? getEmployee(change.replacementEmployeeId, change.date).label : "";
    const searchable = normalizedAccessText([name, replacement, change.reason, change.note, change.date,
      getChangeEndDate(change), formatChangeDateRange(change), statusLabel(change.status)].join(" "));
    return terms.every((term) => searchable.includes(term));
  });
  if (!changes.length) {
    if (terms.length) els.changeList.textContent = "No hay cambios que coincidan con la búsqueda.";
    else renderEmpty(els.changeList);
    return;
  }

  els.changeList.innerHTML = changes
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map((change) => {
      const employee = getEmployee(change.employeeId, change.date);
      const replacement = change.replacementEmployeeId ? getEmployee(change.replacementEmployeeId, change.date).label : "";
      const statusClass = change.status === "approved" ? "status-approved" : ["rejected", "cancelled"].includes(change.status) ? "status-rejected" : "status-pending";
      const label = actionLabel(change.action);
      return `
        <article class="event-item">
          <div class="event-topline">
            <span>${label} · ${escapeHtml(employee.label)}</span>
            <span class="status-pill ${statusClass}">${statusLabel(change.status)}</span>
          </div>
          <div class="event-meta">
            ${formatChangeDateRange(change)} · ${isFullDayChange(change) ? "Jornada completa" : `${change.start}-${change.end}`} · ${escapeHtml(change.reason)}
            ${replacement ? ` · Reemplaza ${escapeHtml(replacement)}` : ""}
            ${change.note ? ` · ${escapeHtml(change.note)}` : ""}
          </div>
          ${
            change.status === "pending"
              ? `
                <div class="event-actions">
                  <button class="mini-button" type="button" data-approve="${change.id}">Aprobar</button>
                  <button class="mini-button danger" type="button" data-reject="${change.id}">Rechazar</button>
                </div>
              `
              : ""
          }
          ${appRole === "admin" && ["approved", "pending"].includes(change.status)
            ? `<div class="event-actions"><button class="mini-button danger" type="button" data-cancel-change="${escapeHtml(change.id)}">Anular cambio</button></div>`
            : ""}
        </article>
      `;
    })
    .join("");

  els.changeList.querySelectorAll("[data-cancel-change]").forEach((button) => {
    button.addEventListener("click", () => cancelPersonnelChange(button.dataset.cancelChange, button));
  });
  els.changeList.querySelectorAll("[data-approve]").forEach((button) => {
    button.addEventListener("click", () => updateChangeStatus(button.dataset.approve, "approved"));
  });

  els.changeList.querySelectorAll("[data-reject]").forEach((button) => {
    button.addEventListener("click", () => updateChangeStatus(button.dataset.reject, "rejected"));
  });
}

function renderTraffic() {
  const analysis = getHourlySalesAnalysis();
  const suggestions = analysis.criticalRows;
  if (els.trafficMonthDisplay) {
    els.trafficMonthDisplay.textContent = `${MONTH_NAMES[trafficActiveMonth.getMonth()]} ${trafficActiveMonth.getFullYear()}`;
  }
  els.trafficSummary.textContent = analysis.hourlyRows.length
    ? `${analysis.hourlyRows.length} franjas con ventas · ${suggestions.length} criticas`
    : "Sin ventas horarias";

  if (!analysis.hourlyRows.length) {
    els.suggestionList.innerHTML = `
      <div class="empty-state">
        Sin ventas con hora para ${MONTH_NAMES[trafficActiveMonth.getMonth()]} ${trafficActiveMonth.getFullYear()}.
        Sincroniza Bistrosoft para esta sucursal o revisa que las ventas importadas incluyan hora.
      </div>`;
    return;
  }

  const topRows = suggestions.slice(0, 10);
  const peak = analysis.hourlyRows[0];
  const busiestDay = analysis.busiestDay;
  const bestHour = analysis.bestHour;
  const unassignedNote = analysis.unassignedTickets
    ? `<p class="form-note" style="margin:10px 0 0">${analysis.unassignedTickets} tickets (${formatEur(analysis.unassignedSales)}) no tienen hora y no entran en la carga horaria.</p>`
    : '';

  const cards = `
    <div class="traffic-kpi-scroll" aria-label="Indicadores de carga por hora">
      <div class="fin-kpi-grid fin-resumen-kpi-grid traffic-kpi-grid">
        <div class="fin-kpi-card"><span>Venta promedio / hora activa</span><strong>${formatEur(analysis.avgSalesPerActiveHour)}</strong><small>${formatEur(analysis.totalSales)} total con hora</small></div>
        <div class="fin-kpi-card"><span>Tickets promedio / hora activa</span><strong>${analysis.avgTicketsPerActiveHour.toFixed(1)}</strong><small>${analysis.totalTickets} tickets con hora</small></div>
        <div class="fin-kpi-card"><span>Hora pico</span><strong>${formatHumanDate(peak.date)} · ${formatHour(peak.hour)}</strong><small>${peak.tickets} tickets · ${formatEur(peak.sales)}</small></div>
        <div class="fin-kpi-card"><span>Horas criticas</span><strong>${suggestions.length}</strong></div>
        <div class="fin-kpi-card"><span>Tickets por persona</span><strong>${analysis.avgTicketsPerStaffHour.toFixed(1)}</strong><small>promedio por hora cubierta</small></div>
        <div class="fin-kpi-card"><span>Venta por persona</span><strong>${formatEur(analysis.avgSalesPerStaffHour)}</strong><small>promedio por hora cubierta</small></div>
        <div class="fin-kpi-card"><span>Día más cargado</span><strong>${busiestDay ? formatHumanDate(busiestDay.date) : '—'}</strong><small>${busiestDay ? `${busiestDay.tickets} tickets · ${formatEur(busiestDay.sales)}` : ''}</small></div>
        <div class="fin-kpi-card"><span>Mejor franja promedio</span><strong>${bestHour ? `${formatHour(bestHour.hour)}-${formatHour(bestHour.hour + 1)}` : '—'}</strong><small>${bestHour ? `${bestHour.tickets} tickets · ${formatEur(bestHour.sales)}` : ''}</small></div>
      </div>
    </div>`;

  const suggestionHtml = topRows.length ? topRows.map((item) => `
    <article class="event-item">
      <div class="event-topline">
        <span>${formatHumanDate(item.date)} · ${formatHour(item.hour)}-${formatHour(item.hour + 1)}</span>
        <span class="status-pill status-pending">+${item.missing}</span>
      </div>
      <div class="event-meta">
        ${item.tickets} tickets · ${formatEur(item.sales)} · ${item.staffCount} persona${item.staffCount !== 1 ? 's' : ''} en grilla · carga ${item.loadPct.toFixed(0)}%
      </div>
    </article>`).join('')
    : '<div class="empty-state">No hay horas que superen los parametros actuales.</div>';

  const tableRows = analysis.hourlyRows.slice(0, 80).map((item) => {
    const loadClass = item.loadPct >= 120 ? 'fin-cell-negative' : item.loadPct >= 90 ? 'fin-cell-warning' : 'fin-cell-positive';
    return `<tr>
      <td>${formatHumanDate(item.date)}</td>
      <td>${formatHour(item.hour)}-${formatHour(item.hour + 1)}</td>
      <td class="fin-cell-num">${item.tickets}</td>
      <td class="fin-cell-num">${formatEur(item.sales)}</td>
      <td class="fin-cell-num">${formatEur(item.avgTicket)}</td>
      <td class="fin-cell-num">${item.staffCount || '—'}</td>
      <td class="fin-cell-num ${loadClass}">${item.loadPct > 0 ? item.loadPct.toFixed(0) + '%' : '—'}</td>
      <td class="fin-cell-num">${item.missing > 0 ? '+' + item.missing : '—'}</td>
    </tr>`;
  }).join('');

  els.suggestionList.innerHTML = `
    ${cards}
    ${unassignedNote}
    <div class="traffic-visual-grid">
      <section class="traffic-critical-panel">
        <h3>Refuerzos sugeridos</h3>
        ${suggestionHtml}
      </section>
      ${renderHourlyHeatmap(analysis)}
    </div>
    ${renderPeakProductInsights(analysis)}
    ${renderArticleSalesInsights()}
    <h3 style="margin:18px 0 10px">Detalle por hora</h3>
    <div class="traffic-table-scroll">
      <table class="fin-table">
        <thead><tr>
          <th>Fecha</th>
          <th>Hora</th>
          <th class="fin-cell-num">Tickets</th>
          <th class="fin-cell-num">Ventas</th>
          <th class="fin-cell-num">Ticket prom.</th>
          <th class="fin-cell-num">Personas</th>
          <th class="fin-cell-num">Carga</th>
          <th class="fin-cell-num">Refuerzo</th>
        </tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>`;
  return;

  els.suggestionList.innerHTML = suggestions
    .map((item) => {
      return `
        <article class="event-item">
          <div class="event-topline">
            <span>${formatHumanDate(item.date)} · ${item.hour}:00</span>
            <span class="status-pill status-pending">+${item.missing}</span>
          </div>
          <div class="event-meta">
            ${item.visitors} visitantes · ${item.staffCount} personas planificadas · sugerido ${item.recommendedStaff}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderHolidays() {
  const holidays = getLocationSettings().holidays || [];
  if (!holidays.length) {
    renderEmpty(els.holidayList);
    return;
  }

  els.holidayList.innerHTML = holidays
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((holiday) => {
      return `
        <article class="event-item">
          <div class="event-topline">
            <span>${formatHumanDate(holiday.date)}</span>
            <button class="mini-button danger" type="button" data-remove-holiday="${holiday.date}">Quitar</button>
          </div>
          <div class="event-meta">Atención efectiva: ${escapeHtml(getOpenLabelForDate(holiday.date).replace(" local", ""))}</div>
        </article>
      `;
    })
    .join("");

  els.holidayList.querySelectorAll("[data-remove-holiday]").forEach((button) => {
    button.addEventListener("click", () => {
      updateLocationSettings({
        holidays: (getLocationSettings().holidays || []).filter((holiday) => holiday.date !== button.dataset.removeHoliday),
      });
      saveState();
      render();
    });
  });
}

async function handlePunch(event) {
  event.preventDefault();
  const employeeId = els.punchEmployee.value;
  const type = els.punchType.value;
  const now = new Date();
  const dateKey = toDateInput(now);
  els.geoStatus.textContent = "Validando ubicacion...";

  const geo = await getCurrentLocation();
  const geoResult = evaluateGeo(geo);
  const status = type === "in" ? getPunchStatus(employeeId, dateKey, now, geoResult) : geoResult.status;

  state.punches.push({
    id: createId(),
    employeeId,
    locationId: activeLocationId,
    type,
    timestamp: now.toISOString(),
    date: dateKey,
    status,
    geo,
    geoLabel: geoResult.label,
  });

  els.geoStatus.textContent = geoResult.message;
  saveState();
  render();
}

function createMockPunches() {
  const employeeId = els.punchEmployee.value;
  const today = toDateInput(new Date());
  const shifts = getShiftsForDate(today).filter((shift) => shift.employeeId === employeeId);
  if (!shifts.length) {
    els.geoStatus.textContent = "No hay turno planificado para hoy.";
    return;
  }

  const shift = shifts[0];
  const start = dateWithTime(today, shift.start);
  const end = dateWithTime(today, shift.end);
  state.punches.push({
    id: createId(),
    employeeId,
    locationId: activeLocationId,
    type: "in",
    timestamp: start.toISOString(),
    date: today,
    status: "ok",
    geo: null,
    geoLabel: "Simulado",
  });
  state.punches.push({
    id: createId(),
    employeeId,
    locationId: activeLocationId,
    type: "out",
    timestamp: end.toISOString(),
    date: today,
    status: "ok",
    geo: null,
    geoLabel: "Simulado",
  });
  els.geoStatus.textContent = "Fichaje simulado creado.";
  saveState();
  render();
}

async function persistChangeMutation(body) {
  return sendSharedMutation("/api/changes", body, "No se pudo guardar la solicitud en Netlify.");
}

async function handleChangeRequest(event) {
  event.preventDefault();
  const reason = els.changeReason.value;
  const leave = isLeaveReason(reason);
  const extra = isExtraReason(reason);
  const ranged = isRangeChangeReason(reason);
  const date = els.changeDate.value;
  const endDate = ranged ? els.changeDateEnd.value : date;
  if (!date || !endDate || endDate < date) {
    alert("La fecha hasta debe ser igual o posterior a la fecha desde.");
    return;
  }
  const createdAt = new Date().toISOString();
  const adminApproved = appRole === "admin";
  const change = {
    id: createId(),
    locationId: activeLocationId,
    date,
    endDate,
    employeeId: els.changeEmployee.value,
    replacementEmployeeId: leave || extra ? "" : els.replacementEmployee.value,
    reason,
    action: leave ? "absence" : extra ? "extra" : els.changeAction.value,
    start: leave ? "00:00" : els.changeStart.value,
    end: leave ? "23:59" : els.changeEnd.value,
    fullDay: leave,
    note: els.changeNote.value.trim(),
    status: adminApproved ? "approved" : "pending",
    createdAt,
    ...(adminApproved ? { reviewedAt: createdAt, reviewedBy: "Administrador" } : {}),
  };
  const submitButton = event.submitter || els.changeForm.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  const result = await persistChangeMutation({ action: "create", change });
  if (submitButton) submitButton.disabled = false;
  if (!result.ok || (!result.local && result.payload?.change?.id !== change.id)) {
    alert(`${result.error || "No se pudo guardar la solicitud."} Los datos permanecen en el formulario para que puedas reintentar.`);
    return;
  }
  state.changes.push(result.payload?.change || change);
  saveState({ shared: false });
  syncAdminChangeForm();
  render();
  els.changeNote.value = "";
}

async function cancelPersonnelChange(id, button) {
  if (appRole !== "admin") return;
  const current = state.changes.find((change) => change.id === id);
  if (!current || !confirm("¿Anular este cambio y quitar su efecto de la grilla?")) return;
  button.disabled = true;
  try {
    const result = await persistChangeMutation({ action: "cancel", id });
    if (!result.ok || (!result.local && !result.payload?.changes?.some((change) => change.id === id && change.status === "cancelled"))) {
      alert(result.error || "Netlify no confirmó la anulación.");
      return;
    }
    const confirmed = new Map((result.payload?.changes || []).map((change) => [change.id, change]));
    state.changes = state.changes.map((change) => {
      if (result.local && (change.id === id || (current.batchId && change.batchId === current.batchId))) {
        return { ...change, status: "cancelled", cancelledAt: new Date().toISOString() };
      }
      return confirmed.get(change.id) || change;
    });
    sharedStateEtag = null;
    saveState({ shared: false });
    syncAdminChangeForm();
    render();
  } finally {
    button.disabled = false;
  }
}

async function updateChangeStatus(id, status) {
  const previous = structuredClone((state.changes || []).find((change) => change.id === id) || null);
  if (!previous) return;
  state.changes = state.changes.map((change) => {
    return change.id === id ? { ...change, status, reviewedAt: new Date().toISOString(), reviewedBy: "Administrador" } : change;
  });
  saveState({ shared: false });
  render();
  const result = await persistChangeMutation({ action: "review", id, status });
  if (!result.ok) {
    state.changes = state.changes.map((change) => change.id === id ? previous : change);
    saveState({ shared: false });
    render();
    alert(`${result.error || "No se pudo guardar la aprobación."} Volvé a intentarlo.`);
  }
}

function handleTrafficImport(event) {
  event.preventDefault();
  render();
}

async function loadTrafficSample() {
  if (appRole === 'admin') {
    if (finBistroSync.available !== true) await initBistrosoftSync();
    await syncBistrosoftTrafficMonth(false);
  }
  render();
}

function saveSettings() {
  updateLocationSettings({
    adminEmail: els.adminEmail.value.trim(),
    storeLat: els.storeLat.value.trim(),
    storeLng: els.storeLng.value.trim(),
    geoRadius: Number(els.geoRadius.value || 120),
    lateTolerance: Number(els.lateTolerance.value || 5),
  });
  saveState();
  render();
}

function hydrateSettingsForm() {
  const settings = getLocationSettings();
  els.adminEmail.value = settings.adminEmail || "";
  els.storeLat.value = settings.storeLat || "";
  els.storeLng.value = settings.storeLng || "";
  els.geoRadius.value = settings.geoRadius || 120;
  els.lateTolerance.value = settings.lateTolerance || 5;
}

async function exportStateBackup() {
  try {
    if (sharedStatePending && !sharedStateSaving) {
      await flushSharedState();
    }
    const payload = {
      type: "oss-kaffe-state-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      source: window.location.origin,
      state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `oss-kaffe-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setBackupStatus("Respaldo exportado. Importalo solamente en el Netlify que queres actualizar.");
  } catch (error) {
    setBackupStatus(error.message || "No se pudo exportar el respaldo.", true);
  }
}

function chooseStateBackupFile() {
  els.backupImportFile.value = "";
  els.backupImportFile.click();
}

async function importStateBackupFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const payload = JSON.parse(await file.text());
    const importedState = payload?.type === "oss-kaffe-state-backup"
      ? payload.state
      : payload?.state || payload;

    if (!looksLikeStateBackup(importedState)) {
      throw new Error("El archivo no parece ser un respaldo valido de OSS Kaffe.");
    }

    const source = payload?.source ? `\nOrigen: ${payload.source}` : "";
    const exportedAt = payload?.exportedAt ? `\nExportado: ${formatDateTime(new Date(payload.exportedAt))}` : "";
    const ok = confirm(
      `Esto reemplazara los datos de este sitio Netlify por el respaldo seleccionado.${source}${exportedAt}\n\nAntes de seguir, exporta un respaldo de este sitio si queres conservarlo.`
    );
    if (!ok) {
      setBackupStatus("Importacion cancelada.");
      return;
    }

    const nextState = seedDefaultHolidays(mergeState(DEFAULT_STATE, importedState));

    if (sharedStateEnabled && appRole === "admin") {
      await saveImportedStateToServer(nextState);
    }

    state = nextState;
    saveState({ shared: false });
    populateSelectors();
    hydrateSettingsForm();
    renderEmployeeChoiceButtons();
    render();
    setBackupStatus("Respaldo importado y guardado. Este sitio ya tiene la misma base de datos del archivo.");
  } catch (error) {
    setBackupStatus(error.message || "No se pudo importar el respaldo.", true);
  } finally {
    event.target.value = "";
  }
}

async function parseApiError(response, fallback) {
  try {
    const payload = await response.json();
    return payload?.error || fallback;
  } catch (_) {
    return fallback;
  }
}

function isLocalAppRuntime() {
  const hostname = String(window.location.hostname || "").toLowerCase();
  return !hostname || hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

function setSharedSaveStatus(message = "Datos guardados", status = "saved") {
  const label = document.querySelector(".sidebar-save-label");
  const dot = document.querySelector(".status-dot");
  if (label) label.textContent = message;
  if (!dot) return;
  const colors = {
    saved: ["#5eead4", "rgba(94, 234, 212, 0.12)"],
    saving: ["#fbbf24", "rgba(251, 191, 36, 0.16)"],
    pending: ["#fb923c", "rgba(251, 146, 60, 0.16)"],
    error: ["#f87171", "rgba(248, 113, 113, 0.16)"],
  };
  const [color, halo] = colors[status] || colors.saved;
  dot.dataset.status = status;
  dot.style.background = color;
  dot.style.boxShadow = `0 0 0 4px ${halo}`;
}

function markSharedSaveComplete() {
  if (sharedStatePending || sharedStateSaving || madridScheduleRetryTimer) return;
  setSharedSaveStatus("Datos guardados", "saved");
}

function enqueueSharedMutation(task) {
  sharedMutationEpoch += 1;
  sharedMutationsInFlight += 1;
  const run = sharedMutationQueue.then(task, task);
  const tracked = run.finally(() => { sharedMutationsInFlight -= 1; });
  sharedMutationQueue = tracked.catch(() => {});
  return tracked;
}

async function sendSharedMutation(url, body, fallback, method = "PUT") {
  if (appRole === "visitor" && !(url === "/api/pastry-recipe" && method === "POST")) return { ok: false, error: "Acceso de solo lectura." };
  if (!sharedStateEnabled) {
    if (isLocalAppRuntime()) return { ok: true, local: true, payload: null };
    const error = "No hay una sesión activa con Netlify. Volvé a ingresar antes de guardar.";
    setSharedSaveStatus("Sin conexión con Netlify", "error");
    return { ok: false, error };
  }
  return enqueueSharedMutation(async () => {
    let lastError = fallback;
    setSharedSaveStatus("Guardando en Netlify...", "saving");
    for (let attempt = 0; attempt < 4; attempt += 1) {
      try {
        const response = await fetch(url, {
          method,
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const payload = await response.json().catch(() => ({}));
        if (response.ok && payload.ok) {
          const savedRevision = Number(payload.revision || 0);
          if (savedRevision > sharedStateRevision) {
            sharedStateRevision = savedRevision;
            sharedStateEtag = null;
          }
          markSharedSaveComplete();
          return { ok: true, payload };
        }
        lastError = payload.error || `${fallback} (HTTP ${response.status})`;
        if (![409, 429, 500, 502, 503, 504].includes(response.status)) break;
      } catch (_) {
        lastError = "No hubo conexion con Netlify.";
      }
      await waitForStateSave(180 * (attempt + 1));
    }
    setSharedSaveStatus("Guardado pendiente", "error");
    return { ok: false, error: lastError };
  });
}

async function sendStateImportRequest(payload) {
  const response = await fetch("/api/state/import", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (response.status === 404) {
    return { unsupported: true };
  }

  if (!response.ok) {
    const detail = await parseApiError(response, "No se pudo guardar el respaldo en Netlify.");
    throw new Error(`${detail} (HTTP ${response.status})`);
  }

  return { unsupported: false };
}

async function saveImportedStateToLegacyEndpoint(nextState) {
  const response = await fetch("/api/state", {
    method: "PUT",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ state: nextState }),
  });

  if (!response.ok) {
    const detail = await parseApiError(response, "No se pudo guardar el respaldo en Netlify.");
    throw new Error(`${detail} (HTTP ${response.status})`);
  }
}

async function saveImportedStateToServer(nextState) {
  const stateJson = JSON.stringify(nextState);
  const importId = createId();
  const chunkSize = 500_000;
  const totalChunks = Math.max(1, Math.ceil(stateJson.length / chunkSize));

  setBackupStatus("Preparando respaldo para guardar en Netlify...");

  const start = await sendStateImportRequest({
    action: "start",
    importId,
    totalChunks,
    byteLength: stateJson.length,
  });

  if (start.unsupported) {
    setBackupStatus("Guardando respaldo en Netlify...");
    await saveImportedStateToLegacyEndpoint(nextState);
    return;
  }

  for (let index = 0; index < totalChunks; index += 1) {
    const chunk = stateJson.slice(index * chunkSize, (index + 1) * chunkSize);
    setBackupStatus(`Subiendo respaldo ${index + 1}/${totalChunks}...`);
    await sendStateImportRequest({
      action: "chunk",
      importId,
      totalChunks,
      index,
      chunk,
    });
  }

  setBackupStatus("Reconstruyendo respaldo y guardando en Netlify...");
  await sendStateImportRequest({ action: "finish", importId, totalChunks });
}

function looksLikeStateBackup(candidate) {
  return !!candidate
    && typeof candidate === "object"
    && Array.isArray(candidate.punches)
    && Array.isArray(candidate.changes)
    && Array.isArray(candidate.sales)
    && Array.isArray(candidate.expenses)
    && candidate.settings
    && typeof candidate.settings === "object";
}

function setBackupStatus(message, isError = false) {
  if (!els.backupStatus) return;
  els.backupStatus.textContent = message;
  els.backupStatus.classList.toggle("is-error", isError);
}

function addHoliday() {
  if (!els.holidayDate.value) return;
  const nextHoliday = {
    date: els.holidayDate.value,
    name: els.holidayName.value.trim() || "Feriado",
    open: els.holidayOpen.value || "10:00",
    close: els.holidayClose.value || "19:00",
  };

  updateLocationSettings({
    holidays: [
      ...(getLocationSettings().holidays || []).filter((holiday) => holiday.date !== nextHoliday.date),
      nextHoliday,
    ],
  });
  els.holidayName.value = "";
  saveState();
  render();
}

function sendLateReport() {
  const email = getLocationSettings().adminEmail || els.adminEmail.value.trim();
  if (!email) {
    setActiveTab("settings");
    els.adminEmail.focus();
    return;
  }

  const monthKey = monthInputValue(activeMonth);
  const flagged = getLocationPunches().filter((punch) => {
    return punch.date.startsWith(monthKey) && (punch.status === "late" || punch.status === "outside");
  });

  const body = flagged.length
    ? flagged
        .map((punch) => {
          const employee = getEmployee(punch.employeeId, punch.date);
          return `${formatDateTime(punch.timestamp)} - ${employee.label} - ${punch.status} - ${punch.geoLabel || ""}`;
        })
        .join("\n")
    : "No hay llegadas tarde ni fichajes fuera de radio en el mes seleccionado.";

  const subject = `Reporte de fichajes Oss ${getLocation().label} ${monthKey}`;
  window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function exportCsv() {
  const rows = [["date", "weekday", "employee", "start", "end", "hours", "source"]];
  getMonthDays(activeMonth).forEach((date) => {
    const dateKey = toDateInput(date);
    getVisibleShiftsForDate(dateKey).forEach((shift) => {
      const employee = getEmployee(shift.employeeId, dateKey);
      rows.push([
        dateKey,
        DAY_NAMES[date.getDay()],
        employee.label,
        formatHour(shift.start),
        formatHour(shift.end),
        (shift.end - shift.start).toFixed(2),
        shift.source,
      ]);
    });
  });

  const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `oss-grilla-${monthInputValue(activeMonth)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportSelectedWeekPdf() {
  const ranges = getMonthWeekRanges(activeMonth);
  const selected = ranges.find((range) => range.start === selectedPdfWeekStart) || ranges[0];
  if (!selected) return;
  printScheduleRangesAsPdf(
    [selected],
    `OSS-grilla-${getLocation().label}-semana-${selected.start}-a-${selected.end}`,
  );
}

function exportActiveMonthPdf() {
  const ranges = getMonthWeekRanges(activeMonth);
  if (!ranges.length) return;
  printScheduleRangesAsPdf(
    ranges,
    `OSS-grilla-${getLocation().label}-${monthInputValue(activeMonth)}`,
  );
}

function printScheduleRangesAsPdf(ranges, title) {
  const originalTitle = document.title;
  const pageStyle = document.createElement("style");
  pageStyle.id = "schedulePrintPageStyle";
  pageStyle.textContent = "@page { size: A4 landscape; margin: 6mm; }";
  document.head.appendChild(pageStyle);
  els.printGridRoot.innerHTML = ranges.map((range, index) =>
    renderPrintableScheduleWeek(range, index, ranges.length)
  ).join("");
  els.printGridRoot.setAttribute("aria-hidden", "false");
  document.body.classList.add("print-grid-export");
  document.title = title;
  try {
    window.print();
  } finally {
    document.title = originalTitle;
    document.body.classList.remove("print-grid-export");
    els.printGridRoot.setAttribute("aria-hidden", "true");
    els.printGridRoot.innerHTML = "";
    pageStyle.remove();
  }
}

function renderPrintableScheduleWeek(range, index, totalPages) {
  const dates = getDateKeysInRange(range.start, range.end);
  const shifts = dates.flatMap((dateKey) => getVisibleShiftsForDate(dateKey));
  const totalHours = shifts.reduce((sum, shift) => sum + shift.end - shift.start, 0);
  const employeeHours = getEmployees(true)
    .filter((employee) => !getHiddenGridEmployees().has(employee.id))
    .map((employee) => ({
      ...employee,
      hours: shifts
        .filter((shift) => shift.employeeId === employee.id)
        .reduce((sum, shift) => sum + shift.end - shift.start, 0),
    }))
    .filter((employee) => employee.hours > 0);

  return `
    <section class="print-week-page" data-print-week-start="${range.start}">
      <header class="print-week-header">
        <div class="print-brand">
          <strong>ÖSS Kaffe</strong>
          <span>${escapeHtml(getLocation().label)} · Grilla de personal</span>
        </div>
        <div class="print-week-title">
          <span>Semana ${index + 1} de ${totalPages}</span>
          <h1>${formatNumericDate(range.start)} al ${formatNumericDate(range.end)}</h1>
        </div>
        <div class="print-week-total">
          <span>Horas del equipo visible</span>
          <strong>${formatHours(totalHours)}</strong>
        </div>
      </header>
      <div class="print-week-legend">
        ${employeeHours.map((employee) => `
          <span class="print-legend-item" style="--employee-color:${employee.color}">
            <i></i><strong>${escapeHtml(employee.label)}</strong><small>${formatHours(employee.hours)}</small>
          </span>
        `).join("")}
      </div>
      <div class="print-schedule">
        <div class="print-schedule-ruler">
          <div class="print-ruler-label">Día</div>
          <div class="print-hour-grid">
            ${rangeHoursForTimeline().map((hour) => `<span>${String(hour).padStart(2, "0")}:00</span>`).join("")}
          </div>
          <div class="print-ruler-total">Horas</div>
        </div>
        ${dates.map((dateKey) => renderPrintableScheduleDay(dateKey)).join("")}
      </div>
      <footer class="print-week-footer">Planificación visible · ${formatNumericDate(range.start)}-${formatNumericDate(range.end)}</footer>
    </section>
  `;
}

function rangeHoursForTimeline() {
  return range(SCHEDULE_TIMELINE_START, SCHEDULE_TIMELINE_END - 1);
}

function renderPrintableScheduleDay(dateKey) {
  const date = parseDateKey(dateKey);
  const shifts = getVisibleShiftsForDate(dateKey);
  const laidOut = layoutShifts(shifts);
  const lanes = laidOut.reduce((maximum, shift) => Math.max(maximum, Number(shift.lane || 0) + 1), 0);
  const height = Math.max(50, 10 + lanes * 21);
  const openingBands = getOpeningPeriodsForDate(dateKey)
    .map((period) => ({
      start: Math.max(SCHEDULE_TIMELINE_START, Math.min(SCHEDULE_TIMELINE_END, period.open)),
      end: Math.max(SCHEDULE_TIMELINE_START, Math.min(SCHEDULE_TIMELINE_END, period.close)),
    }))
    .filter((period) => period.end > period.start)
    .map((period) => {
      const left = ((period.start - SCHEDULE_TIMELINE_START) / SCHEDULE_TIMELINE_HOURS) * 100;
      const width = ((period.end - period.start) / SCHEDULE_TIMELINE_HOURS) * 100;
      return `<span class="print-open-period" style="left:${left}%;width:${width}%"></span>`;
    }).join("");
  const hours = shifts.reduce((sum, shift) => sum + shift.end - shift.start, 0);
  return `
    <div class="print-day-row${date.getDay() === 0 || date.getDay() === 6 ? " is-weekend" : ""}" style="height:${height}px">
      <div class="print-day-info">
        <strong>${DAY_NAMES[date.getDay()]}</strong>
        <span>${formatNumericDate(dateKey)}</span>
        <small>Atención ${escapeHtml(getOpenLabelForDate(dateKey).replace(" local", ""))}</small>
      </div>
      <div class="print-timeline">
        ${openingBands}
        ${laidOut.map((shift) => renderPrintableScheduleShift(shift, dateKey)).join("")}
      </div>
      <div class="print-day-hours">${formatHours(hours)}</div>
    </div>
  `;
}

function renderPrintableScheduleShift(shift, dateKey) {
  const employee = getEmployee(shift.employeeId, dateKey);
  const visibleStart = Math.max(SCHEDULE_TIMELINE_START, Math.min(SCHEDULE_TIMELINE_END, shift.start));
  const visibleEnd = Math.max(SCHEDULE_TIMELINE_START, Math.min(SCHEDULE_TIMELINE_END, shift.end));
  const left = ((visibleStart - SCHEDULE_TIMELINE_START) / SCHEDULE_TIMELINE_HOURS) * 100;
  const width = Math.max(0.5, ((visibleEnd - visibleStart) / SCHEDULE_TIMELINE_HOURS) * 100);
  const top = 5 + Number(shift.lane || 0) * 21;
  return `
    <div class="print-shift-bar" style="left:${left}%;width:${width}%;top:${top}px;--employee-color:${employee.color}">
      <strong>${escapeHtml(employee.label)}</strong><span>${formatHour(shift.start)}-${formatHour(shift.end)}</span>
    </div>
  `;
}

function isLeaveReason(reason) {
  const normalized = normalizedAccessText(reason);
  return normalized === "vacaciones" || normalized === "licencia";
}

function isExtraReason(reason) {
  return normalizedAccessText(reason) === "extra";
}

function isRangeChangeReason(reason) {
  return isLeaveReason(reason) || isExtraReason(reason);
}

function getChangeEndDate(change) {
  const candidate = change?.endDate || change?.dateEnd || change?.dateTo || change?.until;
  return isDateKey(candidate) ? candidate : change?.date;
}

function changeAppliesToDate(change, dateKey) {
  if (!isDateKey(change?.date) || !isDateKey(dateKey)) return false;
  const endDate = getChangeEndDate(change) || change.date;
  return dateKey >= change.date && dateKey <= endDate;
}

function isFullDayChange(change) {
  return change?.fullDay === true || isLeaveReason(change?.reason);
}

function formatChangeDateRange(change) {
  const endDate = getChangeEndDate(change);
  if (!endDate || endDate === change.date) return formatHumanDate(change.date);
  return `${formatHumanDate(change.date)} al ${formatHumanDate(endDate)}`;
}

function applyApprovedChangesToShifts(initialShifts, approvedChanges) {
  let shifts = [...initialShifts];
  approvedChanges.forEach((change) => {
    const start = timeToDecimal(change.start);
    const end = timeToDecimal(change.end);
    if (change.action === "absence") {
      if (isFullDayChange(change)) {
        shifts = shifts.filter((shift) => shift.employeeId !== change.employeeId);
        return;
      }
      shifts = shifts.filter((shift) => {
        const sameEmployee = shift.employeeId === change.employeeId;
        if (change.exactShift === true) return !(sameEmployee && shift.start === start && shift.end === end);
        const overlaps = shift.start < end && shift.end > start;
        return !(sameEmployee && overlaps);
      });
    }

    if (change.action === "replace") {
      shifts = shifts.filter((shift) => {
        const sameEmployee = shift.employeeId === change.employeeId;
        const overlaps = shift.start < end && shift.end > start;
        return !(sameEmployee && overlaps);
      });
      if (change.replacementEmployeeId) {
        shifts.push(makeShift(change.replacementEmployeeId, start, end, "reemplazo"));
      }
    }

    if (change.action === "extra") {
      shifts.push(makeShift(change.employeeId, start, end, "extra"));
    }
  });
  return shifts;
}

function dateKeyToUtcDay(dateKey) {
  if (!isDateKey(dateKey)) return NaN;
  const [year, month, day] = dateKey.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

function getSchedulePlanShiftsForDate(schedulePlans, locationId, dateKey) {
  const plans = Array.isArray(schedulePlans?.[locationId]) ? schedulePlans[locationId] : [];
  const plan = plans
    .filter((candidate) => isDateKey(candidate?.effectiveFrom) && candidate.effectiveFrom <= dateKey)
    .sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom))[0];
  if (!plan) return null;

  const elapsedDays = dateKeyToUtcDay(dateKey) - dateKeyToUtcDay(plan.effectiveFrom);
  if (!Number.isFinite(elapsedDays) || elapsedDays < 0) return null;
  const cycleLength = Math.max(1, Math.floor(Number(plan.cycleLength || plan.weeks?.length || 1)));
  const weekOffset = Math.floor(Number(plan.weekOffset || 0));
  const weekIndex = ((Math.floor(elapsedDays / 7) + weekOffset) % cycleLength + cycleLength) % cycleLength;
  const day = new Date(`${dateKey}T12:00:00Z`).getUTCDay();
  const shifts = (plan.weeks?.[weekIndex]?.shifts || []).filter((shift) => Number(shift.day) === day);
  return { plan, weekIndex, shifts };
}

function getBaseShifts(dateKey, locationId = activeLocationId) {
  const resolvedLocationId = normalizeLocationId(locationId);
  const planned = getSchedulePlanShiftsForDate(state.schedulePlans, resolvedLocationId, dateKey);
  const date = parseDateKey(dateKey);
  const day = date.getDay();
  const shifts = [];
  const employees = getAllEmployees(true)
    .filter((employee) => normalizeLocationId(employee.locationId) === resolvedLocationId);
  const employeeIds = new Set(employees.map((employee) => employee.id));
  const plannedEmployeeIds = new Set((planned?.plan?.weeks || [])
    .flatMap((week) => week.shifts || [])
    .map((shift) => resolveMadridPlanEmployeeId(shift.employeeId, employees))
    .filter(Boolean));
  const planManagedEmployeeIds = new Set((planned?.plan?.managedEmployeeIds || [...plannedEmployeeIds])
    .map((id) => resolveMadridPlanEmployeeId(id, employees))
    .filter(Boolean));
  const overriddenEmployeeIds = new Set(employees
    .filter((employee) => {
      const version = getEmployeeScheduleVersionForDate(employee.id, dateKey);
      return shouldUseEmployeeScheduleOverride(version, planned?.plan || null, planManagedEmployeeIds.has(employee.id));
    })
    .map((employee) => employee.id));

  if (planned) {
    planned.shifts
      .map((shift) => ({ ...shift, resolvedEmployeeId: resolveMadridPlanEmployeeId(shift.employeeId, employees) }))
      .filter((shift) => employeeIds.has(shift.resolvedEmployeeId) && !overriddenEmployeeIds.has(shift.resolvedEmployeeId))
      .forEach((shift) => shifts.push(makeShift(
        shift.resolvedEmployeeId,
        timeToDecimal(shift.start),
        timeToDecimal(shift.end),
        `${planned.plan.sourceLabel || "Grilla programada"} · S${planned.weekIndex + 1}`,
      )));
  }

  employees.forEach((employee) => {
    const hasDatedOverride = overriddenEmployeeIds.has(employee.id);
    if (planned && (plannedEmployeeIds.has(employee.id) || planManagedEmployeeIds.has(employee.id)) && !hasDatedOverride) return;
    const schedule = getEmployeeScheduleForDate(employee.id, dateKey);
    const weekKey = getScheduleWeekKey(schedule, dateKey);
    const dayShifts = schedule.weeks?.[weekKey]?.[day] || [];
    dayShifts.forEach((shift) => {
      shifts.push(makeShift(
        employee.id,
        timeToDecimal(shift.start),
        timeToDecimal(shift.end),
        schedule.mode === "biweekly" ? `Semana ${weekKey.toUpperCase()}` : "base",
      ));
    });
  });

  return shifts;
}

function shouldUseEmployeeScheduleOverride(version, plan, employeeIsManagedByPlan) {
  if (!version) return false;
  return !plan?.effectiveFrom || !employeeIsManagedByPlan || version.effectiveFrom > plan.effectiveFrom;
}

function resolveMadridPlanEmployeeId(employeeId, employees = state.employees || []) {
  if (employeeId !== "ignacio") return employeeId;
  const normalize = (value) => String(value || "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const aliases = new Set(["ignacio", "pato"]);
  const matches = employees.filter((employee) => normalizeLocationId(employee.locationId) === "madrid")
    .filter((employee) => {
      const profile = state.profiles?.[employee.id] || {};
      return [employee.id, employee.label, employee.preferredName, profile.fullName, profile.preferredName]
        .some((value) => aliases.has(normalize(value)));
    });
  return matches.length === 1 ? matches[0].id : "";
}

function getShiftsForDate(dateKey, locationId = activeLocationId) {
  const resolvedLocationId = normalizeLocationId(locationId);
  return derivedDataCache.get(`shifts:${resolvedLocationId}:${dateKey}`, () => {
    let shifts = getBaseShifts(dateKey, resolvedLocationId);
    const approved = getLocationChanges(resolvedLocationId).filter((change) =>
      change.status === "approved" && changeAppliesToDate(change, dateKey)
    );
    shifts = applyApprovedChangesToShifts(shifts, approved);
    const vacationIds = new Set(approved.filter((change) => normalizedAccessText(change.reason) === "vacaciones").map((change) => change.employeeId));

    return shifts
      .filter((shift) => !vacationIds.has(shift.employeeId))
      .filter((shift) => getEmployeeLocationId(shift.employeeId) === resolvedLocationId)
      .filter((shift) => isEmployeeActiveOnDate(getEmployee(shift.employeeId, dateKey), dateKey))
      .sort((a, b) => a.start - b.start || a.end - b.end);
  });
}

function getOpeningOverride(dateKey, locationId = activeLocationId) {
  return getLocationSettings(locationId).monthlyOpeningHours?.[dateKey] || null;
}

function getRegularOpeningSchedules(locationId = activeLocationId) {
  const resolvedLocationId = normalizeLocationId(locationId);
  const rules = {
    ...(resolvedLocationId === "barcelona" ? BARCELONA_REGULAR_OPENING_SCHEDULES : {}),
    ...(getLocationSettings(resolvedLocationId).regularOpeningSchedules || {}),
  };
  const priorRule = rules["2026-11-01"];
  // Una copia anterior del valor predeterminado no debe ocultar el horario
  // corregido. Las reglas guardadas expresamente con el editor siguen vigentes.
  if (resolvedLocationId === "barcelona" && priorRule && !priorRule._userConfigured
    && priorRule.weekdays?.open === "08:30" && priorRule.weekdays?.close === "18:00"
    && priorRule.saturday?.open === "09:00" && priorRule.saturday?.close === "18:00"
    && priorRule.sunday?.open === "10:00" && priorRule.sunday?.close === "18:00") {
    rules["2026-11-01"] = BARCELONA_REGULAR_OPENING_SCHEDULES["2026-11-01"];
  }
  return rules;
}

function getRegularOpeningRuleForDate(dateKey, locationId = activeLocationId) {
  const rules = getRegularOpeningSchedules(locationId);
  const effectiveFrom = Object.keys(rules).filter((date) => date <= dateKey).sort().at(-1);
  return effectiveFrom ? { effectiveFrom, periods: rules[effectiveFrom] } : null;
}

function getDefaultOpeningPeriodsForDate(dateKey, locationId = activeLocationId) {
  const resolvedLocationId = normalizeLocationId(locationId);
  const day = new Date(`${dateKey}T12:00:00`).getDay();
  const holiday = getHoliday(dateKey, resolvedLocationId);
  const rule = getRegularOpeningRuleForDate(dateKey, resolvedLocationId);
  if (rule) {
    const period = day === 0 ? rule.periods.sunday : day === 6 ? rule.periods.saturday : rule.periods.weekdays;
    // Los festivos mantienen su apertura especial; el cierre general sigue vigente.
    return [{ open: holiday?.open || period.open, close: period.close }];
  }
  if (resolvedLocationId === "madrid" && dateKey >= MADRID_CONTINUOUS_HOURS_EFFECTIVE_FROM) {
    return day >= 1 && day <= 5
      ? [{ open: "08:00", close: "19:00" }]
      : [{ open: "10:00", close: "20:00" }];
  }
  if (holiday) return [{ open: holiday.open || "10:00", close: holiday.close || "19:00" }];
  return getRegularOpeningPeriods(day, resolvedLocationId).map((period) => ({
    open: formatHour(period.open),
    close: formatHour(period.close),
  }));
}

function getDefaultOpeningForDate(dateKey, locationId = activeLocationId) {
  const periods = getDefaultOpeningPeriodsForDate(dateKey, locationId);
  return {
    open: String(periods[0].open),
    close: String(periods[periods.length - 1].close),
  };
}

function getOpenLabelForDate(dateKey, locationId = activeLocationId) {
  const override = getOpeningOverride(dateKey, locationId);
  const holiday = getHoliday(dateKey, locationId);
  if (override?.closed) return holiday ? `${holiday.name || "Feriado"} · cerrado` : "Cerrado";
  if (override?.open && override?.close) {
    return `${holiday ? `${holiday.name || "Feriado"} · ` : ""}${override.open}-${override.close} local`;
  }
  const defaults = getDefaultOpeningForDate(dateKey, locationId);
  return `${holiday ? `${holiday.name || "Feriado"} · ` : ""}${defaults.open}-${defaults.close} local`;
}

function getOpeningPeriodsForDate(dateKey, locationId = activeLocationId) {
  const resolvedLocationId = normalizeLocationId(locationId);
  return derivedDataCache.get(`opening:${resolvedLocationId}:${dateKey}`, () => {
    const override = getOpeningOverride(dateKey, resolvedLocationId);
    if (override?.closed) return [];

    let periods;
    if (override?.open && override?.close) {
      periods = [{ open: override.open, close: override.close }];
    } else {
      periods = getDefaultOpeningPeriodsForDate(dateKey, resolvedLocationId);
    }

    return periods.map((period) => {
      const open = typeof period.open === "number" ? period.open : timeToDecimal(period.open);
      const close = typeof period.close === "number" ? period.close : timeToDecimal(period.close);
      return { open, close };
    }).filter((period) => Number.isFinite(period.open) && Number.isFinite(period.close) && period.close > period.open);
  });
}

function calculateStoreCoverage(openingPeriods = [], shifts = []) {
  let openHours = 0;
  let coveredHours = 0;

  openingPeriods.forEach((period) => {
    openHours += period.close - period.open;
    const overlaps = shifts.map((shift) => ({
      start: Math.max(period.open, Number(shift.start)),
      end: Math.min(period.close, Number(shift.end)),
    })).filter((interval) => Number.isFinite(interval.start) && Number.isFinite(interval.end) && interval.end > interval.start)
      .sort((a, b) => a.start - b.start || a.end - b.end);

    let coveredUntil = period.open;
    overlaps.forEach((interval) => {
      const start = Math.max(coveredUntil, interval.start);
      if (interval.end > start) coveredHours += interval.end - start;
      coveredUntil = Math.max(coveredUntil, interval.end);
    });
  });

  return {
    openHours,
    coveredHours,
    freeHours: Math.max(0, openHours - coveredHours),
  };
}

function getStoreCoverageForDate(dateKey, locationId = activeLocationId) {
  const resolvedLocationId = normalizeLocationId(locationId);
  return derivedDataCache.get(`coverage:${resolvedLocationId}:${dateKey}`, () =>
    calculateStoreCoverage(
      getOpeningPeriodsForDate(dateKey, resolvedLocationId),
      getShiftsForDate(dateKey, resolvedLocationId),
    )
  );
}

function getStoreCoverageForRange(dateFrom, dateTo, locationId = activeLocationId) {
  const result = { openHours: 0, coveredHours: 0, freeHours: 0, days: [] };
  if (!dateFrom || !dateTo || dateFrom > dateTo) return result;

  const cursor = parseDateKey(dateFrom);
  const last = parseDateKey(dateTo);
  while (cursor <= last) {
    const dateKey = toDateInput(cursor);
    const coverage = getStoreCoverageForDate(dateKey, locationId);
    result.openHours += coverage.openHours;
    result.coveredHours += coverage.coveredHours;
    result.freeHours += coverage.freeHours;
    result.days.push({ dateKey, ...coverage });
    cursor.setDate(cursor.getDate() + 1);
  }
  return result;
}

function getMonthlyStoreCoverage(monthDate = activeMonth, locationId = activeLocationId) {
  const first = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
  const last = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0);
  return getStoreCoverageForRange(toDateInput(first), toDateInput(last), locationId);
}

async function saveOpeningOverride(dateKey, values, locationId = activeLocationId) {
  const result = await persistStoreHoursChange("save", dateKey, values, locationId);
  if (!result.ok) return result;
  const settings = getLocationSettings(locationId);
  updateLocationSettings({
    monthlyOpeningHours: {
      ...(settings.monthlyOpeningHours || {}),
      [dateKey]: result.value || values,
    },
  }, locationId);
  saveState({ shared: false });
  if (locationId === activeLocationId && dateKey.startsWith(monthInputValue(activeMonth))) {
    renderLegend();
    renderSchedule();
    renderMetrics();
    renderContratosPanel();
  }
  return result;
}

async function resetOpeningOverride(dateKey, locationId = activeLocationId) {
  const result = await persistStoreHoursChange("reset", dateKey, null, locationId);
  if (!result.ok) return result;
  const monthlyOpeningHours = { ...(getLocationSettings(locationId).monthlyOpeningHours || {}) };
  delete monthlyOpeningHours[dateKey];
  updateLocationSettings({ monthlyOpeningHours }, locationId);
  saveState({ shared: false });
  if (locationId === activeLocationId && dateKey.startsWith(monthInputValue(activeMonth))) {
    renderLegend();
    renderSchedule();
    renderMetrics();
    renderContratosPanel();
  }
  return result;
}

async function persistStoreHoursChange(action, date, values, locationId) {
  const result = await sendSharedMutation("/api/store-hours", {
    action,
    locationId,
    ...(action === "save-rule" ? { effectiveFrom: date, periods: values } : { date, ...(values || {}) }),
  }, "No se pudo guardar el horario en Netlify.");
  return result.ok
    ? {
        ok: true,
        local: result.local,
        value: result.payload?.value || null,
        persistedAt: result.payload?.persistedAt || null,
      }
    : result;
}

async function saveRegularOpeningSchedule(effectiveFrom, periods, locationId = activeLocationId) {
  const result = await persistStoreHoursChange("save-rule", effectiveFrom, periods, locationId);
  if (!result.ok) return result;
  updateLocationSettings({
    regularOpeningSchedules: {
      ...(getLocationSettings(locationId).regularOpeningSchedules || {}),
      [effectiveFrom]: result.value || { ...periods, _userConfigured: true },
    },
  }, locationId);
  saveState({ shared: false });
  if (locationId === activeLocationId) {
    renderLegend();
    renderSchedule();
    renderMetrics();
    renderContratosPanel();
  }
  return result;
}

function regularOpeningPeriodsForForm(dateKey, locationId) {
  const rule = getRegularOpeningRuleForDate(dateKey, locationId);
  if (rule) return structuredClone(rule.periods);
  const hours = (day) => {
    if (locationId === "madrid" && dateKey >= MADRID_CONTINUOUS_HOURS_EFFECTIVE_FROM) {
      return day === 1
        ? { open: "08:00", close: "19:00" }
        : { open: "10:00", close: "20:00" };
    }
    const periods = getRegularOpeningPeriods(day, locationId);
    return { open: formatHour(periods[0].open), close: formatHour(periods.at(-1).close) };
  };
  return { weekdays: hours(1), saturday: hours(6), sunday: hours(0) };
}

function fillRegularOpeningForm(dateKey, periods) {
  els.storeHoursGeneralFrom.value = dateKey;
  els.storeHoursGeneralForm.querySelectorAll("[data-general-period]").forEach((row) => {
    const hours = periods[row.dataset.generalPeriod];
    row.querySelector("[data-general-open]").value = hours.open;
    row.querySelector("[data-general-close]").value = hours.close;
  });
}

function readRegularOpeningForm() {
  return Object.fromEntries([...els.storeHoursGeneralForm.querySelectorAll("[data-general-period]")].map((row) => [
    row.dataset.generalPeriod,
    {
      open: row.querySelector("[data-general-open]").value,
      close: row.querySelector("[data-general-close]").value,
    },
  ]));
}

function setRegularOpeningFeedback(message = "", status = "") {
  els.storeHoursGeneralFeedback.textContent = message;
  els.storeHoursGeneralFeedback.dataset.status = status;
}

function renderStoreHoursGeneralEditor() {
  if (!els.storeHoursGeneralForm) return;
  const locationId = activeLocationId;
  const rules = getRegularOpeningSchedules(locationId);
  const dates = Object.keys(rules).sort();
  els.storeHoursGeneralHistory.innerHTML = dates.map((date) => `
    <button class="mini-button" type="button" data-general-rule-date="${date}">Desde ${escapeHtml(formatHumanDate(date))}</button>
  `).join("");

  const draft = storeHoursGeneralDrafts.get(locationId);
  if (storeHoursGeneralFormLocationId !== locationId) {
    const initialDate = draft?.effectiveFrom || dates.at(-1) || toDateInput(new Date());
    fillRegularOpeningForm(initialDate, draft?.periods || regularOpeningPeriodsForForm(initialDate, locationId));
    storeHoursGeneralFormLocationId = locationId;
    setRegularOpeningFeedback(draft ? "Cambios sin guardar" : "", draft ? "pending" : "");
  } else if (!draft) {
    const selectedDate = els.storeHoursGeneralFrom.value || dates.at(-1) || toDateInput(new Date());
    fillRegularOpeningForm(selectedDate, regularOpeningPeriodsForForm(selectedDate, locationId));
  }
}

function renderStoreHoursEditor() {
  if (!els.storeHoursEditor || !els.storeHoursDays) return;
  const canEdit = appRole === "admin";
  els.storeHoursEditor.hidden = !canEdit;
  if (!canEdit) return;
  const editorLocationId = activeLocationId;
  const monthKey = monthInputValue(storeHoursActiveMonth);
  els.storeHoursMonth.value = monthKey;
  renderStoreHoursGeneralEditor();
  const rows = getMonthDays(storeHoursActiveMonth).map((date) => {
    const dateKey = toDateInput(date);
    const draftKey = `${editorLocationId}:${dateKey}`;
    const override = getOpeningOverride(dateKey, editorLocationId);
    const defaults = getDefaultOpeningForDate(dateKey, editorLocationId);
    const holiday = getHoliday(dateKey, editorLocationId);
    const draft = storeHoursDrafts.get(draftKey);
    const feedback = storeHoursSaveFeedback.get(draftKey);
    const display = draft || override || defaults;
    const closed = display.closed === true;
    return `
      <div class="store-hours-row${override ? " is-custom" : ""}${draft ? " is-dirty" : ""}${closed ? " is-closed" : ""}" data-store-date="${dateKey}">
        <div class="store-hours-date">
          <strong>${DAY_NAMES[date.getDay()]} ${date.getDate()}</strong>
          <small>${draft ? "Cambios sin guardar" : holiday ? escapeHtml(holiday.name || "Feriado") : override ? "Horario personalizado" : "Horario predeterminado"}</small>
        </div>
        <label>Apertura
          <input type="time" data-store-open value="${escapeHtml(display.open ?? defaults.open)}"${closed ? " disabled" : ""} />
        </label>
        <label>Cierre
          <input type="time" data-store-close value="${escapeHtml(display.close ?? defaults.close)}"${closed ? " disabled" : ""} />
        </label>
        <label class="store-closed-toggle">
          <input type="checkbox" data-store-closed${closed ? " checked" : ""} />
          <span>Cerrado</span>
        </label>
        <div class="store-hours-actions">
          <button class="mini-button store-hours-save" type="button" data-store-save>Guardar</button>
          <button class="mini-button" type="button" data-store-reset${override || draft ? "" : " disabled"}>Predeterminado</button>
          <small class="store-hours-feedback" data-store-feedback data-status="${draft?.error ? "error" : draft ? "pending" : feedback?.status || ""}" aria-live="polite">${escapeHtml(draft?.error || (draft ? "Cambios sin guardar" : feedback?.message || ""))}</small>
        </div>
      </div>`;
  }).join("");
  els.storeHoursDays.innerHTML = `<div class="store-hours-list">${rows}</div>`;

  els.storeHoursDays.querySelectorAll("[data-store-date]").forEach((row) => {
    const dateKey = row.dataset.storeDate;
    const draftKey = `${editorLocationId}:${dateKey}`;
    const openInput = row.querySelector("[data-store-open]");
    const closeInput = row.querySelector("[data-store-close]");
    const closedInput = row.querySelector("[data-store-closed]");
    const saveButton = row.querySelector("[data-store-save]");
    const resetButton = row.querySelector("[data-store-reset]");
    const feedback = row.querySelector("[data-store-feedback]");
    const defaultSaveLabel = saveButton.textContent;

    const setFeedback = (message = "", status = "") => {
      feedback.textContent = message;
      feedback.dataset.status = status;
    };
    const syncClosedInputs = () => {
      openInput.disabled = closedInput.checked;
      closeInput.disabled = closedInput.checked;
      row.classList.toggle("is-closed", closedInput.checked);
    };
    const markPending = () => {
      storeHoursDrafts.set(draftKey, {
        open: openInput.value,
        close: closeInput.value,
        closed: closedInput.checked,
      });
      storeHoursSaveFeedback.delete(draftKey);
      row.classList.add("is-dirty");
      setFeedback("Cambios sin guardar", "pending");
    };
    const persist = async () => {
      const closed = closedInput.checked;
      if (!closed && (!openInput.value || !closeInput.value || openInput.value >= closeInput.value)) {
        setFeedback("El cierre debe ser posterior a la apertura.", "error");
        return;
      }
      saveButton.disabled = true;
      resetButton.disabled = true;
      openInput.disabled = true;
      closeInput.disabled = true;
      closedInput.disabled = true;
      saveButton.textContent = "Guardando...";
      setFeedback("Guardando en Netlify...", "saving");
      const result = await saveOpeningOverride(dateKey, {
        open: openInput.value || getDefaultOpeningForDate(dateKey, editorLocationId).open,
        close: closeInput.value || getDefaultOpeningForDate(dateKey, editorLocationId).close,
        closed,
      }, editorLocationId);
      saveButton.textContent = defaultSaveLabel;
      saveButton.disabled = false;
      resetButton.disabled = false;
      closedInput.disabled = false;
      syncClosedInputs();
      if (!result.ok) {
        const error = `${result.error || "No se pudo confirmar en Netlify."} Reintentá guardar.`;
        storeHoursDrafts.set(draftKey, {
          open: openInput.value,
          close: closeInput.value,
          closed: closedInput.checked,
          error,
        });
        setFeedback(error, "error");
        if (activeLocationId === editorLocationId && monthInputValue(storeHoursActiveMonth) === monthKey) renderStoreHoursEditor();
        return;
      }
      storeHoursDrafts.delete(draftKey);
      storeHoursSaveFeedback.set(draftKey, result.local
        ? { message: "Guardado sólo en este navegador; Netlify no está conectado.", status: "pending" }
        : { message: "Confirmado en Netlify", status: "success" });
      if (activeLocationId === editorLocationId && monthInputValue(storeHoursActiveMonth) === monthKey) renderStoreHoursEditor();
    };

    openInput.addEventListener("input", markPending);
    closeInput.addEventListener("input", markPending);
    closedInput.addEventListener("change", () => {
      syncClosedInputs();
      markPending();
    });
    saveButton.addEventListener("click", persist);
    resetButton.addEventListener("click", async () => {
      if (!getOpeningOverride(dateKey, editorLocationId)) {
        storeHoursDrafts.delete(draftKey);
        storeHoursSaveFeedback.delete(draftKey);
        renderStoreHoursEditor();
        return;
      }
      resetButton.disabled = true;
      saveButton.disabled = true;
      openInput.disabled = true;
      closeInput.disabled = true;
      closedInput.disabled = true;
      setFeedback("Restaurando...", "saving");
      const result = await resetOpeningOverride(dateKey, editorLocationId);
      if (!result.ok) {
        resetButton.disabled = false;
        saveButton.disabled = false;
        closedInput.disabled = false;
        syncClosedInputs();
        const error = `${result.error || "No se pudo confirmar en Netlify."} Reintentá.`;
        storeHoursSaveFeedback.set(draftKey, { message: error, status: "error" });
        setFeedback(error, "error");
        if (activeLocationId === editorLocationId && monthInputValue(storeHoursActiveMonth) === monthKey) renderStoreHoursEditor();
        return;
      }
      storeHoursDrafts.delete(draftKey);
      storeHoursSaveFeedback.set(draftKey, result.local
        ? { message: "Restaurado sólo en este navegador; Netlify no está conectado.", status: "pending" }
        : { message: "Predeterminado confirmado en Netlify", status: "success" });
      renderStoreHoursEditor();
    });
  });
}

function getRegularOpeningPeriods(day, locationId = activeLocationId) {
  if (normalizeLocationId(locationId) === "madrid") {
    if (day === 1) return [{ open: 8.5, close: 14 }, { open: 16, close: 19 }];
    if (day >= 2 && day <= 5) return [{ open: 8.5, close: 14 }, { open: 16, close: 20 }];
    if (day === 6) return [{ open: 9, close: 14 }, { open: 16, close: 20 }];
    return [{ open: 10, close: 20 }];
  }
  if (day === 6) return [{ open: 9, close: 19 }];
  if (day === 0) return [{ open: 10, close: 19 }];
  return [{ open: 8.5, close: 19 }];
}

function getRegularOpeningHours(day, locationId = activeLocationId) {
  const periods = getRegularOpeningPeriods(day, locationId);
  if (Array.isArray(periods)) {
    return { open: periods[0].open, close: periods[periods.length - 1].close };
  }
  return periods;
}

function getHoliday(dateKey, locationId = activeLocationId) {
  return (getLocationSettings(locationId).holidays || []).find((holiday) => holiday.date === dateKey);
}

function makeShift(employeeId, start, end, source) {
  return { id: createId(), employeeId, start, end, source };
}

function getEmployeeBaseSchedule(employeeId) {
  if (!state.baseSchedules) {
    state.baseSchedules = mergeBaseSchedules(DEFAULT_BASE_SCHEDULES, {}, state.employees || DEFAULT_EMPLOYEES);
  }
  if (!state.baseSchedules[employeeId]) {
    state.baseSchedules[employeeId] = createBlankBaseSchedule();
  }
  state.baseSchedules[employeeId] = normalizeBaseSchedule(state.baseSchedules[employeeId]);
  return state.baseSchedules[employeeId];
}

function saveEmployeeBaseSchedule(employeeId, schedule) {
  if (!state.baseSchedules) state.baseSchedules = {};
  state.baseSchedules[employeeId] = normalizeBaseSchedule(schedule);
}

function selectScheduleVersion(schedule, dateKey) {
  return (schedule.versions || [])
    .filter((version) => isDateKey(version.effectiveFrom) && version.effectiveFrom <= dateKey)
    .sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom))[0] || null;
}

function upsertScheduleVersion(schedule, version) {
  return {
    ...schedule,
    versions: [
      ...(schedule.versions || []).filter((candidate) => candidate.effectiveFrom !== version.effectiveFrom),
      version,
    ].sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom)),
  };
}

function getEmployeeScheduleVersionForDate(employeeId, dateKey) {
  return selectScheduleVersion(getEmployeeBaseSchedule(employeeId), dateKey);
}

function getEmployeeScheduleForDate(employeeId, dateKey) {
  const schedule = getEmployeeBaseSchedule(employeeId);
  const version = getEmployeeScheduleVersionForDate(employeeId, dateKey);
  return version || normalizeScheduleDefinition(schedule);
}

function scheduleDefinitionsEqual(first, second) {
  return JSON.stringify(normalizeScheduleDefinition(first)) === JSON.stringify(normalizeScheduleDefinition(second));
}

function getScheduleWeekKey(schedule, dateKey) {
  if (schedule.mode !== "biweekly") return "a";
  const anchor = parseDateKey(schedule.anchorDate || DEFAULT_SCHEDULE_ANCHOR);
  const date = parseDateKey(dateKey);
  anchor.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);
  const weekDiff = Math.floor((date - anchor) / (7 * 24 * 60 * 60 * 1000));
  return ((weekDiff % 2) + 2) % 2 === 0 ? "a" : "b";
}

function getScheduleWeekHours(week = {}) {
  return SCHEDULE_DAY_ORDER.reduce((sum, day) => {
    return sum + (week[day] || []).reduce((daySum, shift) => {
      return daySum + Math.max(0, timeToDecimal(shift.end) - timeToDecimal(shift.start));
    }, 0);
  }, 0);
}

function getBaseScheduleSummary(employeeId) {
  const schedule = getEmployeeScheduleForDate(employeeId, toDateInput(new Date()));
  const weekAHours = getScheduleWeekHours(schedule.weeks.a);
  const weekBHours = getScheduleWeekHours(schedule.weeks.b);
  const weekADays = SCHEDULE_DAY_ORDER.filter((day) => (schedule.weeks.a[day] || []).length).length;
  const weekBDays = SCHEDULE_DAY_ORDER.filter((day) => (schedule.weeks.b[day] || []).length).length;

  if (schedule.mode === "biweekly") {
    return `Alternada A/B · A: ${weekADays} dias / ${formatHours(weekAHours)} · B: ${weekBDays} dias / ${formatHours(weekBHours)}`;
  }

  if (!weekADays) return "Sin grilla base fija";
  return `Semanal fija · ${weekADays} dias / ${formatHours(weekAHours)}`;
}

function getEmployeeSchedulePlanSummary(employeeId) {
  const employee = getEmployee(employeeId);
  const plans = state.schedulePlans?.[normalizeLocationId(employee.locationId)] || [];
  const plan = plans
    .filter((candidate) => (candidate.weeks || []).some((week) =>
      (week.shifts || []).some((shift) => resolveMadridPlanEmployeeId(shift.employeeId) === employeeId)
    ))
    .sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom))[0];
  if (!plan) return null;
  const weeklyHours = (plan.weeks || []).map((week) =>
    (week.shifts || [])
      .filter((shift) => resolveMadridPlanEmployeeId(shift.employeeId) === employeeId)
      .reduce((total, shift) => total + timeToDecimal(shift.end) - timeToDecimal(shift.start), 0)
  );
  const weeklyPatterns = (plan.weeks || []).map((week) => (week.shifts || [])
    .filter((shift) => resolveMadridPlanEmployeeId(shift.employeeId) === employeeId)
    .sort((a, b) => a.day - b.day || a.start.localeCompare(b.start))
    .map((shift) => `${DAY_NAMES[shift.day].slice(0, 3)} ${shift.start}-${shift.end}`));
  const totalHours = weeklyHours.reduce((total, hours) => total + hours, 0);
  return {
    plan,
    weeklyHours,
    weeklyPatterns,
    totalHours,
    averageHours: weeklyHours.length ? totalHours / weeklyHours.length : 0,
  };
}

function layoutShifts(shifts) {
  const lanes = [];
  shifts.forEach((shift) => {
    const copy = { ...shift };
    let placed = false;
    for (let laneIndex = 0; laneIndex < lanes.length; laneIndex += 1) {
      const lane = lanes[laneIndex];
      const overlaps = lane.some((item) => item.start < copy.end && item.end > copy.start);
      if (!overlaps) {
        lane.push(copy);
        copy.lane = laneIndex;
        placed = true;
        break;
      }
    }
    if (!placed) {
      copy.lane = lanes.length;
      lanes.push([copy]);
    }
  });

  return lanes.flatMap((lane) => lane);
}

function getEmployees(includeInactive = false) {
  const employees = Array.isArray(state?.employees) && state.employees.length
    ? state.employees
    : DEFAULT_EMPLOYEES;
  const filtered = employees.filter((employee) => normalizeLocationId(employee.locationId) === activeLocationId);
  return includeInactive ? filtered : filtered.filter((employee) => isEmployeeActiveOnDate(employee));
}

function getAllEmployees(includeInactive = false) {
  const employees = Array.isArray(state?.employees) && state.employees.length
    ? state.employees
    : DEFAULT_EMPLOYEES;
  return includeInactive ? employees : employees.filter((employee) => isEmployeeActiveOnDate(employee));
}

function isEmployeeActiveDuringMonth(employee, monthDate) {
  if (!employee) return false;
  const monthKey = monthInputValue(monthDate);
  const monthStart = `${monthKey}-01`;
  const monthEnd = toDateInput(new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0));
  if (employee.activeFrom && employee.activeFrom > monthEnd) return false;
  if (employee.active === false) {
    return Boolean(employee.inactiveFrom && employee.inactiveFrom > monthStart);
  }
  return !employee.inactiveFrom || employee.inactiveFrom > monthStart;
}

function getEmployeesForMonth(monthDate = activeMonth) {
  return getEmployees(true).filter((employee) => isEmployeeActiveDuringMonth(employee, monthDate));
}

function isEmployeeActiveOnDate(employee, dateKey = toDateInput(new Date())) {
  if (!employee) return false;
  if (employee.activeFrom && dateKey < employee.activeFrom) return false;
  if (employee.active === false && employee.inactiveFrom) return dateKey < employee.inactiveFrom;
  return employee.active !== false;
}

function getEmployee(id, dateKey = toDateInput(new Date())) {
  const employee = (state?.employees || DEFAULT_EMPLOYEES).find((item) => item.id === id) || {
    id,
    label: "Empleado",
    role: "Team",
    color: "#667481",
    active: false,
  };
  return employee;
}

function getPunchStatus(employeeId, dateKey, timestamp, geoResult) {
  if (geoResult.status === "outside") return "outside";
  const shift = getShiftsForDate(dateKey)
    .filter((item) => item.employeeId === employeeId)
    .sort((a, b) => a.start - b.start)[0];

  if (!shift) return geoResult.status;
  const scheduledStart = dateWithTime(dateKey, shift.start);
  const tolerance = Number(getLocationSettings().lateTolerance || 5) * 60 * 1000;
  return timestamp.getTime() > scheduledStart.getTime() + tolerance ? "late" : geoResult.status;
}

function getRealHoursForMonth(monthDate, locationId = activeLocationId) {
  const monthKey = monthInputValue(monthDate);
  const punches = getLocationPunches(locationId)
    .filter((punch) => punch.date.startsWith(monthKey))
    .slice()
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  let total = 0;
  const openPunches = new Map();

  punches.forEach((punch) => {
    const key = `${punch.employeeId}-${punch.date}`;
    if (punch.type === "in") {
      openPunches.set(key, punch);
    }
    if (punch.type === "out" && openPunches.has(key)) {
      const start = new Date(openPunches.get(key).timestamp);
      const end = new Date(punch.timestamp);
      if (end > start) {
        total += (end - start) / 36e5;
      }
      openPunches.delete(key);
    }
  });

  return total;
}

function parseSaleHour(sale) {
  return OssSaleClock.saleClock(sale)?.hour ?? null;
}

function getHourlySalesAnalysis(monthDate = trafficActiveMonth) {
  const threshold = Math.max(1, Number(els.visitorThreshold?.value || 18));
  const minimumTickets = Math.max(1, Number(els.minimumVisitors?.value || 10));
  const monthKey = monthInputValue(monthDate);
  const groups = new Map();
  let unassignedTickets = 0;
  let unassignedSales = 0;

  getLocationSales()
    .filter((sale) => sale.date.startsWith(monthKey) && sale._source !== 'course')
    .forEach((sale) => {
      const tickets = saleTicketCount(sale);
      const total = Number(sale.total || 0);
      const hour = parseSaleHour(sale);
      if (hour === null) {
        unassignedTickets += tickets;
        unassignedSales += total;
        return;
      }
      const key = `${sale.date}-${String(hour).padStart(2, '0')}`;
      const current = groups.get(key) || { date: sale.date, hour, tickets: 0, sales: 0 };
      current.tickets += tickets;
      current.sales += total;
      groups.set(key, current);
    });

  const hourlyRows = [...groups.values()].map((item) => {
    const staffCount = getShiftsForDate(item.date)
      .filter((shift) => shift.start < item.hour + 1 && shift.end > item.hour)
      .length;
    const effectiveStaff = Math.max(1, staffCount);
    const recommendedStaff = Math.max(1, Math.ceil(item.tickets / threshold));
    const loadPct = staffCount > 0 ? (item.tickets / (staffCount * threshold)) * 100 : 150;
    return {
      ...item,
      avgTicket: item.tickets > 0 ? item.sales / item.tickets : 0,
      staffCount,
      recommendedStaff,
      missing: Math.max(0, recommendedStaff - staffCount),
      ticketsPerStaff: item.tickets / effectiveStaff,
      salesPerStaff: item.sales / effectiveStaff,
      loadPct,
    };
  }).sort((a, b) => b.tickets - a.tickets || b.sales - a.sales || a.date.localeCompare(b.date) || a.hour - b.hour);

  const criticalRows = hourlyRows
    .filter((item) => item.tickets >= minimumTickets && item.missing > 0)
    .sort((a, b) => b.missing - a.missing || b.loadPct - a.loadPct || b.tickets - a.tickets);

  const activeHours = hourlyRows.length;
  const totalTickets = hourlyRows.reduce((sum, item) => sum + item.tickets, 0);
  const totalSales = hourlyRows.reduce((sum, item) => sum + item.sales, 0);
  const coveredStaffHours = hourlyRows.reduce((sum, item) => sum + Math.max(0, item.staffCount), 0);
  const dayMap = new Map();
  const hourMap = new Map();
  hourlyRows.forEach((item) => {
    const day = dayMap.get(item.date) || { date: item.date, tickets: 0, sales: 0 };
    day.tickets += item.tickets;
    day.sales += item.sales;
    dayMap.set(item.date, day);

    const hour = hourMap.get(item.hour) || { hour: item.hour, tickets: 0, sales: 0, count: 0 };
    hour.tickets += item.tickets;
    hour.sales += item.sales;
    hour.count += 1;
    hourMap.set(item.hour, hour);
  });
  const busiestDay = [...dayMap.values()].sort((a, b) => b.tickets - a.tickets || b.sales - a.sales)[0] || null;
  const bestHour = [...hourMap.values()]
    .map((item) => ({
      ...item,
      avgTickets: item.count ? item.tickets / item.count : 0,
      avgSales: item.count ? item.sales / item.count : 0,
    }))
    .sort((a, b) => b.avgTickets - a.avgTickets || b.avgSales - a.avgSales)[0] || null;

  return {
    hourlyRows,
    criticalRows,
    totalTickets,
    totalSales,
    avgTicketsPerActiveHour: activeHours ? totalTickets / activeHours : 0,
    avgSalesPerActiveHour: activeHours ? totalSales / activeHours : 0,
    avgTicketsPerStaffHour: coveredStaffHours ? totalTickets / coveredStaffHours : 0,
    avgSalesPerStaffHour: coveredStaffHours ? totalSales / coveredStaffHours : 0,
    busiestDay,
    bestHour,
    unassignedTickets,
    unassignedSales,
  };
}

function getSuggestions() {
  return getHourlySalesAnalysis(activeMonth).criticalRows.slice(0, 20);
}

function renderHourlyHeatmap(analysis) {
  if (!analysis.hourlyRows.length) return '';
  const hours = [...new Set(analysis.hourlyRows.map((item) => item.hour))]
    .sort((a, b) => a - b);
  const byDayHour = new Map();
  analysis.hourlyRows.forEach((item) => {
    const day = new Date(`${item.date}T00:00:00`).getDay();
    const key = `${day}-${item.hour}`;
    const current = byDayHour.get(key) || { tickets: 0, sales: 0 };
    current.tickets += item.tickets;
    current.sales += item.sales;
    byDayHour.set(key, current);
  });
  const maxTickets = Math.max(1, ...[...byDayHour.values()].map((item) => item.tickets));
  const dayOrder = [1, 2, 3, 4, 5, 6, 0];
  const averageTicket = analysis.totalTickets > 0 ? analysis.totalSales / analysis.totalTickets : 0;
  const hourlyTotals = hours.map((hour) => dayOrder.reduce((total, day) => {
    return total + Number(byDayHour.get(`${day}-${hour}`)?.tickets || 0);
  }, 0));
  const totalTicketsWithHour = hourlyTotals.reduce((total, tickets) => total + tickets, 0);
  const rows = dayOrder.map((day) => {
    const dayTickets = hours.reduce((total, hour) => {
      return total + Number(byDayHour.get(`${day}-${hour}`)?.tickets || 0);
    }, 0);
    const cells = hours.map((hour) => {
      const item = byDayHour.get(`${day}-${hour}`);
      const pct = item ? item.tickets / maxTickets : 0;
      const alpha = item ? Math.max(0.12, pct).toFixed(2) : 0;
      const title = item ? `${item.tickets} tickets · ${formatEur(item.sales)}` : 'Sin ventas';
      return `<td class="heatmap-cell" title="${escapeHtml(title)}" style="background:rgba(196,109,71,${alpha})">
        ${item ? `<strong>${item.tickets}</strong>` : ''}
      </td>`;
    }).join('');
    const dayEstimatedSales = dayTickets * averageTicket;
    return `<tr><th>${DAY_NAMES[day]}</th>${cells}
      <td class="heatmap-day-total-cell" title="${dayTickets.toLocaleString('es-ES')} pedidos · ${escapeHtml(formatEur(dayEstimatedSales))} estimados">
        <strong>${dayTickets.toLocaleString('es-ES')}</strong>
        <small>${formatEur(dayEstimatedSales)}</small>
      </td>
    </tr>`;
  }).join('');
  const ticketTotalsRow = hourlyTotals.map((tickets) => `
    <td class="heatmap-summary-cell"><strong>${tickets.toLocaleString('es-ES')}</strong></td>`).join('');
  const estimatedSalesRow = hourlyTotals.map((tickets) => `
    <td class="heatmap-summary-cell heatmap-summary-money"><strong>${formatEur(tickets * averageTicket)}</strong></td>`).join('');
  const dailyGrandTicketTotal = `
    <td class="heatmap-summary-cell heatmap-day-total-cell"><strong>${totalTicketsWithHour.toLocaleString('es-ES')}</strong></td>`;
  const dailyGrandEstimatedTotal = `
    <td class="heatmap-summary-cell heatmap-summary-money heatmap-day-total-cell"><strong>${formatEur(totalTicketsWithHour * averageTicket)}</strong></td>`;
  return `
    <section class="traffic-heatmap-panel">
      <h3>Mapa de calor <small>tickets por día y hora · valor estimado con ticket promedio ${formatEur(averageTicket)}</small></h3>
      <div class="traffic-heatmap-scroll">
      <table class="fin-table heatmap-table${hours.length > 14 ? ' is-dense' : ''}">
        <colgroup><col class="heatmap-day-column">${hours.map(() => '<col class="heatmap-hour-column">').join('')}<col class="heatmap-total-column"></colgroup>
        <thead><tr><th>Día</th>${hours.map((hour) => `<th>${String(hour).padStart(2, '0')}h</th>`).join('')}<th class="heatmap-day-total-header">Total día<small>pedidos · €</small></th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot>
          <tr class="heatmap-summary-row"><th>Total pedidos</th>${ticketTotalsRow}${dailyGrandTicketTotal}</tr>
          <tr class="heatmap-summary-row heatmap-summary-value-row"><th>Valor estimado</th>${estimatedSalesRow}${dailyGrandEstimatedTotal}</tr>
        </tfoot>
      </table>
      </div>
    </section>`;
}

function itemName(item) {
  return String(item?.name || item?.product || item?.description || item?.label || '').trim();
}

function itemQuantity(item) {
  const qty = Number(item?.qty ?? item?.quantity ?? item?.units ?? item?.count ?? 1);
  return Number.isFinite(qty) && qty > 0 ? qty : 1;
}

function itemAmount(item) {
  const total = Number(item?.total ?? item?.amount ?? item?.lineTotal ?? 0);
  if (Number.isFinite(total) && total > 0) return total;
  const price = Number(item?.price ?? item?.unitPrice ?? item?.pvp ?? 0);
  return Number.isFinite(price) && price > 0 ? price * itemQuantity(item) : 0;
}

function aggregateArticleSales(sales) {
  const map = new Map();
  sales.forEach((sale) => {
    (sale.items || []).forEach((item) => {
      const name = itemName(item);
      if (!name) return;
      const current = map.get(name) || { name, qty: 0, amount: 0 };
      current.qty += itemQuantity(item);
      current.amount += itemAmount(item);
      map.set(name, current);
    });
  });
  return [...map.values()].sort((a, b) => b.qty - a.qty || b.amount - a.amount);
}

function renderArticleRows(rows, limit = 10) {
  if (!rows.length) {
    return '<div class="empty-state">Sin detalle de artículos. Si Bistrosoft no entrega artículos en la sincronización directa, importá el reporte de Artículos para completar este análisis.</div>';
  }
  const maxQty = Math.max(1, rows[0].qty);
  return rows.slice(0, limit).map((item, index) => `
    <div class="fin-bar-item">
      <div class="fin-bar-label">${index + 1}. ${escapeHtml(item.name)}</div>
      <div class="fin-bar-track"><div class="fin-bar-fill" style="width:${Math.max(4, Math.round(item.qty / maxQty * 100))}%"></div></div>
      <div class="fin-bar-value">${item.qty.toLocaleString('es-ES')} · ${item.amount > 0 ? formatEur(item.amount) : 's/importe'}</div>
    </div>`).join('');
}

function renderPeakProductInsights(analysis) {
  const peakSource = analysis.criticalRows.length ? analysis.criticalRows : analysis.hourlyRows.slice(0, 10);
  const peakKeys = new Set(peakSource.slice(0, 10).map((item) => `${item.date}-${item.hour}`));
  const peakSales = getLocationSales().filter((sale) => {
    const hour = parseSaleHour(sale);
    return hour !== null
      && sale.date.startsWith(monthInputValue(trafficActiveMonth))
      && peakKeys.has(`${sale.date}-${hour}`);
  });
  const rows = aggregateArticleSales(peakSales);
  return `
    <h3 style="margin:18px 0 10px">Productos más vendidos en horas pico</h3>
    <div class="list-surface" style="margin-bottom:14px">
      ${renderArticleRows(rows, 8)}
    </div>`;
}

function renderArticleSalesInsights() {
  const monthKey = monthInputValue(trafficActiveMonth);
  const yearKey = String(trafficActiveMonth.getFullYear());
  const monthRows = aggregateArticleSales(getLocationSales().filter((sale) => sale.date.startsWith(monthKey)));
  const annualRows = aggregateArticleSales(getLocationSales().filter((sale) => sale.date.startsWith(yearKey)));
  return `
    <h3 style="margin:18px 0 10px">Venta por artículos</h3>
    <div class="two-column" style="gap:14px">
      <div class="list-surface">
        <div class="list-heading"><h3>Mensual por cantidad</h3><span>${MONTH_NAMES[trafficActiveMonth.getMonth()]} ${trafficActiveMonth.getFullYear()}</span></div>
        ${renderArticleRows(monthRows, 15)}
      </div>
      <div class="list-surface">
        <div class="list-heading"><h3>Top 5 anualizado</h3><span>${trafficActiveMonth.getFullYear()}</span></div>
        ${renderArticleRows(annualRows, 5)}
      </div>
    </div>`;
}

function parseTrafficCsv(csv) {
  return csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !line.toLowerCase().startsWith("date,"))
    .map((line) => {
      const [date, hour, visitors] = line.split(",").map((value) => value.trim());
      return { date, hour: Number(hour), visitors: Number(visitors) };
    })
    .filter((row) => row.date && Number.isFinite(row.hour) && Number.isFinite(row.visitors));
}

function stringifyTraffic(rows) {
  return ["date,hour,visitors", ...rows.map((row) => `${row.date},${row.hour},${row.visitors}`)].join("\n");
}

function evaluateGeo(geo) {
  if (!geo) {
    return {
      status: "ok",
      label: "Ubicacion no disponible",
      message: "No se pudo validar ubicacion en este dispositivo.",
    };
  }

  const settings = getLocationSettings();
  const lat = Number(settings.storeLat);
  const lng = Number(settings.storeLng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return {
      status: "ok",
      label: `${geo.latitude.toFixed(5)}, ${geo.longitude.toFixed(5)}`,
      message: "Ubicacion tomada. Configura coordenadas del local para validar radio.",
    };
  }

  const distance = distanceInMeters(lat, lng, geo.latitude, geo.longitude);
  const radius = Number(settings.geoRadius || 120);
  return {
    status: distance <= radius ? "ok" : "outside",
    label: `${Math.round(distance)} m del local`,
    message: distance <= radius ? `Dentro del radio (${Math.round(distance)} m).` : `Fuera del radio (${Math.round(distance)} m).`,
  };
}

function getCurrentLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 9000, maximumAge: 30000 },
    );
  });
}

function distanceInMeters(lat1, lng1, lat2, lng2) {
  const earthRadius = 6371000;
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLng = (lng2 - lng1) * rad;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return seedDefaultHolidays(mergeState(DEFAULT_STATE, saved || {}));
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveLocalStateSnapshot() {
  if (appRole === 'visitor') return;
  const localState = sharedStateEnabled
    ? {
        ...state,
        sales: state.sales.filter((sale) => sale._source !== 'bistrosoft'),
        expenses: state.expenses.filter((expense) => expense._source !== 'bistrosoft'),
      }
    : state;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(localState));
  } catch (error) {
    console.warn('No se pudo guardar la copia local:', error.message);
  }
}

function saveState(options = {}) {
  if (options.invalidate !== false) invalidateDerivedData();
  saveLocalStateSnapshot();
  if (options.shared !== false) scheduleSharedStateSave();
}

function scheduleSharedStateSave(delay = 250, options = {}) {
  if (!sharedStateEnabled || suppressSharedStateSave || appRole === 'visitor') return;
  if (options.retry !== true) sharedStateMutationId = createId();
  else if (!sharedStateMutationId) sharedStateMutationId = createId();
  sharedStatePending = true;
  clearTimeout(sharedStateSaveTimer);
  setSharedSaveStatus("Guardando en Netlify...", "saving");
  sharedStateSaveTimer = setTimeout(flushSharedState, delay);
}

async function flushSharedState() {
  if (!sharedStateEnabled || sharedStateSaving || !sharedStatePending) return;
  clearTimeout(sharedStateSaveTimer);
  sharedStateSaveTimer = null;
  sharedStatePending = false;
  sharedStateSaving = true;
  const mutationId = sharedStateMutationId || createId();
  try {
    const response = await enqueueSharedMutation(() => fetch('/api/state', {
      method: 'PUT',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: unconfirmedExpenseIds.size ? { ...state, expenses: state.expenses.filter((expense) => !unconfirmedExpenseIds.has(expense.id)) } : state, baseRevision: sharedStateRevision, mutationId }),
    }));
    if (response.status === 403 && appRole === 'employee') {
      sharedStatePending = false;
      alert('Tu acceso fue dado de baja por el administrador.');
      exitToRoleScreen({ savePending: false });
      return;
    }
    if (!response.ok) {
      const detail = await parseApiError(response, 'No se pudo guardar el estado compartido.');
      throw new Error(`${detail} (HTTP ${response.status})`);
    }
    const payload = await response.json().catch(() => ({}));
    sharedStateRevision = Math.max(sharedStateRevision, Number(payload.revision || 0));
    sharedStateEtag = null;
    if (sharedStateMutationId === mutationId) sharedStateMutationId = null;
    sharedStateRetryCount = 0;
    setSharedSaveStatus("Datos guardados", "saved");
  } catch (error) {
    console.warn(error.message);
    sharedStatePending = true;
    sharedStateRetryCount += 1;
    setSharedSaveStatus("Guardado pendiente · reintentando", "pending");
  } finally {
    sharedStateSaving = false;
    if (sharedStatePending) {
      const retryDelay = Math.min(30000, 750 * (2 ** Math.min(sharedStateRetryCount - 1, 5)));
      scheduleSharedStateSave(retryDelay, { retry: true });
      setSharedSaveStatus("Guardado pendiente · reintentando", "pending");
    } else {
      markSharedSaveComplete();
    }
  }
}

function waitForStateSave(delay = 120) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

async function persistSharedStateNow() {
  if (!sharedStateEnabled) return false;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    while (sharedStateSaving) await waitForStateSave();
    if (!sharedStatePending) return true;
    await flushSharedState();
    if (!sharedStatePending && !sharedStateSaving) return true;
    await waitForStateSave(250);
  }
  return false;
}

async function connectSharedState(role, employeeId = null, authData = {}) {
  try {
    const loginResponse = await fetch(`/api/auth/${role}`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(role === 'admin'
        ? { pin: document.querySelector('#adminPinInput').value }
        : role === 'employee'
          ? { employeeId, ...authData }
          : authData),
    });

    if (loginResponse.status === 404) {
      return { available: false, authenticated: role === 'admin', error: role === 'admin' ? null : 'El servidor de acceso no esta disponible.' };
    }
    if (!loginResponse.ok) {
      let error = 'No se pudo iniciar sesion.';
      try {
        const payload = await loginResponse.json();
        error = payload.error || error;
      } catch (_) {}
      return { available: true, authenticated: false, error, status: loginResponse.status };
    }

    sharedStateEnabled = true;
    if (role === 'admin') {
      const cleanup = await sendSharedMutation(
        '/api/team', { action: 'remove-retired-barcelona-encargado' },
        'No se pudo comprobar la eliminación de la ficha ENCARGADO en Netlify.', 'DELETE',
      );
      if (!cleanup.ok) console.warn(cleanup.error);
    }
    const stateResponse = await fetch('/api/state', { credentials: 'same-origin', cache: 'no-store' });
    if (!stateResponse.ok) throw new Error('No se pudo cargar el estado compartido.');
    const payload = await stateResponse.json();
    sharedStateRevision = Math.max(0, Number(payload.revision || payload.state?._meta?.revision || 0));
    sharedStateEtag = stateResponse.headers.get('etag') || null;

    if (role === "visit" && payload.state?.visitorDaily) {
      loadVisitorView(payload.state);
      return { available: true, authenticated: true };
    }
    if (role === "visit") throw new Error("No se pudo abrir la facturación diaria.");
    if (payload.state) {
      const localSnapshot = state;
      const serverState = seedDefaultHolidays(mergeState(DEFAULT_STATE, payload.state));
      const serverIds = new Set((serverState.employees || []).map((employee) => employee.id));
      const recoveryById = new Map();
      (pendingTeamRecoverySnapshot.employees || []).forEach((employee) => recoveryById.set(employee.id, employee));
      (localSnapshot.employees || []).forEach((employee) => recoveryById.set(employee.id, employee));
      const recoverableEmployees = role === "admin"
        ? [...recoveryById.values()].filter((employee) =>
            employee.id !== "pablo"
            && employee.testEmployee !== true
            && !(serverState.deletedTeamIds || []).includes(employee.id)
            && !serverIds.has(employee.id)
            && !DEFAULT_EMPLOYEES.some((defaultEmployee) => defaultEmployee.id === employee.id)
          )
        : [];
      recoverableEmployees.forEach((employee) => {
        serverState.employees.push(employee);
        if (localSnapshot.profiles?.[employee.id] || pendingTeamRecoverySnapshot.profiles?.[employee.id]) {
          serverState.profiles[employee.id] = structuredClone(
            localSnapshot.profiles?.[employee.id] || pendingTeamRecoverySnapshot.profiles[employee.id]
          );
        }
        if (localSnapshot.baseSchedules?.[employee.id] || pendingTeamRecoverySnapshot.baseSchedules?.[employee.id]) {
          serverState.baseSchedules[employee.id] = structuredClone(
            localSnapshot.baseSchedules?.[employee.id] || pendingTeamRecoverySnapshot.baseSchedules[employee.id]
          );
        }
        if (localSnapshot.contracts?.[employee.id] || pendingTeamRecoverySnapshot.contracts?.[employee.id]) {
          serverState.contracts[employee.id] = structuredClone(
            localSnapshot.contracts?.[employee.id] || pendingTeamRecoverySnapshot.contracts[employee.id]
          );
        }
      });
      if (role === "admin") protectConfirmedExpenses(serverState);
      state = serverState;
      invalidateDerivedData();
      let recoveredTeamMembers = 0;
      const failedRecoveryIds = new Set();
      for (const employee of recoverableEmployees) {
        const recovered = await persistTeamMemberPayload(
          structuredClone(employee),
          structuredClone(state.profiles?.[employee.id] || {}),
          structuredClone(state.baseSchedules?.[employee.id] || createBlankBaseSchedule()),
          structuredClone(state.contracts?.[employee.id] || {}),
        );
        if (recovered) recoveredTeamMembers += 1;
        else failedRecoveryIds.add(employee.id);
      }
      pendingTeamRecoverySnapshot.employees = recoverableEmployees
        .filter((employee) => failedRecoveryIds.has(employee.id))
        .map((employee) => structuredClone(employee));
      ['profiles', 'baseSchedules', 'contracts'].forEach((key) => {
        pendingTeamRecoverySnapshot[key] = Object.fromEntries(
          pendingTeamRecoverySnapshot.employees
            .filter((employee) => state[key]?.[employee.id])
            .map((employee) => [employee.id, structuredClone(state[key][employee.id])])
        );
      });
      const madridScheduleSeed = role === "admin"
        ? await persistMadridScheduleSeedToServer(payload.state || {})
        : { updated: 0, failed: 0, stateSaved: false };
      if (role === "admin") await initializeContractHistoryOnServer();
      if (role === "admin" && (madridScheduleSeed.stateSaved === false || madridScheduleSeed.failed > 0)) {
        scheduleMadridScheduleSeedRetry();
      } else if (role === "admin") {
        madridScheduleRetryCount = 0;
        markSharedSaveComplete();
      }
      if (role !== 'visitor') saveLocalStateSnapshot();
      backgroundCoordinator.start("shared-state", refreshSharedState, role === "admin" ? 4000 : 15000);
      return {
        available: true,
        authenticated: true,
        error: null,
        recoveredTeamMembers,
        failedTeamRecoveries: failedRecoveryIds.size,
        madridScheduleSeed,
      };
    } else {
      scheduleSharedStateSave();
    }

    backgroundCoordinator.start("shared-state", refreshSharedState, 15000);
    return { available: true, authenticated: true, error: null };
  } catch (error) {
    sharedStateEnabled = false;
    if (role === "admin" && !isLocalAppRuntime()) {
      setSharedSaveStatus("Sin conexión con Netlify", "error");
    }
    return {
      available: false,
      authenticated: role === 'admin',
      error: error.message || 'No se pudo conectar con el servidor.',
    };
  }
}

async function refreshSharedState() {
  if (!sharedStateEnabled || sharedStateSaving || sharedStatePending || sharedMutationsInFlight) return;
  const requestEpoch = sharedMutationEpoch;
  try {
    const response = await fetch('/api/state', {
      credentials: 'same-origin',
      cache: 'no-store',
      headers: sharedStateEtag && !expenseVerificationPending ? { 'If-None-Match': sharedStateEtag } : {},
    });
    if (response.status === 304) return;
    if (response.status === 403 && appRole === 'employee') {
      alert('Tu acceso fue dado de baja por el administrador.');
      exitToRoleScreen({ savePending: false });
      return;
    }
    if (!response.ok) return;
    const payload = await response.json();
    if (!payload.state) return;
    if (requestEpoch !== sharedMutationEpoch || sharedMutationsInFlight || sharedStatePending || sharedStateSaving) return;
    const incomingRevision = Math.max(0, Number(payload.revision || payload.state?._meta?.revision || 0));
    // Una consulta iniciada antes de guardar no puede reemplazar en pantalla
    // una venta ya confirmada con una versión anterior del estado.
    if (incomingRevision < sharedStateRevision) return;

    suppressSharedStateSave = true;
    if (appRole === "visitor") {
      loadVisitorView(payload.state);
      render();
      return;
    }
    state = seedDefaultHolidays(mergeState(DEFAULT_STATE, payload.state));
    if (appRole === "admin") {
      protectConfirmedExpenses(state);
      if (activeShiftEdit) populateShiftEditorEmployees(els.shiftEditorDate.value, els.shiftEditorEmployee.value);
    }
    sharedStateRevision = incomingRevision;
    sharedStateEtag = response.headers.get('etag') || sharedStateEtag;
    invalidateDerivedData();
    saveLocalStateSnapshot();
    if ((appRole === 'admin' || appRole === 'visitor') && adminInited) render();
    else if (appRole === 'employee') renderEmployeeView();
  } catch (_) {
    // Mantener la copia local y reintentar en el proximo intervalo.
  } finally {
    suppressSharedStateSave = false;
  }
}

async function disconnectSharedState(options = {}) {
  monthlyHoursSession.reset();
  document.querySelector("#monthlyHoursWarning").close();
  document.querySelector("#monthlyHoursEditor").close();
  backgroundCoordinator.stop("shared-state");
  backgroundCoordinator.stop("bistro-sync");
  backgroundCoordinator.stop("bistro-status-overview");
  clearTimeout(madridScheduleRetryTimer);
  madridScheduleRetryTimer = null;
  madridScheduleRetryCount = 0;
  if (sharedStateEnabled) {
    if (options.savePending !== false) {
      await persistSharedStateNow();
      await sharedMutationQueue.catch(() => {});
    }
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).catch(() => {});
  }
  sharedStateEnabled = false;
  sharedStateRevision = 0;
  sharedStateEtag = null;
  sharedStateMutationId = null;
}

function mergeState(base, saved) {
  let expenseCategoryOverrides = {
    ...(base.expenseCategoryOverrides || {}),
    ...(saved.expenseCategoryOverrides || {}),
  };
  const migratedEmployees = Array.isArray(saved.employees) && saved.employees.length
    ? mergeDefaultEmployees(saved.employees)
    : structuredClone(base.employees);
  const legacySettings = {
    ...base.settings,
    ...(saved.settings || {}),
    holidays: saved.settings?.holidays || base.settings.holidays,
  };
  const locationSettings = {
    ...structuredClone(base.locationSettings || {}),
    ...(saved.locationSettings || {}),
    barcelona: {
      ...(base.locationSettings?.barcelona || {}),
      ...legacySettings,
      ...(saved.locationSettings?.barcelona || {}),
      holidays: saved.locationSettings?.barcelona?.holidays || legacySettings.holidays,
    },
    madrid: {
      ...(base.locationSettings?.madrid || {}),
      ...(saved.locationSettings?.madrid || {}),
      holidays: saved.locationSettings?.madrid?.holidays || base.locationSettings?.madrid?.holidays || MADRID_HOLIDAYS_2026,
    },
  };
  const merged = {
    ...structuredClone(base),
    ...saved,
    locations: { ...LOCATIONS, ...(saved.locations || {}) },
    employees: migratedEmployees,
    expenseCategoryOverrides,
    wasteRecords: saved.wasteRecords || base.wasteRecords,
    baseSchedules: mergeBaseSchedules(base.baseSchedules || DEFAULT_BASE_SCHEDULES, saved.baseSchedules, migratedEmployees),
    schedulePlans: mergeSchedulePlans(base.schedulePlans || DEFAULT_SCHEDULE_PLANS, saved.schedulePlans),
    profiles: { ...base.profiles, ...(saved.profiles || {}) },
    locationSettings,
    settings: legacySettings,
  };
  addDefaultProfilesForNewEmployees(merged);
  tagLegacyRecordsWithLocation(merged);
  expenseCategoryOverrides = collectExpenseCategoryOverrides(merged.expenses, expenseCategoryOverrides);
  merged.expenseCategoryOverrides = expenseCategoryOverrides;
  merged.expenses = (merged.expenses || []).map((expense) =>
    applyExpenseCategoryOverride(expense, expenseCategoryOverrides)
  );
  applyMadridScheduleSeed(merged);
  removePabloFromState(merged);
  return merged;
}

function normalizeSchedulePlan(plan = {}) {
  const cycleLength = Math.max(1, Math.floor(Number(plan.cycleLength || plan.weeks?.length || 1)));
  const weeks = Array.from({ length: cycleLength }, (_, index) => ({
    shifts: (Array.isArray(plan.weeks?.[index]?.shifts) ? plan.weeks[index].shifts : [])
      .map((shift) => ({
        day: Number(shift?.day),
        employeeId: String(shift?.employeeId || "").trim(),
        start: normalizeTimeValue(shift?.start),
        end: normalizeTimeValue(shift?.end),
      }))
      .filter((shift) =>
        Number.isInteger(shift.day)
        && shift.day >= 0
        && shift.day <= 6
        && shift.employeeId
        && shift.start
        && shift.end
        && timeToDecimal(shift.end) > timeToDecimal(shift.start)
      ),
  }));
  return {
    id: String(plan.id || "").trim(),
    locationId: normalizeLocationId(plan.locationId),
    effectiveFrom: isDateKey(plan.effectiveFrom) ? plan.effectiveFrom : "9999-12-31",
    cycleLength,
    weekOffset: ((Math.floor(Number(plan.weekOffset || 0)) % cycleLength) + cycleLength) % cycleLength,
    managedEmployeeIds: [...new Set((Array.isArray(plan.managedEmployeeIds) ? plan.managedEmployeeIds : [])
      .map((id) => String(id || "").trim()).filter(Boolean))],
    sourceLabel: String(plan.sourceLabel || "Grilla programada").trim(),
    weeks,
  };
}

function mergeSchedulePlans(defaultPlans = {}, savedPlans = {}) {
  const locationIds = new Set([
    ...Object.keys(defaultPlans || {}),
    ...Object.keys(savedPlans || {}),
  ]);
  return Object.fromEntries([...locationIds].map((locationId) => {
    const byId = new Map();
    (defaultPlans?.[locationId] || []).forEach((plan) => {
      const normalized = normalizeSchedulePlan(plan);
      if (normalized.id) byId.set(normalized.id, normalized);
    });
    (savedPlans?.[locationId] || []).forEach((plan) => {
      const normalized = normalizeSchedulePlan(plan);
      if (normalized.id) byId.set(normalized.id, normalized);
    });
    return [normalizeLocationId(locationId), [...byId.values()].sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom))];
  }));
}

function applyMadridScheduleSeed(nextState) {
  if (!nextState || Number(nextState.madridScheduleSeedVersion || 0) >= MADRID_SCHEDULE_SEED_VERSION) return nextState;
  if (!Array.isArray(nextState.employees)) nextState.employees = [];
  if (!nextState.profiles) nextState.profiles = {};
  if (!nextState.baseSchedules) nextState.baseSchedules = {};

  const guillermina = nextState.employees.find((employee) => employee.id === "guillermo");
  if (guillermina && !nextState.profiles.guillermo?.adminFichaSaved) {
    guillermina.label = "Guillermina";
    guillermina.preferredName = "Guillermina";
  }
  nextState.profiles.guillermo = {
    fullName: "Guillermo",
    ...nextState.profiles.guillermo,
    ...(nextState.profiles.guillermo?.adminFichaSaved ? {} : { preferredName: "Guillermina", locationId: "madrid" }),
  };

  const mechi = nextState.employees.find((employee) => employee.id === "mechi");
  if (mechi && !mechi.label) mechi.label = "Mechi";
  nextState.profiles.mechi = {
    area: "Pastelería",
    ...nextState.profiles.mechi,
    ...(nextState.profiles.mechi?.adminFichaSaved ? {} : {
      preferredName: nextState.profiles.mechi?.preferredName || "Mechi", locationId: "madrid",
    }),
  };

  if (!nextState.employees.some((employee) => employee.id === "barista-tarde")) {
    nextState.employees.push({
      id: "barista-tarde",
      label: "Barista Tarde",
      role: "Barista",
      color: "#111111",
      active: true,
      canLogin: false,
      testEmployee: true,
      activeFrom: "2026-08-31",
      locationId: "madrid",
    });
  }
  nextState.profiles["barista-tarde"] = {
    ...(nextState.profiles["barista-tarde"] || {}),
    ...(nextState.profiles["barista-tarde"]?.adminFichaSaved ? {} : {
      preferredName: "Barista Tarde", area: "Barista", locationId: "madrid",
    }),
  };
  nextState.baseSchedules["barista-tarde"] = normalizeBaseSchedule(
    nextState.baseSchedules["barista-tarde"] || createBlankBaseSchedule()
  );
  const storedSchedulePlans = structuredClone(nextState.schedulePlans || {});
  storedSchedulePlans.madrid = [
    ...(storedSchedulePlans.madrid || []).filter((plan) => plan?.id !== MADRID_SCHEDULE_PLAN_ID),
    structuredClone(MADRID_SCHEDULE_PLAN_2026_08_31),
  ];
  nextState.schedulePlans = mergeSchedulePlans(DEFAULT_SCHEDULE_PLANS, storedSchedulePlans);
  nextState.madridScheduleSeedVersion = MADRID_SCHEDULE_SEED_VERSION;
  return nextState;
}

function mergeDefaultEmployees(savedEmployees) {
  const byId = new Map(savedEmployees.map((employee) => [employee.id, employee]));
  DEFAULT_EMPLOYEES.forEach((employee) => {
    if (!byId.has(employee.id)) byId.set(employee.id, structuredClone(employee));
  });
  return [...byId.values()].map((employee) => ({
    ...employee,
    locationId: normalizeLocationId(employee.locationId || employee.branch || employee.store || DEFAULT_LOCATION_ID),
  }));
}

function removePabloFromState(nextState) {
  if (!nextState) return nextState;
  nextState.employees = (nextState.employees || []).filter((employee) => employee.id !== "pablo");
  ["punches", "wasteRecords"].forEach((key) => {
    nextState[key] = (nextState[key] || []).filter((item) => item.employeeId !== "pablo");
  });
  nextState.changes = (nextState.changes || []).filter((item) =>
    item.employeeId !== "pablo" && item.replacementEmployeeId !== "pablo" && item.action !== "owner"
  );
  ["profiles", "contracts", "baseSchedules"].forEach((key) => {
    if (nextState[key]) delete nextState[key].pablo;
  });
  Object.values(nextState.payrollSettlements || {}).forEach((locationMonths) => {
    Object.values(locationMonths || {}).forEach((month) => {
      if (month) delete month.pablo;
    });
  });
  nextState.pabloRemovalVersion = 1;
  return nextState;
}

function createBlankBaseSchedule() {
  return baseSchedule({});
}

function mergeBaseSchedules(defaultSchedules = {}, savedSchedules = {}, employees = []) {
  const schedules = {
    ...structuredClone(defaultSchedules || {}),
    ...structuredClone(savedSchedules || {}),
  };

  employees.forEach((employee) => {
    schedules[employee.id] = normalizeBaseSchedule(schedules[employee.id] || createBlankBaseSchedule());
  });

  Object.keys(schedules).forEach((employeeId) => {
    schedules[employeeId] = normalizeBaseSchedule(schedules[employeeId]);
  });

  return schedules;
}

function normalizeBaseSchedule(schedule = {}) {
  const normalized = normalizeScheduleDefinition(schedule);
  const versionsByDate = new Map();
  (Array.isArray(schedule.versions) ? schedule.versions : []).forEach((version) => {
    if (!isDateKey(version?.effectiveFrom)) return;
    versionsByDate.set(version.effectiveFrom, {
      effectiveFrom: version.effectiveFrom,
      ...normalizeScheduleDefinition(version),
    });
  });
  return {
    ...normalized,
    versions: [...versionsByDate.values()].sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom)),
  };
}

function normalizeScheduleDefinition(schedule = {}) {
  return {
    mode: schedule.mode === "biweekly" ? "biweekly" : "weekly",
    anchorDate: isDateKey(schedule.anchorDate) ? schedule.anchorDate : DEFAULT_SCHEDULE_ANCHOR,
    weeks: {
      a: normalizeScheduleWeek(schedule.weeks?.a),
      b: normalizeScheduleWeek(schedule.weeks?.b),
    },
  };
}

function normalizeScheduleWeek(week = {}) {
  return SCHEDULE_DAY_ORDER.reduce((normalized, day) => {
    normalized[day] = (Array.isArray(week?.[day]) ? week[day] : [])
      .map((shift) => ({
        start: normalizeTimeValue(shift?.start),
        end: normalizeTimeValue(shift?.end),
      }))
      .filter((shift) => shift.start && shift.end && timeToDecimal(shift.end) > timeToDecimal(shift.start));
    return normalized;
  }, {});
}

function normalizeTimeValue(value) {
  const text = String(value || "").trim();
  if (/^\d{1,2}:\d{2}$/.test(text)) {
    const [hours, minutes] = text.split(":").map(Number);
    if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
      return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
    }
  }
  return "";
}

function isDateKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function addDefaultProfilesForNewEmployees(nextState) {
  if (!nextState.profiles) nextState.profiles = {};
  (nextState.employees || []).forEach((employee) => {
    nextState.profiles[employee.id] = {
      ...(nextState.profiles[employee.id] || {}),
      locationId: normalizeLocationId(nextState.profiles[employee.id]?.locationId || employee.locationId),
    };
  });
}

function tagLegacyRecordsWithLocation(nextState) {
  const employeeLocations = new Map(
    (nextState.employees || []).map((employee) => [employee.id, normalizeLocationId(employee.locationId)])
  );
  ["punches", "changes", "trafficData", "sales", "expenses", "wasteRecords"].forEach((key) => {
    nextState[key] = (nextState[key] || []).map((item) => ({
      ...item,
      locationId: normalizeLocationId(item.locationId || inferRecordLocationId(item, employeeLocations)),
    }));
  });
}

function inferRecordLocationId(item, employeeLocations = new Map()) {
  if (item?.employeeId) return employeeLocations.get(item.employeeId) || DEFAULT_LOCATION_ID;
  return DEFAULT_LOCATION_ID;
}

function seedDefaultHolidays(nextState) {
  Object.keys(DEFAULT_LOCATION_SETTINGS).forEach((locationId) => {
    const current = nextState.locationSettings?.[locationId] || {};
    const defaults = DEFAULT_LOCATION_SETTINGS[locationId];
    if (!nextState.locationSettings) nextState.locationSettings = {};
    if ((current.holidaySeedVersion || 0) < HOLIDAY_SEED_VERSION) {
      const existingByDate = new Map((current.holidays || []).map((holiday) => [holiday.date, holiday]));
      nextState.locationSettings[locationId] = {
        ...defaults,
        ...current,
        holidays: defaults.holidays.map((holiday) => existingByDate.get(holiday.date) || holiday).concat(
          (current.holidays || []).filter((holiday) =>
            !defaults.holidays.some((defaultHoliday) => defaultHoliday.date === holiday.date)
          ),
        ),
        holidaySeedVersion: HOLIDAY_SEED_VERSION,
      };
    }
  });

  if ((nextState.settings.holidaySeedVersion || 0) >= HOLIDAY_SEED_VERSION) {
    return nextState;
  }

  const existingByDate = new Map((nextState.settings.holidays || []).map((holiday) => [holiday.date, holiday]));
  nextState.settings.holidays = DEFAULT_HOLIDAYS_2026.map((holiday) => {
    return existingByDate.get(holiday.date) || holiday;
  }).concat(
    (nextState.settings.holidays || []).filter((holiday) => {
      return !DEFAULT_HOLIDAYS_2026.some((defaultHoliday) => defaultHoliday.date === holiday.date);
    }),
  );
  nextState.settings.holidaySeedVersion = HOLIDAY_SEED_VERSION;
  return nextState;
}

function normalizeLocationId(value) {
  return LOCATION_IDS.includes(value) ? value : DEFAULT_LOCATION_ID;
}

function getLocation(locationId = activeLocationId) {
  return LOCATIONS[normalizeLocationId(locationId)] || LOCATIONS[DEFAULT_LOCATION_ID];
}

function getEmployeeLocationId(employeeId) {
  const employee = (state?.employees || DEFAULT_EMPLOYEES).find((item) => item.id === employeeId);
  return normalizeLocationId(employee?.locationId || state?.profiles?.[employeeId]?.locationId || DEFAULT_LOCATION_ID);
}

function belongsToActiveLocation(item) {
  return normalizeLocationId(item?.locationId || inferRecordLocationId(item)) === activeLocationId;
}

function getLocationSettings(locationId = activeLocationId) {
  const id = normalizeLocationId(locationId);
  return state.locationSettings?.[id]
    || DEFAULT_LOCATION_SETTINGS[id]
    || DEFAULT_LOCATION_SETTINGS[DEFAULT_LOCATION_ID];
}

function updateLocationSettings(values, locationId = activeLocationId) {
  const id = normalizeLocationId(locationId);
  state.locationSettings = {
    ...(state.locationSettings || {}),
    [id]: {
      ...getLocationSettings(id),
      ...values,
    },
  };
  if (id === DEFAULT_LOCATION_ID) {
    state.settings = { ...state.settings, ...state.locationSettings[id] };
  }
}

function invalidateDerivedData() {
  derivedDataCache.invalidate();
}

function getCachedLocationRecords(cacheKey, records, locationId) {
  const id = normalizeLocationId(locationId);
  return derivedDataCache.get(`${cacheKey}:${id}`, () =>
    (records || []).filter((record) => normalizeLocationId(record.locationId) === id)
  );
}

function getLocationSales(locationId = activeLocationId) {
  return getCachedLocationRecords("sales", state.sales, locationId);
}

function getLocationExpenses(locationId = activeLocationId) {
  return getCachedLocationRecords("expenses", state.expenses, locationId);
}

function getLocationWasteRecords(locationId = activeLocationId) {
  return getCachedLocationRecords("waste", state.wasteRecords, locationId);
}

function getLocationPunches(locationId = activeLocationId) {
  const id = normalizeLocationId(locationId);
  return derivedDataCache.get(`punches:${id}`, () =>
    (state.punches || []).filter((punch) => normalizeLocationId(punch.locationId || getEmployeeLocationId(punch.employeeId)) === id)
  );
}

function getLocationChanges(locationId = activeLocationId) {
  const id = normalizeLocationId(locationId);
  return derivedDataCache.get(`changes:${id}`, () =>
    (state.changes || []).filter((change) => normalizeLocationId(change.locationId || getEmployeeLocationId(change.employeeId)) === id)
  );
}

function getLocationTrafficData(locationId = activeLocationId) {
  return getCachedLocationRecords("traffic", state.trafficData, locationId);
}

function getLocationBudgets(locationId = activeLocationId) {
  const id = normalizeLocationId(locationId);
  return state.locationBudgets?.[id]
    || (id === DEFAULT_LOCATION_ID ? state.budgets : null)
    || {};
}

function ensureLocationBudgets(locationId = activeLocationId) {
  const id = normalizeLocationId(locationId);
  if (!state.locationBudgets) {
    state.locationBudgets = {
      [DEFAULT_LOCATION_ID]: state.budgets || {},
    };
  }
  if (!state.locationBudgets[id]) state.locationBudgets[id] = {};
  if (id === DEFAULT_LOCATION_ID) state.budgets = state.locationBudgets[id];
  return state.locationBudgets[id];
}

function tagWithActiveLocation(item) {
  return { ...item, locationId: activeLocationId };
}

function renderEmpty(container) {
  container.innerHTML = document.querySelector("#emptyTemplate").innerHTML;
}

function actionLabel(action) {
  const labels = {
    absence: "Quitar turno",
    replace: "Reemplazo",
    extra: "Extra",
  };
  return labels[action] || action;
}

function statusLabel(status) {
  const labels = {
    pending: "Pendiente",
    approved: "Aprobado",
    rejected: "Rechazado",
    cancelled: "Anulado",
  };
  return labels[status] || status;
}

function range(start, end) {
  const values = [];
  for (let value = start; value <= end; value += 1) values.push(value);
  return values;
}

function getMonthDays(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const lastDay = new Date(year, month + 1, 0).getDate();
  return Array.from({ length: lastDay }, (_, index) => new Date(year, month, index + 1));
}

function firstDayOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date, count) {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

function monthInputValue(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function toDateInput(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function dateWithTime(dateKey, decimalHour) {
  const date = parseDateKey(dateKey);
  const hours = Math.floor(decimalHour);
  const minutes = Math.round((decimalHour - hours) * 60);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

function timeToDecimal(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours + minutes / 60;
}

function formatHour(decimalHour) {
  const hours = Math.floor(decimalHour);
  const minutes = Math.round((decimalHour - hours) * 60);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function formatHours(value) {
  return `${Number(value).toLocaleString("es-ES", {
    maximumFractionDigits: 1,
    minimumFractionDigits: value % 1 ? 1 : 0,
  })} h`;
}

function formatHumanDate(dateKey) {
  const date = parseDateKey(dateKey);
  return `${DAY_NAMES[date.getDay()]} ${date.getDate()}/${date.getMonth() + 1}`;
}

function formatNumericDate(dateKey) {
  const date = parseDateKey(dateKey);
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
}

function formatDateTime(value) {
  const date = new Date(value);
  return `${toDateInput(date)} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function csvEscape(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function uiIcon(name) {
  const paths = {
    home: '<path d="M3 10.8 12 3l9 7.8"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M8 14h2M14 14h2M8 17h2M14 17h2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    changes: '<path d="M7 7h11l-3-3M17 17H6l3 3"/><path d="m18 7 2 2-2 2M6 17l-2-2 2-2"/>',
    more: '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    pastry: '<path d="M5 9h14l-1.3 11H6.3L5 9Z"/><path d="M8 9a4 4 0 0 1 8 0M9 5.5A3 3 0 0 1 12 3a3 3 0 0 1 3 2.5"/>',
    hours: '<path d="M7 3h10M7 21h10M8 3c0 4 1 6 4 8-3 2-4 4-4 10M16 3c0 4-1 6-4 8 3 2 4 4 4 10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
    logout: '<path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"/>',
    "id-card": '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5.5 16c.7-1.8 4.3-1.8 5 0M13 10h5M13 14h5"/>',
    activity: '<path d="M3 12h4l2.2-6 4.1 12 2.2-6H21"/>',
    finance: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5A4.5 4.5 0 1 0 15.5 15.5M7.5 11h6M7.5 14h5"/>',
    reports: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
    ticket: '<path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4V6Z"/><path d="M13 9h4M13 12h4M13 15h3M9 8v8"/>',
    result: '<path d="M4 18V8M4 18h16"/><path d="m7 14 4-4 3 2 5-6"/>',
  };
  const content = paths[name] || paths.more;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
}

function hydrateUiIcons(root = document) {
  root.querySelectorAll("[data-ui-icon]").forEach((element) => {
    element.innerHTML = uiIcon(element.dataset.uiIcon);
  });
}

function initResponsiveNavigation() {
  hydrateUiIcons();

  document.querySelectorAll("[data-admin-mobile-tab]").forEach((button) => {
    button.addEventListener("click", () => setActiveTab(button.dataset.adminMobileTab));
  });
  document.querySelectorAll("[data-employee-mobile-tab]").forEach((button) => {
    button.addEventListener("click", () => setActiveEmpTab(button.dataset.employeeMobileTab));
  });
  document.querySelectorAll("[data-home-tab]").forEach((button) => {
    button.addEventListener("click", () => setActiveTab(button.dataset.homeTab));
  });

  document.querySelector("#adminMobileMoreButton")?.addEventListener("click", () => toggleMobileMore("admin"));
  document.querySelector("#employeeMobileMoreButton")?.addEventListener("click", () => toggleMobileMore("employee"));
  document.querySelector("#adminMobileMoreBackdrop")?.addEventListener("click", () => closeMobileMore("admin"));
  document.querySelector("#employeeMobileMoreBackdrop")?.addEventListener("click", () => closeMobileMore("employee"));
  document.querySelector("#adminMobileMoreClose")?.addEventListener("click", () => closeMobileMore("admin"));
  document.querySelector("#employeeMobileMoreClose")?.addEventListener("click", () => closeMobileMore("employee"));
  document.querySelector("#adminMobileExit")?.addEventListener("click", exitToRoleScreen);
  document.querySelector("#employeeMobileExit")?.addEventListener("click", exitToRoleScreen);
  document.querySelector("#adminMobileStoreSwitch")?.addEventListener("click", () => {
    closeMobileMore("admin");
    switchAdminLocation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeMobileMore("admin");
    closeMobileMore("employee");
  });
  syncAdminMobileNavigation();
  syncEmployeeMobileNavigation();
  updateMobileNavigationContext();
}

function mobileMoreElements(kind) {
  const prefix = kind === "employee" ? "employee" : "admin";
  return {
    sheet: document.querySelector(`#${prefix}MobileMoreSheet`),
    backdrop: document.querySelector(`#${prefix}MobileMoreBackdrop`),
    trigger: document.querySelector(`#${prefix}MobileMoreButton`),
  };
}

function toggleMobileMore(kind) {
  const elements = mobileMoreElements(kind);
  const willOpen = Boolean(elements.sheet?.hidden);
  closeMobileMore(kind === "admin" ? "employee" : "admin");
  if (!elements.sheet || !elements.backdrop || !elements.trigger) return;
  elements.sheet.hidden = !willOpen;
  elements.backdrop.hidden = !willOpen;
  elements.trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
  elements.trigger.classList.toggle("is-active", willOpen);
  document.body.classList.toggle("mobile-menu-open", willOpen);
  if (willOpen) elements.sheet.querySelector(".mobile-sheet-close")?.focus();
}

function closeMobileMore(kind) {
  const elements = mobileMoreElements(kind);
  if (elements.sheet) elements.sheet.hidden = true;
  if (elements.backdrop) elements.backdrop.hidden = true;
  if (elements.trigger) {
    elements.trigger.setAttribute("aria-expanded", "false");
    elements.trigger.classList.remove("is-active");
  }
  const adminOpen = !mobileMoreElements("admin").sheet?.hidden;
  const employeeOpen = !mobileMoreElements("employee").sheet?.hidden;
  document.body.classList.toggle("mobile-menu-open", adminOpen || employeeOpen);
}

function syncAdminMobileNavigation() {
  const primaryTabs = new Set(["home", "finanzas", "reports", "schedule"]);
  document.querySelectorAll("[data-admin-mobile-tab]").forEach((button) => {
    const active = button.dataset.adminMobileTab === activeAdminTab;
    button.classList.toggle("is-active", active);
    if (button.closest(".mobile-bottom-nav")) button.setAttribute("aria-current", active ? "page" : "false");
  });
  const moreButton = document.querySelector("#adminMobileMoreButton");
  if (moreButton && !primaryTabs.has(activeAdminTab)) moreButton.classList.add("has-active-section");
  else moreButton?.classList.remove("has-active-section");
}

function syncEmployeeMobileNavigation() {
  const primaryTabs = new Set(["today", "punch", "schedule", "changes"]);
  document.querySelectorAll("[data-employee-mobile-tab]").forEach((button) => {
    const active = button.dataset.employeeMobileTab === activeEmployeeTab;
    button.classList.toggle("is-active", active);
    if (button.closest(".mobile-bottom-nav")) button.setAttribute("aria-current", active ? "page" : "false");
  });
  const moreButton = document.querySelector("#employeeMobileMoreButton");
  if (moreButton && !primaryTabs.has(activeEmployeeTab)) moreButton.classList.add("has-active-section");
  else moreButton?.classList.remove("has-active-section");
}

function updateMobileNavigationContext() {
  const location = getLocation();
  const isVisitor = appRole === "visitor";
  const adminRole = isVisitor ? "Visita" : "Administrador";
  const adminContext = document.querySelector("#adminMobileContext");
  const adminUser = document.querySelector("#adminMobileUser");
  const adminStore = document.querySelector("#adminMobileStore");
  const adminSwitch = document.querySelector("#adminMobileStoreSwitch");
  if (adminContext) adminContext.textContent = `${adminRole} · ${location.label}`;
  if (adminUser) adminUser.textContent = adminRole;
  if (adminStore) adminStore.textContent = `Sucursal ${location.label}`;
  if (adminSwitch) {
    adminSwitch.textContent = location.shortLabel;
    adminSwitch.hidden = appRole !== "admin";
    adminSwitch.setAttribute("aria-label", `Tienda actual ${location.label}. Cambiar de tienda`);
  }

  const employee = activeEmployeeId ? getEmployee(activeEmployeeId) : null;
  const employeeContext = document.querySelector("#employeeMobileContext");
  const employeeUser = document.querySelector("#employeeMobileUser");
  const employeeStore = document.querySelector("#employeeMobileStore");
  if (employeeContext) employeeContext.textContent = employee ? `${employee.label} · ${location.label}` : "Team · ÖSS Kaffe";
  if (employeeUser) employeeUser.textContent = employee?.label || "Team";
  if (employeeStore) employeeStore.textContent = `Sucursal ${location.label}`;
}

// ===========================
// ROLE MANAGEMENT
// ===========================

function initRoleScreen() {
  const empButtons = document.querySelector("#empChoiceButtons");
  renderEmployeeChoiceButtons();

  empButtons.addEventListener("click", (event) => {
    const button = event.target.closest("[data-emp-id]");
    if (button) beginEmployeeAccess(button.dataset.empId);
  });

  document.querySelector("#chooseEmployee").addEventListener("click", async () => {
    await refreshTeamDirectory();
    pendingEmployeeLocationId = null;
    showLocationStep("employee");
  });

  document.querySelector("#chooseAdmin").addEventListener("click", () => {
    showRoleStep("roleStepAdmin");
    document.querySelector("#adminPinInput").focus();
  });

  document.querySelector("#chooseVisit").addEventListener("click", () => {
    showRoleStep("roleStepVisit");
    document.querySelector("#visitPasswordInput").focus();
  });

  document.querySelector("#submitPin").addEventListener("click", tryAdminPin);
  document.querySelector("#adminPinInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryAdminPin();
  });

  document.querySelector("#backToStep1a").addEventListener("click", () => showLocationStep("employee"));
  document.querySelector("#backToStep1b").addEventListener("click", () => {
    showRoleStep("roleStep1");
    document.querySelector("#adminPinInput").value = "";
    document.querySelector("#pinError").hidden = true;
  });
  document.querySelector("#backFromEmployeeLogin").addEventListener("click", () => showRoleStep("roleStepEmployee"));
  document.querySelector("#backFromEmployeeSetup").addEventListener("click", () => showRoleStep("roleStepEmployee"));
  document.querySelector("#backFromVisit").addEventListener("click", () => showRoleStep("roleStep1"));
  document.querySelector("#backFromLocation").addEventListener("click", () => {
    if (pendingLocationRole === "employee") {
      pendingLocationRole = null;
      pendingEmployeeLocationId = null;
      showRoleStep("roleStep1");
    }
    else showRoleStep(pendingLocationRole === "visitor" ? "roleStepVisit" : "roleStepAdmin");
  });
  document.querySelectorAll("[data-location-choice]").forEach((button) => {
    button.addEventListener("click", () => chooseLocation(button.dataset.locationChoice));
  });
  document.querySelector("#submitEmployeeLogin").addEventListener("click", submitEmployeeLogin);
  document.querySelector("#submitEmployeeSetup").addEventListener("click", submitEmployeeSetup);
  document.querySelector("#submitVisitLogin").addEventListener("click", submitVisitLogin);
  document.querySelector("#employeePasswordInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") submitEmployeeLogin();
  });
  document.querySelector("#visitPasswordInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter") submitVisitLogin();
  });

  document.querySelector("#adminExit").addEventListener("click", exitToRoleScreen);
  document.querySelector("#adminStoreSwitch").addEventListener("click", switchAdminLocation);
}

function renderEmployeeChoiceButtons() {
  const empButtons = document.querySelector("#empChoiceButtons");
  if (!empButtons) return;
  empButtons.innerHTML = getAllEmployees()
    .filter((employee) => employee.canLogin !== false)
    .filter((employee) => !pendingEmployeeLocationId || normalizeLocationId(employee.locationId) === pendingEmployeeLocationId)
    .map(
      (employee) =>
        `<button class="role-btn" data-emp-id="${employee.id}" style="background:${employee.color}" type="button">${escapeHtml(employee.label)}<small>${getLocation(employee.locationId).label}</small></button>`,
    )
    .join("");
}

function showRoleStep(id) {
  ["roleStep1", "roleStepEmployee", "roleStepAdmin", "roleStepEmployeeLogin", "roleStepEmployeeSetup", "roleStepVisit", "roleStepLocation"]
    .forEach((stepId) => {
      const element = document.querySelector(`#${stepId}`);
      if (element) element.hidden = stepId !== id;
    });
}

function showLocationStep(role) {
  pendingLocationRole = role;
  showRoleStep("roleStepLocation");
}

function chooseLocation(locationId) {
  if (pendingLocationRole === "visitor" && locationId !== "barcelona") {
    alert("PROXIMAMENTE");
    return;
  }
  activeLocationId = normalizeLocationId(locationId);
  if (pendingLocationRole === "employee") {
    pendingEmployeeLocationId = activeLocationId;
    pendingLocationRole = null;
    renderEmployeeChoiceButtons();
    showRoleStep("roleStepEmployee");
    return;
  }
  if (pendingLocationRole === "visitor") setVisitMode(activeLocationId);
  else setAdminMode(activeLocationId);
  pendingLocationRole = null;
  pendingEmployeeLocationId = null;
}

function updateAdminStoreSwitch() {
  const button = document.querySelector('#adminStoreSwitch');
  if (!button) return;
  const isAdmin = appRole === 'admin';
  button.hidden = !isAdmin;
  if (!isAdmin) return;
  const inBarcelona = activeLocationId === 'barcelona';
  const currentCode = inBarcelona ? 'BCN' : 'MAD';
  const targetLabel = inBarcelona ? 'Madrid' : 'Barcelona';
  button.textContent = currentCode;
  button.title = `Tienda actual: ${getLocation().label}. Cambiar a ${targetLabel}`;
  button.setAttribute('aria-label', button.title);
  updateMobileNavigationContext();
}

function switchAdminLocation() {
  if (appRole !== 'admin') return;
  activeLocationId = activeLocationId === 'barcelona' ? 'madrid' : 'barcelona';
  updateAdminStoreSwitch();
  const teamLocation = document.querySelector('#teamMemberLocation');
  if (teamLocation) teamLocation.value = activeLocationId;
  populateSelectors();
  hydrateSettingsForm();
  render();
  initBistrosoftSync();
}

async function beginEmployeeAccess(employeeId) {
  pendingEmployeeId = employeeId;
  const employee = getEmployee(employeeId);
  try {
    const response = await fetch('/api/auth/employee', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'status', employeeId }),
    });
    const payload = await response.json();
    if (!response.ok || !payload.ok) throw new Error(payload.error || 'No se pudo consultar el acceso.');
    if (payload.needsSetup) {
      document.querySelector("#employeeSetupTitle").textContent = `Primer acceso de ${employee.label}`;
      showRoleStep("roleStepEmployeeSetup");
      document.querySelector("#setupFullName").focus();
    } else {
      document.querySelector("#employeeLoginTitle").textContent = `Contraseña de ${employee.label}`;
      document.querySelector("#employeePasswordInput").value = "";
      document.querySelector("#employeeLoginError").hidden = true;
      showRoleStep("roleStepEmployeeLogin");
      document.querySelector("#employeePasswordInput").focus();
    }
  } catch (error) {
    alert(error.message || 'No se pudo iniciar el acceso del empleado.');
  }
}

async function submitEmployeeLogin() {
  const errorElement = document.querySelector("#employeeLoginError");
  const result = await connectSharedState('employee', pendingEmployeeId, {
    action: 'login',
    password: document.querySelector("#employeePasswordInput").value,
  });
  if (!result.authenticated) {
    errorElement.textContent = result.error || 'Contraseña incorrecta.';
    errorElement.hidden = false;
    return;
  }
  await enterEmployeeMode(pendingEmployeeId);
}

async function submitEmployeeSetup() {
  const errorElement = document.querySelector("#employeeSetupError");
  const password = document.querySelector("#setupPassword").value;
  const confirmation = document.querySelector("#setupPasswordConfirm").value;
  const profile = {
    fullName: document.querySelector("#setupFullName").value.trim(),
    phone: document.querySelector("#setupPhone").value.trim(),
    email: document.querySelector("#setupEmail").value.trim(),
    dni: document.querySelector("#setupDni").value.trim(),
    area: document.querySelector("#setupArea").value,
  };
  if (password !== confirmation) {
    errorElement.textContent = 'Las contraseñas no coinciden.';
    errorElement.hidden = false;
    return;
  }
  const result = await connectSharedState('employee', pendingEmployeeId, { action: 'setup', password, profile });
  if (!result.authenticated) {
    errorElement.textContent = result.error || 'No se pudo configurar el acceso.';
    errorElement.hidden = false;
    return;
  }
  await enterEmployeeMode(pendingEmployeeId);
}

async function submitVisitLogin() {
  const errorElement = document.querySelector("#visitLoginError");
  const result = await connectSharedState('visit', null, {
    password: document.querySelector("#visitPasswordInput").value,
  });
  if (!result.authenticated) {
    errorElement.textContent = result.error || 'Contraseña incorrecta.';
    errorElement.hidden = false;
    return;
  }
  setVisitMode();
}

async function tryAdminPin() {
  const pinInput = document.querySelector("#adminPinInput");
  const pinError = document.querySelector("#pinError");
  const pin = pinInput.value.trim();
  const correct = state.settings.adminPin;
  const sharedLogin = await connectSharedState('admin');
  if (sharedLogin.authenticated && (sharedLogin.available || (correct && pin === correct))) {
    pinError.hidden = true;
    showLocationStep("admin");
    if (sharedLogin.recoveredTeamMembers) {
      alert(`Se recuperaron y guardaron en Netlify ${sharedLogin.recoveredTeamMembers} empleado(s) que solo existÃ­an en este navegador.`);
    }
    if (sharedLogin.failedTeamRecoveries) {
      alert(`No se pudieron recuperar ${sharedLogin.failedTeamRecoveries} empleado(s). Siguen visibles en este navegador; revisÃ¡ la conexiÃ³n y volvÃ© a guardar sus fichas.`);
    }
    if (sharedLogin.madridScheduleSeed?.octoberMigrationApplied) {
      alert(`Se guardó en Netlify la nueva grilla de Madrid desde el 12/10 y se eliminaron ${sharedLogin.madridScheduleSeed.octoberChangesRemoved} cambios de noviembre y diciembre. Barcelona y las fechas anteriores al 12/10 quedaron intactas.`);
    }
  } else {
    pinError.textContent = sharedLogin.error || "PIN incorrecto. Intentá de nuevo.";
    pinError.hidden = false;
    pinInput.value = "";
    pinInput.focus();
  }
}

function setAdminMode(locationId = DEFAULT_LOCATION_ID) {
  activeLocationId = normalizeLocationId(locationId);
  appRole = "admin";
  updatePastryAccessVisibility();
  document.body.classList.remove("visit-mode", "employee-mode");
  els.visitorThreshold.readOnly = false;
  els.minimumVisitors.readOnly = false;
  document.body.classList.add("admin-mode");
  document.querySelector("#role-screen").hidden = true;
  document.querySelector("#employee-app").hidden = true;
  document.querySelector(".app-shell").hidden = false;
  updateAdminStoreSwitch();
  if (activeFichasTab === "vacations") setActiveFichasTab("fichas");
  if (!adminInited) {
    adminInited = true;
    init();
  } else {
    populateSelectors();
    hydrateSettingsForm();
    render();
    initBistrosoftSync();
  }
  const teamLocation = document.querySelector('#teamMemberLocation');
  if (teamLocation) teamLocation.value = activeLocationId;
  updateMobileNavigationContext();
  setActiveTab("home");
  startBistroStatusOverview();
}

async function enterEmployeeMode(employeeId) {
  appRole = "employee";
  document.body.classList.remove("visit-mode", "admin-mode");
  document.body.classList.add("employee-mode");
  activeEmployeeId = employeeId;
  activeLocationId = getEmployeeLocationId(employeeId);
  document.querySelector("#role-screen").hidden = true;
  document.querySelector(".app-shell").hidden = true;
  document.querySelector("#employee-app").hidden = false;
  updatePastryAccessVisibility();

  const employee = getEmployee(employeeId);
  document.querySelector("#empGreeting").textContent = `Hola, ${employee.label}`;
  document.querySelector("#empPunchWho").textContent = `Fichando como ${employee.label}`;
  updateMobileNavigationContext();

  if (!empEventsInited) {
    empEventsInited = true;
    bindEmployeeEvents();
  }

  const closedDates = autoCloseForgottenPunches(employeeId);
  startShiftNotifications();
  setActiveEmpTab("today");
  renderEmployeeView();
  if (closedDates.length) {
    alert(`Se cerraron automáticamente fichajes olvidados de: ${closedDates.map(formatHumanDate).join(', ')}.`);
  }
}

const VISITOR_FIN_TABS = new Set(["hoy", "resumen", "expenses", "waste", "monthly", "pnl", "executive", "analysis", "ai"]);

function loadVisitorView(payload) {
  state = { ...DEFAULT_STATE, ...payload, contracts: {}, budgets: {}, profiles: payload.profiles || {},
    employees: payload.employees || [], baseSchedules: payload.baseSchedules || {},
    schedulePlans: payload.schedulePlans || {}, locationSettings: payload.locationSettings || {} };
  activeLocationId = "barcelona";
  invalidateDerivedData();
}

function setVisitMode() {
  activeLocationId = "barcelona";
  appRole = "visitor";
  activeEmployeeId = null;
  document.body.classList.remove("admin-mode", "employee-mode");
  document.body.classList.add("visit-mode");
  els.visitorThreshold.readOnly = true;
  els.minimumVisitors.readOnly = true;
  document.querySelector("#role-screen").hidden = true;
  document.querySelector("#employee-app").hidden = true;
  document.querySelector(".app-shell").hidden = false;
  document.querySelector("#adminExit").textContent = "Salir";
  adminHomeScope = "store";
  activeReportTab = "executive";
  if (!adminInited) {
    adminInited = true;
    init();
  }
  setActiveFichasTab("fichas");
  updateAdminStoreSwitch();
  updateMobileNavigationContext();
  setActiveTab("home");
  backgroundCoordinator.start("shared-state", refreshSharedState, 15000);
}

async function exitToRoleScreen(options = {}) {
  stopShiftNotifications();
  await disconnectSharedState(options);
  appRole = null;
  activeEmployeeId = null;
  activeLocationId = DEFAULT_LOCATION_ID;
  pendingEmployeeId = null;
  pendingLocationRole = null;
  pendingEmployeeLocationId = null;
  closeMobileMore("admin");
  closeMobileMore("employee");
  updateAdminStoreSwitch();
  document.body.classList.remove("visit-mode", "admin-mode", "employee-mode");
  document.querySelector(".app-shell").hidden = true;
  document.querySelector("#employee-app").hidden = true;
  showRoleStep("roleStep1");
  document.querySelector("#adminPinInput").value = "";
  document.querySelector("#pinError").hidden = true;
  document.querySelector("#visitPasswordInput").value = "";
  document.querySelector("#employeePasswordInput").value = "";
  renderExpenseRecoveryWarning();
  document.querySelector("#role-screen").hidden = false;
}

// ===========================
// EMPLOYEE VIEW
// ===========================

function bindEmployeeEvents() {
  document.querySelectorAll(".emp-tab").forEach((btn) => {
    btn.addEventListener("click", () => setActiveEmpTab(btn.dataset.empTab));
  });

  document.querySelector("#empExit").addEventListener("click", exitToRoleScreen);
  document.querySelector("#empPunchIn").addEventListener("click", () => handleEmpPunch("in"));
  document.querySelector("#empPunchOut").addEventListener("click", () => handleEmpPunch("out"));
  document.querySelector("#cancelWaste").addEventListener("click", closeWasteModal);
  document.querySelector("#confirmWaste").addEventListener("click", confirmWasteAndPunch);
  document.querySelector("#empChangeForm").addEventListener("submit", handleEmpChangeForm);
  document.querySelector("#empChangeReason").addEventListener("change", syncEmployeeChangeForm);
  document.querySelector("#empChangeDate").addEventListener("change", syncEmployeeChangeForm);

  document.querySelector("#empPrevMonth").addEventListener("click", () => {
    activeMonth = addMonths(activeMonth, -1);
    renderEmpSchedule();
  });
  document.querySelector("#empNextMonth").addEventListener("click", () => {
    activeMonth = addMonths(activeMonth, 1);
    renderEmpSchedule();
  });
  document.querySelector("#empHoursPrevMonth").addEventListener("click", () => {
    empHoursMonth = addMonths(empHoursMonth, -1);
    renderEmpHours();
  });
  document.querySelector("#empHoursNextMonth").addEventListener("click", () => {
    empHoursMonth = addMonths(empHoursMonth, 1);
    renderEmpHours();
  });

  const today = toDateInput(new Date());
  document.querySelector("#empChangeDate").value = today;
  document.querySelector("#empChangeDateEnd").value = today;
  syncEmployeeChangeForm();
  document.querySelector("#empProfileForm").addEventListener("submit", handleEmpProfileForm);
  bindPastryEvents(document.querySelector("#empPastryContent"));
}

function setActiveEmpTab(tab) {
  if (tab === "pastry" && !canAccessPastry()) tab = "today";
  activeEmployeeTab = tab;
  document.querySelectorAll(".emp-tab").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.empTab === tab);
  });
  document.querySelectorAll(".emp-panel").forEach((panel) => {
    panel.classList.toggle("is-visible", panel.dataset.empPanel === tab);
  });
  syncEmployeeMobileNavigation();
  closeMobileMore("employee");
}

function renderEmployeeView() {
  renderEmpToday();
  renderEmpPunches();
  renderEmpSchedule();
  renderEmpHours();
  renderEmpChanges();
  renderEmpProfile();
  renderPasteleria();
}

function renderEmpToday() {
  const today = toDateInput(new Date());
  const day = new Date().getDay();
  const shifts = getShiftsForDate(today).filter((s) => s.employeeId === activeEmployeeId);
  const container = document.querySelector("#empTodayCard");

  if (!shifts.length) {
    container.innerHTML = `
      <div class="emp-today-card is-off">
        <span class="emp-today-date">${DAY_NAMES[day]} ${new Date().getDate()}</span>
        <div class="emp-today-time">Franco</div>
        <div class="emp-today-duration">Sin turno hoy</div>
        <div class="emp-today-info">${escapeHtml(getOpenLabelForDate(today))}</div>
      </div>`;
  } else {
    const shift = shifts[0];
    container.innerHTML = `
      <div class="emp-today-card">
        <span class="emp-today-date">${DAY_NAMES[day]} ${new Date().getDate()}</span>
        <div class="emp-today-time">${formatHour(shift.start)} – ${formatHour(shift.end)}</div>
        <div class="emp-today-duration">${formatHours(shift.end - shift.start)}</div>
        <div class="emp-today-info">${escapeHtml(getOpenLabelForDate(today))}</div>
      </div>`;
  }

  const teamShifts = getShiftsForDate(today).filter((s) => s.employeeId !== activeEmployeeId);
  const teamContainer = document.querySelector("#empTeamCard");

  if (!teamShifts.length) {
    teamContainer.innerHTML = "";
    return;
  }

  teamContainer.innerHTML = `
    <div class="list-surface">
      <div class="list-heading"><h3>Compañeros hoy</h3></div>
      <div class="event-list">
        ${teamShifts
          .map((s) => {
            const emp = getEmployee(s.employeeId, today);
            return `<article class="event-item" style="border-left:3px solid ${emp.color};padding-left:11px">
              <div class="event-topline"><span>${emp.label}</span><span>${formatHour(s.start)}–${formatHour(s.end)}</span></div>
              <div class="event-meta">${emp.role}</div>
            </article>`;
          })
          .join("")}
      </div>
    </div>`;
}

function renderEmpPunches() {
  const container = document.querySelector("#empPunchList");
  const punches = state.punches
    .filter((p) => p.employeeId === activeEmployeeId)
    .slice()
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 8);

  if (!punches.length) {
    renderEmpty(container);
    return;
  }

  container.innerHTML = punches
    .map((p) => {
      const statusClass =
        p.status === "late" ? "status-late" : p.status === "outside" ? "status-outside" : "status-approved";
      const statusText = p.status === "late" ? "Tarde" : p.status === "outside" ? "Fuera de radio" : "OK";
      return `
        <article class="event-item${p.autoClosed ? ' auto-closed-punch' : ''}">
          <div class="event-topline">
            <span>${p.type === "in" ? "Entrada" : "Salida"}</span>
            <span class="status-pill ${statusClass}">${statusText}</span>
          </div>
          <div class="event-meta">${formatDateTime(p.timestamp)} · ${p.geoLabel || "Sin ubicación"}</div>
        </article>`;
    })
    .join("");
}

function renderEmpSchedule() {
  const month = activeMonth.getMonth();
  const year = activeMonth.getFullYear();
  const today = toDateInput(new Date());

  document.querySelector("#empMonthLabel").textContent = `${MONTH_NAMES[month]} ${year}`;

  const days = getMonthDays(activeMonth);
  const container = document.querySelector("#empScheduleList");

  container.innerHTML = days
    .map((date) => {
      const dateKey = toDateInput(date);
      const day = date.getDay();
      const shifts = getShiftsForDate(dateKey).filter((s) => s.employeeId === activeEmployeeId);
      const holiday = getHoliday(dateKey);
      const isToday = dateKey === today;

      let classes = "emp-day-row";
      if (isToday) classes += " is-today";
      if (!shifts.length) classes += " is-off";

      return `
        <div class="${classes}">
          <div>
            <div class="emp-day-name">${DAY_NAMES[day]} ${date.getDate()}${holiday ? " ·" : ""}</div>
            ${holiday ? `<div class="emp-day-meta">${escapeHtml(holiday.name)}</div>` : ""}
          </div>
          ${
            shifts.length
              ? `<span class="emp-day-shift">${shifts.map((s) => `${formatHour(s.start)}–${formatHour(s.end)}`).join(", ")}</span>`
              : `<span class="emp-day-off-label">Franco</span>`
          }
        </div>`;
    })
    .join("");
}

function workedHoursByDate(employeeId, monthDate) {
  const monthKey = monthInputValue(monthDate);
  const result = new Map();
  const open = new Map();
  state.punches
    .filter((punch) => punch.employeeId === employeeId && punch.date.startsWith(monthKey))
    .slice()
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .forEach((punch) => {
      if (punch.type === 'in') open.set(punch.date, punch);
      else if (punch.type === 'out' && open.has(punch.date)) {
        const hours = (new Date(punch.timestamp) - new Date(open.get(punch.date).timestamp)) / 36e5;
        if (hours > 0) result.set(punch.date, (result.get(punch.date) || 0) + hours);
        open.delete(punch.date);
      }
    });
  return result;
}

function renderEmpHours() {
  const container = document.querySelector("#empHoursContent");
  if (!container || !activeEmployeeId) return;
  const year = empHoursMonth.getFullYear();
  const month = empHoursMonth.getMonth();
  const contract = getContractForMonth(activeEmployeeId, empHoursMonth).contract;
  const hoursPerWeek = Number(contract.hoursPerWeek || 0);
  const contracted = hoursPerWeek > 0 ? hoursPerWeek * (new Date(year, month + 1, 0).getDate() / 7) : 0;
  const byDate = workedHoursByDate(activeEmployeeId, empHoursMonth);
  const worked = [...byDate.values()].reduce((sum, value) => sum + value, 0);
  const holidays = (getLocationSettings().holidays || []).filter((holiday) => holiday.date.startsWith(monthInputValue(empHoursMonth)));
  const holidayHours = holidays.reduce((sum, holiday) => sum + (byDate.get(holiday.date) || 0), 0);
  const difference = worked - contracted;
  const differenceClass = difference >= 0 ? 'hours-positive' : 'hours-negative';
  document.querySelector("#empHoursMonthLabel").textContent = `${MONTH_NAMES[month]} ${year}`;

  const holidayRows = holidays
    .filter((holiday) => (byDate.get(holiday.date) || 0) > 0)
    .map((holiday) => `<article class="event-item">
      <div class="event-topline"><span>${formatHumanDate(holiday.date)}</span><strong>${(byDate.get(holiday.date) || 0).toFixed(1)} h</strong></div>
      <div class="event-meta">${escapeHtml(holiday.name || 'Feriado')}</div>
    </article>`)
    .join('');

  container.innerHTML = `
    ${hoursPerWeek <= 0 ? '<div class="hours-notice">El administrador todavía no cargó tu contrato. Las horas trabajadas y feriados se muestran igualmente.</div>' : ''}
    <div class="emp-hours-grid">
      <div class="emp-hours-card"><span>Horas de contrato</span><strong>${contracted > 0 ? contracted.toFixed(1) + ' h' : '—'}</strong></div>
      <div class="emp-hours-card"><span>Horas trabajadas</span><strong>${worked.toFixed(1)} h</strong></div>
      <div class="emp-hours-card ${differenceClass}"><span>Diferencia</span><strong>${contracted > 0 ? `${difference >= 0 ? '+' : ''}${difference.toFixed(1)} h` : '—'}</strong></div>
      <div class="emp-hours-card"><span>Horas en feriados</span><strong>${holidayHours.toFixed(1)} h</strong></div>
    </div>
    <div class="list-surface">
      <div class="list-heading"><h3>Feriados trabajados</h3></div>
      <div class="event-list">${holidayRows || '<div class="empty-state">Sin feriados trabajados este mes.</div>'}</div>
    </div>`;
}

function renderEmpChanges() {
  const container = document.querySelector("#empChangeList");
  const myChanges = state.changes
    .filter((c) => c.employeeId === activeEmployeeId)
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (!myChanges.length) {
    renderEmpty(container);
    return;
  }

  container.innerHTML = myChanges
    .map((c) => {
      const statusClass =
        c.status === "approved" ? "status-approved" : c.status === "rejected" ? "status-rejected" : "status-pending";
      return `
        <article class="event-item">
          <div class="event-topline">
            <span>${actionLabel(c.action)} · ${formatChangeDateRange(c)}</span>
            <span class="status-pill ${statusClass}">${statusLabel(c.status)}</span>
          </div>
          <div class="event-meta">${isFullDayChange(c) ? "Jornada completa" : `${c.start}–${c.end}`} · ${c.reason}${c.note ? " · " + escapeHtml(c.note) : ""}</div>
        </article>`;
    })
    .join("");
}

async function handleEmpPunch(type) {
  if (type === "out") {
    openWasteModal();
    return;
  }
  await performEmpPunch(type);
}

function openWasteModal() {
  document.querySelectorAll(".waste-quantity").forEach((input) => { input.value = "0"; });
  document.querySelector("#wasteCustomProduct").value = "";
  document.querySelector("#wasteCustomQuantity").value = "0";
  document.querySelector("#wasteModal").hidden = false;
}

function closeWasteModal() {
  document.querySelector("#wasteModal").hidden = true;
}

async function confirmWasteAndPunch() {
  const button = document.querySelector("#confirmWaste");
  button.disabled = true;
  const items = [...document.querySelectorAll(".waste-quantity")]
    .map((input) => ({
      product: input.dataset.wasteProduct,
      quantity: Math.max(0, Number(input.value || 0)),
    }))
    .filter((item) => item.quantity > 0);
  const customProduct = document.querySelector("#wasteCustomProduct").value.trim();
  const customQuantity = Math.max(0, Number(document.querySelector("#wasteCustomQuantity").value || 0));
  if (customProduct && customQuantity > 0) {
    items.push({ product: customProduct, quantity: customQuantity, custom: true });
  }

  state.wasteRecords.push({
    id: createId(),
    locationId: activeLocationId,
    date: toDateInput(new Date()),
    employeeId: activeEmployeeId,
    items,
    submittedAt: new Date().toISOString(),
  });
  closeWasteModal();
  try {
    await performEmpPunch("out");
  } finally {
    button.disabled = false;
  }
}

async function performEmpPunch(type) {
  const employeeId = activeEmployeeId;
  const now = new Date();
  const dateKey = toDateInput(now);
  const geoNote = document.querySelector("#empGeoNote");
  geoNote.textContent = "Validando ubicación...";

  const geo = await getCurrentLocation();
  const geoResult = evaluateGeo(geo);
  const status = type === "in" ? getPunchStatus(employeeId, dateKey, now, geoResult) : geoResult.status;

  state.punches.push({
    id: createId(),
    employeeId,
    locationId: activeLocationId,
    type,
    timestamp: now.toISOString(),
    date: dateKey,
    status,
    geo,
    geoLabel: geoResult.label,
  });

  geoNote.textContent = geoResult.message;
  saveState();
  renderEmpToday();
  renderEmpPunches();
}

function autoCloseForgottenPunches(employeeId) {
  const today = toDateInput(new Date());
  const byDate = new Map();
  state.punches
    .filter((punch) => punch.employeeId === employeeId && punch.date < today)
    .slice()
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .forEach((punch) => {
      if (!byDate.has(punch.date)) byDate.set(punch.date, []);
      byDate.get(punch.date).push(punch);
    });

  const closedDates = [];
  byDate.forEach((punches, dateKey) => {
    let openPunch = null;
    punches.forEach((punch) => {
      if (punch.type === 'in') openPunch = punch;
      else if (punch.type === 'out') openPunch = null;
    });
    if (!openPunch) return;

    const shifts = getShiftsForDate(dateKey)
      .filter((shift) => shift.employeeId === employeeId)
      .sort((a, b) => b.end - a.end);
    let end = shifts.length ? dateWithTime(dateKey, shifts[0].end) : dateWithTime(dateKey, 23 + 59 / 60);
    if (end <= new Date(openPunch.timestamp)) end = dateWithTime(dateKey, 23 + 59 / 60);
    state.punches.push({
      id: createId(),
      employeeId,
      locationId: getEmployeeLocationId(employeeId),
      type: 'out',
      timestamp: end.toISOString(),
      date: dateKey,
      status: 'approved',
      geo: null,
      geoLabel: '(cierre automático)',
      autoClosed: true,
    });
    closedDates.push(dateKey);
  });

  if (closedDates.length) saveState();
  return closedDates.sort();
}

async function startShiftNotifications() {
  stopShiftNotifications();
  if (!('Notification' in window)) return;
  try {
    if (Notification.permission === 'default') await Notification.requestPermission();
  } catch (_) {
    return;
  }
  if (Notification.permission !== 'granted') return;
  checkShiftNotifications();
  backgroundCoordinator.start("shift-notifications", checkShiftNotifications, 60000);
}

function checkShiftNotifications() {
  if (appRole !== 'employee' || !activeEmployeeId || Notification.permission !== 'granted') return;
  const now = new Date();
  const dateKey = toDateInput(now);
  getShiftsForDate(dateKey)
    .filter((shift) => shift.employeeId === activeEmployeeId)
    .forEach((shift) => {
      const start = dateWithTime(dateKey, shift.start);
      const minutes = Math.ceil((start - now) / 60000);
      const key = `${activeEmployeeId}-${dateKey}-${shift.start}`;
      if (minutes >= 0 && minutes <= 5 && !notifiedShiftKeys.has(key)) {
        notifiedShiftKeys.add(key);
        try {
          new Notification('ÖSS Kaffe', {
            body: `Tu turno empieza a las ${formatHour(shift.start)} (en ${minutes} min). ¡Preparate!`,
          });
        } catch (_) {
          // Algunos navegadores móviles requieren notificaciones mediante service worker.
        }
      }
    });
}

function stopShiftNotifications() {
  backgroundCoordinator.stop("shift-notifications");
  notifiedShiftKeys.clear();
}

// ===========================
// EMPLOYEE PROFILE
// ===========================

function getProfile(employeeId) {
  return state.profiles[employeeId] || {};
}

function getEmployeeDisplayName(fullName, fallback = "") {
  const normalizedName = String(fullName || "").trim().replace(/\s+/g, " ");
  return normalizedName ? normalizedName.split(" ")[0] : fallback;
}

function applyProfileData(employeeId, data) {
  const normalizedLocation = data.locationId ? normalizeLocationId(data.locationId) : getEmployeeLocationId(employeeId);
  const employee = (state.employees || []).find((item) => item.id === employeeId);
  const nextProfile = { ...getProfile(employeeId), ...data, locationId: normalizedLocation };
  if (employee) {
    employee.locationId = normalizedLocation;
    employee.preferredName = String(nextProfile.preferredName || "").trim();
    employee.label = employee.preferredName || getEmployeeDisplayName(nextProfile.fullName, employee.label);
  }
  state.profiles[employeeId] = nextProfile;
  if (!state.baseSchedules?.[employeeId]) saveEmployeeBaseSchedule(employeeId, createBlankBaseSchedule());
}

async function saveProfileData(employeeId, data) {
  const previousEmployee = structuredClone((state.employees || []).find((item) => item.id === employeeId) || {});
  const previousProfile = structuredClone(getProfile(employeeId));
  applyProfileData(employeeId, data);
  saveState({ shared: false });
  const result = await sendSharedMutation(
    "/api/employee-profile",
    { profile: data },
    "No se pudo guardar la ficha en Netlify.",
  );
  if (!result.ok) {
    const employee = (state.employees || []).find((item) => item.id === employeeId);
    if (employee) Object.assign(employee, previousEmployee);
    state.profiles[employeeId] = previousProfile;
    saveState({ shared: false });
  }
  populateSelectors();
  renderEmployeeChoiceButtons();
  return result;
}

function renderEmpProfile() {
  const p = getProfile(activeEmployeeId);
  const fields = [
    ["profFullName", p.fullName],
    ["profPhone", p.phone],
    ["profEmail", p.email],
    ["profDni", p.dni],
    ["profSsNumber", p.ssNumber],
    ["profIban", p.iban],
    ["profStartDate", p.startDate],
    ["profAddress", p.address],
    ["profEmergencyName", p.emergencyName],
    ["profEmergencyPhone", p.emergencyPhone],
  ];
  fields.forEach(([id, val]) => {
    const el = document.querySelector(`#${id}`);
    if (el) el.value = val || "";
  });
  const contractEl = document.querySelector("#profContractType");
  if (contractEl && p.contractType) contractEl.value = p.contractType;
  const areaEl = document.querySelector("#profArea");
  if (areaEl) areaEl.value = p.area || "Barista";
  const note = document.querySelector("#profSaveNote");
  if (note) note.textContent = "";
}

async function handleEmpProfileForm(event) {
  event.preventDefault();
  const data = {
    fullName: document.querySelector("#profFullName").value.trim(),
    preferredName: getProfile(activeEmployeeId).preferredName || "",
    phone: document.querySelector("#profPhone").value.trim(),
    email: document.querySelector("#profEmail").value.trim(),
    dni: document.querySelector("#profDni").value.trim(),
    area: document.querySelector("#profArea").value,
    ssNumber: document.querySelector("#profSsNumber").value.trim(),
    iban: document.querySelector("#profIban").value.trim(),
    contractType: document.querySelector("#profContractType").value,
    startDate: document.querySelector("#profStartDate").value,
    address: document.querySelector("#profAddress").value.trim(),
    emergencyName: document.querySelector("#profEmergencyName").value.trim(),
    emergencyPhone: document.querySelector("#profEmergencyPhone").value.trim(),
  };
  const note = document.querySelector("#profSaveNote");
  note.textContent = "Guardando en Netlify...";
  const result = await saveProfileData(activeEmployeeId, data);
  note.textContent = result.ok
    ? "Ficha guardada correctamente en Netlify."
    : `${result.error || "No se pudo guardar la ficha."} Volvé a intentarlo.`;
}

// ===========================
// ADMIN FICHAS
// ===========================

function mountRrhhPanels() {
  const host = document.querySelector('#fichasPanel');
  if (!host) return;
  for (const name of ['punch', 'changes']) {
    const panel = document.querySelector(`#${name}Panel`);
    if (!panel || panel.parentElement === host) continue;
    panel.classList.remove('panel', 'tab-panel', 'is-visible');
    panel.classList.add('fichas-sub-panel');
    panel.removeAttribute('data-panel');
    panel.dataset.fichasPanel = name;
    host.appendChild(panel);
  }
}

function setActiveFichasTab(tab) {
  if (appRole === "visitor" && !["fichas", "vacations"].includes(tab)) return;
  activeFichasTab = tab;
  document.querySelectorAll('.fichas-tab').forEach((button) => {
    const selected = button.dataset.fichasTab === tab;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  document.querySelectorAll('.fichas-sub-panel').forEach((panel) =>
    panel.classList.toggle('is-visible', panel.dataset.fichasPanel === tab)
  );
  if (tab === 'contratos') renderContratosPanel();
  if (tab === 'personal') renderPersonnelPanel();
  if (tab === 'punch') renderPunches();
  if (tab === 'changes') renderChanges();
  if (tab === 'vacations') renderVacationSummary(getLocationChanges(), "visitorVacationYear", "visitorVacationSummary");
}

function initFichasContratos() {
  document.querySelector("#visitorVacationYear").addEventListener("input", () => renderVacationSummary(getLocationChanges(), "visitorVacationYear", "visitorVacationSummary"));
  document.querySelectorAll('.fichas-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveFichasTab(btn.dataset.fichasTab);
    });
  });
  document.querySelector('#teamMemberIsTest')?.addEventListener('change', updateTeamMemberFormMode);
  updateTeamMemberFormMode();
  document.querySelector('#teamMemberForm').addEventListener('submit', handleTeamMemberForm);
}

function updateTeamMemberFormMode() {
  const isTest = document.querySelector('#teamMemberIsTest')?.checked === true;
  document.querySelectorAll('[data-standard-team-field]').forEach((field) => {
    field.hidden = isTest;
  });
  const roleInput = document.querySelector('#teamMemberRole');
  if (roleInput) roleInput.required = !isTest;
  const note = document.querySelector('#teamMemberTestNote');
  if (note) note.hidden = !isTest;
}

function teamMemberId(name) {
  const base = String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 24) || "empleado";
  let id = base;
  let suffix = 2;
  const existing = new Set(getAllEmployees(true).map((employee) => employee.id));
  while (existing.has(id)) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }
  return id;
}

function setTeamPersistenceStatus(message, status = '') {
  const element = document.querySelector('#teamMemberSaveStatus');
  if (!element) return;
  element.textContent = message;
  element.classList.toggle('is-saving', status === 'saving');
  element.classList.toggle('is-success', status === 'success');
  element.classList.toggle('is-error', status === 'error');
}

async function persistTeamMemberPayload(employee, profile = {}, baseSchedule = null, contract = null) {
  setTeamPersistenceStatus(`Guardando a ${employee.label} en Netlify...`, 'saving');
  try {
    const result = await sendSharedMutation(
      '/api/team',
      { employee, profile, baseSchedule, contract },
      'No se pudo guardar el empleado en Netlify.',
    );
    if (!result.ok) throw new Error(result.error);
    const payload = result.payload;
    if (!result.local && (!payload?.ok || !payload.employee)) throw new Error('Netlify no confirmó el registro del empleado.');
    setTeamPersistenceStatus(
      `${employee.label} quedó guardado en Netlify${payload?.persistedAt ? ` · ${formatDateTime(new Date(payload.persistedAt))}` : ''}.`,
      'success',
    );
    return true;
  } catch (error) {
    setTeamPersistenceStatus(error.message || 'No se pudo guardar el empleado en Netlify.', 'error');
    return false;
  }
}

function persistTeamMemberNow(employeeId) {
  const employee = (state.employees || []).find((item) => item.id === employeeId);
  if (!employee) return Promise.resolve(false);
  return persistTeamMemberPayload(
    structuredClone(employee),
    structuredClone(state.profiles?.[employeeId] || {}),
    structuredClone(state.baseSchedules?.[employeeId] || createBlankBaseSchedule()),
    structuredClone(state.contracts?.[employeeId] || {}),
  );
}

async function persistMadridScheduleSeedToServer(remoteState = {}) {
  const remoteEmployees = new Map((remoteState.employees || []).map((employee) => [employee.id, employee]));
  const remoteProfiles = remoteState.profiles || {};
  const requiredIds = ["guillermo", "mechi", "barista-tarde"];
  const needsTeamUpdate = (employeeId) => {
    const localEmployee = state.employees.find((employee) => employee.id === employeeId);
    const remoteEmployee = remoteEmployees.get(employeeId);
    if (!localEmployee || !remoteEmployee) return Boolean(localEmployee);
    if (remoteEmployee.label !== localEmployee.label) return true;
    if (remoteEmployee.canLogin !== localEmployee.canLogin) return true;
    if (Boolean(remoteEmployee.testEmployee) !== Boolean(localEmployee.testEmployee)) return true;
    return String(remoteProfiles?.[employeeId]?.preferredName || "")
      !== String(state.profiles?.[employeeId]?.preferredName || "");
  };

  let updated = 0;
  let failed = 0;
  for (const employeeId of requiredIds.filter(needsTeamUpdate)) {
    const employee = state.employees.find((item) => item.id === employeeId);
    if (!employee) continue;
    const persisted = await persistTeamMemberPayload(
      structuredClone(employee),
      structuredClone(state.profiles?.[employeeId] || {}),
      structuredClone(state.baseSchedules?.[employeeId] || createBlankBaseSchedule()),
      structuredClone(state.contracts?.[employeeId] || {}),
    );
    if (persisted) updated += 1;
    else failed += 1;
  }

  const remotePlan = (remoteState.schedulePlans?.madrid || []).find((plan) => plan.id === MADRID_SCHEDULE_PLAN_ID);
  const needsPlanSave = Number(remoteState.madridScheduleSeedVersion || 0) < MADRID_SCHEDULE_SEED_VERSION
    || !remotePlan;
  let stateSaved = true;
  if (needsPlanSave) {
    const plan = (state.schedulePlans?.madrid || []).find((candidate) => candidate.id === MADRID_SCHEDULE_PLAN_ID)
      || MADRID_SCHEDULE_PLAN_2026_08_31;
    const result = await sendSharedMutation(
      "/api/schedule-plan",
      { plan, seedVersion: MADRID_SCHEDULE_SEED_VERSION },
      "No se pudo guardar la nueva grilla de Madrid en Netlify.",
    );
    stateSaved = result.ok;
    if (result.ok) state.madridScheduleSeedVersion = MADRID_SCHEDULE_SEED_VERSION;
  }

  let octoberChangesRemoved = 0;
  let octoberMigrationApplied = false;
  const remoteOctoberPlan = (remoteState.schedulePlans?.madrid || [])
    .find((plan) => plan.id === MADRID_OCTOBER_SCHEDULE_PLAN_ID);
  const needsOctoberMigration = Number(remoteState.madridOctoberScheduleMigrationVersion || 0)
    < MADRID_OCTOBER_SCHEDULE_MIGRATION_VERSION || !remoteOctoberPlan;
  if (needsOctoberMigration) {
    const plan = (state.schedulePlans?.madrid || [])
      .find((candidate) => candidate.id === MADRID_OCTOBER_SCHEDULE_PLAN_ID)
      || MADRID_SCHEDULE_PLAN_2026_10_12;
    const result = await sendSharedMutation(
      "/api/madrid-schedule-migration",
      { plan, migrationVersion: MADRID_OCTOBER_SCHEDULE_MIGRATION_VERSION },
      "No se pudo guardar la nueva grilla de Madrid en Netlify.",
    );
    stateSaved = stateSaved && result.ok;
    if (result.ok) {
      octoberMigrationApplied = true;
      const savedPlan = result.payload?.plan || plan;
      state.schedulePlans.madrid = [
        ...(state.schedulePlans.madrid || []).filter((candidate) => candidate.id !== savedPlan.id),
        savedPlan,
      ].sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom));
      state.madridOctoberScheduleMigrationVersion = result.payload?.migrationVersion
        || MADRID_OCTOBER_SCHEDULE_MIGRATION_VERSION;
      octoberChangesRemoved = Number(result.payload?.changesRemoved || 0);
      state.changes = (state.changes || []).filter((change) => {
        const employee = state.employees.find((item) => item.id === change.employeeId);
        const locationId = normalizeLocationId(change.locationId || employee?.locationId || "");
        return !(locationId === "madrid" && change.date >= "2026-11-01" && change.date <= "2026-12-31");
      });
      invalidateDerivedData();
      saveLocalStateSnapshot();
    }
  }
  return { updated, failed, stateSaved, octoberChangesRemoved, octoberMigrationApplied };
}

function scheduleMadridScheduleSeedRetry(delay = 1500) {
  if (!sharedStateEnabled) return;
  clearTimeout(madridScheduleRetryTimer);
  setSharedSaveStatus("Grilla pendiente · reintentando", "pending");
  madridScheduleRetryTimer = setTimeout(retryMadridScheduleSeedToServer, delay);
}

async function retryMadridScheduleSeedToServer() {
  madridScheduleRetryTimer = null;
  if (!sharedStateEnabled) return;
  try {
    const response = await fetch('/api/state', { credentials: 'same-origin', cache: 'no-store' });
    if (!response.ok) throw new Error(`No se pudo verificar la grilla (HTTP ${response.status}).`);
    const payload = await response.json();
    const result = await persistMadridScheduleSeedToServer(payload.state || {});
    if (!result.stateSaved || result.failed > 0) throw new Error("Netlify no confirmó toda la grilla.");
    madridScheduleRetryCount = 0;
    saveLocalStateSnapshot();
    markSharedSaveComplete();
  } catch (error) {
    console.warn(error.message || "No se pudo confirmar la grilla de Madrid.");
    madridScheduleRetryCount += 1;
    if (madridScheduleRetryCount < 6) {
      const delay = Math.min(30000, 1500 * (2 ** Math.min(madridScheduleRetryCount - 1, 4)));
      scheduleMadridScheduleSeedRetry(delay);
    } else {
      setSharedSaveStatus("Grilla sin confirmar · reingresá", "error");
    }
  }
}

function removeTestEmployeeFromLocalState(employeeId) {
  const employee = (state.employees || []).find((item) => item.id === employeeId);
  if (!employee?.testEmployee) return false;
  state.deletedTeamIds = [...new Set([...(state.deletedTeamIds || []), employeeId])];
  state.employees = (state.employees || []).filter((item) => item.id !== employeeId);
  state.punches = (state.punches || []).filter((item) => item.employeeId !== employeeId);
  state.wasteRecords = (state.wasteRecords || []).filter((item) => item.employeeId !== employeeId);
  state.changes = (state.changes || []).filter((item) =>
    item.employeeId !== employeeId && item.replacementEmployeeId !== employeeId
  );
  ['profiles', 'baseSchedules', 'contracts'].forEach((key) => {
    if (state[key]) delete state[key][employeeId];
    if (pendingTeamRecoverySnapshot[key]) delete pendingTeamRecoverySnapshot[key][employeeId];
  });
  Object.values(state.schedulePlans || {}).forEach((plans) => {
    (plans || []).forEach((plan) => {
      (plan.weeks || []).forEach((week) => {
        week.shifts = (week.shifts || []).filter((shift) => shift.employeeId !== employeeId);
      });
    });
  });
  Object.values(state.payrollSettlements || {}).forEach((locationMonths) => {
    Object.values(locationMonths || {}).forEach((month) => {
      if (month) delete month[employeeId];
    });
  });
  pendingTeamRecoverySnapshot.employees = pendingTeamRecoverySnapshot.employees
    .filter((item) => item.id !== employeeId);
  hiddenGridEmployees.forEach((hidden) => hidden.delete(employeeId));
  if (activeAdminFichaEditId === employeeId) {
    activeAdminFichaEditId = null;
    adminFichaEditDraft = null;
    adminBaseScheduleEditDraft = null;
  }
  return true;
}

async function handleTeamMemberForm(event) {
  event.preventDefault();
  const isTest = document.querySelector('#teamMemberIsTest')?.checked === true;
  const label = document.querySelector('#teamMemberName').value.trim();
  const role = isTest ? 'Prueba' : document.querySelector('#teamMemberRole').value.trim();
  const area = isTest ? 'Prueba' : document.querySelector('#teamMemberArea').value;
  const locationId = normalizeLocationId(document.querySelector('#teamMemberLocation')?.value || activeLocationId);
  const activeFrom = document.querySelector('#teamMemberActiveFrom')?.value || toDateInput(new Date());
  const color = document.querySelector('#teamMemberColor').value || '#416877';
  if (!label || !role) return;

  const id = teamMemberId(label);
  const employee = {
    id,
    label,
    role,
    color,
    locationId,
    active: true,
    canLogin: !isTest,
    testEmployee: isTest,
    activeFrom,
  };
  const profile = { area, locationId };
  const baseSchedule = createBlankBaseSchedule();
  const persisted = await persistTeamMemberPayload(employee, profile, baseSchedule, {});
  if (!persisted) {
    alert('El alta no se completó porque Netlify no confirmó el guardado. Los datos siguen en el formulario para que puedas reintentar.');
    return;
  }

  state.employees.push(employee);
  if (!state.profiles) state.profiles = {};
  state.profiles[id] = profile;
  if (!state.baseSchedules) state.baseSchedules = {};
  state.baseSchedules[id] = baseSchedule;
  saveState({ shared: false });
  document.querySelector('#teamMemberForm').reset();
  document.querySelector('#teamMemberLocation').value = activeLocationId;
  document.querySelector('#teamMemberActiveFrom').value = toDateInput(new Date());
  document.querySelector('#teamMemberColor').value = '#416877';
  updateTeamMemberFormMode();
  populateSelectors();
  renderEmployeeChoiceButtons();
  render();
}

function renderPersonnelPanel() {
  const container = document.querySelector('#teamMemberList');
  if (!container) return;
  const today = toDateInput(new Date());
  const employees = getAllEmployees(true);
  const currentEmployees = employees.filter((employee) => isEmployeeActiveOnDate(employee, today));
  const upcomingEmployees = employees.filter((employee) => employee.active !== false && employee.activeFrom && employee.activeFrom > today);
  const formerEmployees = employees.filter((employee) =>
    employee.active === false && (!employee.inactiveFrom || employee.inactiveFrom <= today)
  );

  const renderEmployeeCard = (employee, group) => {
    const upcoming = group === 'upcoming';
    const former = group === 'former';
    const scheduledEnd = !former && employee.active === false && employee.inactiveFrom > today;
    const profile = getProfile(employee.id);
    const color = /^#[0-9a-f]{6}$/i.test(employee.color || '') ? employee.color : '#416877';
    return `
      <article class="event-item team-member-item${former ? ' is-inactive' : ''}">
        <div class="event-topline">
          <span><span class="legend-swatch" style="background:${color}"></span>${escapeHtml(employee.label)}</span>
          <span class="status-pill ${former ? 'status-rejected' : upcoming ? 'status-pending' : 'status-approved'}">
            ${employee.testEmployee ? 'Prueba' : former ? 'Baja' : upcoming ? 'Alta futura' : scheduledEnd ? 'Baja programada' : 'Activo'}
          </span>
        </div>
        <div class="event-meta">
          ${escapeHtml(employee.role)} · ${escapeHtml(profile.area || 'Sin área')}
          ${employee.activeFrom ? ` · alta ${formatHumanDate(employee.activeFrom)}` : ''}
          ${employee.inactiveFrom ? ` · baja ${formatHumanDate(employee.inactiveFrom)}` : ''}
        </div>
        <div class="team-member-edit-grid">
          <label>
            Rol
            <input type="text" value="${escapeHtml(employee.role)}" data-team-role="${employee.id}" maxlength="60" />
          </label>
          <label>
            Sucursal
            <select data-team-location="${employee.id}">
              <option value="barcelona"${normalizeLocationId(employee.locationId) === 'barcelona' ? ' selected' : ''}>Barcelona</option>
              <option value="madrid"${normalizeLocationId(employee.locationId) === 'madrid' ? ' selected' : ''}>Madrid</option>
            </select>
          </label>
          <label>
            Color en grilla
            <span class="team-color-control">
              <input type="color" value="${color}" data-team-color="${employee.id}" aria-label="Color de ${escapeHtml(employee.label)}" />
              <span>${color.toUpperCase()}</span>
            </span>
          </label>
        </div>
        <div class="event-actions">
          <button class="mini-button" type="button" data-save-team="${employee.id}">Guardar rol y color</button>
          <label class="team-end-date">Baja desde
            <input type="date" data-team-end-date="${employee.id}" value="${escapeHtml(employee.inactiveFrom || today)}" min="${escapeHtml(employee.activeFrom || '')}" />
          </label>
          <button class="mini-button danger" type="button" data-terminate-team="${employee.id}">
            ${former || scheduledEnd ? 'Actualizar baja' : 'Programar baja'}
          </button>
          ${former ? `<button class="mini-button" type="button" data-reactivate-team="${employee.id}">Reactivar desde hoy</button>` : ''}
        </div>
      </article>`;
  };

  container.innerHTML = `
    <section class="personnel-group">
      <h4>Personal activo</h4>
      ${currentEmployees.length ? currentEmployees.map((employee) => renderEmployeeCard(employee, 'current')).join('') : '<div class="empty-state">Sin empleados activos.</div>'}
    </section>
    ${upcomingEmployees.length ? `
      <section class="personnel-group">
        <h4>Próximas altas</h4>
        ${upcomingEmployees.map((employee) => renderEmployeeCard(employee, 'upcoming')).join('')}
      </section>` : ''}
    <section class="personnel-group personnel-former">
      <h4>Empleados dados de baja</h4>
      ${formerEmployees.length ? formerEmployees.map((employee) => renderEmployeeCard(employee, 'former')).join('') : '<div class="empty-state">Todavía no hay empleados dados de baja.</div>'}
    </section>`;

  container.querySelectorAll('[data-team-color]').forEach((input) => {
    input.addEventListener('input', () => {
      const value = input.closest('.team-color-control')?.querySelector('span');
      if (value) value.textContent = input.value.toUpperCase();
    });
  });

  container.querySelectorAll('[data-save-team]').forEach((button) => {
    button.addEventListener('click', async () => {
      const id = button.dataset.saveTeam;
      const employee = state.employees.find((item) => item.id === id);
      const roleInput = container.querySelector(`[data-team-role="${id}"]`);
      const locationInput = container.querySelector(`[data-team-location="${id}"]`);
      const colorInput = container.querySelector(`[data-team-color="${id}"]`);
      if (!employee || !roleInput || !colorInput || !locationInput) return;

      const role = roleInput.value.trim();
      if (!role) {
        alert('El rol no puede quedar vacío.');
        roleInput.focus();
        return;
      }

      const previousEmployee = structuredClone(employee);
      const previousProfile = state.profiles?.[id] ? structuredClone(state.profiles[id]) : null;
      employee.role = role;
      employee.color = colorInput.value;
      employee.locationId = normalizeLocationId(locationInput.value);
      state.profiles[id] = { ...(state.profiles[id] || {}), locationId: employee.locationId };
      if (!await persistTeamMemberNow(id)) {
        Object.assign(employee, previousEmployee);
        if (previousProfile) state.profiles[id] = previousProfile;
        else delete state.profiles[id];
        alert('El cambio no se aplicó porque Netlify no confirmó el guardado.');
        renderPersonnelPanel();
        return;
      }
      saveState({ shared: false });
      populateSelectors();
      renderEmployeeChoiceButtons();
      render();
    });
  });

  container.querySelectorAll('[data-terminate-team]').forEach((button) => {
    button.addEventListener('click', async () => {
      const employee = state.employees.find((item) => item.id === button.dataset.terminateTeam);
      if (!employee) return;
      const inactiveFrom = container.querySelector(`[data-team-end-date="${employee.id}"]`)?.value;
      if (!inactiveFrom) return alert('Elegí la fecha desde la cual se dará de baja.');
      if (employee.activeFrom && inactiveFrom < employee.activeFrom) {
        return alert('La baja no puede ser anterior a la fecha de alta.');
      }
      const actionLabel = employee.inactiveFrom ? 'Actualizar' : 'Programar';
      if (!confirm(`¿${actionLabel} la baja de ${employee.label} desde ${formatHumanDate(inactiveFrom)}? Su historial se conservará.`)) return;
      const previousEmployee = structuredClone(employee);
      employee.active = false;
      employee.inactiveFrom = inactiveFrom;
      if (!await persistTeamMemberNow(employee.id)) {
        Object.assign(employee, previousEmployee);
        alert('La baja no se aplicó porque Netlify no confirmó el guardado.');
        renderPersonnelPanel();
        return;
      }
      saveState({ shared: false });
      populateSelectors();
      renderEmployeeChoiceButtons();
      render();
    });
  });

  container.querySelectorAll('[data-reactivate-team]').forEach((button) => {
    button.addEventListener('click', async () => {
      const employee = state.employees.find((item) => item.id === button.dataset.reactivateTeam);
      if (!employee) return;
      if (confirm(`¿Reactivar a ${employee.label} desde hoy?`)) {
        const previousEmployee = structuredClone(employee);
        employee.active = true;
        employee.activeFrom = toDateInput(new Date());
        employee.inactiveFrom = null;
        if (!await persistTeamMemberNow(employee.id)) {
          Object.assign(employee, previousEmployee);
          alert('La reactivación no se aplicó porque Netlify no confirmó el guardado.');
          renderPersonnelPanel();
          return;
        }
        saveState({ shared: false });
        populateSelectors();
        renderEmployeeChoiceButtons();
        render();
      }
    });
  });
}

function getEmployeeHoursForMonth(employeeId, monthDate) {
  const monthKey = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, '0')}`;
  const punches = getLocationPunches()
    .filter((p) => p.employeeId === employeeId && p.date.startsWith(monthKey))
    .slice()
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  let total = 0;
  const open = new Map();
  punches.forEach((p) => {
    if (p.type === 'in') { open.set(p.date, p); }
    else if (p.type === 'out' && open.has(p.date)) {
      const ms = new Date(p.timestamp) - new Date(open.get(p.date).timestamp);
      if (ms > 0) total += ms / 36e5;
      open.delete(p.date);
    }
  });
  return total;
}

function getEmployeeScheduledHoursForMonth(employeeId, monthDate, allowedDates = null) {
  return getMonthDays(monthDate).reduce((total, date) => {
    const dateKey = toDateInput(date);
    if (allowedDates && !allowedDates.has(dateKey)) return total;
    return total + getShiftsForDate(dateKey)
      .filter((shift) => shift.employeeId === employeeId)
      .reduce((dayTotal, shift) => dayTotal + Math.max(0, shift.end - shift.start), 0);
  }, 0);
}

function getEmployeeHolidayHoursForMonth(employeeId, monthDate, holidayDates) {
  // holidayDates: Set of 'YYYY-MM-DD' strings
  if (!holidayDates || !holidayDates.size) return 0;
  const monthKey = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, '0')}`;
  const punches = getLocationPunches()
    .filter((p) => p.employeeId === employeeId && p.date.startsWith(monthKey) && holidayDates.has(p.date))
    .slice()
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  let total = 0;
  const open = new Map();
  punches.forEach((p) => {
    if (p.type === 'in') { open.set(p.date, p); }
    else if (p.type === 'out' && open.has(p.date)) {
      const ms = new Date(p.timestamp) - new Date(open.get(p.date).timestamp);
      if (ms > 0) total += ms / 36e5;
      open.delete(p.date);
    }
  });
  return total;
}

function renderContratosPanelLegacy() {
  const container = document.getElementById('contratosPanel');
  if (!container) return;

  const year  = finActiveMonth.getFullYear();
  const month = finActiveMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthFactor = daysInMonth / 7; // Hs contratadas/mes = Hs/sem ÷ 7 × días del mes
  const monthKey    = `${year}-${String(month + 1).padStart(2, '0')}`;

  // Feriados del mes (para calcular Hs/feriados)
  const holidayDates = new Set(
    (state.settings.holidays || [])
      .filter((h) => h.date.startsWith(monthKey))
      .map((h) => h.date)
  );

  const rows = getEmployees().map((emp) => {
    const c = state.contracts[emp.id] || {};
    const hpw  = c.hoursPerWeek       ?? 40;
    const rate = c.hourlyRate         ?? 0;
    const overtimeRate = c.overtimeRate ?? (rate * (c.overtimeMultiplier ?? 1.25));
    const holidayRate = c.holidayRate ?? 0;

    const contracted   = hpw * monthFactor;
    const real         = getEmployeeHoursForMonth(emp.id, finActiveMonth);
    const importeReal  = real * rate; // € totales por las horas trabajadas
    const diff         = real - contracted;
    const otHours      = Math.max(0, diff);
    const holHours     = getEmployeeHolidayHoursForMonth(emp.id, finActiveMonth, holidayDates);
    const regularCost  = Math.min(real, contracted) * rate;
    const otCost       = otHours * overtimeRate;
    const holCost      = holHours * holidayRate;
    const estimatedTotal = regularCost + otCost + holCost;

    const diffClass = diff > 0.05 ? 'horas-over' : diff < -0.05 ? 'horas-under' : '';
    const diffStr   = diff > 0.05 ? `+${diff.toFixed(1)} h` : diff < -0.05 ? `${diff.toFixed(1)} h` : '=';

    return `<tr>
      <td class="contratos-name">
        <span class="contratos-dot" style="background:${emp.color}"></span>${emp.label}
      </td>
      <td><input class="contratos-input" type="number" min="0" max="60" step="0.5"
        value="${hpw}" data-contract="${emp.id}" data-field="hoursPerWeek" /></td>
      <td><input class="contratos-input" type="number" min="0" step="0.01"
        value="${rate}" data-contract="${emp.id}" data-field="hourlyRate" /></td>
      <td><input class="contratos-input" type="number" min="0" step="0.01"
        value="${overtimeRate}" data-contract="${emp.id}" data-field="overtimeRate" /></td>
      <td><input class="contratos-input" type="number" min="0" step="0.01"
        value="${holidayRate}" data-contract="${emp.id}" data-field="holidayRate" /></td>
      <td class="fin-cell-num">${contracted.toFixed(1)} h</td>
      <td class="fin-cell-num">${real > 0 ? real.toFixed(1) + ' h' : '—'}</td>
      <td class="fin-cell-num">${real > 0 && rate > 0 ? formatEur(importeReal) : '—'}</td>
      <td class="fin-cell-num ${diffClass}">${real > 0 ? diffStr : '—'}</td>
      <td class="fin-cell-num">${otHours > 0.05 ? otHours.toFixed(1) + ' h' : '—'}</td>
      <td class="fin-cell-num">${otHours > 0.05 && rate > 0 ? formatEur(otCost) : otHours > 0.05 ? '<span class="form-note">sin tarifa</span>' : '—'}</td>
      <td class="fin-cell-num">${holHours > 0.05 ? holHours.toFixed(1) + ' h' : '—'}</td>
    </tr>`;
  }).join('');

  const liquidationRows = liquidationData.map(({ employee, total }) => {
    const settlement = monthSettlements[employee.id] || {};
    const payroll = Number(settlement.payroll || 0);
    const advance = Number(settlement.advance || 0);
    const payable = total - payroll - advance;
    return `<tr>
      <td class="contratos-name"><span class="contratos-dot" style="background:${employee.color}"></span>${escapeHtml(employee.label)}</td>
      <td class="fin-cell-num"><strong>${formatEur(total)}</strong></td>
      <td class="fin-cell-num"><input class="settlement-input" type="number" min="0" step="0.01" value="${payroll || ''}" placeholder="0,00" data-settlement="${employee.id}" data-settlement-field="payroll" /></td>
      <td class="fin-cell-num"><input class="settlement-input" type="number" min="0" step="0.01" value="${advance || ''}" placeholder="0,00" data-settlement="${employee.id}" data-settlement-field="advance" /></td>
      <td class="fin-cell-num ${payable < 0 ? 'fin-cell-negative' : 'fin-cell-positive'}"><strong>${formatEur(payable)}</strong></td>
    </tr>`;
  }).join('');
  const liquidationTotals = liquidationData.reduce((totals, { employee, total }) => {
    const settlement = monthSettlements[employee.id] || {};
    totals.estimated += total;
    totals.payroll += Number(settlement.payroll || 0);
    totals.advance += Number(settlement.advance || 0);
    return totals;
  }, { estimated: 0, payroll: 0, advance: 0 });
  const totalPayable = liquidationTotals.estimated - liquidationTotals.payroll - liquidationTotals.advance;

  container.innerHTML = `
    <div class="contratos-header">
      <h3>Horas &amp; Contratos · ${MONTH_NAMES[month]} ${year}</h3>
      <p class="form-note">Editá las columnas verdes directamente. Las horas reales y feriados vienen del módulo de fichaje.</p>
    </div>
    <div class="fin-table-wrap" style="overflow-x:auto">
      <table class="fin-table contratos-table">
        <thead>
          <tr>
            <th>Empleado</th>
            <th class="contratos-editable">Hs / semana</th>
            <th class="contratos-editable">€ / hora</th>
            <th class="contratos-editable">Mult. extras</th>
            <th class="fin-cell-num">Contratadas</th>
            <th class="fin-cell-num">Hs reales</th>
            <th class="fin-cell-num">Hs / €</th>
            <th class="fin-cell-num">Diferencia</th>
            <th class="fin-cell-num">Hs extras</th>
            <th class="fin-cell-num">Costo extras</th>
            <th class="fin-cell-num">Hs feriados</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="form-note" style="margin-top:12px">
      Contratadas = (Hs/sem ÷ 7) × días del mes.
      <strong>Hs/€</strong> = horas reales × €/hora.
      <strong>Extras</strong> = max(0, reales − contratadas). Costo extras = Hs extras × €/h × multiplicador.
      <strong>Feriados</strong> = horas trabajadas en días festivos del mes (${holidayDates.size} este mes).
    </p>`;

  // Save contract settings on change (after user leaves the field)
  container.querySelectorAll('.contratos-input').forEach((input) => {
    input.addEventListener('change', () => saveContractInput(input));
  });
}

function normalizedContractValues(contract = {}) {
  const hourlyRate = Number(contract.hourlyRate ?? 0);
  const overtimeMultiplier = Number(contract.overtimeMultiplier ?? 1.25);
  return {
    hoursPerWeek: Number(contract.hoursPerWeek ?? 40),
    hourlyRate,
    overtimeRate: Number(contract.overtimeRate ?? hourlyRate * overtimeMultiplier),
    holidayRate: Number(contract.holidayRate ?? 0),
    overtimeMultiplier,
    extraHours: Number(contract.extraHours ?? 0),
    extraHourlyRate: Number(contract.extraHourlyRate ?? 0),
    payrollMonthlyHours: contract.payrollMonthlyHours == null || contract.payrollMonthlyHours === ''
      ? null : Number(contract.payrollMonthlyHours),
    payrollMonthlyHoursProvisional: contract.payrollMonthlyHoursProvisional === true,
  };
}

const PAYROLL_NEW_FORMULA_FROM = '2026-10';

function resolvePayrollMonthlyHours(history, employeeId, monthKey) {
  const months = history?.months || {};
  const exact = months[monthKey]?.[employeeId];
  if (exact?.payrollMonthlyHours != null && exact.payrollMonthlyHours !== '') {
    return { hours: Number(exact.payrollMonthlyHours), provisional: exact.payrollMonthlyHoursProvisional === true, sourceMonth: monthKey };
  }
  const priorMonth = Object.keys(months)
    .filter((key) => key >= PAYROLL_NEW_FORMULA_FROM && key < monthKey
      && months[key]?.[employeeId]?.payrollMonthlyHours != null
      && months[key][employeeId].payrollMonthlyHours !== '')
    .sort().at(-1);
  return priorMonth
    ? { hours: Number(months[priorMonth][employeeId].payrollMonthlyHours), provisional: true, sourceMonth: priorMonth }
    : { hours: null, provisional: false, sourceMonth: null };
}

function calculateMonthlyPayroll(contract, plannedHours, holidayHours) {
  const cents = (value) => Math.round((value + Math.abs(value) * Number.EPSILON) * 100) / 100;
  const payrollHours = contract.payrollMonthlyHours;
  const complete = payrollHours != null && Number.isFinite(Number(payrollHours));
  const difference = complete ? plannedHours - Number(payrollHours) : null;
  const hoursB = complete ? Math.max(0, difference) : null;
  const costA = complete ? cents(Number(payrollHours) * Number(contract.hourlyRate ?? 0)) : null;
  const costB = complete ? cents(hoursB * Number(contract.overtimeRate ?? 0)) : null;
  const costExtra = cents(Number(contract.extraHours ?? 0) * Number(contract.extraHourlyRate ?? 0));
  const costHoliday = cents(holidayHours * Number(contract.holidayRate ?? 0));
  return { complete, difference, hoursB, costA, costB, costExtra, costHoliday,
    total: complete ? cents(costA + costB + costExtra + costHoliday) : null };
}

function localContractHistory(monthKey = monthInputValue(new Date())) {
  return state.contractHistory?.baselineMonth ? state.contractHistory : {
    baselineMonth: monthKey,
    baseline: Object.fromEntries(
      Object.entries(state.contracts || {}).map(([id, contract]) => [id, normalizedContractValues(contract)])
    ),
    months: {},
  };
}

async function initializeContractHistoryOnServer() {
  const result = await sendSharedMutation('/api/contract-history', {
    action: 'initialize', month: monthInputValue(new Date()), currentMonth: monthInputValue(new Date()),
  }, 'No se pudo iniciar el historial de contratos en Netlify.');
  if (!result.ok || !result.payload?.history) return false;
  state.contractHistory = result.payload.history;
  saveLocalStateSnapshot();
  return true;
}

function getContractForMonth(employeeId, monthDate) {
  const monthKey = monthInputValue(monthDate);
  const history = state.contractHistory;
  const fallback = normalizedContractValues(state.contracts?.[employeeId] || {});
  const attachPayrollHours = (view) => {
    if (monthKey < PAYROLL_NEW_FORMULA_FROM) return view;
    const payroll = resolvePayrollMonthlyHours(history, employeeId, monthKey);
    return { ...view, payrollProvisional: payroll.provisional, payrollSourceMonth: payroll.sourceMonth,
      contract: { ...view.contract, payrollMonthlyHours: payroll.hours, payrollMonthlyHoursProvisional: payroll.provisional } };
  };
  if (!history?.baselineMonth) {
    return attachPayrollHours({ contract: fallback, provisional: monthKey < monthInputValue(new Date()), verified: false });
  }
  const exact = history.months?.[monthKey]?.[employeeId];
  // Nunca tomar la tarifa actual como reemplazo de una referencia histórica
  // ausente: hacerlo movería silenciosamente meses anteriores.
  const baseline = normalizedContractValues(history.baseline?.[employeeId] || {});
  if (monthKey < history.baselineMonth) {
    return attachPayrollHours({
      contract: normalizedContractValues(exact || baseline),
      provisional: exact?.verified !== true,
      verified: exact?.verified === true,
    });
  }
  if (exact) return attachPayrollHours({ contract: normalizedContractValues(exact), provisional: false, verified: true });
  const latestMonth = Object.keys(history.months || {})
    .filter((key) => key >= history.baselineMonth && key <= monthKey && history.months[key]?.[employeeId])
    .sort().at(-1);
  const inherited = latestMonth ? history.months[latestMonth][employeeId] : baseline;
  return attachPayrollHours({
    contract: { ...normalizedContractValues(inherited), extraHours: 0 },
    provisional: false,
    verified: true,
  });
}

function applyLocalContractHistoryMutation(body) {
  const history = localContractHistory();
  const existing = history.months?.[body.month]?.[body.employeeId] || {};
  const contract = body.action === 'verify'
    ? {
        ...getContractForMonth(body.employeeId, new Date(`${body.month}-01T12:00:00`)).contract,
        verified: true,
      }
    : {
        ...normalizedContractValues(body.contract),
        verified: body.month >= history.baselineMonth || existing.verified === true,
      };
  state.contractHistory = {
    ...history,
    months: {
      ...(history.months || {}),
      [body.month]: { ...(history.months?.[body.month] || {}), [body.employeeId]: contract },
    },
  };
  return contract;
}

async function saveContractMonthMutation(body) {
  const result = await sendSharedMutation(
    '/api/contract-history', { ...body, currentMonth: monthInputValue(new Date()) },
    'No se pudo guardar el contrato mensual en Netlify.'
  );
  if (!result.ok) return result;
  const saved = result.local
    ? applyLocalContractHistoryMutation(body)
    : result.payload?.contract;
  if (!saved) return { ok: false, error: 'Netlify no confirmó el contrato mensual.' };
  if (!result.local) state.contractHistory = result.payload.history;
  if (body.month === monthInputValue(new Date())) {
    state.contracts = {
      ...(state.contracts || {}),
      [body.employeeId]: { ...(state.contracts?.[body.employeeId] || {}), ...normalizedContractValues(saved) },
    };
  }
  saveState({ shared: false });
  return result;
}

async function saveContractInput(input) {
  const employeeId = input.dataset.contract;
  const field = input.dataset.field;
  const month = input.dataset.contractMonth || monthInputValue(contratosActiveMonth);
  const amount = field === 'payrollMonthlyHours' && input.value.trim() === '' ? null : Number(input.value);
  if (amount !== null && (!Number.isFinite(amount) || amount < 0)) {
    alert('Ingresá un número válido, igual o mayor que cero.');
    renderContratosPanel();
    return;
  }
  const monthDate = new Date(`${month}-01T12:00:00`);
  const previous = getContractForMonth(employeeId, monthDate).contract;
  // Cada escritura envía la fila completa. Evitamos que una segunda edición
  // parta de una versión vieja y pise la primera mientras Netlify responde.
  document.querySelectorAll('#contratosPanel .contratos-input, #contratosPanel .contratos-month-controls button, #contratosPanel [data-contratos-month], #contratosPanel [data-verify-contract], #contratosPanel [data-confirm-payroll]')
    .forEach((control) => { control.disabled = true; });
  const result = await saveContractMonthMutation({
    action: 'upsert', month, employeeId, locationId: activeLocationId,
    contract: { ...previous, [field]: amount,
      ...(field === 'payrollMonthlyHours' ? { payrollMonthlyHoursProvisional: false } : {}) },
  });
  if (!result.ok) alert(`${result.error || 'Netlify no confirmó el contrato.'} Volvé a intentarlo.`);
  renderContratosPanel();
}

async function verifyHistoricalContract(employeeId, month) {
  const result = await saveContractMonthMutation({
    action: 'verify', month, employeeId, locationId: activeLocationId,
  });
  if (!result.ok) alert(`${result.error || 'Netlify no confirmó la revisión.'} Volvé a intentarlo.`);
  renderContratosPanel();
}

function getModernPayrollRows(monthDate, locationId = activeLocationId) {
  const monthKey = monthInputValue(monthDate);
  const start = `${monthKey}-01`;
  const end = toDateInput(new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0));
  const holidays = new Set((getLocationSettings(locationId).holidays || [])
    .filter((holiday) => holiday.date.startsWith(monthKey)).map((holiday) => holiday.date));
  return getAllEmployees(true)
    .filter((employee) => normalizeLocationId(employee.locationId) === normalizeLocationId(locationId))
    .filter((employee) => !employee.system && employee.testEmployee !== true
      && (!employee.activeFrom || employee.activeFrom <= end)
      && (!employee.inactiveFrom || employee.inactiveFrom > start))
    .map((employee) => {
      const view = getContractForMonth(employee.id, monthDate);
      let planned = 0;
      let holidayHours = 0;
      getMonthDays(monthDate).forEach((date) => {
        const dateKey = toDateInput(date);
        const hours = getShiftsForDate(dateKey, locationId)
          .filter((shift) => shift.employeeId === employee.id)
          .reduce((sum, shift) => sum + Math.max(0, shift.end - shift.start), 0);
        planned += hours;
        if (holidays.has(dateKey)) holidayHours += hours;
      });
      const punches = getLocationPunches(locationId).filter((p) => p.employeeId === employee.id && p.date.startsWith(monthKey))
        .slice().sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
      const openPunches = new Map();
      let punched = 0;
      let pairedPunches = 0;
      let incompletePunches = false;
      punches.forEach((punch) => {
        if (punch.type === 'in') {
          if (openPunches.has(punch.date)) incompletePunches = true;
          openPunches.set(punch.date, punch);
        } else if (punch.type === 'out') {
          const startPunch = openPunches.get(punch.date);
          if (!startPunch) { incompletePunches = true; return; }
          const elapsed = new Date(punch.timestamp) - new Date(startPunch.timestamp);
          if (elapsed > 0) { punched += elapsed / 36e5; pairedPunches += 1; }
          else incompletePunches = true;
          openPunches.delete(punch.date);
        }
      });
      if (openPunches.size) incompletePunches = true;
      return { employee, view, contract: view.contract, planned, punched, pairedPunches, incompletePunches, holidayHours,
        costs: calculateMonthlyPayroll(view.contract, planned, holidayHours) };
    });
}

function renderPayrollPrint(monthDate, rows, locationId = activeLocationId) {
  const amount = (value) => value == null ? 'Pendiente' : formatEur(value);
  const hour = (value) => value == null ? 'Pendiente' : formatHours(value);
  return `<article class="payroll-print">
    <header><strong>ÖSS Kaffe · Horas y contratos</strong><span>${escapeHtml(getLocation(locationId).label)} · ${MONTH_NAMES[monthDate.getMonth()]} ${monthDate.getFullYear()}</span></header>
    <p>Horas de grilla y fichajes informativos. Extra y feriado son adicionales. Importes provisionales deben revisarse.</p>
    <table><thead><tr><th>Empleado</th><th>Contrato</th><th>Nómina A</th><th>Horas B</th><th>Extra</th><th>Feriado</th><th>Horas</th><th>Total</th></tr></thead><tbody>
    ${rows.map(({ employee, view, contract, planned, punched, pairedPunches, incompletePunches, holidayHours, costs }) => `<tr>
      <td><strong>${escapeHtml(employee.label)}</strong>${view.provisional || view.payrollProvisional ? '<br>Provisional' : ''}</td>
      <td>${hour(contract.hoursPerWeek)}/sem<br>Nómina: ${hour(contract.payrollMonthlyHours)}</td>
      <td>${amount(contract.hourlyRate)}/h<br>Subtotal: ${amount(costs.costA)}</td>
      <td>${amount(contract.overtimeRate)}/h · ${hour(costs.hoursB)}<br>Subtotal: ${amount(costs.costB)}<br>Dif.: ${hour(costs.difference)}</td>
      <td>${amount(contract.extraHourlyRate)}/h · ${hour(contract.extraHours)}<br>Subtotal: ${amount(costs.costExtra)}</td>
      <td>${amount(contract.holidayRate)}/h · ${hour(holidayHours)}<br>Subtotal: ${amount(costs.costHoliday)}</td>
      <td>Grilla: ${hour(planned)}<br>Fichadas: ${pairedPunches ? hour(punched) : '—'}${incompletePunches ? '<br>Fichajes incompletos' : ''}</td>
      <td><strong>${amount(costs.total)}</strong></td></tr>`).join('') || '<tr><td colspan="8">Sin empleados en este mes.</td></tr>'}
    </tbody></table>
  </article>`;
}

function printPayrollMarkup(monthDate, markup, locationId = activeLocationId) {
  const originalTitle = document.title;
  const pageStyle = document.createElement('style');
  pageStyle.textContent = '@page { size: A4 landscape; margin: 8mm; }';
  document.head.appendChild(pageStyle);
  els.printGridRoot.innerHTML = markup;
  els.printGridRoot.setAttribute('aria-hidden', 'false');
  document.body.classList.add('print-grid-export');
  document.title = `OSS-contratos-${getLocation(locationId).label}-${monthInputValue(monthDate)}`;
  try { window.print(); } finally {
    document.title = originalTitle;
    document.body.classList.remove('print-grid-export');
    els.printGridRoot.setAttribute('aria-hidden', 'true');
    els.printGridRoot.innerHTML = '';
    pageStyle.remove();
  }
}

function printPayrollReport(monthDate, rows, locationId = activeLocationId) {
  printPayrollMarkup(monthDate, renderPayrollPrint(monthDate, rows, locationId), locationId);
}

function printHistoricalPayrollReport(container, monthDate, locationId = activeLocationId) {
  const table = container.querySelector('.contratos-table')?.cloneNode(true);
  if (!table) return;
  table.querySelectorAll('input').forEach((field) => field.replaceWith(document.createTextNode(field.value || '0')));
  table.querySelectorAll('button').forEach((button) => button.remove());
  const markup = `<article class="payroll-print payroll-print-historical"><header><strong>ÖSS Kaffe · Horas y contratos</strong>
    <span>${escapeHtml(getLocation(locationId).label)} · ${MONTH_NAMES[monthDate.getMonth()]} ${monthDate.getFullYear()}</span></header>
    <p>Liquidación histórica con la fórmula anterior a octubre de 2026. Revisar los datos provisionales.</p>${table.outerHTML}</article>`;
  printPayrollMarkup(monthDate, markup, locationId);
}

function renderModernContratosPanel(container, monthDate) {
  const monthKey = monthInputValue(monthDate);
  const locationId = activeLocationId;
  const rows = getModernPayrollRows(monthDate, locationId);
  const settlements = state.payrollSettlements?.[locationId]?.[monthKey] || {};
  const amount = (value) => value == null ? 'Pendiente' : formatEur(value);
  const hour = (value) => value == null ? 'Pendiente' : formatHours(value);
  const input = (employee, field, value, label, options = '') => `<label class="payroll-input-label"><span>${label}</span><input class="contratos-input" type="number" min="0" ${options} value="${value == null ? '' : value}" data-contract="${employee.id}" data-contract-month="${monthKey}" data-field="${field}" aria-label="${label} de ${escapeHtml(employee.label)}" /></label>`;
  const rowHtml = rows.map(({ employee, view, contract, planned, punched, pairedPunches, incompletePunches, holidayHours, costs }) => {
    const status = view.provisional || view.payrollProvisional;
    return `<article class="payroll-row">
      <div class="payroll-name"><span class="contratos-dot" style="background:${employee.color}"></span><strong>${escapeHtml(employee.label)}</strong>
        ${view.provisional ? `<small class="contract-provisional">Tarifas provisionales</small><button class="mini-button" type="button" data-verify-contract="${employee.id}" data-verify-month="${monthKey}">Confirmar tarifas</button>` : ''}
        ${view.payrollProvisional ? `<small class="contract-provisional">Hs nómina provisionales</small><button class="mini-button" type="button" data-confirm-payroll="${employee.id}">Confirmar horas</button>` : ''}</div>
      <div class="payroll-group" data-label="Contrato">${input(employee, 'hoursPerWeek', contract.hoursPerWeek, 'Hs/semana', 'max="168" step="0.5"')}${input(employee, 'payrollMonthlyHours', contract.payrollMonthlyHours, 'Hs/mes nómina', 'max="744" step="0.01"')}</div>
      <div class="payroll-group" data-label="Nómina A">${input(employee, 'hourlyRate', contract.hourlyRate, '€/hora A', 'step="0.01"')}<small>Subtotal</small><strong>${amount(costs.costA)}</strong></div>
      <div class="payroll-group" data-label="Horas B">${input(employee, 'overtimeRate', contract.overtimeRate, '€/hora B', 'step="0.01"')}<small>Hs B: ${hour(costs.hoursB)}</small><small>Dif.: ${hour(costs.difference)}</small><strong>${amount(costs.costB)}</strong></div>
      <div class="payroll-group" data-label="Hora extra">${input(employee, 'extraHourlyRate', contract.extraHourlyRate, '€/h extra', 'step="0.01"')}${input(employee, 'extraHours', contract.extraHours, 'Hs extra', 'max="744" step="0.01"')}<strong>${amount(costs.costExtra)}</strong></div>
      <div class="payroll-group" data-label="Feriado">${input(employee, 'holidayRate', contract.holidayRate, '€/h feriado', 'step="0.01"')}<small>Hs: ${hour(holidayHours)}</small><strong>${amount(costs.costHoliday)}</strong></div>
      <div class="payroll-group" data-label="Horas"> <small>Grilla</small><strong>${hour(planned)}</strong><small>Fichadas</small><strong>${pairedPunches ? hour(punched) : '—'}</strong>${incompletePunches ? '<small class="contract-provisional">Fichajes incompletos</small>' : ''}</div>
      <div class="payroll-total" data-label="Total"><strong>${amount(costs.total)}</strong>${status ? '<small class="contract-provisional">Provisional</small>' : ''}</div>
    </article>`;
  }).join('');
  const missing = rows.filter((row) => !row.costs.complete).length;
  const provisional = rows.filter((row) => row.view.provisional || row.view.payrollProvisional).length;
  const estimated = rows.reduce((sum, row) => sum + (row.costs.total ?? 0), 0);
  let totalPayroll = 0;
  let totalAdvance = 0;
  const paymentRows = rows.map(({ employee, view, costs }) => {
    const settlement = settlements[employee.id] || {};
    const payroll = Math.max(0, Number(settlement.payroll || 0));
    const advance = Math.max(0, Number(settlement.advance || 0));
    totalPayroll += payroll; totalAdvance += advance;
    const payable = costs.total == null ? null : costs.total - payroll - advance;
    return `<tr><td data-label="Empleado">${escapeHtml(employee.label)}</td><td data-label="Liquidación">${amount(costs.total)}${view.provisional || view.payrollProvisional ? ' · provisional' : ''}</td>
      <td data-label="Nómina"><input class="settlement-input" type="number" min="0" step="0.01" value="${payroll}" data-settlement="${employee.id}" data-settlement-field="payroll" aria-label="Nómina de ${escapeHtml(employee.label)}"></td>
      <td data-label="Adelanto"><input class="settlement-input" type="number" min="0" step="0.01" value="${advance}" data-settlement="${employee.id}" data-settlement-field="advance" aria-label="Adelanto de ${escapeHtml(employee.label)}"></td>
      <td data-label="Abonar"><strong>${amount(payable)}</strong></td></tr>`;
  }).join('');
  container.innerHTML = `<div class="contratos-header"><div><h3>Horas &amp; Contratos · ${MONTH_NAMES[monthDate.getMonth()]} ${monthDate.getFullYear()}</h3>
    <p class="form-note">Las horas de nómina se ingresan por mes. Las fichadas son informativas; extra y feriado son adicionales.</p>
    ${missing ? `<p class="contract-history-note">${missing} empleado(s) sin horas de nómina: la liquidación queda pendiente.</p>` : ''}
    ${provisional ? `<p class="contract-history-note">${provisional} empleado(s) con datos provisionales. Revisalos antes de liquidar.</p>` : ''}</div>
    <div class="contratos-month-controls"><button class="icon-button" type="button" data-contratos-prev aria-label="Mes anterior">&#8249;</button>
    <input type="month" data-contratos-month value="${monthKey}" aria-label="Mes de horas y contratos"><button class="icon-button" type="button" data-contratos-next aria-label="Mes siguiente">&#8250;</button>
    <button class="mini-button" type="button" data-payroll-pdf>PDF mensual</button></div></div>
    <div class="payroll-table"><div class="payroll-header" aria-hidden="true"><span>Empleado</span><span>Contrato</span><span>Nómina A</span><span>Horas B</span><span>Extra</span><span>Feriado</span><span>Horas</span><span>Total</span></div>
    ${rowHtml || '<p class="empty-state">No hay empleados de esta tienda en el mes seleccionado.</p>'}</div>
    <p class="payroll-note">HS B = máximo entre 0 y (horas de grilla − horas de nómina). Diferencia = grilla − nómina. Total = A + B + adicionales extra y feriado.</p>
    <section class="settlement-panel"><div class="contratos-header"><h3>Pagos a realizar · ${MONTH_NAMES[monthDate.getMonth()]} ${monthDate.getFullYear()}</h3>
    <p class="form-note">Abonar = liquidación estimada − nómina − adelanto.</p></div>
    <div class="payroll-payments"><table class="fin-table settlement-table"><thead><tr><th>Empleado</th><th>Liquidación est.</th><th>Nómina</th><th>Adelanto</th><th>Abonar</th></tr></thead>
    <tbody>${paymentRows}</tbody><tfoot><tr><th>Total</th><td data-label="Liquidación">${missing ? 'Pendiente' : `${amount(estimated)}${provisional ? ' · provisional' : ''}`}</td><td data-label="Nómina">${amount(totalPayroll)}</td><td data-label="Adelanto">${amount(totalAdvance)}</td><td data-label="Abonar">${missing ? 'Pendiente' : `${amount(estimated - totalPayroll - totalAdvance)}${provisional ? ' · provisional' : ''}`}</td></tr></tfoot></table></div></section>`;

  container.querySelectorAll('.contratos-input').forEach((field) => field.addEventListener('change', () => saveContractInput(field)));
  container.querySelectorAll('[data-verify-contract]').forEach((button) => button.addEventListener('click', () => verifyHistoricalContract(button.dataset.verifyContract, monthKey)));
  container.querySelectorAll('[data-confirm-payroll]').forEach((button) => button.addEventListener('click', async () => {
    const employeeId = button.dataset.confirmPayroll;
    const contract = getContractForMonth(employeeId, monthDate).contract;
    container.querySelectorAll('.contratos-input, .contratos-month-controls button, [data-contratos-month], [data-confirm-payroll], [data-verify-contract]')
      .forEach((control) => { control.disabled = true; });
    const result = await saveContractMonthMutation({ action: 'upsert', month: monthKey, employeeId, locationId,
      contract: { ...contract, payrollMonthlyHoursProvisional: false } });
    if (!result.ok) alert(`${result.error || 'Netlify no confirmó las horas.'} Volvé a intentarlo.`);
    renderContratosPanel();
  }));
  container.querySelector('[data-contratos-prev]').addEventListener('click', () => { contratosActiveMonth = addMonths(monthDate, -1); renderContratosPanel(); });
  container.querySelector('[data-contratos-next]').addEventListener('click', () => { contratosActiveMonth = addMonths(monthDate, 1); renderContratosPanel(); });
  container.querySelector('[data-contratos-month]').addEventListener('change', (event) => {
    if (!event.target.value) return;
    const [year, month] = event.target.value.split('-').map(Number);
    contratosActiveMonth = new Date(year, month - 1, 1); renderContratosPanel();
  });
  container.querySelector('[data-payroll-pdf]').addEventListener('click', () => printPayrollReport(monthDate, rows, locationId));
  container.querySelectorAll('.settlement-input').forEach((field) => field.addEventListener('change', () => {
    const employeeId = field.dataset.settlement;
    state.payrollSettlements ||= {};
    state.payrollSettlements[locationId] ||= {};
    state.payrollSettlements[locationId][monthKey] ||= {};
    state.payrollSettlements[locationId][monthKey][employeeId] ||= {};
    state.payrollSettlements[locationId][monthKey][employeeId][field.dataset.settlementField] = Math.max(0, Number(field.value) || 0);
    saveState(); renderContratosPanel();
  }));
}

function renderContratosPanel() {
  const container = document.getElementById('contratosPanel');
  if (!container || appRole === 'visitor') return;
  const year = contratosActiveMonth.getFullYear();
  const month = contratosActiveMonth.getMonth();
  const monthFactor = new Date(year, month + 1, 0).getDate() / 7;
  const monthKey = monthInputValue(contratosActiveMonth);
  container.classList.toggle('legacy-contracts-view', monthKey < PAYROLL_NEW_FORMULA_FROM);
  if (monthKey >= PAYROLL_NEW_FORMULA_FROM) return renderModernContratosPanel(container, contratosActiveMonth);
  const holidayDates = new Set(
    (state.settings.holidays || []).filter((holiday) => holiday.date.startsWith(monthKey)).map((holiday) => holiday.date)
  );
  const monthStart = `${monthKey}-01`;
  const monthEnd = toDateInput(new Date(year, month + 1, 0));
  const contractEmployees = getEmployees(true).filter((employee) =>
    !employee.system
    && employee.testEmployee !== true
    && (!employee.activeFrom || employee.activeFrom <= monthEnd)
    && (!employee.inactiveFrom || employee.inactiveFrom > monthStart)
  );
  const monthSettlements = state.payrollSettlements?.[activeLocationId]?.[monthKey] || {};
  const liquidationData = [];
  let provisionalCount = 0;

  const rows = contractEmployees.map((employee) => {
    const contractView = getContractForMonth(employee.id, contratosActiveMonth);
    const contract = contractView.contract;
    if (contractView.provisional) provisionalCount += 1;
    const hoursPerWeek = contract.hoursPerWeek ?? 40;
    const regularRate = contract.hourlyRate ?? 0;
    const overtimeRate = contract.overtimeRate ?? (regularRate * (contract.overtimeMultiplier ?? 1.25));
    const holidayRate = contract.holidayRate ?? 0;
    const extraHours = contract.extraHours ?? 0;
    const extraHourlyRate = contract.extraHourlyRate ?? 0;
    const contracted = hoursPerWeek * monthFactor;
    const worked = getEmployeeScheduledHoursForMonth(employee.id, contratosActiveMonth);
    const punched = getEmployeeHoursForMonth(employee.id, contratosActiveMonth);
    const difference = worked - contracted;
    const overtimeHours = Math.max(0, difference);
    const holidayHours = getEmployeeScheduledHoursForMonth(employee.id, contratosActiveMonth, holidayDates);
    const overtimeCost = overtimeHours * overtimeRate;
    const holidayCost = holidayHours * holidayRate;
    const extraCost = extraHours * extraHourlyRate;
    const regularCost = Math.min(worked, contracted) * regularRate;
    const total = regularCost + overtimeCost + holidayCost + extraCost;
    liquidationData.push({ employee, total, provisional: contractView.provisional });
    const differenceClass = difference > 0.05 ? 'horas-over' : difference < -0.05 ? 'horas-under' : '';

    return `<tr>
      <td class="contratos-name"><span class="contratos-dot" style="background:${employee.color}"></span>${escapeHtml(employee.label)}
        ${contractView.provisional ? `<small class="contract-provisional">Tarifas provisionales</small>
          <button class="mini-button" type="button" data-verify-contract="${employee.id}" data-verify-month="${monthKey}">Confirmar tarifas</button>` : ''}</td>
      <td><input class="contratos-input" type="number" min="0" max="168" step="0.5" value="${hoursPerWeek}" data-contract="${employee.id}" data-contract-month="${monthKey}" data-field="hoursPerWeek" /></td>
      <td><input class="contratos-input" type="number" min="0" step="0.01" value="${regularRate}" data-contract="${employee.id}" data-contract-month="${monthKey}" data-field="hourlyRate" /></td>
      <td><input class="contratos-input" type="number" min="0" step="0.01" value="${overtimeRate}" data-contract="${employee.id}" data-contract-month="${monthKey}" data-field="overtimeRate" /></td>
      <td class="contract-extra-cell"><div class="contract-extra-inputs">
        <label>Horas<input class="contratos-input" type="number" min="0" step="0.5" value="${extraHours}" data-contract="${employee.id}" data-contract-month="${monthKey}" data-field="extraHours" /></label>
        <label>€/h<input class="contratos-input" type="number" min="0" step="0.01" value="${extraHourlyRate}" data-contract="${employee.id}" data-contract-month="${monthKey}" data-field="extraHourlyRate" /></label>
      </div></td>
      <td><input class="contratos-input" type="number" min="0" step="0.01" value="${holidayRate}" data-contract="${employee.id}" data-contract-month="${monthKey}" data-field="holidayRate" /></td>
      <td class="fin-cell-num">${contracted.toFixed(1)} h</td>
      <td class="fin-cell-num">${worked > 0 ? worked.toFixed(1) + ' h' : '—'}</td>
      <td class="fin-cell-num horas-fichadas">${punched > 0 ? punched.toFixed(1) + ' h' : '—'}</td>
      <td class="fin-cell-num">${worked > 0 && regularRate > 0 ? formatEur(regularCost) : '—'}</td>
      <td class="fin-cell-num ${differenceClass}">${worked > 0 ? `${difference >= 0 ? '+' : ''}${difference.toFixed(1)} h` : '—'}</td>
      <td class="fin-cell-num">${overtimeHours > 0.05 ? overtimeHours.toFixed(1) + ' h' : '—'}</td>
      <td class="fin-cell-num">${overtimeHours > 0.05 && overtimeRate > 0 ? formatEur(overtimeCost) : '—'}</td>
      <td class="fin-cell-num">${extraHours > 0 && extraHourlyRate > 0 ? formatEur(extraCost) : '—'}</td>
      <td class="fin-cell-num">${holidayHours > 0.05 ? holidayHours.toFixed(1) + ' h' : '—'}</td>
      <td class="fin-cell-num">${holidayHours > 0.05 && holidayRate > 0 ? formatEur(holidayCost) : '—'}</td>
      <td class="fin-cell-num"><strong>${worked > 0 || extraCost > 0 ? formatEur(total) : '—'}</strong></td>
    </tr>`;
  }).join('') || '<tr><td colspan="17" class="fin-row-empty">No hay empleados de esta tienda en el mes seleccionado.</td></tr>';

  const liquidationTotals = { estimated: 0, payroll: 0, advance: 0 };
  const liquidationRows = liquidationData.map(({ employee, total, provisional }) => {
    const settlement = monthSettlements[employee.id] || {};
    const payroll = Math.max(0, Number(settlement.payroll || 0));
    const advance = Math.max(0, Number(settlement.advance || 0));
    const payable = total - payroll - advance;
    liquidationTotals.estimated += total;
    liquidationTotals.payroll += payroll;
    liquidationTotals.advance += advance;
    return `<tr>
      <td class="contratos-name"><span class="contratos-dot" style="background:${employee.color}"></span>${escapeHtml(employee.label)}</td>
      <td class="fin-cell-num"><strong>${formatEur(total)}</strong>${provisional ? '<small class="contract-provisional">Provisional</small>' : ''}</td>
      <td class="fin-cell-num"><input class="settlement-input" type="number" min="0" step="0.01" value="${payroll}" data-settlement="${employee.id}" data-settlement-field="payroll" aria-label="Nómina de ${escapeHtml(employee.label)}" /></td>
      <td class="fin-cell-num"><input class="settlement-input" type="number" min="0" step="0.01" value="${advance}" data-settlement="${employee.id}" data-settlement-field="advance" aria-label="Adelanto de ${escapeHtml(employee.label)}" /></td>
      <td class="fin-cell-num ${payable < 0 ? 'fin-cell-negative' : 'fin-cell-positive'}"><strong>${formatEur(payable)}</strong></td>
    </tr>`;
  }).join('') || '<tr><td colspan="5" class="fin-row-empty">No hay liquidaciones para este mes.</td></tr>';
  const totalPayable = liquidationTotals.estimated - liquidationTotals.payroll - liquidationTotals.advance;

  container.innerHTML = `
    <div class="contratos-header">
      <div>
        <h3>Horas &amp; Contratos · ${MONTH_NAMES[month]} ${year}</h3>
        <p class="form-note">Editá las columnas verdes directamente. La liquidación usa las horas cargadas en la grilla; las horas fichadas son solo informativas.</p>
        ${provisionalCount ? `<p class="contract-history-note">${provisionalCount} empleado(s) con tarifas copiadas del contrato actual. Revisalas y confirmalas antes de usar la liquidación histórica.</p>` : ''}
      </div>
      <div class="contratos-month-controls" aria-label="Mes de horas y contratos">
        <button class="icon-button" type="button" data-contratos-prev aria-label="Mes anterior">&#8249;</button>
        <input type="month" data-contratos-month value="${monthKey}" aria-label="Seleccionar mes de horas y contratos" />
        <button class="icon-button" type="button" data-contratos-next aria-label="Mes siguiente">&#8250;</button>
        <button class="mini-button" type="button" data-historical-payroll-pdf>PDF mensual</button>
      </div>
    </div>
    <div class="fin-table-wrap" style="overflow-x:auto">
      <table class="fin-table contratos-table">
        <thead><tr>
          <th>Empleado</th><th class="contratos-editable">Hs / semana</th>
          <th class="contratos-editable">€/hora A</th><th class="contratos-editable">€/h B</th>
          <th class="contratos-editable">€/h extra</th><th class="contratos-editable">€/h feriado</th><th class="fin-cell-num">Contratadas</th>
          <th class="fin-cell-num">Hs grilla</th><th class="fin-cell-num">Hs fichadas</th><th class="fin-cell-num">Costo regular</th><th class="fin-cell-num">Diferencia</th>
          <th class="fin-cell-num">Hs B</th><th class="fin-cell-num">Costo B</th><th class="fin-cell-num">Costo extra</th>
          <th class="fin-cell-num">Hs feriados</th><th class="fin-cell-num">Costo feriados</th>
          <th class="fin-cell-num">Liquidación est.</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p class="form-note" style="margin-top:12px">Horas B = máximo entre cero y horas de grilla menos horas contratadas. La liquidación estimada suma costo A + costo B + horas extra cargadas × €/h extra + feriados. Las horas fichadas no modifican ningún importe.</p>
    <section class="settlement-panel">
      <div class="contratos-header">
        <h3>Pagos a realizar · ${MONTH_NAMES[month]} ${year}</h3>
        <p class="form-note">ABONAR = LIQUIDACIÓN ESTIMADA − NÓMINA − ADELANTO.</p>
      </div>
      <div style="overflow-x:auto">
        <table class="fin-table settlement-table">
          <thead><tr>
            <th>Empleado</th>
            <th class="fin-cell-num">Liquidación estimada</th>
            <th class="fin-cell-num contratos-editable">Nómina</th>
            <th class="fin-cell-num contratos-editable">Adelanto</th>
            <th class="fin-cell-num">Abonar</th>
          </tr></thead>
          <tbody>${liquidationRows}</tbody>
          <tfoot><tr class="fin-total-row">
            <td>Total</td>
            <td class="fin-cell-num">${formatEur(liquidationTotals.estimated)}</td>
            <td class="fin-cell-num">${formatEur(liquidationTotals.payroll)}</td>
            <td class="fin-cell-num">${formatEur(liquidationTotals.advance)}</td>
            <td class="fin-cell-num ${totalPayable < 0 ? 'fin-cell-negative' : 'fin-cell-positive'}">${formatEur(totalPayable)}</td>
          </tr></tfoot>
        </table>
      </div>
    </section>`;

  // El historial conserva sus cálculos, pero presenta cada dato con su rótulo sin barra horizontal.
  container.querySelectorAll('.contratos-table, .settlement-table').forEach((table) => {
    const labels = [...table.querySelectorAll('thead th')].map((heading) => heading.textContent.trim());
    table.querySelectorAll('tbody tr, tfoot tr').forEach((row) => {
      [...row.children].forEach((cell, index) => {
        cell.dataset.label = labels[index] || '';
      });
    });
  });

  container.querySelectorAll('.contratos-input').forEach((input) => {
    input.addEventListener('change', () => saveContractInput(input));
  });
  container.querySelectorAll('[data-verify-contract]').forEach((button) => {
    button.addEventListener('click', () => verifyHistoricalContract(
      button.dataset.verifyContract, button.dataset.verifyMonth
    ));
  });
  container.querySelector('[data-historical-payroll-pdf]').addEventListener('click', () =>
    printHistoricalPayrollReport(container, new Date(year, month, 1), activeLocationId));
  container.querySelector('[data-contratos-prev]').addEventListener('click', () => {
    contratosActiveMonth = addMonths(contratosActiveMonth, -1);
    renderContratosPanel();
  });
  container.querySelector('[data-contratos-next]').addEventListener('click', () => {
    contratosActiveMonth = addMonths(contratosActiveMonth, 1);
    renderContratosPanel();
  });
  container.querySelector('[data-contratos-month]').addEventListener('change', (event) => {
    if (!event.target.value) return;
    const [selectedYear, selectedMonth] = event.target.value.split('-').map(Number);
    contratosActiveMonth = new Date(selectedYear, selectedMonth - 1, 1);
    renderContratosPanel();
  });
  container.querySelectorAll('.settlement-input').forEach((input) => {
    input.addEventListener('change', () => {
      const employeeId = input.dataset.settlement;
      const field = input.dataset.settlementField;
      if (!state.payrollSettlements) state.payrollSettlements = {};
      if (!state.payrollSettlements[activeLocationId]) state.payrollSettlements[activeLocationId] = {};
      if (!state.payrollSettlements[activeLocationId][monthKey]) state.payrollSettlements[activeLocationId][monthKey] = {};
      if (!state.payrollSettlements[activeLocationId][monthKey][employeeId]) {
        state.payrollSettlements[activeLocationId][monthKey][employeeId] = {};
      }
      state.payrollSettlements[activeLocationId][monthKey][employeeId][field] = Math.max(0, parseFloat(input.value) || 0);
      saveState();
      renderContratosPanel();
    });
  });
}

function renderAdminFichas() {
  const container = document.querySelector("#fichasGrid");
  if (!container) return;
  if (appRole === "visitor") {
    container.innerHTML = getEmployees(true).map((employee) => {
      const profile = getProfile(employee.id);
      return `<article class="form-surface"><strong>${escapeHtml(employee.label)}</strong>
        <p>${escapeHtml(profile.fullName || employee.label)} · ${escapeHtml(profile.area || employee.role || "")}</p>
        ${profile.contractType ? `<p>Contrato: ${escapeHtml(profile.contractType)}</p>` : ""}
        ${profile.startDate ? `<p>Alta: ${escapeHtml(profile.startDate)}</p>` : ""}
      </article>`;
    }).join("");
    return;
  }
  if (appRole !== "admin") return;
  container.addEventListener("click", openMonthlyHoursFromFicha);

  const today = toDateInput(new Date());

  if (activeAdminFichaEditId) {
    const activeForm = container.querySelector(`[data-ficha-form="${activeAdminFichaEditId}"]`);
    if (activeForm?.dataset.saving || activeForm?.querySelector("[data-contract-pdf]:disabled, [data-contract-preview] button")) return;
    if (activeForm && !activeForm.hidden) {
      adminFichaEditDraft = readFichaForm(activeForm);
      adminBaseScheduleEditDraft = readBaseScheduleForm(activeForm);
    }
  }

  const fields = [
    { key: "fullName", label: "Nombre completo" },
    { key: "preferredName", label: "Nombre visible" },
    { key: "phone", label: "Teléfono" },
    { key: "email", label: "Email" },
    { key: "address", label: "Dirección" },
    { key: "dni", label: "DNI / NIE" },
    { key: "ssNumber", label: "N° Seg. Social" },
    { key: "iban", label: "IBAN" },
    { key: "area", label: "Área" },
    { key: "locationId", label: "Sucursal" },
    { key: "contractType", label: "Contrato" },
    { key: "startDate", label: "Fecha inicio" },
    { key: "emergencyName", label: "Urgencia nombre" },
    { key: "emergencyPhone", label: "Urgencia tel" },
  ];

  const isFormer = (employee) => employee.active === false
    || Boolean(employee.inactiveFrom && employee.inactiveFrom <= today);
  const employees = getEmployees(true).slice().sort((a, b) => Number(isFormer(a)) - Number(isFormer(b)));
  container.innerHTML = employees.map((emp) => {
    const profile = getProfile(emp.id);
    const isEditing = activeAdminFichaEditId === emp.id;
    const formProfile = isEditing && adminFichaEditDraft
      ? { locationId: emp.locationId, ...profile, ...adminFichaEditDraft }
      : { locationId: emp.locationId, ...profile };
    const formSchedule = isEditing && adminBaseScheduleEditDraft
      ? normalizeScheduleDefinition(adminBaseScheduleEditDraft)
      : getEmployeeScheduleForDate(emp.id, today);
    const schedulePlanSummary = getEmployeeSchedulePlanSummary(emp.id);
    const rows = fields
      .map((f) => {
        const val = profile[f.key];
        return `<div class="ficha-row">
          <span class="ficha-label">${f.label}</span>
          <span class="ficha-value${!val ? " ficha-empty" : ""}">${val ? escapeHtml(val) : "—"}</span>
        </div>`;
      })
      .join("");

    return `
      <div class="ficha-card${isFormer(emp) ? ' is-inactive' : ''}${isEditing ? ' is-editing' : ''}" data-ficha-card="${emp.id}">
        <div class="ficha-header" style="background:${emp.color}">
          <div class="ficha-name">${escapeHtml(emp.label)}</div>
          <div class="ficha-role">${escapeHtml(emp.role)}${emp.testEmployee ? ' · Empleado de prueba' : isFormer(emp) ? ' · Baja' : ''}</div>
        </div>
        <div class="ficha-card-actions">
          <button class="mini-button" type="button" data-edit-ficha="${emp.id}"${isEditing ? ' hidden' : ''}>Editar ficha</button>
          ${emp.testEmployee ? `<button class="mini-button danger" type="button" data-delete-test-employee="${emp.id}"${isEditing ? ' hidden' : ''}>Borrar prueba</button>` : ''}
        </div>
        <div class="ficha-body" data-ficha-view="${emp.id}"${isEditing ? ' hidden' : ''}>
          ${rows}
          <button class="mini-button" type="button" data-monthly-hours-employee="${escapeHtml(emp.id)}">Control de horas mensuales</button>
          <div class="ficha-schedule-summary">
            <span class="ficha-label">Grilla base</span>
            <strong>${escapeHtml(getBaseScheduleSummary(emp.id))}</strong>
          </div>
          ${schedulePlanSummary ? `
            <div class="ficha-schedule-summary">
              <span class="ficha-label">Programación desde ${formatHumanDate(schedulePlanSummary.plan.effectiveFrom)}</span>
              <strong>Ciclo de ${schedulePlanSummary.weeklyHours.length} semanas · ${formatHours(schedulePlanSummary.averageHours)} promedio semanal · ${formatHours(schedulePlanSummary.totalHours)} por ciclo</strong>
              <div class="ficha-cycle-weeks">${schedulePlanSummary.weeklyPatterns.map((days, index) => `
                <span><b>Semana ${index + 1}:</b> ${escapeHtml(days.length ? days.join(" · ") : "Sin turnos")}</span>`).join("")}</div>
            </div>` : ''}
        </div>
        <form class="ficha-edit-form" data-ficha-form="${emp.id}"${isEditing ? '' : ' hidden'}>
          <label class="payroll-toggle">
            <span>
              <strong>Nómina</strong>
              <small>Dato interno: alta en Hacienda</small>
            </span>
            <input name="payrollRegistered" type="checkbox"${formProfile.payrollRegistered === true || formProfile.payrollRegistered === 'true' ? ' checked' : ''} />
            <span class="payroll-toggle-ui" data-on="Sí" data-off="No"></span>
          </label>
          <section class="ficha-schedule-summary">
            <label>Completar desde contrato PDF <input type="file" data-contract-pdf accept=".pdf,application/pdf"></label>
            <p data-contract-status role="status">Elegí y revisá los datos antes de guardar la ficha.</p>
            <div data-contract-preview></div>
          </section>
          <div class="ficha-edit-grid">
            <label>Nombre completo
              <input name="fullName" type="text" value="${escapeHtml(formProfile.fullName || '')}" />
            </label>
            <label>Nombre en Grilla
              <input name="preferredName" type="text" value="${escapeHtml(formProfile.preferredName || '')}" placeholder="Si queda vacío se usa el primer nombre legal" />
            </label>
            <label>Teléfono
              <input name="phone" type="tel" value="${escapeHtml(formProfile.phone || '')}" />
            </label>
            <label>Email
              <input name="email" type="email" value="${escapeHtml(formProfile.email || '')}" />
            </label>
            <label>Dirección
              <input name="address" type="text" value="${escapeHtml(formProfile.address || '')}" />
            </label>
            <label>DNI / NIE
              <input name="dni" type="text" value="${escapeHtml(formProfile.dni || '')}" />
            </label>
            <label>N° Seg. Social
              <input name="ssNumber" type="text" value="${escapeHtml(formProfile.ssNumber || '')}" />
            </label>
            <label>IBAN
              <input name="iban" type="text" value="${escapeHtml(formProfile.iban || '')}" />
            </label>
            <label>Área
              <select name="area">
                <option value="">Sin definir</option>
                <option value="Barista"${formProfile.area === 'Barista' ? ' selected' : ''}>Barista</option>
                <option value="Pastelería"${formProfile.area === 'Pastelería' ? ' selected' : ''}>Pastelería</option>
              </select>
            </label>
            <label>Sucursal
              <select name="locationId">
                <option value="barcelona"${normalizeLocationId(formProfile.locationId) === 'barcelona' ? ' selected' : ''}>Barcelona</option>
                <option value="madrid"${normalizeLocationId(formProfile.locationId) === 'madrid' ? ' selected' : ''}>Madrid</option>
              </select>
            </label>
            <label>Contrato
              <select name="contractType">
                <option value="">Sin definir</option>
                <option value="Indefinido"${formProfile.contractType === 'Indefinido' ? ' selected' : ''}>Indefinido</option>
                <option value="Temporal"${formProfile.contractType === 'Temporal' ? ' selected' : ''}>Temporal</option>
                <option value="Prácticas"${formProfile.contractType === 'Prácticas' ? ' selected' : ''}>Prácticas</option>
                <option value="Autónomo"${formProfile.contractType === 'Autónomo' ? ' selected' : ''}>Autónomo</option>
              </select>
            </label>
            <label>Fecha inicio
              <input name="startDate" type="date" value="${escapeHtml(formProfile.startDate || '')}" />
            </label>
            <label>Urgencia nombre
              <input name="emergencyName" type="text" value="${escapeHtml(formProfile.emergencyName || '')}" />
            </label>
            <label>Urgencia teléfono
              <input name="emergencyPhone" type="tel" value="${escapeHtml(formProfile.emergencyPhone || '')}" />
            </label>
          </div>
          <label>Nota interna (solo admin)
            <textarea name="adminNotes" rows="3" placeholder="Observaciones, documentación pendiente...">${escapeHtml(formProfile.adminNotes || '')}</textarea>
          </label>
          ${renderBaseScheduleEditor(emp, formSchedule)}
          <p data-ficha-save-status role="status"></p>
          <div class="ficha-edit-actions">
            <button class="primary-button" type="submit">Guardar cambios</button>
            <button class="ghost-button" type="button" data-cancel-ficha="${emp.id}">Cancelar</button>
          </div>
        </form>
        <div class="ficha-admin-notes" data-ficha-notes="${emp.id}"${isEditing ? ' hidden' : ''}>
          <div class="payroll-status ${profile.payrollRegistered ? 'is-yes' : 'is-no'}">Nómina: ${profile.payrollRegistered ? 'Sí' : 'No'}</div>
          <label style="display:block;font-size:0.8rem;font-weight:800;color:var(--muted)">Nota interna (solo admin)</label>
          <p>${profile.adminNotes ? escapeHtml(profile.adminNotes) : 'Sin observaciones.'}</p>
        </div>
      </div>`;
  }).join("");

  container.querySelectorAll("[data-edit-ficha]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.editFicha;
      activeAdminFichaEditId = id;
      adminFichaEditDraft = { ...getProfile(id) };
      adminBaseScheduleEditDraft = structuredClone(getEmployeeScheduleForDate(id, toDateInput(new Date())));
      renderAdminFichas();
    });
  });

  container.querySelectorAll("[data-cancel-ficha]").forEach((button) => {
    button.addEventListener("click", () => {
      activeAdminFichaEditId = null;
      adminFichaEditDraft = null;
      adminBaseScheduleEditDraft = null;
      renderAdminFichas();
    });
  });

  container.querySelectorAll("[data-delete-test-employee]").forEach((button) => {
    button.addEventListener("click", async () => {
      const employeeId = button.dataset.deleteTestEmployee;
      const employee = state.employees.find((item) => item.id === employeeId);
      if (!employee?.testEmployee) return;
      if (!confirm(`¿Borrar definitivamente a ${employee.label}? Se eliminarán su ficha, su grilla y todos sus datos de prueba.`)) return;
      button.disabled = true;
      const result = await sendSharedMutation(
        '/api/team',
        { employeeId },
        'No se pudo borrar el empleado de prueba en Netlify.',
        'DELETE',
      );
      if (!result.ok) {
        button.disabled = false;
        alert(result.error || 'No se pudo borrar el empleado de prueba.');
        return;
      }
      removeTestEmployeeFromLocalState(employeeId);
      saveState({ shared: false });
      populateSelectors();
      renderEmployeeChoiceButtons();
      render();
    });
  });

  container.querySelectorAll("[data-ficha-form]").forEach((form) => {
    const updateDraft = () => {
      if (form.dataset.fichaForm === activeAdminFichaEditId) {
        adminFichaEditDraft = readFichaForm(form);
        adminBaseScheduleEditDraft = readBaseScheduleForm(form);
      }
    };
    bindBaseScheduleEditor(form);
    bindContractPdf(form, updateDraft);
    form.addEventListener("input", updateDraft);
    form.addEventListener("change", updateDraft);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const employeeId = form.dataset.fichaForm;
      const employee = state.employees.find((item) => item.id === employeeId);
      if (!employee || form.dataset.saving === "true") return;
      const profile = readFichaForm(form);
      if (profile.preferredName === String(getProfile(employeeId).preferredName || "").trim()) delete profile.preferredName;
      const effectiveFrom = toDateInput(new Date());
      const nextSchedule = readBaseScheduleForm(form);
      const currentSchedule = getEmployeeScheduleForDate(employeeId, effectiveFrom);
      const baseSchedule = scheduleDefinitionsEqual(currentSchedule, nextSchedule) ? null
        : upsertScheduleVersion(getEmployeeBaseSchedule(employeeId), {
          effectiveFrom, ...normalizeScheduleDefinition(nextSchedule),
        });
      const status = form.querySelector("[data-ficha-save-status]");
      form.dataset.saving = "true";
      const controls = [...form.elements].filter((control) => !control.disabled);
      controls.forEach((control) => { control.disabled = true; });
      status.textContent = "Guardando ficha…";
      const result = await sendSharedMutation("/api/team", {
        action: "update-ficha", employeeId, profile, baseSchedule,
      }, "No se pudo guardar la ficha.");
      delete form.dataset.saving;
      controls.forEach((control) => { control.disabled = false; });
      if (!result.ok || (!result.local && (!result.payload?.profile || !result.payload?.employee))) {
        status.textContent = result.error || "El servidor no confirmó el guardado. Podés reintentar.";
        return;
      }
      if (result.local) {
        const previous = getProfile(employeeId);
        const originalLabel = employee.label;
        applyProfileData(employeeId, { ...profile, adminFichaSaved: true });
        if (!Object.hasOwn(profile, "preferredName") || profile.preferredName === (previous.preferredName || "")) employee.label = originalLabel;
      } else {
        const index = state.employees.findIndex((item) => item.id === employeeId);
        if (index >= 0) state.employees[index] = result.payload.employee;
        state.profiles[employeeId] = result.payload.profile;
        sharedStateEtag = null;
      }
      if (baseSchedule) state.baseSchedules[employeeId] = baseSchedule;
      saveState({ shared: false });
      populateSelectors();
      renderEmployeeChoiceButtons();
      activeAdminFichaEditId = null;
      adminFichaEditDraft = null;
      adminBaseScheduleEditDraft = null;
      render();
    });
  });
}

function renderBaseScheduleEditor(employee, schedule) {
  const normalized = normalizeBaseSchedule(schedule);
  const schedulePlanSummary = getEmployeeSchedulePlanSummary(employee.id);
  const effectiveFrom = toDateInput(new Date());
  return `
    <section class="base-schedule-editor" data-base-schedule-editor>
      <div class="base-schedule-head">
        <div>
          <h4>Grilla editable</h4>
          <p class="form-note">Los horarios que modifiques se aplicarán desde ${formatHumanDate(effectiveFrom)}. Las fechas anteriores quedan intactas.${schedulePlanSummary
            ? ` La programación histórica conserva su ciclo de ${schedulePlanSummary.weeklyHours.length} semanas hasta esa fecha.`
            : ''}</p>
        </div>
        <label>
          Tipo de grilla
          <select data-schedule-mode aria-label="Tipo de grilla de ${escapeHtml(employee.label)}">
            <option value="weekly"${normalized.mode === "weekly" ? " selected" : ""}>Semanal fija</option>
            <option value="biweekly"${normalized.mode === "biweekly" ? " selected" : ""}>Alternada A/B</option>
          </select>
        </label>
      </div>
      <div class="base-schedule-anchor" data-schedule-anchor-wrap${normalized.mode === "biweekly" ? "" : " hidden"}>
        <label>
          Semana A empieza el
          <input type="date" value="${escapeHtml(normalized.anchorDate)}" data-schedule-anchor />
        </label>
        <p class="form-note">Elegí un lunes de Semana A. La app alterna automaticamente A, B, A, B desde esa fecha.</p>
      </div>
      <div class="base-schedule-actions">
        <button class="mini-button" type="button" data-copy-week-a>Copiar Semana A a B</button>
      </div>
      ${renderScheduleWeekEditor(normalized, "a", normalized.mode === "biweekly" ? "Semana A" : "Semana fija")}
      ${renderScheduleWeekEditor(normalized, "b", "Semana B", normalized.mode !== "biweekly")}
    </section>`;
}

function renderScheduleWeekEditor(schedule, weekKey, title, hidden = false) {
  const week = schedule.weeks?.[weekKey] || {};
  const rows = SCHEDULE_DAY_ORDER.map((day) => {
    const shift = (week[day] || [])[0] || {};
    const enabled = !!shift.start && !!shift.end;
    const start = shift.start || "08:00";
    const end = shift.end || "14:00";
    return `
      <div class="base-schedule-row${enabled ? "" : " is-disabled"}" data-schedule-row>
        <label class="base-schedule-day">
          <input type="checkbox" data-schedule-enabled data-week="${weekKey}" data-day="${day}"${enabled ? " checked" : ""} />
          <span>${DAY_NAMES[day]}</span>
        </label>
        <label>Entrada
          <input type="time" value="${escapeHtml(start)}" data-schedule-start data-week="${weekKey}" data-day="${day}"${enabled ? "" : " disabled"} />
        </label>
        <label>Salida
          <input type="time" value="${escapeHtml(end)}" data-schedule-end data-week="${weekKey}" data-day="${day}"${enabled ? "" : " disabled"} />
        </label>
      </div>`;
  }).join("");

  return `
    <div class="base-schedule-week" data-schedule-week="${weekKey}"${hidden ? " hidden" : ""}>
      <div class="base-schedule-week-title">${title}</div>
      <div class="base-schedule-grid">${rows}</div>
    </div>`;
}

function readBaseScheduleForm(form) {
  const mode = form.querySelector("[data-schedule-mode]")?.value === "biweekly" ? "biweekly" : "weekly";
  const anchorDate = form.querySelector("[data-schedule-anchor]")?.value || DEFAULT_SCHEDULE_ANCHOR;
  const weeks = { a: {}, b: {} };

  ["a", "b"].forEach((weekKey) => {
    SCHEDULE_DAY_ORDER.forEach((day) => {
      const enabled = form.querySelector(`[data-schedule-enabled][data-week="${weekKey}"][data-day="${day}"]`)?.checked;
      const start = normalizeTimeValue(form.querySelector(`[data-schedule-start][data-week="${weekKey}"][data-day="${day}"]`)?.value);
      const end = normalizeTimeValue(form.querySelector(`[data-schedule-end][data-week="${weekKey}"][data-day="${day}"]`)?.value);
      weeks[weekKey][day] = enabled && start && end && timeToDecimal(end) > timeToDecimal(start)
        ? [{ start, end }]
        : [];
    });
  });

  return normalizeBaseSchedule({ mode, anchorDate, weeks });
}

function bindBaseScheduleEditor(form) {
  const editor = form.querySelector("[data-base-schedule-editor]");
  if (!editor) return;
  syncBaseScheduleMode(form);
  syncBaseScheduleRows(form);

  form.querySelector("[data-schedule-mode]")?.addEventListener("change", () => {
    syncBaseScheduleMode(form);
  });

  form.querySelectorAll("[data-schedule-enabled]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => syncBaseScheduleRow(checkbox.closest("[data-schedule-row]")));
  });

  form.querySelector("[data-copy-week-a]")?.addEventListener("click", () => {
    const mode = form.querySelector("[data-schedule-mode]");
    if (mode) mode.value = "biweekly";
    SCHEDULE_DAY_ORDER.forEach((day) => {
      const enabledA = form.querySelector(`[data-schedule-enabled][data-week="a"][data-day="${day}"]`);
      const enabledB = form.querySelector(`[data-schedule-enabled][data-week="b"][data-day="${day}"]`);
      const startA = form.querySelector(`[data-schedule-start][data-week="a"][data-day="${day}"]`);
      const startB = form.querySelector(`[data-schedule-start][data-week="b"][data-day="${day}"]`);
      const endA = form.querySelector(`[data-schedule-end][data-week="a"][data-day="${day}"]`);
      const endB = form.querySelector(`[data-schedule-end][data-week="b"][data-day="${day}"]`);
      if (enabledA && enabledB) enabledB.checked = enabledA.checked;
      if (startA && startB) startB.value = startA.value;
      if (endA && endB) endB.value = endA.value;
    });
    syncBaseScheduleMode(form);
    syncBaseScheduleRows(form);
    adminBaseScheduleEditDraft = readBaseScheduleForm(form);
  });
}

function syncBaseScheduleMode(form) {
  const isBiweekly = form.querySelector("[data-schedule-mode]")?.value === "biweekly";
  const weekB = form.querySelector('[data-schedule-week="b"]');
  const anchor = form.querySelector("[data-schedule-anchor-wrap]");
  if (weekB) weekB.hidden = !isBiweekly;
  if (anchor) anchor.hidden = !isBiweekly;
}

function syncBaseScheduleRows(form) {
  form.querySelectorAll("[data-schedule-row]").forEach(syncBaseScheduleRow);
}

function syncBaseScheduleRow(row) {
  if (!row) return;
  const enabled = row.querySelector("[data-schedule-enabled]")?.checked;
  row.classList.toggle("is-disabled", !enabled);
  row.querySelectorAll('input[type="time"]').forEach((input) => {
    input.disabled = !enabled;
  });
}

function bindContractPdf(form, updateDraft) {
  const input = form.querySelector("[data-contract-pdf]");
  const status = form.querySelector("[data-contract-status]");
  const preview = form.querySelector("[data-contract-preview]");
  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;
    input.value = "";
    preview.replaceChildren();
    status.textContent = "Leyendo contrato…";
    input.disabled = true;
    try {
      const fields = Object.entries(await OssContractPdf.read(file));
      if (!form.isConnected) return;
      if (!fields.length) {
        status.textContent = "No encontré campos identificables. Podés completar los datos a mano.";
        return;
      }
      const choices = [];
      for (const [name, value] of fields) {
        const field = form.elements.namedItem(name);
        if (!field || name === "preferredName") continue;
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = field.type === "checkbox" ? !field.checked && value === true : !field.value;
        const caption = field.labels?.[0]?.textContent.trim() || name;
        const label = document.createElement("label");
        const description = name === "locationId" ? getLocation(value).label
          : typeof value === "boolean" ? (value ? "Sí" : "No") : value;
        label.append(checkbox, " ", caption.split("\n")[0].trim(), ": ", description);
        const row = document.createElement("div");
        row.append(label);
        preview.append(row);
        choices.push({ checkbox, field, value });
      }
      const apply = document.createElement("button");
      apply.type = "button";
      apply.className = "mini-button";
      apply.textContent = "Usar campos marcados";
      apply.onclick = () => {
        for (const { checkbox, field, value } of choices) {
          if (!checkbox.checked) continue;
          if (field.type === "checkbox") field.checked = value;
          else field.value = value;
        }
        updateDraft();
        preview.replaceChildren();
        status.textContent = "Revisá los datos y pulsá Guardar cambios.";
      };
      preview.append(apply);
      status.textContent = "Elegí los datos que querés incorporar. Los campos completos requieren selección manual.";
    } catch (error) {
      status.textContent = error.message || "No se pudo leer el contrato.";
    } finally {
      input.disabled = false;
    }
  });
}

function readFichaForm(form) {
  const data = {};
  new FormData(form).forEach((value, key) => {
    data[key] = String(value).trim();
  });
  data.payrollRegistered = !!form.querySelector('[name="payrollRegistered"]')?.checked;
  return data;
}

async function handleEmpChangeForm(event) {
  event.preventDefault();
  const reason = document.querySelector("#empChangeReason").value;
  const leave = isLeaveReason(reason);
  const extra = isExtraReason(reason);
  const ranged = isRangeChangeReason(reason);
  const date = document.querySelector("#empChangeDate").value;
  const endDate = ranged ? document.querySelector("#empChangeDateEnd").value : date;
  if (!date || !endDate || endDate < date) {
    alert("La fecha hasta debe ser igual o posterior a la fecha desde.");
    return;
  }
  const change = {
    id: createId(),
    locationId: activeLocationId,
    date,
    endDate,
    employeeId: activeEmployeeId,
    replacementEmployeeId: "",
    reason,
    action: extra ? "extra" : "absence",
    start: leave ? "00:00" : document.querySelector("#empChangeStart").value,
    end: leave ? "23:59" : document.querySelector("#empChangeEnd").value,
    fullDay: leave,
    note: document.querySelector("#empChangeNote").value.trim(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  const submitButton = event.submitter || event.currentTarget.querySelector('button[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  state.changes.push(change);
  saveState({ shared: false });
  renderEmpChanges();
  const result = await persistChangeMutation({ action: "create", change });
  if (submitButton) submitButton.disabled = false;
  if (!result.ok) {
    state.changes = state.changes.filter((item) => item.id !== change.id);
    saveState({ shared: false });
    renderEmpChanges();
    alert(`${result.error || "No se pudo guardar la solicitud."} Volvé a intentarlo.`);
    return;
  }
  document.querySelector("#empChangeNote").value = "";
}

// ===========================
// FINANZAS MODULE
// ===========================

const EXPENSE_CATEGORIES = [
  { id: 'materia_prima',    label: 'Materia prima' },
  { id: 'productos_terceros', label: 'Productos de Terceros' },
  { id: 'nominas',          label: 'Nóminas' },
  { id: 'mano_obra',        label: 'Mano de Obra' },
  { id: 'seguridad_social', label: 'Seg. Social / TGSS' },
  { id: 'alquiler',         label: 'Alquiler' },
  { id: 'suministros',      label: 'Suministros' },
  { id: 'mantenimiento',    label: 'Mantenimiento' },
  { id: 'comisiones_tpv',   label: 'Comisiones' },
  { id: 'impuestos',        label: 'Impuestos' },
  { id: 'gestoria',         label: 'Gestoría / Admin' },
  { id: 'inversiones',      label: 'Inversiones' },
  { id: 'marketing',        label: 'Marketing' },
  { id: 'otros',            label: 'Otros' },
];

const PNL_EXPENSE_GROUPS = [
  { id: 'insumos_mp', label: 'Insumos y MP', categories: ['materia_prima', 'productos_terceros'] },
  { id: 'sueldos', label: 'SUELDOS', categories: ['nominas', 'mano_obra', 'seguridad_social'] },
  { id: 'alquiler', label: 'Alquiler', categories: ['alquiler'] },
  { id: 'suministros', label: 'Suministros', categories: ['suministros'] },
  { id: 'mantenimiento', label: 'Mantenimiento', categories: ['mantenimiento'] },
  { id: 'comisiones', label: 'Comisiones', categories: ['comisiones_tpv'] },
  { id: 'impuestos', label: 'Impuestos', categories: ['impuestos'] },
  { id: 'gestoria', label: 'Gestoría / Admin', categories: ['gestoria'] },
  { id: 'inversiones', label: 'Inversiones', categories: ['inversiones'] },
  { id: 'marketing', label: 'Marketing', categories: ['marketing'] },
  { id: 'otros', label: 'Otros', categories: ['otros'] },
];

function getExpenseCategoryLabel(categoryId) {
  return EXPENSE_CATEGORIES.find((category) => category.id === categoryId)?.label || 'Otros';
}

function getPnlExpenseGroupId(categoryId) {
  return PNL_EXPENSE_GROUPS.find((group) => group.categories.includes(categoryId))?.id || 'otros';
}

function expenseOverrideKeys(expense) {
  const keys = new Set();
  if (expense?.id) keys.add(String(expense.id));
  if (expense?.bistroId) keys.add(String(expense.bistroId));

  const locationId = normalizeLocationId(expense?.locationId || activeLocationId);
  const legacyId = String(expense?.bistroId || expense?.id || "");
  const legacyWithoutLocation = legacyId.replace(/^bistro-expense-(barcelona|madrid)-/, "bistro-expense-");
  if (legacyWithoutLocation) keys.add(legacyWithoutLocation);
  if (legacyWithoutLocation.startsWith("bistro-expense-")) {
    keys.add(`bistro-expense-${locationId}-${legacyWithoutLocation.slice("bistro-expense-".length)}`);
  }

  return [...keys].filter(Boolean);
}

function getExpenseCategoryOverride(expense, overrides = state?.expenseCategoryOverrides || {}) {
  if (!overrides) return null;
  for (const key of expenseOverrideKeys(expense)) {
    if (overrides[key]) return overrides[key];
  }
  return null;
}

function collectExpenseCategoryOverrides(expenses = [], overrides = {}) {
  const next = { ...(overrides || {}) };
  expenses.forEach((expense) => {
    if (expense?._source !== 'bistrosoft') return;
    const category = getExpenseCategoryOverride(expense, next) || expense.category;
    if (!category || category === 'otros') return;
    expenseOverrideKeys(expense).forEach((key) => {
      next[key] = category;
    });
  });
  return next;
}

function setExpenseCategoryOverride(expense, category) {
  state.expenseCategoryOverrides = {
    ...(state.expenseCategoryOverrides || {}),
  };
  expenseOverrideKeys(expense).forEach((key) => {
    state.expenseCategoryOverrides[key] = category;
  });
}

function applyExpenseCategoryOverride(expense, overrides = state?.expenseCategoryOverrides || {}) {
  if (expense?._source !== 'bistrosoft') return expense;
  const category = getExpenseCategoryOverride(expense, overrides);
  return category ? { ...expense, category } : expense;
}

let activeFinTab = 'hoy';
let activeReportTab = 'executive';
let finActiveMonth = firstDayOfMonth(new Date()); // mes propio de Finanzas (independiente de la grilla)
let finTodayDate = toDateInput(new Date());
let finPnlYear = new Date().getFullYear();
let finPendingFile = null;   // archivo xlsx/csv seleccionado pendiente de importar
let finEditingManualSaleId = null;
let finManualSaleSaving = false;
let finSaleSourceFilter = 'all';
let finEditingExpenseId = null; // id del gasto en edición (null = modo creación)
let finExpenseListViewport = { scrollTop: 0, scrollHeight: 0, anchorId: null, anchorOffset: 0 };
let finExpensePinnedViewport = null;
let finExpenseSelectedCategories = null;
let finAnalysisFilters = null;
let finAiQuestion = '';
let finAiQuestionDraft = '';
let finAiResult = null;
let finAiDateRange = null;
const BISTROSOFT_SYNC_INTERVAL_MS = 30000;
const BISTROSOFT_RECENT_DAYS = 0;
let finBistroSync = {
  available: null,
  backendAvailable: null,
  connected: false,
  syncing: false,
  lastSyncAt: null,
  lastRange: null,
  lastCount: 0,
  lastItemDetailCount: 0,
  error: null,
  historyProgress: null,
  detailJobs: {},
  detailStarting: false,
  autoMissingBackfillRequested: false,
  dayJobs: {},
  dayPollTimers: {},
  timer: null,
};

function changeFinActiveMonth(delta) {
  finActiveMonth = new Date(finActiveMonth.getFullYear(), finActiveMonth.getMonth() + delta, 1);
  renderFinMonthNav();
  renderFinanzas();
  if (activeFinTab === 'audit' || activeFinTab === 'executive') syncBistrosoftAuditMonth();
  else syncBistrosoftMonth(true);
}

function initFinanzas() {
  document.querySelectorAll('.fin-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveFinTab(btn.dataset.finTab);
      if (btn.dataset.finTab === 'hoy' && appRole === 'admin') openFinTodayDatePicker();
    });
  });

  const todayDateInput = document.querySelector('#finTodayDate');
  if (todayDateInput) {
    todayDateInput.value = finTodayDate;
    todayDateInput.addEventListener('change', async (event) => {
      if (!event.target.value) return;
      finTodayDate = event.target.value;
      finActiveMonth = firstDayOfMonth(new Date(`${finTodayDate}T12:00:00`));
      renderFinanzas();
      if (appRole !== "admin") return;
      await syncBistrosoftDay(finTodayDate, true, { skipItemEnrichment: true });
      const coverage = getBistroDayItemCoverage(finTodayDate, activeLocationId);
      if (coverage.totalTickets > coverage.detailTickets) {
        await startBistrosoftDayDetailRepair({ automatic: true });
      }
    });
  }

  document.querySelector('#finPrevMonth').addEventListener('click', () => {
    changeFinActiveMonth(-1);
  });
  document.querySelector('#finNextMonth').addEventListener('click', () => {
    changeFinActiveMonth(1);
  });
  document.querySelector('#reportsPrevMonth')?.addEventListener('click', () => changeFinActiveMonth(-1));
  document.querySelector('#reportsNextMonth')?.addEventListener('click', () => changeFinActiveMonth(1));

  document.querySelector('#finImportForm').addEventListener('submit', handleSalesCsvImport);
  document.querySelector('#finManualSaleForm').addEventListener('submit', handleManualSaleForm);
  document.querySelector('#finManualSaleCourse').addEventListener('change', updateManualSaleCourseField);
  document.querySelector('#finManualSaleCancel').addEventListener('click', resetManualSaleForm);
  document.querySelector('#finSaleSourceFilters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-sale-source-filter]');
    if (!button) return;
    finSaleSourceFilter = button.dataset.saleSourceFilter;
    renderFinImport();
  });
  document.querySelector('#finSyncNow').addEventListener('click', handleBistrosoftSyncClick);
  document.querySelector('#finSyncDay').addEventListener('click', () => startBistrosoftDayDetailRepair());
  document.querySelector('#finSyncHistory').addEventListener('click', startBistrosoftDetailBackfill);

  // File picker
  document.querySelector('#finFileInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    finPendingFile = file;
    document.querySelector('#finFileName').textContent = file.name;
    document.querySelector('#finFileInfo').style.display = 'flex';
  });
  document.querySelector('#finFileClear').addEventListener('click', () => {
    finPendingFile = null;
    document.querySelector('#finFileInput').value = '';
    document.querySelector('#finFileInfo').style.display = 'none';
  });

  document.querySelector('#finClearSales').addEventListener('click', () => {
    if (confirm('¿Borrar solo las ventas importadas desde archivo de esta tienda? Las ventas sueltas y los cursos quedarán intactos.')) {
      state.sales = (state.sales || []).filter((sale) =>
        !belongsToActiveLocation(sale) || sale._source === 'bistrosoft'
          || sale._source === 'manual' || sale._source === 'course');
      saveState();
      render();
    }
  });

  document.querySelector('#finExpenseForm').addEventListener('submit', handleExpenseForm);
  document.querySelector('#finExpDate').addEventListener('change', updateExpenseDateHint);
  const handleExpenseCategoryFilter = (event) => {
    const button = event.target.closest('[data-expense-filter]');
    if (!button) return;
    const categoryId = button.dataset.expenseFilter;
    if (categoryId === 'all') {
      finExpenseSelectedCategories = null;
    } else if (EXPENSE_CATEGORIES.some((category) => category.id === categoryId)) {
      if (finExpenseSelectedCategories === null) {
        finExpenseSelectedCategories = new Set([categoryId]);
      } else {
        const selected = new Set(finExpenseSelectedCategories);
        if (selected.has(categoryId)) selected.delete(categoryId);
        else selected.add(categoryId);
        finExpenseSelectedCategories = selected.size === 0 || selected.size === EXPENSE_CATEGORIES.length
          ? null
          : selected;
      }
    }
    finExpensePinnedViewport = { scrollTop: 0, scrollHeight: 0, anchorId: null, anchorOffset: 0 };
    renderFinExpenses();
  };
  document.querySelector('#finExpenseSearch').addEventListener('input', () => {
    finExpensePinnedViewport = { scrollTop: 0, scrollHeight: 0, anchorId: null, anchorOffset: 0 };
    renderFinExpenses();
  });
  document.querySelector('#finExpenseCategorySummary').addEventListener('click', handleExpenseCategoryFilter);
  document.querySelector('#finExpenseShowAll').addEventListener('click', () => {
    finExpenseSelectedCategories = null;
    finExpensePinnedViewport = { scrollTop: 0, scrollHeight: 0, anchorId: null, anchorOffset: 0 };
    renderFinExpenses();
  });

  // Toggle fecha vencimiento cuando se marca "diferido"
  document.querySelector('#finExpDiferido').addEventListener('change', (e) => {
    document.querySelector('#finExpDueDateRow').style.display = e.target.checked ? 'block' : 'none';
    if (e.target.checked && !document.querySelector('#finExpDueDate').value) {
      // Default: 1ro del próximo mes
      const next = new Date(); next.setDate(1); next.setMonth(next.getMonth() + 1);
      document.querySelector('#finExpDueDate').value = next.toISOString().slice(0, 10);
    }
  });

  // Cancelar edición
  document.querySelector('#finExpCancelEdit').addEventListener('click', resetExpenseForm);
  document.querySelector('#finExpensePdf').addEventListener('click', exportFinExpensesPdf);
  document.querySelector('#finExportMonthly').addEventListener('click', exportMonthlyCsv);
  document.querySelector('#finExportPnl').addEventListener('click', exportPnlCsv);

  document.querySelector('#finPnlPrev').addEventListener('click', () => {
    finPnlYear--;
    renderFinPnl();
  });
  document.querySelector('#finPnlNext').addEventListener('click', () => {
    finPnlYear++;
    renderFinPnl();
  });

  if (appRole === 'admin') initBistrosoftSync();
}

async function handleBistrosoftSyncClick() {
  if (appRole !== "admin") return;
  if (finBistroSync.available === false) {
    await initBistrosoftSync();
    if (finBistroSync.available === false) {
      alert(
        finBistroSync.backendAvailable
          ? 'El servidor web esta disponible, pero faltan las credenciales de Bistrosoft en la configuracion del hosting.'
          : 'Esta pestaña fue abierta sin el servidor de sincronizacion.\n\n' +
            'Para uso local, cerrala y ejecuta "ABRIR APLICACION.cmd". Para uso web, publica el backend Node incluido.'
      );
    }
    return;
  }

  await syncBistrosoftMonth(false);
}

async function initBistrosoftSync() {
  if (appRole !== "admin") return;
  backgroundCoordinator.stop("bistro-sync");
  finBistroSync.available = null;
  finBistroSync.backendAvailable = null;
  finBistroSync.connected = false;
  finBistroSync.lastSyncAt = null;
  finBistroSync.lastRange = null;
  finBistroSync.lastCount = 0;
  finBistroSync.lastItemDetailCount = 0;
  finBistroSync.error = null;
  finBistroSync.historyProgress = null;
  renderFinSyncStatus();

  try {
    const response = await fetch(`/api/bistrosoft/status?location=${encodeURIComponent(activeLocationId)}`, { cache: 'no-store' });
    if (!response.ok) throw new Error('Servidor local no disponible');

    const status = await response.json();
    finBistroSync.backendAvailable = true;
    finBistroSync.available = !!status.configured;
    finBistroSync.connected = !!status.connected;
    finBistroSync.lastSyncAt = status.lastSyncAt || null;
    finBistroSync.error = status.lastError || null;
    bistroStatusByLocation[activeLocationId] = {
      configured: !!status.configured,
      connected: !!status.connected,
      lastSyncAt: status.lastSyncAt || null,
      lastError: status.lastError || null,
    };
    renderFinSyncStatus();

    if (!finBistroSync.available) return;
    await syncBistrosoftMonth(true);
    await refreshBistroDetailStatus();
    await syncBistrosoftRecent();
    startBistrosoftMissingBackfillOnce();

    backgroundCoordinator.start("bistro-sync", async () => {
        syncBistrosoftRecent();
        refreshBistroDetailStatus();
        startBistrosoftMissingBackfillOnce();
      }, BISTROSOFT_SYNC_INTERVAL_MS);
  } catch (_) {
    finBistroSync.backendAvailable = false;
    finBistroSync.available = false;
    finBistroSync.connected = false;
    finBistroSync.error = 'Cerra esta pestaña y ejecuta ABRIR APLICACION.cmd desde la carpeta de la aplicacion.';
    bistroStatusByLocation[activeLocationId] = {
      ...bistroStatusByLocation[activeLocationId],
      configured: false,
      connected: false,
      lastError: finBistroSync.error,
    };
    renderFinSyncStatus();
  }
}

function detailJobIsActive(job) {
  return job && ['queued', 'running'].includes(job.status);
}

function detailJobStoreCode(locationId) {
  return locationId === 'madrid' ? 'MAD' : 'BCN';
}

function detailJobStatusText(locationId, job) {
  const code = detailJobStoreCode(locationId);
  if (!job) return `${code}: pendiente de iniciar`;
  if (detailJobIsActive(job)) {
    const progress = Number(job.progressPercent || 0).toLocaleString('es-ES', { maximumFractionDigits: 1 });
    return `${code}: ${progress}% (${job.finishedDays || 0}/${job.totalDays || 0} dias)`;
  }
  const coverage = Number(job.coveragePercent || 0).toLocaleString('es-ES', { maximumFractionDigits: 1 });
  return `${code}: ${coverage}% de cobertura (${job.detailTickets || 0}/${job.totalTickets || 0} tickets)`;
}

async function startBistrosoftMissingBackfillOnce() {
  if (finBistroSync.autoMissingBackfillRequested || finBistroSync.available === false) return;
  finBistroSync.autoMissingBackfillRequested = true;
  try {
    const response = await fetch('/api/bistrosoft/details-auto-start', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
    });
    const payload = await response.json();
    if (!response.ok || !payload.ok) {
      throw new Error(payload.error || 'No se pudo iniciar la carga automatica de productos faltantes.');
    }
    if (payload.jobs && Object.keys(payload.jobs).length) {
      finBistroSync.detailJobs = { ...(finBistroSync.detailJobs || {}), ...payload.jobs };
      renderFinSyncStatus();
    }
    if (Array.isArray(payload.errors) && payload.errors.length) {
      finBistroSync.autoMissingBackfillRequested = false;
    }
  } catch (_) {
    // Se vuelve a intentar en el siguiente control automatico sin frenar la app.
    finBistroSync.autoMissingBackfillRequested = false;
  }
}

function bistroDayJobKey(locationId, date) {
  return `${locationId}|${date}`;
}

function getBistroDayItemCoverage(date, locationId = activeLocationId) {
  const sales = getLocationSales(locationId).filter((sale) =>
    sale._source === 'bistrosoft' && sale.date === date
  );
  return sales.reduce((coverage, sale) => {
    const tickets = Number(sale.count || 1);
    coverage.totalTickets += tickets;
    if (Array.isArray(sale.items) && sale.items.length) coverage.detailTickets += tickets;
    return coverage;
  }, { totalTickets: 0, detailTickets: 0 });
}

function dayDetailJobIsActive(job) {
  return job && ['queued', 'running'].includes(job.status);
}

function scheduleBistrosoftDayDetailPoll(locationId, date, jobId, delay = 2500) {
  const key = bistroDayJobKey(locationId, date);
  clearTimeout(finBistroSync.dayPollTimers[key]);
  finBistroSync.dayPollTimers[key] = setTimeout(() => {
    pollBistrosoftDayDetailRepair(locationId, date, jobId);
  }, delay);
}

async function pollBistrosoftDayDetailRepair(locationId, date, jobId) {
  const key = bistroDayJobKey(locationId, date);
  try {
    const query = new URLSearchParams({ location: locationId, date });
    const response = await fetch(`/api/bistrosoft/details-day-status?${query}`, { cache: 'no-store' });
    const payload = await response.json();
    if (!response.ok || !payload.ok) throw new Error(payload.error || 'No se pudo consultar la carga del dia.');
    if (!payload.job || payload.job.jobId !== jobId) {
      scheduleBistrosoftDayDetailPoll(locationId, date, jobId);
      return;
    }
    finBistroSync.dayJobs[key] = payload.job;
    renderFinSyncStatus();
    if (dayDetailJobIsActive(payload.job)) {
      scheduleBistrosoftDayDetailPoll(locationId, date, jobId);
      return;
    }
    if (locationId === activeLocationId && date === finTodayDate) {
      if (finBistroSync.syncing) {
        scheduleBistrosoftDayDetailPoll(locationId, date, jobId);
        return;
      }
      await syncBistrosoftDay(date, true, { skipItemEnrichment: true });
    }
  } catch (error) {
    const current = finBistroSync.dayJobs[key] || {};
    finBistroSync.dayJobs[key] = {
      ...current,
      jobId,
      locationId,
      date,
      status: 'error',
      lastError: error.message || 'No se pudo completar la carga del dia.',
    };
    renderFinSyncStatus();
  }
}

async function startBistrosoftDayDetailRepair({ automatic = false } = {}) {
  if (appRole !== "admin") return;
  if (finBistroSync.available === false || !finTodayDate) return;
  const date = finTodayDate;
  const locationId = activeLocationId;
  const coverage = getBistroDayItemCoverage(date, locationId);
  if (!coverage.totalTickets) {
    if (!automatic) alert(`No hay tickets de Bistrosoft para ${formatHumanDate(date)}.`);
    return;
  }
  const key = bistroDayJobKey(locationId, date);
  const current = finBistroSync.dayJobs[key];
  if (dayDetailJobIsActive(current)) {
    scheduleBistrosoftDayDetailPoll(locationId, date, current.jobId, 500);
    return;
  }

  finBistroSync.dayJobs[key] = {
    jobId: createId(),
    locationId,
    date,
    status: 'queued',
    totalTickets: coverage.totalTickets,
    detailTickets: coverage.detailTickets,
    attempt: 0,
    maxAttempts: 3,
  };
  renderFinSyncStatus();

  try {
    const response = await fetch('/api/bistrosoft/details-day-start', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ location: locationId, date }),
    });
    const payload = await response.json();
    if (!response.ok || !payload.ok || !payload.job) {
      throw new Error(payload.error || 'No se pudo iniciar la carga del dia.');
    }
    finBistroSync.dayJobs[key] = payload.job;
    renderFinSyncStatus();
    scheduleBistrosoftDayDetailPoll(locationId, date, payload.job.jobId, 1000);
  } catch (error) {
    finBistroSync.dayJobs[key] = {
      ...finBistroSync.dayJobs[key],
      status: 'error',
      lastError: error.message || 'No se pudo iniciar la carga del dia.',
    };
    renderFinSyncStatus();
    if (!automatic) alert(finBistroSync.dayJobs[key].lastError);
  }
}

async function refreshBistroDetailStatus() {
  try {
    const previousJob = finBistroSync.detailJobs?.[activeLocationId] || null;
    const response = await fetch('/api/bistrosoft/details-status', { cache: 'no-store' });
    if (!response.ok) return;
    const payload = await response.json();
    if (!payload.ok || !payload.jobs) return;
    finBistroSync.detailJobs = payload.jobs;
    renderFinSyncStatus();
    const currentJob = finBistroSync.detailJobs?.[activeLocationId] || null;
    const jobJustFinished = detailJobIsActive(previousJob) && currentJob && !detailJobIsActive(currentJob);
    const selectedSales = getLocationSales().filter((sale) => sale.date === finTodayDate);
    const selectedDayMissingDetail = selectedSales.length > 0
      && selectedSales.every((sale) => !Array.isArray(sale.items) || sale.items.length === 0);
    if (jobJustFinished && activeFinTab === 'hoy' && selectedDayMissingDetail) {
      await syncBistrosoftDay(finTodayDate, true, { skipItemEnrichment: true });
    }
  } catch (_) {
    // El estado se vuelve a consultar sin interrumpir la operacion normal.
  }
}

async function startBistrosoftDetailBackfill() {
  if (finBistroSync.detailStarting || finBistroSync.available === false) return;
  finBistroSync.detailStarting = true;
  finBistroSync.historyProgress = 'Preparando la cola historica de productos...';
  renderFinSyncStatus();
  const existingJobs = Object.values(finBistroSync.detailJobs || {}).filter(Boolean);
  const force = existingJobs.some((job) => ['complete', 'complete_partial'].includes(job.status));
  try {
    const response = await fetch('/api/bistrosoft/details-start', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ locations: LOCATION_IDS, force }),
    });
    const payload = await response.json();
    if (!response.ok || !payload.ok) {
      throw new Error(payload.error || 'No se pudo iniciar la carga historica de productos.');
    }
    finBistroSync.detailJobs = { ...(finBistroSync.detailJobs || {}), ...(payload.jobs || {}) };
    alert('La carga de productos quedo iniciada para las tiendas configuradas. Continua en Netlify aunque cambies de seccion o cierres el navegador.');
  } catch (error) {
    finBistroSync.error = error.message || 'No se pudo iniciar la carga historica de productos.';
  } finally {
    finBistroSync.detailStarting = false;
    finBistroSync.historyProgress = null;
    await refreshBistroDetailStatus();
    renderFinSyncStatus();
  }
}

function syncBistrosoftMonth(silent = true) {
  if (!finBistroSync.available) return Promise.resolve();
  const from = toDateInput(new Date(finActiveMonth.getFullYear(), finActiveMonth.getMonth(), 1));
  const until = toDateInput(new Date(finActiveMonth.getFullYear(), finActiveMonth.getMonth() + 1, 1));
  return syncBistrosoftRange(from, until, silent);
}

function syncBistrosoftTrafficMonth(silent = true) {
  if (!finBistroSync.available) return Promise.resolve();
  const from = toDateInput(new Date(trafficActiveMonth.getFullYear(), trafficActiveMonth.getMonth(), 1));
  const until = toDateInput(new Date(trafficActiveMonth.getFullYear(), trafficActiveMonth.getMonth() + 1, 1));
  return syncBistrosoftRange(from, until, silent);
}

function syncBistrosoftRecent() {
  if (!finBistroSync.available) return Promise.resolve();
  const today = new Date();
  const fromDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - BISTROSOFT_RECENT_DAYS);
  const untilDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  return syncBistrosoftRange(toDateInput(fromDate), toDateInput(untilDate), true);
}

function syncBistrosoftDay(date, silent = true, options = {}) {
  if (!finBistroSync.available || !date) return Promise.resolve();
  const current = new Date(`${date}T12:00:00`);
  const until = toDateInput(new Date(current.getFullYear(), current.getMonth(), current.getDate() + 1));
  return syncBistrosoftRange(date, until, silent, options);
}

function bistroSaleMatchKeys(sale) {
  const keys = new Set();
  if (sale?.bistroId) keys.add(`bistro:${String(sale.bistroId)}`);
  if (sale?.id) keys.add(`id:${String(sale.id)}`);
  const date = String(sale?.date || '');
  const ticket = String(sale?.ticketNumber || '');
  const time = String(sale?.time || '');
  const total = Number(sale?.total || 0).toFixed(2);
  if (date && ticket) keys.add(`ticket:${date}|${ticket}`);
  if (date && ticket && time) keys.add(`ticket-time:${date}|${ticket}|${time}`);
  if (date && ticket) keys.add(`ticket-total:${date}|${ticket}|${total}`);
  return [...keys];
}

function bistroItemDetailScore(sale) {
  const items = Array.isArray(sale?.items) ? sale.items : [];
  if (!items.length) return 0;
  const quantity = items.reduce((sum, item) => sum + itemQuantity(item), 0);
  const completeBonus = sale.detailStatus === 'complete' ? 100000000 : 0;
  return completeBonus + items.length * 100000 + quantity;
}

function indexBistroSales(sales) {
  const index = new Map();
  sales.forEach((sale) => {
    bistroSaleMatchKeys(sale).forEach((key) => {
      const current = index.get(key);
      if (!current || bistroItemDetailScore(sale) > bistroItemDetailScore(current)) index.set(key, sale);
    });
  });
  return index;
}

function mergeBistroSaleForClient(sale, locationId, previousIndex, preferPreviousDetail = false) {
  const previous = bistroSaleMatchKeys(sale)
    .map((key) => previousIndex.get(key))
    .filter(Boolean)
    .sort((left, right) => bistroItemDetailScore(right) - bistroItemDetailScore(left))[0];
  const incomingItems = Array.isArray(sale?.items) ? sale.items : [];
  const previousItems = Array.isArray(previous?.items) ? previous.items : [];
  const keepPrevious = previousItems.length > 0 && (
    preferPreviousDetail || bistroItemDetailScore(previous) > bistroItemDetailScore(sale)
  );
  const items = keepPrevious ? previousItems : incomingItems;
  return {
    ...sale,
    locationId,
    items,
    detailStatus: items.length
      ? 'complete'
      : (sale.detailStatus || previous?.detailStatus || null),
    detailAttempts: Math.max(Number(sale.detailAttempts || 0), Number(previous?.detailAttempts || 0)),
    detailCheckedAt: sale.detailCheckedAt || previous?.detailCheckedAt || null,
  };
}

async function syncBistrosoftRange(from, until, silent = true, options = {}) {
  if (appRole !== "admin") return;
  if (finBistroSync.syncing) return;

  finBistroSync.syncing = true;
  finBistroSync.error = null;
  finBistroSync.historyProgress = null;
  renderFinSyncStatus();

  try {
    const result = await fetchBistrosoftRange(from, until, options);
    saveState({ shared: !result.persisted });
    renderFinanzas();
  } catch (error) {
    finBistroSync.connected = false;
    finBistroSync.error = error.message || 'No se pudo sincronizar Bistrosoft.';
    if (!silent) alert(finBistroSync.error);
  } finally {
    finBistroSync.syncing = false;
    renderFinSyncStatus();
  }
}

async function fetchBistrosoftRange(from, until, options = {}) {
  const locationId = options.locationId || activeLocationId;
  const query = new URLSearchParams({ from, until, location: locationId });
  if (options.forceItemRetry === true) query.set('forceItems', '1');
  if (options.skipItemEnrichment === true) query.set('skipItems', '1');
  const response = await fetch(`/api/bistrosoft/sales?${query}`, { cache: 'no-store' });
  const payload = await response.json();
  if (!response.ok || !payload.ok || !Array.isArray(payload.sales)) {
    throw new Error(payload.error || 'Bistrosoft no respondio correctamente');
  }

  const previousSales = indexBistroSales(getLocationSales(locationId));
  const imported = payload.sales.filter((sale) =>
    sale && typeof sale.date === 'string' && Number.isFinite(Number(sale.total))
  ).map((sale) => mergeBistroSaleForClient(sale, locationId, previousSales));
  const importedExpenses = (payload.expenses || [])
    .filter((expense) =>
      expense && typeof expense.date === 'string' && Number.isFinite(Number(expense.amount))
    )
    .map((expense) => applyExpenseCategoryOverride({ ...expense, locationId }));
  state.sales = [
    ...state.sales.filter((sale) =>
      !(normalizeLocationId(sale.locationId) === locationId && sale._source === 'bistrosoft' && sale.date >= from && sale.date < until)
    ),
    ...imported,
  ];
  state.expenses = [
    ...state.expenses.filter((expense) =>
      !(normalizeLocationId(expense.locationId) === locationId && expense._source === 'bistrosoft' && expense.date >= from && expense.date < until)
    ),
    ...importedExpenses,
  ];
  finBistroSync.available = true;
  finBistroSync.connected = true;
  finBistroSync.lastSyncAt = payload.fetchedAt || new Date().toISOString();
  finBistroSync.lastRange = { from, until };
  finBistroSync.lastCount = imported.length;
  finBistroSync.lastItemDetailCount = Number(payload.itemDetailCount || imported.filter((sale) => sale.items?.length).length);
  finBistroSync.error = null;
  return {
    count: imported.length,
    expenseCount: importedExpenses.length,
    persisted: !!payload.persisted,
  };
}

async function syncBistrosoftHistory(silent = false, onlyMissing = false) {
  const locationId = activeLocationId;
  if (finBistroSync.syncing || !finBistroSync.available) return;
  finBistroSync.syncing = true;
  finBistroSync.error = null;
  finBistroSync.historyProgress = 'Consultando meses disponibles...';
  renderFinSyncStatus();

  try {
    const response = await fetch(`/api/bistrosoft/months?location=${encodeURIComponent(activeLocationId)}`, { cache: 'no-store' });
    const payload = await response.json();
    if (!response.ok || !payload.ok || !Array.isArray(payload.months)) {
      throw new Error(payload.error || 'No se pudo consultar el historial de Bistrosoft.');
    }

    const locationSync = state.bistroSyncedMonthsByLocation?.[activeLocationId] || {};
    const legacySalesMonths = activeLocationId === DEFAULT_LOCATION_ID ? state.bistroSalesSyncedMonths || [] : [];
    const legacyExpenseMonths = activeLocationId === DEFAULT_LOCATION_ID ? state.bistroExpenseSyncedMonths || [] : [];
    const syncedSalesMonths = new Set(locationSync.sales || legacySalesMonths);
    const syncedExpenseMonths = new Set(locationSync.expenses || legacyExpenseMonths);
    const allMonths = payload.months.slice().sort();
    const months = onlyMissing
      ? allMonths.filter((month) =>
          !syncedSalesMonths.has(month) || !syncedExpenseMonths.has(month)
        )
      : allMonths;
    if (!months.length) {
      finBistroSync.historyProgress = null;
      return;
    }

    let totalImported = 0;
    let totalExpensesImported = 0;
    let allPersisted = true;
    const detailJobs = [];
    for (let index = 0; index < months.length; index++) {
      const [year, month] = months[index].split('-').map(Number);
      const from = `${year}-${String(month).padStart(2, '0')}-01`;
      const until = toDateInput(new Date(year, month, 1));
      finBistroSync.historyProgress = `Importando ${MONTH_NAMES[month - 1]} ${year} (${index + 1}/${months.length})...`;
      renderFinSyncStatus();
      const result = await fetchBistrosoftRange(from, until, { locationId });
      totalImported += result.count;
      totalExpensesImported += result.expenseCount || 0;
      allPersisted = allPersisted && result.persisted;

      if (!silent && locationId === activeLocationId) {
        const detailDates = [...new Set(
          getLocationSales()
            .filter((sale) =>
              sale._source === 'bistrosoft'
              && sale.date.startsWith(months[index])
              && (!Array.isArray(sale.items) || sale.items.length === 0)
            )
            .map((sale) => sale.date),
        )].sort();
        if (detailDates.length) {
          detailJobs.push(() => syncBistrosoftDetailMonthBackground(months[index], index + 1, months.length));
        }
      }
    }

    if (detailJobs.length) {
      finBistroSync.historyProgress = `Procesando artículos históricos en ${detailJobs.length} meses...`;
      renderFinSyncStatus();
      for (let index = 0; index < detailJobs.length; index += 2) {
        await Promise.all(detailJobs.slice(index, index + 2).map((startJob) => startJob()));
      }
    }

    finBistroSync.historyProgress = null;
    saveState({ shared: !allPersisted });
    renderFinanzas();
    if (!silent) {
      const first = allMonths[0] || '';
      const last = allMonths[allMonths.length - 1] || '';
      alert(`Historial sincronizado: ${totalImported} ventas y ${totalExpensesImported} gastos · ${first} a ${last}.`);
    }
  } catch (error) {
    finBistroSync.connected = false;
    finBistroSync.error = error.message || 'No se pudo sincronizar el historial.';
    if (!silent) alert(finBistroSync.error);
  } finally {
    finBistroSync.syncing = false;
    finBistroSync.historyProgress = null;
    renderFinSyncStatus();
  }
}

function waitMilliseconds(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function syncBistrosoftDetailMonthBackground(month, position, totalMonths) {
  const jobId = createId();
  const locationId = activeLocationId;
  const query = new URLSearchParams({
    month,
    location: locationId,
    jobId,
  });
  const startResponse = await fetch(`/api/bistrosoft/details?${query}`, {
    method: 'POST',
    cache: 'no-store',
  });
  if (!startResponse.ok && startResponse.status !== 202) {
    throw new Error(`No se pudo iniciar el detalle de ${month}.`);
  }

  for (let attempt = 0; attempt < 190; attempt++) {
    await waitMilliseconds(5000);
    finBistroSync.historyProgress = `Artículos ${month} (${position}/${totalMonths}) · procesamiento de fondo...`;
    renderFinSyncStatus();
    const statusQuery = new URLSearchParams({ month, location: locationId });
    const statusResponse = await fetch(`/api/bistrosoft/details-status?${statusQuery}`, { cache: 'no-store' });
    if (!statusResponse.ok) continue;
    const payload = await statusResponse.json();
    if (payload.job?.jobId !== jobId) continue;
    if (payload.job.status === 'error') {
      throw new Error(payload.job.error || `No se pudo completar ${month}.`);
    }
    if (payload.job.status === 'complete') {
      const [year, monthNumber] = month.split('-').map(Number);
      const from = `${month}-01`;
      const until = toDateInput(new Date(year, monthNumber, 1));
      await fetchBistrosoftRange(from, until);
      return payload.job;
    }
  }
  throw new Error(`El detalle de ${month} superó el tiempo máximo de procesamiento.`);
}

function renderFinSyncStatus() {
  const bar = document.querySelector('#finBistroSync');
  const title = document.querySelector('#finSyncTitle');
  const detail = document.querySelector('#finSyncDetail');
  const button = document.querySelector('#finSyncNow');
  const dayButton = document.querySelector('#finSyncDay');
  const historyButton = document.querySelector('#finSyncHistory');
  if (!bar || !title || !detail || !button || !dayButton || !historyButton) return;

  const dayKey = bistroDayJobKey(activeLocationId, finTodayDate);
  const dayJob = finBistroSync.dayJobs[dayKey] || null;
  const dayCoverage = getBistroDayItemCoverage(finTodayDate, activeLocationId);
  const dayActive = dayDetailJobIsActive(dayJob);
  const dayLabel = formatHumanDate(finTodayDate);

  bar.classList.toggle('is-connected', finBistroSync.connected && !finBistroSync.syncing);
  bar.classList.toggle('is-syncing', finBistroSync.syncing || dayActive);
  bar.classList.toggle('is-error', (!!finBistroSync.error && !finBistroSync.syncing) || dayJob?.status === 'error');
  button.disabled = finBistroSync.syncing;
  dayButton.hidden = activeFinTab !== 'hoy';
  dayButton.disabled = dayActive || finBistroSync.available === false || dayCoverage.totalTickets === 0;
  dayButton.textContent = dayActive
    ? `CARGANDO ${dayLabel}`
    : (dayCoverage.detailTickets >= dayCoverage.totalTickets && dayCoverage.totalTickets > 0
      ? `RECARGAR PRODUCTOS ${dayLabel}`
      : `CARGAR PRODUCTOS ${dayLabel}`);
  dayButton.title = dayCoverage.totalTickets
    ? `${dayCoverage.detailTickets} de ${dayCoverage.totalTickets} tickets con productos en ${dayLabel}`
    : `No hay tickets de Bistrosoft en ${dayLabel}`;
  historyButton.disabled = finBistroSync.syncing || finBistroSync.available === false || finBistroSync.detailStarting;
  button.textContent = finBistroSync.available === false ? 'Reintentar conexion' : 'Sincronizar ahora';
  const detailEntries = Object.entries(finBistroSync.detailJobs || {}).filter(([, job]) => job);
  const detailActive = detailEntries.some(([, job]) => detailJobIsActive(job));
  const missingBackfillActive = detailEntries.some(([, job]) => job.mode === 'missing' && detailJobIsActive(job));
  const missingBackfillPresent = detailEntries.some(([, job]) => job.mode === 'missing');
  historyButton.textContent = detailActive ? 'Productos en proceso' : 'Completar productos';
  historyButton.title = detailEntries
    .flatMap(([locationId, job]) => (job.partialMonths || []).map((month) =>
      `${detailJobStoreCode(locationId)} ${month.month}: ${month.detailTickets}/${month.tickets} tickets con detalle`
    ))
    .join(' | ') || 'Completar y verificar productos historicos';
  renderAdminHomeSyncStatus();

  if (dayActive) {
    title.textContent = `Cargando productos de ${dayLabel}`;
    detail.textContent = `Procesando solo este dia en segundo plano · intento ${dayJob.attempt || 0} de ${dayJob.maxAttempts || 3} · podes seguir usando la app.`;
    return;
  }

  if (activeFinTab === 'hoy' && dayJob?.status === 'complete') {
    title.textContent = `Productos de ${dayLabel} cargados`;
    detail.textContent = `${dayJob.detailTickets} de ${dayJob.totalTickets} tickets tienen productos. Cross-selling y articulos por ticket ya estan actualizados.`;
    return;
  }

  if (activeFinTab === 'hoy' && dayJob?.status === 'partial') {
    title.textContent = `Carga parcial de productos de ${dayLabel}`;
    detail.textContent = `${dayJob.detailTickets} de ${dayJob.totalTickets} tickets tienen productos · quedan ${dayJob.unresolvedTickets} sin detalle en Bistrosoft. Podes reintentar desde el boton del dia.`;
    return;
  }

  if (activeFinTab === 'hoy' && dayJob?.status === 'error') {
    title.textContent = `No se pudieron cargar los productos de ${dayLabel}`;
    detail.textContent = `${dayJob.lastError || 'La lectura puntual fallo.'} Podes reintentar sin volver a cargar el historial.`;
    return;
  }

  if (finBistroSync.syncing) {
    title.textContent = `Sincronizando Bistrosoft ${getLocation().label}...`;
    detail.textContent = finBistroSync.historyProgress || 'Leyendo las ventas del periodo seleccionado.';
    return;
  }

  if (finBistroSync.detailStarting) {
    title.textContent = 'Preparando productos historicos...';
    detail.textContent = finBistroSync.historyProgress || 'Creando una cola segura en Netlify.';
    return;
  }

  if (detailActive) {
    title.textContent = missingBackfillActive
      ? 'Completando productos faltantes de meses pasados'
      : 'Completando productos historicos en segundo plano';
    detail.textContent = `${detailEntries.map(([locationId, job]) => detailJobStatusText(locationId, job)).join(' | ')} | Podes seguir usando la app.`;
    return;
  }

  if (detailEntries.length && detailEntries.every(([, job]) => ['complete', 'complete_partial'].includes(job.status))) {
    title.textContent = missingBackfillPresent
      ? 'Carga unica de productos pasados finalizada'
      : 'Historial de productos verificado';
    detail.textContent = detailEntries.map(([locationId, job]) => detailJobStatusText(locationId, job)).join(' | ');
    return;
  }

  if (finBistroSync.available === false) {
    title.textContent = finBistroSync.backendAvailable
      ? 'Bistrosoft no esta configurado en el hosting'
      : 'La web se abrio sin el servidor de Bistrosoft';
    detail.textContent = finBistroSync.backendAvailable
      ? `Configura las variables Bistrosoft de ${getLocation().label} en Netlify.`
      : finBistroSync.error || 'Ejecuta ABRIR APLICACION.cmd.';
    return;
  }

  if (finBistroSync.error) {
    title.textContent = 'Bistrosoft requiere atencion';
    detail.textContent = finBistroSync.error;
    return;
  }

  if (finBistroSync.connected) {
    const syncDate = finBistroSync.lastSyncAt
      ? new Intl.DateTimeFormat('es-ES', { dateStyle: 'short', timeStyle: 'medium' }).format(new Date(finBistroSync.lastSyncAt))
      : 'pendiente';
    title.textContent = `Bistrosoft ${getLocation().label} conectado`;
    detail.textContent = `Ultima lectura: ${syncDate}${finBistroSync.lastCount ? ` · ${finBistroSync.lastCount} ventas · ${finBistroSync.lastItemDetailCount} con artículos` : ''}`;
    return;
  }

  title.textContent = 'Comprobando Bistrosoft...';
  detail.textContent = 'Preparando la sincronizacion automatica.';
}

function setActiveFinTab(tab) {
  if (appRole === "visitor" && !VISITOR_FIN_TABS.has(tab)) return;
  if (tab === 'hoy' && activeFinTab !== 'hoy') finTodayDate = toDateInput(new Date());
  activeFinTab = tab;
  if (['executive', 'audit', 'analysis', 'ai'].includes(tab)) activeReportTab = tab;
  document.querySelectorAll('.fin-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.finTab === tab);
  });
  document.querySelectorAll('.fin-panel').forEach((panel) => {
    panel.classList.toggle('is-visible', panel.dataset.finPanel === tab);
  });
  renderFinanzas();
  if (appRole === 'admin' && (tab === 'audit' || tab === 'executive')) syncBistrosoftAuditMonth();
}

function resetFinTodayView() {
  finTodayDate = toDateInput(new Date());
  finActiveMonth = firstDayOfMonth(new Date());
  activeFinTab = 'hoy';
  document.querySelectorAll('.fin-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.finTab === 'hoy');
  });
  document.querySelectorAll('.fin-panel').forEach((panel) => {
    panel.classList.toggle('is-visible', panel.dataset.finPanel === 'hoy');
  });
}

function openFinTodayDatePicker() {
  const input = document.querySelector('#finTodayDate');
  if (!input) return;
  input.value = finTodayDate;
  if (typeof input.showPicker === 'function') input.showPicker();
  else input.click();
}

async function syncBistrosoftAuditToday() {
  if (!finBistroSync.available) return;
  const today = toDateInput(new Date());
  const until = toDateInput(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 1));
  return syncBistrosoftAuditRange(today, until);
}

function syncBistrosoftAuditMonth(month = finActiveMonth) {
  if (!finBistroSync.available) return Promise.resolve();
  const from = toDateInput(new Date(month.getFullYear(), month.getMonth(), 1));
  const until = toDateInput(new Date(month.getFullYear(), month.getMonth() + 1, 1));
  return syncBistrosoftAuditRange(from, until);
}

async function syncBistrosoftAuditRange(from, until) {
  if (appRole !== "admin") return;
  try {
    const payloads = await Promise.all(['barcelona', 'madrid'].map(async (locationId) => {
      const query = new URLSearchParams({ from, until, location: locationId });
      const response = await fetch(`/api/bistrosoft/sales?${query}`, { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok || !payload.ok || !Array.isArray(payload.sales)) throw new Error(payload.error || 'Bistrosoft no respondio correctamente');
      return { locationId, payload };
    }));

    payloads.forEach(({ locationId, payload }) => {
      const previousSales = indexBistroSales(getLocationSales(locationId));
      const imported = payload.sales.map((sale) =>
        mergeBistroSaleForClient(sale, locationId, previousSales, true)
      );
      state.sales = [
        ...state.sales.filter((sale) => !(
          normalizeLocationId(sale.locationId) === locationId
          && sale._source === 'bistrosoft'
          && sale.date >= from
          && sale.date < until
        )),
        ...imported,
      ];
      const importedExpenses = (payload.expenses || []).map((expense) => applyExpenseCategoryOverride({ ...expense, locationId }));
      state.expenses = [
        ...state.expenses.filter((expense) => !(
          normalizeLocationId(expense.locationId) === locationId
          && expense._source === 'bistrosoft'
          && expense.date >= from
          && expense.date < until
        )),
        ...importedExpenses,
      ];
    });
    saveState({ shared: payloads.some(({ payload }) => !payload.persisted) });
    if (activeFinTab === 'audit') renderFinAudit();
    else if (activeFinTab === 'executive') renderFinExecutive();
  } catch (_) {
    // La auditoria conserva los ultimos datos disponibles si una sucursal no responde.
  }
}

function renderFinMonthNav() {
  const nav = document.querySelector('#finMonthNav');
  const reportsNav = document.querySelector('#reportsMonthNav');
  const projection = document.querySelector('#finTodayProjection');
  const isTodayTab = activeFinTab === 'hoy';
  if (nav) nav.hidden = isTodayTab;
  if (reportsNav) reportsNav.hidden = !['executive', 'audit'].includes(activeFinTab);
  if (projection) {
    projection.hidden = !isTodayTab;
    if (isTodayTab) renderFinTodayProjection();
  }
  const dateInput = document.querySelector('#finTodayDate');
  const dateLabel = document.querySelector('#finTodayTabLabel');
  if (dateInput) {
    dateInput.hidden = !isTodayTab;
    dateInput.value = finTodayDate;
  }
  if (dateLabel) {
    const today = toDateInput(new Date());
    dateLabel.textContent = finTodayDate === today ? 'Hoy' : formatHumanDate(finTodayDate);
  }
  const el = document.querySelector('#finMonthDisplay');
  const reportsEl = document.querySelector('#reportsMonthDisplay');
  const monthLabel = `${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;
  if (el) el.textContent = monthLabel;
  if (reportsEl) reportsEl.textContent = monthLabel;
}

function renderFinanzas() {
  if (!document.querySelector('#finKpiGrid')) return;
  renderFinSyncStatus();
  renderFinMonthNav();
  if (activeFinTab === 'hoy') renderFinHoy();
  else if (activeFinTab === 'executive') renderFinExecutive();
  else if (activeFinTab === 'resumen') renderFinResumen();
  else if (activeFinTab === 'import') renderFinImport();
  else if (activeFinTab === 'expenses') renderFinExpenses();
  else if (activeFinTab === 'waste') renderFinWaste();
  else if (activeFinTab === 'diferidos') renderFinDiferidos();
  else if (activeFinTab === 'monthly') renderFinMonthly();
  else if (activeFinTab === 'pnl') renderFinPnl();
  else if (activeFinTab === 'presupuesto') renderFinPresupuesto();
  else if (activeFinTab === 'audit') renderFinAudit();
  else if (activeFinTab === 'analysis') renderFinAnalysis();
  else if (activeFinTab === 'ai') {
    if (finAiQuestion) finAiResult = answerFinAiQuestion(finAiQuestion, null, null, getFinAiSelectedPeriod());
    renderFinAi();
  }
  if (activeAdminTab === 'home') renderAdminHome();
}

// -------- HOY --------

function getMonthSalesProjection(referenceDate = new Date(), locationId = activeLocationId) {
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth();
  const from = toDateInput(new Date(year, month, 1));
  const until = toDateInput(referenceDate);
  const elapsedDays = referenceDate.getDate();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const soldToDate = getLocationSales(locationId)
    .filter((sale) => sale.date >= from && sale.date <= until)
    .reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const dailyAverage = elapsedDays > 0 ? soldToDate / elapsedDays : 0;
  return {
    soldToDate,
    dailyAverage,
    daysInMonth,
    projected: dailyAverage * daysInMonth,
  };
}

function renderFinTodayProjection() {
  const container = document.querySelector('#finTodayProjection');
  if (!container) return;
  const projection = getMonthSalesProjection(new Date(`${finTodayDate}T12:00:00`));
  container.innerHTML = `
    <span>Proyección venta mes</span>
    <strong>${projection.projected > 0 ? formatEur(projection.projected) : '—'}</strong>
    <small>${formatEur(projection.soldToDate)} acumulado · prom. diario ${formatEur(projection.dailyAverage)} × ${projection.daysInMonth} días</small>
  `;
}

function renderFinHoy() {
  const today = toDateInput(new Date());
  const selectedDate = finTodayDate || today;
  const isToday = selectedDate === today;
  const dayText = isToday ? 'hoy' : formatHumanDate(selectedDate);
  const m = calcDayMetrics(selectedDate);
  const hasData = m.totalSales > 0 || m.totalExpenses > 0;
  const resultClass = m.result >= 0 ? 'fin-kpi-positive' : 'fin-kpi-negative';
  const resultStr = hasData ? (m.result >= 0 ? '+' : '') + formatEur(m.result) : '—';

  document.querySelector('#finKpiGrid').innerHTML = `
    <div class="fin-kpi-card">
      <span>Ventas ${dayText}</span>
      <strong>${m.totalSales > 0 ? formatEur(m.totalSales) : '—'}</strong>
    </div>
    <div class="fin-kpi-card">
      <span>N° tickets</span>
      <strong>${m.ticketCount || '—'}</strong>
    </div>
    <div class="fin-kpi-card">
      <span>Ticket promedio</span>
      <strong>${m.ticketCount ? formatEur(m.avgTicket) : '—'}</strong>
    </div>
    <div class="fin-kpi-card">
      <span>Artículos por ticket</span>
      <strong>${formatArticlesPerTicket(m.itemMetrics)}</strong>
      <small>${formatItemCoverage(m.itemMetrics)}</small>
    </div>
    <div class="fin-kpi-card">
      <span>Cross-selling</span>
      <strong>${formatCrossSelling(m.crossSelling)}</strong>
      <small>Total cafés ÷ total pastelería del período</small>
    </div>
    <div class="fin-kpi-card">
      <span>Gastos ${dayText}</span>
      <strong class="fin-kpi-negative">${m.totalExpenses > 0 ? formatEur(m.totalExpenses) : '—'}</strong>
    </div>
    <div class="fin-kpi-card">
      <span>Resultado ${dayText}</span>
      <strong class="${resultClass}">${resultStr}</strong>
    </div>
  `;

  const topProductsEl = document.querySelector('#finTopProducts');
  document.querySelector('#finTopProductsTitle').textContent = `Top productos ${dayText}`;
  document.querySelector('#finCrossSellingTitle').textContent = `Cross-selling ${dayText}`;
  if (!m.topItems.length) {
    topProductsEl.innerHTML = '<div class="empty-state">Sin detalle de artículos para esta fecha. Sincronizá el día desde Bistrosoft.</div>';
  } else {
    const max = m.topItems[0][1];
    topProductsEl.innerHTML = m.topItems.map(([name, qty]) => `
      <div class="fin-bar-item">
        <div class="fin-bar-label">${escapeHtml(name)}</div>
        <div class="fin-bar-track"><div class="fin-bar-fill" style="width:${Math.round((qty / max) * 100)}%"></div></div>
        <div class="fin-bar-value">${qty}</div>
      </div>
    `).join('');
  }

  const crossEl = document.querySelector('#finCrossSelling');
  if (!m.crossSelling.ticketsWithDetail) {
    crossEl.innerHTML = '<div class="empty-state">Sin detalle de artículos por ticket para esta fecha. Bistrosoft debe entregar las líneas de cada venta.</div>';
  } else {
    crossEl.innerHTML = `
      <div class="fin-cross-result">
        <strong>${formatCrossSelling(m.crossSelling)}</strong>
        <span>${formatQuantity(m.crossSelling.coffeeQty)} cafés · ${formatQuantity(m.crossSelling.foodQty)} productos de pastelería dulces o salados</span>
        <small>${m.crossSelling.ticketsWithDetail} de ${m.ticketCount} tickets con detalle de artículos</small>
      </div>
    `;
  }
}

// -------- IMPORT --------

function renderFinImport() {
  const byDate = groupSalesByDate();
  const dates = Object.keys(byDate).sort().reverse();
  const totalTicketCount = getLocationSales().reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  document.querySelector('#finSalesSummary').textContent = `${totalTicketCount} tickets`;
  document.querySelectorAll('[data-sale-source-filter]').forEach((button) =>
    button.classList.toggle('is-active', button.dataset.saleSourceFilter === finSaleSourceFilter));

  const list = document.querySelector('#finSalesList');
  if (!dates.length) {
    renderEmpty(list);
    return;
  }

  list.innerHTML = dates.flatMap((date) => {
    const daySales = byDate[date];
    const imported = finSaleSourceFilter === 'all' || finSaleSourceFilter === 'bistrosoft'
      ? daySales.filter((sale) => sale._source !== 'manual' && sale._source !== 'course') : [];
    const manual = daySales.filter((sale) =>
      (sale._source === 'manual' || sale._source === 'course')
      && (finSaleSourceFilter === 'all' || sale._source === finSaleSourceFilter));
    const rows = [];
    if (imported.length) {
      const total = imported.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
      const count = imported.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
      const sourceLabel = imported.some((sale) => sale._source === 'bistrosoft') ? 'Bistrosoft' : 'Archivo Bistrosoft';
      rows.push(`<article class="event-item fin-sale-item fin-sale-item--bistrosoft">
        <div class="event-topline">
          <span>${formatHumanDate(date)} <span class="fin-sale-source">${sourceLabel}</span></span>
          <span class="status-pill status-approved">${formatEur(total)}</span>
        </div>
        <div class="event-meta">${count} tickets · ticket prom. ${count ? formatEur(total / count) : '—'}</div>
      </article>`);
    }
    manual.forEach((sale) => {
      const course = sale._source === 'course';
      const count = saleTicketCount(sale);
      rows.push(`<article class="event-item fin-sale-item fin-sale-item--${course ? 'course' : 'manual'}">
        <div class="event-topline">
          <span>${formatHumanDate(date)} <span class="fin-sale-source">${course ? 'Curso' : 'Venta suelta'}</span></span>
          <span class="status-pill status-approved">${formatEur(Number(sale.total || 0))}</span>
        </div>
        <div class="event-meta">${course ? 'No computa tickets ni ticket promedio' : `${count} tickets · ticket prom. ${formatEur(Number(sale.total || 0) / count)}`}</div>
        <div class="event-actions">
          <button class="mini-button" type="button" data-edit-manual-sale="${escapeHtml(sale.id)}">Editar</button>
          <button class="mini-button danger" type="button" data-delete-manual-sale="${escapeHtml(sale.id)}">Borrar solo esta venta</button>
        </div>
      </article>`);
    });
    return rows;
  }).join('');
  if (!list.innerHTML) renderEmpty(list);

  list.querySelectorAll('[data-edit-manual-sale]').forEach((button) =>
    button.addEventListener('click', () => startEditingManualSale(button.dataset.editManualSale)));
  list.querySelectorAll('[data-delete-manual-sale]').forEach((button) =>
    button.addEventListener('click', () => deleteManualSale(button.dataset.deleteManualSale)));
}

// -------- EXPENSES --------

function calculateExpenseCategoryTotals(expenses = []) {
  const totals = Object.fromEntries(EXPENSE_CATEGORIES.map((category) => [category.id, 0]));
  expenses.forEach((expense) => {
    const categoryId = Object.hasOwn(totals, expense.category) ? expense.category : 'otros';
    totals[categoryId] += Number(expense.amount || 0);
  });
  return totals;
}

function captureExpenseListViewport(list = document.querySelector('#finExpenseList')) {
  if (!list) return finExpenseListViewport;
  const listRect = list.getBoundingClientRect();
  const items = [...list.querySelectorAll('[data-expense-id]')];
  const anchor = items.find((item) => item.getBoundingClientRect().bottom > listRect.top + 1) || null;
  finExpenseListViewport = {
    scrollTop: list.scrollTop,
    scrollHeight: list.scrollHeight,
    anchorId: anchor?.dataset.expenseId || null,
    anchorOffset: anchor ? anchor.getBoundingClientRect().top - listRect.top : 0,
  };
  return { ...finExpenseListViewport };
}

function restoreExpenseListViewport(list, viewport = finExpenseListViewport) {
  if (!list || !viewport) return;
  const anchor = viewport.anchorId
    ? [...list.querySelectorAll('[data-expense-id]')]
        .find((item) => item.dataset.expenseId === viewport.anchorId)
    : null;
  if (anchor) {
    const listRect = list.getBoundingClientRect();
    const delta = anchor.getBoundingClientRect().top - listRect.top - viewport.anchorOffset;
    list.scrollTop = Math.max(0, viewport.scrollTop + delta);
  } else {
    const contentDelta = list.scrollHeight - Number(viewport.scrollHeight || list.scrollHeight);
    list.scrollTop = Math.max(0, Number(viewport.scrollTop || 0) + contentDelta);
  }
  finExpenseListViewport = { ...viewport, scrollTop: list.scrollTop, scrollHeight: list.scrollHeight };
}

function setExpensePersistenceStatus(message = '', status = '') {
  const element = document.querySelector('#finExpenseSaveStatus');
  if (!element) return;
  element.textContent = message;
  element.dataset.status = status;
}

function expenseMonthLabel(dateKey) {
  const year = Number(String(dateKey).slice(0, 4));
  const month = Number(String(dateKey).slice(5, 7));
  return `${MONTH_NAMES[month - 1] || ''} ${year}`.trim();
}

function updateExpenseDateHint() {
  const hint = document.querySelector('#finExpenseDateHint');
  const date = document.querySelector('#finExpDate')?.value || '';
  if (!hint) return;
  const differentMonth = date && date.slice(0, 7) !== monthInputValue(finActiveMonth);
  hint.textContent = differentMonth
    ? `Este gasto aparecerá en ${expenseMonthLabel(date)}; estás viendo ${expenseMonthLabel(monthInputValue(finActiveMonth))}.`
    : '';
  hint.hidden = !differentMonth;
}

async function persistExpenseMutation(body) {
  const result = await sendSharedMutation(
    '/api/expense-record',
    body,
    'No se pudo guardar el gasto en Netlify.',
  );
  if (!result.ok || result.local) return result;
  if (body.action === 'upsert') {
    const expense = result.payload?.expense;
    if (expense?.id !== body.expense.id || !result.payload?.persistedAt) {
      return { ok: false, error: 'Netlify no confirmó el gasto. Volvé a intentar con los datos del formulario.' };
    }
    getExpenseReceipts()[expense.id] = { expense, checkedAt: Date.now() };
    expenseVerificationPending = true;
    unconfirmedExpenseIds.delete(expense.id);
  } else if (body.action === 'delete') {
    delete getExpenseReceipts()[body.expenseId];
    unconfirmedExpenseIds.delete(body.expenseId);
  }
  saveExpenseReceipts();
  sharedStateEtag = null;
  return result;
}

function expensePersistenceMessage(result, fallback) {
  if (result.local) return 'Guardado solo en este navegador. Netlify no está disponible.';
  const persistedAt = result.payload?.persistedAt;
  return persistedAt
    ? `${fallback} · ${formatDateTime(new Date(persistedAt))}`
    : fallback;
}

function showSavedExpenseInCurrentList(expense) {
  let viewChanged = false;
  if (expense.date?.slice(0, 7) !== monthInputValue(finActiveMonth)) {
    finActiveMonth = firstDayOfMonth(new Date(`${expense.date}T12:00:00`));
    viewChanged = true;
  }
  const categoryId = EXPENSE_CATEGORIES.some((category) => category.id === expense.category)
    ? expense.category : 'otros';
  if (finExpenseSelectedCategories && !finExpenseSelectedCategories.has(categoryId)) {
    finExpenseSelectedCategories = new Set([...finExpenseSelectedCategories, categoryId]);
    viewChanged = true;
  }
  if (viewChanged) {
    finExpensePinnedViewport = { scrollTop: 0, scrollHeight: 0, anchorId: null, anchorOffset: 0 };
  }
}

async function deleteExpenseRecord(expenseId, confirmationMessage = '¿Borrar este gasto?') {
  const expense = state.expenses.find((item) => item.id === expenseId);
  finExpensePinnedViewport = captureExpenseListViewport();
  if (!expense || !confirm(confirmationMessage)) {
    finExpensePinnedViewport = null;
    return false;
  }
  setExpensePersistenceStatus('Guardando el borrado en Netlify...', 'saving');
  const result = await persistExpenseMutation({ action: 'delete', expenseId });
  if (!result.ok) {
    setExpensePersistenceStatus(result.error || 'No se pudo borrar el gasto en Netlify.', 'error');
    alert(result.error || 'El gasto no se borró porque Netlify no confirmó el cambio.');
    return false;
  }
  state.expenses = state.expenses.filter((item) => item.id !== expenseId);
  state.expenseDeletionTombstones = {
    ...(state.expenseDeletionTombstones || {}),
    [expenseId]: new Date().toISOString(),
  };
  saveState({ shared: false });
  render();
  setExpensePersistenceStatus(
    expensePersistenceMessage(result, 'Gasto borrado y confirmado en Netlify.'),
    result.local ? 'warning' : 'success',
  );
  return true;
}

function normalizeExpenseSearch(value) {
  return String(value).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function renderFinExpenses() {
  const previousList = document.querySelector('#finExpenseList');
  const viewport = finExpensePinnedViewport || captureExpenseListViewport(previousList);
  const monthKey = monthInputValue(finActiveMonth);
  const expenses = getLocationExpenses()
    .filter((expense) => expense.date.startsWith(monthKey))
    .slice()
    .sort((a, b) =>
      b.date.localeCompare(a.date)
      || String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
    );
  const monthTotal = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const categoryTotals = calculateExpenseCategoryTotals(expenses);
  const categoryCounts = Object.fromEntries(EXPENSE_CATEGORIES.map((category) => [category.id, 0]));
  expenses.forEach((expense) => {
    const categoryId = Object.hasOwn(categoryCounts, expense.category) ? expense.category : 'otros';
    categoryCounts[categoryId] += 1;
  });
  const search = document.querySelector("#finExpenseSearch").value.trim();
  const categoryExpenses = finExpenseSelectedCategories === null
    ? expenses
    : expenses.filter((expense) => finExpenseSelectedCategories.has(
        Object.hasOwn(categoryCounts, expense.category) ? expense.category : 'otros'
      ));

  const terms = normalizeExpenseSearch(search).split(/\s+/).filter(Boolean);
  const visibleExpenses = terms.length ? categoryExpenses.filter((expense) => {
    const fields = [
      expense.supplier, expense.description, expense.date, formatNumericDate(expense.date),
      getExpenseCategoryLabel(expense.category), expense.amount, formatEur(Number(expense.amount || 0)),
    ];
    const searchable = normalizeExpenseSearch(fields.join(" "));
    return terms.every((term) => searchable.includes(term));
  }) : categoryExpenses;

  document.querySelector('#finExpListTitle').textContent =
    `Gastos de ${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;
  document.querySelector('#finExpSummary').textContent =
    `${expenses.length} movimientos · ${formatEur(monthTotal)}`;
  document.querySelector('#finExpCategoryMonth').textContent =
    `${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;
  updateExpenseDateHint();
  document.querySelector('#finExpenseCategorySummary').innerHTML = EXPENSE_CATEGORIES.map((category) => {
    const amount = categoryTotals[category.id];
    const selected = finExpenseSelectedCategories?.has(category.id) || false;
    return `<button class="fin-expense-category-item${amount === 0 ? ' is-zero' : ''}${selected ? ' is-active' : ''}"
      type="button" data-expense-filter="${category.id}" aria-pressed="${selected}">
      <span>${escapeHtml(category.label)} (${categoryCounts[category.id]})</span>
      <strong>${formatEur(amount)}</strong>
    </button>`;
  }).join('');
  document.querySelector('#finExpenseShowAll').setAttribute('aria-pressed', String(finExpenseSelectedCategories === null));
  document.querySelector('#finExpenseFilterStatus').textContent = terms.length
    ? `${visibleExpenses.length} de ${expenses.length} gastos · ${formatEur(visibleExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0))} en los resultados.`
    : finExpenseSelectedCategories === null
    ? 'Tocá una categoría para verla sola; tocá otras para sumarlas.'
    : `Mostrando ${visibleExpenses.length} de ${expenses.length} gastos · ${formatEur(
        visibleExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0)
      )} de las categorías seleccionadas.`;

  const list = document.querySelector('#finExpenseList');
  if (!visibleExpenses.length) {
    list.innerHTML = `<div class="empty-state">${expenses.length
      ? (terms.length ? 'No encontramos gastos que coincidan con la búsqueda.' : 'No hay gastos de las categorías seleccionadas en este mes.')
      : 'No hay gastos registrados en este mes.'}</div>`;
    restoreExpenseListViewport(list, { scrollTop: 0, scrollHeight: 0, anchorId: null, anchorOffset: 0 });
    finExpensePinnedViewport = null;
    return;
  }

  const isAdmin = typeof appRole !== 'undefined' && appRole === 'admin';

  list.innerHTML = visibleExpenses.map((exp) => {
    const catLabel = EXPENSE_CATEGORIES.find((c) => c.id === exp.category)?.label || exp.category;
    const hasCategoryOverride = exp._source === 'bistrosoft'
      && !!getExpenseCategoryOverride(exp);
    const bistroBadge = exp._source === 'bistrosoft'
      ? `<span class="fin-tc-badge">Bistrosoft${exp.enteredBy ? ` · ${escapeHtml(exp.enteredBy)}` : ''}</span>
         ${hasCategoryOverride ? '<span class="fin-local-category-badge">Categoría personalizada</span>' : ''}`
      : '';
    const tcBadge = exp.isDiferido ? `<span class="fin-tc-badge">TC · vence ${formatHumanDate(exp.dueDate)}</span>` : '';
    return `
      <article class="event-item fin-expense-item${exp.isDiferido ? ' fin-item-tc' : ''}" data-expense-id="${escapeHtml(exp.id)}">
        <div class="event-topline">
          <span>${escapeHtml(catLabel)}${exp.supplier ? ' · ' + escapeHtml(exp.supplier) : ''}${tcBadge}${bistroBadge}</span>
          <span class="status-pill status-rejected">${formatEur(exp.amount)}</span>
        </div>
        <div class="event-meta">${formatHumanDate(exp.date)}${exp.description ? ' · ' + escapeHtml(exp.description) : ''}</div>
        <div class="event-actions">
          ${isAdmin ? exp._source === 'bistrosoft'
            ? `<button class="mini-button" type="button" data-edit-expense="${exp.id}">Editar categoría</button>`
            : `<button class="mini-button" type="button" data-edit-expense="${exp.id}">Editar</button>
               <button class="mini-button danger" type="button" data-delete-expense="${exp.id}">Borrar</button>`
          : ''}
        </div>
      </article>
    `;
  }).join('');

  list.querySelectorAll('[data-delete-expense]').forEach((btn) => {
    btn.addEventListener('click', () => deleteExpenseRecord(btn.dataset.deleteExpense));
  });

  list.querySelectorAll('[data-edit-expense]').forEach((btn) => {
    btn.addEventListener('click', () => startEditExpense(btn.dataset.editExpense));
  });
  restoreExpenseListViewport(list, viewport);
  finExpensePinnedViewport = null;
}

function renderFinWaste() {
  const container = document.querySelector('#finWasteTable');
  if (!container) return;
  const monthKey = monthInputValue(finActiveMonth);
  const records = getLocationWasteRecords()
    .filter((record) => record.date.startsWith(monthKey))
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date) || a.submittedAt.localeCompare(b.submittedAt));
  const fixedProducts = [
    "Medialunas",
    "Pan de Queso",
    "Budín Limón",
    "Budín Banana",
    "Budín Carrot",
    "Cookies",
  ];
  document.querySelector('#finWasteMonthLabel').textContent =
    `Mermas · ${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;

  if (!records.length) {
    container.innerHTML = '<div class="empty-state">Sin mermas registradas en este mes.</div>';
    return;
  }

  const totals = Object.fromEntries(fixedProducts.map((product) => [product, 0]));
  let customTotal = 0;
  const rows = records.map((record) => {
    const quantities = Object.fromEntries(fixedProducts.map((product) => [product, 0]));
    const customItems = [];
    (record.items || []).forEach((item) => {
      if (fixedProducts.includes(item.product)) quantities[item.product] += Number(item.quantity || 0);
      else if (Number(item.quantity || 0) > 0) customItems.push(`${escapeHtml(item.product)}: ${Number(item.quantity)}`);
    });
    fixedProducts.forEach((product) => { totals[product] += quantities[product]; });
    customTotal += (record.items || [])
      .filter((item) => !fixedProducts.includes(item.product))
      .reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const rowTotal = (record.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    return `<tr>
      <td>${formatHumanDate(record.date)}</td>
      <td>${escapeHtml(getEmployee(record.employeeId, record.date).label)}</td>
      ${fixedProducts.map((product) => `<td class="fin-cell-num">${quantities[product] || '—'}</td>`).join('')}
      <td>${customItems.join('<br>') || '—'}</td>
      <td class="fin-cell-num"><strong>${rowTotal}</strong></td>
    </tr>`;
  }).join('');

  container.innerHTML = `
    <table class="fin-table waste-report-table">
      <thead><tr>
        <th>Fecha</th><th>Empleado</th>
        ${fixedProducts.map((product) => `<th class="fin-cell-num">${product}</th>`).join('')}
        <th>Otro</th><th class="fin-cell-num">Total</th>
      </tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="fin-total-row">
        <td colspan="2">Total mes</td>
        ${fixedProducts.map((product) => `<td class="fin-cell-num">${totals[product] || '—'}</td>`).join('')}
        <td class="fin-cell-num">${customTotal || '—'}</td>
        <td class="fin-cell-num">${Object.values(totals).reduce((sum, value) => sum + value, 0) + customTotal}</td>
      </tr></tfoot>
    </table>`;
}

function startEditExpense(id) {
  const exp = state.expenses.find((e) => e.id === id);
  if (!exp) return;
  finExpensePinnedViewport = captureExpenseListViewport();
  finEditingExpenseId = id;
  const isBistrosoft = exp._source === 'bistrosoft';

  document.querySelector('#finExpEditId').value = id;
  document.querySelector('#finExpDate').value = exp.date;
  updateExpenseDateHint();
  document.querySelector('#finExpAmount').value = exp.amount;
  document.querySelector('#finExpCategory').value = exp.category || 'otros';
  document.querySelector('#finExpSupplier').value = exp.supplier || '';
  document.querySelector('#finExpDesc').value = exp.description || '';

  const isDif = !!exp.isDiferido;
  document.querySelector('#finExpDiferido').checked = isDif;
  document.querySelector('#finExpDueDateRow').style.display = isDif ? 'block' : 'none';
  document.querySelector('#finExpDueDate').value = exp.dueDate || '';

  ['finExpDate', 'finExpAmount', 'finExpSupplier', 'finExpDesc', 'finExpDiferido', 'finExpDueDate']
    .forEach((fieldId) => {
      document.querySelector(`#${fieldId}`).disabled = isBistrosoft;
    });
  document.querySelector('#finExpenseForm').classList.toggle('is-bistro-category-edit', isBistrosoft);
  document.querySelector('#finExpEditNote').hidden = !isBistrosoft;
  document.querySelector('#finExpFormTitle').textContent =
    isBistrosoft ? 'Clasificar gasto Bistrosoft' : 'Editar gasto';
  document.querySelector('#finExpSubmitBtn').textContent =
    isBistrosoft ? 'Guardar categoría' : 'Guardar cambios';
  document.querySelector('#finExpCancelEdit').style.display = '';

  // Scroll al formulario
  document.querySelector('#finExpenseForm').scrollIntoView({ behavior: 'smooth' });
}

function resetExpenseForm(options = {}) {
  if (!options.keepViewport) finExpensePinnedViewport = null;
  finEditingExpenseId = null;
  ['finExpDate', 'finExpAmount', 'finExpSupplier', 'finExpDesc', 'finExpDiferido', 'finExpDueDate']
    .forEach((fieldId) => {
      document.querySelector(`#${fieldId}`).disabled = false;
    });
  document.querySelector('#finExpenseForm').classList.remove('is-bistro-category-edit');
  document.querySelector('#finExpEditNote').hidden = true;
  document.querySelector('#finExpEditId').value = '';
  document.querySelector('#finExpenseForm').reset();
  document.querySelector('#finExpDueDateRow').style.display = 'none';
  document.querySelector('#finExpFormTitle').textContent = 'Registrar gasto';
  document.querySelector('#finExpSubmitBtn').textContent = 'Guardar gasto';
  document.querySelector('#finExpCancelEdit').style.display = 'none';
  // Restaurar fecha de hoy
  document.querySelector('#finExpDate').value = document.querySelector('#finExpDate').dataset.today || new Date().toISOString().slice(0,10);
  updateExpenseDateHint();
}

// -------- DIFERIDOS TC --------

function renderFinDiferidos() {
  const container = document.querySelector('#finDiferidosList');
  const summaryEl = document.querySelector('#finDiferidosSummary');
  const diferidos = getLocationExpenses()
    .filter((e) => e.isDiferido)
    .sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''));

  if (!diferidos.length) {
    container.innerHTML = '<p class="fin-row-empty" style="padding:40px 0;text-align:center">No hay gastos diferidos registrados.<br>Marcá "Pago diferido (TC)" al cargar un gasto desde la pestaña Gastos.</p>';
    summaryEl.textContent = '';
    return;
  }

  // Agrupar por dueDate
  const groups = {};
  diferidos.forEach((e) => {
    const key = e.dueDate || 'sin-fecha';
    if (!groups[key]) groups[key] = [];
    groups[key].push(e);
  });

  const pending = Object.entries(groups).filter(([k]) => {
    if (k === 'sin-fecha') return true;
    return k >= new Date().toISOString().slice(0, 10);
  });
  const paid = Object.entries(groups).filter(([k]) => k !== 'sin-fecha' && k < new Date().toISOString().slice(0, 10));

  const totalPending = pending.flatMap(([,v]) => v).reduce((s, e) => s + e.amount, 0);
  summaryEl.textContent = `${pending.length} vencimiento${pending.length !== 1 ? 's' : ''} pendiente${pending.length !== 1 ? 's' : ''} · ${formatEur(totalPending)} por pagar`;

  const renderGroup = ([dueKey, items], isPast) => {
    const total = items.reduce((s, e) => s + e.amount, 0);
    const label = dueKey === 'sin-fecha' ? 'Sin fecha de vencimiento'
      : `Vence ${formatHumanDate(dueKey)}`;
    const isAdmin = typeof appRole !== 'undefined' && appRole === 'admin';

    const rows = items.map((exp) => {
      const catLabel = EXPENSE_CATEGORIES.find((c) => c.id === exp.category)?.label || exp.category;
      return `
        <div class="fin-defer-row">
          <span class="fin-defer-cat">${catLabel}</span>
          <span class="fin-defer-desc">${escapeHtml(exp.supplier || '')}${exp.description ? ' — ' + escapeHtml(exp.description) : ''}</span>
          <span class="fin-defer-date">${formatHumanDate(exp.date)}</span>
          <span class="fin-defer-amount">${formatEur(exp.amount)}</span>
          <span class="fin-defer-actions">
            ${isAdmin ? `<button class="mini-button" data-edit-expense="${exp.id}">Editar</button>` : ''}
            <button class="mini-button danger" data-delete-expense="${exp.id}">Borrar</button>
          </span>
        </div>`;
    }).join('');

    return `
      <div class="fin-defer-group${isPast ? ' fin-defer-past' : ''}">
        <div class="fin-defer-header">
          <span class="fin-defer-label">${isPast ? '✓ ' : '📋 '}${label}</span>
          <span class="fin-defer-total">${formatEur(total)}</span>
          ${!isPast && isAdmin ? `<button class="ghost-button fin-defer-pay-btn" data-paygroup="${dueKey}">Marcar como pagado</button>` : ''}
        </div>
        ${rows}
      </div>`;
  };

  let html = '';
  if (pending.length) html += pending.map((g) => renderGroup(g, false)).join('');
  if (paid.length) {
    html += `<details class="fin-defer-past-section"><summary>Vencidos / pagados (${paid.length})</summary>${paid.map((g) => renderGroup(g, true)).join('')}</details>`;
  }

  container.innerHTML = html;

  // Listeners
  container.querySelectorAll('[data-delete-expense]').forEach((btn) => {
    btn.addEventListener('click', () =>
      deleteExpenseRecord(btn.dataset.deleteExpense, '¿Borrar este gasto diferido?')
    );
  });
  container.querySelectorAll('[data-edit-expense]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveFinTab('expenses');
      startEditExpense(btn.dataset.editExpense);
    });
  });
  container.querySelectorAll('[data-paygroup]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const key = btn.dataset.paygroup;
      if (!confirm(`¿Marcar todos los gastos de "${key}" como pagados (mover a vencidos)?`)) return;
      // Cambiar la dueDate a ayer para que quede en "pagados"
      const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
      const yStr = yesterday.toISOString().slice(0, 10);
      const expenseIds = state.expenses
        .filter((e) => belongsToActiveLocation(e) && e.isDiferido && e.dueDate === key)
        .map((e) => e.id);
      btn.disabled = true;
      const result = await persistExpenseMutation({
        action: 'mark-paid',
        expenseIds,
        dueDate: yStr,
        locationId: activeLocationId,
      });
      if (!result.ok) {
        btn.disabled = false;
        alert(result.error || 'Los gastos no se modificaron porque Netlify no confirmó el cambio.');
        return;
      }
      state.expenses = state.expenses.map((e) =>
        belongsToActiveLocation(e) && e.isDiferido && e.dueDate === key ? { ...e, dueDate: yStr } : e
      );
      saveState({ shared: false });
      render();
    });
  });
}

// -------- MENSUAL --------

function renderFinMonthly() {
  const year = finActiveMonth.getFullYear();
  const month = finActiveMonth.getMonth();
  document.querySelector('#finMonthLabel').textContent = `${MONTH_NAMES[month]} ${year}`;

  const days = getMonthDays(finActiveMonth);
  let totSales = 0, totTickets = 0, totExp = 0;

  const rows = days.map((date) => {
    const dateKey = toDateInput(date);
    const m = calcDayMetrics(dateKey);
    totSales += m.totalSales;
    totTickets += m.ticketCount;
    totExp += m.totalExpenses;
    const result = m.totalSales - m.totalExpenses;
    const hasData = m.totalSales > 0 || m.totalExpenses > 0;
    const rClass = result > 0 ? 'fin-cell-positive' : result < 0 ? 'fin-cell-negative' : '';
    return `<tr${!hasData ? ' class="fin-row-empty"' : ''}>
      <td>${formatHumanDate(dateKey)}</td>
      <td class="fin-cell-num">${m.totalSales > 0 ? formatEur(m.totalSales) : '—'}</td>
      <td class="fin-cell-num">${m.ticketCount || '—'}</td>
      <td class="fin-cell-num">${m.ticketCount ? formatEur(m.avgTicket) : '—'}</td>
      <td class="fin-cell-num">${m.totalExpenses > 0 ? formatEur(m.totalExpenses) : '—'}</td>
      <td class="fin-cell-num ${rClass}">${hasData ? (result >= 0 ? '+' : '') + formatEur(result) : '—'}</td>
    </tr>`;
  }).join('');

  const totResult = totSales - totExp;
  const totRClass = totResult >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';

  document.querySelector('#finMonthlyTable').innerHTML = `
    <table class="fin-table">
      <thead><tr>
        <th>Fecha</th>
        <th class="fin-cell-num">Ventas</th>
        <th class="fin-cell-num">Tickets</th>
        <th class="fin-cell-num">Ticket prom.</th>
        <th class="fin-cell-num">Gastos</th>
        <th class="fin-cell-num">Resultado</th>
      </tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="fin-total-row">
        <td>Total ${MONTH_NAMES[month]}</td>
        <td class="fin-cell-num">${formatEur(totSales)}</td>
        <td class="fin-cell-num">${totTickets}</td>
        <td class="fin-cell-num">${totTickets ? formatEur(totSales / totTickets) : '—'}</td>
        <td class="fin-cell-num">${formatEur(totExp)}</td>
        <td class="fin-cell-num ${totRClass}">${(totResult >= 0 ? '+' : '') + formatEur(totResult)}</td>
      </tr></tfoot>
    </table>
  `;

  // ── Resumen por concepto ──
  const monthKey = monthInputValue(finActiveMonth);
  const budget   = getLocationBudgets()[monthKey] || {};
  const monthExp = getLocationExpenses().filter((e) => e.date.startsWith(monthKey));

  // totales reales por categoría
  const catTotals = {};
  EXPENSE_CATEGORIES.forEach((c) => { catTotals[c.id] = 0; });
  monthExp.forEach((e) => { if (catTotals[e.category] !== undefined) catTotals[e.category] += e.amount; });

  // nº de movimientos por categoría
  const catCounts = {};
  EXPENSE_CATEGORIES.forEach((c) => { catCounts[c.id] = 0; });
  monthExp.forEach((e) => { if (catCounts[e.category] !== undefined) catCounts[e.category]++; });

  const totalExpCat = Object.values(catTotals).reduce((s, v) => s + v, 0);
  const hasBudget   = EXPENSE_CATEGORIES.some((c) => budget[c.id] > 0);
  const resultado   = totSales - totalExpCat;
  const resClass    = resultado >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';

  const catRows = EXPENSE_CATEGORIES.map((cat) => {
    const real     = catTotals[cat.id] || 0;
    const bgt      = budget[cat.id]    || 0;
    const pct      = totalExpCat > 0 ? (real / totalExpCat) * 100 : 0;
    const execPct  = bgt > 0 ? Math.min((real / bgt) * 100, 120) : 0;
    const over     = bgt > 0 && real > bgt;
    const diff     = bgt > 0 ? real - bgt : null;

    return `
      <tr>
        <td class="cat-break-name">${cat.label}</td>
        <td class="fin-cell-num cat-break-amount">${real > 0 ? formatEur(real) : '—'}</td>
        <td class="cat-break-count">${catCounts[cat.id] > 0 ? catCounts[cat.id] + ' mov.' : '—'}</td>
        <td class="cat-break-bar-cell">
          <div class="cat-break-bar-wrap">
            <div class="cat-break-bar" style="width:${pct.toFixed(1)}%"></div>
          </div>
          <span class="cat-break-pct">${pct > 0 ? pct.toFixed(0) + '%' : ''}</span>
        </td>
        ${hasBudget ? `
        <td class="fin-cell-num cat-break-budget">${bgt > 0 ? formatEur(bgt) : '—'}</td>
        <td class="fin-cell-num ${over ? 'fin-cell-negative' : (diff !== null && diff < 0 ? 'fin-cell-positive' : '')}">${diff !== null ? (diff >= 0 ? '+' : '') + formatEur(diff) : '—'}</td>
        <td class="cat-break-exec-cell">
          ${bgt > 0 ? `
            <div class="budget-exec-bar-wrap">
              <div class="budget-exec-bar${over ? ' over' : ''}" style="width:${execPct.toFixed(0)}%"></div>
            </div>
            <span class="cat-break-pct">${(real / bgt * 100).toFixed(0)}%</span>
          ` : '—'}
        </td>` : ''}
      </tr>
    `;
  }).join('');

  const budgetHdrs = hasBudget
    ? `<th class="fin-cell-num" style="color:var(--muted)">Presupuesto</th>
       <th class="fin-cell-num" style="color:var(--muted)">Diferencia</th>
       <th style="color:var(--muted)">Ejecución</th>`
    : '';

  const budgetSalesRow = hasBudget && budget.ventas > 0 ? `
    <tr class="budget-sales-row">
      <td colspan="4">🎯 Meta de ventas</td>
      <td class="fin-cell-num">${formatEur(budget.ventas)}</td>
      <td class="fin-cell-num ${totSales >= budget.ventas ? 'fin-cell-positive' : 'fin-cell-negative'}">
        ${totSales > 0 ? (totSales >= budget.ventas ? '+' : '') + formatEur(totSales - budget.ventas) : '—'}
      </td>
      <td class="cat-break-exec-cell">
        ${totSales > 0 ? `
          <div class="budget-exec-bar-wrap">
            <div class="budget-exec-bar" style="width:${Math.min(totSales/budget.ventas*100,120).toFixed(0)}%;background:var(--blue)"></div>
          </div>
          <span class="cat-break-pct">${(totSales/budget.ventas*100).toFixed(0)}%</span>
        ` : '—'}
      </td>
    </tr>` : '';

  document.querySelector('#finMonthlyCatBreakdown').innerHTML = `
    <div class="cat-break-header">
      <span class="cat-break-title">Gastos por concepto · ${MONTH_NAMES[month]} ${year}</span>
      <span class="cat-break-total-label">Total gastos: <strong>${formatEur(totalExpCat)}</strong>
        &nbsp;·&nbsp; Ventas: <strong>${formatEur(totSales)}</strong>
        &nbsp;·&nbsp; Resultado: <strong class="${resClass}">${(resultado >= 0 ? '+' : '') + formatEur(resultado)}</strong>
      </span>
    </div>
    <div style="overflow-x:auto">
      <table class="fin-table cat-break-table">
        <thead><tr>
          <th>Concepto</th>
          <th class="fin-cell-num">Real</th>
          <th>Mov.</th>
          <th>% del total</th>
          ${budgetHdrs}
        </tr></thead>
        <tbody>${catRows}</tbody>
        <tfoot>
          ${budgetSalesRow}
          <tr class="fin-total-row">
            <td>Total gastos</td>
            <td class="fin-cell-num">${formatEur(totalExpCat)}</td>
            <td class="cat-break-count">${monthExp.length} mov.</td>
            <td></td>
            ${hasBudget ? `
              <td class="fin-cell-num">${Object.values(budget).filter((v,i) => EXPENSE_CATEGORIES[i]).reduce((s,v)=>s+(v||0),0) > 0
                ? formatEur(EXPENSE_CATEGORIES.reduce((s,c) => s + (budget[c.id]||0), 0)) : '—'}</td>
              <td></td><td></td>` : ''}
          </tr>
        </tfoot>
      </table>
    </div>
  `;
  appendMonthlyResultSummary(totSales, totalExpCat, resultado, resClass);
}

// El resumen final se agrega al pie del desglose mensual.
function appendMonthlyResultSummary(totSales, totalExpenses, result, resultClass) {
  const container = document.querySelector('#finMonthlyCatBreakdown');
  if (!container) return;
  container.insertAdjacentHTML('beforeend', `
    <div class="monthly-result-summary">
      <div><span>Ventas</span><strong>${formatEur(totSales)}</strong></div>
      <div><span>Total gastos</span><strong>${formatEur(totalExpenses)}</strong></div>
      <div><span>Resultado del mes</span><strong class="${resultClass}">${result >= 0 ? '+' : ''}${formatEur(result)}</strong></div>
    </div>`);
}

// -------- P&L --------

function renderFinPnl() {
  document.querySelector('#finPnlYear').textContent = finPnlYear;
  const groupIds = PNL_EXPENSE_GROUPS.map((group) => group.id);
  const locationSales = getLocationSales();
  const locationExpenses = getLocationExpenses();
  const yearTotByGroup = {};
  groupIds.forEach((id) => { yearTotByGroup[id] = 0; });
  let yearTotSales = 0, yearTotExp = 0;

  const rows = MONTH_NAMES.map((monthName, mi) => {
    const monthKey = `${finPnlYear}-${String(mi + 1).padStart(2, '0')}`;
    const mSales = locationSales.filter((s) => s.date.startsWith(monthKey)).reduce((s, t) => s + t.total, 0);
    const byGroup = {};
    groupIds.forEach((id) => { byGroup[id] = 0; });
    // Para gastos diferidos TC usar dueDate; para el resto usar date
    locationExpenses.filter((e) => {
      const effectiveDate = e.accountingDate || ((e.isDiferido && e.dueDate) ? e.dueDate : e.date);
      return effectiveDate.startsWith(monthKey);
    }).forEach((e) => {
      const groupId = getPnlExpenseGroupId(e.category);
      byGroup[groupId] += Number(e.amount || 0);
    });
    const mExp = groupIds.reduce((sum, id) => sum + byGroup[id], 0);
    const mResult = mSales - mExp;
    yearTotSales += mSales;
    yearTotExp += mExp;
    groupIds.forEach((id) => { yearTotByGroup[id] += byGroup[id]; });
    const hasData = mSales > 0 || mExp > 0;
    const rClass = mResult > 0 ? 'fin-cell-positive' : mResult < 0 ? 'fin-cell-negative' : '';
    return `<tr${!hasData ? ' class="fin-row-empty"' : ''}>
      <td>${monthName}</td>
      <td class="fin-cell-num">${mSales > 0 ? formatEur(mSales) : '—'}</td>
      ${groupIds.map((id) => `<td class="fin-cell-num">${byGroup[id] > 0 ? formatEur(byGroup[id]) : '—'}</td>`).join('')}
      <td class="fin-cell-num">${mExp > 0 ? formatEur(mExp) : '—'}</td>
      <td class="fin-cell-num ${rClass}">${hasData ? (mResult >= 0 ? '+' : '') + formatEur(mResult) : '—'}</td>
    </tr>`;
  }).join('');

  const yearResult = yearTotSales - yearTotExp;
  const yearRClass = yearResult >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';

  document.querySelector('#finPnlTable').innerHTML = `
    <table class="fin-table">
      <thead><tr>
        <th>Mes</th>
        <th class="fin-cell-num">Ventas</th>
        ${PNL_EXPENSE_GROUPS.map((group) => `<th class="fin-cell-num" style="font-size:0.76rem">${group.label}</th>`).join('')}
        <th class="fin-cell-num">Total gastos</th>
        <th class="fin-cell-num">Resultado</th>
      </tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="fin-total-row">
        <td>Total ${finPnlYear}</td>
        <td class="fin-cell-num">${formatEur(yearTotSales)}</td>
        ${groupIds.map((id) => `<td class="fin-cell-num">${yearTotByGroup[id] > 0 ? formatEur(yearTotByGroup[id]) : '—'}</td>`).join('')}
        <td class="fin-cell-num">${formatEur(yearTotExp)}</td>
        <td class="fin-cell-num ${yearRClass}">${(yearResult >= 0 ? '+' : '') + formatEur(yearResult)}</td>
      </tr></tfoot>
    </table>
  `;
}

// -------- HANDLERS --------

function setManualSaleSaveStatus(message = '', status = '') {
  const element = document.querySelector('#finManualSaleSaveStatus');
  if (!element) return;
  element.textContent = message;
  element.dataset.status = status;
}

function updateManualSaleCourseField() {
  const course = document.querySelector('#finManualSaleCourse').checked;
  const field = document.querySelector('#finManualSaleCountField');
  const input = document.querySelector('#finManualSaleCount');
  field.hidden = course;
  input.disabled = course;
  input.required = !course;
  if (course) input.value = '';
}

function resetManualSaleForm() {
  finEditingManualSaleId = null;
  document.querySelector('#finManualSaleForm').reset();
  document.querySelector('#finManualSaleDate').value = toDateInput(new Date());
  document.querySelector('#finManualSaleSubmit').textContent = 'Agregar venta';
  document.querySelector('#finManualSaleCancel').hidden = true;
  updateManualSaleCourseField();
  setManualSaleSaveStatus();
}

function startEditingManualSale(id) {
  const sale = state.sales.find((item) => String(item.id) === String(id) && belongsToActiveLocation(item));
  if (!sale || !['manual', 'course'].includes(sale._source)) return;
  finEditingManualSaleId = sale.id;
  document.querySelector('#finManualSaleDate').value = sale.date;
  document.querySelector('#finManualSaleCourse').checked = sale._source === 'course';
  updateManualSaleCourseField();
  document.querySelector('#finManualSaleCount').value = sale._source === 'course' ? '' : saleTicketCount(sale);
  document.querySelector('#finManualSaleTotal').value = Number(sale.total || 0);
  document.querySelector('#finManualSaleSubmit').textContent = 'Guardar cambios';
  document.querySelector('#finManualSaleCancel').hidden = false;
  setManualSaleSaveStatus('Editando solo esta venta; Bistrosoft no se modificará.', '');
  document.querySelector('#finManualSaleForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function deleteManualSale(id) {
  if (finManualSaleSaving) return;
  const sale = state.sales.find((item) => String(item.id) === String(id) && belongsToActiveLocation(item));
  if (!sale || !['manual', 'course'].includes(sale._source)) return;
  if (!confirm(`¿Borrar solo ${sale._source === 'course' ? 'este curso' : 'esta venta suelta'} del ${formatHumanDate(sale.date)} por ${formatEur(sale.total)}? Bistrosoft no se tocará.`)) return;
  finManualSaleSaving = true;
  setManualSaleSaveStatus('Confirmando el borrado en Netlify...', 'saving');
  try {
    const result = await sendSharedMutation('/api/manual-sale', {
      action: 'delete', saleId: sale.id, locationId: activeLocationId,
      expectedUpdatedAt: sale.updatedAt || '',
    }, 'No se pudo borrar la venta en Netlify.');
    if (!result.ok) {
      setManualSaleSaveStatus(result.error, 'error');
      alert(result.error || 'La venta no se borró porque Netlify no confirmó el cambio.');
      return;
    }
    state.sales = state.sales.filter((item) => item.id !== sale.id);
    state.salesDeletionTombstones = { ...(state.salesDeletionTombstones || {}), [sale.id]: new Date().toISOString() };
    saveState({ shared: false });
    if (finEditingManualSaleId === sale.id) resetManualSaleForm();
    render();
    setManualSaleSaveStatus(result.local ? 'Borrado solo en este navegador.' : 'Venta borrada y confirmada en Netlify.', result.local ? '' : 'success');
  } finally {
    finManualSaleSaving = false;
  }
}

async function handleManualSaleForm(event) {
  event.preventDefault();
  if (finManualSaleSaving) return;
  const date = document.querySelector('#finManualSaleDate').value;
  const course = document.querySelector('#finManualSaleCourse').checked;
  const count = course ? 0 : Number(document.querySelector('#finManualSaleCount').value);
  const total = Number(document.querySelector('#finManualSaleTotal').value || 0);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    alert('Elegí una fecha válida.');
    return;
  }
  if (!course && (!Number.isInteger(count) || count < 1)) {
    alert('La cantidad de tickets debe ser al menos 1.');
    return;
  }
  if (!Number.isFinite(total) || total <= 0) {
    alert('El total vendido debe ser mayor a 0.');
    return;
  }

  const existing = finEditingManualSaleId
    ? state.sales.find((sale) => sale.id === finEditingManualSaleId && belongsToActiveLocation(sale))
    : null;
  if (finEditingManualSaleId && (!existing || !['manual', 'course'].includes(existing._source))) {
    setManualSaleSaveStatus('Esta venta ya no está disponible. Actualizá la página.', 'error');
    return;
  }
  const sale = {
    ...(existing || {}),
    id: existing?.id || `manual-sale-${activeLocationId}-${date}-${createId()}`,
    locationId: activeLocationId,
    date,
    time: '',
    ticketNumber: `${course ? 'course' : 'manual'}-${date}`,
    total,
    count,
    items: [],
    paymentMethod: course ? 'Curso' : 'Manual',
    _source: course ? 'course' : 'manual',
    _isSummary: true,
    createdAt: existing?.createdAt || new Date().toISOString(),
  };
  finManualSaleSaving = true;
  document.querySelector('#finManualSaleSubmit').disabled = true;
  setManualSaleSaveStatus('Confirmando la venta en Netlify...', 'saving');
  try {
    const result = await sendSharedMutation('/api/manual-sale', {
      action: 'upsert', sale, ...(existing ? { expectedUpdatedAt: existing.updatedAt || '' } : {}),
    }, 'No se pudo guardar la venta en Netlify.');
    if (!result.ok) {
      setManualSaleSaveStatus(result.error, 'error');
      alert(result.error || 'La venta no quedó guardada en Netlify. Los datos siguen en el formulario.');
      return;
    }
    const confirmed = result.payload?.sale || sale;
    state.sales = [...state.sales.filter((item) => item.id !== sale.id), confirmed];
    saveState({ shared: false });
    resetManualSaleForm();
    render();
    setManualSaleSaveStatus(result.local ? 'Guardado solo en este navegador.' : 'Venta guardada y confirmada en Netlify.', result.local ? '' : 'success');
  } finally {
    finManualSaleSaving = false;
    document.querySelector('#finManualSaleSubmit').disabled = false;
  }
}

async function handleSalesCsvImport(event) {
  event.preventDefault();
  if (!finPendingFile) {
    alert('Primero seleccioná un archivo Excel (.xlsx) o CSV desde el botón "Seleccionar archivo".');
    return;
  }

  let parseResult;
  try {
    parseResult = await parseSalesFile(finPendingFile);
  } catch (err) {
    alert('No se pudo leer el archivo: ' + err.message);
    return;
  }

  const { tickets: imported, debugInfo } = parseResult;
  if (!imported.length) {
    alert(
      'No se pudo interpretar el archivo.\n\n' +
      '🔍 Diagnóstico:\n' + JSON.stringify(debugInfo, null, 2) + '\n\n' +
      'Mandá este mensaje para ajustar el parser.'
    );
    return;
  }

  const syncedDates = new Set(getLocationSales()
    .filter((sale) => sale._source === 'bistrosoft').map((sale) => sale.date));
  const importable = imported.filter((ticket) => !syncedDates.has(ticket.date));
  if (!importable.length) {
    alert('Esos días ya están sincronizados desde Bistrosoft. No se importó el archivo para evitar duplicar ventas. Usá la sincronización para corregirlos.');
    return;
  }
  const dates = [...new Set(importable.map((ticket) => ticket.date))].sort();
  const taggedImported = importable.map((ticket) => ({ ...ticket, locationId: activeLocationId, _source: 'file' }));
  state.sales = [
    ...state.sales.filter((sale) => !belongsToActiveLocation(sale) || !dates.includes(sale.date)
      || sale._source === 'bistrosoft' || sale._source === 'manual' || sale._source === 'course'),
    ...taggedImported,
  ];

  finPendingFile = null;
  document.querySelector('#finFileInput').value = '';
  document.querySelector('#finFileInfo').style.display = 'none';

  saveState();
  render();
  const importedTickets = importable.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  const skipped = imported.length - importable.length;
  alert(`✓ ${importedTickets} tickets importados (${dates.length} día${dates.length > 1 ? 's' : ''}: ${dates[0]}${dates.length > 1 ? ' → ' + dates[dates.length - 1] : ''}).${skipped ? ` Se omitieron ${skipped} registros de días ya sincronizados para evitar duplicados.` : ''}`);
}

/** Enrutador: elige parser según extensión del archivo */
async function parseSalesFile(file) {
  const name = file.name.toLowerCase();
  if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
    return parseXlsxSalesFile(file);
  }
  const text = await file.text();
  return parseBistrosoftCsv(text);
}

/** Parser XLSX: lee filas nativas con SheetJS (cellDates:true → Date objects reales).
 *  Evita toda conversión a CSV y sus problemas de formato de fecha. */
async function parseXlsxSalesFile(file) {
  if (!window.XLSX) throw new Error('Librería Excel (SheetJS) no cargada. Verificar conexión a internet.');
  const buffer = await file.arrayBuffer();
  const wb = window.XLSX.read(buffer, { type: 'array', cellDates: true });
  const ws = wb.Sheets[wb.SheetNames[0]];
  // Obtener filas como arrays de valores nativos (Date para fechas, number para números)
  const rows = window.XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null });
  return parseBistrosoftRowsXlsx(rows);
}

/** Convierte un valor de celda de Excel a string YYYY-MM-DD */
function xlsxDateToIso(val) {
  if (!val) return null;
  // JS Date object (cellDates:true)
  if (val instanceof Date) {
    if (isNaN(val.getTime())) return null;
    const y = val.getFullYear();
    const m = String(val.getMonth() + 1).padStart(2, '0');
    const d = String(val.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
  // Número serial de Excel (fallback sin cellDates)
  if (typeof val === 'number' && val > 40000) {
    try {
      const info = window.XLSX.SSF.parse_date_code(val);
      if (info && info.y) return `${info.y}-${String(info.m).padStart(2,'0')}-${String(info.d).padStart(2,'0')}`;
    } catch (_) {}
  }
  // String: intentar parsear con parseBsDate
  return parseBsDate(String(val));
}

/** Parser de rows nativas de SheetJS para exports de Bistrosoft */
function parseBistrosoftRowsXlsx(rows) {
  const normalizeH = (v) => String(v || '').trim().toLowerCase()
    .replace(/[áàä]/g,'a').replace(/[éèë]/g,'e').replace(/[íì]/g,'i')
    .replace(/[óò]/g,'o').replace(/[úù]/g,'u').replace(/[^a-z0-9]/g,'_');

  // Buscar fila de headers: la que tenga una celda exactamente igual a 'fecha'
  let headerRowIdx = -1;
  let headerRow = null;
  for (let i = 0; i < Math.min(15, rows.length); i++) {
    const row = rows[i] || [];
    if (row.some((c) => normalizeH(c) === 'fecha' || normalizeH(c) === 'date')) {
      headerRowIdx = i;
      headerRow = row;
      break;
    }
  }

  const debugInfo = { headerRowIdx, rawHeader: headerRow };
  if (headerRowIdx < 0) return { tickets: [], debugInfo };

  const headers = headerRow.map(normalizeH);
  debugInfo.headers = headers;

  const findIdx = (candidates) => {
    for (const c of candidates) {
      const i = headers.indexOf(c);
      if (i >= 0) return i;
    }
    for (const c of candidates) {
      const i = headers.findIndex((h) => h.includes(c));
      if (i >= 0) return i;
    }
    return -1;
  };

  const isVentasDiario = headers.some((h) => h.includes('cantidad_ventas') || h.includes('total_de_ventas'));
  debugInfo.formato = isVentasDiario ? 'ventas_diario' : 'tickets';

  const dataRows = rows.slice(headerRowIdx + 1);

  if (isVentasDiario) {
    const idx = {
      fecha:    findIdx(['fecha','date']),
      total:    findIdx(['total_de_ventas','total']),
      cantidad: findIdx(['cantidad_ventas','cantidad']),
      efectivo: findIdx(['efectivo']),
      tarjetas: findIdx(['tarjetas']),
    };
    debugInfo.idx = idx;

    const tickets = [];
    for (const row of dataRows) {
      if (!row || row.every((c) => c === null || c === '')) continue;
      // Saltar fila de totales
      if (normalizeH(row[0]) === 'totales' || normalizeH(row[0]) === 'total') continue;

      const date = xlsxDateToIso(idx.fecha >= 0 ? row[idx.fecha] : null);
      if (!date) continue;

      const rawTotal = idx.total >= 0 ? row[idx.total] : null;
      const total = typeof rawTotal === 'number' ? rawTotal : parseEuroNum(String(rawTotal || '0'));
      if (total <= 0) continue;

      const rawCant = idx.cantidad >= 0 ? row[idx.cantidad] : null;
      const count = Math.max(1, Math.round(typeof rawCant === 'number' ? rawCant : parseEuroNum(String(rawCant || '1'))));

      const efectivo = typeof row[idx.efectivo] === 'number' ? row[idx.efectivo] : parseEuroNum(String(row[idx.efectivo] || '0'));
      const tarjetas = typeof row[idx.tarjetas] === 'number' ? row[idx.tarjetas] : parseEuroNum(String(row[idx.tarjetas] || '0'));
      let paymentMethod = efectivo > 0 && tarjetas === 0 ? 'Efectivo'
        : tarjetas > 0 && efectivo === 0 ? 'Tarjeta'
        : efectivo > 0 || tarjetas > 0 ? 'Mixto' : '';

      tickets.push({ id: createId(), date, time: '', ticketNumber: `day-${date}`, total, count, items: [], paymentMethod, _isSummary: true });
    }
    return { tickets, debugInfo };
  }

  // Formato por ticket / artículo: convertir a CSV y usar parser existente
  const csvLines = rows.map((row) =>
    (row || []).map((c) => {
      if (c instanceof Date) return xlsxDateToIso(c) || '';
      return String(c ?? '');
    }).join(';')
  );
  return parseBistrosoftCsv(csvLines.join('\n'));
}

async function handleExpenseForm(event) {
  event.preventDefault();
  const submitButton = document.querySelector('#finExpSubmitBtn');
  const existingExpense = finEditingExpenseId
    ? state.expenses.find((expense) => expense.id === finEditingExpenseId)
    : null;
  submitButton.disabled = true;
  setExpensePersistenceStatus('Guardando y confirmando en Netlify...', 'saving');
  try {
    if (existingExpense?._source === 'bistrosoft') {
      const category = document.querySelector('#finExpCategory').value;
      const result = await persistExpenseMutation({
        action: 'categorize',
        category,
        expense: {
          id: existingExpense.id,
          bistroId: existingExpense.bistroId,
          locationId: existingExpense.locationId,
        },
      });
      if (!result.ok) throw new Error(result.error || 'Netlify no confirmó la categoría.');
      const referenceKeys = new Set(expenseOverrideKeys(existingExpense));
      setExpenseCategoryOverride(existingExpense, category);
      state.expenses = state.expenses.map((expense) =>
        expenseOverrideKeys(expense).some((key) => referenceKeys.has(key))
          ? { ...expense, category }
          : expense
      );
      showSavedExpenseInCurrentList({ ...existingExpense, category });
      resetExpenseForm({ keepViewport: true });
      saveState({ shared: false });
      render();
      setExpensePersistenceStatus(
        expensePersistenceMessage(result, 'Categoría guardada y confirmada en Netlify.'),
        result.local ? 'warning' : 'success',
      );
      return;
    }

    const isDif = document.querySelector('#finExpDiferido').checked;
    const expData = {
      date:        document.querySelector('#finExpDate').value,
      amount:      parseFloat(document.querySelector('#finExpAmount').value),
      category:    document.querySelector('#finExpCategory').value,
      supplier:    document.querySelector('#finExpSupplier').value.trim(),
      description: document.querySelector('#finExpDesc').value.trim(),
      isDiferido:  isDif,
      dueDate:     isDif ? document.querySelector('#finExpDueDate').value : null,
      paymentMethod: isDif ? 'tc' : 'efectivo',
      locationId:   normalizeLocationId(existingExpense?.locationId || activeLocationId),
    };
    if (expData.date.slice(0, 7) !== monthInputValue(finActiveMonth)) {
      const proceed = confirm(`Estás viendo ${expenseMonthLabel(monthInputValue(finActiveMonth))}, pero este gasto quedará en ${expenseMonthLabel(expData.date)}. ¿Guardar igualmente?`);
      if (!proceed) {
        setExpensePersistenceStatus('Guardado cancelado. Revisá la fecha del gasto.', 'warning');
        return;
      }
    }
    const draftKey = JSON.stringify(expData);
    if (!existingExpense && pendingExpenseDraft?.key !== draftKey) {
      pendingExpenseDraft = { key: draftKey, id: createId(), createdAt: new Date().toISOString() };
    }
    const expense = existingExpense
      ? { ...existingExpense, ...expData }
      : { id: pendingExpenseDraft.id, ...expData, createdAt: pendingExpenseDraft.createdAt };
    const result = await persistExpenseMutation({
      action: 'upsert', expense,
      ...(existingExpense ? { expectedUpdatedAt: existingExpense.updatedAt || null } : {}),
    });
    if (!result.ok) throw new Error(result.error || 'Netlify no confirmó el gasto.');
    pendingExpenseDraft = null;
    const persistedExpense = result.payload?.expense || expense;
    const existingIndex = state.expenses.findIndex((item) => item.id === persistedExpense.id);
    if (existingIndex >= 0) state.expenses[existingIndex] = persistedExpense;
    else state.expenses.push(persistedExpense);
    if (state.expenseDeletionTombstones) delete state.expenseDeletionTombstones[persistedExpense.id];
    showSavedExpenseInCurrentList(persistedExpense);
    resetExpenseForm({ keepViewport: true });
    saveState({ shared: false });
    render();
    setExpensePersistenceStatus(
      expensePersistenceMessage(result, existingExpense
        ? 'Cambios guardados y confirmados en Netlify.'
        : 'Gasto guardado y confirmado en Netlify.'),
      result.local ? 'warning' : 'success',
    );
  } catch (error) {
    const message = error.message || 'No se pudo guardar el gasto en Netlify.';
    setExpensePersistenceStatus(message, 'error');
    alert(message + ' Los datos quedan en el formulario.');
  } finally {
    submitButton.disabled = false;
  }
}

// -------- CSV PARSER --------

function parseBistrosoftCsv(csv) {
  const allLines = csv.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (allLines.length < 2) return { tickets: [], debugInfo: { sep: '?', headerRow: -1, rawHeaders: '', headers: [] } };

  // Detectar separador mirando las primeras líneas con más columnas
  const sep = allLines.slice(0, 5).some((l) => l.split(';').length > l.split(',').length) ? ';' : ',';

  // Buscar la fila de headers en las primeras 10 líneas
  // (Bistrosoft suele tener 1-3 filas de título/metadata antes de las columnas)
  const KNOWN_HEADER_WORDS = ['fecha', 'date', 'ticket', 'total', 'importe', 'articulo', 'artículo',
    'hora', 'producto', 'cantidad', 'unidades', 'precio', 'cobro', 'pago', 'numero', 'número',
    'venta', 'concepto', 'descripcion', 'descripción', 'mesa', 'mozo', 'empleado'];

  let headerRowIdx = -1;
  let headers = [];
  const scanLimit = Math.min(15, allLines.length);

  const normalizeHeader = (h) =>
    h.trim().toLowerCase().replace(/['"]/g, '')
     .replace(/[áàâä]/g,'a').replace(/[éèêë]/g,'e')
     .replace(/[íìîï]/g,'i').replace(/[óòôö]/g,'o').replace(/[úùûü]/g,'u')
     .replace(/[^a-z0-9]/g,'_');

  // Primera pasada: fila que tenga "fecha" o "date" como columna exacta (más fiable)
  for (let i = 0; i < scanLimit; i++) {
    const cols = allLines[i].split(sep).map(normalizeHeader);
    if (cols.some((c) => c === 'fecha' || c === 'date' || c === 'f_')) {
      headerRowIdx = i;
      headers = cols;
      break;
    }
  }

  // Segunda pasada (fallback): ≥3 columnas que coincidan con palabras clave
  if (headerRowIdx < 0) {
    for (let i = 0; i < scanLimit; i++) {
      const cols = allLines[i].split(sep).map(normalizeHeader);
      const matches = cols.filter((c) => KNOWN_HEADER_WORDS.some((w) => c === w || c.startsWith(w + '_')));
      if (matches.length >= 3) {
        headerRowIdx = i;
        headers = cols;
        break;
      }
    }
  }

  const debugInfo = {
    sep,
    headerRow: headerRowIdx,
    rawHeaders: headerRowIdx >= 0 ? allLines[headerRowIdx] : '(no se encontró fila de encabezados)',
    headers,
  };

  if (headerRowIdx < 0) return { tickets: [], debugInfo };

  // Líneas de datos: todo lo que viene después de la fila de headers
  const dataLines = allLines.slice(headerRowIdx + 1);

  // Detectar subtipo: resumen diario (1 fila/día) vs artículos (1 fila/ítem) vs tickets (1 fila/ticket)
  const isVentasDiario = headers.some((h) => h.includes('cantidad_ventas') || h.includes('total_de_ventas'));
  const isArticulos = !isVentasDiario && headers.some((h) =>
    h.includes('art') || h.includes('unidad') || (h.includes('cant') && !h.includes('cantidad_ventas'))
    || h.includes('producto') || h.includes('precio')
  );

  const tickets = isVentasDiario
    ? parseBistrosoftVentasDiario(dataLines, headers, sep)
    : isArticulos
      ? parseBistrosoftArticulos(dataLines, headers, sep)
      : parseBistrosoftSummary(dataLines, headers, sep);

  return { tickets, debugInfo };
}

function parseBistrosoftSummary(lines, headers, sep) {
  const idx = {
    ticket: findColIdx(headers, ['n__ticket','n_ticket','ticket','numero','n_','nro','n_comprobante','comprobante']),
    fecha:  findColIdx(headers, ['fecha','date','dia','f_']),
    hora:   findColIdx(headers, ['hora','time','hour']),
    total:  findColIdx(headers, ['total','importe','amount','venta','monto','precio_total']),
    pago:   findColIdx(headers, ['forma_de_pago','metodo_de_pago','pago','cobro','payment','medio_de_pago','fp']),
    items:  findColIdx(headers, ['art_culos','articulos','productos','lineas','items','detalle']),
    mesa:   findColIdx(headers, ['mesa','table']),
  };
  const tickets = [];
  for (let i = 0; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i], sep);
    if (cols.length < 2) continue;
    const date = parseBsDate(cols[idx.fecha] || '');
    if (!date) continue;
    const total = parseEuroNum(cols[idx.total] || '0');
    if (total <= 0) continue;
    const items = parseInlineItems(idx.items >= 0 ? (cols[idx.items] || '') : '');
    tickets.push({
      id: createId(),
      date,
      time: idx.hora >= 0 ? (cols[idx.hora] || '') : '',
      ticketNumber: idx.ticket >= 0 ? (cols[idx.ticket] || String(i)) : String(i),
      total,
      items,
      paymentMethod: idx.pago >= 0 ? (cols[idx.pago] || '') : '',
    });
  }
  return tickets;
}

/** Parser para "Reporte de Ventas por Día" de Bistrosoft:
 *  1 fila por día → se crea 1 registro con campo `count` = Cantidad Ventas.
 *  calcDayMetrics utiliza saleTicketCount para el conteo de tickets. */
function parseBistrosoftVentasDiario(lines, headers, sep) {
  const idx = {
    fecha:    findColIdx(headers, ['fecha','date']),
    total:    findColIdx(headers, ['total_de_ventas','total','importe','venta']),
    cantidad: findColIdx(headers, ['cantidad_ventas','cantidad','cant_ventas','cant']),
    efectivo: findColIdx(headers, ['efectivo']),
    tarjetas: findColIdx(headers, ['tarjetas']),
    online:   findColIdx(headers, ['online']),
  };
  const tickets = [];
  for (let i = 0; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i], sep);
    if (cols.length < 2) continue;
    // Saltar fila de totales
    const firstVal = (cols[0] || '').trim().toLowerCase().replace(/['"]/g,'');
    if (firstVal === 'totales' || firstVal === 'total') continue;

    const date = parseBsDate(cols[idx.fecha] || '');
    if (!date) continue;
    const total = parseEuroNum(cols[idx.total] || '0');
    if (total <= 0) continue;
    const count = Math.max(1, Math.round(parseEuroNum(cols[idx.cantidad] || '1')));

    // Medio de pago predominante
    const efectivo = idx.efectivo >= 0 ? parseEuroNum(cols[idx.efectivo] || '0') : 0;
    const tarjetas = idx.tarjetas >= 0 ? parseEuroNum(cols[idx.tarjetas] || '0') : 0;
    const online   = idx.online   >= 0 ? parseEuroNum(cols[idx.online]   || '0') : 0;
    let paymentMethod = '';
    if (efectivo > 0 && tarjetas === 0 && online === 0) paymentMethod = 'Efectivo';
    else if (tarjetas > 0 && efectivo === 0) paymentMethod = 'Tarjeta';
    else if (efectivo > 0 || tarjetas > 0) paymentMethod = 'Mixto';

    tickets.push({
      id: createId(),
      date,
      time: '',
      ticketNumber: `day-${date}`,
      total,
      count,          // ← nº real de tickets del día
      items: [],
      paymentMethod,
      _isSummary: true,
    });
  }
  return tickets;
}

function parseBistrosoftArticulos(lines, headers, sep) {
  const idx = {
    ticket:   findColIdx(headers, ['n__ticket','n_ticket','ticket','numero','nro','n_comprobante','comprobante']),
    fecha:    findColIdx(headers, ['fecha','date','dia']),
    hora:     findColIdx(headers, ['hora','time']),
    articulo: findColIdx(headers, ['art_culo','articulo','producto','descripcion','descripcion','item','concepto','nombre']),
    unidades: findColIdx(headers, ['unidades','cantidad','cant','qty','units']),
    precio:   findColIdx(headers, ['precio','pvp','price','p_vp','precio_unitario','pu']),
    total:    findColIdx(headers, ['total','importe','subtotal','monto']),
    pago:     findColIdx(headers, ['forma_de_pago','metodo_de_pago','pago','cobro','payment','medio_de_pago','fp']),
  };
  const ticketMap = new Map();
  for (let i = 0; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i], sep);
    if (cols.length < 2) continue;
    const date = parseBsDate(cols[idx.fecha] || '');
    if (!date) continue;
    const ticketNum = idx.ticket >= 0 ? (cols[idx.ticket] || String(i)) : String(i);
    const key = `${date}-${ticketNum}`;
    if (!ticketMap.has(key)) {
      ticketMap.set(key, {
        id: createId(), date,
        time: idx.hora >= 0 ? (cols[idx.hora] || '') : '',
        ticketNumber: ticketNum, total: 0, items: [],
        paymentMethod: idx.pago >= 0 ? (cols[idx.pago] || '') : '',
      });
    }
    const t = ticketMap.get(key);
    const name = idx.articulo >= 0 ? (cols[idx.articulo] || '').trim() : '';
    const qty = Math.round(parseEuroNum(cols[idx.unidades] || '1') || 1);
    const price = parseEuroNum(idx.precio >= 0 ? (cols[idx.precio] || '0') : '0');
    const lineTotal = parseEuroNum(idx.total >= 0 ? (cols[idx.total] || '0') : '0');
    if (name) {
      const itemTotal = lineTotal || price * qty;
      t.items.push({ name, qty, price, total: itemTotal });
      t.total += itemTotal;
    }
  }
  return Array.from(ticketMap.values()).filter((t) => t.total > 0);
}

function findColIdx(headers, candidates) {
  for (const c of candidates) {
    const i = headers.indexOf(c);
    if (i >= 0) return i;
  }
  for (const c of candidates) {
    const i = headers.findIndex((h) => h.includes(c));
    if (i >= 0) return i;
  }
  return -1;
}

function parseBsDate(str) {
  str = str.trim().replace(/['"]/g, '');
  let m = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return str;
  m = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2})$/);
  if (m) return `20${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  return null;
}

function parseEuroNum(str) {
  str = String(str).trim().replace(/['"€$\s]/g, '');
  if (/^\d{1,3}(\.\d{3})*(,\d+)?$/.test(str)) str = str.replace(/\./g, '').replace(',', '.');
  else str = str.replace(',', '.');
  return parseFloat(str) || 0;
}

function parseInlineItems(str) {
  if (!str) return [];
  return str.split(/[,;]/).flatMap((part) => {
    part = part.trim();
    const m = part.match(/^(.+?)\s*[xX×]\s*(\d+)$/);
    if (m) return [{ name: m[1].trim(), qty: parseInt(m[2]), price: 0 }];
    return part ? [{ name: part, qty: 1, price: 0 }] : [];
  });
}

function splitCsvLine(line, sep) {
  const result = [];
  let cur = '', inQ = false;
  for (const ch of line) {
    if (ch === '"') { inQ = !inQ; }
    else if (ch === sep && !inQ) { result.push(cur.trim()); cur = ''; }
    else { cur += ch; }
  }
  result.push(cur.trim());
  return result;
}

// -------- PRESUPUESTO --------

function renderFinPresupuesto() {
  const el = document.querySelector('#finPresupuestoContent');
  if (!el) return;

  const monthKey   = monthInputValue(finActiveMonth);
  const monthLabel = `${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;

  const locationBudgets = getLocationBudgets();
  let budget = locationBudgets[monthKey];
  if (!budget) {
    const previousMonth = new Date(finActiveMonth.getFullYear(), finActiveMonth.getMonth() - 1, 1);
    const previousKey = monthInputValue(previousMonth);
    budget = locationBudgets[previousKey]
      ? structuredClone(locationBudgets[previousKey])
      : {};
  }

  // Gastos reales del mes por categoría
  const realExp = {};
  getLocationExpenses()
    .filter((e) => e.date.startsWith(monthKey))
    .forEach((e) => { realExp[e.category] = (realExp[e.category] || 0) + e.amount; });

  // Ventas reales
  const realSales    = getLocationSales().filter((s) => s.date.startsWith(monthKey)).reduce((s, t) => s + t.total, 0);
  const budgetSales  = parseFloat(budget['ventas']) || 0;
  const salesDiff    = realSales - budgetSales;
  const salesDiffCls = salesDiff >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';
  const salesExec    = budgetSales > 0 ? (realSales / budgetSales * 100).toFixed(0) + '%' : '—';

  // Función auxiliar para barra de ejecución
  const execBar = (real, budg) => {
    if (!budg) return '';
    const pct = Math.min(Math.round(real / budg * 100), 150);
    const color = real <= budg ? 'var(--blue)' : 'var(--danger)';
    return `<div class="fin-mini-bar-wrap" style="margin-top:4px"><div class="fin-mini-bar" style="width:${Math.min(pct,100)}%;background:${color}"></div></div>`;
  };

  // Fila ventas
  const salesRow = `
    <tr class="budget-sales-row">
      <td><strong>🎯 Objetivo ventas</strong></td>
      <td class="fin-cell-num">
        <div class="budget-input-wrap">
          <span class="budget-eur">€</span>
          <input class="budget-input" type="number" min="0" step="100"
            data-bkey="ventas" data-bmonth="${monthKey}"
            value="${budgetSales > 0 ? budgetSales.toFixed(0) : ''}" placeholder="0">
        </div>
      </td>
      <td class="fin-cell-num">${realSales > 0 ? formatEur(realSales) : '—'}</td>
      <td class="fin-cell-num ${budgetSales||realSales ? salesDiffCls : ''}">
        ${budgetSales||realSales ? (salesDiff>=0?'+':'') + formatEur(salesDiff) : '—'}
      </td>
      <td class="fin-cell-num">
        ${salesExec}
        ${budgetSales ? execBar(realSales, budgetSales) : ''}
      </td>
    </tr>
    <tr><td colspan="5" style="padding:0;background:var(--line);height:1px"></td></tr>`;

  // Filas de gastos por categoría
  let budgetTotalExp = 0, realTotalExp = 0;
  const expRows = EXPENSE_CATEGORIES.map((cat) => {
    const b = parseFloat(budget[cat.id]) || 0;
    const r = realExp[cat.id] || 0;
    budgetTotalExp += b;
    realTotalExp   += r;
    const diff    = b - r; // positivo = por debajo del presupuesto (bien)
    const diffCls = b||r ? (diff >= 0 ? 'fin-cell-positive' : 'fin-cell-negative') : '';
    const exec    = b > 0 ? (r / b * 100).toFixed(0) + '%' : (r > 0 ? '<span style="color:var(--danger)">sin presup.</span>' : '—');
    return `<tr>
      <td>${cat.label}</td>
      <td class="fin-cell-num">
        <div class="budget-input-wrap">
          <span class="budget-eur">€</span>
          <input class="budget-input" type="number" min="0" step="10"
            data-bkey="${cat.id}" data-bmonth="${monthKey}"
            value="${b > 0 ? b.toFixed(0) : ''}" placeholder="0">
        </div>
      </td>
      <td class="fin-cell-num">${r > 0 ? formatEur(r) : '—'}</td>
      <td class="fin-cell-num ${diffCls}">${b||r ? ((diff>=0?'+':'') + formatEur(diff)) : '—'}</td>
      <td class="fin-cell-num">${exec}${b ? execBar(r, b) : ''}</td>
    </tr>`;
  }).join('');

  // Totales y resultado
  const budgetResult = budgetSales - budgetTotalExp;
  const realResult   = realSales   - realTotalExp;
  const resDiff      = realResult  - budgetResult;
  const totExpDiff   = budgetTotalExp - realTotalExp;
  const totExpCls    = totExpDiff >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';
  const resCls       = realResult >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';
  const budResCls    = budgetResult >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';
  const resDiffCls   = resDiff >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';

  el.innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px">
      <h3 style="margin:0;color:var(--ink)">Presupuesto vs Real</h3>
      <div class="fin-month-nav" style="margin:0">
        <button id="budPrevMonth" class="icon-button" type="button">&#8249;</button>
        <strong style="min-width:130px;text-align:center">${monthLabel}</strong>
        <button id="budNextMonth" class="icon-button" type="button">&#8250;</button>
      </div>
      <span style="color:var(--muted);font-size:0.83rem">Los importes se guardan automáticamente</span>
    </div>
    <div style="overflow-x:auto">
      <table class="fin-table budget-table">
        <thead><tr>
          <th style="min-width:170px">Concepto</th>
          <th class="fin-cell-num" style="min-width:150px">Presupuesto</th>
          <th class="fin-cell-num">Real</th>
          <th class="fin-cell-num">Diferencia</th>
          <th class="fin-cell-num" style="min-width:100px">Ejecución</th>
        </tr></thead>
        <tbody>
          ${salesRow}
          ${expRows}
        </tbody>
        <tfoot>
          <tr class="fin-total-row">
            <td>Total gastos</td>
            <td class="fin-cell-num">${budgetTotalExp > 0 ? formatEur(budgetTotalExp) : '—'}</td>
            <td class="fin-cell-num">${realTotalExp > 0 ? formatEur(realTotalExp) : '—'}</td>
            <td class="fin-cell-num ${budgetTotalExp||realTotalExp ? totExpCls : ''}">
              ${budgetTotalExp||realTotalExp ? ((totExpDiff>=0?'+':'') + formatEur(totExpDiff)) : '—'}
            </td>
            <td class="fin-cell-num">
              ${budgetTotalExp > 0 ? (realTotalExp/budgetTotalExp*100).toFixed(0)+'%' : '—'}
              ${budgetTotalExp ? execBar(realTotalExp, budgetTotalExp) : ''}
            </td>
          </tr>
          <tr class="fin-total-row budget-result-row">
            <td><strong>Resultado</strong></td>
            <td class="fin-cell-num ${budResCls}">${budgetSales ? ((budgetResult>=0?'+':'') + formatEur(budgetResult)) : '—'}</td>
            <td class="fin-cell-num ${resCls}">${realSales||realTotalExp ? ((realResult>=0?'+':'') + formatEur(realResult)) : '—'}</td>
            <td class="fin-cell-num ${resDiffCls}">${budgetSales&&(realSales||realTotalExp) ? ((resDiff>=0?'+':'') + formatEur(resDiff)) : '—'}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>`;

  // Navegación de mes dentro del presupuesto
  el.querySelector('#budPrevMonth').addEventListener('click', () => {
    finActiveMonth = new Date(finActiveMonth.getFullYear(), finActiveMonth.getMonth() - 1, 1);
    renderFinMonthNav();
    renderFinPresupuesto();
  });
  el.querySelector('#budNextMonth').addEventListener('click', () => {
    finActiveMonth = new Date(finActiveMonth.getFullYear(), finActiveMonth.getMonth() + 1, 1);
    renderFinMonthNav();
    renderFinPresupuesto();
  });

  // Guardar presupuesto al cambiar un input
  el.querySelectorAll('.budget-input').forEach((input) => {
    input.addEventListener('change', (ev) => {
      const key   = ev.target.dataset.bkey;
      const month = ev.target.dataset.bmonth;
      const val   = parseFloat(ev.target.value) || 0;
      const budgets = ensureLocationBudgets();
      if (!budgets[month]) budgets[month] = {};
      if (val > 0) budgets[month][key] = val;
      else         delete budgets[month][key];
      if (activeLocationId === DEFAULT_LOCATION_ID) state.budgets = budgets;
      saveState();
      renderFinPresupuesto();
    });
  });
}

// -------- RESUMEN KPIs --------

function renderFinResumen() {
  const el = document.querySelector('#finResumenContent');
  if (!el) return;

  // Recoger todos los meses con datos
  const monthSet = new Set();
  const locationSales = getLocationSales();
  const locationExpenses = getLocationExpenses();
  locationSales.forEach((s) => monthSet.add(s.date.slice(0, 7)));
  locationExpenses.forEach((e) => monthSet.add(e.date.slice(0, 7)));
  const months = [...monthSet].sort();

  if (months.length === 0) {
    el.innerHTML = '<p style="color:var(--muted);padding:20px">Sin datos cargados todavía.</p>';
    return;
  }

  // Calcular métricas por mes
  const data = months.map((ym) => {
    const [y, m] = ym.split('-').map(Number);
    const sales    = locationSales.filter((s) => s.date.startsWith(ym));
    const expenses = locationExpenses.filter((e) => e.date.startsWith(ym));
    const totalSales    = sales.reduce((s, t) => s + t.total, 0);
    const totalTickets  = sales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
    const ticketSales = sales.reduce((sum, sale) => sum + saleTicketRevenue(sale), 0);
    const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
    const resultado     = totalSales - totalExpenses;
    const margen        = totalSales > 0 ? (resultado / totalSales) * 100 : 0;
    const avgTicket     = totalTickets > 0 ? ticketSales / totalTickets : 0;
    const daysWithSales = new Set(sales.map((s) => s.date)).size;
    const daysWithTickets = new Set(sales.filter((sale) => saleTicketCount(sale) > 0).map((sale) => sale.date)).size;
    const ticketsPerDay = daysWithTickets > 0 ? totalTickets / daysWithTickets : 0;
    const salesPerDay   = daysWithSales > 0 ? totalSales   / daysWithSales : 0;
    const crossSelling  = calculateCrossSelling(sales);
    const itemMetrics   = calculateItemMetrics(sales);
    return { ym, year: y, month: m - 1, totalSales, totalTickets, totalExpenses, resultado, margen, avgTicket, daysWithSales, ticketsPerDay, salesPerDay, crossSelling, itemMetrics };
  });

  const currentYM  = monthInputValue(finActiveMonth);

  // Totales acumulados HASTA el mes seleccionado (inclusive)
  const dataAcum   = data.filter((d) => d.ym <= currentYM);
  const totSales   = dataAcum.reduce((s, d) => s + d.totalSales, 0);
  const totExp     = dataAcum.reduce((s, d) => s + d.totalExpenses, 0);
  const totRes     = totSales - totExp;
  const totTickets = dataAcum.reduce((s, d) => s + d.totalTickets, 0);
  const totMargen  = totSales > 0 ? (totRes / totSales) * 100 : 0;

  // Mejor mes sobre todos los datos (sin filtro de fecha)
  const bestMonth  = data.reduce((a, b) => b.totalSales > a.totalSales ? b : a, data[0]);
  const maxSales   = bestMonth.totalSales;

  const totResClass = totRes >= 0 ? 'fin-kpi-positive' : 'fin-kpi-negative';
  const acumLabel   = `hasta ${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;

  // Cards de resumen acumulado hasta el mes seleccionado
  const summaryCards = `
    <div class="fin-kpi-grid fin-resumen-kpi-grid" style="border-bottom:1px solid var(--line);padding-bottom:20px;margin-bottom:24px">
      <div class="fin-kpi-card">
        <span>Ventas acumuladas <small style="color:var(--muted);font-weight:400">${acumLabel}</small></span>
        <strong>${formatEur(totSales)}</strong>
      </div>
      <div class="fin-kpi-card">
        <span>Gastos acumulados <small style="color:var(--muted);font-weight:400">${acumLabel}</small></span>
        <strong>${formatEur(totExp)}</strong>
      </div>
      <div class="fin-kpi-card">
        <span>Resultado acumulado</span>
        <strong class="${totResClass}">${(totRes >= 0 ? '+' : '') + formatEur(totRes)}</strong>
      </div>
      <div class="fin-kpi-card">
        <span>Margen global</span>
        <strong class="${totResClass}">${totMargen.toFixed(1)}%</strong>
      </div>
      <div class="fin-kpi-card">
        <span>Tickets acumulados</span>
        <strong>${totTickets.toLocaleString('es-ES')}</strong>
      </div>
      <div class="fin-kpi-card">
        <span>Ticket prom. global</span>
        <strong>${totTickets > 0 ? formatEur(totSales / totTickets) : '—'}</strong>
      </div>
      <div class="fin-kpi-card">
        <span>Mejor mes (ventas)</span>
        <strong>${MONTH_NAMES[bestMonth.month]} ${bestMonth.year}</strong>
      </div>
      <div class="fin-kpi-card">
        <span>Ventas mejor mes</span>
        <strong>${formatEur(maxSales)}</strong>
      </div>
    </div>`;

  // Filas por mes
  const rows = data.map((d) => {
    const isCurrent = d.ym === currentYM;
    const resClass  = d.resultado >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';
    const barPct    = maxSales > 0 ? Math.round((d.totalSales / maxSales) * 100) : 0;
    const expPct    = d.totalSales > 0 ? Math.round((d.totalExpenses / d.totalSales) * 100) : 0;
    return `
      <tr${isCurrent ? ' class="fin-resumen-current"' : ''}>
        <td><strong>${MONTH_NAMES[d.month]}</strong> <span style="color:var(--muted);font-size:0.8rem">${d.year}</span>${isCurrent ? ' <span class="fin-badge-current">actual</span>' : ''}</td>
        <td class="fin-cell-num">
          ${formatEur(d.totalSales)}
          <div class="fin-mini-bar-wrap"><div class="fin-mini-bar fin-mini-bar-sales" style="width:${barPct}%"></div></div>
        </td>
        <td class="fin-cell-num">${d.totalTickets > 0 ? d.totalTickets.toLocaleString('es-ES') : '—'}</td>
        <td class="fin-cell-num">${d.avgTicket > 0 ? formatEur(d.avgTicket) : '—'}</td>
        <td class="fin-cell-num">${d.salesPerDay > 0 ? formatEur(d.salesPerDay) : '—'}</td>
        <td class="fin-cell-num">${d.ticketsPerDay > 0 ? Math.round(d.ticketsPerDay) : '—'}</td>
        <td class="fin-cell-num">${formatCrossSelling(d.crossSelling)}</td>
        <td class="fin-cell-num" title="${escapeHtml(formatItemCoverage(d.itemMetrics))}">${formatArticlesPerTicket(d.itemMetrics)}</td>
        <td class="fin-cell-num">
          ${d.totalExpenses > 0 ? formatEur(d.totalExpenses) : '—'}
          ${d.totalExpenses > 0 ? `<div class="fin-mini-bar-wrap"><div class="fin-mini-bar fin-mini-bar-exp" style="width:${expPct}%"></div></div>` : ''}
        </td>
        <td class="fin-cell-num ${resClass}">${(d.resultado >= 0 ? '+' : '') + formatEur(d.resultado)}</td>
        <td class="fin-cell-num ${resClass}">${d.margen.toFixed(1)}%</td>
      </tr>`;
  }).join('');

  // Totales de TODOS los meses (para el pie de la tabla)
  const allSales   = data.reduce((s, d) => s + d.totalSales, 0);
  const allExp     = data.reduce((s, d) => s + d.totalExpenses, 0);
  const allRes     = allSales - allExp;
  const allTickets = data.reduce((s, d) => s + d.totalTickets, 0);
  const allDays    = data.reduce((s, d) => s + d.daysWithSales, 0);
  const allMargen  = allSales > 0 ? (allRes / allSales) * 100 : 0;
  const allCrossSelling = calculateCrossSelling(locationSales);
  const allItemMetrics = calculateItemMetrics(locationSales);
  const allResClass = allRes >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';

  el.innerHTML = `
    ${summaryCards}
    <div style="overflow-x:auto">
      <table class="fin-table">
        <thead><tr>
          <th style="min-width:140px">Mes</th>
          <th class="fin-cell-num">Ventas</th>
          <th class="fin-cell-num">Tickets</th>
          <th class="fin-cell-num">Ticket prom.</th>
          <th class="fin-cell-num">Venta/día (€)</th>
          <th class="fin-cell-num">Tickets/día</th>
          <th class="fin-cell-num">Cross-selling</th>
          <th class="fin-cell-num">Artículos/ticket</th>
          <th class="fin-cell-num">Gastos</th>
          <th class="fin-cell-num">Resultado</th>
          <th class="fin-cell-num">Margen %</th>
        </tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr class="fin-total-row">
          <td>TOTAL ${data.length} meses</td>
          <td class="fin-cell-num">${formatEur(allSales)}</td>
          <td class="fin-cell-num">${allTickets.toLocaleString('es-ES')}</td>
          <td class="fin-cell-num">${allTickets > 0 ? formatEur(allSales / allTickets) : '—'}</td>
          <td class="fin-cell-num">${allDays > 0 ? formatEur(allSales / allDays) : '—'}</td>
          <td class="fin-cell-num">${allDays > 0 ? Math.round(allTickets / allDays) : '—'}</td>
          <td class="fin-cell-num">${formatCrossSelling(allCrossSelling)}</td>
          <td class="fin-cell-num" title="${escapeHtml(formatItemCoverage(allItemMetrics))}">${formatArticlesPerTicket(allItemMetrics)}</td>
          <td class="fin-cell-num">${formatEur(allExp)}</td>
          <td class="fin-cell-num ${allResClass}">${(allRes >= 0 ? '+' : '') + formatEur(allRes)}</td>
          <td class="fin-cell-num ${allResClass}">${allMargen.toFixed(1)}%</td>
        </tr></tfoot>
      </table>
    </div>`;
}

// -------- AUDITORIA SUCURSALES --------

function getBudgetSalesForLocation(monthDate, locationId) {
  const monthKey = monthInputValue(monthDate);
  const locationBudgets = state.locationBudgets?.[locationId]
    || (locationId === DEFAULT_LOCATION_ID ? state.budgets : null)
    || {};
  return Number(locationBudgets?.[monthKey]?.ventas || 0);
}

function formatExecutiveDelta(current, previous) {
  const delta = OssInsights.percentChange(current, previous);
  if (delta === null) return '<span class="executive-delta is-neutral">Sin base anterior</span>';
  const rounded = delta.toLocaleString("es-ES", { maximumFractionDigits: 1 });
  const tone = delta > 0.05 ? "is-positive" : delta < -0.05 ? "is-negative" : "is-neutral";
  return `<span class="executive-delta ${tone}">${delta > 0 ? "+" : ""}${rounded}%</span>`;
}

function renderFinExecutive() {
  const container = document.querySelector("#finExecutiveContent");
  if (!container) return;
  const locationIds = appRole === "visitor" ? ["barcelona"] : EXECUTIVE_LOCATION_IDS;
  const previousMonth = addMonths(finActiveMonth, -1);
  const monthRows = locationIds.map((locationId) => getMonthMetricsForLocation(finActiveMonth, locationId));
  const previousRows = locationIds.map((locationId) => getMonthMetricsForLocation(previousMonth, locationId));
  const combined = OssInsights.combineFinancialMetrics(monthRows);
  const previousCombined = OssInsights.combineFinancialMetrics(previousRows);
  const budgetSales = locationIds.reduce((sum, locationId) =>
    sum + getBudgetSalesForLocation(finActiveMonth, locationId), 0);
  const budgetExecution = budgetSales > 0 ? (combined.totalSales / budgetSales) * 100 : null;
  const monthLabel = `${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;

  const storeRows = locationIds.map((locationId, index) => {
    const metrics = monthRows[index];
    const previous = previousRows[index];
    const budget = getBudgetSalesForLocation(finActiveMonth, locationId);
    const resultClass = metrics.result >= 0 ? "fin-cell-positive" : "fin-cell-negative";
    return `<tr>
      <th>${escapeHtml(getLocation(locationId).label)}</th>
      <td class="fin-cell-num"><strong>${metrics.totalSales ? formatEur(metrics.totalSales) : "—"}</strong></td>
      <td class="fin-cell-num">${formatExecutiveDelta(metrics.totalSales, previous.totalSales)}</td>
      <td class="fin-cell-num">${metrics.ticketCount ? metrics.ticketCount.toLocaleString("es-ES") : "—"}</td>
      <td class="fin-cell-num">${metrics.ticketCount ? formatEur(metrics.avgTicket) : "—"}</td>
      <td class="fin-cell-num">${metrics.totalExpenses ? formatEur(metrics.totalExpenses) : "—"}</td>
      <td class="fin-cell-num ${resultClass}">${metrics.totalSales || metrics.totalExpenses ? `${metrics.result >= 0 ? "+" : ""}${formatEur(metrics.result)}` : "—"}</td>
      <td class="fin-cell-num executive-budget-only">${budget > 0 ? `${(metrics.totalSales / budget * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 })}%` : "—"}</td>
    </tr>`;
  }).join("");

  const productivityRows = locationIds.map((locationId, index) => {
    const productivity = getLaborProductivityForLocation(finActiveMonth, locationId, monthRows[index]);
    const hoursDifferenceClass = productivity.punchedHours > 0
      ? (productivity.hoursDifference > 0.05 ? "fin-cell-negative" : productivity.hoursDifference < -0.05 ? "fin-cell-positive" : "")
      : "";
    const estimatedExtras = productivity.overtimeCost + productivity.holidayCost;
    return `<tr>
      <th>${escapeHtml(getLocation(locationId).label)}</th>
      <td class="fin-cell-num">${formatHours(productivity.plannedHours)}</td>
      <td class="fin-cell-num">${productivity.punchedHours > 0 ? formatHours(productivity.punchedHours) : "—"}</td>
      <td class="fin-cell-num ${hoursDifferenceClass}">${productivity.punchedHours > 0 ? `${productivity.hoursDifference >= 0 ? "+" : ""}${formatHours(productivity.hoursDifference)}` : "—"}</td>
      <td class="fin-cell-num">${productivity.salesPerPlannedHour > 0 ? formatEur(productivity.salesPerPlannedHour) : "—"}</td>
      <td class="fin-cell-num">${productivity.salesPerPunchedHour > 0 ? formatEur(productivity.salesPerPunchedHour) : "—"}</td>
      <td class="fin-cell-num">${productivity.laborCost > 0 ? formatEur(productivity.laborCost) : "—"}</td>
      <td class="fin-cell-num">${productivity.laborCostPercent > 0 ? `${productivity.laborCostPercent.toLocaleString("es-ES", { maximumFractionDigits: 1 })}%` : "—"}</td>
      <td class="fin-cell-num">${productivity.incompleteEmployees ? `Pendiente <small>(${productivity.incompleteEmployees} sin hs nómina)</small>`
        : productivity.configuredEmployees > 0 ? `${formatEur(estimatedExtras)}${productivity.provisionalEmployees ? ' <small>Provisional</small>' : ''}` : "—"}</td>
    </tr>`;
  }).join("");

  const confidenceCards = locationIds
    .map((locationId) => renderDataConfidenceCard(getDataConfidenceForLocation(finActiveMonth, locationId)))
    .join("");

  container.innerHTML = `
    <section class="executive-report-heading">
      <div><p class="eyebrow">${locationIds.map((id) => getLocation(id).label).join(" + ")}</p><h3>Resumen ejecutivo · ${monthLabel}</h3></div>
      <p>Comparación mensual construida con ventas, gastos, grilla, fichajes y estado de Bistrosoft.</p>
    </section>
    <div class="executive-kpi-grid">
      <article><span>Ventas del mes</span><strong>${combined.totalSales ? formatEur(combined.totalSales) : "—"}</strong>${formatExecutiveDelta(combined.totalSales, previousCombined.totalSales)}</article>
      <article><span>Tickets</span><strong>${combined.ticketCount ? combined.ticketCount.toLocaleString("es-ES") : "—"}</strong><small>Ticket promedio ${combined.ticketCount ? formatEur(combined.avgTicket) : "—"}</small></article>
      <article class="${combined.result >= 0 ? "is-positive" : "is-negative"}"><span>Resultado</span><strong>${combined.totalSales || combined.totalExpenses ? `${combined.result >= 0 ? "+" : ""}${formatEur(combined.result)}` : "—"}</strong><small>Gastos ${combined.totalExpenses ? formatEur(combined.totalExpenses) : "—"}</small></article>
      <article class="executive-budget-only"><span>Objetivo de ventas</span><strong>${budgetSales > 0 ? formatEur(budgetSales) : "—"}</strong><small>${budgetExecution === null ? "Sin presupuesto cargado" : `${budgetExecution.toLocaleString("es-ES", { maximumFractionDigits: 1 })}% ejecutado`}</small></article>
    </div>
    <section class="executive-report-section">
      <div class="section-heading-compact"><div><p class="eyebrow">Comparación</p><h3>Rendimiento por tienda</h3></div></div>
      <div class="fin-table-wrap"><table class="fin-table executive-table">
        <thead><tr><th>Tienda</th><th class="fin-cell-num">Ventas</th><th class="fin-cell-num">Vs. mes anterior</th><th class="fin-cell-num">Tickets</th><th class="fin-cell-num">Ticket prom.</th><th class="fin-cell-num">Gastos</th><th class="fin-cell-num">Resultado</th><th class="fin-cell-num executive-budget-only">Presupuesto</th></tr></thead>
        <tbody>${storeRows}</tbody>
      </table></div>
    </section>
    <section class="executive-report-section">
      <div class="section-heading-compact"><div><p class="eyebrow">Equipo</p><h3>Productividad laboral</h3></div></div>
      <div class="fin-table-wrap"><table class="fin-table executive-table">
        <thead><tr><th>Tienda</th><th class="fin-cell-num">Hs grilla</th><th class="fin-cell-num">Hs fichadas</th><th class="fin-cell-num">Diferencia</th><th class="fin-cell-num">Venta / h grilla</th><th class="fin-cell-num">Venta / h fichada</th><th class="fin-cell-num">Coste laboral</th><th class="fin-cell-num">Coste / ventas</th><th class="fin-cell-num">B + extras + festivos est.</th></tr></thead>
        <tbody>${productivityRows}</tbody>
      </table></div>
      <p class="executive-source-note">El coste laboral registrado suma Nóminas, Mano de Obra y Seg. Social / TGSS. La estimación de B, extras y festivos se muestra por separado y no se suma automáticamente al P&amp;L. Desde octubre de 2026 necesita horas de nómina para cada empleado.</p>
    </section>
    <section class="executive-report-section">
      <div class="section-heading-compact"><div><p class="eyebrow">Fiabilidad</p><h3>Estado de los datos</h3></div></div>
      <div class="data-confidence-grid">${confidenceCards}</div>
      <p class="executive-source-note">“Días abiertos sin ventas” compara el horario comercial guardado con los días que poseen ventas registradas. No se completan datos faltantes con estimaciones.</p>
    </section>`;
}

function renderFinAudit() {
  const el = document.querySelector('#finAuditContent');
  if (!el) return;

  const monthKey = monthInputValue(finActiveMonth);
  const monthLabel = `${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;
  const currentMonthKey = monthInputValue(firstDayOfMonth(new Date()));
  const days = getMonthDays(finActiveMonth);
  const rowsData = days.map((date) => {
    const dateKey = toDateInput(date);
    const barcelonaMetrics = calcDayMetricsForLocation(dateKey, 'barcelona');
    const madridMetrics = calcDayMetricsForLocation(dateKey, 'madrid');
    const barcelona = {
      sales: barcelonaMetrics.totalSales,
      tickets: barcelonaMetrics.ticketCount,
      crossSelling: barcelonaMetrics.crossSelling,
      itemMetrics: barcelonaMetrics.itemMetrics,
    };
    const madrid = {
      sales: madridMetrics.totalSales,
      tickets: madridMetrics.ticketCount,
      crossSelling: madridMetrics.crossSelling,
      itemMetrics: madridMetrics.itemMetrics,
    };
    return {
      dateKey,
      barcelona,
      madrid,
      total: barcelona.sales + madrid.sales,
      diff: barcelona.sales - madrid.sales,
    };
  });

  const totals = rowsData.reduce((acc, row) => {
    acc.barcelonaSales += row.barcelona.sales;
    acc.barcelonaTickets += row.barcelona.tickets;
    acc.madridSales += row.madrid.sales;
    acc.madridTickets += row.madrid.tickets;
    acc.totalSales += row.total;
    return acc;
  }, {
    barcelonaSales: 0,
    barcelonaTickets: 0,
    madridSales: 0,
    madridTickets: 0,
    totalSales: 0,
  });
  const maxDaily = Math.max(
    1,
    ...rowsData.map((row) => Math.max(row.barcelona.sales, row.madrid.sales, row.total)),
  );

  const rows = rowsData.map((row) => {
    const hasData = row.total > 0;
    const diffClass = row.diff > 0 ? 'fin-cell-positive' : row.diff < 0 ? 'fin-cell-negative' : '';
    const bPct = Math.round(row.barcelona.sales / maxDaily * 100);
    const mPct = Math.round(row.madrid.sales / maxDaily * 100);
    return `
      <tr${hasData ? '' : ' class="fin-row-empty"'}>
        <td>${formatHumanDate(row.dateKey)}</td>
        <td class="fin-cell-num">
          ${row.barcelona.sales > 0 ? formatEur(row.barcelona.sales) : '&mdash;'}
          ${row.barcelona.sales > 0 ? `<div class="fin-mini-bar-wrap"><div class="fin-mini-bar fin-mini-bar-sales" style="width:${bPct}%"></div></div>` : ''}
        </td>
        <td class="fin-cell-num">${row.barcelona.tickets || '&mdash;'}</td>
        <td class="fin-cell-num">${formatCrossSelling(row.barcelona.crossSelling)}</td>
        <td class="fin-cell-num" title="${escapeHtml(formatItemCoverage(row.barcelona.itemMetrics))}">${formatArticlesPerTicket(row.barcelona.itemMetrics)}</td>
        <td class="fin-cell-num">
          ${row.madrid.sales > 0 ? formatEur(row.madrid.sales) : '&mdash;'}
          ${row.madrid.sales > 0 ? `<div class="fin-mini-bar-wrap"><div class="fin-mini-bar" style="width:${mPct}%;background:var(--coffee)"></div></div>` : ''}
        </td>
        <td class="fin-cell-num">${row.madrid.tickets || '&mdash;'}</td>
        <td class="fin-cell-num">${formatCrossSelling(row.madrid.crossSelling)}</td>
        <td class="fin-cell-num" title="${escapeHtml(formatItemCoverage(row.madrid.itemMetrics))}">${formatArticlesPerTicket(row.madrid.itemMetrics)}</td>
        <td class="fin-cell-num">${row.total > 0 ? formatEur(row.total) : '&mdash;'}</td>
        <td class="fin-cell-num ${diffClass}">${hasData ? (row.diff >= 0 ? '+' : '') + formatEur(row.diff) : '&mdash;'}</td>
      </tr>`;
  }).join('');

  const totalDiff = totals.barcelonaSales - totals.madridSales;
  const totalDiffClass = totalDiff >= 0 ? 'fin-cell-positive' : 'fin-cell-negative';
  const barcelonaMonthSales = getLocationSales('barcelona').filter((sale) => sale.date.startsWith(monthKey));
  const madridMonthSales = getLocationSales('madrid').filter((sale) => sale.date.startsWith(monthKey));
  const barcelonaCross = calculateCrossSelling(barcelonaMonthSales);
  const madridCross = calculateCrossSelling(madridMonthSales);
  const barcelonaItems = calculateItemMetrics(barcelonaMonthSales);
  const madridItems = calculateItemMetrics(madridMonthSales);
  el.innerHTML = `
    <div class="fin-table-header" style="margin-bottom:16px">
      <div>
        <h3>Auditoria diaria Barcelona / Madrid</h3>
        <p class="form-note">Comparativo mensual por dia para detectar rapido diferencias, faltantes o picos de venta.</p>
      </div>
      <label class="fin-audit-month-picker">
        <span>Mes auditado</span>
        <input id="finAuditMonth" type="month" value="${monthKey}" max="${currentMonthKey}" aria-label="Elegir mes para auditoría">
      </label>
    </div>
    <div class="fin-kpi-grid fin-resumen-kpi-grid" style="margin-bottom:18px">
      <div class="fin-kpi-card"><span>Barcelona</span><strong>${formatEur(totals.barcelonaSales)}</strong><small>${totals.barcelonaTickets} tickets</small></div>
      <div class="fin-kpi-card"><span>Madrid</span><strong>${formatEur(totals.madridSales)}</strong><small>${totals.madridTickets} tickets</small></div>
      <div class="fin-kpi-card"><span>Cross-selling Barcelona</span><strong>${formatCrossSelling(barcelonaCross)}</strong><small>${monthLabel}</small></div>
      <div class="fin-kpi-card"><span>Artículos/ticket Barcelona</span><strong>${formatArticlesPerTicket(barcelonaItems)}</strong><small>${formatItemCoverage(barcelonaItems)}</small></div>
      <div class="fin-kpi-card"><span>Cross-selling Madrid</span><strong>${formatCrossSelling(madridCross)}</strong><small>${monthLabel}</small></div>
      <div class="fin-kpi-card"><span>Artículos/ticket Madrid</span><strong>${formatArticlesPerTicket(madridItems)}</strong><small>${formatItemCoverage(madridItems)}</small></div>
      <div class="fin-kpi-card"><span>Total dos locales</span><strong>${formatEur(totals.totalSales)}</strong></div>
      <div class="fin-kpi-card"><span>Diferencia BCN - MAD</span><strong class="${totalDiffClass}">${(totalDiff >= 0 ? '+' : '') + formatEur(totalDiff)}</strong></div>
    </div>
    <div style="overflow-x:auto">
      <table class="fin-table">
        <thead><tr>
          <th>Fecha</th>
          <th class="fin-cell-num">Barcelona</th>
          <th class="fin-cell-num">Tickets BCN</th>
          <th class="fin-cell-num">Cross BCN</th>
          <th class="fin-cell-num">Art./ticket BCN</th>
          <th class="fin-cell-num">Madrid</th>
          <th class="fin-cell-num">Tickets MAD</th>
          <th class="fin-cell-num">Cross MAD</th>
          <th class="fin-cell-num">Art./ticket MAD</th>
          <th class="fin-cell-num">Total</th>
          <th class="fin-cell-num">Dif. BCN-MAD</th>
        </tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr class="fin-total-row">
          <td>Total ${monthLabel}</td>
          <td class="fin-cell-num">${formatEur(totals.barcelonaSales)}</td>
          <td class="fin-cell-num">${totals.barcelonaTickets}</td>
          <td class="fin-cell-num">${formatCrossSelling(barcelonaCross)}</td>
          <td class="fin-cell-num">${formatArticlesPerTicket(barcelonaItems)}</td>
          <td class="fin-cell-num">${formatEur(totals.madridSales)}</td>
          <td class="fin-cell-num">${totals.madridTickets}</td>
          <td class="fin-cell-num">${formatCrossSelling(madridCross)}</td>
          <td class="fin-cell-num">${formatArticlesPerTicket(madridItems)}</td>
          <td class="fin-cell-num">${formatEur(totals.totalSales)}</td>
          <td class="fin-cell-num ${totalDiffClass}">${(totalDiff >= 0 ? '+' : '') + formatEur(totalDiff)}</td>
        </tr></tfoot>
      </table>
    </div>`;

  document.querySelector('#finAuditMonth')?.addEventListener('change', (event) => {
    if (!event.target.value) return;
    const [year, month] = event.target.value.split('-').map(Number);
    if (!Number.isInteger(year) || !Number.isInteger(month)) return;
    finActiveMonth = new Date(year, month - 1, 1);
    renderFinMonthNav();
    renderFinAudit();
    syncBistrosoftAuditMonth();
  });
}

// -------- ANALISIS --------

function analysisDate(value) {
  return new Date(`${value}T12:00:00`);
}

function scheduledBaristasForSale(sale) {
  const hour = parseSaleHour(sale);
  if (hour === null || !sale.date) return [];
  return getShiftsForDate(sale.date)
    .filter((shift) => shift.start <= hour && shift.end > hour)
    .map((shift) => getAllEmployees(true).find((employee) => employee.id === shift.employeeId)?.label)
    .filter(Boolean);
}

function saleBaristaLabels(sale) {
  const direct = String(sale.barista || '').trim();
  return direct ? [direct] : scheduledBaristasForSale(sale);
}

function createAnalysisBaristaResolver() {
  const employeeNames = new Map(getAllEmployees(true).map((employee) => [employee.id, employee.label]));
  const shiftsByDate = new Map();
  const labelsByDateHour = new Map();
  return (sale) => {
    const direct = String(sale?.barista || '').trim();
    if (direct) return [direct];
    const hour = parseSaleHour(sale);
    if (hour === null || !sale?.date) return [];
    const slotKey = `${sale.date}|${hour}`;
    if (labelsByDateHour.has(slotKey)) return labelsByDateHour.get(slotKey);
    if (!shiftsByDate.has(sale.date)) shiftsByDate.set(sale.date, getShiftsForDate(sale.date));
    const labels = shiftsByDate.get(sale.date)
      .filter((shift) => shift.start <= hour && shift.end > hour)
      .map((shift) => employeeNames.get(shift.employeeId))
      .filter(Boolean);
    labelsByDateHour.set(slotKey, labels);
    return labels;
  };
}

function getAnalysisBaristaOptions(sales) {
  const names = new Set(getEmployees(true).map((employee) => employee.label).filter(Boolean));
  sales.forEach((sale) => {
    const direct = String(sale?.barista || '').trim();
    if (direct) names.add(direct);
  });
  return [...names].sort((a, b) => a.localeCompare(b));
}

function buildAnalysisGroups(sales, type, resolveBaristas = saleBaristaLabels) {
  const groups = new Map();
  const add = (key, label, sale, quantity = 0, amount = Number(sale.total || 0)) => {
    const current = groups.get(key) || { key, label, sales: 0, ticketSales: 0, ticketIds: new Map(), quantity: 0 };
    current.sales += amount;
    if (sale._source !== 'course') current.ticketSales += amount;
    current.quantity += quantity;
    current.ticketIds.set(sale.id || sale.ticketNumber || `${sale.date}-${sale.time}-${groups.size}`, saleTicketCount(sale));
    groups.set(key, current);
  };

  sales.forEach((sale) => {
    const date = analysisDate(sale.date);
    const hour = parseSaleHour(sale);
    if (type === 'hour') {
      const key = hour === null ? 'sin-hora' : String(hour).padStart(2, '0');
      add(key, hour === null ? 'Sin hora registrada' : `${key}:00–${key}:59`, sale);
    } else if (type === 'day') {
      add(sale.date, formatHumanDate(sale.date), sale);
    } else if (type === 'weekday') {
      const day = date.getDay();
      add(String(day), DAY_NAMES[day], sale);
    } else if (type === 'barista') {
      const names = resolveBaristas(sale);
      (names.length ? names : ['Sin asignar']).forEach((name) => add(name, name, sale));
    } else if (type === 'product') {
      const items = Array.isArray(sale.items) ? sale.items : [];
      if (!items.length) add('sin-detalle', 'Sin detalle de producto', sale);
      items.forEach((item) => {
        const name = itemName(item) || 'Producto sin nombre';
        add(name.toLocaleLowerCase(), name, sale, itemQuantity(item), itemAmount(item));
      });
    }
  });

  return [...groups.values()].map((group) => ({
    ...group,
    tickets: [...group.ticketIds.values()].reduce((sum, count) => sum + count, 0),
  }));
}

function printFinAnalysis() {
  document.body.classList.add('print-analysis');
  window.addEventListener('afterprint', () => document.body.classList.remove('print-analysis'), { once: true });
  window.print();
}

function getAnalysisFilterSummary(filters) {
  const weekdays = getAnalysisSelectedWeekdays(filters);
  const dayLabel = weekdays.length
    ? weekdays.map((day) => DAY_NAMES[Number(day)]).join(', ')
    : 'Todos los días';
  const baristaLabel = filters.barista === 'all' ? 'Todos los baristas' : filters.barista;
  return `${formatHumanDate(filters.dateFrom)} al ${formatHumanDate(filters.dateTo)} · ${dayLabel} · ${String(filters.hourFrom).padStart(2, '0')}:00–${String(filters.hourTo).padStart(2, '0')}:59 · ${baristaLabel} · ${filters.source === "bistrosoft" ? "Solo Bistrosoft" : "Todas las ventas"}`;
}

function exportFinAnalysisCsv(filters, groups, missingHourNote) {
  const rows = [
    ['ANÁLISIS DE VENTAS', getLocation().label],
    ['Filtros', getAnalysisFilterSummary(filters)],
    ...(missingHourNote ? [['Cobertura horaria', missingHourNote]] : []),
    [],
    ['Segmento', 'Venta', 'Pedidos', 'Unidades', 'Ticket promedio'],
    ...groups.map((row) => [
      row.label,
      Number(row.sales || 0).toFixed(2),
      String(row.tickets || 0),
      String(row.quantity || 0),
      row.tickets ? Number(row.ticketSales / row.tickets).toFixed(2) : '',
    ]),
  ];
  const csv = `\uFEFF${rows.map((row) => row.map(csvEscape).join(',')).join('\n')}`;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `analisis-${activeLocationId}-${filters.dateFrom}-${filters.dateTo}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function getAnalysisSelectedWeekdays(filters) {
  if (Array.isArray(filters?.weekdays)) {
    return [...new Set(filters.weekdays.map(String).filter((value) => /^[0-6]$/.test(value)))];
  }
  const legacyValue = String(filters?.weekday ?? 'all');
  return legacyValue === 'all' ? [] : [legacyValue].filter((value) => /^[0-6]$/.test(value));
}

function isAnalysisBistroSale(sale) {
  return sale?._source === 'bistrosoft' || sale?._isBistrosoft === true;
}

async function refreshBistroAnalysisPeriod(filters) {
  if (appRole !== "admin") return;
  if (finBistroSync.syncing) {
    alert("Ya hay una sincronización en curso. Volvé a intentar cuando termine.");
    return;
  }
  const range = getBistroAnalysisChunks(filters.dateFrom, filters.dateTo);
  if (!range.length) {
    alert("Elegí un rango de fechas válido.");
    return;
  }
  const locationId = activeLocationId;
  finBistroSync.syncing = true;
  finBistroSync.error = null;
  let completed = 0;
  try {
    for (const { from, until } of range) {
      finBistroSync.historyProgress = `Bistrosoft: ${completed + 1}/${range.length} · ${from}`;
      renderFinSyncStatus();
      await fetchBistrosoftRange(from, until, { locationId, skipItemEnrichment: true });
      completed++;
      saveState({ shared: false });
    }
    alert(`Bistrosoft actualizado para ${getLocation(locationId).label}: ${filters.dateFrom} a ${filters.dateTo}.`);
  } catch (error) {
    finBistroSync.error = error.message || "No se pudo completar la sincronización.";
    alert(`Se actualizaron ${completed} de ${range.length} tramos. ${finBistroSync.error}`);
  } finally {
    finBistroSync.syncing = false;
    finBistroSync.historyProgress = null;
    renderFinSyncStatus();
    if (document.querySelector("#analysisPrintable")) renderFinAnalysis();
  }
}

function getBistroAnalysisChunks(from, to) {
  if (!isDateKey(from) || !isDateKey(to) || from > to) return [];
  const end = addCalendarDays(parseDateKey(to), 1);
  const chunks = [];
  let cursor = parseDateKey(from);
  while (cursor < end) {
    const nextMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
    const next = nextMonth < end ? nextMonth : end;
    chunks.push({ from: toDateInput(cursor), until: toDateInput(next) });
    cursor = next;
  }
  return chunks;
}

function renderFinAnalysis() {
  const el = document.querySelector('#finAnalysisContent');
  if (!el) return;
  const now = new Date();
  const monthStart = toDateInput(new Date(now.getFullYear(), now.getMonth(), 1));
  const today = toDateInput(now);
  finAnalysisFilters ||= {
    type: 'hour',
    dateFrom: monthStart,
    dateTo: today,
    weekdays: [],
    hourFrom: '0',
    hourTo: '23',
    barista: 'all',
    source: 'all',
    metric: 'sales',
  };
  const filters = finAnalysisFilters;
  const onlyBistrosoft = filters.source === 'bistrosoft';
  const selectedWeekdays = getAnalysisSelectedWeekdays(filters);
  const allLocationSales = getLocationSales();
  const resolveBaristas = createAnalysisBaristaResolver();
  const baristas = getAnalysisBaristaOptions(allLocationSales);
  const weekdayByDate = new Map();
  const salesByPeriod = allLocationSales.filter((sale) => {
    if (!sale.date || sale.date < filters.dateFrom || sale.date > filters.dateTo) return false;
    if (!weekdayByDate.has(sale.date)) weekdayByDate.set(sale.date, analysisDate(sale.date).getDay());
    const day = weekdayByDate.get(sale.date);
    if (selectedWeekdays.length && !selectedWeekdays.includes(String(day))) return false;
    if (filters.barista !== 'all' && !resolveBaristas(sale).includes(filters.barista)) return false;
    return true;
  });
  const { matching: selectedSales, unknown } = OssSaleClock.splitByHour(
    onlyBistrosoft ? salesByPeriod.filter(isAnalysisBistroSale) : salesByPeriod,
    Number(filters.hourFrom), Number(filters.hourTo), filters.type,
  );
  const outsideBistro = onlyBistrosoft
    ? salesByPeriod.filter((sale) => !isAnalysisBistroSale(sale)) : [];
  const excludedSourceNote = outsideBistro.length
    ? `Otros orígenes en el período (excluidos antes del filtro horario): ${outsideBistro.reduce((sum, sale) => sum + saleTicketCount(sale), 0)} pedidos · ${formatEur(outsideBistro.reduce((sum, sale) => sum + Number(sale.total || 0), 0))}.`
    : '';
  const missingHourBySource = new Map();
  unknown.forEach((sale) => {
    const label = sale._source === 'manual' ? 'Ventas manuales'
      : sale._isSummary ? 'Resúmenes sin detalle horario'
      : isAnalysisBistroSale(sale) ? 'Bistrosoft' : 'Otras ventas';
    const row = missingHourBySource.get(label) || { sales: 0, tickets: 0 };
    row.sales += Number(sale.total || 0);
    row.tickets += saleTicketCount(sale);
    missingHourBySource.set(label, row);
  });
  const fullDayTotal = Number(filters.hourFrom) === 0 && Number(filters.hourTo) === 23;
  const totalsSales = fullDayTotal ? [...selectedSales, ...unknown] : selectedSales;
  const missingHourNote = unknown.length
    ? (fullDayTotal ? 'Incluido en los totales del período, sin asignar a ninguna franja: ' : 'Fuera del cálculo por falta de hora: ') + [...missingHourBySource].map(([label, row]) =>
        `${label}: ${row.tickets} pedidos · ${formatEur(row.sales)}`).join(' | ')
    : '';
  const bistroTotal = totalsSales.filter(isAnalysisBistroSale)
    .reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const manualTotal = totalsSales.filter((sale) => sale._source === 'manual')
    .reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const totalSales = totalsSales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const totalTickets = totalsSales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  const ticketSales = totalsSales.reduce((sum, sale) => sum + saleTicketRevenue(sale), 0);
  const totalProducts = totalsSales.reduce((sum, sale) => sum + (sale.items || []).reduce((itemSum, item) => itemSum + itemQuantity(item), 0), 0);
  const metricKey = filters.metric;
  const metricValue = (row) => metricKey === 'tickets' ? row.tickets : metricKey === 'quantity' ? row.quantity : row.sales;
  const metricLabel = metricKey === 'tickets' ? 'Pedidos' : metricKey === 'quantity' ? 'Unidades' : 'Venta';
  const groups = buildAnalysisGroups(selectedSales, filters.type, resolveBaristas)
    .sort((a, b) => metricValue(b) - metricValue(a));
  const unassignedGroup = filters.type === 'hour' && unknown.length
    ? buildAnalysisGroups(unknown, 'hour', resolveBaristas)[0] : null;
  const displayedGroups = unassignedGroup ? [...groups, unassignedGroup] : groups;
  const maxValue = Math.max(1, ...displayedGroups.map(metricValue));
  const rows = displayedGroups.map((row) => `
    <tr>
      <td>${escapeHtml(row.label)}</td>
      <td class="fin-cell-num">${formatEur(row.sales)}</td>
      <td class="fin-cell-num">${row.tickets}</td>
      <td class="fin-cell-num">${row.quantity || '—'}</td>
      <td class="fin-cell-num">${row.tickets ? formatEur(row.ticketSales / row.tickets) : '—'}</td>
    </tr>`).join('');
  const chartGroups = groups.slice(0, 20);
  if (unassignedGroup) chartGroups.push(unassignedGroup);
  const chart = chartGroups.map((row) => {
    const value = metricValue(row);
    const shown = metricKey === 'sales' ? formatEur(value) : String(value);
    return `<div class="analysis-bar-row">
      <span>${escapeHtml(row.label)}</span>
      <div class="analysis-bar-track"><i style="width:${Math.max(2, value / maxValue * 100)}%"></i></div>
      <strong>${shown}</strong>
    </div>`;
  }).join('');
  const analysisDayOrder = [1, 2, 3, 4, 5, 6, 0];
  const weekdayOptions = analysisDayOrder.map((dayIndex) => `
    <label class="analysis-weekday-option">
      <input name="weekdays" type="checkbox" value="${dayIndex}"${selectedWeekdays.includes(String(dayIndex)) ? ' checked' : ''}>
      <span>${DAY_NAMES[dayIndex]}</span>
    </label>`).join('');

  const markup = `
    <section class="analysis-report" id="analysisPrintable">
      <div class="fin-table-header analysis-heading">
        <div><h3>Análisis de ventas · ${getLocation().label}</h3><p class="form-note">Filtrá la información de Bistrosoft y la grilla para auditar ventas, pedidos, productos y cobertura.</p></div>
        <div class="analysis-export-actions">
          ${appRole === 'admin' ? '<button type="button" class="ghost-button" id="analysisRefreshBistro">Resincronizar período</button>' : ''}
          <button type="button" class="ghost-button" id="analysisExportCsv">Exportar CSV</button>
          <button type="button" class="ghost-button" id="analysisPrint">Exportar PDF</button>
        </div>
      </div>
      <form class="analysis-filters" id="analysisFilters">
        <label>Informe<select name="type">
          <option value="hour"${filters.type === 'hour' ? ' selected' : ''}>Por horario</option>
          <option value="day"${filters.type === 'day' ? ' selected' : ''}>Por día</option>
          <option value="weekday"${filters.type === 'weekday' ? ' selected' : ''}>Por día de la semana</option>
          <option value="product"${filters.type === 'product' ? ' selected' : ''}>Por producto</option>
          <option value="barista"${filters.type === 'barista' ? ' selected' : ''}>Por barista</option>
        </select></label>
        <label>Desde<input name="dateFrom" type="date" value="${filters.dateFrom}"></label>
        <label>Hasta<input name="dateTo" type="date" value="${filters.dateTo}"></label>
        <fieldset class="analysis-weekday-field">
          <legend>Día</legend>
          <div class="analysis-weekday-options">
            <label class="analysis-weekday-option analysis-weekday-all">
              <input name="weekdays" type="checkbox" value="all"${selectedWeekdays.length ? '' : ' checked'}>
              <span>Todos</span>
            </label>
            ${weekdayOptions}
          </div>
        </fieldset>
        <label>Hora desde<input name="hourFrom" type="number" min="0" max="23" value="${filters.hourFrom}"></label>
        <label>Hora hasta<input name="hourTo" type="number" min="0" max="23" value="${filters.hourTo}"></label>
        <label>Barista<select name="barista"><option value="all">Todos</option>${baristas.map((name) => `<option value="${escapeHtml(name)}"${filters.barista === name ? ' selected' : ''}>${escapeHtml(name)}</option>`).join('')}</select></label>
        <label>Origen<select name="source">
          <option value="all"${onlyBistrosoft ? '' : ' selected'}>Todas las ventas</option>
          <option value="bistrosoft"${onlyBistrosoft ? ' selected' : ''}>Solo Bistrosoft</option>
        </select></label>
        <label>Medida del gráfico<select name="metric">
          <option value="sales"${filters.metric === 'sales' ? ' selected' : ''}>Dinero</option>
          <option value="tickets"${filters.metric === 'tickets' ? ' selected' : ''}>Pedidos</option>
          <option value="quantity"${filters.metric === 'quantity' ? ' selected' : ''}>Unidades</option>
        </select></label>
      </form>
      <p class="analysis-filter-summary">${escapeHtml(getAnalysisFilterSummary(filters))}</p>
      <p class="analysis-source-note"${excludedSourceNote ? '' : ' hidden'}>${escapeHtml(excludedSourceNote)}</p>
      <div class="fin-kpi-grid analysis-kpis">
        <div class="fin-kpi-card"><span>Venta filtrada</span><strong>${formatEur(totalSales)}</strong></div>
        <div class="fin-kpi-card"><span>Pedidos</span><strong>${totalTickets}</strong></div>
        <div class="fin-kpi-card"><span>Ticket promedio</span><strong>${totalTickets ? formatEur(ticketSales / totalTickets) : '—'}</strong></div>
        <div class="fin-kpi-card"><span>Unidades registradas</span><strong>${totalProducts}</strong></div>
      </div>
      <p class="analysis-source-note">Bistrosoft: ${formatEur(bistroTotal)}${onlyBistrosoft ? '' : ` · Ventas manuales: ${formatEur(manualTotal)} · Otros ingresos: ${formatEur(totalSales - bistroTotal - manualTotal)}`}</p>
      <section class="analysis-chart"><h4>${metricLabel} por segmento</h4>${chart || '<p class="empty-state">No hay datos para los filtros elegidos.</p>'}</section>
      <div class="analysis-table-wrap"><table class="fin-table">
        <thead><tr><th>Segmento</th><th class="fin-cell-num">Venta</th><th class="fin-cell-num">Pedidos</th><th class="fin-cell-num">Unidades</th><th class="fin-cell-num">Ticket prom.</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="5" class="empty-state">Sin resultados.</td></tr>'}</tbody>
      </table></div>
      <p class="analysis-source-note"${missingHourNote ? '' : ' hidden'}>${escapeHtml(missingHourNote)}</p>
      <p class="analysis-source-note">Barista: se usa el dato de Bistrosoft cuando está disponible; si falta, se atribuye según quién figuraba trabajando en la grilla durante esa hora.</p>
    </section>`;

  // Mantener el formulario conectado al DOM preserva el foco y la fecha
  // parcialmente escrita tanto al cambiar filtros como al sincronizar datos.
  const template = document.createElement('template');
  template.innerHTML = markup.trim();
  const nextReport = template.content.firstElementChild;
  const currentReport = el.querySelector('#analysisPrintable');
  const currentForm = currentReport?.querySelector('#analysisFilters');
  const oldChildren = currentReport ? [...currentReport.children] : [];
  const newChildren = [...nextReport.children];
  const reuseForm = currentForm && oldChildren.length === newChildren.length
    && oldChildren.some((child, index) => child === currentForm && newChildren[index].id === 'analysisFilters');
  if (reuseForm) {
    oldChildren.forEach((child, index) => {
      if (child !== currentForm) child.replaceWith(newChildren[index]);
    });
    currentForm.querySelectorAll('input[name="weekdays"]').forEach((input) => {
      input.checked = input.value === 'all' ? !selectedWeekdays.length : selectedWeekdays.includes(input.value);
    });
    const existingBarista = currentForm.querySelector('select[name="barista"]');
    const updatedBarista = nextReport.querySelector('select[name="barista"]');
    if (existingBarista && updatedBarista && existingBarista.innerHTML !== updatedBarista.innerHTML) {
      existingBarista.innerHTML = updatedBarista.innerHTML;
      existingBarista.value = filters.barista;
    }
  } else {
    el.replaceChildren(nextReport);
  }

  const analysisForm = el.querySelector('#analysisFilters');
  if (analysisForm && !reuseForm) analysisForm.addEventListener('change', (event) => {
    const target = event.target;
    if ((target?.name === 'dateFrom' || target?.name === 'dateTo')
      && (!/^\d{4}-\d{2}-\d{2}$/.test(target.value) || !target.validity.valid)) return;
    const form = new FormData(event.currentTarget);
    const checkedWeekdays = form.getAll('weekdays').map(String);
    const individualWeekdays = checkedWeekdays.filter((value) => value !== 'all');
    const weekdays = event.target?.name === 'weekdays'
      ? (event.target.value === 'all' && event.target.checked ? [] : individualWeekdays)
      : (checkedWeekdays.includes('all') ? [] : individualWeekdays);
    finAnalysisFilters = {
      ...Object.fromEntries(form.entries()),
      dateFrom: /^\d{4}-\d{2}-\d{2}$/.test(String(form.get('dateFrom') || ''))
        ? String(form.get('dateFrom')) : finAnalysisFilters.dateFrom,
      dateTo: /^\d{4}-\d{2}-\d{2}$/.test(String(form.get('dateTo') || ''))
        ? String(form.get('dateTo')) : finAnalysisFilters.dateTo,
      hourFrom: String(Math.max(0, Math.min(23, Math.trunc(Number(form.get('hourFrom')) || 0)))),
      hourTo: String(Math.max(0, Math.min(23, Math.trunc(Number(form.get('hourTo') || 23))))),
      weekdays,
    };
    if (target?.name === 'hourFrom' || target?.name === 'hourTo') target.value = finAnalysisFilters[target.name];
    renderFinAnalysis();
  });
  if (analysisForm && !reuseForm) analysisForm.addEventListener('focusout', (event) => {
    const target = event.target;
    if ((target?.name === 'dateFrom' || target?.name === 'dateTo')
      && (!/^\d{4}-\d{2}-\d{2}$/.test(target.value) || !target.validity.valid)) {
      target.value = finAnalysisFilters[target.name];
    }
  });
  el.querySelector('#analysisRefreshBistro')?.addEventListener('click', () => refreshBistroAnalysisPeriod(filters));
  el.querySelector('#analysisExportCsv')?.addEventListener('click', () => exportFinAnalysisCsv(filters, displayedGroups, [missingHourNote, excludedSourceNote].filter(Boolean).join(' | ')));
  el.querySelector('#analysisPrint')?.addEventListener('click', printFinAnalysis);
}

// -------- IA DE DATOS --------

const FIN_AI_MONTH_ALIASES = [
  ['enero'],
  ['febrero'],
  ['marzo'],
  ['abril'],
  ['mayo'],
  ['junio'],
  ['julio'],
  ['agosto'],
  ['septiembre', 'setiembre'],
  ['octubre'],
  ['noviembre'],
  ['diciembre'],
];

const FIN_AI_PRODUCT_STOP_WORDS = new Set([
  'de', 'del', 'la', 'las', 'el', 'los', 'con', 'sin', 'para', 'por', 'un', 'una', 'y', 'o',
  'cuanto', 'cuanta', 'cuantos', 'cuantas', 'se', 'vendio', 'vendieron', 'vender', 'vendido',
  'venta', 'ventas', 'unidad', 'unidades', 'producto', 'productos', 'articulo', 'articulos',
  'entre', 'desde', 'hasta', 'quiero', 'mostrar', 'mostrame', 'dame', 'buscar', 'busca', 'ver',
  'hay', 'hubo', 'total', 'totales', 'comparar', 'compara', 'comparame',
]);

function normalizeFinAiText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function stemFinAiToken(token) {
  if (token === 'cafes') return 'cafe';
  if (token.length > 4 && token.endsWith('es')) return token.slice(0, -2);
  if (token.length > 3 && token.endsWith('s')) return token.slice(0, -1);
  return token;
}

function finAiProductTokens(value) {
  return normalizeFinAiText(value).split(/\s+/).filter(Boolean)
    .map(stemFinAiToken)
    .filter((token) => token.length > 1 && !FIN_AI_PRODUCT_STOP_WORDS.has(token));
}

function getFinAiMonthKeys(dateFrom, dateTo) {
  const keys = [];
  const cursor = new Date(`${dateFrom.slice(0, 7)}-01T12:00:00`);
  const last = new Date(`${dateTo.slice(0, 7)}-01T12:00:00`);
  while (cursor <= last) {
    keys.push(monthInputValue(cursor));
    cursor.setMonth(cursor.getMonth() + 1);
  }
  return keys;
}

function getFinAiSelectedPeriod() {
  if (!finAiDateRange) {
    const now = new Date();
    finAiDateRange = {
      dateFrom: toDateInput(new Date(now.getFullYear(), now.getMonth(), 1)),
      dateTo: toDateInput(now),
    };
  }
  const { dateFrom, dateTo } = finAiDateRange;
  if (!isDateKey(dateFrom) || !isDateKey(dateTo) || dateFrom > dateTo) return null;
  return {
    dateFrom,
    dateTo,
    label: dateFrom === dateTo
      ? formatHumanDate(dateFrom)
      : `${formatHumanDate(dateFrom)} al ${formatHumanDate(dateTo)}`,
    monthKeys: getFinAiMonthKeys(dateFrom, dateTo),
  };
}

function getFinAiPeriod(question, sales = getLocationSales()) {
  const normalized = normalizeFinAiText(question);
  const today = new Date();
  const todayKey = toDateInput(today);
  if (/\bhoy\b/.test(normalized)) {
    return { dateFrom: todayKey, dateTo: todayKey, label: formatHumanDate(todayKey), monthKeys: [todayKey.slice(0, 7)] };
  }
  if (/\bayer\b/.test(normalized)) {
    const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    const key = toDateInput(yesterday);
    return { dateFrom: key, dateTo: key, label: formatHumanDate(key), monthKeys: [key.slice(0, 7)] };
  }

  const lastDays = normalized.match(/ultim\w*\s+(\d{1,3})\s+dias?/);
  if (lastDays) {
    const count = Math.max(1, Number(lastDays[1]));
    const first = new Date(today.getFullYear(), today.getMonth(), today.getDate() - count + 1);
    const dateFrom = toDateInput(first);
    return { dateFrom, dateTo: todayKey, label: `últimos ${count} días`, monthKeys: getFinAiMonthKeys(dateFrom, todayKey) };
  }

  const mentions = [];
  FIN_AI_MONTH_ALIASES.forEach((aliases, monthIndex) => {
    aliases.forEach((alias) => {
      const position = normalized.search(new RegExp(`\\b${alias}\\b`));
      if (position >= 0) mentions.push({ monthIndex, position });
    });
  });
  mentions.sort((a, b) => a.position - b.position);
  const uniqueMentions = mentions.filter((mention, index) =>
    index === 0 || mention.monthIndex !== mentions[index - 1].monthIndex
  );
  const explicitYears = [...normalized.matchAll(/\b(20\d{2})\b/g)].map((match) => Number(match[1]));
  const availableYears = sales.map((sale) => Number(String(sale.date || '').slice(0, 4)))
    .filter((year) => Number.isInteger(year) && year >= 2000);
  const defaultYear = explicitYears[0] || (availableYears.length ? Math.max(...availableYears) : finActiveMonth.getFullYear());

  if (uniqueMentions.length) {
    const firstMention = uniqueMentions[0];
    const lastMention = uniqueMentions[uniqueMentions.length - 1];
    let firstYear = defaultYear;
    let lastYear = explicitYears.length > 1 ? explicitYears[explicitYears.length - 1] : defaultYear;
    if (uniqueMentions.length > 1 && firstMention.monthIndex > lastMention.monthIndex && explicitYears.length < 2) {
      lastYear += 1;
    }
    const firstDate = new Date(firstYear, firstMention.monthIndex, 1);
    const lastDate = new Date(lastYear, lastMention.monthIndex + 1, 0);
    const dateFrom = toDateInput(firstDate);
    const dateTo = toDateInput(lastDate);
    const label = uniqueMentions.length === 1
      ? `${MONTH_NAMES[firstMention.monthIndex]} ${firstYear}`
      : `${MONTH_NAMES[firstMention.monthIndex]} ${firstYear} – ${MONTH_NAMES[lastMention.monthIndex]} ${lastYear}`;
    return { dateFrom, dateTo, label, monthKeys: getFinAiMonthKeys(dateFrom, dateTo) };
  }

  if (/\b(este|el) ano\b|\bano actual\b/.test(normalized)) {
    const year = explicitYears[0] || defaultYear;
    const dateFrom = `${year}-01-01`;
    const dateTo = `${year}-12-31`;
    return { dateFrom, dateTo, label: String(year), monthKeys: getFinAiMonthKeys(dateFrom, dateTo) };
  }

  const year = explicitYears[0] || finActiveMonth.getFullYear();
  const month = finActiveMonth.getMonth();
  const dateFrom = toDateInput(new Date(year, month, 1));
  const dateTo = toDateInput(new Date(year, month + 1, 0));
  return { dateFrom, dateTo, label: `${MONTH_NAMES[month]} ${year}`, monthKeys: [dateFrom.slice(0, 7)] };
}

function buildFinAiProductCatalog(sales = getLocationSales()) {
  const catalog = new Map();
  sales.forEach((sale) => {
    (sale.items || []).forEach((item) => {
      const label = itemName(item);
      const key = normalizeFinAiText(label);
      if (!key || catalog.has(key)) return;
      const tokens = finAiProductTokens(label);
      catalog.set(key, { key, label, tokens, compact: tokens.join('') });
    });
  });
  return [...catalog.values()].sort((a, b) => b.key.length - a.key.length);
}

function resolveFinAiProducts(question, sales = getLocationSales()) {
  const normalized = normalizeFinAiText(question);
  const compact = normalized.replace(/\s+/g, '');
  const questionTokens = new Set(finAiProductTokens(question));
  const catalog = buildFinAiProductCatalog(sales);
  const productVocabulary = new Set(catalog.flatMap((product) => product.tokens));
  const queryProductTokens = [...questionTokens].filter((token) => productVocabulary.has(token));
  const asksCoffeeCategory = /\b(cafe|cafes|coffee)\b/.test(normalized);
  return catalog.filter((product) => {
    if (asksCoffeeCategory && isCoffeeItem({ name: product.label })) return true;
    const exact = normalized.includes(product.key) || (product.compact.length >= 4 && compact.includes(product.compact));
    if (exact) return true;
    const overlap = product.tokens.filter((token) => questionTokens.has(token)).length;
    if (queryProductTokens.length === 1 && product.tokens.includes(queryProductTokens[0])) return true;
    if (product.tokens.length === 1) return overlap === 1;
    return overlap >= 2 && overlap / product.tokens.length >= 0.6;
  });
}

function aggregateFinAiProducts(sales) {
  const products = new Map();
  sales.forEach((sale, saleIndex) => {
    (sale.items || []).forEach((item) => {
      const label = itemName(item);
      const key = normalizeFinAiText(label);
      if (!key) return;
      const current = products.get(key) || {
        key,
        label,
        quantity: 0,
        amount: 0,
        tickets: new Set(),
        months: new Map(),
      };
      const quantity = itemQuantity(item);
      current.quantity += quantity;
      current.amount += itemAmount(item);
      current.tickets.add(String(sale.id || sale.bistroId || sale.ticketNumber || `${sale.date}-${sale.time}-${saleIndex}`));
      const monthKey = String(sale.date || '').slice(0, 7);
      current.months.set(monthKey, (current.months.get(monthKey) || 0) + quantity);
      products.set(key, current);
    });
  });
  return [...products.values()].sort((a, b) => b.quantity - a.quantity || b.amount - a.amount);
}

function getFinAiDetailCoverage(sales) {
  const ticketCount = sales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  const detailTickets = sales.reduce((sum, sale) =>
    sum + (Array.isArray(sale.items) && sale.items.length ? saleTicketCount(sale) : 0), 0);
  return {
    ticketCount,
    detailTickets,
    percent: ticketCount > 0 ? detailTickets / ticketCount * 100 : 0,
  };
}

function finAiCoverageNote(coverage) {
  if (!coverage.ticketCount) return 'No hay tickets sincronizados en el período consultado.';
  if (!coverage.detailTickets) return 'Bistrosoft no entregó detalle de artículos para los tickets de este período; no se inventan cantidades.';
  const percent = coverage.percent.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  return `Cobertura de artículos: ${coverage.detailTickets} de ${coverage.ticketCount} tickets (${percent}%).`;
}

function finAiMonthLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

function buildFinAiProductResult(question, period, periodSales, allSales, wantsTop) {
  const coverage = getFinAiDetailCoverage(periodSales);
  const rows = aggregateFinAiProducts(periodSales);
  if (!coverage.detailTickets) {
    return {
      answer: `No puedo calcular productos para ${period.label} porque no hay tickets con detalle de artículos.`,
      note: finAiCoverageNote(coverage),
      kpis: [], chart: [], table: null,
    };
  }

  if (wantsTop) {
    const top = rows.slice(0, 10);
    const totalUnits = rows.reduce((sum, row) => sum + row.quantity, 0);
    return {
      answer: top.length
        ? `Estos son los productos más vendidos en ${period.label}.`
        : `No se encontraron productos vendidos en ${period.label}.`,
      note: finAiCoverageNote(coverage),
      kpis: [
        { label: 'Unidades registradas', value: formatQuantity(totalUnits) },
        { label: 'Productos distintos', value: String(rows.length) },
        { label: 'Tickets con detalle', value: String(coverage.detailTickets) },
      ],
      chart: top.map((row) => ({ label: row.label, value: row.quantity, display: formatQuantity(row.quantity) })),
      chartTitle: 'Unidades por producto',
      table: {
        columns: ['Producto', 'Unidades', 'Tickets', 'Venta identificada'],
        rows: top.map((row) => [row.label, formatQuantity(row.quantity), String(row.tickets.size), row.amount > 0 ? formatEur(row.amount) : '—']),
      },
    };
  }

  const matches = resolveFinAiProducts(question, allSales);
  if (!matches.length) {
    const suggestions = aggregateFinAiProducts(allSales).slice(0, 8).map((row) => row.label).join(', ');
    return {
      answer: 'No pude reconocer el producto. Escribí el nombre como figura en Bistrosoft.',
      note: suggestions ? `Algunos nombres disponibles: ${suggestions}.` : finAiCoverageNote(coverage),
      kpis: [], chart: [], table: null,
    };
  }

  const rowsByKey = new Map(rows.map((row) => [row.key, row]));
  const selected = matches.map((match) => rowsByKey.get(match.key) || {
    key: match.key,
    label: match.label,
    quantity: 0,
    amount: 0,
    tickets: new Set(),
    months: new Map(),
  }).sort((a, b) => b.quantity - a.quantity || a.label.localeCompare(b.label, 'es'));
  const totalQuantity = selected.reduce((sum, row) => sum + row.quantity, 0);
  const totalAmount = selected.reduce((sum, row) => sum + row.amount, 0);
  const ticketIds = new Set(selected.flatMap((row) => [...row.tickets]));
  const monthly = period.monthKeys.map((monthKey) => ({
    label: finAiMonthLabel(monthKey),
    quantity: selected.reduce((sum, row) => sum + (row.months.get(monthKey) || 0), 0),
  }));
  const matchedLabels = matches.map((match) => match.label);
  const answer = matches.length > 1
    ? (totalQuantity > 0
      ? `Encontré ${matches.length} variantes en ${period.label}, con ${formatQuantity(totalQuantity)} unidades en total. Se muestran por separado.`
      : `No hay ventas registradas en ${period.label} para las ${matches.length} variantes encontradas. Se muestran por separado.`)
    : (totalQuantity > 0
      ? `Se vendieron ${formatQuantity(totalQuantity)} unidades de ${matchedLabels[0]} en ${period.label}.`
      : `No hay ventas registradas de ${matchedLabels[0]} en ${period.label}.`);
  const chart = selected.length > 1
    ? selected.map((row) => ({ label: row.label, value: row.quantity, display: formatQuantity(row.quantity) }))
    : monthly.map((row) => ({ label: row.label, value: row.quantity, display: formatQuantity(row.quantity) }));

  return {
    answer,
    note: finAiCoverageNote(coverage),
    kpis: [
      { label: matches.length > 1 ? 'Unidades totales' : 'Unidades', value: formatQuantity(totalQuantity) },
      { label: 'Tickets', value: String(ticketIds.size) },
      { label: 'Variantes encontradas', value: String(matches.length) },
      { label: 'Venta identificada', value: totalAmount > 0 ? formatEur(totalAmount) : '—' },
    ],
    chart,
    chartTitle: selected.length > 1 ? 'Comparación por producto' : 'Unidades por mes',
    table: {
      columns: ['Producto', 'Unidades', 'Tickets', 'Venta identificada'],
      rows: selected.map((row) => [row.label, formatQuantity(row.quantity), String(row.tickets.size), row.amount > 0 ? formatEur(row.amount) : '—']),
    },
  };
}

function buildFinAiFinanceResult(period, sales, expenses) {
  const totalSales = sales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  const ticketSales = sales.reduce((sum, sale) => sum + saleTicketRevenue(sale), 0);
  const tickets = sales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const result = totalSales - totalExpenses;
  const monthly = period.monthKeys.map((monthKey) => {
    const monthSales = sales.filter((sale) => sale.date?.startsWith(monthKey));
    const monthExpenses = expenses.filter((expense) => expense.date?.startsWith(monthKey));
    const salesValue = monthSales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
    const expenseValue = monthExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
    const monthTickets = monthSales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
    return { monthKey, sales: salesValue, expenses: expenseValue, result: salesValue - expenseValue, tickets: monthTickets };
  });
  return {
    answer: `En ${period.label}, la tienda registró ${formatEur(totalSales)} en ventas y ${tickets} pedidos.`,
    note: 'Los importes usan las ventas y los gastos guardados para la tienda activa.',
    kpis: [
      { label: 'Ventas', value: formatEur(totalSales) },
      { label: 'Pedidos', value: String(tickets) },
      { label: 'Ticket promedio', value: tickets ? formatEur(ticketSales / tickets) : '—' },
      { label: 'Resultado', value: `${result >= 0 ? '+' : ''}${formatEur(result)}` },
    ],
    chart: monthly.map((row) => ({ label: finAiMonthLabel(row.monthKey), value: row.sales, display: formatEur(row.sales) })),
    chartTitle: 'Ventas por mes',
    table: {
      columns: ['Mes', 'Ventas', 'Pedidos', 'Gastos', 'Resultado'],
      rows: monthly.map((row) => [
        finAiMonthLabel(row.monthKey), formatEur(row.sales), String(row.tickets), formatEur(row.expenses), `${row.result >= 0 ? '+' : ''}${formatEur(row.result)}`,
      ]),
    },
  };
}

function buildFinAiCoverageResult(period) {
  const coverage = getStoreCoverageForRange(period.dateFrom, period.dateTo);
  const coveragePercent = coverage.openHours > 0 ? coverage.coveredHours / coverage.openHours * 100 : 0;
  const freeDays = coverage.days.filter((day) => day.freeHours > 0);
  const monthly = period.monthKeys.map((monthKey) => {
    const monthDays = coverage.days.filter((day) => day.dateKey.startsWith(monthKey));
    return {
      monthKey,
      open: monthDays.reduce((sum, day) => sum + day.openHours, 0),
      covered: monthDays.reduce((sum, day) => sum + day.coveredHours, 0),
      free: monthDays.reduce((sum, day) => sum + day.freeHours, 0),
    };
  });
  return {
    answer: coverage.freeHours > 0
      ? `Hay ${formatHours(coverage.freeHours)} sin cubrir durante la apertura de ${period.label}.`
      : `Todas las horas de apertura de ${period.label} tienen al menos un empleado asignado.`,
    note: 'La cobertura se calcula con los horarios mensuales de apertura y los turnos aprobados de la grilla.',
    kpis: [
      { label: 'Tienda abierta', value: formatHours(coverage.openHours) },
      { label: 'Horas cubiertas', value: formatHours(coverage.coveredHours) },
      { label: 'H. libres', value: formatHours(coverage.freeHours) },
      { label: 'Cobertura', value: `${coveragePercent.toLocaleString('es-ES', { maximumFractionDigits: 1 })}%` },
    ],
    chart: monthly.map((row) => ({ label: finAiMonthLabel(row.monthKey), value: row.free, display: formatHours(row.free) })),
    chartTitle: 'Horas libres por mes',
    table: {
      columns: ['Mes', 'Tienda abierta', 'Cubiertas', 'H. libres'],
      rows: monthly.map((row) => [finAiMonthLabel(row.monthKey), formatHours(row.open), formatHours(row.covered), formatHours(row.free)]),
    },
    secondary: freeDays.slice(0, 31).map((day) => `${formatHumanDate(day.dateKey)}: ${formatHours(day.freeHours)}`),
  };
}

function answerFinAiQuestion(question, salesOverride = null, expensesOverride = null, periodOverride = null) {
  const allSales = Array.isArray(salesOverride) ? salesOverride : getLocationSales();
  const allExpenses = Array.isArray(expensesOverride) ? expensesOverride : getLocationExpenses();
  const period = periodOverride || getFinAiPeriod(question, allSales);
  const sales = allSales.filter((sale) => sale.date >= period.dateFrom && sale.date <= period.dateTo);
  const expenses = allExpenses.filter((expense) => expense.date >= period.dateFrom && expense.date <= period.dateTo);
  const normalized = normalizeFinAiText(question);
  const wantsCoverage = /hora.*libre|sin cubrir|cobertura|tienda.*abiert|hora.*planificad/.test(normalized);
  const wantsTop = /\btop\b|ranking|mas vendid|productos? principales?/.test(normalized);
  const products = resolveFinAiProducts(question, allSales);
  const wantsProductData = wantsTop || products.length > 0 || /producto|articulo|unidad|cuant\w*.*vend/.test(normalized);

  if (wantsCoverage) return buildFinAiCoverageResult(period);
  if (wantsProductData) return buildFinAiProductResult(question, period, sales, allSales, wantsTop);
  return buildFinAiFinanceResult(period, sales, expenses);
}

function renderFinAiResult(result) {
  if (!result) {
    return '<div class="fin-ai-empty"><strong>Preguntá con tus propias palabras</strong><span>El asistente puede buscar productos, comparar períodos, resumir ventas y revisar horas sin cobertura.</span></div>';
  }
  const kpis = result.kpis?.length ? `<div class="fin-kpi-grid fin-ai-kpis">${result.kpis.map((kpi) => `
    <div class="fin-kpi-card"><span>${escapeHtml(kpi.label)}</span><strong>${escapeHtml(kpi.value)}</strong></div>
  `).join('')}</div>` : '';
  const maxValue = Math.max(1, ...(result.chart || []).map((row) => Number(row.value || 0)));
  const chart = result.chart?.length ? `<section class="analysis-chart fin-ai-chart">
    <h4>${escapeHtml(result.chartTitle || 'Resultado')}</h4>
    ${result.chart.map((row) => `<div class="analysis-bar-row">
      <span>${escapeHtml(row.label)}</span>
      <div class="analysis-bar-track"><i style="width:${Math.max(row.value > 0 ? 2 : 0, Number(row.value || 0) / maxValue * 100)}%"></i></div>
      <strong>${escapeHtml(row.display)}</strong>
    </div>`).join('')}
  </section>` : '';
  const table = result.table ? `<div class="analysis-table-wrap fin-ai-table-wrap"><table class="fin-table">
    <thead><tr>${result.table.columns.map((column) => `<th>${escapeHtml(column)}</th>`).join('')}</tr></thead>
    <tbody>${result.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>` : '';
  const secondary = result.secondary?.length ? `<details class="fin-ai-details"><summary>Días con horas libres</summary><div>${result.secondary.map((line) => `<span>${escapeHtml(line)}</span>`).join('')}</div></details>` : '';
  return `<section class="fin-ai-answer" aria-live="polite">
    <div class="fin-ai-answer-copy"><span>Respuesta</span><strong>${escapeHtml(result.answer)}</strong></div>
    ${kpis}${chart}${table}${secondary}
    ${result.note ? `<p class="analysis-source-note">${escapeHtml(result.note)}</p>` : ''}
  </section>`;
}

function captureFinAiEditorState(container) {
  const questionInput = container?.querySelector('#finAiQuestion');
  const dateFromInput = container?.querySelector('#finAiDateFrom');
  const dateToInput = container?.querySelector('#finAiDateTo');
  if (questionInput) finAiQuestionDraft = questionInput.value;
  if (isDateKey(dateFromInput?.value) && isDateKey(dateToInput?.value) && dateFromInput.value <= dateToInput.value) {
    finAiDateRange = { dateFrom: dateFromInput.value, dateTo: dateToInput.value };
  }
  const activeElement = document.activeElement;
  const focusId = activeElement && container?.contains(activeElement)
    && ['finAiQuestion', 'finAiDateFrom', 'finAiDateTo'].includes(activeElement.id)
    ? activeElement.id
    : null;
  return {
    focusId,
    selectionStart: focusId === 'finAiQuestion' ? activeElement.selectionStart : null,
    selectionEnd: focusId === 'finAiQuestion' ? activeElement.selectionEnd : null,
  };
}

function restoreFinAiEditorState(editorState) {
  if (!editorState?.focusId) return;
  const input = document.querySelector(`#${editorState.focusId}`);
  if (!input) return;
  input.focus({ preventScroll: true });
  if (editorState.focusId === 'finAiQuestion' && typeof input.setSelectionRange === 'function') {
    input.setSelectionRange(editorState.selectionStart, editorState.selectionEnd);
  }
}

function renderFinAi() {
  const container = document.querySelector('#finAiContent');
  if (!container) return;
  const editorState = captureFinAiEditorState(container);
  const selectedPeriod = getFinAiSelectedPeriod();
  const examples = [
    '¿Cuántos Pan de queso se vendieron?',
    '¿Cuántos Cold Brew se vendieron?',
    'Comparar Pan de queso y Croissant',
    'Top 10 productos',
    '¿Cuántas horas libres hay?',
  ];
  container.innerHTML = `
    <section class="fin-ai-shell">
      <div class="fin-table-header fin-ai-heading">
        <div>
          <p class="eyebrow">Consulta inteligente</p>
          <h3>IA de datos · ${escapeHtml(getLocation().label)}</h3>
          <p class="form-note">Responde con la información sincronizada desde Bistrosoft y la grilla. Si falta detalle de artículos, lo indica y no estima cantidades.</p>
        </div>
        <span class="fin-ai-private-badge">DATOS LOCALES</span>
      </div>
      <form class="fin-ai-form" id="finAiForm">
        <div class="fin-ai-period">
          <label>Desde<input id="finAiDateFrom" type="date" value="${selectedPeriod?.dateFrom || ''}" required></label>
          <label>Hasta<input id="finAiDateTo" type="date" value="${selectedPeriod?.dateTo || ''}" required></label>
          <span>La respuesta usará exclusivamente este intervalo. Por defecto se muestra el mes en curso.</span>
        </div>
        <label for="finAiQuestion">Tu pregunta</label>
        <div class="fin-ai-compose">
          <textarea id="finAiQuestion" rows="3" placeholder="Ejemplo: ¿Cuántos Cold Brew se vendieron?">${escapeHtml(finAiQuestionDraft)}</textarea>
          <button class="primary-button" type="submit">Consultar</button>
        </div>
        <p class="pin-error" id="finAiDateError" hidden>La fecha “Hasta” debe ser igual o posterior a “Desde”.</p>
      </form>
      <div class="fin-ai-examples" aria-label="Preguntas de ejemplo">
        ${examples.map((example) => `<button type="button" class="mini-button" data-ai-example="${escapeHtml(example)}">${escapeHtml(example)}</button>`).join('')}
      </div>
      ${renderFinAiResult(finAiResult)}
    </section>`;

  document.querySelector('#finAiForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const questionValue = document.querySelector('#finAiQuestion')?.value || '';
    const question = questionValue.trim();
    if (!question) return;
    const dateFrom = document.querySelector('#finAiDateFrom')?.value || '';
    const dateTo = document.querySelector('#finAiDateTo')?.value || '';
    const error = document.querySelector('#finAiDateError');
    if (!isDateKey(dateFrom) || !isDateKey(dateTo) || dateFrom > dateTo) {
      if (error) error.hidden = false;
      return;
    }
    if (error) error.hidden = true;
    finAiDateRange = { dateFrom, dateTo };
    finAiQuestionDraft = questionValue;
    finAiQuestion = question;
    finAiResult = answerFinAiQuestion(question, null, null, getFinAiSelectedPeriod());
    renderFinAi();
  });
  document.querySelector('#finAiQuestion')?.addEventListener('input', (event) => {
    finAiQuestionDraft = event.currentTarget.value;
  });
  ['finAiDateFrom', 'finAiDateTo'].forEach((id) => {
    document.querySelector(`#${id}`)?.addEventListener('change', () => {
      const dateFrom = document.querySelector('#finAiDateFrom')?.value || '';
      const dateTo = document.querySelector('#finAiDateTo')?.value || '';
      if (isDateKey(dateFrom) && isDateKey(dateTo) && dateFrom <= dateTo) {
        finAiDateRange = { dateFrom, dateTo };
        const error = document.querySelector('#finAiDateError');
        if (error) error.hidden = true;
      }
    });
  });
  container.querySelectorAll('[data-ai-example]').forEach((button) => {
    button.addEventListener('click', () => {
      const dateFrom = document.querySelector('#finAiDateFrom')?.value || '';
      const dateTo = document.querySelector('#finAiDateTo')?.value || '';
      if (!isDateKey(dateFrom) || !isDateKey(dateTo) || dateFrom > dateTo) {
        const error = document.querySelector('#finAiDateError');
        if (error) error.hidden = false;
        return;
      }
      finAiDateRange = { dateFrom, dateTo };
      finAiQuestion = button.dataset.aiExample;
      finAiQuestionDraft = finAiQuestion;
      finAiResult = answerFinAiQuestion(finAiQuestion, null, null, getFinAiSelectedPeriod());
      renderFinAi();
    });
  });
  restoreFinAiEditorState(editorState);
}

// -------- METRICS --------

const COFFEE_ITEM_PATTERN = /\b(cafe|coffee|espresso|ristretto|americano|cortado|macchiato|capuccino|cappuccino|latte|flat\s*white|mocca|mocha|cold\s*brew|nitro|frappe|frappuccino|affogato|v60|chemex|aeropress|batch\s*brew|filter\s*coffee|cafe\s*filtrado|cafe\s*con\s*hielo|iced\s*(coffee|latte|americano|mocha|cappuccino)|freddo|shakerato|mazagran|bombon|carajillo|long\s*black|red\s*eye|black\s*eye|piccolo|cafe\s*au\s*lait|irish\s*coffee)\b/i;
const NON_FOOD_ITEM_PATTERN = /\b(agua|water|refresco|soda|cola|fanta|sprite|zumo|jugo|juice|cerveza|beer|vino|wine|te|matcha|chai|leche|milk|bebida|drink|kombucha|limonada)\b/i;
const FOOD_ITEM_PATTERN = /\b(croissant|cruasan|medialuna|tostad[ao]|toast|sandwich|bocadillo|bagel|cookie|galleta|brownie|muffin|cake|tarta|pastel|pastelito|bizcocho|budin|boll|roll|rollo|pan|bread|empanada|quiche|ensalada|salad|yogur|yogurt|granola|avocado|aguacate|jamon|queso|cheese|comida|food|brunch|desayuno|breakfast|pasteleria|bakery|dulce|salado|focaccia|pizza|tortilla|huevo|egg|waffle|gofre|pancake|crepe|donut|dona|alfajor|barrita|snack|fruta|fruit|banana|platano|datil|date|palmera|napolitana|scone|babka|brioche|financier|canele|churro|torrija|cupcake|macaron|merengue|flan|chipa|cheesecake|tiramis|carrot|zanahoria|canela|cinnamon|pain\s*suisse|pain\s*au\s*chocolat)\b/i;

function normalizeItemText(item) {
  return itemName(item).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function isCoffeeItem(item) {
  return COFFEE_ITEM_PATTERN.test(normalizeItemText(item));
}

function isFoodItem(item) {
  const name = normalizeItemText(item);
  if (!name || COFFEE_ITEM_PATTERN.test(name) || NON_FOOD_ITEM_PATTERN.test(name)) return false;
  return FOOD_ITEM_PATTERN.test(name);
}

function calculateCrossSelling(sales) {
  let coffeeQty = 0;
  let foodQty = 0;
  let ticketsWithDetail = 0;

  // Compara los totales del periodo completo: cafe y pasteleria no necesitan
  // estar dentro del mismo ticket.
  sales.forEach((sale) => {
    const items = Array.isArray(sale.items) ? sale.items : [];
    if (!items.length) return;
    ticketsWithDetail += saleTicketCount(sale);
    coffeeQty += items.filter(isCoffeeItem).reduce((sum, item) => sum + itemQuantity(item), 0);
    foodQty += items.filter(isFoodItem).reduce((sum, item) => sum + itemQuantity(item), 0);
  });

  return {
    coffeeQty,
    foodQty,
    ticketsWithDetail,
    coffeesPerFood: foodQty > 0 ? coffeeQty / foodQty : 0,
  };
}

function calculateItemMetrics(sales) {
  let itemQty = 0;
  let ticketsWithDetail = 0;
  const ticketCount = sales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  sales.forEach((sale) => {
    const items = Array.isArray(sale.items) ? sale.items : [];
    if (!items.length) return;
    ticketsWithDetail += saleTicketCount(sale);
    itemQty += items.reduce((sum, item) => sum + itemQuantity(item), 0);
  });
  return {
    itemQty,
    ticketCount,
    ticketsWithDetail,
    articlesPerTicket: ticketsWithDetail > 0 ? itemQty / ticketsWithDetail : 0,
  };
}

function formatQuantity(value) {
  return Number(value || 0).toLocaleString('es-ES', { maximumFractionDigits: 2 });
}

function formatArticlesPerTicket(metric) {
  if (!metric?.ticketsWithDetail) return '—';
  return metric.articlesPerTicket.toLocaleString('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatItemCoverage(metric) {
  if (!metric?.ticketsWithDetail) return 'Sin detalle de artículos';
  if (metric.ticketsWithDetail >= metric.ticketCount) return `${metric.ticketsWithDetail} tickets analizados`;
  return `${metric.ticketsWithDetail} de ${metric.ticketCount} tickets con detalle`;
}

function formatCrossSelling(metric) {
  if (!metric?.ticketsWithDetail) return '—';
  if (!metric.coffeeQty) return '0 cafés';
  if (!metric.foodQty) return '0 productos';
  const ratio = metric.coffeesPerFood;
  const value = ratio >= 10 ? ratio.toFixed(0) : ratio.toFixed(1).replace('.', ',');
  return `1 producto cada ${value} cafés`;
}

function calcDayMetricsForLocation(date, locationId = activeLocationId) {
  const sales = getLocationSales(locationId).filter((sale) => sale.date === date);
  const expenses = getLocationExpenses(locationId).filter((expense) => expense.date === date);
  const totalSales = sales.reduce((s, t) => s + t.total, 0);
  const ticketSales = sales.reduce((sum, sale) => sum + saleTicketRevenue(sale), 0);
  const ticketCount = sales.reduce((sum, sale) => sum + saleTicketCount(sale), 0);
  const avgTicket = ticketCount > 0 ? ticketSales / ticketCount : 0;
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);

  const itemCounts = {};
  sales.forEach((sale) => {
    (sale.items || []).forEach((item) => {
      const name = itemName(item);
      if (!name) return;
      itemCounts[name] = (itemCounts[name] || 0) + itemQuantity(item);
    });
  });
  const topItems = Object.entries(itemCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);

  const pairCounts = {};
  sales.forEach((sale) => {
    const names = [...new Set((sale.items || []).map(itemName).filter(Boolean))];
    for (let i = 0; i < names.length; i++) {
      for (let j = i + 1; j < names.length; j++) {
        const pair = [names[i], names[j]].sort().join(' + ');
        pairCounts[pair] = (pairCounts[pair] || 0) + 1;
      }
    }
  });
  const topPairs = Object.entries(pairCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const crossSelling = calculateCrossSelling(sales);
  const itemMetrics = calculateItemMetrics(sales);
  return { totalSales, ticketSales, ticketCount, avgTicket, totalExpenses, result: totalSales - totalExpenses, topItems, topPairs, crossSelling, itemMetrics };
}

function calcDayMetrics(date) {
  return calcDayMetricsForLocation(date, activeLocationId);
}

function groupSalesByDate() {
  const map = {};
  getLocationSales().forEach((s) => {
    if (!map[s.date]) map[s.date] = [];
    map[s.date].push(s);
  });
  return map;
}

// -------- EXPORTS --------

const EXPENSE_PRINT_COLORS = [
  '#2f7665', '#4a9783', '#83c4b3', '#d04a23', '#e26e4d', '#efad9a', '#ba6f2c',
  '#d5a858', '#5d758d', '#8f6a93', '#b17d9e', '#658b91', '#9a985f', '#858585',
];

function buildExpensePrintCategoryData(categoryTotals, total) {
  return EXPENSE_CATEGORIES.map((category, index) => {
    const amount = Number(categoryTotals[category.id] || 0);
    return {
      ...category,
      amount,
      percentage: total > 0 ? (amount / total) * 100 : 0,
      color: EXPENSE_PRINT_COLORS[index % EXPENSE_PRINT_COLORS.length],
    };
  }).filter((category) => category.amount > 0);
}

function formatExpensePrintPercentage(percentage) {
  return `${percentage >= 10 ? percentage.toFixed(0) : percentage.toFixed(1)}%`;
}

function renderExpenseDonutSvg(categoryData) {
  let accumulatedPercentage = 0;
  const segments = categoryData.map((category) => {
    const start = accumulatedPercentage;
    accumulatedPercentage += category.percentage;
    return `<circle cx="120" cy="120" r="76" pathLength="100"
      fill="none" stroke="${category.color}" stroke-width="42"
      stroke-dasharray="${category.percentage.toFixed(4)} ${(100 - category.percentage).toFixed(4)}"
      stroke-dashoffset="${(-start).toFixed(4)}" transform="rotate(-90 120 120)" />`;
  }).join('');

  accumulatedPercentage = 0;
  const labels = categoryData.map((category) => {
    const middle = accumulatedPercentage + category.percentage / 2;
    accumulatedPercentage += category.percentage;
    if (category.percentage < 4) return '';
    const angle = (middle * 3.6 - 90) * Math.PI / 180;
    const radius = 76;
    const x = 120 + Math.cos(angle) * radius;
    const y = 120 + Math.sin(angle) * radius;
    return `<text x="${x.toFixed(2)}" y="${(y + 3).toFixed(2)}"
      text-anchor="middle" class="expense-print-donut-label">${formatExpensePrintPercentage(category.percentage)}</text>`;
  }).join('');

  return `<svg class="expense-print-donut" viewBox="0 0 240 240" role="img" aria-label="Porcentaje de gastos por categoría">
    <circle cx="120" cy="120" r="76" fill="none" stroke="#e6edef" stroke-width="42" />
    ${segments}
    <circle cx="120" cy="120" r="50" fill="#ffffff" />
    <text x="120" y="114" text-anchor="middle" class="expense-print-donut-center-label">Gastos</text>
    <text x="120" y="139" text-anchor="middle" class="expense-print-donut-center-value">100%</text>
    ${labels}
  </svg>`;
}

function calculateExpensePrintSalesBreakdown(sales) {
  const cents = { bistrosoft: 0, manual: 0, course: 0 };
  sales.forEach((sale) => {
    const amount = Number(sale.total || 0);
    if (!Number.isFinite(amount)) return;
    // Las importaciones por archivo y los registros anteriores sin marca son ventas de Bistrosoft.
    const source = sale._source === 'manual' || sale._source === 'course' ? sale._source : 'bistrosoft';
    cents[source] += Math.round(amount * 100);
  });
  return {
    bistrosoft: cents.bistrosoft / 100,
    manual: cents.manual / 100,
    course: cents.course / 100,
    total: (cents.bistrosoft + cents.manual + cents.course) / 100,
  };
}

function exportFinExpensesPdf() {
  const monthKey = monthInputValue(finActiveMonth);
  const expenses = getLocationExpenses()
    .filter((expense) => expense.date.startsWith(monthKey))
    .slice()
    .sort((a, b) =>
      a.date.localeCompare(b.date)
      || String(a.createdAt || '').localeCompare(String(b.createdAt || ''))
    );
  if (!expenses.length) {
    alert('No hay gastos registrados para exportar en este mes.');
    return;
  }

  const categoryTotals = calculateExpenseCategoryTotals(expenses);
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const salesBreakdown = calculateExpensePrintSalesBreakdown(
    getLocationSales().filter((sale) => sale.date.startsWith(monthKey))
  );
  const monthlySales = salesBreakdown.total;
  const monthlyResult = monthlySales - total;
  const resultClass = monthlyResult >= 0 ? 'is-positive' : 'is-negative';
  const categoryData = buildExpensePrintCategoryData(categoryTotals, total);
  const monthLabel = `${MONTH_NAMES[finActiveMonth.getMonth()]} ${finActiveMonth.getFullYear()}`;
  const locationLabel = getLocation().label;
  const detailRows = expenses.map((expense) => `
    <tr>
      <td>${escapeHtml(formatHumanDate(expense.date))}</td>
      <td>${escapeHtml(getExpenseCategoryLabel(expense.category))}</td>
      <td>${escapeHtml(expense.supplier || '—')}</td>
      <td>${escapeHtml(expense.description || '—')}</td>
      <td class="expense-print-amount">${formatEur(Number(expense.amount || 0))}</td>
    </tr>`).join('');
  const categoryRows = categoryData.map((category) => `
      <tr>
        <td><span class="expense-print-category-swatch" style="--expense-category-color:${category.color}"></span>${escapeHtml(category.label)}</td>
        <td class="expense-print-percentage">${formatExpensePrintPercentage(category.percentage)}</td>
        <td class="expense-print-amount">${formatEur(category.amount)}</td>
      </tr>`).join('');
  const donutChart = renderExpenseDonutSvg(categoryData);

  const printRoot = document.querySelector('#printExpenseRoot');
  const originalTitle = document.title;
  const pageStyle = document.createElement('style');
  pageStyle.id = 'expensePrintPageStyle';
  pageStyle.textContent = '@page { size: A4 portrait; margin: 11mm; }';
  document.head.appendChild(pageStyle);
  printRoot.innerHTML = `
    <main class="expense-print-report">
      <header class="expense-print-header">
        <div>
          <p>ÖSS KAFFE · FINANZAS</p>
          <h1>Gastos de ${escapeHtml(monthLabel)}</h1>
          <span>${escapeHtml(locationLabel)}</span>
        </div>
        <div class="expense-print-summary">
          <span>${expenses.length} movimientos</span>
          <strong>${formatEur(total)}</strong>
        </div>
      </header>
      <section>
        <h2>Detalle de gastos</h2>
        <table class="expense-print-table expense-print-detail">
          <thead><tr><th>Fecha</th><th>Categoría</th><th>Proveedor</th><th>Descripción</th><th>Importe</th></tr></thead>
          <tbody>${detailRows}</tbody>
          <tfoot><tr><td colspan="4">TOTAL DEL MES</td><td class="expense-print-amount">${formatEur(total)}</td></tr></tfoot>
        </table>
      </section>
      <section class="expense-print-final-section">
        <h2>TOTAL POR CATEGORÍA</h2>
        <div class="expense-print-category-layout">
          <table class="expense-print-table expense-print-category-table">
            <thead><tr><th>Categoría</th><th>%</th><th>Importe</th></tr></thead>
            <tbody>${categoryRows}</tbody>
            <tfoot><tr><td>TOTAL DEL MES</td><td class="expense-print-percentage">100%</td><td class="expense-print-amount">${formatEur(total)}</td></tr></tfoot>
          </table>
          <figure class="expense-print-chart">
            ${donutChart}
            <figcaption>Porcentaje de cada categoría sobre el gasto total</figcaption>
          </figure>
        </div>
        <div class="expense-print-closing">
          <div class="expense-print-sales-total">
            <span>VENTAS DEL MES (${escapeHtml(monthLabel)})</span>
            <strong>${formatEur(monthlySales)}</strong>
          </div>
          <div class="expense-print-sales-breakdown">
            <span>Sistema Bistrosoft <strong>${formatEur(salesBreakdown.bistrosoft)}</strong></span>
            <span>Cobros en B <strong>${formatEur(salesBreakdown.manual)}</strong></span>
            <span>Cursos <strong>${formatEur(salesBreakdown.course)}</strong></span>
          </div>
          <p class="expense-print-result ${resultClass}">(Resultado del mes: ventas ${formatEur(monthlySales)} - gastos ${formatEur(total)} = <strong>${monthlyResult >= 0 ? '+' : ''}${formatEur(monthlyResult)}</strong>)</p>
        </div>
      </section>
    </main>`;
  printRoot.setAttribute('aria-hidden', 'false');
  document.body.classList.add('print-expense-export');
  document.title = `OSS-gastos-${activeLocationId}-${monthKey}`;
  try {
    window.print();
  } finally {
    document.title = originalTitle;
    document.body.classList.remove('print-expense-export');
    printRoot.setAttribute('aria-hidden', 'true');
    printRoot.innerHTML = '';
    pageStyle.remove();
  }
}

function exportMonthlyCsv() {
  const rows = [['Fecha', 'Ventas', 'Tickets', 'Ticket promedio', 'Gastos', 'Resultado']];
  let totS = 0, totT = 0, totE = 0;
  getMonthDays(finActiveMonth).forEach((date) => {
    const dk = toDateInput(date);
    const m = calcDayMetrics(dk);
    totS += m.totalSales; totT += m.ticketCount; totE += m.totalExpenses;
    rows.push([dk, m.totalSales.toFixed(2), m.ticketCount, m.ticketCount ? m.avgTicket.toFixed(2) : '', m.totalExpenses.toFixed(2), (m.totalSales - m.totalExpenses).toFixed(2)]);
  });
  rows.push(['TOTAL', totS.toFixed(2), totT, totT ? (totS / totT).toFixed(2) : '', totE.toFixed(2), (totS - totE).toFixed(2)]);
  downloadCsv(rows, `oss-finanzas-${activeLocationId}-${monthInputValue(finActiveMonth)}.csv`);
}

function exportPnlCsv() {
  const groupIds = PNL_EXPENSE_GROUPS.map((group) => group.id);
  const groupLabels = PNL_EXPENSE_GROUPS.map((group) => group.label);
  const rows = [['Mes', 'Ventas', ...groupLabels, 'Total gastos', 'Resultado']];
  const locationSales = getLocationSales();
  const locationExpenses = getLocationExpenses();
  MONTH_NAMES.forEach((name, mi) => {
    const mk = `${finPnlYear}-${String(mi + 1).padStart(2, '0')}`;
    const mSales = locationSales.filter((s) => s.date.startsWith(mk)).reduce((s, t) => s + t.total, 0);
    const byGroup = {};
    groupIds.forEach((id) => { byGroup[id] = 0; });
    locationExpenses.filter((expense) => {
      const effectiveDate = expense.accountingDate || (expense.isDiferido && expense.dueDate ? expense.dueDate : expense.date);
      return effectiveDate.startsWith(mk);
    }).forEach((expense) => {
      const groupId = getPnlExpenseGroupId(expense.category);
      byGroup[groupId] += Number(expense.amount || 0);
    });
    const mExp = groupIds.reduce((sum, id) => sum + byGroup[id], 0);
    rows.push([name, mSales.toFixed(2), ...groupIds.map((id) => byGroup[id].toFixed(2)), mExp.toFixed(2), (mSales - mExp).toFixed(2)]);
  });
  downloadCsv(rows, `oss-pnl-${activeLocationId}-${finPnlYear}.csv`);
}

function downloadCsv(rows, filename) {
  const csv = rows.map((row) => row.map(csvEscape).join(',')).join('\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// -------- HELPERS --------

function formatEur(value) {
  return Number(value).toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function hoursAlertValue(hours) {
  return `${Number(hours.toFixed(9)).toLocaleString("es-ES", { maximumFractionDigits: 9 })} h`;
}

function renderMonthlyHoursWarning(manual = false) {
  const dialog = document.querySelector("#monthlyHoursWarning");
  if (appRole !== "admin" || activeAdminTab !== "schedule") {
    dialog.close();
    return;
  }
  const period = monthInputValue(activeMonth);
  const scope = `${activeLocationId}:${period}`;
  const alerts = monthlyHoursSession.evaluate(scope, monthlyHoursAlerts);
  if (!alerts.length || (!manual && !alerts.some((alert) => !alert.seen)
      && (!dialog.open || dialog.dataset.scope !== scope))) {
    dialog.close();
    return;
  }
  dialog.dataset.scope = scope;
  dialog.querySelector("[data-hours-context]").textContent =
    `${getLocation().label} · ${MONTH_NAMES[activeMonth.getMonth()]} ${activeMonth.getFullYear()}`;
  dialog.querySelector("tbody").innerHTML = alerts.map((alert) => `<tr>
    <th scope="row">${escapeHtml(alert.label)}</th>
    <td>${hoursAlertValue(alert.permitted)}</td>
    <td>${hoursAlertValue(alert.assigned)}</td>
    <td class="monthly-hours-excess">+${hoursAlertValue(alert.excess)}</td>
  </tr>`).join("");
  dialog.querySelector("[data-hours-ok]").onclick = () => {
    monthlyHoursSession.acknowledge(scope, alerts);
    dialog.close();
  };
  if (!dialog.open) {
    const focused = document.activeElement;
    dialog.show();
    if (focused && focused !== document.body && focused.isConnected) focused.focus({ preventScroll: true });
  }
}

function openMonthlyHoursFromFicha(event) {
  const button = event.target.closest("[data-monthly-hours-employee]");
  if (!button || appRole !== "admin") return;
  const employeeId = button.dataset.monthlyHoursEmployee;
  const employee = state.employees.find((item) => item.id === employeeId);
  if (!employee) return;

  const dialog = document.querySelector("#monthlyHoursEditor");
  const form = dialog.querySelector("form");
  const { month, enabled, contract, extra, total } = form.elements;
  const status = form.querySelector("[data-hours-error]");
  const updateTotal = () => {
    const sum = contract.valueAsNumber + extra.valueAsNumber;
    total.value = Number.isFinite(sum) && contract.validity.valid && extra.validity.valid
      ? hoursAlertValue(sum) : "—";
  };
  function loadPeriod() {
    if (!month.validity.valid) return;
    const limit = OssAlerts.limitFor(state.monthlyHoursLimits, employeeId, month.value);
    enabled.checked = limit.enabled;
    contract.value = limit.contract;
    extra.value = limit.extra;
    status.textContent = "";
    updateTotal();
  }
  month.value = monthInputValue(activeMonth);
  form.querySelector("[data-hours-employee]").textContent = employee.label;
  month.onchange = loadPeriod;
  form.oninput = updateTotal;
  form.querySelector("[data-hours-cancel]").onclick = () => dialog.close();
  form.onsubmit = async (submitEvent) => {
    submitEvent.preventDefault();
    if (appRole !== "admin") return;
    const body = {
      employeeId, month: month.value, enabled: enabled.checked,
      contract: contract.valueAsNumber, extra: extra.valueAsNumber,
    };
    if (!Number.isFinite(body.contract + body.extra)) return;
    const controls = [...form.querySelectorAll("input, button")];
    controls.forEach((control) => { control.disabled = true; });
    dialog.oncancel = (cancelEvent) => cancelEvent.preventDefault();
    status.textContent = "Guardando…";
    const result = await sendSharedMutation("/api/monthly-hours-limit", body, "No se pudo guardar el límite.");
    controls.forEach((control) => { control.disabled = false; });
    dialog.oncancel = null;
    if (!result.ok) {
      status.textContent = result.error;
      return;
    }
    const history = state.monthlyHoursLimits ||= {};
    const record = result.payload?.record || { enabled: body.enabled, contract: body.contract, extra: body.extra };
    history[employeeId] = { ...history[employeeId], [body.month]: record };
    if (!result.local) sharedStateEtag = null;
    saveState({ shared: false });
    dialog.close();
    if (activeAdminTab === "schedule") renderLegend();
  };
  loadPeriod();
  dialog.showModal();
}
