/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
inlets = 1;
outlets = 3;
var MODES = ["explorer", "construire", "finir", "ranger"];
var MODE_RULES = {
"explorer":   "EXPLORER · Zéro arrangement, zéro mix, zéro jugement",
"construire": "CONSTRUIRE · 1 idée → structure (règle des 20 min)",
"finir":      "FINIR · 1 morceau, zéro sound design, on ferme",
"ranger":     "RANGER · Hygiène, tags #Signature, tri _inbox"
};
var DECK = [
{ id: "apb-a", modes: ["explorer", "construire"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · A",
title: "Sprint 20 min (3 pistes)",
l1: "1 Kick, 1 Basse, 1 Mélodie/Voix. Interdiction de mixer.",
l2: "À la sonnerie : boucle 8 mesures sauvée dans micro-idees/." },
{ id: "apb-b", modes: ["explorer"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · B",
title: "Sample Imposé (1 son → 3)",
l1: "1 seul son dans Simpler, dupliqué en 3 pistes :",
l2: "-24 st (sub) · Warp Texture (nappe) · Slicing (kit)." },
{ id: "apb-c", modes: ["explorer", "construire"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · C",
title: "Swap Similarité Aveugle",
l1: "Lance la boucle, clique sur ≈ (Similarité Live 12).",
l2: "Ferme les yeux, 5 clics →, adapte le groove à la surprise." },
{ id: "apb-d", modes: ["explorer", "construire"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · D",
title: "Déconstruction Side Brain",
l1: "Glisse 1 ref, boucle mes. 1-8, copie Kick + Snare seuls.",
l2: "Mute la référence : tu as déjà une fondation qui tourne." },
{ id: "apb-e", modes: ["explorer"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · E",
title: "Capture MIDI yeux fermés",
l1: "Sans REC : joue 2 min librement sur un charleston.",
l2: "Puis Cmd+Shift+C (Capture MIDI) : zéro pression." },
{ id: "ds-1", modes: ["explorer"], cat: "desantis", badge: "DESANTIS #1",
title: "Three Ways to Start",
l1: "Ne commence pas par le milieu : pars par le bas",
l2: "(Kick+Basse), le haut (Voix/Lead) ou un accident sonore." },
{ id: "ds-6", modes: ["explorer"], cat: "desantis", badge: "DESANTIS #6",
title: "Mise en Place (8 sons)",
l1: "Choisis 8 sons dans ta sonothèque, ferme le navigateur.",
l2: "Compose uniquement avec ces 8 briques." },
{ id: "ds-16", modes: ["explorer"], cat: "desantis", badge: "DESANTIS #16",
title: "Goal-less Exploration",
l1: "Aucune intention de sauvegarder ni de faire écouter.",
l2: "Joue uniquement pour la vibration et le jeu du moment." },
{ id: "ds-26", modes: ["construire"], cat: "desantis", badge: "DESANTIS #26",
title: "Breadth Before Depth",
l1: "Esquisse d'abord les 3 minutes en horizontal avant",
l2: "de passer 1 heure à peaufiner une caisse claire." },
{ id: "ds-27", modes: ["construire", "finir"], cat: "desantis", badge: "DESANTIS #27",
title: "Foreground / Mid / Back",
l1: "1 élément devant (sec), 2 au milieu, le reste au fond",
l2: "(filtré ou réverbéré) : clarté instantanée." },
{ id: "ds-35", modes: ["explorer", "construire"], cat: "desantis", badge: "DESANTIS #35",
title: "Rythme 3+3+2 (Tresillo)",
l1: "Découpe ta mesure en 3 + 3 + 2 croches sur la basse",
l2: "ou les percussions pour faire chalouper le groove." },
{ id: "ds-40", modes: ["construire", "finir"], cat: "desantis", badge: "DESANTIS #40",
title: "Kick & Bass Composite",
l1: "Un seul instrument : quand le kick frappe, la basse",
l2: "s'efface ; quand la basse module, le kick reste sec." },
{ id: "ds-56", modes: ["construire", "finir"], cat: "desantis", badge: "DESANTIS #56",
title: "Arrangement soustractif",
l1: "Duplique ta boucle sur 64 mesures en Arrangement (Tab).",
l2: "Sculpte en supprimant des blocs pour créer les breaks." },
{ id: "ds-64", modes: ["finir"], cat: "desantis", badge: "DESANTIS #64",
title: "Rendering as Commitment",
l1: "Freeze & Flatten : grave la piste en audio pour",
l2: "interdire le retour en arrière et avancer." },
{ id: "ds-66", modes: ["finir"], cat: "desantis", badge: "DESANTIS #66",
title: "Rendements décroissants",
l1: "À 90 %, arrête de corriger en boucle : tu risques",
l2: "de stériliser la vie du morceau. Bounce et ferme." },
{ id: "psy-act", modes: ["explorer", "construire", "finir"], cat: "mental", badge: "NON-JUGEMENT · ACT",
title: "Défusionner avec le Juge",
l1: "« Mon cerveau dit que ce son est nul : je le remercie",
l2: "pour son avis, et je continue à jouer 10 minutes. »" },
{ id: "psy-ifs", modes: ["explorer", "construire"], cat: "mental", badge: "NON-JUGEMENT · IFS",
title: "Enfant Créateur d'abord",
l1: "L'Enfant Créateur compose aujourd'hui sans filtre.",
l2: "L'Éditeur / Juge n'est invité que demain matin." },
{ id: "psy-pv", modes: ["explorer", "construire", "ranger"], cat: "mental", badge: "POLYVAGAL · SÉCURITÉ",
title: "Sortir du figement",
l1: "Page blanche = figement dorsal. Ne force pas :",
l2: "lance une contrainte ludique de 10 min (Vagal Ventral)." },
{ id: "psy-unblend", modes: ["explorer", "construire", "finir"], cat: "mental", badge: "KB-PSY · IFS UNBLENDING",
title: "« Une part de moi »",
l1: "Passe de « c'est nul » à « une part de moi critique ».",
l2: "Invite-la aimablement à reculer d'un pas 10 minutes." },
{ id: "psy-8c5p", modes: ["explorer", "construire"], cat: "mental", badge: "KB-PSY · IFS 8C / 5P",
title: "Boussole Curiosité & Jeu",
l1: "Check 2s : Calme, Curiosité, Créativité, Espièglerie ?",
l2: "Si tu sens irritation/jugement → une part a le volant." },
{ id: "psy-ruisseau", modes: ["explorer", "construire", "finir"], cat: "mental", badge: "KB-PSY · ACT RUISSEAU",
title: "Feuilles sur le ruisseau",
l1: "Pose chaque pensée parasite sur une feuille qui passe.",
l2: "Ne chasse rien : regarde-la dériver et rejoue." },
{ id: "psy-micro3", modes: ["explorer", "construire", "finir", "ranger"], cat: "mental", badge: "KB-PSY · ACT 3 MIN",
title: "Micro-ancrage 3 minutes",
l1: "1 min observer sans changer · 1 min souffle ·",
l2: "1 min sons de la pièce. Parfait avant d'appuyer Play." },
{ id: "psy-gestalt", modes: ["explorer", "construire"], cat: "mental", badge: "KB-PSY · GESTALT",
title: "Critique sur la chaise vide",
l1: "Dis à voix haute ce que dit le critique 30s, puis :",
l2: "« J'entends ton souci, mais c'est moi qui joue ici. »" },
{ id: "psy-recadrage", modes: ["explorer", "construire"], cat: "mental", badge: "KB-PSY · PALO ALTO",
title: "Recadrage d'accident",
l1: "Ne corrige pas la « fausse note » ou le bug de rythme :",
l2: "fais-en le motif principal et construis 4 mesures autour." },
{ id: "psy-ancre", modes: ["explorer", "construire", "finir"], cat: "mental", badge: "KB-PSY · PNL ANCRE",
title: "Ancre de Flow (20 sec)",
l1: "Revis un moment fort de joie musicale en mode associé,",
l2: "pose un geste simple (pouce-index) avant de jouer." },
{ id: "psy-jung", modes: ["explorer"], cat: "mental", badge: "KB-PSY · JUNG",
title: "Imagination Active sonore",
l1: "Demande à ton son « Qui es-tu ? Que veux-tu dire ? »",
l2: "et réponds-lui sur une 2e piste comme un vrai dialogue." },
{ id: "psy-gilligan", modes: ["explorer", "construire"], cat: "mental", badge: "KB-PSY · FLOW GÉNÉRATIF",
title: "Acceptation créative",
l1: "Transe Générative (Gilligan) : dis « Oui, et… »",
l2: "à tout ce qui sort des enceintes pendant 10 minutes." },
{ id: "peda-mozart", modes: ["explorer", "construire"], cat: "peda", badge: "KB-PEDA · MOZART",
title: "Sensation & Plaisir d'abord",
l1: "Ne pars pas de la théorie : suis une sensation ou image",
l2: "qui fait du bien, assemble par morceaux, formalise après." },
{ id: "peda-freinet", modes: ["explorer"], cat: "peda", badge: "KB-PEDA · FREINET",
title: "Tâtonnement expérimental",
l1: "Ouvre un effet/synthé inconnu et tourne les boutons",
l2: "5 min à l'oreille avant de chercher « la bonne méthode »." },
{ id: "peda-magie", modes: ["explorer"], cat: "peda", badge: "KB-PEDA · MAGIE LIVE",
title: "Tour de magie dans Live",
l1: "Chante → Convertir mélodie en MIDI → mets un piano ;",
l2: "OU active Follow Actions sur 4 clips : Live joue seul !" },
{ id: "peda-cmdz", modes: ["explorer", "construire", "finir"], cat: "peda", badge: "KB-PEDA · ÉMOTIONS",
title: "Juste assez dur + Cmd+Z",
l1: "Tout est annulable (Cmd+Z). Compare ton morceau à",
l2: "ta version d'hier, jamais au disque de référence." },
{ id: "peda-audiation", modes: ["explorer", "construire"], cat: "peda", badge: "KB-PEDA · OREILLE",
title: "Écoute intérieure (15 sec)",
l1: "Coupe le son 15s, entends le motif dans ta tête,",
l2: "puis joue-le d'un trait sur les pads sans analyser." },
{ id: "peda-inacheve", modes: ["construire", "finir"], cat: "peda", badge: "KB-PEDA · L'INACHEVÉ",
title: "Finir sur une porte ouverte",
l1: "Arrête la session sur une question ouverte ou une piste",
l2: "qui te donne envie : demain tu entres en flow en 10 s." },
{ id: "corps-debout", modes: ["explorer", "construire", "finir"], cat: "corps", badge: "CORPS · ÉCOUTE",
title: "Écouter debout",
l1: "Lève-toi de ta chaise pour écouter la boucle :",
l2: "si ton bassin bouge, le groove est validé." },
{ id: "corps-break", modes: ["explorer", "construire", "finir", "ranger"], cat: "corps", badge: "CORPS · BREAK 3 MIN",
title: "Antagonistes anti-assis",
l1: "Cadre de porte (pectoraux) · Extension debout ·",
l2: "Fentes basses D/G · Cercles épaules arrière · Poignets." },
{ id: "rang-1", modes: ["ranger"], cat: "mode", badge: "RANGER · HYGIÈNE",
title: "Trier 10 samples + Tags",
l1: "Énergie basse ? Touches 1-7 (Collections Live 12)",
l2: "et tags #Signature / #EnCours / #Live · 15 min max." }
];
var CARD_DEFAULT_MIN = {
"apb-a": 20, "apb-b": 20, "apb-c": 15, "apb-d": 20, "apb-e": 2,
"ds-1": 20, "ds-6": 20, "ds-16": 20, "ds-26": 30, "ds-27": 30,
"ds-35": 15, "ds-40": 30, "ds-56": 30, "ds-64": 45, "ds-66": 45,
"psy-act": 10, "psy-ifs": 20, "psy-pv": 10, "psy-unblend": 10,
"psy-8c5p": 5, "psy-ruisseau": 5, "psy-micro3": 3, "psy-gestalt": 5,
"psy-recadrage": 15, "psy-ancre": 3, "psy-jung": 15, "psy-gilligan": 10,
"peda-mozart": 20, "peda-freinet": 5, "peda-magie": 15, "peda-cmdz": 15,
"peda-audiation": 5, "peda-inacheve": 10,
"corps-debout": 5, "corps-break": 3, "rang-1": 15
};
var currentMode = "explorer";
var currentCard = DECK[0];
var lastCardId = "";
var sessionSec = 0;
var BREAK_OPTIONS = [2, 3, 5, 10, 15, 20, 30, 45, 60, 90];
var breakLimitSec = 20 * 60;
var sprintActive = false;
var sprintTotal = 20 * 60;
var sprintRemaining = 20 * 60;
var breathActive = false;
var breathTick = 0;
var breathCycles = 0;
function pad2(n) { return (n < 10 ? "0" : "") + n; }
function fmtMMSS(sec) {
sec = Math.max(0, Math.floor(sec));
return pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
}
function renderModeButtons() {
var cur = MODES.indexOf(currentMode);
for (var i = 0; i < MODES.length; i++) {
outlet(1, "mode_" + i, i === cur ? 1 : 0);
}
}
function renderCard() {
outlet(0, "card", currentCard.cat, currentCard.badge, currentCard.title, currentCard.l1, currentCard.l2);
outlet(1, "rule", MODE_RULES[currentMode] || "");
renderModeButtons();
renderFooter();
syncToNode();
}
function applyCardDefaultTime(card) {
var mins = (card && CARD_DEFAULT_MIN[card.id]) ? CARD_DEFAULT_MIN[card.id] : 20;
var idx = BREAK_OPTIONS.indexOf(mins);
if (idx === -1) idx = 5;
breakLimitSec = BREAK_OPTIONS[idx] * 60;
outlet(1, "break_menu", idx);
}
function renderFooter() {
var breakAlert = (sessionSec >= breakLimitSec);
if (breathActive) {
var inPhase = (breathTick < 4);
var secIn = inPhase ? (4 - breathTick) : (10 - breathTick);
var pVal = inPhase ? ((breathTick + 1) / 4.0) : ((10 - breathTick) / 6.0);
var label = (inPhase ? "INSPIRE (nez) " : "EXPIRE (bouche) ") + secIn + "s · cycle " + (breathCycles + 1) + "/6";
outlet(0, "status", label, "breath", pVal);
} else if (sprintActive) {
var denom = Math.max(1, sprintTotal);
var pValS = (denom - sprintRemaining) / denom;
outlet(0, "status", "CHRONO : " + fmtMMSS(sprintRemaining) + " / " + fmtMMSS(sprintTotal) + "  ·  Zéro jugement", "sprint", pValS);
} else if (breakAlert) {
outlet(0, "status", "TEMPS ATTEINT (" + fmtMMSS(sessionSec) + ") — Pause ou carte suivante", "break", 1.0);
} else {
var pSess = Math.min(1.0, sessionSec / breakLimitSec);
outlet(0, "status", "Temps " + fmtMMSS(sessionSec) + " / " + fmtMMSS(breakLimitSec) + "  ·  Zéro jugement", "idle", pSess);
}
}
function syncToNode() {
var payload = {
mode: currentMode,
cardId: currentCard.id,
cardCategory: currentCard.cat,
cardTitle: currentCard.title,
cardBody: currentCard.l1 + " " + currentCard.l2,
cardAction: currentCard.badge,
sprintActive: sprintActive,
sprintRemaining: sprintRemaining,
breathActive: breathActive,
breathPhase: breathActive ? (breathTick < 4 ? "inspire" : "expire") : "idle",
breathSec: breathActive ? (breathTick < 4 ? (4 - breathTick) : (10 - breathTick)) : 0,
sessionSec: sessionSec,
breakLimitSec: breakLimitSec,
breakAlert: (sessionSec >= breakLimitSec)
};
outlet(2, "sync_state", JSON.stringify(payload));
}
function draw_joker(filterCat) {
var pool = [];
for (var i = 0; i < DECK.length; i++) {
var c = DECK[i];
var matchMode = (c.modes.indexOf(currentMode) !== -1);
var matchCat = (!filterCat || filterCat === "all" || c.cat === filterCat);
if (matchMode && matchCat && c.id !== lastCardId) pool.push(c);
}
if (pool.length === 0) {
for (var j = 0; j < DECK.length; j++) {
if (DECK[j].id !== lastCardId) pool.push(DECK[j]);
}
}
var idx = Math.floor(Math.random() * pool.length);
currentCard = pool[idx];
lastCardId = currentCard.id;
applyCardDefaultTime(currentCard);
renderCard();
}
function set_mode_idx(idx) {
idx = parseInt(idx, 10);
if (idx >= 0 && idx < MODES.length) {
currentMode = MODES[idx];
renderModeButtons();
draw_joker("all");
}
}
function set_mode(name) {
var s = String(name || "").toLowerCase();
var idx = MODES.indexOf(s);
if (idx !== -1) set_mode_idx(idx);
}
function toggle_sprint() {
if (sprintActive) {
sprintActive = false;
} else {
breathActive = false;
sprintActive = true;
currentCard = DECK[0];
lastCardId = currentCard.id;
applyCardDefaultTime(currentCard);
sprintTotal = breakLimitSec;
sprintRemaining = breakLimitSec;
}
renderCard();
}
function toggle_breath() {
if (breathActive) {
breathActive = false;
} else {
breathActive = true;
breathTick = 0;
breathCycles = 0;
}
renderFooter();
syncToNode();
}
function reset_session() {
sessionSec = 0;
renderFooter();
syncToNode();
}
function set_break_idx(idx) {
idx = parseInt(idx, 10);
if (idx >= 0 && idx < BREAK_OPTIONS.length) {
breakLimitSec = BREAK_OPTIONS[idx] * 60;
if (sprintActive) {
sprintTotal = breakLimitSec;
sprintRemaining = breakLimitSec;
}
renderFooter();
syncToNode();
}
}
function tick() {
sessionSec++;
if (sprintActive) {
if (sprintRemaining > 0) sprintRemaining--;
else sprintActive = false;
}
if (breathActive) {
breathTick++;
if (breathTick >= 10) {
breathTick = 0;
breathCycles++;
if (breathCycles >= 6) {
breathActive = false;
}
}
}
renderFooter();
if (breathActive || sprintActive || (sessionSec % 5 === 0)) {
syncToNode();
}
}
function bang() {
applyCardDefaultTime(currentCard);
renderCard();
}
function anything() {
var msg = messagename;
var a = arrayfromargs(arguments);
if (msg === "tick") tick();
else if (msg === "draw") draw_joker(a.length ? String(a[0]) : "all");
else if (msg === "set_mode_idx" && a.length) set_mode_idx(a[0]);
else if (msg === "set_mode" && a.length) set_mode(a[0]);
else if (msg === "toggle_sprint") toggle_sprint();
else if (msg === "toggle_breath") toggle_breath();
else if (msg === "reset_session") reset_session();
else if (msg === "set_break_idx" && a.length) set_break_idx(a[0]);
}
