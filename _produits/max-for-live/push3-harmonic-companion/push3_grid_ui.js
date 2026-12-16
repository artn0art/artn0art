/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;
var rootNote = 0;
var scaleName = "Major";
var padMode = 0;
var rowStride = 5;
var startPitch = 36;
var showSuggestions = 0;
var activePillar = "harmonie";
var activePitches = {};
var suggestedPcs = {};
var trailPitches = {};
var DRUM_PAD_COLORS = {
36: [0.95, 0.38, 0.38, 0.92],
37: [0.98, 0.75, 0.14, 0.92],
38: [0.29, 0.87, 0.50, 0.92],
44: [0.38, 0.65, 0.98, 0.92],
45: [0.65, 0.55, 0.98, 0.92]
};
var SCALE_INTERVALS = {
"Major": [0, 2, 4, 5, 7, 9, 11],
"Minor": [0, 2, 3, 5, 7, 8, 10],
"Dorian": [0, 2, 3, 5, 7, 9, 10],
"Mixolydian": [0, 2, 4, 5, 7, 9, 10],
"Lydian": [0, 2, 4, 6, 7, 9, 11],
"Phrygian": [0, 1, 3, 5, 7, 8, 10],
"Locrian": [0, 1, 3, 5, 6, 8, 10],
"Pentatonic": [0, 2, 4, 7, 9],
"Pentatonic Major": [0, 2, 4, 7, 9],
"Minor Pentatonic": [0, 3, 5, 7, 10],
"Pentatonic Minor": [0, 3, 5, 7, 10],
"Blues": [0, 3, 5, 6, 7, 10],
"Harmonic Minor": [0, 2, 3, 5, 7, 8, 11],
"Melodic Minor": [0, 2, 3, 5, 7, 9, 11]
};
function getPitchAt(row, col) {
var baseRoot = startPitch + rootNote;
if (padMode === 1) {
var intervals = SCALE_INTERVALS[scaleName] || SCALE_INTERVALS["Major"];
var len = intervals.length;
var step = (rowStride === 8) ? 8 : ((rowStride <= 4) ? 2 : 3);
var deg = (row * step) + col;
var oct = Math.floor(deg / len);
var idx = ((deg % len) + len) % len;
return baseRoot + (oct * 12) + intervals[idx];
}
return baseRoot + (row * rowStride) + col;
}
function isInScale(pc) {
var intervals = SCALE_INTERVALS[scaleName] || SCALE_INTERVALS["Major"];
var rel = ((pc - rootNote) % 12 + 12) % 12;
return intervals.indexOf(rel) !== -1;
}
function state() {
var a = arrayfromargs(arguments);
if (a.length >= 6) {
rootNote = parseInt(a[0], 10) || 0;
scaleName = String(a[1] || "Major");
padMode = parseInt(a[2], 10) || 0;
rowStride = parseInt(a[3], 10) || 5;
startPitch = parseInt(a[4], 10) || 36;
showSuggestions = parseInt(a[5], 10) ? 1 : 0;
if (a.length >= 7 && a[6]) {
activePillar = String(a[6]);
}
mgraphics.redraw();
}
}
function set_pillar(p) {
if (p) {
activePillar = String(p);
mgraphics.redraw();
}
}
function trail() {
var a = arrayfromargs(arguments);
trailPitches = {};
for (var i = 0; i < a.length; i++) {
var p = parseInt(a[i], 10);
if (!isNaN(p) && p >= 0) trailPitches[p] = true;
}
mgraphics.redraw();
}
function clear_trail() {
trailPitches = {};
mgraphics.redraw();
}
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
function suggestions() {
var a = arrayfromargs(arguments);
suggestedPcs = {};
for (var i = 0; i < a.length; i++) {
var pc = parseInt(a[i], 10);
if (!isNaN(pc) && pc >= 0 && pc < 12) suggestedPcs[pc] = true;
}
mgraphics.redraw();
}
function clear_suggestions() {
suggestedPcs = {};
mgraphics.redraw();
}
function set_show_sugg(val) {
showSuggestions = parseInt(val, 10) ? 1 : 0;
mgraphics.redraw();
}
function paint() {
var w = box.rect[2] - box.rect[0];
var h = box.rect[3] - box.rect[1];
mgraphics.set_source_rgba(0.07, 0.08, 0.10, 1.0);
mgraphics.rectangle_rounded(0, 0, w, h, 4, 4);
mgraphics.fill();
var pad = 3;
var gap = 2;
var cellW = (w - pad * 2 - gap * 7) / 8.0;
var cellH = (h - pad * 2 - gap * 7) / 8.0;
for (var r = 0; r < 8; r++) {
var drawRow = 7 - r;
for (var c = 0; c < 8; c++) {
var x = pad + c * (cellW + gap);
var y = pad + drawRow * (cellH + gap);
if (activePillar === "rythme") {
var drumPitch = 36 + (r * 8) + c;
var isHit = !!activePitches[drumPitch];
var laneCol = DRUM_PAD_COLORS[drumPitch];
var inQuad = (r < 4 && c < 4);
if (isHit) {
mgraphics.set_source_rgba(1.0, 0.94, 0.45, 1.0);
} else if (laneCol) {
mgraphics.set_source_rgba(laneCol[0], laneCol[1], laneCol[2], laneCol[3]);
} else if (inQuad) {
mgraphics.set_source_rgba(0.24, 0.26, 0.33, 1.0);
} else {
mgraphics.set_source_rgba(0.13, 0.14, 0.18, 1.0);
}
mgraphics.rectangle_rounded(x, y, cellW, cellH, 2.5, 2.5);
mgraphics.fill();
continue;
}
var pitch = getPitchAt(r, c);
var pc = ((pitch % 12) + 12) % 12;
var isRoot = (pc === rootNote);
var inSc = isInScale(pc);
var isPlayed = !!activePitches[pitch];
var isTrail = (activePillar === "melodie") && !!trailPitches[pitch];
var isSugg = (activePillar === "harmonie") && (showSuggestions === 1) && !!suggestedPcs[pc];
if (isPlayed) {
mgraphics.set_source_rgba(0.0, 0.88, 0.45, 1.0);
} else if (isTrail) {
mgraphics.set_source_rgba(0.0, 0.72, 0.85, 0.85);
} else if (isSugg) {
mgraphics.set_source_rgba(0.66, 0.44, 1.0, 0.95);
} else if (isRoot) {
mgraphics.set_source_rgba(0.16, 0.48, 1.0, 1.0);
} else if (inSc) {
mgraphics.set_source_rgba(0.62, 0.66, 0.74, 0.85);
} else {
mgraphics.set_source_rgba(0.16, 0.18, 0.22, 1.0);
}
mgraphics.rectangle_rounded(x, y, cellW, cellH, 2.5, 2.5);
mgraphics.fill();
if ((isSugg || isTrail) && isRoot && !isPlayed) {
mgraphics.set_source_rgba(0.16, 0.55, 1.0, 1.0);
mgraphics.set_line_width(1.2);
mgraphics.rectangle_rounded(x + 0.6, y + 0.6, cellW - 1.2, cellH - 1.2, 2.2, 2.2);
mgraphics.stroke();
}
}
}
}
function bang() {
mgraphics.redraw();
}
