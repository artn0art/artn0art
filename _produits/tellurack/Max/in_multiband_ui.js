/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
autowatch = 1;
inlets = 1;
outlets = 1;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;
var state = {
lmHz: 220,
mhHz: 2200,
slope: 1,
volDb: [0.0, 0.0, 0.0],
panVal: [0.0, 0.0, 0.0],
bandOn: [1, 1, 1],
solos: [0, 0, 0],
selChain: -1,
connected: 0,
status: "En attente"
};
var MIN_HZ = 20.0;
var MAX_HZ = 20000.0;
var MIN_DB = -36.0;
var MAX_DB = 6.0;
var dragMode = 0;
var badgePos = [{ x: 40, y: 50 }, { x: 115, y: 50 }, { x: 190, y: 50 }];
var dragStartX = 0;
var dragStartLM = 220;
var dragStartMH = 2200;
function hzToX(hz, w) {
var t = (Math.log(Math.max(MIN_HZ, Math.min(MAX_HZ, hz))) - Math.log(MIN_HZ)) / (Math.log(MAX_HZ) - Math.log(MIN_HZ));
return t * w;
}
function xToHz(x, w) {
var t = Math.max(0.0, Math.min(1.0, x / Math.max(1, w)));
return Math.exp(Math.log(MIN_HZ) + t * (Math.log(MAX_HZ) - Math.log(MIN_HZ)));
}
var NORM_ZERO_DB = 0.523;
var NORM_MIN_DB = 0.04;
var NORM_MAX_DB = 0.92;
function dbToNormHeight(db) {
var c = Math.max(MIN_DB, Math.min(MAX_DB, db));
if (c >= 0.0) {
return NORM_ZERO_DB + (c / MAX_DB) * (NORM_MAX_DB - NORM_ZERO_DB);
}
return NORM_MIN_DB + ((c - MIN_DB) / (0.0 - MIN_DB)) * (NORM_ZERO_DB - NORM_MIN_DB);
}
function yToDb(y, topY, botY) {
var hNorm = Math.max(NORM_MIN_DB, Math.min(NORM_MAX_DB, (botY - y) / Math.max(1, botY - topY)));
var db;
if (hNorm >= NORM_ZERO_DB) {
db = ((hNorm - NORM_ZERO_DB) / (NORM_MAX_DB - NORM_ZERO_DB)) * MAX_DB;
} else {
db = MIN_DB + ((hNorm - NORM_MIN_DB) / (NORM_ZERO_DB - NORM_MIN_DB)) * (0.0 - MIN_DB);
}
return Math.round(db * 10) / 10;
}
function set_state(jsonStr) {
try {
var o = JSON.parse(jsonStr);
for (var k in o) {
if (o.hasOwnProperty(k)) state[k] = o[k];
}
mgraphics.redraw();
} catch (e) {
post("[MultibandUI] set_state err: " + e.message + "\n");
}
}
function lpGain(hz, fc, order) {
var r = hz / Math.max(20, fc);
return 1.0 / Math.sqrt(1.0 + Math.pow(r, order));
}
function hpGain(hz, fc, order) {
var r = Math.max(20, fc) / Math.max(10, hz);
return 1.0 / Math.sqrt(1.0 + Math.pow(r, order));
}
function drawBandCurve(w, topY, botY, color, alphaFill, alphaLine, fn) {
var steps = 64;
mgraphics.set_source_rgba(color[0], color[1], color[2], alphaFill);
mgraphics.move_to(0, botY);
for (var i = 0; i <= steps; i++) {
var x = (i / steps) * w;
var hz = xToHz(x, w);
var g = Math.max(0, Math.min(1.0, fn(hz)));
var y = botY - g * (botY - topY);
mgraphics.line_to(x, y);
}
mgraphics.line_to(w, botY);
mgraphics.close_path();
mgraphics.fill();
mgraphics.set_source_rgba(color[0], color[1], color[2], alphaLine);
mgraphics.set_line_width(1.6);
for (var j = 0; j <= steps; j++) {
var x2 = (j / steps) * w;
var hz2 = xToHz(x2, w);
var g2 = Math.max(0, Math.min(1.0, fn(hz2)));
var y2 = botY - g2 * (botY - topY);
if (j === 0) mgraphics.move_to(x2, y2);
else mgraphics.line_to(x2, y2);
}
mgraphics.stroke();
}
function paint() {
var w = mgraphics.size[0];
var h = mgraphics.size[1];
var topY = 8;
var botY = h - 3;
var order = (state.slope === 0) ? 2.6 : (state.slope === 2 ? 7.5 : 4.2);
mgraphics.set_source_rgba(0.0471, 0.0471, 0.0549, 1.0);
mgraphics.rectangle(0, 0, w, h);
mgraphics.fill();
var y0dB = botY - dbToNormHeight(0.0) * (botY - topY);
mgraphics.set_source_rgba(0.2588, 0.2588, 0.3020, 0.45);
mgraphics.set_line_width(1.0);
mgraphics.move_to(0, y0dB); mgraphics.line_to(w, y0dB); mgraphics.stroke();
var ticks = [100, 1000, 10000];
var labels = ["100", "1k", "10k"];
mgraphics.select_font_face("Ableton Sans Medium", "normal", "normal");
mgraphics.set_font_size(8.5);
for (var t = 0; t < ticks.length; t++) {
var tx = hzToX(ticks[t], w);
mgraphics.set_source_rgba(0.32, 0.35, 0.40, 0.45);
mgraphics.set_line_width(1.0);
mgraphics.move_to(tx, 0); mgraphics.line_to(tx, botY); mgraphics.stroke();
mgraphics.set_source_rgba(0.58, 0.62, 0.68, 0.85);
mgraphics.move_to(tx - 7, h - 4); mgraphics.show_text(labels[t]);
}
var lm = state.lmHz || 220;
var mh = Math.max(lm * 1.25, state.mhHz || 2200);
var sl = state.solos || [0, 0, 0];
var bon = state.bandOn || [1, 1, 1];
var anySolo = (sl[0] || sl[1] || sl[2]) ? 1 : 0;
var vd = state.volDb || [0.0, 0.0, 0.0];
var active = [
(bon[0] && (!anySolo || sl[0])) ? 1 : 0,
(bon[1] && (!anySolo || sl[1])) ? 1 : 0,
(bon[2] && (!anySolo || sl[2])) ? 1 : 0
];
var hL = active[0] ? dbToNormHeight(vd[0]) : 0.08;
var hM = active[1] ? dbToNormHeight(vd[1]) : 0.08;
var hH = active[2] ? dbToNormHeight(vd[2]) : 0.08;
var cols = [
[0.92, 0.68, 0.12],
[0.18, 0.80, 0.88],
[0.90, 0.38, 0.48]
];
drawBandCurve(w, topY, botY, cols[0], active[0] ? (sl[0] ? 0.34 : 0.22) : 0.06, active[0] ? 0.95 : 0.30, function (hz) {
return lpGain(hz, lm, order) * hL;
});
drawBandCurve(w, topY, botY, cols[1], active[1] ? (sl[1] ? 0.34 : 0.22) : 0.06, active[1] ? 0.95 : 0.30, function (hz) {
return hpGain(hz, lm, order) * lpGain(hz, mh, order) * hM;
});
drawBandCurve(w, topY, botY, cols[2], active[2] ? (sl[2] ? 0.34 : 0.22) : 0.06, active[2] ? 0.95 : 0.30, function (hz) {
return hpGain(hz, mh, order) * hH;
});
var xLM = hzToX(lm, w);
var xMH = hzToX(mh, w);
mgraphics.set_line_width(1.2);
mgraphics.set_source_rgba(0.22, 0.82, 0.90, 0.85);
mgraphics.move_to(xLM, 0); mgraphics.line_to(xLM, botY); mgraphics.stroke();
mgraphics.move_to(xMH, 0); mgraphics.line_to(xMH, botY); mgraphics.stroke();
var names = ["L", "M", "H"];
var xs = [xLM * 0.5, (xLM + xMH) * 0.5, (xMH + w) * 0.5];
var hs = [hL, hM, hH];
for (var b = 0; b < 3; b++) {
var bx = Math.max(12, Math.min(w - 12, xs[b]));
var by = Math.max(topY + 8, Math.min(botY - 8, botY - hs[b] * (botY - topY)));
badgePos[b] = { x: bx, y: by };
if (dragMode === b + 3) {
mgraphics.set_source_rgba(1.0, 1.0, 1.0, 0.35);
mgraphics.arc(bx, by, 10.8, 0, Math.PI * 2);
mgraphics.fill();
}
mgraphics.set_source_rgba(cols[b][0], cols[b][1], cols[b][2], active[b] ? 0.98 : 0.35);
mgraphics.arc(bx, by, 7.6, 0, Math.PI * 2);
mgraphics.fill();
mgraphics.set_source_rgba(0.08, 0.09, 0.11, 1.0);
mgraphics.set_font_size(8.2);
mgraphics.move_to(bx - 2.8, by + 2.8);
mgraphics.show_text(names[b]);
}
mgraphics.set_source_rgba(0.32, 0.35, 0.40, 0.85);
mgraphics.set_line_width(1.0);
mgraphics.rectangle(0.5, 0.5, w - 1, h - 1);
mgraphics.stroke();
}
function onclick(x, y) {
var w = mgraphics.size[0];
dragStartX = x;
dragStartLM = state.lmHz;
dragStartMH = state.mhHz;
for (var b = 0; b < 3; b++) {
var dx = x - badgePos[b].x;
var dy = y - badgePos[b].y;
if (dx * dx + dy * dy <= 196) {
dragMode = b + 3;
ondrag(x, y, 1);
return;
}
}
var xLM = hzToX(state.lmHz, w);
var xMH = hzToX(state.mhHz, w);
dragMode = (Math.abs(x - xLM) <= Math.abs(x - xMH)) ? 1 : 2;
ondrag(x, y, 1);
}
function ondblclick(x, y) {
for (var b = 0; b < 3; b++) {
var dx = x - badgePos[b].x;
var dy = y - badgePos[b].y;
if (dx * dx + dy * dy <= 225) {
state.volDb[b] = 0.0;
outlet(0, "band_db", b, 0.0);
mgraphics.redraw();
return;
}
}
}
function ondrag(x, y, button) {
if (!button) { dragMode = 0; mgraphics.redraw(); return; }
var w = mgraphics.size[0];
var h = mgraphics.size[1];
var topY = 8;
var botY = h - 3;
var dx = x - dragStartX;
var logRatio = Math.pow(MAX_HZ / MIN_HZ, dx / Math.max(1, w));
if (dragMode === 1) {
var hz1 = Math.max(40, Math.min(Math.min(1500, state.mhHz * 0.8), xToHz(x, w)));
state.lmHz = Math.round(hz1);
outlet(0, "lm_hz", state.lmHz);
} else if (dragMode === 2) {
var hz2 = Math.max(Math.max(400, state.lmHz * 1.25), Math.min(12000, xToHz(x, w)));
state.mhHz = Math.round(hz2);
outlet(0, "mh_hz", state.mhHz);
} else if (dragMode === 3) {
var dbL = yToDb(y, topY, botY);
var newLM = Math.max(40, Math.min(Math.min(1500, state.mhHz * 0.8), Math.round(dragStartLM * logRatio)));
state.volDb[0] = dbL;
state.lmHz = newLM;
outlet(0, "band_db", 0, dbL);
outlet(0, "lm_hz", newLM);
} else if (dragMode === 4) {
var dbM = yToDb(y, topY, botY);
var ratio = dragStartMH / Math.max(40, dragStartLM);
var newLM2 = Math.max(40, Math.min(1200, Math.round(dragStartLM * logRatio)));
var newMH2 = Math.max(Math.max(400, Math.round(newLM2 * 1.25)), Math.min(12000, Math.round(newLM2 * ratio)));
state.volDb[1] = dbM;
state.lmHz = newLM2;
state.mhHz = newMH2;
outlet(0, "band_db", 1, dbM);
outlet(0, "both_hz", newLM2, newMH2);
} else if (dragMode === 5) {
var dbH = yToDb(y, topY, botY);
var newMH = Math.max(Math.max(400, state.lmHz * 1.25), Math.min(12000, Math.round(dragStartMH * logRatio)));
state.volDb[2] = dbH;
state.mhHz = newMH;
outlet(0, "band_db", 2, dbH);
outlet(0, "mh_hz", newMH);
}
mgraphics.redraw();
}
