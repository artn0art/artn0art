/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
autowatch = 1;
inlets = 1;
outlets = 1;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;
var state = {
mode: "sovt",
modeLabel: "SOVT · ÉCHAUFFEMENT",
accent: [0.18, 0.78, 0.65],
tessiture: "Médium (La2–La3)",
title: "Sirène à la paille (SOVT)",
body: "Souffle régulier dans la paille ou lèvres vibrantes. Glisse du grave à l'aigu sans forcer la gorge.",
noteLabel: "Note cible : La2 (110 Hz)",
timerText: "00:00 / 05:00",
progress: 0.0,
breathActive: 0,
breathPhase: "INSPIRE",
breathSec: 4,
breathPct: 0.0
};
function set_state(jsonStr) {
try {
var obj = JSON.parse(jsonStr);
for (var k in obj) {
if (obj.hasOwnProperty(k)) state[k] = obj[k];
}
mgraphics.redraw();
} catch (e) {
}
}
function wrapText(text, maxChars) {
var words = String(text || "").split(" ");
var lines = [];
var cur = "";
for (var i = 0; i < words.length; i++) {
var w = words[i];
if ((cur + " " + w).trim().length <= maxChars) {
cur = (cur + " " + w).trim();
} else {
if (cur) lines.push(cur);
cur = w;
}
}
if (cur) lines.push(cur);
return lines;
}
function paint() {
var w = mgraphics.size[0];
var h = mgraphics.size[1];
var acc = state.accent || [0.18, 0.78, 0.65];
mgraphics.set_source_rgba(0.08, 0.10, 0.14, 1.0);
mgraphics.rectangle_rounded(0, 0, w, h, 8, 8);
mgraphics.fill();
mgraphics.set_source_rgba(0.20, 0.24, 0.32, 1.0);
mgraphics.set_line_width(1.0);
mgraphics.rectangle_rounded(0.5, 0.5, w - 1, h - 1, 8, 8);
mgraphics.stroke();
mgraphics.set_source_rgba(acc[0], acc[1], acc[2], 1.0);
mgraphics.rectangle_rounded(0, 0, 4, h, 4, 4);
mgraphics.fill();
mgraphics.select_font_face("Arial", "normal", "bold");
mgraphics.set_font_size(8.5);
mgraphics.set_source_rgba(acc[0], acc[1], acc[2], 1.0);
mgraphics.move_to(12, 16);
mgraphics.show_text(String(state.modeLabel || "SOVT"));
mgraphics.set_source_rgba(0.62, 0.68, 0.78, 1.0);
mgraphics.set_font_size(8.0);
var tessStr = String(state.tessiture || "Médium");
var tExt = mgraphics.text_measure(tessStr);
mgraphics.move_to(w - tExt[0] - 10, 16);
mgraphics.show_text(tessStr);
if (state.breathActive) {
var isInsp = (state.breathPhase === "INSPIRE");
var col = isInsp ? [0.18, 0.76, 0.92] : [0.22, 0.85, 0.58];
mgraphics.set_font_size(14.0);
mgraphics.set_source_rgba(col[0], col[1], col[2], 1.0);
mgraphics.move_to(12, 42);
mgraphics.show_text("RESPI 4-6  ·  " + state.breathPhase + " (" + state.breathSec + "s)");
mgraphics.select_font_face("Arial", "normal", "normal");
mgraphics.set_font_size(9.5);
mgraphics.set_source_rgba(0.78, 0.82, 0.90, 1.0);
mgraphics.move_to(12, 60);
mgraphics.show_text(isInsp ? "Inspire doucement par le nez (ventre souple)" : "Expire lentement, mâchoire & épaules relâchées");
mgraphics.set_source_rgba(0.14, 0.17, 0.24, 1.0);
mgraphics.rectangle_rounded(12, 74, w - 24, 16, 6, 6);
mgraphics.fill();
var fillW = Math.max(6, (w - 24) * Math.max(0, Math.min(1, state.breathPct || 0)));
mgraphics.set_source_rgba(col[0], col[1], col[2], 0.9);
mgraphics.rectangle_rounded(12, 74, fillW, 16, 6, 6);
mgraphics.fill();
} else {
mgraphics.select_font_face("Arial", "normal", "bold");
mgraphics.set_font_size(11.5);
mgraphics.set_source_rgba(0.96, 0.97, 1.0, 1.0);
mgraphics.move_to(12, 34);
var titleStr = String(state.title || "");
if (titleStr.length > 36) titleStr = titleStr.substring(0, 35) + "...";
mgraphics.show_text(titleStr);
mgraphics.select_font_face("Arial", "normal", "normal");
mgraphics.set_font_size(9.2);
mgraphics.set_source_rgba(0.76, 0.81, 0.89, 1.0);
var lines = wrapText(state.body, 44);
for (var i = 0; i < Math.min(3, lines.length); i++) {
mgraphics.move_to(12, 50 + i * 13);
mgraphics.show_text(lines[i]);
}
mgraphics.set_source_rgba(0.13, 0.16, 0.23, 1.0);
mgraphics.rectangle_rounded(12, 89, w - 24, 18, 4, 4);
mgraphics.fill();
mgraphics.select_font_face("Arial", "normal", "bold");
mgraphics.set_font_size(8.8);
mgraphics.set_source_rgba(1.0, 0.78, 0.30, 1.0);
mgraphics.move_to(18, 101);
mgraphics.show_text(String(state.noteLabel || "Note cible : La2 (110 Hz)"));
}
var barY = h - 18;
mgraphics.set_source_rgba(0.14, 0.17, 0.24, 1.0);
mgraphics.rectangle_rounded(12, barY, w - 24, 4, 2, 2);
mgraphics.fill();
var p = Math.max(0.0, Math.min(1.0, state.progress || 0.0));
if (p > 0) {
mgraphics.set_source_rgba(acc[0], acc[1], acc[2], 1.0);
mgraphics.rectangle_rounded(12, barY, Math.max(4, (w - 24) * p), 4, 2, 2);
mgraphics.fill();
}
mgraphics.select_font_face("Arial", "normal", "bold");
mgraphics.set_font_size(8.2);
mgraphics.set_source_rgba(0.62, 0.68, 0.78, 1.0);
mgraphics.move_to(12, h - 5);
mgraphics.show_text("Session " + String(state.timerText || "00:00 / 05:00"));
}
