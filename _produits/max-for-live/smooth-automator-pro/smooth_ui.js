/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
autowatch = 1;
inlets = 1;
outlets = 1;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;
var state = {
connected: 0,
rackName: "Aucun Rack détecté",
varCount: 0,
macroCount: 0,
curVar: 0,
targetVar: 0,
morphing: 0,
progress: 1.0,
curve: 1,
smoothOn: 1,
timeLabel: "2 Bars",
status: "Pose devant un Rack avec Variations"
};
var hitRects = [];
function set_state(jsonStr) {
try {
var o = JSON.parse(jsonStr);
for (var k in o) {
if (o.hasOwnProperty(k)) state[k] = o[k];
}
mgraphics.redraw();
} catch (e) {
post("[SmoothUI] set_state err: " + e.message + "\n");
}
}
function evalCurve(t, curve) {
var x = Math.max(0.0, Math.min(1.0, t));
if (curve === 1) return x * x * (3.0 - 2.0 * x);
if (curve === 2) return 1.0 - Math.pow(1.0 - x, 2.4);
if (curve === 3) return Math.pow(x, 2.4);
return x;
}
function paint() {
var w = mgraphics.size[0];
var h = mgraphics.size[1];
mgraphics.set_source_rgba(0.0863, 0.0863, 0.0980, 1.0);
mgraphics.rectangle_rounded(0, 0, w, h, 6, 6);
mgraphics.fill();
mgraphics.select_font_face("Ableton Sans Bold", "normal", "bold");
mgraphics.set_font_size(9.0);
if (state.connected) {
mgraphics.set_source_rgba(0.1333, 0.7725, 0.3686, 1.0);
} else {
mgraphics.set_source_rgba(0.9608, 0.6196, 0.0431, 1.0);
}
var rName = String(state.rackName || "Aucun Rack");
if (rName.length > 22) rName = rName.substring(0, 21) + "...";
mgraphics.move_to(8, 15);
mgraphics.show_text(rName);
mgraphics.set_font_size(7.8);
mgraphics.set_source_rgba(0.5451, 0.5451, 0.5882, 0.95);
var infoTxt = state.connected ? (state.macroCount + "M · " + state.varCount + "V") : "0 Rack";
var mExt = mgraphics.text_measure(infoTxt);
mgraphics.move_to(w - mExt[0] - 8, 15);
mgraphics.show_text(infoTxt);
var cx = 8, cy = 22, cw = w - 16, ch = 40;
mgraphics.set_source_rgba(0.0471, 0.0471, 0.0549, 1.0);
mgraphics.rectangle_rounded(cx, cy, cw, ch, 4, 4);
mgraphics.fill();
mgraphics.set_line_width(1.8);
mgraphics.set_source_rgba(0.3686, 0.9176, 0.8314, 0.95);
var steps = 36;
for (var i = 0; i <= steps; i++) {
var t = i / steps;
var yv = evalCurve(t, state.curve || 0);
var px = cx + 6 + t * (cw - 12);
var py = cy + ch - 5 - yv * (ch - 10);
if (i === 0) mgraphics.move_to(px, py);
else mgraphics.line_to(px, py);
}
mgraphics.stroke();
var prog = Math.max(0.0, Math.min(1.0, state.progress !== undefined ? state.progress : 1.0));
var dotX = cx + 6 + prog * (cw - 12);
var dotY = cy + ch - 5 - evalCurve(prog, state.curve || 0) * (ch - 10);
mgraphics.set_source_rgba(0.98, 0.56, 0.16, 1.0);
mgraphics.arc(dotX, dotY, 4.2, 0, Math.PI * 2);
mgraphics.fill();
mgraphics.set_font_size(7.5);
mgraphics.set_source_rgba(0.82, 0.88, 0.96, 0.88);
mgraphics.move_to(cx + 5, cy + 10);
mgraphics.show_text((state.smoothOn ? "MORPH " : "INSTANT ") + String(state.timeLabel || ""));
hitRects = [];
var vc = Math.min(16, Math.max(0, parseInt(state.varCount, 10) || 0));
if (vc === 0) {
mgraphics.set_font_size(8.2);
mgraphics.set_source_rgba(0.65, 0.70, 0.80, 0.85);
mgraphics.move_to(10, 95);
mgraphics.show_text("Ajoute des Macro Variations");
mgraphics.move_to(10, 108);
mgraphics.show_text("au Rack à droite puis SYNC.");
} else {
var cols = (vc <= 4) ? vc : 4;
var rows = Math.ceil(vc / cols);
var gx = 8, gy = 68, gw = w - 16, gh = 62;
var gap = 4;
var bw = (gw - gap * (cols - 1)) / cols;
var bh = Math.min(24, (gh - gap * (rows - 1)) / rows);
for (var v = 0; v < vc; v++) {
var r = Math.floor(v / cols);
var c = v % cols;
var bx = gx + c * (bw + gap);
var by = gy + r * (bh + gap);
hitRects.push({ x: bx, y: by, w: bw, h: bh, idx: v });
var isTarget = (v === state.targetVar);
var isCur = (v === state.curVar);
if (isTarget && state.morphing) {
mgraphics.set_source_rgba(0.95, 0.48, 0.14, 0.95);
} else if (isTarget) {
mgraphics.set_source_rgba(0.16, 0.72, 0.78, 0.95);
} else if (isCur) {
mgraphics.set_source_rgba(0.24, 0.30, 0.40, 1.0);
} else {
mgraphics.set_source_rgba(0.14, 0.17, 0.23, 1.0);
}
mgraphics.rectangle_rounded(bx, by, bw, bh, 4, 4);
mgraphics.fill();
mgraphics.set_font_size(8.5);
mgraphics.set_source_rgba(isTarget ? 0.05 : 0.92, isTarget ? 0.06 : 0.95, isTarget ? 0.08 : 1.0, 1.0);
var lbl = "V" + (v + 1);
var lExt = mgraphics.text_measure(lbl);
mgraphics.move_to(bx + (bw - lExt[0]) * 0.5, by + bh * 0.5 + 3.0);
mgraphics.show_text(lbl);
}
}
mgraphics.set_source_rgba(0.14, 0.17, 0.23, 1.0);
mgraphics.rectangle_rounded(8, h - 10, w - 16, 4, 2, 2);
mgraphics.fill();
mgraphics.set_source_rgba(0.95, 0.52, 0.16, 1.0);
mgraphics.rectangle_rounded(8, h - 10, Math.max(4, (w - 16) * prog), 4, 2, 2);
mgraphics.fill();
mgraphics.set_source_rgba(0.24, 0.28, 0.36, 1.0);
mgraphics.set_line_width(1.0);
mgraphics.rectangle_rounded(0.5, 0.5, w - 1, h - 1, 6, 6);
mgraphics.stroke();
}
function onclick(x, y) {
for (var i = 0; i < hitRects.length; i++) {
var b = hitRects[i];
if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
outlet(0, "trigger_var", b.idx);
return;
}
}
}
