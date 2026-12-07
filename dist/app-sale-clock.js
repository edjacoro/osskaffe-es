(() => {
  function readClock(value) {
    if (value == null) return null;
    const raw = String(value).trim();
    const match = /^(?:\d{4}-\d{2}-\d{2}[T ]|(?:\d{1,2}[-/]){2}\d{4} )?(\d{1,2})(?:(?::|\.|h)(\d{2})(?::(\d{2})(?:\.\d+)?)?)?(?:\s*(AM|PM))?$/i.exec(raw);
    if (!match) return null;
    let hour = Number(match[1]);
    const minutes = Number(match[2] ?? 0);
    const seconds = Number(match[3] ?? 0);
    if (minutes > 59 || seconds > 59) return null;
    if (match[4]) {
      if (hour < 1 || hour > 12) return null;
      hour = hour % 12 + (match[4].toUpperCase() === "PM" ? 12 : 0);
    }
    if (hour > 23) return null;
    const pad = (n) => String(n).padStart(2, "0");
    return { hour, time: pad(hour) + ":" + pad(minutes) + (match[3] ? ":" + pad(seconds) : "") };
  }

  function saleClock(sale) {
    if (!sale || sale._isSummary) return null;
    return readClock(sale.time) || readClock(sale.hour)
      || readClock(sale.rawDate) || readClock(sale.date);
  }

  function splitByHour(sales, from, to, type) {
    const matching = [];
    const unknown = [];
    for (const sale of sales) {
      const clock = saleClock(sale);
      if (!clock) {
        if (type === "hour" || from > 0 || to < 23) unknown.push(sale);
        else matching.push(sale);
      } else if (clock.hour >= from && clock.hour <= to) {
        matching.push(sale);
      }
    }
    return { matching, unknown };
  }

  globalThis.OssSaleClock = Object.freeze({ saleClock, splitByHour });
})();
