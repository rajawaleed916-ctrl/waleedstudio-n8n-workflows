import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const w=JSON.parse(await readFile(new URL("../public/downloads/n8n-appointment-reminder-sandbox.json",import.meta.url),"utf8"));
const samples=new Function(w.nodes[1].parameters.jsCode)();
const result=new Function("$input",w.nodes[2].parameters.jsCode)({all:()=>samples});
assert.deepEqual(result.map(x=>x.json.decision),["eligible-for-review","not-confirmed","permission-missing","already-sent","outside-window","review","duplicate","outside-window"]);
assert.equal(w.active,false);
console.log("PASS eight synthetic eligibility cases");
