"use strict";
const el = id => document.getElementById(id);
const show = (id, value) => { el(id).textContent = "SIMULATED · " + value; };
const plannerMemory = {Q4_K_M: 1, Q5_K_M: 2, Q6_K: 3, Q8_0: 4};
let plan = null, serial = 0, clipboard = null;
let files = ["input/harbor-still.png", "workflows/tideline.json"];
const undo = [], redo = [];
function refreshFiles() {
  el("file").replaceChildren(...files.map(path => new Option(path, path)));
  el("undo").disabled = !undo.length;
  el("redo").disabled = !redo.length;
  el("paste").disabled = !clipboard;
}
function reset() {
  plan = null;
  el("run").disabled = true;
  el("studioTitle").textContent = el("shot").value;
  const budget = el("scenario").value === "Memory pressure" ? 3 : 6;
  el("meter").value = budget;
  show("memory", budget + " GiB available to this trial. Render needs 5 GiB.");
  show("diagnosis", "Awaiting a trial.");
  show("modelInfo", "Select a model to inspect its virtual inventory entry.");
  show("plan", "Preview this combination before approving a run.");
}
for (const key of ["shot","agent","model","scenario"]) el(key).onchange = reset;
el("inspectModel").onclick = () => {
  const model = el("model").value;
  show("modelInfo", model + " · virtual inventory · illustrative planning reservation " + plannerMemory[model] + " GiB. Model bytes absent.");
};
el("preview").onclick = () => {
  plan = {shot: el("shot").value, agent: el("agent").value, model: el("model").value, budget: Number(el("meter").value)};
  const planner = plan.agent === "Local Qwen" ? plan.model + " planner reserves " + plannerMemory[plan.model] + " GiB" : "external agent represented by a fixture";
  show("plan", plan.agent + " · " + planner + ". Release planner memory before render. Fixed seed 42.");
  el("run").disabled = false;
};
el("run").onclick = () => {
  if (!plan) return;
  const success = plan.budget >= 5;
  const result = success ? "Render fits after planner release. Virtual take recorded." : "Deferred. Render requires 5 GiB after planner release.";
  show("diagnosis", result);
  const item = document.createElement("li");
  item.textContent = "SIMULATED · #" + (++serial) + " · " + plan.shot + " · " + plan.agent +
    (plan.agent === "Local Qwen" ? " / " + plan.model : "") + " · seed 42 · " + plan.budget + " GiB · " + result;
  if (serial === 1) el("receipts").replaceChildren();
  el("receipts").prepend(item);
  show("plan", "Trial closed. Preview again to approve another run.");
  plan = null; el("run").disabled = true;
};
for (const action of ["cut","copy"]) el(action).onclick = () => {
  clipboard = {action, path: el("file").value}; el("paste").disabled = false;
  show("fileStatus", action + " selected for " + clipboard.path);
};
el("paste").onclick = () => {
  if (!clipboard) return;
  const {path, action} = clipboard;
  const destination = "takes/" + path.split("/").pop();
  if (!files.includes(path) || files.includes(destination)) { show("fileStatus","Source missing or destination already exists."); return; }
  undo.push(files); redo.length = 0;
  files = [...files.filter(p => action !== "cut" || p !== path), destination];
  clipboard = null; refreshFiles(); show("fileStatus","Added " + destination);
};
for (const action of ["undo","redo"]) el(action).onclick = () => {
  const [from,to] = action === "undo" ? [undo,redo] : [redo,undo];
  if (!from.length) return;
  to.push(files); files = from.pop(); clipboard = null;
  refreshFiles(); show("fileStatus",action + " applied to virtual files.");
};
el("hardware").onclick = () => show("terminal","Get-CimInstance preview\nCPU, 64 GiB RAM, 6 GiB GPU · example inventory.");
el("hash").onclick = () => show("terminal","Get-FileHash preview\n" + el("file").value + " · virtual entry has no file bytes.");
show("terminal","Choose an operation."); show("fileStatus","Two virtual project files.");
refreshFiles(); reset();
