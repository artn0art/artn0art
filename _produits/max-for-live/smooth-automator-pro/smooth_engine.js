/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
autowatch = 1;
inlets = 1;
outlets = 3;
var songApi = null;
var rackApi = null;
var rackPath = null;
var rackName = "Aucun Rack détecté";
var macroApis = [];
var varCache = {};
var varCount = 0;
var curVar = 0;
var targetVar = 0;
var smoothOn = 1;
var syncMode = 1;
var syncIdx = 3;
var timeMs = 1500.0;
var curveIdx = 1;
var SYNC_BEATS = [1.0, 2.0, 4.0, 8.0, 16.0, 32.0];
var SYNC_LABELS = ["1/4", "1/2", "1 Bar", "2 Bars", "4 Bars", "8 Bars"];
var morphing = 0;
var morphStartMs = 0;
var morphDurMs = 1000;
var startVals = [];
var targetVals = [];
var activeIndices = [];
var lastProgress = 1.0;
var lastUiEmitMs = 0;
var lastErrLogged = "";
function logErr(ctx, e) {
var msg = "[SmoothAuto] " + ctx + ": " + (e && e.message ? e.message : String(e));
if (msg !== lastErrLogged) {
lastErrLogged = msg;
post(msg + "\n");
}
}
function isValidApi(api) {
return !!(api && Number(api.id) > 0);
}
function nowMs() {
return (new Date()).getTime();
}
function setMetroActive(on) {
outlet(2, on ? 1 : 0);
}
function getLiveTempo() {
try {
if (!isValidApi(songApi)) {
songApi = new LiveAPI("live_set");
}
if (isValidApi(songApi)) {
var t = parseFloat(songApi.get("tempo"));
if (!isNaN(t) && t > 20) return t;
}
} catch (e) {
logErr("getLiveTempo", e);
}
return 120.0;
}
function computeDurationMs() {
if (!smoothOn) return 0;
if (syncMode === 1) {
var bpm = getLiveTempo();
var beats = SYNC_BEATS[syncIdx] || 8.0;
return Math.max(40, Math.round((60000.0 / bpm) * beats));
}
return Math.max(30, Math.round(timeMs));
}
function getTimeLabel() {
if (syncMode === 1) return SYNC_LABELS[syncIdx] || "2 Bars";
if (timeMs >= 1000) return (Math.round(timeMs / 100) / 10) + " s";
return Math.round(timeMs) + " ms";
}
function evalCurve(t) {
var x = Math.max(0.0, Math.min(1.0, t));
if (curveIdx === 1) return x * x * (3.0 - 2.0 * x);
if (curveIdx === 2) return 1.0 - Math.pow(1.0 - x, 2.4);
if (curveIdx === 3) return Math.pow(x, 2.4);
return x;
}
function readCurrentMacros() {
var out = [];
for (var i = 0; i < macroApis.length; i++) {
try {
out.push(parseFloat(macroApis[i].get("value")) || 0.0);
} catch (e) {
logErr("readMacro[" + i + "]", e);
out.push(0.0);
}
}
return out;
}
function writeMacros(vals, indices) {
if (indices) {
for (var j = 0; j < indices.length; j++) {
var idx = indices[j];
try {
macroApis[idx].set("value", vals[idx]);
} catch (e) {
logErr("writeMacro[" + idx + "]", e);
}
}
return;
}
var n = Math.min(macroApis.length, vals.length);
for (var i = 0; i < n; i++) {
try {
macroApis[i].set("value", vals[i]);
} catch (e) {
logErr("writeMacro[" + i + "]", e);
}
}
}
function findNextRack() {
rackApi = null;
rackPath = null;
rackName = "Aucun Rack détecté";
macroApis = [];
varCache = {};
varCount = 0;
morphing = 0;
activeIndices = [];
setMetroActive(0);
try {
var thisDev = new LiveAPI("this_device");
var parent = new LiveAPI("this_device canonical_parent");
if (!isValidApi(thisDev) || !isValidApi(parent)) {
emitUI();
return;
}
var dc = parent.getcount("devices");
var myIdx = -1;
for (var i = 0; i < dc; i++) {
var d = new LiveAPI(parent.unquotedpath + " devices " + i);
if (d && d.id === thisDev.id) { myIdx = i; break; }
}
var searchOrder = [];
for (var j = myIdx + 1; j < dc; j++) searchOrder.push(j);
for (var k = 0; k < myIdx; k++) searchOrder.push(k);
for (var s = 0; s < searchOrder.length; s++) {
var idx = searchOrder[s];
var candPath = parent.unquotedpath + " devices " + idx;
var cand = new LiveAPI(candPath);
if (cand && parseInt(cand.get("can_have_chains"), 10) === 1) {
rackPath = candPath;
rackApi = cand;
break;
}
}
if (!rackApi) {
emitUI();
return;
}
rackName = String(rackApi.get("name") || "Rack");
varCount = parseInt(rackApi.get("variation_count"), 10) || 0;
var sel = parseInt(rackApi.get("selected_variation_index"), 10);
curVar = (sel >= 0 && sel < varCount) ? sel : 0;
targetVar = curVar;
var visMacros = parseInt(rackApi.get("visible_macro_count"), 10);
if (isNaN(visMacros) || visMacros <= 0) visMacros = 16;
var pCount = rackApi.getcount("parameters");
var maxM = Math.min(32, Math.min(visMacros, pCount - 1));
for (var m = 1; m <= maxM; m++) {
var mApi = new LiveAPI(rackPath + " parameters " + m);
if (isValidApi(mApi)) {
macroApis.push(mApi);
}
}
} catch (e) {
logErr("findNextRack", e);
rackName = "Erreur: " + e.message;
}
emitUI();
}
function captureVariationTarget(vIdx) {
if (varCache[vIdx] && varCache[vIdx].length === macroApis.length) {
return varCache[vIdx];
}
if (!rackApi || varCount <= 0) return null;
var saved = readCurrentMacros();
try {
rackApi.set("selected_variation_index", vIdx);
rackApi.call("recall_selected_variation");
var captured = readCurrentMacros();
varCache[vIdx] = captured;
writeMacros(saved);
return captured;
} catch (e) {
logErr("captureVariationTarget", e);
writeMacros(saved);
return null;
}
}
function emitUI() {
lastUiEmitMs = nowMs();
outlet(0, "set_state", JSON.stringify({
connected: (rackApi && macroApis.length > 0) ? 1 : 0,
rackName: rackName,
varCount: varCount,
macroCount: macroApis.length,
curVar: curVar,
targetVar: targetVar,
morphing: morphing,
progress: lastProgress,
curve: curveIdx,
smoothOn: smoothOn,
timeLabel: getTimeLabel()
}));
}
function bang() {
findNextRack();
}
function sync_rack() {
findNextRack();
}
function trigger_var(vIdx) {
if (!isValidApi(rackApi)) {
findNextRack();
if (!isValidApi(rackApi)) return;
}
try {
var liveVarCount = parseInt(rackApi.get("variation_count"), 10) || 0;
if (liveVarCount !== varCount) {
varCount = liveVarCount;
varCache = {};
}
} catch (e) {
logErr("refreshVarCount", e);
}
if (varCount <= 0) {
findNextRack();
if (!isValidApi(rackApi) || varCount <= 0) return;
}
var idx = Math.max(0, Math.min(varCount - 1, parseInt(vIdx, 10) || 0));
targetVar = idx;
outlet(1, "var_num", idx + 1);
if (!smoothOn) {
morphing = 0;
setMetroActive(0);
try {
rackApi.set("selected_variation_index", idx);
rackApi.call("recall_selected_variation");
varCache[idx] = readCurrentMacros();
} catch (e) {
logErr("recallInstant", e);
}
curVar = idx;
lastProgress = 1.0;
emitUI();
return;
}
var tgt = captureVariationTarget(idx);
if (!tgt) return;
startVals = readCurrentMacros();
targetVals = tgt;
activeIndices = [];
for (var i = 0; i < startVals.length; i++) {
if (Math.abs(targetVals[i] - startVals[i]) > 0.0001) {
activeIndices.push(i);
}
}
if (activeIndices.length === 0) {
morphing = 0;
setMetroActive(0);
curVar = idx;
lastProgress = 1.0;
emitUI();
return;
}
morphDurMs = computeDurationMs();
morphStartMs = nowMs();
morphing = 1;
lastProgress = 0.0;
setMetroActive(1);
emitUI();
}
function set_var_1based(n) {
var idx = Math.max(0, (parseInt(n, 10) || 1) - 1);
if (varCount > 0 && idx < varCount) {
trigger_var(idx);
}
}
function prev_var() {
if (varCount <= 0) return;
var next = (targetVar - 1 + varCount) % varCount;
trigger_var(next);
}
function next_var() {
if (varCount <= 0) return;
var next = (targetVar + 1) % varCount;
trigger_var(next);
}
function set_smooth(v) {
smoothOn = parseInt(v, 10) ? 1 : 0;
emitUI();
}
function set_sync_mode(v) {
syncMode = parseInt(v, 10) ? 1 : 0;
emitUI();
}
function set_sync_idx(idx) {
syncIdx = Math.max(0, Math.min(SYNC_BEATS.length - 1, parseInt(idx, 10) || 0));
emitUI();
}
function set_time_ms(ms) {
timeMs = Math.max(30, Math.min(16000, parseFloat(ms) || 1500));
emitUI();
}
function set_curve(idx) {
curveIdx = Math.max(0, Math.min(3, parseInt(idx, 10) || 0));
emitUI();
}
function tick() {
if (!morphing) {
setMetroActive(0);
return;
}
var now = nowMs();
var elapsed = now - morphStartMs;
var rawT = (morphDurMs > 0) ? (elapsed / morphDurMs) : 1.0;
if (rawT >= 1.0) {
writeMacros(targetVals, activeIndices);
morphing = 0;
setMetroActive(0);
curVar = targetVar;
lastProgress = 1.0;
emitUI();
return;
}
var k = evalCurve(rawT);
var cur = startVals.slice();
for (var j = 0; j < activeIndices.length; j++) {
var idx = activeIndices[j];
cur[idx] = startVals[idx] + (targetVals[idx] - startVals[idx]) * k;
}
writeMacros(cur, activeIndices);
lastProgress = rawT;
if (now - lastUiEmitMs >= 40) {
emitUI();
}
}
