/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
autowatch = 1;
inlets = 1;
outlets = 2;
var lmHz = 220.0;
var mhHz = 2200.0;
var slopeIdx = 1;
var volDb = [0.0, 0.0, 0.0];
var panVal = [0.0, 0.0, 0.0];
var bandOn = [1, 1, 1];
var solos = [0, 0, 0];
var selChain = -1;
var rackViewApi = null;
var chainApis = [null, null, null];
var volApis = [null, null, null];
var panApis = [null, null, null];
var eqCache = [null, null, null];
var isConnected = 0;
var statusTxt = "Clique LINK (avec h-in-multiband)";
var LOG_MIN = Math.log(10.0);
var LOG_SPAN = Math.log(22000.0 / 10.0);
function hzToEq8Norm(hz) {
var clamped = Math.max(10.0, Math.min(22000.0, hz));
return (Math.log(clamped) - LOG_MIN) / LOG_SPAN;
}
function dbToLiveMixer(db) {
var d = Math.max(-36.0, Math.min(6.0, parseFloat(db) || 0.0));
if (d <= -35.9) return 0.0;
if (d >= 0.0) return 0.85 + (d / 6.0) * 0.15;
return 0.85 * Math.pow(10.0, d / 40.0);
}
var lastErrLogged = "";
function logErr(ctx, e) {
var msg = "[Multiband] " + ctx + ": " + (e && e.message ? e.message : String(e));
if (msg !== lastErrLogged) { lastErrLogged = msg; post(msg + "\n"); }
}
function isValidApi(api) {
return !!(api && Number(api.id) > 0);
}
function setParamFast(apiObj, val) {
if (!isValidApi(apiObj)) return;
if (apiObj._lastVal !== undefined && Math.abs(apiObj._lastVal - val) < 1e-5) return;
try {
apiObj.set("value", val);
apiObj._lastVal = val;
} catch (e) { logErr("setParam", e); }
}
function cacheEq8Params(eqPath) {
if (!eqPath) return null;
var map = {};
var wanted = {
"1 Filter On A": "on1", "1 Filter Type A": "type1", "1 Frequency A": "freq1", "1 Q A": "res1",
"2 Filter On A": "on2", "2 Filter Type A": "type2", "2 Frequency A": "freq2", "2 Q A": "res2",
"3 Filter On A": "on3", "3 Filter Type A": "type3", "3 Frequency A": "freq3", "3 Q A": "res3",
"4 Filter On A": "on4", "4 Filter Type A": "type4", "4 Frequency A": "freq4", "4 Q A": "res4"
};
try {
var eq = new LiveAPI(eqPath);
var pc = eq.getcount("parameters");
for (var i = 0; i < pc; i++) {
var p = new LiveAPI(eqPath + " parameters " + i);
var nm = String(p.get("name"));
if (wanted[nm]) map[wanted[nm]] = p;
}
} catch (e) { logErr("cacheEq8Params", e); }
return map;
}
function findEq8InDeviceList(parentPath) {
try {
var parent = new LiveAPI(parentPath);
if (!isValidApi(parent)) return null;
var count = parent.getcount("devices");
for (var i = 0; i < count; i++) {
var dPath = parentPath + " devices " + i;
var d = new LiveAPI(dPath);
if (!isValidApi(d)) continue;
if (String(d.get("class_name")) === "Eq8") return dPath;
if (parseInt(d.get("can_have_chains"), 10) === 1) {
var cc = d.getcount("chains");
for (var c = 0; c < cc; c++) {
var found = findEq8InDeviceList(dPath + " chains " + c);
if (found) return found;
}
}
}
} catch (e) { logErr("findEq8", e); }
return null;
}
function find3BandRackInContainer(containerPath) {
try {
var cont = new LiveAPI(containerPath);
if (!isValidApi(cont)) return null;
var dc = cont.getcount("devices");
for (var i = 0; i < dc; i++) {
var dPath = containerPath + " devices " + i;
var d = new LiveAPI(dPath);
if (!isValidApi(d)) continue;
if (parseInt(d.get("can_have_chains"), 10) === 1) {
if (d.getcount("chains") >= 3) return dPath;
var cc = d.getcount("chains");
for (var c = 0; c < cc; c++) {
var sub = find3BandRackInContainer(dPath + " chains " + c);
if (sub) return sub;
}
}
}
} catch (e) { logErr("find3BandRack", e); }
return null;
}
function scanRack() {
rackViewApi = null;
chainApis = [null, null, null];
volApis = [null, null, null];
panApis = [null, null, null];
eqCache = [null, null, null];
isConnected = 0;
try {
var dev = new LiveAPI("this_device");
if (!isValidApi(dev)) {
statusTxt = "LiveAPI indisponible";
emitUI();
return;
}
var targetRackPath = null;
var parent = new LiveAPI("this_device canonical_parent");
if (isValidApi(parent)) {
var pType = String(parent.type);
if (pType === "Track") {
targetRackPath = find3BandRackInContainer(parent.unquotedpath);
} else if (pType === "Chain") {
targetRackPath = find3BandRackInContainer(parent.unquotedpath);
if (!targetRackPath) {
var gp = new LiveAPI(parent.unquotedpath + " canonical_parent");
if (gp && parseInt(gp.get("can_have_chains"), 10) === 1 && gp.getcount("chains") >= 3) {
targetRackPath = gp.unquotedpath;
}
}
}
}
if (!targetRackPath) {
statusTxt = "Pose avec h-in-multiband";
emitUI();
return;
}
rackViewApi = new LiveAPI(targetRackPath + " view");
var rackChains = [null, null, null];
var eqPaths = [null, null, null];
var rack = new LiveAPI(targetRackPath);
var nChains = rack.getcount("chains");
var unassigned = [];
for (var c = 0; c < nChains; c++) {
var cPath = targetRackPath + " chains " + c;
var ch = new LiveAPI(cPath);
var cname = String(ch.get("name") || "").toLowerCase().trim();
var eqP = findEq8InDeviceList(cPath);
if (cname.indexOf("low") !== -1 || cname === "l") {
rackChains[0] = cPath; eqPaths[0] = eqP;
} else if (cname.indexOf("med") !== -1 || cname.indexOf("mid") !== -1 || cname === "m") {
rackChains[1] = cPath; eqPaths[1] = eqP;
} else if (cname.indexOf("high") !== -1 || cname === "h") {
rackChains[2] = cPath; eqPaths[2] = eqP;
} else {
unassigned.push({ cPath: cPath, eqP: eqP });
}
}
var orderFallback = [2, 1, 0];
for (var u = 0; u < unassigned.length; u++) {
for (var k = 0; k < 3; k++) {
var slot = orderFallback[k];
if (!rackChains[slot]) {
rackChains[slot] = unassigned[u].cPath;
eqPaths[slot] = unassigned[u].eqP;
break;
}
}
}
var eqCount = 0;
for (var b = 0; b < 3; b++) {
if (rackChains[b]) {
chainApis[b] = new LiveAPI(rackChains[b]);
volApis[b] = new LiveAPI(rackChains[b] + " mixer_device volume");
panApis[b] = new LiveAPI(rackChains[b] + " mixer_device panning");
}
if (eqPaths[b]) {
eqCache[b] = cacheEq8Params(eqPaths[b]);
eqCount++;
}
}
isConnected = (eqCount >= 1) ? 1 : 0;
statusTxt = eqCount + "/3 EQ8";
applySlope();
applyFreqs();
applyMixer();
} catch (e) {
statusTxt = "Err: " + e.message;
}
emitUI();
}
function applySlope() {
var hpType = (slopeIdx === 2) ? 0 : 1;
var lpType = (slopeIdx === 2) ? 7 : 6;
var cascade = (slopeIdx === 1) ? 1 : 0;
var qFlat = 0.376666;
var c0 = eqCache[0];
if (c0) {
setParamFast(c0.on1, 0); setParamFast(c0.on2, 0);
setParamFast(c0.on4, 1); setParamFast(c0.type4, lpType); setParamFast(c0.res4, qFlat);
setParamFast(c0.on3, cascade); if (cascade) { setParamFast(c0.type3, 6); setParamFast(c0.res3, qFlat); }
}
var c1 = eqCache[1];
if (c1) {
setParamFast(c1.on1, 1); setParamFast(c1.type1, hpType); setParamFast(c1.res1, qFlat);
setParamFast(c1.on2, cascade); if (cascade) { setParamFast(c1.type2, 1); setParamFast(c1.res2, qFlat); }
setParamFast(c1.on4, 1); setParamFast(c1.type4, lpType); setParamFast(c1.res4, qFlat);
setParamFast(c1.on3, cascade); if (cascade) { setParamFast(c1.type3, 6); setParamFast(c1.res3, qFlat); }
}
var c2 = eqCache[2];
if (c2) {
setParamFast(c2.on1, 1); setParamFast(c2.type1, hpType); setParamFast(c2.res1, qFlat);
setParamFast(c2.on2, cascade); if (cascade) { setParamFast(c2.type2, 1); setParamFast(c2.res2, qFlat); }
setParamFast(c2.on3, 0); setParamFast(c2.on4, 0);
}
}
function applyFreqs() {
var nLM = hzToEq8Norm(lmHz);
var nMH = hzToEq8Norm(mhHz);
var cascade = (slopeIdx === 1) ? 1 : 0;
var c0 = eqCache[0];
if (c0) {
setParamFast(c0.freq4, nLM);
if (cascade) setParamFast(c0.freq3, nLM);
}
var c1 = eqCache[1];
if (c1) {
setParamFast(c1.freq1, nLM);
setParamFast(c1.freq4, nMH);
if (cascade) {
setParamFast(c1.freq2, nLM);
setParamFast(c1.freq3, nMH);
}
}
var c2 = eqCache[2];
if (c2) {
setParamFast(c2.freq1, nMH);
if (cascade) setParamFast(c2.freq2, nMH);
}
}
function applyBandVol(b) {
setParamFast(volApis[b], dbToLiveMixer(volDb[b]));
}
function applyBandPan(b) {
var p = Math.max(-1.0, Math.min(1.0, (parseFloat(panVal[b]) || 0.0) / 50.0));
setParamFast(panApis[b], p);
}
function applyBandState(b) {
if (isValidApi(chainApis[b])) {
try { chainApis[b].set("mute", bandOn[b] ? 0 : 1); } catch (e) { logErr("mute", e); }
try { chainApis[b].set("solo", solos[b] ? 1 : 0); } catch (e) { logErr("solo", e); }
}
}
function applyMixer() {
for (var i = 0; i < 3; i++) {
applyBandVol(i);
applyBandPan(i);
applyBandState(i);
}
}
function emitUI() {
outlet(0, "set_state", JSON.stringify({
lmHz: Math.round(lmHz),
mhHz: Math.round(mhHz),
slope: slopeIdx,
volDb: [volDb[0], volDb[1], volDb[2]],
panVal: [panVal[0], panVal[1], panVal[2]],
bandOn: [bandOn[0], bandOn[1], bandOn[2]],
solos: [solos[0], solos[1], solos[2]],
selChain: selChain,
connected: isConnected,
status: statusTxt
}));
}
function bang() { scanRack(); }
function sync_rack() { scanRack(); }
function set_lm(hz) {
lmHz = Math.max(40, Math.min(Math.min(1500, mhHz * 0.8), parseFloat(hz) || 220));
applyFreqs();
emitUI();
}
function set_mh(hz) {
mhHz = Math.max(Math.max(400, lmHz * 1.25), Math.min(12000, parseFloat(hz) || 2200));
applyFreqs();
emitUI();
}
function lm_hz(hz) {
set_lm(hz);
outlet(1, "lm_dial", lmHz);
}
function mh_hz(hz) {
set_mh(hz);
outlet(1, "mh_dial", mhHz);
}
function both_hz(hz1, hz2) {
lmHz = Math.max(40, Math.min(1500, parseFloat(hz1) || 220));
mhHz = Math.max(Math.max(400, lmHz * 1.25), Math.min(12000, parseFloat(hz2) || 2200));
applyFreqs();
outlet(1, "lm_dial", lmHz);
outlet(1, "mh_dial", mhHz);
emitUI();
}
function set_slope(idx) {
slopeIdx = Math.max(0, Math.min(2, parseInt(idx, 10) || 0));
applySlope();
applyFreqs();
emitUI();
}
function set_vol(bandIdx, dbVal) {
var b = parseInt(bandIdx, 10);
if (b >= 0 && b <= 2) {
volDb[b] = Math.max(-36.0, Math.min(6.0, parseFloat(dbVal) || 0.0));
applyBandVol(b);
emitUI();
}
}
function band_db(bandIdx, dbVal) {
set_vol(bandIdx, dbVal);
outlet(1, "vol_" + bandIdx, volDb[bandIdx]);
}
function set_pan(bandIdx, pVal) {
var b = parseInt(bandIdx, 10);
if (b >= 0 && b <= 2) {
panVal[b] = Math.max(-50.0, Math.min(50.0, parseFloat(pVal) || 0.0));
applyBandPan(b);
emitUI();
}
}
function set_band_on(bandIdx, val) {
var b = parseInt(bandIdx, 10);
if (b >= 0 && b <= 2) {
bandOn[b] = parseInt(val, 10) ? 1 : 0;
applyBandState(b);
emitUI();
}
}
function set_solo_band(bandIdx, val) {
var b = parseInt(bandIdx, 10);
if (b >= 0 && b <= 2) {
solos[b] = parseInt(val, 10) ? 1 : 0;
applyBandState(b);
emitUI();
}
}
function select_chain(bandIdx) {
var b = parseInt(bandIdx, 10);
if (b < 0 || b > 2) return;
selChain = b;
if (isValidApi(rackViewApi) && isValidApi(chainApis[b])) {
try {
rackViewApi.set("is_showing_chain_devices", 1);
rackViewApi.set("selected_chain", "id", parseInt(chainApis[b].id, 10));
} catch (e) { logErr("select_chain", e); }
}
emitUI();
}
