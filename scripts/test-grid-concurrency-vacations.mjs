import assert from "node:assert/strict";
import fs from "node:fs";
import { applyChangeMutation } from "../netlify/functions/_changes.mjs";
const app = fs.readFileSync(new URL("../app.js", import.meta.url),"utf8");
const logic = new Function("normalizedAccessText","getChangeEndDate","isDateKey","dateKeyToUtcDay",
  app.slice(app.indexOf("function summarizeVacationDays"),app.indexOf("function renderVacationSummary"))
  + "return summarizeVacationDays")((x)=>x.toLowerCase(),(c)=>c.endDate||c.date,
  (x)=>/^\d{4}-\d{2}-\d{2}$/.test(x), (x)=>Date.parse(x)/86400000);
const vacation = { id:"holiday",employeeId:"ana",reason:"Vacaciones",date:"2026-12-30",endDate:"2027-01-03", status:"approved" };
assert.deepEqual(logic([vacation,{...vacation,date:"2027-01-02",endDate:"2027-01-04"}],"2027"),
  [{id:"ana",days:4,ranges:["2027-01-01 a 2027-01-04"]}]);
const context = { employees:[{id:"ana",locationId:"barcelona"}], changes:[vacation] };
const admin = {role:"admin"};
const extra = {id:"extra",employeeId:"ana",date:"2027-01-02",start:"08:00",end:"12:00",action:"extra"};
assert.throws(()=>applyChangeMutation(context,{action:"batch-create",changes:[extra]},admin),{status:409});
const earlier = {...extra,date:"2026-12-01"};
const first=applyChangeMutation(context,{action:"batch-create",changes:[earlier]},admin);
assert.throws(()=>applyChangeMutation(first,{action:"batch-create",changes:[{...earlier,id:"second"}],
original:{date:earlier.date,employeeId:"ana",signature:""}},admin),{status:409});
assert.equal(applyChangeMutation(first,{action:"batch-create",changes:[earlier],
original:{date:earlier.date,employeeId:"ana",signature:""}},admin),first);
console.log("OK: vacaciones, rangos de año y concurrencia de turnos.");

const cancelled = applyChangeMutation(context, {action:"cancel",id:vacation.id}, admin);
assert.equal(cancelled.changes[0].status,"cancelled");
assert.deepEqual(logic(cancelled.changes,"2027"),[]);
assert.equal(applyChangeMutation(cancelled,{action:"batch-create",changes:[extra]},admin).changes.at(-1).id,"extra");
assert.throws(()=>applyChangeMutation(context,{action:"cancel",id:vacation.id},{role:"employee"}));
const group=applyChangeMutation(context,{action:"batch-create",changes:[earlier,{...earlier,id:"second"}]},admin);
assert.deepEqual(applyChangeMutation(group,{action:"cancel",id:"second"},admin).changes.slice(1).map(x=>x.status),["cancelled","cancelled"]);
