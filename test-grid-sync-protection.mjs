import assert from 'node:assert/strict';
import fs from 'node:fs';
import { mergeAdminState } from '../netlify/functions/_shared.mjs';
const current = { changes: [{ id: 'new', status: 'approved' }], madridOctoberScheduleMigrationVersion: 1 };
const merged = mergeAdminState(current, { changes: [{ id: 'old' }], madridOctoberScheduleMigrationVersion: 0 });
assert.deepEqual(merged.changes, current.changes);
assert.equal(merged.madridOctoberScheduleMigrationVersion, 1);
const source = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
assert.match(source, /requestEpoch !== sharedMutationEpoch/);
assert.match(source, /sharedMutationsInFlight \|\| sharedStatePending \|\| sharedStateSaving/);
const section = source.slice(source.indexOf('function applyApprovedChangesToShifts'), source.indexOf('function dateKeyToUtcDay'));
const apply = Function('timeToDecimal', 'isFullDayChange', 'makeShift', `${section}; return applyApprovedChangesToShifts;`)(
  value => { const [h,m] = value.split(':').map(Number); return h + m / 60; },
  () => false, (employeeId,start,end) => ({employeeId,start,end}));
const shifts = [{employeeId:'x',start:9,end:13},{employeeId:'x',start:12,end:17}];
assert.deepEqual(apply(shifts,[{employeeId:'x',action:'absence',start:'09:00',end:'13:00',exactShift:true}]), [shifts[1]]);
assert.match(fs.readFileSync(new URL('../netlify/functions/changes.mjs', import.meta.url),'utf8'), /revision: Number\(state\?\._meta\?\.revision/);
console.log('OK: sincronización, orden actual, migración y eliminación exacta protegidos.');
