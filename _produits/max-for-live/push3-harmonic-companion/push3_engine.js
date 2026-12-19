/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
inlets = 1;
outlets = 6;
var liveSetApi = null;
var scaleObserver = null;
var rootNoteObserver = null;
var tempoObserver = null;
var isInitialized = false;
var activeNotes = {};
var currentRootNote = 0;
var currentScaleName = "Major";
var currentScaleMode = 0;
var currentStartPitch = 36;
var currentRowStride = 5;
var currentLayoutName = "4ths";
var PILLARS = ["harmonie", "melodie"];
var currentPillar = "harmonie";
var currentTempo = 120;
var TIMER_OPTIONS = [5, 10, 15, 20, 30, 45];
var PILLAR_DEFAULT_MIN = { "harmonie": 15, "melodie": 15 };
var sessionSec = 0;
var timerLimitSec = 15 * 60;
var CHALLENGES = {
"rythme": [
{ min: 10, title: "Tresillo 3+3+2", tip: "Découpe ton groove en 3+3+2 croches (Kick + Perc)." },
{ min: 5,  title: "2 pads seulement", tip: "Kick + Snare uniquement : joue sur les ghost notes douces." },
{ min: 5,  title: "Capture MIDI yeux fermés", tip: "Joue 2 min sans REC, puis Cmd+Shift+C (zéro pression)." },
{ min: 10, title: "Écouter debout", tip: "Lève-toi : si ton bassin bouge, le groove est validé." },
{ min: 10, title: "Recadrage d'erreur", tip: "Transforme une frappe décalée en syncope volontaire." }
],
"harmonie": [
{ min: 5,  title: "2 accords pendant 5'", tip: "Fais vivre I -> IV (ou i -> iv) uniquement par le rythme." },
{ min: 10, title: "Emprunt nostalgique iv", tip: "Passe du majeur au iv mineur pour la couleur cinéma." },
{ min: 10, title: "1 seul doigt qui bouge", tip: "Garde 2 notes communes et déplace 1 seul pad." },
{ min: 15, title: "Enfant Créateur (IFS)", tip: "Explore des formes inconnues sans juger, garde 1 surprise." },
{ min: 5,  title: "Capture MIDI au ressenti", tip: "Plaque des accords yeux fermés sans REC, puis Cmd+Shift+C." }
],
"melodie": [
{ min: 5,  title: "3 notes max", tip: "Raconte une histoire complète avec seulement T · 3 · 5." },
{ min: 5,  title: "Écoute intérieure (15s)", tip: "Coupe le son 15s, entends ta phrase, joue-la d'un trait." },
{ min: 10, title: "Question / Réponse", tip: "Monte vers la 5te, laisse un silence, reviens sur T." },
{ min: 15, title: "Stratégie Mozart", tip: "Suis uniquement les intervalles qui te font du bien." },
{ min: 10, title: "Tâtonnement Freinet", tip: "Passe en Chromatique et transforme une note hors-gamme en tension." }
]
};
var activeChallenge = null;
var lastChallengeIdx = -1;
function draw_challenge() {
var list = CHALLENGES[currentPillar] || CHALLENGES["harmonie"];
var idx = Math.floor(Math.random() * list.length);
if (list.length > 1 && idx === lastChallengeIdx) idx = (idx + 1) % list.length;
lastChallengeIdx = idx;
activeChallenge = list[idx];
var tIdx = TIMER_OPTIONS.indexOf(activeChallenge.min);
if (tIdx !== -1) {
timerLimitSec = TIMER_OPTIONS[tIdx] * 60;
sessionSec = 0;
outlet(2, "timer_menu", tIdx);
updateTimerUI();
}
outlet(3, "sync_challenge", activeChallenge.title + " || " + activeChallenge.tip + " || " + activeChallenge.min);
updateUI();
}
function pad2(n) { return (n < 10 ? "0" : "") + n; }
function fmtMMSS(sec) {
sec = Math.max(0, Math.floor(sec));
return pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
}
function updateTimerUI() {
if (sessionSec >= timerLimitSec) {
outlet(2, "timer", "PAUSE " + fmtMMSS(sessionSec) + "!");
} else {
outlet(2, "timer", fmtMMSS(sessionSec) + " / " + fmtMMSS(timerLimitSec));
}
}
function applyPillarDefaultTime(pillar) {
var mins = PILLAR_DEFAULT_MIN[pillar] || 15;
var idx = TIMER_OPTIONS.indexOf(mins);
if (idx === -1) idx = 2;
timerLimitSec = TIMER_OPTIONS[idx] * 60;
outlet(2, "timer_menu", idx);
updateTimerUI();
}
var melodyTrail = [];
var lastMelodyPitch = null;
var prevMelodyPitch = null;
var lastDrumHit = null;
var lastDrumTime = 0;
var drumHitCount = 0;
var DRUM_PAD_NAMES = {
36: "Kick", 37: "Snare", 38: "Perc", 39: "Clap",
40: "Snare 2", 41: "Tom Low", 42: "Hat Cl", 43: "Tom Mid",
44: "Hat", 45: "Open Hat", 46: "Open 2", 47: "Tom Hi",
48: "Perc 2", 49: "Crash", 50: "Ride", 51: "Rim"
};
var INTERVAL_NAMES = [
"Unisson", "2nde min", "2nde maj", "3ce min", "3ce maj", "4te juste",
"Triton", "5te juste", "6te min", "6te maj", "7e min", "7e maj", "Octave"
];
function normalizePillar(val) {
if (typeof val === "number") return PILLARS[val] || "harmonie";
var s = String(val || "").toLowerCase();
if (s === "1" || s === "melodie" || s === "mélodie" || s === "m") return "melodie";
return "harmonie";
}
var isHelpMode = false;
var isQuizMode = false;
var showSuggestions = 0;
var padsLedEnabled = true;
var prevPadLeds = {};
var currentSuggestedPcs = [];
var NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
var NOTE_NAMES_FR = ["Do", "Do#", "Ré", "Ré#", "Mi", "Fa", "Fa#", "Sol", "Sol#", "La", "La#", "Si"];
var SCALE_INTERVALS = {
"Major": [0, 2, 4, 5, 7, 9, 11],
"Minor": [0, 2, 3, 5, 7, 8, 10],
"Dorian": [0, 2, 3, 5, 7, 9, 10],
"Mixolydian": [0, 2, 4, 5, 7, 9, 10],
"Lydian": [0, 2, 4, 6, 7, 9, 11],
"Phrygian": [0, 1, 3, 5, 7, 8, 10],
"Locrian": [0, 1, 3, 5, 6, 8, 10],
"Pentatonic": [0, 2, 4, 7, 9],
"Minor Pentatonic": [0, 3, 5, 7, 10],
"Blues": [0, 3, 5, 6, 7, 10],
"Harmonic Minor": [0, 2, 3, 5, 7, 8, 11],
"Melodic Minor": [0, 2, 3, 5, 7, 9, 11]
};
var SCALE_NAMES = [
"Major", "Minor", "Dorian", "Mixolydian", "Lydian",
"Phrygian", "Locrian", "Pentatonic", "Minor Pentatonic",
"Blues", "Harmonic Minor", "Melodic Minor"
];
var CHORD_DEFS = [
{ name: "Majeur", sym: "", formula: [0, 4, 7], tension: "Repos absolu, lumineux et stable." },
{ name: "Mineur", sym: "m", formula: [0, 3, 7], tension: "Couleur sombre, introspective et douce." },
{ name: "7e dominante", sym: "7", formula: [0, 4, 7, 10], tension: "Forte tension dynamique, appelle la résolution." },
{ name: "Majeur 7", sym: "maj7", formula: [0, 4, 7, 11], tension: "Son aérien, raffiné, jazz et cinématique." },
{ name: "Mineur 7", sym: "m7", formula: [0, 3, 7, 10], tension: "Velouté, élégant, soul et downtempo." },
{ name: "Demi-diminué", sym: "m7b5", formula: [0, 3, 6, 10], tension: "Suspense mystérieux, préparation de cadence." },
{ name: "Diminué 7", sym: "dim7", formula: [0, 3, 6, 9], tension: "Tension symétrique maximale, accord de passage." },
{ name: "Suspendu 4", sym: "sus4", formula: [0, 5, 7], tension: "Attente lumineuse sans tierce, flottant." },
{ name: "Suspendu 2", sym: "sus2", formula: [0, 2, 7], tension: "Ouverture moderne et claire." },
{ name: "Augmenté", sym: "aug", formula: [0, 4, 8], tension: "Flottement onirique et spatial." },
{ name: "9e dominante", sym: "9", formula: [0, 4, 7, 10, 14], tension: "Richesse funk/blues, couleur brillante." },
{ name: "Mineur 9", sym: "m9", formula: [0, 3, 7, 10, 14], tension: "Profondeur nocturne sophistiquée." },
{ name: "Majeur 9", sym: "maj9", formula: [0, 4, 7, 11, 14], tension: "Nuage planant, clarté moderne." },
{ name: "Add 9", sym: "add9", formula: [0, 4, 7, 14], tension: "Triade enrichie, éclat pop/rock." }
];
var ALL_CHORD_NAMES = ["—", "Prêt", "Cluster"];
for (var r_idx = 0; r_idx < NOTE_NAMES.length; r_idx++) {
for (var q_idx = 0; q_idx < CHORD_DEFS.length; q_idx++) {
ALL_CHORD_NAMES.push(NOTE_NAMES[r_idx] + CHORD_DEFS[q_idx].sym);
}
}
var DEGREES_LIST = [
"—",
"I · Tonic",
"ii · Sus",
"iii · Med",
"IV · Sous",
"V · Dom",
"vi · Rel",
"vii° · Sens",
"Hors gamme"
];
var BASS_LIST = [
"Fondam.",
"1er renv",
"2e renv",
"3e renv",
"Basse alt"
];
var TENSIONS_LIST = [
"Attente",
"Repos",
"Sombre",
"Tension",
"Aérien",
"Velouté",
"Suspense",
"Maximal",
"Flottant",
"Ouvert",
"Onirique",
"Funk / 9",
"Profond",
"Nuage",
"Éclat",
"Note",
"Dyade",
"Cluster"
];
function findChordIndex(sym) {
if (!sym || sym === "—") return 0;
if (sym === "Prêt" || sym.indexOf("Prêt") !== -1) return 1;
if (sym === "Cluster" || sym.indexOf("Cluster") !== -1) return 2;
var idx = ALL_CHORD_NAMES.indexOf(sym);
return idx !== -1 ? idx : 0;
}
function getDegreeIndex(degStr) {
if (!degStr || degStr === "—") return 0;
for (var i = 1; i < DEGREES_LIST.length; i++) {
var prefix = DEGREES_LIST[i].split(" ")[0];
if (degStr.indexOf(prefix) !== -1) return i;
}
if (degStr.indexOf("Hors") !== -1) return 8;
return 0;
}
function getTensionIndex(defSym, pitchesLen) {
if (pitchesLen === 0) return 0;
if (pitchesLen === 1) return 15;
if (pitchesLen === 2) return 16;
if (!defSym && defSym !== "") return 17;
var map = {
"": 1,
"m": 2,
"7": 3,
"maj7": 4,
"m7": 5,
"m7b5": 6,
"dim7": 7,
"sus4": 8,
"sus2": 9,
"aug": 10,
"9": 11,
"m9": 12,
"maj9": 13,
"add9": 14
};
return map[defSym] !== undefined ? map[defSym] : 1;
}
function getPitchAt(row, col) {
var baseRootPitch = currentStartPitch + currentRootNote;
if (currentScaleMode === 1) {
var intervals = SCALE_INTERVALS[currentScaleName] || SCALE_INTERVALS["Major"];
var scaleLen = intervals.length;
var rowDegStep = currentRowStride === 8 ? 8 : (currentRowStride <= 4 ? 2 : 3);
var degreeIndex = (row * rowDegStep) + col;
var octaveOffset = Math.floor(degreeIndex / scaleLen);
var scaleStep = ((degreeIndex % scaleLen) + scaleLen) % scaleLen;
return baseRootPitch + (octaveOffset * 12) + intervals[scaleStep];
} else {
return baseRootPitch + (row * currentRowStride) + col;
}
}
function syncGridUI() {
outlet(1, "state", currentRootNote, currentScaleName, currentScaleMode, currentRowStride, currentStartPitch, showSuggestions, currentPillar);
var pKeys = Object.keys(activeNotes);
if (pKeys.length > 0) {
var nums = [];
for (var i = 0; i < pKeys.length; i++) nums.push(parseInt(pKeys[i], 10));
outlet(1, ["active"].concat(nums));
} else {
outlet(1, "clear_active");
}
if (currentPillar === "melodie" && melodyTrail.length > 0) {
outlet(1, ["trail"].concat(melodyTrail));
} else {
outlet(1, "clear_trail");
}
if (currentPillar === "harmonie" && showSuggestions === 1 && currentSuggestedPcs && currentSuggestedPcs.length > 0) {
outlet(1, ["suggestions"].concat(currentSuggestedPcs));
} else {
outlet(1, "clear_suggestions");
}
}
function broadcastState() {
outlet(3, "sync_scale", currentRootNote, currentScaleName, currentScaleMode, currentRowStride, currentStartPitch, showSuggestions, currentPillar, currentTempo);
syncGridUI();
}
function analyzeChordAndSuggest(pitches) {
if (!pitches || pitches.length === 0) {
return {
chordLabel: "Prêt · Joue sur Push",
suggestLabel: "Joue un accord pour voir les suites",
degree: "Degré : —",
tension: "Sensation : Attente de notes sur le Push.",
desc: "Pourquoi : Joue 3 pads pour analyser.",
bassIdx: 0,
targetPcs: [],
suggestions: []
};
}
if (pitches.length === 1) {
var p = parseInt(pitches[0], 10);
var pc = ((p % 12) + 12) % 12;
var noteName = NOTE_NAMES[pc] + " (" + NOTE_NAMES_FR[pc] + ")";
var fourth = (pc + 5) % 12;
var fifth = (pc + 7) % 12;
var deg = getDegree(pc);
var singleSuggestions = [
{ name: NOTE_NAMES[fourth], pcs: [fourth], reason: "Quarte consonante" },
{ name: NOTE_NAMES[fifth], pcs: [fifth], reason: "Quinte d'assise" },
{ name: NOTE_NAMES[(pc + 4) % 12], pcs: [(pc + 4) % 12], reason: "Tierce Majeure" },
{ name: NOTE_NAMES[(pc + 3) % 12], pcs: [(pc + 3) % 12], reason: "Tierce Mineure" }
];
return {
chordLabel: "Note : " + noteName,
suggestLabel: "Consonances : " + NOTE_NAMES[fourth] + " (4te) · " + NOTE_NAMES[fifth] + " (5te)",
degree: "Degré : " + deg,
tension: "Sensation : Note isolée, tonique potentielle.",
desc: "Pourquoi : La quarte et la quinte apportent l'assise harmonique fondamentale.",
bassIdx: 0,
targetPcs: [fourth, fifth],
suggestions: singleSuggestions
};
}
if (pitches.length === 2) {
var p1 = parseInt(pitches[0], 10);
var p2 = parseInt(pitches[1], 10);
var semitones = Math.abs(p2 - p1) % 12;
var rootPc = ((p1 % 12) + 12) % 12;
var otherPc = ((p2 % 12) + 12) % 12;
var intervalName = "Intervalle";
if (semitones === 7 || semitones === 5) intervalName = "Quinte (Power Chord)";
else if (semitones === 4 || semitones === 8) intervalName = "Tierce Majeure";
else if (semitones === 3 || semitones === 9) intervalName = "Tierce Mineure";
else if (semitones === 10 || semitones === 2) intervalName = "7e / 2nde";
var thirdMaj = (rootPc + 4) % 12;
var thirdMin = (rootPc + 3) % 12;
var fifthPc = (rootPc + 7) % 12;
var dyadSuggestions = [
{ name: NOTE_NAMES[rootPc], pcs: [rootPc, thirdMaj, fifthPc], reason: "Compléter en Majeur" },
{ name: NOTE_NAMES[rootPc] + "m", pcs: [rootPc, thirdMin, fifthPc], reason: "Compléter en Mineur" },
{ name: NOTE_NAMES[(rootPc + 5) % 12], pcs: [(rootPc + 5) % 12], reason: "Quarte sous-jacente" },
{ name: NOTE_NAMES[(rootPc + 7) % 12], pcs: [(rootPc + 7) % 12], reason: "Quinte dominante" }
];
return {
chordLabel: intervalName + " : " + NOTE_NAMES[rootPc] + "-" + NOTE_NAMES[otherPc],
suggestLabel: "Compléter : Tierce " + NOTE_NAMES[thirdMaj] + "/" + NOTE_NAMES[thirdMin] + " ou 5te " + NOTE_NAMES[fifthPc],
degree: "Degré : Dyade " + getDegree(rootPc),
tension: "Sensation : Accord incomplet (ajoute un 3e pad pour la triade).",
desc: "Pourquoi : Une tierce fixe le mode (Majeur/Mineur), la quinte assure la stabilité.",
bassIdx: 0,
targetPcs: [thirdMaj, thirdMin, fifthPc],
suggestions: dyadSuggestions
};
}
var numPitches = [];
for (var i = 0; i < pitches.length; i++) {
numPitches.push(parseInt(pitches[i], 10));
}
numPitches.sort(function(a, b) { return a - b; });
var detected = matchChord(numPitches);
if (!detected) {
var basePc = ((numPitches[0] % 12) + 12) % 12;
return {
chordLabel: "Cluster / Complexe",
suggestLabel: "Suites : Cherche une triade plus stable",
degree: "Degré : Chromatique",
tension: "Sensation : Tension dissonante ou harmonie étendue.",
desc: "Pourquoi : Relâche un doigt pour clarifier la fondamentale.",
bassIdx: 0,
targetPcs: [(basePc + 5) % 12, (basePc + 7) % 12],
suggestions: []
};
}
var rootPc = detected.rootPc;
var chordName = NOTE_NAMES[rootPc] + detected.def.sym;
var deg = getDegree(rootPc);
var suggestions = getNextChords(rootPc, detected.def.sym);
var bassPitch = numPitches[0];
var bassPc = ((bassPitch % 12) + 12) % 12;
var bassIdx = 0;
if (bassPc !== rootPc) {
var bassInterval = (bassPc - rootPc + 12) % 12;
if (bassInterval === 3 || bassInterval === 4) bassIdx = 1;
else if (bassInterval === 6 || bassInterval === 7) bassIdx = 2;
else if (bassInterval >= 9 && bassInterval <= 11) bassIdx = 3;
else bassIdx = 4;
}
var suggestNames = [];
var targetPcs = [];
for (var s = 0; s < suggestions.length && s < 4; s++) {
suggestNames.push(suggestions[s].name);
for (var tp = 0; tp < suggestions[s].pcs.length; tp++) {
if (targetPcs.indexOf(suggestions[s].pcs[tp]) === -1) {
targetPcs.push(suggestions[s].pcs[tp]);
}
}
}
var explanations = [];
for (var e = 0; e < suggestions.length && e < 2; e++) {
explanations.push("• " + suggestions[e].name + " : " + suggestions[e].reason);
}
return {
detectedRootPc: rootPc,
detectedDef: detected.def,
chordLabel: chordName + " (" + NOTE_NAMES_FR[rootPc] + " " + detected.def.name + ")",
suggestLabel: "Suites : " + suggestNames.join("  ·  "),
degree: "Degré : " + deg,
tension: "Sensation : " + detected.def.tension,
desc: explanations.join("\n"),
bassIdx: bassIdx,
targetPcs: targetPcs,
suggestions: suggestions
};
}
function matchChord(pitches) {
var pcsSet = {};
for (var i = 0; i < pitches.length; i++) {
pcsSet[((pitches[i] % 12) + 12) % 12] = true;
}
var uniquePcs = [];
for (var k in pcsSet) {
uniquePcs.push(parseInt(k, 10));
}
for (var p = 0; p < uniquePcs.length; p++) {
var candidateRoot = uniquePcs[p];
for (var c = 0; c < CHORD_DEFS.length; c++) {
var def = CHORD_DEFS[c];
if (def.formula.length > uniquePcs.length) continue;
var matchCount = 0;
for (var f = 0; f < def.formula.length; f++) {
var neededPc = (candidateRoot + def.formula[f]) % 12;
if (pcsSet[neededPc]) matchCount++;
}
if (matchCount === def.formula.length) {
return { rootPc: candidateRoot, def: def };
}
}
}
return null;
}
function getDegree(pc) {
var intervals = SCALE_INTERVALS[currentScaleName] || SCALE_INTERVALS["Major"];
var diff = ((pc - currentRootNote) % 12 + 12) % 12;
var idx = intervals.indexOf(diff);
if (idx !== -1) {
var ROMAN = ["I (Tonique)", "ii (Sus-tonique)", "iii (Médiante)", "IV (Sous-dominante)", "V (Dominante)", "vi (Sus-dominante)", "vii° (Sensible)"];
return ROMAN[idx] || (idx + 1).toString();
}
return "Hors gamme";
}
function getNextChords(rootPc, chordSym) {
var isMinor = (chordSym.indexOf("m") !== -1 && chordSym.indexOf("maj") === -1);
var fourth = (rootPc + 5) % 12;
var fifth = (rootPc + 7) % 12;
var relMin = (rootPc + 9) % 12;
var relMaj = (rootPc + 3) % 12;
if (!isMinor) {
return [
{ name: NOTE_NAMES[fourth], pcs: [fourth, (fourth + 4) % 12, (fourth + 7) % 12], reason: "Cadence d'ouverture (Sous-dominante IV)" },
{ name: NOTE_NAMES[relMin] + "m", pcs: [relMin, (relMin + 3) % 12, (relMin + 7) % 12], reason: "Relative mineure douce (vi)" },
{ name: NOTE_NAMES[fifth] + "7", pcs: [fifth, (fifth + 4) % 12, (fifth + 7) % 12, (fifth + 10) % 12], reason: "Tension dominante V7 (appelle le retour)" },
{ name: NOTE_NAMES[fourth] + "m", pcs: [fourth, (fourth + 3) % 12, (fourth + 7) % 12], reason: "Emprunt nostalgique iv mineur" }
];
} else {
return [
{ name: NOTE_NAMES[relMaj], pcs: [relMaj, (relMaj + 4) % 12, (relMaj + 7) % 12], reason: "Relative Majeure lumineuse (III)" },
{ name: NOTE_NAMES[fourth] + "m", pcs: [fourth, (fourth + 3) % 12, (fourth + 7) % 12], reason: "Sous-dominante mineure (iv)" },
{ name: NOTE_NAMES[fifth] + "7", pcs: [fifth, (fifth + 4) % 12, (fifth + 7) % 12, (fifth + 10) % 12], reason: "Dominante harmonique V7" },
{ name: NOTE_NAMES[(rootPc + 8) % 12], pcs: [(rootPc + 8) % 12, (rootPc + 12) % 12, (rootPc + 15) % 12], reason: "Couleur épique bVI Majeur" }
];
}
}
function updatePush3PadsLeds() {
if (!padsLedEnabled) return;
var desiredLeds = {};
for (var r = 0; r < 8; r++) {
for (var c = 0; c < 8; c++) {
var pitch = getPitchAt(r, c);
var pc = ((pitch % 12) + 12) % 12;
var vel = 0;
if (activeNotes[pitch]) {
vel = 60;
} else if (showSuggestions === 1 && currentSuggestedPcs && currentSuggestedPcs.indexOf(pc) !== -1) {
vel = 13;
} else if (pc === currentRootNote) {
vel = 3;
}
desiredLeds[pitch] = vel;
}
}
for (var pStr in desiredLeds) {
var p = parseInt(pStr, 10);
var v = desiredLeds[p];
if (prevPadLeds[p] !== v) {
outlet(5, p, v);
prevPadLeds[p] = v;
}
}
}
function clearAllPush3PadsLeds() {
for (var pStr in prevPadLeds) {
var p = parseInt(pStr, 10);
if (prevPadLeds[p] > 0) {
outlet(5, p, 0);
}
}
prevPadLeds = {};
}
function isValidApi(api) {
return !!(api && Number(api.id) > 0);
}
function initLOM() {
try {
liveSetApi = new LiveAPI("live_set");
if (isValidApi(liveSetApi)) {
syncLiveSetScale(true);
try {
scaleObserver = new LiveAPI(onScaleChanged, "live_set");
if (scaleObserver) scaleObserver.property = "scale_name";
} catch (e1) { post('[Push3] err: ' + e1.message + '\n'); }
try {
rootNoteObserver = new LiveAPI(onRootNoteChanged, "live_set");
if (rootNoteObserver) rootNoteObserver.property = "root_note";
} catch (e2) { post('[Push3] err: ' + e2.message + '\n'); }
try {
tempoObserver = new LiveAPI(onTempoChanged, "live_set");
if (tempoObserver) tempoObserver.property = "tempo";
} catch (e3) { post('[Push3] err: ' + e3.message + '\n'); }
isInitialized = true;
post("[Push3-Engine] Connecté à Live 12/13 OK\n");
}
} catch (e) {
post("[Push3-Engine] Attente de la piste Live...\n");
}
}
function syncLiveSetScale(force) {
if (!isValidApi(liveSetApi)) {
try {
liveSetApi = new LiveAPI("live_set");
} catch (e) { post('[Push3] err: ' + e.message + '\n'); }
}
if (!isValidApi(liveSetApi)) return;
try {
var r = liveSetApi.get("root_note");
var s = liveSetApi.get("scale_name");
var t = liveSetApi.get("tempo");
var nextRoot = (r !== null && r !== undefined && r.length > 0) ? (parseInt(r[0], 10) || 0) : currentRootNote;
var nextScale = (s !== null && s !== undefined && s.length > 0) ? s[0].toString() : currentScaleName;
var nextTempo = currentTempo;
if (t !== null && t !== undefined && t.length > 0) {
var bpm = Math.round(parseFloat(t[0]) * 10) / 10;
if (!isNaN(bpm) && bpm > 0) nextTempo = bpm;
}
if (!force && nextRoot === currentRootNote && nextScale === currentScaleName && nextTempo === currentTempo) {
return;
}
currentRootNote = nextRoot;
currentScaleName = nextScale;
currentTempo = nextTempo;
broadcastState();
updateUI();
updatePush3PadsLeds();
} catch (err) { post('[Push3] err: ' + err.message + '\n'); }
}
function updateUI() {
var pitches = Object.keys(activeNotes);
var analysis = analyzeChordAndSuggest(pitches);
if (currentRowStride === 5) currentLayoutName = "4ths";
else if (currentRowStride === 4) currentLayoutName = "3rds";
else if (currentRowStride === 8) currentLayoutName = "Sequent";
if (analysis.targetPcs && analysis.targetPcs.length > 0) {
currentSuggestedPcs = analysis.targetPcs;
outlet(3, "live_suggestions", currentSuggestedPcs.join(" "));
}
syncGridUI();
if (isHelpMode) {
if (currentPillar === "rythme") {
outlet(2, "scale", "[?] GUIDE RYTHMIQUE (DWET)");
outlet(2, "mode", "36:Kick  37:Snare  38:Perc");
outlet(2, "layout", "44:Hat  45:Open · Tempo " + currentTempo + " BPM");
outlet(2, "chord", "Joue sur les pads ou ouvre Dwet [D]");
outlet(2, "suggest", "Fenêtre volante [N] : grille 16 pas + grooves");
outlet(2, "legend", "Clique sur [ ? ] pour revenir au jeu");
} else if (currentPillar === "melodie") {
outlet(2, "scale", "[?] GUIDE MÉLODIQUE");
outlet(2, "mode", "Tonique = bleu · Gamme = blanc");
outlet(2, "layout", "En 4ths : +1 ligne = quarte (+5 st)");
outlet(2, "chord", "Joue note par note : degré & intervalle");
outlet(2, "suggest", "Fenêtre [N] ou Dwet [D] : motifs & oreille");
outlet(2, "legend", "Clique sur [ ? ] pour revenir au jeu");
} else {
outlet(2, "scale", "[?] GUIDE HARMONIQUE");
outlet(2, "mode", analysis.degree);
outlet(2, "layout", analysis.tension);
outlet(2, "chord", "Formes d'accords universelles");
outlet(2, "suggest", analysis.desc);
outlet(2, "legend", "Clique sur [ ? ] pour revenir au jeu");
}
} else if (currentPillar === "rythme") {
outlet(2, "scale", "Rythmique · " + currentTempo + " BPM");
outlet(2, "mode", "Pads Dwet : 36 K · 37 S · 38 P · 44 H · 45 O");
outlet(2, "layout", "Frappes : " + drumHitCount + "  ·  Sync Live ⇄ Dwet");
if (lastDrumHit) {
var hitTxt = lastDrumHit.name + " (" + lastDrumHit.pitch + ") · vel " + lastDrumHit.vel;
outlet(2, "chord", hitTxt);
var subTxt = lastDrumHit.intervalMs > 0 ? ("Écart : " + lastDrumHit.intervalMs + " ms") : "Prêt · Frappe un pad";
outlet(2, "suggest", subTxt);
} else {
outlet(2, "chord", "Prêt · Frappe les pads Drum");
outlet(2, "suggest", "Ouvre [N] Fenêtre ou [D] Dwet #rythme");
}
outlet(2, "legend", activeChallenge ? ("DEFI : " + activeChallenge.title + " — " + activeChallenge.tip) : "Kick · Snare · Perc · Hat · Open");
} else if (currentPillar === "melodie") {
outlet(2, "scale", "" + NOTE_NAMES[currentRootNote] + " " + currentScaleName + " · " + currentTempo + " BPM");
var modeStrM = (currentScaleMode === 1) ? "Mode : In-Key (Gamme)" : "Mode : Chromatique";
outlet(2, "mode", modeStrM + " · " + currentLayoutName);
if (lastMelodyPitch !== null) {
var mPc = ((lastMelodyPitch % 12) + 12) % 12;
var mOct = Math.floor(lastMelodyPitch / 12) - 1;
var mDeg = getDegree(mPc);
var intStr = "—";
if (prevMelodyPitch !== null) {
var diff = lastMelodyPitch - prevMelodyPitch;
var absD = Math.abs(diff);
var arrow = diff > 0 ? "↑" : (diff < 0 ? "↓" : "=");
var iName = absD <= 12 ? INTERVAL_NAMES[absD] : (absD + " st");
intStr = arrow + " " + (diff > 0 ? "+" : "") + diff + " st (" + iName + ")";
}
outlet(2, "layout", "Intervalle : " + intStr);
outlet(2, "chord", NOTE_NAMES[mPc] + mOct + " (" + NOTE_NAMES_FR[mPc] + ") · " + mDeg);
var phrase = [];
for (var mt = 0; mt < melodyTrail.length; mt++) {
phrase.push(NOTE_NAMES[((melodyTrail[mt] % 12) + 12) % 12]);
}
outlet(2, "suggest", "Phrase : " + phrase.join(" → "));
} else {
outlet(2, "layout", "Layout : " + currentLayoutName);
outlet(2, "chord", "Prêt · Joue une mélodie");
outlet(2, "suggest", "Ouvre [N] Fenêtre ou [D] Dwet #melodie");
}
outlet(2, "legend", activeChallenge ? ("DEFI : " + activeChallenge.title + " — " + activeChallenge.tip) : "Tonique · Gamme · Note · Traînée");
} else {
outlet(2, "scale", "Tonalité Live : " + NOTE_NAMES[currentRootNote] + " " + currentScaleName);
var modeStr = (currentScaleMode === 1) ? "Mode : In-Key (Gamme)" : "Mode : Chromatique";
outlet(2, "mode", modeStr);
outlet(2, "layout", "Layout : " + currentLayoutName);
outlet(2, "chord", analysis.chordLabel);
outlet(2, "suggest", analysis.suggestLabel);
outlet(2, "legend", activeChallenge ? ("DEFI : " + activeChallenge.title + " — " + activeChallenge.tip) : (showSuggestions === 1 ? "Tonique · Gamme · Jouée · Suites ON" : "Tonique · Gamme · Jouée · Suites OFF"));
}
if (analysis.detectedRootPc !== undefined && analysis.detectedDef) {
var chordSym = NOTE_NAMES[analysis.detectedRootPc] + analysis.detectedDef.sym;
outlet(4, "param_chord", findChordIndex(chordSym));
outlet(4, "param_degre", getDegreeIndex(analysis.degree));
outlet(4, "param_basse", analysis.bassIdx !== undefined ? analysis.bassIdx : 0);
outlet(4, "param_tension", getTensionIndex(analysis.detectedDef.sym, pitches.length));
} else if (pitches.length === 1) {
var singlePc = ((parseInt(pitches[0], 10) % 12) + 12) % 12;
outlet(4, "param_chord", findChordIndex(NOTE_NAMES[singlePc]));
outlet(4, "param_degre", getDegreeIndex(analysis.degree));
outlet(4, "param_basse", 0);
outlet(4, "param_tension", 15);
} else if (pitches.length === 0) {
outlet(4, "param_chord", 1);
outlet(4, "param_degre", 0);
outlet(4, "param_basse", 0);
outlet(4, "param_tension", 0);
} else {
outlet(4, "param_chord", 2);
outlet(4, "param_degre", 8);
outlet(4, "param_basse", 0);
outlet(4, "param_tension", 17);
}
for (var si = 0; si < 4; si++) {
var sName = (analysis.suggestions && analysis.suggestions[si]) ? analysis.suggestions[si].name : "—";
outlet(4, "param_sugg" + (si + 1), findChordIndex(sName));
}
outlet(4, "param_root", currentRootNote);
var scIdx = SCALE_NAMES.indexOf(currentScaleName);
outlet(4, "param_scale", scIdx !== -1 ? scIdx : 0);
outlet(4, "param_mode", currentScaleMode);
var layIdx = (currentRowStride === 5) ? 0 : ((currentRowStride === 4) ? 1 : 2);
outlet(4, "param_layout", layIdx);
outlet(4, "param_leds", padsLedEnabled ? 1 : 0);
outlet(4, "param_quiz", isQuizMode ? 1 : 0);
outlet(4, "param_guide", isHelpMode ? 1 : 0);
}
function onScaleChanged(args) {
if (!args || args.length < 2) return;
if (args[0] === "scale_name") {
currentScaleName = args[1].toString();
syncLiveSetScale();
}
}
function onRootNoteChanged(args) {
if (!args || args.length < 2) return;
if (args[0] === "root_note") {
currentRootNote = parseInt(args[1], 10) || 0;
syncLiveSetScale();
}
}
function onTempoChanged(args) {
if (!args || args.length < 2) return;
if (args[0] === "tempo") {
var bpm = Math.round(parseFloat(args[1]) * 10) / 10;
if (!isNaN(bpm) && bpm > 0) {
currentTempo = bpm;
outlet(3, "sync_tempo", currentTempo);
if (currentPillar === "rythme" || currentPillar === "melodie") {
updateUI();
}
}
}
}
function list() {
var args = arrayfromargs(arguments);
if (args.length >= 2) {
var pitch = args[0];
var vel = args[1];
handleMidiNote(pitch, vel);
}
}
function handleMidiNote(pitch, vel) {
pitch = parseInt(pitch, 10);
vel = parseInt(vel, 10);
if (vel > 0) {
if (currentPillar !== "rythme") {
var intervals = SCALE_INTERVALS[currentScaleName] || SCALE_INTERVALS["Major"];
var pc = ((pitch - currentRootNote) % 12 + 12) % 12;
if (intervals.indexOf(pc) === -1 && currentScaleMode === 1) {
currentScaleMode = 0;
broadcastState();
}
}
prevMelodyPitch = lastMelodyPitch;
lastMelodyPitch = pitch;
melodyTrail.push(pitch);
if (melodyTrail.length > 6) melodyTrail.shift();
var now = Date.now();
var dt = (lastDrumTime > 0 && (now - lastDrumTime) < 4000) ? (now - lastDrumTime) : 0;
lastDrumTime = now;
drumHitCount++;
lastDrumHit = {
pitch: pitch,
vel: vel,
name: DRUM_PAD_NAMES[pitch] || ("Pad " + pitch),
intervalMs: dt
};
activeNotes[pitch] = vel;
outlet(3, "live_note_on", pitch, vel);
} else {
delete activeNotes[pitch];
outlet(3, "live_note_off", pitch);
}
if (Object.keys(activeNotes).length === 0) {
outlet(3, "live_clear");
}
updateUI();
updatePush3PadsLeds();
}
function set_root(val) {
val = parseInt(val, 10);
if (val >= 0 && val < 12 && val !== currentRootNote) {
currentRootNote = val;
broadcastState();
updateUI();
updatePush3PadsLeds();
}
}
function set_scale_idx(idx) {
idx = parseInt(idx, 10);
if (idx >= 0 && idx < SCALE_NAMES.length && SCALE_NAMES[idx] !== currentScaleName) {
currentScaleName = SCALE_NAMES[idx];
broadcastState();
updateUI();
updatePush3PadsLeds();
}
}
function set_scale_name(name) {
if (!name) return;
var s = String(name);
if (s === "Pentatonic Major") s = "Pentatonic";
if (s === "Pentatonic Minor") s = "Minor Pentatonic";
if (SCALE_INTERVALS[s] && s !== currentScaleName) {
currentScaleName = s;
broadcastState();
updateUI();
updatePush3PadsLeds();
}
}
function set_mode(val) {
var newMode = (parseInt(val, 10) === 1) ? 1 : 0;
if (newMode !== currentScaleMode) {
currentScaleMode = newMode;
broadcastState();
updateUI();
updatePush3PadsLeds();
}
}
function set_layout(stride) {
stride = parseInt(stride, 10);
if ((stride === 4 || stride === 5 || stride === 8) && stride !== currentRowStride) {
currentRowStride = stride;
broadcastState();
updateUI();
updatePush3PadsLeds();
}
}
function set_show_sugg(val) {
var next = (parseInt(val, 10) === 1) ? 1 : 0;
if (next !== showSuggestions) {
showSuggestions = next;
outlet(2, "sugg_btn", showSuggestions);
broadcastState();
updateUI();
updatePush3PadsLeds();
}
}
function set_layout_idx(idx) {
idx = parseInt(idx, 10);
var strides = [5, 4, 8];
if (idx >= 0 && idx < strides.length) {
set_layout(strides[idx]);
}
}
function set_leds(val) {
var enabled = (parseInt(val, 10) === 1);
if (enabled !== padsLedEnabled) {
padsLedEnabled = enabled;
if (!padsLedEnabled) {
clearAllPush3PadsLeds();
} else {
updatePush3PadsLeds();
}
}
}
function set_quiz(val) {
isQuizMode = (parseInt(val, 10) === 1);
updateUI();
}
function set_help(val) {
isHelpMode = (parseInt(val, 10) === 1);
updateUI();
}
function set_pillar(val) {
var next = normalizePillar(val);
if (next !== currentPillar) {
currentPillar = next;
var idx = PILLARS.indexOf(currentPillar);
outlet(2, "pillar_tab", idx);
outlet(3, "sync_pillar", currentPillar);
applyPillarDefaultTime(currentPillar);
broadcastState();
updateUI();
updatePush3PadsLeds();
}
}
function set_pillar_idx(idx) {
set_pillar(parseInt(idx, 10));
}
function tick() {
sessionSec++;
updateTimerUI();
}
function reset_timer() {
sessionSec = 0;
updateTimerUI();
}
function set_timer_idx(idx) {
idx = parseInt(idx, 10);
if (idx >= 0 && idx < TIMER_OPTIONS.length) {
timerLimitSec = TIMER_OPTIONS[idx] * 60;
updateTimerUI();
}
}
function bang() {
if (!isInitialized) {
initLOM();
applyPillarDefaultTime(currentPillar);
} else {
syncLiveSetScale();
}
}
function anything() {
var msg = messagename;
var args = arrayfromargs(arguments);
if (msg === "set_root" && args.length > 0) set_root(args[0]);
else if (msg === "set_scale_idx" && args.length > 0) set_scale_idx(args[0]);
else if (msg === "set_scale_name" && args.length > 0) set_scale_name(args.join(" "));
else if (msg === "set_mode" && args.length > 0) set_mode(args[0]);
else if (msg === "set_layout" && args.length > 0) set_layout(args[0]);
else if (msg === "set_layout_idx" && args.length > 0) set_layout_idx(args[0]);
else if (msg === "set_show_sugg" && args.length > 0) set_show_sugg(args[0]);
else if (msg === "set_leds" && args.length > 0) set_leds(args[0]);
else if (msg === "set_quiz" && args.length > 0) set_quiz(args[0]);
else if (msg === "set_help" && args.length > 0) set_help(args[0]);
else if (msg === "set_pillar" && args.length > 0) set_pillar(args[0]);
else if (msg === "set_pillar_idx" && args.length > 0) set_pillar_idx(args[0]);
else if (msg === "tick") tick();
else if (msg === "reset_timer") reset_timer();
else if (msg === "set_timer_idx" && args.length > 0) set_timer_idx(args[0]);
else if (msg === "draw_challenge") draw_challenge();
else if (msg === "chord_detected" && args.length > 0) outlet(2, "chord", args[0]);
}
