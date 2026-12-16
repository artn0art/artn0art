/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;
var activePitches = {};
var DRUM_COLORS = {
36: [0.95, 0.38, 0.38, 0.95],
37: [0.98, 0.75, 0.14, 0.95],
38: [0.29, 0.87, 0.50, 0.95],
44: [0.38, 0.65, 0.98, 0.95],
45: [0.65, 0.55, 0.98, 0.95]
};
function active() {
var a = arrayfromargs(arguments);
activePitches = {};
for (var i = 0; i < a.length; i++) {
var p = parseInt(a[i], 10);
if (!isNaN(p) && p >= 0) activePitches[p] = true;
}
mgraphics.redraw();
}
function clear_active() {
activePitches = {};
mgraphics.redraw();
}
function paint() {
var w = box.rect[2] - box.rect[0];
var h = box.rect[3] - box.rect[1];
mgraphics.set_source_rgba(0.07, 0.08, 0.10, 1.0);
mgraphics.rectangle_rounded(0, 0, w, h, 4, 4);
mgraphics.fill();
var pad = 3, gap = 2;
var cellW = (w - pad * 2 - gap * 7) / 8.0;
var cellH = (h - pad * 2 - gap * 7) / 8.0;
for (var r = 0; r < 8; r++) {
var drawRow = 7 - r;
for (var c = 0; c < 8; c++) {
var x = pad + c * (cellW + gap);
var y = pad + drawRow * (cellH + gap);
var pitch = 36 + (r * 8) + c;
var isHit = !!activePitches[pitch];
var laneCol = DRUM_COLORS[pitch];
var inQuad = (r < 4 && c < 4);
if (isHit) {
mgraphics.set_source_rgba(1.0, 0.95, 0.45, 1.0);
} else if (laneCol) {
mgraphics.set_source_rgba(laneCol[0], laneCol[1], laneCol[2], laneCol[3]);
} else if (inQuad) {
mgraphics.set_source_rgba(0.24, 0.27, 0.34, 1.0);
} else {
mgraphics.set_source_rgba(0.13, 0.15, 0.19, 1.0);
}
mgraphics.rectangle_rounded(x, y, cellW, cellH, 2.5, 2.5);
mgraphics.fill();
}
}
}
