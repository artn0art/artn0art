/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;
var category = "flow";
var badge = "JOKER · FLOW";
var title = "Mode Flow & Jeu";
var line1 = "Une session = un mode étanche.";
var line2 = "Clique sur [ JOKER ] pour tirer une carte.";
var footer = "Session 00:00  ·  Zéro jugement";
var progress = 0.0;
var progressMode = "idle";
var CAT_COLORS = {
"flow":        [0.0, 0.85, 0.52, 1.0],
"declencheur": [1.0, 0.45, 0.08, 1.0],
"desantis":    [0.0, 0.78, 0.95, 1.0],
"mental":      [0.70, 0.52, 1.0, 1.0],
"peda":        [0.98, 0.80, 0.18, 1.0],
"corps":       [0.98, 0.38, 0.52, 1.0],
"mode":        [0.98, 0.76, 0.16, 1.0]
};
function card(cat, bdg, ttl, l1, l2) {
category = String(cat || "flow");
badge = String(bdg || "JOKER");
title = String(ttl || "");
line1 = String(l1 || "");
line2 = String(l2 || "");
mgraphics.redraw();
}
function status(foot, pMode, pVal) {
footer = String(foot || "");
progressMode = String(pMode || "idle");
progress = Math.max(0.0, Math.min(1.0, parseFloat(pVal) || 0.0));
mgraphics.redraw();
}
function paint() {
var w = box.rect[2] - box.rect[0];
var h = box.rect[3] - box.rect[1];
var col = CAT_COLORS[category] || CAT_COLORS["flow"];
mgraphics.set_source_rgba(0.08, 0.09, 0.12, 1.0);
mgraphics.rectangle_rounded(0, 0, w, h, 6, 6);
mgraphics.fill();
mgraphics.set_source_rgba(col[0], col[1], col[2], 1.0);
mgraphics.rectangle_rounded(0, 0, 4, h, 2, 2);
mgraphics.fill();
mgraphics.set_source_rgba(0.20, 0.23, 0.30, 1.0);
mgraphics.set_line_width(1.0);
mgraphics.rectangle_rounded(0.5, 0.5, w - 1, h - 1, 6, 6);
mgraphics.stroke();
mgraphics.select_font_face("Arial", "normal", "bold");
mgraphics.set_font_size(8.5);
mgraphics.set_source_rgba(col[0], col[1], col[2], 0.95);
mgraphics.move_to(12, 17);
mgraphics.show_text(badge);
mgraphics.set_font_size(12.0);
mgraphics.set_source_rgba(0.96, 0.97, 0.99, 1.0);
mgraphics.move_to(12, 36);
mgraphics.show_text(title);
mgraphics.select_font_face("Arial", "normal", "normal");
mgraphics.set_font_size(9.5);
mgraphics.set_source_rgba(0.78, 0.82, 0.89, 1.0);
mgraphics.move_to(12, 56);
mgraphics.show_text(line1);
mgraphics.move_to(12, 71);
mgraphics.show_text(line2);
mgraphics.set_source_rgba(0.18, 0.21, 0.27, 1.0);
mgraphics.move_to(10, h - 34);
mgraphics.line_to(w - 10, h - 34);
mgraphics.stroke();
var barX = 12, barY = h - 27, barW = w - 24, barH = 5;
mgraphics.set_source_rgba(0.14, 0.16, 0.22, 1.0);
mgraphics.rectangle_rounded(barX, barY, barW, barH, 2.5, 2.5);
mgraphics.fill();
if (progress > 0.005) {
if (progressMode === "break") mgraphics.set_source_rgba(0.98, 0.38, 0.38, 1.0);
else if (progressMode === "breath") mgraphics.set_source_rgba(0.0, 0.82, 0.95, 1.0);
else mgraphics.set_source_rgba(col[0], col[1], col[2], 1.0);
mgraphics.rectangle_rounded(barX, barY, Math.max(4, barW * progress), barH, 2.5, 2.5);
mgraphics.fill();
}
mgraphics.select_font_face("Arial", "normal", "bold");
mgraphics.set_font_size(8.5);
if (progressMode === "break") {
mgraphics.set_source_rgba(1.0, 0.55, 0.25, 1.0);
} else if (progressMode === "breath") {
mgraphics.set_source_rgba(0.0, 0.88, 1.0, 1.0);
} else {
mgraphics.set_source_rgba(0.62, 0.67, 0.76, 1.0);
}
mgraphics.move_to(12, h - 8);
mgraphics.show_text(footer);
}
