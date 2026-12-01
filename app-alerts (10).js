(() => {
  const monthlyHours = ({ employee, assigned, history, location, period }) => {
    const limit = limitFor(history, employee.id, period);
    if (!limit.enabled) return null;
    const permitted = limit.contract + limit.extra;
    const excess = Number((assigned - permitted).toFixed(9));
    if (excess <= 0) return null;
    return {
      id: JSON.stringify(["001", location, period, employee.id]),
      type: "001", category: "personal", priority: "warning",
      location, period, employeeId: employee.id, label: employee.label,
      reason: "Exceso de horas mensuales", resolved: false, permitted, assigned, excess,
    };
  };

  function limitFor(history, employeeId, period) {
    const versions = Object.hasOwn(history || {}, employeeId) ? history[employeeId] : {};
    const effective = Object.keys(versions).filter((month) => month <= period).sort().at(-1);
    return effective ? versions[effective] : { enabled: false, contract: 0, extra: 0 };
  }

  function createSession() {
    const seenByScope = new Map();
    function getSeen(scope) {
      if (!seenByScope.has(scope)) seenByScope.set(scope, new Map());
      return seenByScope.get(scope);
    }
    return {
      evaluate(scope, alerts) {
        const seen = getSeen(scope);
        const current = new Map(alerts.map((alert) => [alert.id, alert.excess]));
        for (const [id, excess] of seen) {
          if (!current.has(id)) seen.delete(id);
          else seen.set(id, Math.min(excess, current.get(id)));
        }
        return alerts.map((alert) => ({
          ...alert,
          seen: seen.has(alert.id) && seen.get(alert.id) >= alert.excess,
        }));
      },
      acknowledge(scope, alerts) {
        const seen = getSeen(scope);
        alerts.forEach((alert) => seen.set(alert.id, alert.excess));
      },
      reset() { seenByScope.clear(); },
    };
  }

  globalThis.OssAlerts = Object.freeze({ limitFor, createSession, rules: { monthlyHours },
    priorities: { critical: "red", warning: "yellow", info: "blue" } });
})();
