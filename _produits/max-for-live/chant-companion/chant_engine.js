/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
autowatch = 1;
inlets = 1;
outlets = 4;
var MODES = [
{
id: "sovt",
label: "SOVT · ÉCHAUFFEMENT",
rule: "SOVT · Paille / sirène douce — zéro pression sur le larynx",
accent: [0.18, 0.78, 0.65],
defaultMin: 5
},
{
id: "justesse",
label: "JUSTESSE · OREILLE & VOIX",
rule: "JUSTESSE · Tenir la note, intervalles & spirale chromatique (/chant/)",
accent: [0.36, 0.62, 1.0],
defaultMin: 10
},
{
id: "matin",
label: "MATIN · ACTIVATION CORPS",
rule: "MATIN · Didgeridoo / Beatbox / Souffle — énergie & ancrage",
accent: [1.0, 0.56, 0.16],
defaultMin: 3
},
{
id: "soir",
label: "SOIR · OVERTONES & CALME",
rule: "SOIR · Chant diphonique / bourdon — mode parasympathique",
accent: [0.68, 0.48, 1.0],
defaultMin: 5
}
];
var TESSITURES = [
{ id: "grave",  label: "Grave (Mi2–Mi3)",  shortLabel: "Grave Mi2–Mi3",  minMidi: 40, maxMidi: 52, defaultMidi: 45 },
{ id: "medium", label: "Médium (La2–La3)", shortLabel: "Médium La2–La3", minMidi: 45, maxMidi: 57, defaultMidi: 50 },
{ id: "aigu",   label: "Aigu (Mi3–Mi4)",   shortLabel: "Aigu Mi3–Mi4",   minMidi: 52, maxMidi: 64, defaultMidi: 57 }
];
var NOTE_NAMES = ["Do", "Do#", "Ré", "Mib", "Mi", "Fa", "Fa#", "Sol", "Sol#", "La", "Sib", "Si"];
var TIMER_MINS = [2, 3, 5, 10, 15, 20, 30];
var DECK = {
sovt: [
{ title: "Sirène paille (SOVT)", body: "Souffle doux dans une paille (ou lip trill). Glisse du bas vers le haut de ta tessiture et redescends sans forcer.", mins: 3 },
{ title: "Bourdon sur M / NG", body: "Bouche fermée sur 'Mmm' ou 'Nggg'. Sens la vibration dans le masque (nez, pommettes), gorge totalement libre.", mins: 3 },
{ title: "Glissando de quinte", body: "Pars de la note cible, monte doucement d'une quinte en glissando continu, reviens au point de départ sur un seul souffle.", mins: 5 },
{ title: "Bulles & débit constant", body: "Paille dans un verre d'eau (ou paille à l'air) : garde un débit de bulles 100% régulier pendant 8 secondes.", mins: 5 },
{ title: "Bâillement-soupir", body: "Démarre sur un vrai bâillement silencieux puis laisse descendre un soupir vocalisé doux sur 'Hou'. Zéro effort.", mins: 2 }
],
justesse: [
{ title: "Tenir la note (Zone verte)", body: "Clique [NOTE REF] puis chante la note cible 6 secondes sans vibrato. Ouvre [C] (/chant/) pour viser le centre vert.", mins: 5 },
{ title: "Aller-retour Quinte juste", body: "Chante Fondamentale -> Quinte (+7 demi-tons) -> Fondamentale sur 'La'. Vérifie la stabilité de l'atterrissage.", mins: 5 },
{ title: "Tierce mineure vs majeure", body: "Depuis la note cible, chante d'abord +3 demi-tons (triste/sombre) puis +4 demi-tons (lumineux). Écoute la couleur.", mins: 10 },
{ title: "Spirale chromatique", body: "Ouvre [C] mode Spirale (Snail/IRCAM). Monte de demi-ton en demi-ton lentement en écoutant la résonance dans la tête.", mins: 10 },
{ title: "Jeu d'impro 3 notes", body: "Choisis 3 notes dans ta tessiture (ex: 1 - b3 - 5) et invente des phrases courtes de 2 mesures sur le tempo de Live.", mins: 10 },
{ title: "Voix parlée -> Voix chantée", body: "Dis une phrase simple naturellement, puis répète-la en prolongeant la dernière syllabe sur la note cible.", mins: 5 }
],
matin: [
{ title: "Activation Didgeridoo", body: "Bourdon grave continu, joues souples, langue qui module les harmoniques ('wa-yo-wi'). Réveille le diaphragme.", mins: 3 },
{ title: "Beatbox réveil (B - T - K)", body: "Alterne Kick (B), Hi-Hat (T) et Rim/Snare (K) sur le tempo de Live. 3 minutes ludiques, zéro perfectionnisme.", mins: 3 },
{ title: "Pulsations diaphragme (S-F-CH)", body: "Expire en 4 impulsions nettes 'S - S - S - S' puis relâche le ventre pour laisser l'air rentrer tout seul.", mins: 2 },
{ title: "Résonance poitrine matinale", body: "Main sur le sternum, chante un 'Omm' grave et ample sur la note cible. Sens le corps vibrer avant de toucher au clavier.", mins: 3 }
],
soir: [
{ title: "Chant diphonique (Overtones)", body: "Tiens un bourdon grave stable sur 'O' puis glisse lentement vers 'U -> I' avec la pointe de langue pour isoler une harmonique.", mins: 5 },
{ title: "Bourdon parasympathique", body: "Inspire 4s par le nez, expire 6-8s sur un 'Mmm' très doux et grave. La vibration vagale calme immédiatement le système nerveux.", mins: 5 },
{ title: "Voyelles lentes (U-O-A-E-I)", body: "Sur une seule note grave et une seule expiration, traverse lentement U -> O -> A -> E -> I sans bouger la mâchoire.", mins: 5 },
{ title: "Silence + Écoute interne", body: "Joue [NOTE REF], laisse le son s'éteindre, entends-la 3 secondes dans ta tête, puis chante-la très doucement (pp).", mins: 3 }
]
};
var curModeIdx = 0;
var curTessIdx = 1;
var curCardIdx = 0;
var curMidi = 50;
var elapsedSec = 0;
var targetMin = 5;
var breathActive = 0;
var breathTick = 0;
var liveBpm = 120;
function midiToName(m) {
var name = NOTE_NAMES[((m % 12) + 12) % 12];
var oct = Math.floor(m / 12) - 1;
return name + oct;
}
function midiToFreq(m) {
return Math.round(440 * Math.pow(2, (m - 69) / 12) * 10) / 10;
}
function pad2(n) {
return (n < 10 ? "0" : "") + n;
}
function formatTimer() {
var em = Math.floor(elapsedSec / 60);
var es = elapsedSec % 60;
return pad2(em) + ":" + pad2(es) + " / " + pad2(targetMin) + ":00";
}
function nearestTimerIdx(mins) {
var best = 2;
var bestDiff = 999;
for (var i = 0; i < TIMER_MINS.length; i++) {
var d = Math.abs(TIMER_MINS[i] - mins);
if (d < bestDiff) {
bestDiff = d;
best = i;
}
}
return best;
}
function setTargetMinAuto(mins) {
var idx = nearestTimerIdx(mins);
targetMin = TIMER_MINS[idx];
elapsedSec = 0;
outlet(1, "timer_menu", idx);
}
var songApi = null;
function isValidApi(api) {
return !!(api && Number(api.id) > 0);
}
function readLiveBpm() {
try {
if (!isValidApi(songApi)) {
songApi = new LiveAPI("live_set");
}
if (isValidApi(songApi)) {
var t = songApi.get("tempo");
if (t && t.length > 0 && !isNaN(parseFloat(t[0]))) {
liveBpm = Math.round(parseFloat(t[0]) * 10) / 10;
}
}
} catch (e) { post('[Chant] err: ' + e.message + '\n'); }
}
function getCurrentCard() {
var m = MODES[curModeIdx];
var list = DECK[m.id] || DECK.sovt;
return list[curCardIdx % list.length];
}
function emitState() {
var m = MODES[curModeIdx];
var t = TESSITURES[curTessIdx];
var c = getCurrentCard();
var targetSec = Math.max(60, targetMin * 60);
var prog = Math.min(1.0, elapsedSec / targetSec);
var bPhase = (breathTick < 4) ? "INSPIRE" : "EXPIRE";
var bSec = (breathTick < 4) ? (4 - breathTick) : (10 - breathTick);
var bPct = (breathTick < 4) ? ((breathTick + 1) / 4.0) : (1.0 - ((breathTick - 3) / 6.0));
var payload = {
mode: m.id,
modeIdx: curModeIdx,
modeLabel: m.label,
rule: m.rule,
accent: m.accent,
tessitureIdx: curTessIdx,
tessiture: t.shortLabel,
tessitureFull: t.label,
title: c.title,
body: c.body,
midi: curMidi,
noteName: midiToName(curMidi),
freq: midiToFreq(curMidi),
noteLabel: "Note cible : " + midiToName(curMidi) + " (" + midiToFreq(curMidi) + " Hz)  ·  " + liveBpm + " BPM",
timerText: formatTimer(),
elapsedSec: elapsedSec,
targetMin: targetMin,
progress: prog,
breathActive: breathActive,
breathPhase: bPhase,
breathSec: bSec,
breathPct: bPct,
bpm: liveBpm
};
var jsonStr = JSON.stringify(payload);
outlet(0, "set_state", jsonStr);
outlet(2, "state", jsonStr);
for (var i = 0; i < 4; i++) {
outlet(1, "mode_" + i, (i === curModeIdx) ? 1 : 0);
}
outlet(1, "rule", m.rule);
}
function bang() {
readLiveBpm();
curMidi = TESSITURES[curTessIdx].defaultMidi;
setTargetMinAuto(MODES[curModeIdx].defaultMin);
outlet(1, "tess_menu", curTessIdx);
emitState();
}
function set_mode_idx(idx) {
var i = Math.max(0, Math.min(MODES.length - 1, parseInt(idx, 10) || 0));
curModeIdx = i;
curCardIdx = 0;
breathActive = 0;
setTargetMinAuto(MODES[i].defaultMin);
emitState();
}
function set_tess_idx(idx) {
var i = Math.max(0, Math.min(TESSITURES.length - 1, parseInt(idx, 10) || 1));
curTessIdx = i;
curMidi = TESSITURES[i].defaultMidi;
emitState();
}
function draw_card() {
var m = MODES[curModeIdx];
var list = DECK[m.id] || DECK.sovt;
var nextIdx = curCardIdx;
if (list.length > 1) {
while (nextIdx === curCardIdx) {
nextIdx = Math.floor(Math.random() * list.length);
}
}
curCardIdx = nextIdx;
breathActive = 0;
var card = list[curCardIdx];
if (card && card.mins) {
setTargetMinAuto(card.mins);
}
var t = TESSITURES[curTessIdx];
curMidi = t.minMidi + Math.floor(Math.random() * (t.maxMidi - t.minMidi + 1));
emitState();
}
function play_ref_note() {
outlet(3, curMidi);
outlet(2, "play_note", JSON.stringify({ midi: curMidi, freq: midiToFreq(curMidi), name: midiToName(curMidi) }));
}
function next_note() {
var t = TESSITURES[curTessIdx];
curMidi = t.minMidi + Math.floor(Math.random() * (t.maxMidi - t.minMidi + 1));
emitState();
play_ref_note();
}
function toggle_breath() {
breathActive = breathActive ? 0 : 1;
breathTick = 0;
emitState();
}
function reset_timer() {
elapsedSec = 0;
emitState();
}
function set_timer_idx(idx) {
var i = Math.max(0, Math.min(TIMER_MINS.length - 1, parseInt(idx, 10) || 2));
targetMin = TIMER_MINS[i];
elapsedSec = 0;
emitState();
}
function tick() {
elapsedSec++;
if (elapsedSec % 5 === 0) readLiveBpm();
if (breathActive) {
breathTick = (breathTick + 1) % 10;
}
emitState();
}
function remote_cmd(cmd, arg) {
if (cmd === "mode") set_mode_idx(arg);
else if (cmd === "tess") set_tess_idx(arg);
else if (cmd === "draw") draw_card();
else if (cmd === "play_note") play_ref_note();
else if (cmd === "next_note") next_note();
else if (cmd === "breath") toggle_breath();
else if (cmd === "reset") reset_timer();
else if (cmd === "timer") set_timer_idx(arg);
}
