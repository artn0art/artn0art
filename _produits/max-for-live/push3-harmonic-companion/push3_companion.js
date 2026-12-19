/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
const NOTE_NAMES_EN = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const NOTE_NAMES_FR = ["Do", "Do#", "Ré", "Ré#", "Mi", "Fa", "Fa#", "Sol", "Sol#", "La", "La#", "Si"];
const SCALE_DEFINITIONS = {
"Major": { intervals: [0, 2, 4, 5, 7, 9, 11], degrees: ["T", "2", "3", "4", "5", "6", "7"], fr: "Majeure", mood: "Lumineux, stable, ouvert et optimiste." },
"Minor": { intervals: [0, 2, 3, 5, 7, 8, 10], degrees: ["T", "2", "3m", "4", "5", "6m", "7m"], fr: "Mineure Naturelle", mood: "Mélancolique, introspectif, profond et dramatique." },
"Dorian": { intervals: [0, 2, 3, 5, 7, 9, 10], degrees: ["T", "2", "3m", "4", "5", "6", "7m"], fr: "Dorien", mood: "Néo-soul, funk, jazz cool (Miles Davis, Daft Punk)." },
"Phrygian": { intervals: [0, 1, 3, 5, 7, 8, 10], degrees: ["T", "2m", "3m", "4", "5", "6m", "7m"], fr: "Phrygien", mood: "Espagnol, mystérieux, flamenco, sombre." },
"Lydian": { intervals: [0, 2, 4, 6, 7, 9, 11], degrees: ["T", "2", "3", "4#", "5", "6", "7"], fr: "Lydien", mood: "Féerique, spatial, cinématique, rêveur." },
"Mixolydian": { intervals: [0, 2, 4, 5, 7, 9, 10], degrees: ["T", "2", "3", "4", "5", "6", "7m"], fr: "Mixolydien", mood: "Bluesy, funky, rock héroïque." },
"Locrian": { intervals: [0, 1, 3, 5, 6, 8, 10], degrees: ["T", "2m", "3m", "4", "5b", "6m", "7m"], fr: "Locrien", mood: "Tension sombre maximale, instable." },
"Pentatonic Major": { intervals: [0, 2, 4, 7, 9], degrees: ["T", "2", "3", "5", "6"], fr: "Pentatonique Majeure", mood: "Universelle, fluide, aucune fausse note possible sur Push." },
"Pentatonic Minor": { intervals: [0, 3, 5, 7, 10], degrees: ["T", "3m", "4", "5", "7m"], fr: "Pentatonique Mineure", mood: "Blues, rock, house underground." },
"Harmonic Minor": { intervals: [0, 2, 3, 5, 7, 8, 11], degrees: ["T", "2", "3m", "4", "5", "6m", "7M"], fr: "Mineure Harmonique", mood: "Couleur orientale, envoûtante et dramatique." },
"Melodic Minor": { intervals: [0, 2, 3, 5, 7, 9, 11], degrees: ["T", "2", "3m", "4", "5", "6", "7M"], fr: "Mineure Mélodique", mood: "Jazz moderne, fusion, riche." },
"Blues": { intervals: [0, 3, 5, 6, 7, 10], degrees: ["T", "3m", "4", "4#", "5", "7m"], fr: "Blues", mood: "Groove blues roots, expressive." }
};
const CHORD_FORMULAS = [
{ name: "Majeur", symbol: "", formula: [0, 4, 7], tension: "Stable, reposant, lumineux", fr: "Majeur" },
{ name: "Mineur", symbol: "m", formula: [0, 3, 7], tension: "Introspectif, mélancolique", fr: "Mineur" },
{ name: "7e dominante", symbol: "7", formula: [0, 4, 7, 10], tension: "Forte tension, appelle une résolution vers la quarte", fr: "7e dominante" },
{ name: "Majeur 7", symbol: "maj7", formula: [0, 4, 7, 11], tension: "Aérien, élégant, rêveur (Jazz / Lofi / Soul)", fr: "Majeur 7" },
{ name: "Mineur 7", symbol: "m7", formula: [0, 3, 7, 10], tension: "Doux, velouté, chaleureux (Groove / House)", fr: "Mineur 7" },
{ name: "Demi-diminué", symbol: "m7b5", formula: [0, 3, 6, 10], tension: "Tension sombre, prépare la résolution mineure", fr: "Demi-diminué" },
{ name: "Diminué 7", symbol: "dim7", formula: [0, 3, 6, 9], tension: "Tension symétrique maximale, accord pivot", fr: "Diminué 7" },
{ name: "Suspendu 4", symbol: "sus4", formula: [0, 5, 7], tension: "Flottant, en suspens, appelle la tierce", fr: "Suspendu 4" },
{ name: "Suspendu 2", symbol: "sus2", formula: [0, 2, 7], tension: "Ouvert, moderne, cinématique", fr: "Suspendu 2" },
{ name: "Augmenté", symbol: "aug", formula: [0, 4, 8], tension: "Étrange, instable, rêve éveillé", fr: "Augmenté" },
{ name: "9e dominante", symbol: "9", formula: [0, 4, 7, 10, 14], tension: "Riche, funky, sophistiqué", fr: "9e dominante" },
{ name: "Mineur 9", symbol: "m9", formula: [0, 3, 7, 10, 14], tension: "Profond, néo-soul, très expressif", fr: "Mineur 9" },
{ name: "Majeur 9", symbol: "maj9", formula: [0, 4, 7, 11, 14], tension: "Somptueux, brillant, coloré", fr: "Majeur 9" },
{ name: "Add 9", symbol: "add9", formula: [0, 4, 7, 14], tension: "Lumineux, pop moderne, sans tension de 7e", fr: "Add 9" }
];
const state = {
activePillar: "harmonie",
tempo: 120,
melodyTrail: [],
lastMelodyPitch: null,
prevMelodyPitch: null,
activeMotifIdx: -1,
drumHits: 0,
rythPlaying: false,
rythKitSound: true,
rythPattern: "boombap",
rythStep: -1,
currentLayout: "5",
rowStride: 5,
inKeyMode: false,
rootPitch: 0,
scaleName: "Major",
startPitch: 36,
calibStep: 0,
activeNotes: new Map(),
currentChord: null,
activeTab: "defi",
targetPads: [],
showSuggestions: false,
lastSuggestedPcs: [],
score: 0,
currentMissionIndex: 0
};
function formatLayoutLabel(stride) {
if (stride === 5) return "4ths (Quartes +5)";
if (stride === 8) return "Sequent (+8 · sans doublon)";
if (stride === 4 || stride === 3) return `3rds (+${stride})`;
return `Pas +${stride}`;
}
try {
const savedPitch = localStorage.getItem("push3_start_pitch_v2");
if (savedPitch !== null) state.startPitch = parseInt(savedPitch, 10);
const savedStride = localStorage.getItem("push3_row_stride_v2");
if (savedStride !== null) {
const parsed = parseInt(savedStride, 10);
if (!isNaN(parsed) && parsed >= 1 && parsed <= 16) {
state.rowStride = parsed;
state.currentLayout = parsed.toString();
}
}
} catch (e) { console.warn('[Push3]', e); }
const MISSIONS = [
{
title: "1. La Triade Reine (Do Majeur)",
goalText: "Joue l'accord de C Majeur (Do, Mi, Sol) sur ton Push 3.",
targetChordSymbol: "C",
rootPc: 0,
quality: "",
hint: "Trouve un Do (C en bleu), pose tes doigts sur Mi et Sol. C'est l'accord de base lumineux !"
},
{
title: "2. La Douceur du Mineur 7 (La mineur 7)",
goalText: "Joue l'accord de Am7 (La, Do, Mi, Sol).",
targetChordSymbol: "Am7",
rootPc: 9,
quality: "m7",
hint: "La relative mineure de Do. C'est l'accord de velours du downtempo et de la soul."
},
{
title: "3. La Tension Dominante (Sol 7)",
goalText: "Joue l'accord G7 (Sol, Si, Ré, Fa).",
targetChordSymbol: "G7",
rootPc: 7,
quality: "7",
hint: "Le 5e degré de la gamme. Il contient le triton (Si-Fa) qui réclame de revenir sur Do !"
},
{
title: "4. L'Élégance Majeur 7 (Fa Maj 7)",
goalText: "Joue l'accord Fmaj7 (Fa, La, Do, Mi).",
targetChordSymbol: "Fmaj7",
rootPc: 5,
quality: "maj7",
hint: "Le 4e degré enrichi. Son aérien, cinématique et lumineux."
},
{
title: "5. L'Emprunt Nostalgique (Fa mineur en Do)",
goalText: "Joue l'accord Fm (Fa, Lab, Do).",
targetChordSymbol: "Fm",
rootPc: 5,
quality: "m",
hint: "L'emprunt au mode mineur dans une tonalité majeure : effet émotionnel garanti."
}
];
window.onLiveNoteOn = function(pitch, velocity) {
pitch = Number(pitch);
if (typeof apparierCalibration === "function") apparierCalibration(null, { pitch: pitch, t: Date.now() });
handleNoteOn(pitch, Number(velocity));
};
window.onLiveNoteOff = function(pitch) {
handleNoteOff(Number(pitch));
};
window.onLiveScaleChange = function(rootNote, scaleName, scaleMode) {
let changed = false;
if (typeof rootNote === "number" && rootNote >= 0 && rootNote <= 11) {
if (state.rootPitch !== rootNote) {
state.rootPitch = rootNote;
const currentOct = Math.floor(state.startPitch / 12);
state.startPitch = (currentOct * 12) + state.rootPitch;
changed = true;
}
}
if (scaleName && typeof scaleName === "string") {
let matchedName = scaleName;
if (!SCALE_DEFINITIONS[matchedName]) {
const found = Object.keys(SCALE_DEFINITIONS).find(k => k.toLowerCase() === scaleName.toLowerCase());
if (found) matchedName = found;
}
if (state.scaleName !== matchedName) {
state.scaleName = matchedName;
changed = true;
}
}
if (typeof scaleMode === "number") {
const inKey = (scaleMode === 1);
if (state.inKeyMode !== inKey) {
state.inKeyMode = inKey;
changed = true;
}
}
const scaleFr = SCALE_DEFINITIONS[state.scaleName]?.fr || state.scaleName;
const b = document.getElementById("scaleBadge");
if (b) b.textContent = `${NOTE_NAMES_EN[state.rootPitch]} ${scaleFr}`;
const layoutLabel = formatLayoutLabel(state.rowStride);
const s = document.getElementById("statusLine");
if (s) s.textContent = `Auto-Sync Live 12 · ${NOTE_NAMES_EN[state.rootPitch]} ${scaleFr} · ${layoutLabel}`;
const toggleInKeyBtn = document.getElementById("toggleInKeyBtn");
if (toggleInKeyBtn) {
toggleInKeyBtn.textContent = state.inKeyMode ? "In-Key" : "Chromatique";
toggleInKeyBtn.classList.toggle("in-key-active", state.inKeyMode);
}
updateOctaveDisplay();
renderGrid();
};
window.onPushLayoutChange = function(layout) {
if (layout) {
setRowStride(parseInt(layout, 10) || 8);
}
};
document.addEventListener("DOMContentLoaded", () => {
initUI();
initPillarControls();
updateOctaveDisplay();
renderGrid();
renderTabContent();
renderMelodyPanel();
renderRhythmStepGrid();
initWebMIDI();
initLiveSync();
});
const PUSH_PAD_MIN = 36, PUSH_PAD_MAX = 99;
function padDepuisPortPush(note) {
if (note < PUSH_PAD_MIN || note > PUSH_PAD_MAX) return null;
const n = note - PUSH_PAD_MIN;
return { row: n >> 3, col: n & 7 };
}
const posState = { actifs: new Map(), dernierPos: 0, attenteMax: [], attentePos: [] };
function surPadPush(row, col, velocity, on) {
const cle = row + ":" + col;
posState.dernierPos = Date.now();
if (on) {
const pitch = getPitchAt(row, col);
posState.actifs.set(cle, pitch);
apparierCalibration({ row, col, t: Date.now() }, null);
if (window.max || isLiveSseActive) { updatePadVisual(pitch, true); return; }
handleNoteOn(pitch, velocity);
} else {
const pitch = posState.actifs.get(cle);
posState.actifs.delete(cle);
if (pitch === undefined) return;
if (window.max || isLiveSseActive) { updatePadVisual(pitch, false); return; }
handleNoteOff(pitch);
}
}
function apparierCalibration(pos, note) {
const now = Date.now();
posState.attentePos = posState.attentePos.filter(x => now - x.t < 150);
posState.attenteMax = posState.attenteMax.filter(x => now - x.t < 150);
if (pos && !note) { const m = posState.attenteMax.shift(); if (!m) { posState.attentePos.push(pos); return; } note = m; }
if (note && !pos) { const p = posState.attentePos.shift(); if (!p) { posState.attenteMax.push(note); return; } pos = p; }
if (state.inKeyMode) return;
if (posState.actifs.size > 1) return;
let change = false;
if (pos.row === 0) {
const debut = note.pitch - pos.col;
if (debut !== state.startPitch) { state.startPitch = debut; change = true; }
} else {
const ecart = (note.pitch - pos.col - state.startPitch) / pos.row;
if (Number.isInteger(ecart) && ecart >= 1 && ecart <= 16 && ecart !== state.rowStride) { setRowStride(ecart); }
}
if (change) { updateOctaveDisplay(); renderGrid(); }
}
function initWebMIDI() {
if (!navigator.requestMIDIAccess) return;
navigator.requestMIDIAccess().then(access => {
const brancher = (input) => {
const estPadPush = /push/i.test(input.name || "") && /(live|user)/i.test(input.name || "");
input.onmidimessage = (msg) => {
const [status, note, vel] = msg.data;
const cmd = status >> 4;
if (cmd !== 9 && cmd !== 8) return;
const on = (cmd === 9 && vel > 0);
if (estPadPush) {
const pad = padDepuisPortPush(note);
if (pad) surPadPush(pad.row, pad.col, vel, on);
return;
}
if (window.max) return;
if (on) handleNoteOn(note, vel); else handleNoteOff(note);
};
};
access.inputs.forEach(brancher);
access.onstatechange = (e) => { if (e.port && e.port.type === "input") brancher(e.port); };
}).catch((e) => { console.error("[push3] MIDI refusé :", e); });
}
let isLiveSseActive = false;
function sendActionToLive(cmd, val) {
const apiBase = (window.location && /^https?:/.test(window.location.protocol)) ? window.location.origin : "http://127.0.0.1:4848";
fetch(`${apiBase}/action`, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ cmd, val })
}).catch(() => {});
}
function initLiveSync() {
if (typeof EventSource === "undefined") return;
try {
const apiBase = (window.location && /^https?:/.test(window.location.protocol)) ? window.location.origin : "http://127.0.0.1:4848";
const sse = new EventSource(`${apiBase}/events`);
sse.addEventListener("sync", (e) => {
isLiveSseActive = true;
const data = JSON.parse(e.data);
if (typeof data.rootNote === "number") state.rootPitch = data.rootNote;
if (data.scaleName) {
let sn = data.scaleName;
if (sn === "Pentatonic") sn = "Pentatonic Major";
if (sn === "Minor Pentatonic") sn = "Pentatonic Minor";
if (SCALE_DEFINITIONS[sn]) state.scaleName = sn;
}
if (typeof data.padMode === "number") state.inKeyMode = (data.padMode === 1);
if (typeof data.rowStride === "number") state.rowStride = data.rowStride;
if (typeof data.startPitch === "number") state.startPitch = data.startPitch;
if (typeof data.showSuggestions === "number") {
state.showSuggestions = (data.showSuggestions === 1);
updateSuggBtnUI();
if (!state.showSuggestions) clearTargetHighlights();
else if (state.lastSuggestedPcs.length > 0) highlightSuggestedPcs(state.lastSuggestedPcs);
}
if (typeof data.tempo === "number" && data.tempo > 0) {
state.tempo = data.tempo;
const tb = document.getElementById("rythTempoBadge");
if (tb) tb.textContent = `${state.tempo} BPM`;
}
if (data.pillar && ["rythme", "harmonie", "melodie"].includes(data.pillar)) {
setPillar(data.pillar, false);
}
const scaleFr = SCALE_DEFINITIONS[state.scaleName]?.fr || state.scaleName;
const b = document.getElementById("scaleBadge");
if (b) b.textContent = `${NOTE_NAMES_EN[state.rootPitch]} ${scaleFr}`;
const toggleInKeyBtn = document.getElementById("toggleInKeyBtn");
if (toggleInKeyBtn) {
toggleInKeyBtn.textContent = state.inKeyMode ? "In-Key" : "Chromatique";
toggleInKeyBtn.classList.toggle("in-key-active", state.inKeyMode);
}
updateLayoutPills();
updateOctaveDisplay();
renderGrid();
const led = document.getElementById("pushLed");
if (led) {
led.style.backgroundColor = "var(--push-green)";
led.title = "Connecté & synchronisé avec Live 12";
}
});
sse.addEventListener("pillar", (e) => {
try {
const data = JSON.parse(e.data);
if (data && data.pillar) setPillar(data.pillar, false);
} catch (err) { console.warn('[Push3]', err); }
});
sse.addEventListener("challenge", (e) => {
try {
const ch = JSON.parse(e.data);
if (ch && ch.title) showChallengeBanner(ch);
} catch (err) { console.warn('[Push3]', err); }
});
sse.addEventListener("note_on", (e) => {
isLiveSseActive = true;
const data = JSON.parse(e.data);
handleNoteOn(data.pitch, data.vel);
});
sse.addEventListener("note_off", (e) => {
const data = JSON.parse(e.data);
handleNoteOff(data.pitch);
});
sse.addEventListener("clear", () => {
state.activeNotes.clear();
document.querySelectorAll(".pad.is-played").forEach(p => p.classList.remove("is-played"));
analyzeCurrentHarmonies();
});
sse.addEventListener("suggestions", (e) => {
const data = JSON.parse(e.data);
state.lastSuggestedPcs = Array.isArray(data.pcs) ? data.pcs : [];
if (state.showSuggestions && state.lastSuggestedPcs.length > 0) {
highlightSuggestedPcs(state.lastSuggestedPcs);
} else if (!state.showSuggestions) {
clearTargetHighlights();
}
});
sse.onerror = () => {
const led = document.getElementById("pushLed");
if (led) {
led.style.backgroundColor = "var(--ink-muted)";
led.title = "Mode Standalone (Web MIDI direct)";
}
};
} catch(err) {
console.warn("[Push3-Sync] Serveur local non actif");
}
}
function initUI() {
const toggleInKeyBtn = document.getElementById("toggleInKeyBtn");
const octDown = document.getElementById("octDown");
const octUp = document.getElementById("octUp");
const calibBtn = document.getElementById("calibBtn");
const tabBtns = document.querySelectorAll(".tab-btn");
const layoutPills = document.querySelectorAll(".layout-pill");
layoutPills.forEach(pill => {
pill.addEventListener("click", () => {
const stride = parseInt(pill.dataset.stride, 10);
setRowStride(stride);
sendActionToLive("set_layout", stride);
});
});
updateLayoutPills();
if (toggleInKeyBtn) {
toggleInKeyBtn.addEventListener("click", () => {
state.inKeyMode = !state.inKeyMode;
toggleInKeyBtn.textContent = state.inKeyMode ? "In-Key" : "Chromatique";
toggleInKeyBtn.classList.toggle("in-key-active", state.inKeyMode);
renderGrid();
sendActionToLive("set_mode", state.inKeyMode ? 1 : 0);
});
}
const toggleSuggBtn = document.getElementById("toggleSuggBtn");
if (toggleSuggBtn) {
toggleSuggBtn.addEventListener("click", () => {
state.showSuggestions = !state.showSuggestions;
updateSuggBtnUI();
sendActionToLive("set_show_sugg", state.showSuggestions ? 1 : 0);
if (!state.showSuggestions) {
clearTargetHighlights();
} else if (state.lastSuggestedPcs.length > 0) {
highlightSuggestedPcs(state.lastSuggestedPcs);
}
});
updateSuggBtnUI();
}
if (calibBtn) {
calibBtn.addEventListener("click", () => {
state.calibStep = 1;
calibBtn.classList.add("active");
calibBtn.textContent = "1/2 Touche pad...";
const banner = document.getElementById("calibBanner");
if (banner) {
banner.classList.remove("hidden", "success");
banner.innerHTML = "<b>Étape 1 sur 2 :</b> Touche le pad en <b>bas à gauche</b> de ton Push 3 (Do)";
}
});
}
if (octDown) {
octDown.addEventListener("click", () => {
if (state.startPitch >= 12) {
state.startPitch -= 12;
updateOctaveDisplay();
renderGrid();
}
});
}
if (octUp) {
octUp.addEventListener("click", () => {
if (state.startPitch <= 96) {
state.startPitch += 12;
updateOctaveDisplay();
renderGrid();
}
});
}
tabBtns.forEach(btn => {
btn.addEventListener("click", () => {
tabBtns.forEach(b => b.classList.remove("active"));
btn.classList.add("active");
state.activeTab = btn.dataset.tab;
renderTabContent();
});
});
}
function updateLayoutPills() {
const pills = document.querySelectorAll(".layout-pill");
pills.forEach(p => {
const s = parseInt(p.dataset.stride, 10);
const match = (s === state.rowStride) || (s === 4 && state.rowStride === 3);
p.classList.toggle("active", match);
});
}
function setRowStride(stride) {
state.rowStride = stride;
state.currentLayout = stride.toString();
try { localStorage.setItem("push3_row_stride_v2", stride.toString()); } catch (e) { console.warn('[Push3]', e); }
updateLayoutPills();
const meloHint = document.getElementById("meloHintText");
if (meloHint && state.activeMotifIdx < 0) {
if (stride === 5) meloHint.textContent = "En 4ths, +1 ligne vers le haut = quarte juste (+5 demi-tons).";
else if (stride <= 4) meloHint.textContent = `En 3rds, +1 ligne vers le haut = tierce (+${stride} demi-tons).`;
else meloHint.textContent = `Layout +${stride} demi-tons par ligne vers le haut.`;
}
const layoutLabel = formatLayoutLabel(stride);
const scaleFr = SCALE_DEFINITIONS[state.scaleName]?.fr || state.scaleName;
const s = document.getElementById("statusLine");
if (s) s.textContent = `Auto-Sync Live 12 · ${NOTE_NAMES_EN[state.rootPitch]} ${scaleFr} · ${layoutLabel}`;
renderGrid();
}
function updateOctaveDisplay() {
const octNum = Math.floor(state.startPitch / 12) - 2;
const rootName = NOTE_NAMES_EN[state.startPitch % 12];
const d = document.getElementById("octDisplay");
if (d) d.textContent = `${rootName}${octNum} (${state.startPitch})`;
}
function getPitchAt(row, col) {
const baseRootPitch = state.startPitch + (state.rootPitch || 0);
if (state.inKeyMode) {
const scale = SCALE_DEFINITIONS[state.scaleName] || SCALE_DEFINITIONS["Major"];
const scaleLen = scale.intervals.length;
const rowDegStep = state.rowStride === 8 ? 8 : (state.rowStride <= 4 ? 2 : 3);
const degreeIndex = (row * rowDegStep) + col;
const octaveOffset = Math.floor(degreeIndex / scaleLen);
const scaleStep = ((degreeIndex % scaleLen) + scaleLen) % scaleLen;
return baseRootPitch + (octaveOffset * 12) + scale.intervals[scaleStep];
} else {
return baseRootPitch + (row * state.rowStride) + col;
}
}
function renderGrid() {
const container = document.getElementById("padMatrix");
if (!container) return;
container.innerHTML = "";
if (state.activePillar === "rythme") {
for (let r = 7; r >= 0; r--) {
for (let c = 0; c < 8; c++) {
const pitch = 36 + (r * 8) + c;
const lane = DRUM_LANES_BY_NOTE[pitch];
const inQuad = (r < 4 && c < 4);
const isPlayed = state.activeNotes.has(pitch);
const padEl = document.createElement("div");
padEl.className = "pad";
padEl.dataset.pitch = pitch;
padEl.dataset.row = r;
padEl.dataset.col = c;
if (lane) {
padEl.classList.add("is-drum-lane");
padEl.style.background = lane.bg;
padEl.style.borderColor = lane.color;
} else if (inQuad) {
padEl.classList.add("is-drum-quad");
}
if (isPlayed) padEl.classList.add("is-played");
const shortLabel = lane ? lane.short : (inQuad ? `P${pitch - 35}` : `${pitch}`);
const subLabel = lane ? `${pitch}` : "";
padEl.innerHTML = `
<span class="pad-note">${shortLabel}</span>
<span class="pad-deg">${subLabel}</span>
`;
padEl.addEventListener("mousedown", () => handleNoteOn(pitch, 110));
padEl.addEventListener("mouseup", () => handleNoteOff(pitch));
padEl.addEventListener("mouseleave", () => {
if (state.activeNotes.has(pitch)) handleNoteOff(pitch);
});
container.appendChild(padEl);
}
}
return;
}
const scale = SCALE_DEFINITIONS[state.scaleName] || SCALE_DEFINITIONS["Major"];
const scalePcs = scale.intervals.map(i => (state.rootPitch + i) % 12);
for (let r = 7; r >= 0; r--) {
for (let c = 0; c < 8; c++) {
const pitch = getPitchAt(r, c);
const pc = ((pitch % 12) + 12) % 12;
const isInScale = scalePcs.includes(pc);
const isRoot = (pc === state.rootPitch);
const isPlayed = state.activeNotes.has(pitch);
const isTrail = (state.activePillar === "melodie") && state.melodyTrail.includes(pitch);
const padEl = document.createElement("div");
padEl.className = "pad";
padEl.dataset.pitch = pitch;
padEl.dataset.row = r;
padEl.dataset.col = c;
if (isRoot) padEl.classList.add("is-root");
else if (isInScale) padEl.classList.add("in-scale");
if (isTrail && !isPlayed) padEl.classList.add("is-trail");
if (isPlayed) padEl.classList.add("is-played");
if (state.targetPads.includes(pitch)) {
const key = `${r}:${c}`;
if (state.primaryTargetKeys && state.primaryTargetKeys.has(key)) {
padEl.classList.add("is-target");
} else {
padEl.classList.add("is-target-echo");
}
}
const noteName = NOTE_NAMES_EN[pc];
let degLabel = "";
if (isInScale) {
const idx = scalePcs.indexOf(pc);
degLabel = scale.degrees[idx] || "";
}
padEl.innerHTML = `
<span class="pad-note">${noteName}</span>
<span class="pad-deg">${degLabel}</span>
`;
padEl.addEventListener("mousedown", () => handleNoteOn(pitch, 100));
padEl.addEventListener("mouseup", () => handleNoteOff(pitch));
padEl.addEventListener("mouseleave", () => {
if (state.activeNotes.has(pitch)) handleNoteOff(pitch);
});
container.appendChild(padEl);
}
}
}
function handleNoteOn(pitch, velocity) {
const calibBtn = document.getElementById("calibBtn");
if (state.calibStep === 1) {
state.startPitch = pitch;
state.calibStep = 2;
try { localStorage.setItem("push3_start_pitch_v2", pitch.toString()); } catch (e) { console.warn('[Push3]', e); }
if (calibBtn) calibBtn.textContent = "Étape 2/2...";
const banner = document.getElementById("calibBanner");
if (banner) {
banner.innerHTML = "<b>Étape 2 sur 2 :</b> Touche maintenant le pad <b>juste au-dessus</b> (1er pad à gauche de la 2e ligne)...";
}
updateOctaveDisplay();
renderGrid();
return;
} else if (state.calibStep === 2) {
const detectedStride = pitch - state.startPitch;
if (detectedStride > 0 && detectedStride <= 16) {
setRowStride(detectedStride);
}
state.calibStep = 0;
const banner = document.getElementById("calibBanner");
if (banner) {
banner.classList.add("success");
const name = formatLayoutLabel(state.rowStride);
banner.innerHTML = `<b>Calibration Réussie !</b> Push 3 calé sur <b>${name}</b> · Note en bas à gauche : ${NOTE_NAMES_EN[state.startPitch % 12]}${Math.floor(state.startPitch/12)-2}`;
setTimeout(() => { banner.classList.add("hidden"); }, 4000);
}
if (calibBtn) {
calibBtn.classList.remove("active");
calibBtn.textContent = `Calibré !`;
setTimeout(() => { calibBtn.textContent = "Calibrer Grille Push"; }, 3000);
}
renderGrid();
return;
}
state.activeNotes.set(pitch, velocity);
updatePadVisual(pitch, true);
if (state.activePillar === "rythme") {
handleRhythmHit(pitch, velocity);
} else if (state.activePillar === "melodie") {
handleMelodyNote(pitch, velocity);
} else {
analyzeCurrentHarmonies();
checkPedagogicalGoal();
}
notifyMax("note_on", pitch, velocity);
}
function handleNoteOff(pitch) {
state.activeNotes.delete(pitch);
updatePadVisual(pitch, false);
analyzeCurrentHarmonies();
notifyMax("note_off", pitch);
}
function updatePadVisual(pitch, isPlayed) {
const pads = document.querySelectorAll(`.pad[data-pitch="${pitch}"]`);
pads.forEach(p => {
if (isPlayed) p.classList.add("is-played");
else p.classList.remove("is-played");
});
}
function analyzeCurrentHarmonies() {
const notes = Array.from(state.activeNotes.keys()).sort((a, b) => a - b);
const symbolEl = document.getElementById("chordSymbol");
const fullEl = document.getElementById("chordFullName");
const notesEl = document.getElementById("chordNotes");
const degEl = document.getElementById("chordDegree");
const tensionEl = document.getElementById("chordTension");
const invEl = document.getElementById("chordInversion");
const suggContainer = document.getElementById("suggestionsList");
if (!symbolEl) return;
if (notes.length === 0) {
symbolEl.textContent = "Attente de frappe...";
fullEl.textContent = "Joue des notes sur ton Push 3";
notesEl.textContent = "—";
degEl.textContent = "—";
tensionEl.textContent = "Joue 3 pads ensemble pour analyser";
invEl.textContent = "—";
if (suggContainer) suggContainer.innerHTML = '<div class="placeholder-msg">Joue un accord sur le Push pour voir les suites recommandées.</div>';
state.currentChord = null;
return;
}
if (notes.length === 1) {
const pitch = notes[0];
const pc = ((pitch % 12) + 12) % 12;
const twinCount = document.querySelectorAll(`.pad[data-pitch="${pitch}"]`).length;
symbolEl.textContent = NOTE_NAMES_EN[pc];
fullEl.textContent = "Note isolée : " + NOTE_NAMES_FR[pc];
notesEl.textContent = `${NOTE_NAMES_EN[pc]} (${NOTE_NAMES_FR[pc]} · MIDI ${pitch})`;
degEl.textContent = getDegreeInScale(pc);
tensionEl.textContent = twinCount > 1
? `Présente sur ${twinCount} pads (normal en 4ths : 3 notes partagées/ligne · Sequent = 0 doublon)`
: "Note unique sur la grille";
invEl.textContent = twinCount > 1 ? `${twinCount} pads jumeaux` : "Monophonique";
if (suggContainer) suggContainer.innerHTML = '<div class="placeholder-msg">Ajoute 1 ou 2 notes pour former un accord complet.</div>';
state.currentChord = { type: "note", rootPc: pc, name: NOTE_NAMES_EN[pc] };
return;
}
const uniquePcs = [...new Set(notes.map(n => ((n % 12) + 12) % 12))];
const bassPc = ((notes[0] % 12) + 12) % 12;
let match = null;
for (let root of uniquePcs) {
const relIntervals = uniquePcs.map(pc => (pc - root + 12) % 12).sort((a, b) => a - b);
for (let chordDef of CHORD_FORMULAS) {
const formulaMod12 = [...new Set(chordDef.formula.map(i => i % 12))].sort((a, b) => a - b);
if (formulaMod12.length === relIntervals.length && formulaMod12.every((v, i) => v === relIntervals[i])) {
let inv = "Position fondamentale";
if (bassPc !== root) {
const bassInterval = (bassPc - root + 12) % 12;
if (bassInterval === 3 || bassInterval === 4) inv = "1er renv. (3ce à la basse)";
else if (bassInterval === 7) inv = "2e renv. (5te à la basse)";
else if (bassInterval >= 9) inv = "3e renv. (7e à la basse)";
else inv = "Basse sur " + NOTE_NAMES_EN[bassPc];
}
match = {
rootPc: root,
symbol: chordDef.symbol,
quality: chordDef.name,
displayName: NOTE_NAMES_EN[root] + chordDef.symbol,
fullName: NOTE_NAMES_FR[root] + " " + chordDef.fr,
tension: chordDef.tension,
bassPc: bassPc,
inversion: inv
};
break;
}
}
if (match) break;
}
if (match) {
state.currentChord = match;
symbolEl.textContent = match.displayName;
fullEl.textContent = match.fullName;
notesEl.textContent = uniquePcs.map(pc => NOTE_NAMES_EN[pc]).join(" - ");
degEl.textContent = getDegreeInScale(match.rootPc);
tensionEl.textContent = match.tension;
invEl.textContent = match.inversion;
renderSuggestions(match);
notifyMax("chord_detected", match.displayName, match.fullName);
} else {
symbolEl.textContent = notes.map(n => NOTE_NAMES_EN[((n % 12) + 12) % 12]).join(" ");
fullEl.textContent = "Cluster ou harmonie complexe";
notesEl.textContent = uniquePcs.map(pc => NOTE_NAMES_EN[pc]).join(" - ");
degEl.textContent = "—";
tensionEl.textContent = "Tension riche / polymodalité";
invEl.textContent = "Complexe";
}
}
function getDegreeInScale(pc) {
const scale = SCALE_DEFINITIONS[state.scaleName] || SCALE_DEFINITIONS["Major"];
const scalePcs = scale.intervals.map(i => (state.rootPitch + i) % 12);
const idx = scalePcs.indexOf(pc);
if (idx !== -1) {
const ROMAN = ["I", "ii", "iii", "IV", "V", "vi", "vii°"];
return ROMAN[idx] || (idx + 1).toString();
}
return "Hors-gamme";
}
function renderSuggestions(chord) {
const container = document.getElementById("suggestionsList");
if (!container) return;
container.innerHTML = "";
const root = chord.rootPc;
const isMinor = chord.symbol.includes("m") && !chord.symbol.includes("maj");
const suggestions = [];
const fourthAbove = (root + 5) % 12;
suggestions.push({
name: NOTE_NAMES_EN[fourthAbove] + (state.scaleName === "Minor" ? "m" : ""),
rootPc: fourthAbove,
cat: "Résolution Cycle",
desc: "Mouvement harmonique naturel roi.",
formula: [0, (state.scaleName === "Minor" ? 3 : 4), 7]
});
if (isMinor) {
const relMaj = (root + 3) % 12;
suggestions.push({
name: NOTE_NAMES_EN[relMaj],
rootPc: relMaj,
cat: "Relative Majeure",
desc: "Ouverture lumineuse douce.",
formula: [0, 4, 7]
});
} else {
const relMin = (root + 9) % 12;
suggestions.push({
name: NOTE_NAMES_EN[relMin] + "m",
rootPc: relMin,
cat: "Relative Mineure",
desc: "Touche mélancolique intime.",
formula: [0, 3, 7]
});
}
const fifthAbove = (root + 7) % 12;
suggestions.push({
name: NOTE_NAMES_EN[fifthAbove] + "7",
rootPc: fifthAbove,
cat: "Tension V7",
desc: "Crée une attente énergique.",
formula: [0, 4, 7, 10]
});
if (!isMinor) {
const ivMin = (root + 5) % 12;
suggestions.push({
name: NOTE_NAMES_EN[ivMin] + "m",
rootPc: ivMin,
cat: "Emprunt iv mineur",
desc: "Émotion pure & frissons pop/lofi.",
formula: [0, 3, 7]
});
}
suggestions.forEach(s => {
const pill = document.createElement("div");
pill.className = "suggestion-pill";
pill.innerHTML = `
<div class="pill-left">
<span class="pill-name">${s.name}</span>
<span class="pill-cat">${s.cat}</span>
</div>
<span class="pill-desc">${s.desc}</span>
`;
pill.addEventListener("mouseenter", () => highlightSuggestedChord(s));
pill.addEventListener("mouseleave", () => clearTargetHighlights());
pill.addEventListener("click", () => highlightSuggestedChord(s, true));
container.appendChild(pill);
});
}
function highlightSuggestedChord(sugg) {
clearTargetHighlights();
const pads = Array.from(document.querySelectorAll(".pad"));
let bestRootPad = null;
let bestRootScore = Infinity;
pads.forEach(p => {
const pitch = parseInt(p.dataset.pitch, 10);
const pc = ((pitch % 12) + 12) % 12;
if (pc !== sugg.rootPc) return;
const r = parseInt(p.dataset.row, 10);
const c = parseInt(p.dataset.col, 10);
if (c > 5 || r > 5) return;
const score = Math.abs(r - 2) * 2 + Math.abs(c - 2);
if (score < bestRootScore) {
bestRootScore = score;
bestRootPad = { el: p, pitch, r, c };
}
});
if (!bestRootPad) {
pads.forEach(p => {
const pitch = parseInt(p.dataset.pitch, 10);
if (((pitch % 12) + 12) % 12 === sugg.rootPc && !bestRootPad) {
bestRootPad = {
el: p,
pitch,
r: parseInt(p.dataset.row, 10),
c: parseInt(p.dataset.col, 10)
};
}
});
}
const primaryKeys = new Set();
const exactPitches = [];
if (bestRootPad) {
sugg.formula.forEach(interval => {
const wantedPitch = bestRootPad.pitch + interval;
exactPitches.push(wantedPitch);
let bestPad = null;
let bestDist = Infinity;
pads.forEach(p => {
if (parseInt(p.dataset.pitch, 10) !== wantedPitch) return;
const r = parseInt(p.dataset.row, 10);
const c = parseInt(p.dataset.col, 10);
const dr = r - bestRootPad.r;
const dc = c - bestRootPad.c;
const penalty = (dc < -1 ? 6 : 0) + (dr < 0 ? 6 : 0);
const dist = Math.hypot(dr * 1.2, dc) + penalty;
if (dist < bestDist) {
bestDist = dist;
bestPad = p;
}
});
if (bestPad) {
bestPad.classList.add("is-target");
primaryKeys.add(`${bestPad.dataset.row}:${bestPad.dataset.col}`);
}
});
}
pads.forEach(p => {
const pitch = parseInt(p.dataset.pitch, 10);
const key = `${p.dataset.row}:${p.dataset.col}`;
if (exactPitches.includes(pitch) && !primaryKeys.has(key)) {
p.classList.add("is-target-echo");
}
});
state.primaryTargetKeys = primaryKeys;
state.targetPads = exactPitches;
}
function updateSuggBtnUI() {
const b = document.getElementById("toggleSuggBtn");
if (!b) return;
b.textContent = state.showSuggestions ? "Notes : ON" : "Notes : OFF";
b.style.background = state.showSuggestions ? "var(--push-purple)" : "rgba(179,136,255,0.12)";
b.style.color = state.showSuggestions ? "#111" : "var(--push-purple)";
}
function highlightSuggestedPcs(pcs) {
clearTargetHighlights();
if (!state.showSuggestions || !pcs || !pcs.length) return;
const pads = document.querySelectorAll(".pad");
const primaryKeys = new Set();
const exactPitches = [];
pads.forEach(p => {
const pitch = parseInt(p.dataset.pitch, 10);
const pc = ((pitch % 12) + 12) % 12;
if (pcs.includes(pc)) {
p.classList.add("is-target");
primaryKeys.add(`${p.dataset.row}:${p.dataset.col}`);
exactPitches.push(pitch);
}
});
state.primaryTargetKeys = primaryKeys;
state.targetPads = exactPitches;
}
function clearTargetHighlights() {
document.querySelectorAll(".pad.is-target, .pad.is-target-echo").forEach(p => {
p.classList.remove("is-target", "is-target-echo");
});
state.primaryTargetKeys = new Set();
state.targetPads = [];
}
function renderTabContent() {
const container = document.getElementById("tabContent");
if (!container) return;
container.innerHTML = "";
if (state.activeTab === "defi") {
renderDefiTab(container);
} else if (state.activeTab === "formes") {
renderShapesTab(container);
} else if (state.activeTab === "gammes") {
renderScalesTab(container);
}
}
function renderDefiTab(container) {
const mission = MISSIONS[state.currentMissionIndex];
container.innerHTML = `
<div class="defi-box">
<div class="defi-header">
<span class="defi-question">${mission.title}</span>
<span class="score-badge">Score : ${state.score} pts</span>
</div>
<p style="color: var(--ink-primary); font-weight: 500;">${mission.goalText}</p>
<div class="defi-feedback" id="defiFeedback">
<strong>Indice :</strong> ${mission.hint}
</div>
<button class="next-mission-btn" id="nextMissionBtn">Passer au défi suivant ⏭</button>
</div>
`;
document.getElementById("nextMissionBtn").addEventListener("click", () => {
state.currentMissionIndex = (state.currentMissionIndex + 1) % MISSIONS.length;
renderTabContent();
});
}
function checkPedagogicalGoal() {
if (state.activeTab !== "defi") return;
const mission = MISSIONS[state.currentMissionIndex];
const fb = document.getElementById("defiFeedback");
if (!fb || !state.currentChord) return;
if (state.currentChord.rootPc === mission.rootPc && state.currentChord.symbol === mission.quality) {
fb.className = "defi-feedback success";
fb.innerHTML = `<strong>BRAVO !</strong> Tu as joué <strong>${state.currentChord.displayName}</strong> avec brio ! C'est exactement le geste physique et harmonique recherché.`;
state.score += 10;
const scoreBadge = document.querySelector(".score-badge");
if (scoreBadge) scoreBadge.textContent = `Score : ${state.score} pts`;
setTimeout(() => {
state.currentMissionIndex = (state.currentMissionIndex + 1) % MISSIONS.length;
renderTabContent();
}, 2400);
}
}
function renderShapesTab(container) {
const shapes = [
{ name: "Triade Majeure", formula: "T - 3M - 5J", desc: "Fondamentale + rangée au-dessus + quinte.", pitches: [0, 4, 7] },
{ name: "Triade Mineure", formula: "T - 3m - 5J", desc: "Tierce reculée d'un pad : douceur mélancolique.", pitches: [0, 3, 7] },
{ name: "Accord 7e Dominante", formula: "T - 3M - 5J - 7m", desc: "Empreinte 4 doigts : tension vers la quarte.", pitches: [0, 4, 7, 10] },
{ name: "Suspendu sus4", formula: "T - 4J - 5J", desc: "Quarte verticale au-dessus de la tonique.", pitches: [0, 5, 7] }
];
container.innerHTML = `
<div style="margin-bottom: 6px; color: var(--ink-secondary);">
Sur le Push, <strong>chaque accord a une géométrie universelle</strong>. La même forme de main donne le même accord partout !
</div>
<div class="shapes-grid">
${shapes.map((s, idx) => `
<div class="shape-card ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
<div class="shape-name">${s.name}</div>
<div class="shape-formula">${s.formula}</div>
<div class="shape-desc">${s.desc}</div>
</div>
`).join("")}
</div>
`;
const cards = container.querySelectorAll(".shape-card");
cards.forEach(card => {
card.addEventListener("click", () => {
cards.forEach(c => c.classList.remove("active"));
card.classList.add("active");
const s = shapes[card.dataset.idx];
highlightSuggestedChord({ rootPc: state.rootPitch, formula: s.pitches });
});
});
highlightSuggestedChord({ rootPc: state.rootPitch, formula: shapes[0].pitches });
}
function renderScalesTab(container) {
const scaleKeys = Object.keys(SCALE_DEFINITIONS);
const currentScale = SCALE_DEFINITIONS[state.scaleName] || SCALE_DEFINITIONS["Major"];
container.innerHTML = `
<div class="scales-wrapper">
<div class="scale-chips">
${scaleKeys.map(k => `
<button class="scale-chip ${k === state.scaleName ? 'active' : ''}" data-scale="${k}">
${SCALE_DEFINITIONS[k].fr}
</button>
`).join("")}
</div>
<div class="scale-info-box" id="scaleInfo">
<strong>${currentScale.fr} (${NOTE_NAMES_EN[state.rootPitch]}) :</strong> ${currentScale.mood}
<br><span style="color: var(--push-cyan);">Degrés :</span> ${currentScale.degrees.join(" · ")}
</div>
</div>
`;
container.querySelectorAll(".scale-chip").forEach(chip => {
chip.addEventListener("click", () => {
container.querySelectorAll(".scale-chip").forEach(c => c.classList.remove("active"));
chip.classList.add("active");
state.scaleName = chip.dataset.scale;
document.getElementById("scaleBadge").textContent = `${NOTE_NAMES_EN[state.rootPitch]} ${SCALE_DEFINITIONS[state.scaleName].fr}`;
renderGrid();
const sc = SCALE_DEFINITIONS[state.scaleName];
document.getElementById("scaleInfo").innerHTML = `
<strong>${sc.fr} (${NOTE_NAMES_EN[state.rootPitch]}) :</strong> ${sc.mood}
<br><span style="color: var(--push-cyan);">Degrés :</span> ${sc.degrees.join(" · ")}
`;
notifyMax("scale_change", state.scaleName);
});
});
}
function notifyMax(type, ...args) {
if (window.max && typeof window.max.outlet === "function") {
window.max.outlet(type, ...args);
}
}
const DRUM_LANES = [
{ id: "k", name: "Kick",  short: "KICK", note: 36, color: "#f87171", bg: "rgba(248,113,113,0.32)" },
{ id: "s", name: "Snare", short: "SNR",  note: 37, color: "#fbbf24", bg: "rgba(251,191,36,0.32)" },
{ id: "p", name: "Perc",  short: "PERC", note: 38, color: "#4ade80", bg: "rgba(74,222,128,0.30)" },
{ id: "h", name: "Hat",   short: "HAT",  note: 44, color: "#60a5fa", bg: "rgba(96,165,250,0.32)" },
{ id: "o", name: "Open",  short: "OPEN", note: 45, color: "#a78bfa", bg: "rgba(167,139,250,0.32)" }
];
const DRUM_LANES_BY_NOTE = Object.fromEntries(DRUM_LANES.map(l => [l.note, l]));
const RYTHM_PATTERNS = {
boombap: { bpm: 90,  k: [0, 7, 10],         s: [4, 12],     h: [0,2,4,6,8,10,12,14], o: [14],      p: [] },
house:   { bpm: 122, k: [0, 4, 8, 12],      s: [4, 12],     h: [2, 6, 10, 14],       o: [2, 10],   p: [7, 15] },
trap:    { bpm: 140, k: [0, 6, 10],         s: [8],         h: [0,1,2,4,6,8,9,10,12,14,15], o: [14], p: [3, 11] },
break:   { bpm: 128, k: [0, 10],            s: [4, 12, 15], h: [0,2,4,6,8,10,12,14], o: [6],       p: [9] },
afro:    { bpm: 105, k: [0, 4, 8, 12],      s: [3, 6, 11, 14], h: [0,2,4,6,8,10,12,14], o: [],     p: [2, 10] }
};
const MELODY_MOTIFS = [
{ name: "Boîte Penta", degs: [0, 1, 2, 3, 4], hint: "5 notes de la pentatonique — 0 fausse note." },
{ name: "Arpège Maj",  degs: [0, 2, 4],       hint: "Tonique · 3ce · 5te : ossature claire." },
{ name: "Arpège m7",   degs: [0, 2, 4, 6],    hint: "T · 3m · 5 · 7m : deep house / soul." },
{ name: "Quarte 4ths", degs: [0, 3, 4],       hint: "T + pad au-dessus (4te) + 5te." },
{ name: "Question/Rép", degs: [0, 1, 2, 4],   hint: "Monte à la 5te puis reviens sur la tonique." },
{ name: "Couleur 6te", degs: [0, 2, 4, 5],    hint: "Ajoute la 6te pour un phrasé néo-soul." }
];
const INTERVAL_LABELS = [
"Unisson", "2nde min", "2nde maj", "3ce min", "3ce maj", "4te juste",
"Triton", "5te juste", "6te min", "6te maj", "7e min", "7e maj", "Octave"
];
let drumAudioCtx = null;
let rythTimer = null;
function getDrumAudioCtx() {
if (!drumAudioCtx) {
const AC = window.AudioContext || window.webkitAudioContext;
if (AC) drumAudioCtx = new AC();
}
if (drumAudioCtx && drumAudioCtx.state === "suspended") {
drumAudioCtx.resume().catch(() => {});
}
return drumAudioCtx;
}
function playDrumSynth(laneId, vel = 100) {
if (!state.rythKitSound) return;
const ctx = getDrumAudioCtx();
if (!ctx) return;
const now = ctx.currentTime;
const gainVal = Math.max(0.12, Math.min(1, vel / 127)) * 0.45;
if (laneId === "k") {
const osc = ctx.createOscillator();
const g = ctx.createGain();
osc.type = "sine";
osc.frequency.setValueAtTime(145, now);
osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
g.gain.setValueAtTime(gainVal, now);
g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
osc.connect(g).connect(ctx.destination);
osc.start(now);
osc.stop(now + 0.23);
} else if (laneId === "s" || laneId === "h" || laneId === "o") {
const dur = laneId === "o" ? 0.22 : (laneId === "s" ? 0.14 : 0.05);
const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
const data = buf.getChannelData(0);
for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
const src = ctx.createBufferSource();
src.buffer = buf;
const filt = ctx.createBiquadFilter();
filt.type = laneId === "s" ? "bandpass" : "highpass";
filt.frequency.value = laneId === "s" ? 1800 : 7500;
const g = ctx.createGain();
g.gain.setValueAtTime(gainVal * (laneId === "s" ? 0.9 : 0.55), now);
g.gain.exponentialRampToValueAtTime(0.001, now + dur);
src.connect(filt).connect(g).connect(ctx.destination);
src.start(now);
if (laneId === "s") {
const body = ctx.createOscillator();
const bg = ctx.createGain();
body.frequency.setValueAtTime(190, now);
body.frequency.exponentialRampToValueAtTime(110, now + 0.07);
bg.gain.setValueAtTime(gainVal * 0.6, now);
bg.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
body.connect(bg).connect(ctx.destination);
body.start(now);
body.stop(now + 0.1);
}
} else {
const osc = ctx.createOscillator();
const g = ctx.createGain();
osc.type = "triangle";
osc.frequency.setValueAtTime(520, now);
osc.frequency.exponentialRampToValueAtTime(240, now + 0.08);
g.gain.setValueAtTime(gainVal * 0.65, now);
g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
osc.connect(g).connect(ctx.destination);
osc.start(now);
osc.stop(now + 0.11);
}
}
function setPillar(pillar, syncToLive = true) {
if (!["rythme", "harmonie", "melodie"].includes(pillar)) pillar = "harmonie";
state.activePillar = pillar;
document.querySelectorAll(".pillar-pill").forEach(btn => {
btn.classList.toggle("active", btn.dataset.pillar === pillar);
});
const pHar = document.getElementById("harmoniePanel");
const pMel = document.getElementById("melodiePanel");
const pRyt = document.getElementById("rythmePanel");
if (pHar) pHar.classList.toggle("hidden", pillar !== "harmonie");
if (pMel) pMel.classList.toggle("hidden", pillar !== "melodie");
if (pRyt) pRyt.classList.toggle("hidden", pillar !== "rythme");
if (pillar !== "rythme" && state.rythPlaying) stopRhythmLoop();
const suggBtn = document.getElementById("toggleSuggBtn");
if (suggBtn) suggBtn.style.display = (pillar === "harmonie") ? "" : "none";
const secTitle = document.querySelector(".sec-title");
if (secTitle) {
secTitle.textContent = pillar === "rythme"
? "PUSH 3 — DRUM PADS (8×8 · DWET)"
: (pillar === "melodie" ? "PUSH 3 — GRILLE MÉLODIQUE (8×8)" : "PUSH 3 — GRILLE 64 PADS (8×8)");
}
renderGrid();
if (pillar === "melodie") renderMelodyPanel();
if (pillar === "rythme") renderRhythmStepGrid();
if (syncToLive) {
sendActionToLive("set_pillar", pillar);
}
}
function initPillarControls() {
document.querySelectorAll(".pillar-pill").forEach(btn => {
btn.addEventListener("click", () => setPillar(btn.dataset.pillar, true));
});
const clearBtn = document.getElementById("meloClearTrailBtn");
if (clearBtn) {
clearBtn.addEventListener("click", () => {
state.melodyTrail = [];
state.lastMelodyPitch = null;
state.prevMelodyPitch = null;
const trailEl = document.getElementById("meloPhraseTrail");
if (trailEl) trailEl.textContent = "—";
renderGrid();
});
}
const playBtn = document.getElementById("rythPlayBtn");
if (playBtn) {
playBtn.addEventListener("click", () => {
if (state.rythPlaying) stopRhythmLoop();
else startRhythmLoop();
});
}
const kitBtn = document.getElementById("rythKitSoundBtn");
if (kitBtn) {
kitBtn.addEventListener("click", () => {
state.rythKitSound = !state.rythKitSound;
kitBtn.textContent = state.rythKitSound ? "Kit Synthé : ON" : "Kit Synthé : OFF";
kitBtn.classList.toggle("active", state.rythKitSound);
});
}
const patSel = document.getElementById("rythPatternSel");
if (patSel) {
patSel.addEventListener("change", () => {
state.rythPattern = patSel.value;
const pat = RYTHM_PATTERNS[state.rythPattern];
if (pat && !isLiveSseActive) {
state.tempo = pat.bpm;
const tb = document.getElementById("rythTempoBadge");
if (tb) tb.textContent = `${state.tempo} BPM`;
}
renderRhythmStepGrid();
if (state.rythPlaying) {
stopRhythmLoop();
startRhythmLoop();
}
});
}
}
function handleMelodyNote(pitch, vel) {
state.prevMelodyPitch = state.lastMelodyPitch;
state.lastMelodyPitch = pitch;
state.melodyTrail.push(pitch);
if (state.melodyTrail.length > 8) state.melodyTrail.shift();
const pc = ((pitch % 12) + 12) % 12;
const oct = Math.floor(pitch / 12) - 1;
const scale = SCALE_DEFINITIONS[state.scaleName] || SCALE_DEFINITIONS["Major"];
const rel = ((pc - state.rootPitch) % 12 + 12) % 12;
const degIdx = scale.intervals.indexOf(rel);
const degLabel = degIdx !== -1 ? `Degré ${scale.degrees[degIdx]}` : "Hors gamme (chromatique)";
const symEl = document.getElementById("meloNoteSymbol");
const degEl = document.getElementById("meloDegreeName");
const intEl = document.getElementById("meloIntervalTag");
const trEl = document.getElementById("meloPhraseTrail");
if (symEl) symEl.textContent = `${NOTE_NAMES_EN[pc]}${oct} · ${NOTE_NAMES_FR[pc]}`;
if (degEl) degEl.textContent = `${degLabel} — ${NOTE_NAMES_EN[state.rootPitch]} ${scale.fr}`;
if (intEl) {
if (state.prevMelodyPitch !== null) {
const diff = pitch - state.prevMelodyPitch;
const absD = Math.abs(diff);
const arrow = diff > 0 ? "↑" : (diff < 0 ? "↓" : "=");
const lbl = absD <= 12 ? INTERVAL_LABELS[absD] : `${absD} st`;
intEl.textContent = `${arrow} ${diff > 0 ? "+" : ""}${diff} st (${lbl})`;
} else {
intEl.textContent = "1re note";
}
}
if (trEl) {
trEl.textContent = state.melodyTrail.map(p => NOTE_NAMES_EN[((p % 12) + 12) % 12]).join(" → ");
}
document.querySelectorAll(".pad.is-trail").forEach(el => el.classList.remove("is-trail"));
state.melodyTrail.forEach(p => {
if (!state.activeNotes.has(p)) {
document.querySelectorAll(`.pad[data-pitch="${p}"]`).forEach(el => el.classList.add("is-trail"));
}
});
}
function renderMelodyPanel() {
const motifsBox = document.getElementById("meloMotifsGrid");
const degsBox = document.getElementById("meloDegreesBar");
const scale = SCALE_DEFINITIONS[state.scaleName] || SCALE_DEFINITIONS["Major"];
if (motifsBox) {
motifsBox.innerHTML = MELODY_MOTIFS.map((m, i) => `
<button class="melo-motif-btn ${i === state.activeMotifIdx ? "active" : ""}" data-motif="${i}">${m.name}</button>
`).join("");
motifsBox.querySelectorAll(".melo-motif-btn").forEach(btn => {
btn.addEventListener("click", () => {
const idx = parseInt(btn.dataset.motif, 10);
state.activeMotifIdx = (state.activeMotifIdx === idx) ? -1 : idx;
renderMelodyPanel();
if (state.activeMotifIdx >= 0) {
const m = MELODY_MOTIFS[state.activeMotifIdx];
const pcs = m.degs.map(d => (state.rootPitch + scale.intervals[d % scale.intervals.length]) % 12);
highlightSuggestedPcs(pcs);
const hint = document.getElementById("meloHintText");
if (hint) hint.textContent = m.hint;
} else {
clearTargetHighlights();
}
});
});
}
if (degsBox) {
degsBox.innerHTML = scale.intervals.map((iv, i) => {
const pc = (state.rootPitch + iv) % 12;
return `<button class="melo-deg-chip" data-pc="${pc}"><strong>${scale.degrees[i]}</strong>${NOTE_NAMES_EN[pc]}</button>`;
}).join("");
degsBox.querySelectorAll(".melo-deg-chip").forEach(chip => {
chip.addEventListener("click", () => {
const pc = parseInt(chip.dataset.pc, 10);
highlightSuggestedPcs([pc]);
});
});
}
}
function handleRhythmHit(pitch, vel) {
const lane = DRUM_LANES_BY_NOTE[pitch];
state.drumHits++;
const name = lane ? `${lane.name} (Pad ${pitch})` : `Pad ${pitch}`;
const hitEl = document.getElementById("rythLastHit");
const velFill = document.getElementById("rythVelFill");
const velVal = document.getElementById("rythVelVal");
const statEl = document.getElementById("rythHitsStat");
if (hitEl) hitEl.textContent = name;
if (velFill) velFill.style.width = `${Math.round((vel / 127) * 100)}%`;
if (velVal) velVal.textContent = String(vel);
if (statEl) statEl.textContent = `${state.drumHits} frappes`;
if (!isLiveSseActive) {
playDrumSynth(lane ? lane.id : "p", vel);
}
if (lane && state.rythStep >= 0) {
const cell = document.querySelector(`.ryth-step-cell[data-lane="${lane.id}"][data-step="${state.rythStep}"]`);
if (cell) {
cell.classList.add("live-hit");
setTimeout(() => cell.classList.remove("live-hit"), 180);
}
}
}
function renderRhythmStepGrid() {
const grid = document.getElementById("rythStepGrid");
if (!grid) return;
const pat = RYTHM_PATTERNS[state.rythPattern] || RYTHM_PATTERNS.boombap;
grid.innerHTML = DRUM_LANES.map(lane => {
const steps = pat[lane.id] || [];
const cells = Array.from({ length: 16 }, (_, s) => {
const on = steps.includes(s);
const beat = (s % 4 === 0) ? " beat-start" : "";
const style = on ? `style="background:${lane.color}"` : "";
return `<div class="ryth-step-cell${on ? " on" : ""}${beat}" data-lane="${lane.id}" data-step="${s}" ${style}></div>`;
}).join("");
return `<div class="ryth-lane-row"><span class="ryth-lane-lbl" style="color:${lane.color}">${lane.name}</span>${cells}</div>`;
}).join("");
}
function startRhythmLoop() {
stopRhythmLoop();
state.rythPlaying = true;
state.rythStep = -1;
const btn = document.getElementById("rythPlayBtn");
if (btn) btn.textContent = "■ Stop Groove";
const stepMs = (60 / Math.max(40, Math.min(240, state.tempo || 120)) / 4) * 1000;
const tick = () => {
state.rythStep = (state.rythStep + 1) % 16;
document.querySelectorAll(".ryth-step-cell.playhead").forEach(el => el.classList.remove("playhead"));
document.querySelectorAll(`.ryth-step-cell[data-step="${state.rythStep}"]`).forEach(el => el.classList.add("playhead"));
const pat = RYTHM_PATTERNS[state.rythPattern] || RYTHM_PATTERNS.boombap;
DRUM_LANES.forEach(lane => {
if ((pat[lane.id] || []).includes(state.rythStep)) {
playDrumSynth(lane.id, 88);
}
});
};
tick();
rythTimer = setInterval(tick, stepMs);
}
function stopRhythmLoop() {
state.rythPlaying = false;
state.rythStep = -1;
if (rythTimer) {
clearInterval(rythTimer);
rythTimer = null;
}
document.querySelectorAll(".ryth-step-cell.playhead").forEach(el => el.classList.remove("playhead"));
const btn = document.getElementById("rythPlayBtn");
if (btn) btn.textContent = "▶ Métronome / Groove";
}
const FLOW_CHALLENGES = {
rythme: [
{ min: 10, title: "Tresillo 3+3+2", tip: "Découpe ton groove en 3+3+2 croches (Kick + Perc)." },
{ min: 5,  title: "2 pads seulement", tip: "Kick + Snare uniquement : joue sur les ghost notes douces." },
{ min: 5,  title: "Capture MIDI yeux fermés", tip: "Joue 2 min sans REC, puis Cmd+Shift+C (zéro pression)." },
{ min: 10, title: "Écouter debout", tip: "Lève-toi : si ton bassin bouge, le groove est validé." },
{ min: 10, title: "Recadrage d'erreur", tip: "Transforme une frappe décalée en syncope volontaire." }
],
harmonie: [
{ min: 5,  title: "2 accords pendant 5'", tip: "Fais vivre I → IV (ou i → iv) uniquement par le rythme." },
{ min: 10, title: "Emprunt nostalgique iv", tip: "Passe du majeur au iv mineur pour la couleur cinéma." },
{ min: 10, title: "1 seul doigt qui bouge", tip: "Garde 2 notes communes et déplace 1 seul pad." },
{ min: 15, title: "Enfant Créateur (IFS)", tip: "Explore des formes inconnues sans juger, garde 1 surprise." },
{ min: 5,  title: "Capture MIDI au ressenti", tip: "Plaque des accords yeux fermés sans REC, puis Cmd+Shift+C." }
],
melodie: [
{ min: 5,  title: "3 notes max", tip: "Raconte une histoire complète avec seulement T · 3 · 5." },
{ min: 5,  title: "Écoute intérieure (15s)", tip: "Coupe le son 15s, entends ta phrase, joue-la d'un trait." },
{ min: 10, title: "Question / Réponse", tip: "Monte vers la 5te, laisse un silence, reviens sur T." },
{ min: 15, title: "Stratégie Mozart", tip: "Suis uniquement les intervalles qui te font du bien." },
{ min: 10, title: "Tâtonnement Freinet", tip: "Passe en Chromatique et transforme une note hors-gamme en tension." }
]
};
function showChallengeBanner(ch) {
const b = document.getElementById("challengeBanner");
if (!b || !ch) return;
b.classList.remove("hidden");
const t = document.getElementById("chTimeTag");
const ttl = document.getElementById("chTitle");
const tip = document.getElementById("chTip");
if (t) t.textContent = `${ch.min || 10} min`;
if (ttl) ttl.textContent = ch.title || "Défi Flow";
if (tip) tip.textContent = ch.tip || "";
}
function triggerFlowChallenge() {
if (isLiveSseActive) {
sendActionToLive("draw_challenge", 1);
return;
}
const pool = FLOW_CHALLENGES[state.activePillar] || FLOW_CHALLENGES.harmonie;
const pick = pool[Math.floor(Math.random() * pool.length)];
showChallengeBanner(pick);
}
document.addEventListener("DOMContentLoaded", () => {
document.getElementById("drawChallengeBtn")?.addEventListener("click", triggerFlowChallenge);
document.getElementById("chNextBtn")?.addEventListener("click", triggerFlowChallenge);
});
