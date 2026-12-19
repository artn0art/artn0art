/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
inlets = 1;
outlets = 3;
var liveSetApi = null;
var tempoObserver = null;
var isInitialized = false;
var currentTempo = 120;
var activeNotes = {};
var hitCount = 0;
var lastHitTime = 0;
var lastHit = null;
var isHelpMode = false;
var TIMER_OPTIONS = [2, 3, 5, 10, 15, 20, 30];
var sessionSec = 0;
var timerLimitSec = 10 * 60;
var DRUM_NAMES = {
36: "Kick", 37: "Snare", 38: "Perc", 39: "Clap",
40: "Snare 2", 41: "Tom Low", 42: "Hat Cl", 43: "Tom Mid",
44: "Hat", 45: "Open Hat", 46: "Open 2", 47: "Tom Hi",
48: "Perc 2", 49: "Crash", 50: "Ride", 51: "Rim"
};
var CHALLENGES = [
{ min: 10, title: "Tresillo 3+3+2", tip: "Découpe ton groove en 3+3+2 croches (Kick + Perc)." },
{ min: 5,  title: "2 pads · Ghost Notes", tip: "Kick + Snare seuls : alterne frappes douces (vel < 50) et accents." },
{ min: 2,  title: "Capture MIDI yeux fermés", tip: "Joue 2 min librement sans REC, puis Cmd+Shift+C." },
{ min: 5,  title: "Écouter debout", tip: "Lève-toi pour jouer : si ton bassin bouge, le groove tient." },
{ min: 10, title: "Recadrage d'erreur", tip: "Transforme une frappe décalée en syncope volontaire (Palo Alto)." },
{ min: 5,  title: "Main faible en leader", tip: "Laisse ta main non-dominante mener le charleston 5 minutes." },
{ min: 10, title: "Dynamique crescendo", tip: "Pars tout doux (vel 35) et monte en intensité sur 8 mesures." },
{ min: 3,  title: "Break poignets (3 min)", tip: "Extension poignets + avant-bras + secouer les doigts." }
];
var activeChallenge = null;
var lastChallengeIdx = -1;
function pad2(n) { return (n < 10 ? "0" : "") + n; }
function fmtMMSS(sec) {
sec = Math.max(0, Math.floor(sec));
return pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
}
function updateTimerUI() {
if (sessionSec >= timerLimitSec) {
outlet(1, "timer", "PAUSE " + fmtMMSS(sessionSec) + "!");
} else {
outlet(1, "timer", fmtMMSS(sessionSec) + " / " + fmtMMSS(timerLimitSec));
}
}
function syncGrid() {
var keys = Object.keys(activeNotes);
if (keys.length > 0) {
var nums = [];
for (var i = 0; i < keys.length; i++) nums.push(parseInt(keys[i], 10));
outlet(0, ["active"].concat(nums));
} else {
outlet(0, "clear_active");
}
}
function updateUI() {
syncGrid();
if (isHelpMode) {
outlet(1, "bpm", "GUIDE FINGER DRUMMING");
outlet(1, "pads", "36:Kick  37:Snare  38:Perc");
outlet(1, "hit", "44:Hat  45:Open · Dwet #rythme");
outlet(1, "sub", "J = Défi · D = Dwet · N = Fenêtre");
outlet(1, "defi", "Clique sur [ ? ] pour revenir");
return;
}
outlet(1, "bpm", "Tempo Live : " + currentTempo + " BPM  ·  " + hitCount + " frappes");
outlet(1, "pads", "36 Kick · 37 Snare · 38 Perc · 44 Hat · 45 Open");
if (lastHit) {
outlet(1, "hit", lastHit.name + " (" + lastHit.pitch + ")  ·  vel " + lastHit.vel);
outlet(1, "sub", lastHit.dt > 0 ? ("Écart : " + lastHit.dt + " ms") : "Prêt · Frappe les pads");
} else {
outlet(1, "hit", "Prêt · Frappe les pads Drum");
outlet(1, "sub", "Ouvre [D] Dwet #rythme ou [N] Fenêtre");
}
outlet(1, "defi", activeChallenge ? ("DEFI : " + activeChallenge.title + " — " + activeChallenge.tip) : "Clique [ J ] pour tirer un défi Rythme");
}
function isValidApi(api) {
return !!(api && Number(api.id) > 0);
}
function initLOM() {
try {
liveSetApi = new LiveAPI("live_set");
if (isValidApi(liveSetApi)) {
syncTempo(true);
try {
tempoObserver = new LiveAPI(onTempoChanged, "live_set");
if (tempoObserver) tempoObserver.property = "tempo";
} catch (e1) { post('[Drum] err: ' + e1.message + '\n'); }
isInitialized = true;
}
} catch (e) { post('[Drum] err: ' + e.message + '\n'); }
}
function syncTempo(force) {
if (!isValidApi(liveSetApi)) return;
try {
var t = liveSetApi.get("tempo");
if (t && t.length > 0) {
var bpm = Math.round(parseFloat(t[0]) * 10) / 10;
if (!isNaN(bpm) && bpm > 0) {
if (!force && bpm === currentTempo) return;
currentTempo = bpm;
outlet(2, "sync_tempo", currentTempo);
updateUI();
}
}
} catch (e) { post('[Drum] err: ' + e.message + '\n'); }
}
function onTempoChanged(args) {
if (args && args.length >= 2 && args[0] === "tempo") syncTempo();
}
function list() {
var a = arrayfromargs(arguments);
if (a.length >= 2) {
var pitch = parseInt(a[0], 10);
var vel = parseInt(a[1], 10);
if (vel > 0) {
var now = Date.now();
var dt = (lastHitTime > 0 && (now - lastHitTime) < 4000) ? (now - lastHitTime) : 0;
lastHitTime = now;
hitCount++;
lastHit = { pitch: pitch, vel: vel, name: DRUM_NAMES[pitch] || ("Pad " + pitch), dt: dt };
activeNotes[pitch] = vel;
outlet(2, "live_note_on", pitch, vel);
} else {
delete activeNotes[pitch];
outlet(2, "live_note_off", pitch);
}
updateUI();
}
}
function draw_challenge() {
var idx = Math.floor(Math.random() * CHALLENGES.length);
if (CHALLENGES.length > 1 && idx === lastChallengeIdx) idx = (idx + 1) % CHALLENGES.length;
lastChallengeIdx = idx;
activeChallenge = CHALLENGES[idx];
var tIdx = TIMER_OPTIONS.indexOf(activeChallenge.min);
if (tIdx !== -1) {
timerLimitSec = TIMER_OPTIONS[tIdx] * 60;
sessionSec = 0;
outlet(1, "timer_menu", tIdx);
updateTimerUI();
}
outlet(2, "sync_challenge", activeChallenge.title + " || " + activeChallenge.tip + " || " + activeChallenge.min);
updateUI();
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
function set_help(v) {
isHelpMode = (parseInt(v, 10) === 1);
updateUI();
}
function bang() {
if (!isInitialized) {
initLOM();
outlet(1, "timer_menu", 3);
updateTimerUI();
updateUI();
} else {
syncTempo();
}
}
function anything() {
var m = messagename;
var a = arrayfromargs(arguments);
if (m === "tick") tick();
else if (m === "reset_timer") reset_timer();
else if (m === "set_timer_idx" && a.length) set_timer_idx(a[0]);
else if (m === "draw_challenge") draw_challenge();
else if (m === "set_help" && a.length) set_help(a[0]);
}
