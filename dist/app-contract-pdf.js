(() => {
  const aliases = {
    fullName: "nombre completo|nombre legal|nombre y apellidos(?: del trabajador)?|apellidos y nombre(?: del trabajador)?",
    phone: "tel[eé]fono(?: del trabajador)?|m[oó]vil",
    email: "email|e-mail|correo electr[oó]nico",
    address: "domicilio(?: del trabajador)?|direcci[oó]n(?: del trabajador)?",
    dni: "dni\\s*/\\s*nie|dni|nie|nif del trabajador",
    ssNumber: "(?:n[.º°o ]*\\s*(?:de\\s*)?)?(?:afiliaci[oó]n (?:a la )?)?seguridad social|nass|naf",
    iban: "iban",
    area: "[aá]rea|puesto de trabajo|categor[ií]a profesional|puesto",
    locationId: "sucursal|centro de trabajo",
    contractType: "tipo de contrato|modalidad contractual|contrato",
    startDate: "fecha de inicio|fecha inicio|inicio de la relaci[oó]n laboral|fecha de efectos",
    emergencyName: "nombre (?:de )?(?:contacto de )?emergencia|contacto de emergencia",
    emergencyPhone: "tel[eé]fono (?:de )?(?:contacto de )?emergencia",
    adminNotes: "nota interna|observaciones",
    payrollRegistered: "alta en n[oó]mina|n[oó]mina",
  };

  function cleanValue(field, value) {
    const normalized = value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
    if (field === "dni") return value.match(/\b(?:\d{8}|[XYZ]\d{7})[A-Z]\b/i)?.[0].toUpperCase();
    if (field === "iban") {
      const iban = value.replace(/\s/g, "").toUpperCase();
      return /^[A-Z]{2}\d{2}[0-9A-Z]{11,30}$/.test(iban) && (!iban.startsWith("ES") || /^ES\d{22}$/.test(iban)) ? iban : undefined;
    }
    if (field === "ssNumber") {
      const digits = value.replace(/[\s/-]/g, "");
      return /^\d{12}$/.test(digits) ? digits : undefined;
    }
    if (field === "email") return value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)?.[0];
    if (field === "phone" || field === "emergencyPhone") {
      return /^\+?[\d() -]{7,22}$/.test(value) ? value : undefined;
    }
    if (field === "startDate") {
      const iso = /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : value.replace(
        /^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/,
        (_, day, month, year) => [year, month.padStart(2, "0"), day.padStart(2, "0")].join("-"),
      );
      const date = new Date(iso);
      return /^\d{4}-\d{2}-\d{2}$/.test(iso) && Number.isFinite(+date)
        && date.toISOString().slice(0, 10) === iso ? iso : undefined;
    }
    if (field === "locationId") return /^(?:oss kaffe )?(madrid|barcelona)$/.exec(normalized)?.[1];
    if (field === "area") return ({ barista: "Barista", pasteleria: "Pastelería", pastelero: "Pastelería", pastelera: "Pastelería" })[normalized];
    if (field === "contractType") {
      return ({ indefinido: "Indefinido", temporal: "Temporal", practicas: "Prácticas", autonomo: "Autónomo" })[normalized];
    }
    if (field === "payrollRegistered") return normalized === "si" ? true : normalized === "no" ? false : undefined;
    return value.length <= 200 ? value : undefined;
  }

  function extract(text) {
    const result = {};
    for (const [field, labels] of Object.entries(aliases)) {
      const matcher = new RegExp("^\\s*(?:" + labels + ")\\s*(?::|[–—]|\\t|\\n| {2,})[^\\S\\n]*([^\\n]+)", "gim");
      const candidates = new Set();
      for (const match of text.matchAll(matcher)) {
        const value = cleanValue(field, match[1].trim());
        if (value !== undefined && value !== "") candidates.add(value);
      }
      if (candidates.size === 1) result[field] = [...candidates][0];
    }
    return result;
  }

  async function read(file) {
    if (file.size > 15 * 1024 * 1024) throw new Error("Elegí un PDF de hasta 15 MB.");
    let pdfjs;
    try {
      const path = "https://cdn.jsdelivr.net/npm/pdfjs-dist@5.4.624/legacy/build/";
      pdfjs = await import(path + "pdf.min.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = path + "pdf.worker.min.mjs";
    } catch {
      throw new Error("No se pudo cargar el lector de PDF. Revisá tu conexión o completá la ficha a mano.");
    }
    const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false, useWasm: false });
    try {
      const pdf = await task.promise;
      if (pdf.numPages > 40) throw new Error("Elegí un contrato de hasta 40 páginas.");
      const pages = [];
      for (let number = 1; number <= pdf.numPages; number++) {
        const page = await pdf.getPage(number);
        const content = await page.getTextContent();
        pages.push(content.items.map((item, i) => {
          if (!item.str) return item.hasEOL ? "\n" : "";
          const next = content.items[i + 1];
          if (item.hasEOL || (next?.transform && Math.abs(next.transform[5] - item.transform[5]) > 3)) return item.str + "\n";
          const gap = next?.transform ? next.transform[4] - item.transform[4] - item.width : 0;
          return item.str + (gap > 9 ? "\t" : " ");
        }).join(""));
        page.cleanup();
      }
      const formFields = Object.entries(await pdf.getFieldObjects() || {}).flatMap(([key, fields]) =>
        fields.filter((field) => typeof field.value === "string").map((field) => key + ": " + field.value));
      const text = [...pages, ...formFields].join("\n");
      if (!text.trim()) throw new Error("El PDF parece escaneado. Usá una copia con texto seleccionable o completá la ficha a mano.");
      return extract(text);
    } catch (error) {
      if (error.name === "PasswordException") throw new Error("El PDF está protegido. Usá una copia desbloqueada.");
      if (error.name === "InvalidPDFException") throw new Error("El archivo no es un PDF válido.");
      throw error;
    } finally {
      await task.destroy();
    }
  }

  globalThis.OssContractPdf = Object.freeze({ read, extract });
})();
