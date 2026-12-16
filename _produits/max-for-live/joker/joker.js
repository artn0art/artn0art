/* (c) artn0art — Protected M4L Core · Do not redistribute or reverse-engineer */
"use strict";
const API = "http://127.0.0.1:4849";
const MODE_INFO = {
explorer:   "<strong>EXPLORER</strong> (20–30 min) — Générer sans juger : zéro arrangement, zéro mixage, aucun enjeu de résultat.",
construire: "<strong>CONSTRUIRE</strong> (60–90 min) — Prendre 1 idée de la banque Explorer → structure & arrangement. Règle des 20 min.",
finir:      "<strong>FINIR</strong> (45–60 min) — 1 seul morceau, oreille fraîche : zéro sound design, on tranche, on bounce, on ferme.",
ranger:     "<strong>RANGER</strong> (20–45 min) — Énergie basse : tags #Signature / #EnCours / #Live, Collections 1–7, tri _inbox."
};
const FULL_DECK = [
{ id: "apb-a", modes: ["explorer", "construire"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · A",
title: "Le Sprint Chronométré 20 Minutes",
body: "1. Lance le chrono 20 min.\n2. Règle stricte : 3 pistes max (1 Kick, 1 Basse, 1 Élément Mélodique ou Vocal).\n3. Interdiction formelle de mixer, d'égaliser ou de chercher des plugins.\n4. À la sonnerie : boucle 8 mesures sauvée dans micro-idees/, puis pause." },
{ id: "apb-b", modes: ["explorer"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · B",
title: "Défi « Sample Imposé » (1 son → 3 rôles)",
body: "Extrait 1 seul son (un coup de snare, un accord de Rhodes, un souffle) dans un Simpler, dupliqué en 3 pistes :\n• Piste 1 : -24 demi-tons + passe-bas → sub-bass\n• Piste 2 : Warp Texture grain élevé → nappe d'ambiance\n• Piste 3 : Slicing → kit rythmique." },
{ id: "apb-c", modes: ["explorer", "construire"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · C",
title: "Swap de Similarité « À l'Aveugle » (≈)",
body: "1. Prends un Drum Rack ou Simpler existant et lance la boucle.\n2. Clique sur l'icône ≈ de similarité sonore Live 12.\n3. Ferme les yeux et clique 5 fois d'affilée sur →.\n4. Rouvre les yeux et adapte le groove à cette surprise." },
{ id: "apb-d", modes: ["explorer", "construire"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · D",
title: "Déconstruction de Référence (Side Brain)",
body: "1. Glisse un morceau de référence dans une piste REFERENCE (hors effets Master).\n2. Boucle les mesures 1 à 8.\n3. Recopie uniquement le placement rythmique du Kick et de la Snare.\n4. Mute la référence : tu as déjà une fondation qui tourne." },
{ id: "apb-e", modes: ["explorer"], cat: "declencheur", badge: "ANTI-PAGE BLANCHE · E",
title: "Capture MIDI (Jeu libre les yeux fermés)",
body: "1. NE mets PAS Live en REC.\n2. Lance le métronome ou un simple charleston.\n3. Ferme les yeux et joue sur Push/clavier 2 minutes librement.\n4. Appuie sur Cmd + Shift + C (Capture MIDI) : zéro pression." },
{ id: "ds-1", modes: ["explorer"], cat: "desantis", badge: "DESANTIS #1",
title: "Three Ways to Start",
body: "Ne commence pas par le milieu. Démarre soit par le bas (Kick + Basse), soit par le haut (Voix + Lead), soit par un accident sonore pur (sample insolite)." },
{ id: "ds-6", modes: ["explorer"], cat: "desantis", badge: "DESANTIS #6",
title: "Mise en Place (8 sons)",
body: "Choisis 8 sons dans ta sonothèque, ferme le navigateur de Live, et compose uniquement avec ces 8 briques." },
{ id: "ds-16", modes: ["explorer"], cat: "desantis", badge: "DESANTIS #16",
title: "Goal-less Exploration",
body: "Ouvre un set sans aucune intention de sauvegarder ni de faire écouter à qui que ce soit. Joue uniquement pour la vibration et le jeu du moment." },
{ id: "ds-26", modes: ["construire"], cat: "desantis", badge: "DESANTIS #26",
title: "Breadth Before Depth",
body: "Travaille d'abord horizontalement sur les 3 minutes du morceau avant de passer 1 heure à peaufiner un coup de caisse claire." },
{ id: "ds-27", modes: ["construire", "finir"], cat: "desantis", badge: "DESANTIS #27",
title: "Foreground, Middle, Background",
body: "Hiérarchise tes plans sonores : 1 élément devant (sec, puissant), 2 au milieu, le reste au fond (filtré, noyé de réverb)." },
{ id: "ds-35", modes: ["explorer", "construire"], cat: "desantis", badge: "DESANTIS #35",
title: "Rythme 3+3+2 (Le Tresillo)",
body: "Découpe la mesure en 3 croches + 3 croches + 2 croches sur un beat ou une ligne de basse pour faire chalouper le groove immédiatement." },
{ id: "ds-40", modes: ["construire", "finir"], cat: "desantis", badge: "DESANTIS #40",
title: "Kick & Bass Composite",
body: "Considère le kick et la basse comme un seul instrument : si le kick frappe, la basse s'efface ; si la basse module, le kick reste sec." },
{ id: "ds-56", modes: ["construire", "finir"], cat: "desantis", badge: "DESANTIS #56",
title: "Arranging as a Subtractive Process",
body: "Duplique ta boucle sur 64 mesures en mode Arrangement (Tab), puis sculpte en effaçant au burin pour créer les breaks et la respiration." },
{ id: "ds-64", modes: ["finir"], cat: "desantis", badge: "DESANTIS #64",
title: "Rendering as Commitment (Freeze & Flatten)",
body: "Congelez et aplatissez la piste en audio. Tu t'interdis de retoucher le MIDI : le choix est gravé, tu peux avancer." },
{ id: "ds-66", modes: ["finir"], cat: "desantis", badge: "DESANTIS #66",
title: "Rendements décroissants",
body: "Savoir s'arrêter quand le mixage est à 90 % pour ne pas stériliser la vie du morceau. Bounce daté et fermeture propre." },
{ id: "psy-act", modes: ["explorer", "construire", "finir"], cat: "mental", badge: "NON-JUGEMENT · ACT",
title: "Défusionner avec la voix critique",
body: "« Mon cerveau me dit que ce son est nul : je le remercie pour son avis et je continue à jouer. »\nLa pensée est une météo, pas un ordre d'arrêter." },
{ id: "psy-ifs", modes: ["explorer", "construire"], cat: "mental", badge: "NON-JUGEMENT · IFS",
title: "Enfant Créateur aujourd'hui, Éditeur demain",
body: "Laisse l'Enfant Créateur composer librement sans filtre aujourd'hui. N'invite l'Éditeur / Juge que demain matin, à oreille fraîche." },
{ id: "psy-pv", modes: ["explorer", "construire", "ranger"], cat: "mental", badge: "POLYVAGAL · SÉCURITÉ",
title: "Sortir du figement dorsal",
body: "Quand la page blanche paralyse, ne force pas : déclenche une contrainte ludique de 10 minutes pour réactiver le Vagal Ventral (sécurité & curiosité)." },
{ id: "psy-unblend", modes: ["explorer", "construire", "finir"], cat: "mental", badge: "KB-PSY · IFS UNBLENDING",
title: "Unblending — « Une part de moi »",
body: "Remplace « je suis bloqué / c'est nul » par « une part de moi critique ce son ».\nDemande-lui aimablement de prendre un pas de recul juste le temps de jouer 10 minutes (pas par force, par invitation)." },
{ id: "psy-8c5p", modes: ["explorer", "construire"], cat: "mental", badge: "KB-PSY · IFS 8C / 5P",
title: "Boussole du Self : Curiosité & Espièglerie",
body: "Question flash : est-ce que je ressens Calme, Curiosité, Créativité ou Espièglerie (Playfulness) ?\nSi tu ressens irritation, pression ou jugement, une part a pris le volant : reconnais-la et invite-la à se poser." },
{ id: "psy-ruisseau", modes: ["explorer", "construire", "finir"], cat: "mental", badge: "KB-PSY · ACT RUISSEAU",
title: "Feuilles sur le ruisseau (Défusion)",
body: "À chaque pensée parasite (« trop simple », « déjà entendu »), pose-la sur une feuille qui descend un ruisseau.\nNe cherche pas à la chasser : regarde-la passer doucement et reviens aux pads." },
{ id: "psy-micro3", modes: ["explorer", "construire", "finir", "ranger"], cat: "mental", badge: "KB-PSY · ACT 3 MIN",
title: "Micro-ancrage 3 minutes",
body: "• Minute 1 : observer pensées, émotions, corps sans rien changer.\n• Minute 2 : rassembler l'attention sur le souffle.\n• Minute 3 : élargir au corps entier et aux sons de la pièce." },
{ id: "psy-gestalt", modes: ["explorer", "construire"], cat: "mental", badge: "KB-PSY · GESTALT",
title: "Le Critique sur la chaise vide",
body: "Externalise la voix critique à voix haute pendant 30 s, puis réponds-lui :\n« J'entends ce que tu veux protéger, mais maintenant c'est moi qui joue. »" },
{ id: "psy-recadrage", modes: ["explorer", "construire"], cat: "mental", badge: "KB-PSY · PALO ALTO",
title: "Recadrage d'accident (Reframing)",
body: "Ne corrige pas la « fausse note » ou le décalage rythmique : change le cadre.\nTraite cet accident comme la signature du morceau et construis 4 mesures autour." },
{ id: "psy-ancre", modes: ["explorer", "construire", "finir"], cat: "mental", badge: "KB-PSY · PNL ANCRE",
title: "Ancre de Flow personnelle",
body: "Reviens 20 secondes dans un souvenir fort de flow et de joie musicale (en mode associé : voir, entendre, sentir), puis associe un geste simple (ex. pression pouce-index) pour le réactiver avant de jouer." },
{ id: "psy-jung", modes: ["explorer"], cat: "mental", badge: "KB-PSY · JUNG",
title: "Imagination Active sonore",
body: "Lâche le contrôle rationnel : écoute un synthé ou un sample et demande-lui « Qui es-tu ? Que veux-tu dire ? », puis réponds-lui sur une 2ᵉ piste comme un vrai dialogue." },
{ id: "psy-gilligan", modes: ["explorer", "construire"], cat: "mental", badge: "KB-PSY · FLOW GÉNÉRATIF",
title: "Acceptation créative (Stephen Gilligan)",
body: "Principe de la Transe Générative : dis « Oui, et… » à tout ce qui sort des enceintes pendant 10 minutes, en accueillant chaque imprévu comme matière première." },
{ id: "peda-mozart", modes: ["explorer", "construire"], cat: "peda", badge: "KB-PEDA · STRATÉGIE MOZART",
title: "Sensation & Plaisir d'abord (Dilts / Colgrass)",
body: "Ne pars pas de la théorie ni de la notation : pars d'une sensation, d'une image ou d'un geste qui fait du bien.\nAssemble par morceaux autour du plaisir, et ne formalise qu'en tout dernier." },
{ id: "peda-freinet", modes: ["explorer"], cat: "peda", badge: "KB-PEDA · FREINET",
title: "Tâtonnement expérimental",
body: "Ouvre un synthé ou un effet que tu ne maîtrises pas encore, tourne les boutons 5 minutes à l'oreille et à la surprise — avant de chercher « la bonne méthode »." },
{ id: "peda-magie", modes: ["explorer"], cat: "peda", badge: "KB-PEDA · MAGIE DANS LIVE",
title: "Tour de magie pour réveiller la curiosité",
body: "Choisis un tour dans Live :\n• Chante une phrase → « Convertir la mélodie en piste MIDI » → pose un piano dessus.\n• OU mets des Follow Actions sur 4 clips Session pour laisser Live improviser seul." },
{ id: "peda-cmdz", modes: ["explorer", "construire", "finir"], cat: "peda", badge: "KB-PEDA · ÉMOTIONS",
title: "Le « Juste assez dur » + Droit à Cmd+Z",
body: "Peur de casser ? Tout est annulable (Cmd+Z).\nDéception ? Compare toujours ton morceau à ta propre version d'hier, jamais au disque de référence." },
{ id: "peda-audiation", modes: ["explorer", "construire"], cat: "peda", badge: "KB-PEDA · ÉCOUTE INTÉRIEURE",
title: "Entendre avant de jouer (15 secondes)",
body: "Coupe le son 15 secondes, imagine la ligne de basse ou la réponse mélodique dans ta tête, puis joue-la d'un trait sur les pads sans analyser l'harmonie." },
{ id: "peda-inacheve", modes: ["construire", "finir"], cat: "peda", badge: "KB-PEDA · L'INACHEVÉ",
title: "Finir sur une porte ouverte",
body: "Arrête la session tant que ça roule encore, sur une question ouverte (« demain je teste le break sans kick ») : tu rentreras dans le flow en 10 secondes à la reprise." },
{ id: "corps-debout", modes: ["explorer", "construire", "finir"], cat: "corps", badge: "CORPS · ÉCOUTE",
title: "Écouter debout",
body: "Lève-toi de ta chaise pour juger l'énergie de ta boucle : l'oreille change et si ton bassin bouge, le groove est validé." },
{ id: "corps-break", modes: ["explorer", "construire", "finir", "ranger"], cat: "corps", badge: "CORPS · BREAK 3 MIN",
title: "Mouvements antagonistes (toutes les 45 min)",
body: "• 30s Cadre de porte (ouverture pectoraux)\n• 30s Extension lombaire arrière debout\n• 30s Fente basse droite + 30s gauche (psoas)\n• 30s Cercles épaules arrière × 10\n• 30s Extension poignets + secouer les doigts." },
{ id: "rang-1", modes: ["ranger"], cat: "mode", badge: "RANGER · HYGIÈNE",
title: "Trier 10 samples & Collections 1–7",
body: "Énergie basse ? Utilise les touches 1 à 7 dans Live 12 pour classer 10 sons dans tes Collections et poser #Signature / #EnCours / #Live." }
];
const RITUELS = [
{ id: "avant", title: "Avant la session (10–15 min · avant-session.md)", open: true, items: [
"Corps : étirements épaules, nuque, poignets + ouverture pectoraux",
"3 respirations profondes (ancrage) + verre d'eau à portée",
"Oreilles : écoute d'un morceau de référence à volume calibré",
"Voix (matin) : 3 min didgeridoo OU beatbox (activation)",
"Mental : écrire 1 phrase d'intention du jour + visualiser 30 sec"
]},
{ id: "break3", title: "Break 3 min (toutes les 45–60 min · antagonistes.md)", open: false, items: [
"30s Porte : mains sur le cadre, avancer (pectoraux)",
"30s Extension debout : mains sur les reins, extension arrière lente",
"30s Fente basse droite + 30s fente basse gauche (psoas/hanches)",
"30s Cercles épaules arrière × 10 (jamais avant)",
"30s Poignets : extension + flexion + secouer les doigts"
]},
{ id: "apres", title: "Après la session (5–10 min · apres-session.md)", open: false, items: [
"Bounce de travail daté (YYYY-MM-DD_projet_vX.wav) dans work-in-progress/",
"Commentaire Master : où j'en suis + prochaine étape de reprise",
"3 lignes de journal : ce qui a marché · bloqué · 1 trouvaille",
"Corps sortie : 2 min debout, regard au loin 30s, eau, pectoraux",
"Fin de journée : 10 min marche dehors + 5 min overtones (parasympathique)"
]}
];
const DIAGNOSTICS = [
{ s: "« Je boucle sur 4 mesures depuis 2 heures »", c: "Peur de perdre l'énergie du loop en passant à l'arrangement.", a: "Duplique sur 32–64 mesures en Arrangement (Tab), puis sculpte par soustraction (#56)." },
{ s: "« Le son est mou / pas au niveau commercial »", c: "Confusion entre phase d'écriture et phase de mixage.", a: "Coupe les plugins du Master, passe au casque à bas volume : le morceau doit marcher nu." },
{ s: "« Rien de ce que je joue ne me plaît »", c: "Fatigue auditive ou exigence trop haute pour le moment.", a: "Change immédiatement de mode : passe en Ranger (10 samples) ou 30 min de marche dehors." }
];
const COLLECTIONS = [
["1", "Rouge", "Morceaux #EnCours", "3–5 morceaux actifs dans b_atelier/"],
["2", "Orange", "Racks #Signature", "Meilleurs Instrument/FX Racks maison"],
["3", "Jaune", "Études #SideBrain", "Déconstructions par genre"],
["4", "Vert", "Performance #Live", "Sets scéniques & stem decks"],
["5", "Bleu", "Favorites Batteries", "10 kicks, snares, kits fétiches"],
["6", "Violet", "Outils & M4L", "Joker, Push 3 Companion, génératif"],
["7", "Blanc/Gris", "À Trier / Inbox", "Repérés au vol, à reclasser"]
];
let state = {
mode: "explorer",
filterCat: "all",
card: FULL_DECK[0],
liveConnected: false,
sprintActive: false,
sprintRemaining: 1200,
breathActive: false,
breathTick: 0,
sessionSec: 0,
breakLimitSec: 2700
};
let localTimer = null;
const $ = (id) => document.getElementById(id);
const fmtMMSS = (s) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, "0")}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, "0")}`;
function postLive(cmd, val) {
fetch(`${API}/action`, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ cmd, val })
}).catch(() => {});
}
function renderCardUI() {
const c = state.card;
const el = $("jokerCard");
if (el) el.dataset.cat = c.cat || "flow";
$("cardBadge").textContent = c.badge;
$("cardTitle").textContent = c.title;
$("cardBody").textContent = c.body;
}
function renderModeUI() {
document.querySelectorAll(".mode-pill").forEach(b => b.classList.toggle("active", b.dataset.mode === state.mode));
$("ruleBanner").innerHTML = MODE_INFO[state.mode] || "";
}
function renderTimersUI() {
$("sprintVal").textContent = fmtMMSS(state.sprintRemaining);
$("btnSprint").classList.toggle("active", state.sprintActive);
$("btnSprint").textContent = state.sprintActive ? `■ Sprint (${fmtMMSS(state.sprintRemaining)})` : "Sprint 20 min";
$("sessionVal").textContent = fmtMMSS(state.sessionSec);
$("sessionBox").classList.toggle("alert", state.sessionSec >= (state.breakLimitSec || 2700));
const sessLbl = $("sessionBox").querySelector(".t-lbl");
if (sessLbl) sessLbl.textContent = `Session (break à ${Math.round((state.breakLimitSec || 2700) / 60)}')`;
const bBox = $("breathBox");
bBox.classList.toggle("hidden", !state.breathActive);
$("btnBreath").classList.toggle("active", state.breathActive);
if (state.breathActive) {
const ins = state.breathTick < 4;
const rem = ins ? (4 - state.breathTick) : (10 - state.breathTick);
$("breathPhase").textContent = ins ? `Inspire par le nez (${rem} s)` : `Expire doucement par la bouche (${rem} s)`;
$("breathOrb").className = "breath-orb " + (ins ? "inspire" : "expire");
}
}
function drawCard(syncLive = true) {
let pool = FULL_DECK.filter(c =>
c.modes.includes(state.mode) &&
(state.filterCat === "all" || c.cat === state.filterCat) &&
c.id !== state.card.id
);
if (!pool.length) pool = FULL_DECK.filter(c => c.id !== state.card.id);
state.card = pool[Math.floor(Math.random() * pool.length)];
renderCardUI();
if (syncLive && state.liveConnected) postLive("draw", state.filterCat);
}
function initSSE() {
if (typeof EventSource === "undefined") return;
try {
const sse = new EventSource(`${API}/events`);
sse.addEventListener("sync", (e) => {
state.liveConnected = true;
$("liveLed").classList.add("ok");
const d = JSON.parse(e.data);
if (d.mode && MODE_INFO[d.mode]) {
state.mode = d.mode;
renderModeUI();
}
if (d.cardId) {
const found = FULL_DECK.find(c => c.id === d.cardId);
if (found) { state.card = found; renderCardUI(); }
}
if (typeof d.sprintActive === "boolean") state.sprintActive = d.sprintActive;
if (typeof d.sprintRemaining === "number") state.sprintRemaining = d.sprintRemaining;
if (typeof d.breathActive === "boolean") state.breathActive = d.breathActive;
if (typeof d.sessionSec === "number") state.sessionSec = d.sessionSec;
if (typeof d.breakLimitSec === "number" && d.breakLimitSec > 0) state.breakLimitSec = d.breakLimitSec;
if (d.breathActive && d.breathPhase) {
state.breathTick = d.breathPhase === "inspire" ? (4 - (d.breathSec || 4)) : (10 - (d.breathSec || 6));
}
renderTimersUI();
});
sse.onerror = () => {
state.liveConnected = false;
$("liveLed").classList.remove("ok");
};
} catch (e) { console.warn('[Joker]', e); }
}
function startLocalFallbackTimer() {
localTimer = setInterval(() => {
if (state.liveConnected) return;
state.sessionSec++;
if (state.sprintActive) {
if (state.sprintRemaining > 0) state.sprintRemaining--;
else state.sprintActive = false;
}
if (state.breathActive) {
state.breathTick = (state.breathTick + 1) % 10;
}
renderTimersUI();
}, 1000);
}
function renderRituels() {
const saved = JSON.parse(localStorage.getItem("joker:checks:v1") || "{}");
$("intentionInput").value = localStorage.getItem("joker:intention:v1") || "";
$("intentionInput").addEventListener("input", (e) => {
localStorage.setItem("joker:intention:v1", e.target.value);
});
const box = $("rituelsList");
box.innerHTML = RITUELS.map(r => `
<details class="box" ${r.open ? "open" : ""}>
<summary><span>${r.title}</span><span>▸</span></summary>
${r.items.map((txt, i) => {
const key = `${r.id}:${i}`;
const chk = !!saved[key];
return `<label class="check-item ${chk ? "done" : ""}">
<input type="checkbox" data-key="${key}" ${chk ? "checked" : ""}>
<span>${txt}</span>
</label>`;
}).join("")}
</details>
`).join("");
box.querySelectorAll("input[type=checkbox]").forEach(inp => {
inp.addEventListener("change", () => {
const cur = JSON.parse(localStorage.getItem("joker:checks:v1") || "{}");
cur[inp.dataset.key] = inp.checked;
localStorage.setItem("joker:checks:v1", JSON.stringify(cur));
inp.closest(".check-item").classList.toggle("done", inp.checked);
});
});
}
function renderDeblocage() {
const triggers = FULL_DECK.filter(c => c.cat === "declencheur");
const mental = FULL_DECK.filter(c => c.cat === "mental");
$("deblocageList").innerHTML = `
<details class="box" open>
<summary><span>Les 5 Déclencheurs d'Urgence (choisir 1 seul)</span><span>▸</span></summary>
<div class="stack">
${triggers.map(t => `<div style="padding:8px 10px;background:var(--bg);border-radius:8px;border-left:3px solid var(--orange)">
<strong>${t.title}</strong><div style="font-size:13px;color:var(--muted);white-space:pre-line;margin-top:3px">${t.body}</div>
</div>`).join("")}
</div>
</details>
<details class="box" open>
<summary><span>Diagnostics de Blocage &amp; Antidotes</span><span>▸</span></summary>
<table class="info-table">
<thead><tr><th>Symptôme</th><th>Cause</th><th>Antidote immédiat</th></tr></thead>
<tbody>${DIAGNOSTICS.map(d => `<tr><td><strong>${d.s}</strong></td><td style="color:var(--muted)">${d.c}</td><td>${d.a}</td></tr>`).join("")}</tbody>
</table>
</details>
<details class="box">
<summary><span>Non-Jugement (ACT · IFS · Polyvagal)</span><span>▸</span></summary>
<div class="stack">
${mental.map(m => `<div style="padding:8px 10px;background:var(--bg);border-radius:8px;border-left:3px solid var(--purple)">
<strong>${m.title}</strong><div style="font-size:13px;color:var(--muted);white-space:pre-line;margin-top:3px">${m.body}</div>
</div>`).join("")}
</div>
</details>
`;
}
function renderBoussole() {
const docsList = [
"avant-session.md", "antiseche-flow.md", "modes.md", "anti-page-blanche.md",
"antagonistes.md", "guide-desantis-74-strategies.md", "parcours-flow-creation.md",
"apres-session.md", "README.md"
];
$("boussoleContent").innerHTML = `
<details class="box" open>
<summary><span>Les 7 Collections Live 12 (Touches 1 à 7) &amp; 4 Tags Didier</span><span>▸</span></summary>
<table class="info-table">
<thead><tr><th>Touche</th><th>Couleur</th><th>Collection</th><th>Usage</th></tr></thead>
<tbody>${COLLECTIONS.map(c => `<tr><td><code>${c[0]}</code></td><td>${c[1]}</td><td><strong>${c[2]}</strong></td><td style="color:var(--muted)">${c[3]}</td></tr>`).join("")}</tbody>
</table>
<p style="margin-top:8px;font-size:12.5px;color:var(--muted)">Tags socles <strong>Didier</strong> : <code>#EnCours</code> · <code>#SideBrain</code> · <code>#Signature</code> · <code>#Live</code> · Similarité sonore : icône <code>≈</code></p>
</details>
<details class="box">
<summary><span>Table Énergie × Moment × Mode</span><span>▸</span></summary>
<table class="info-table">
<thead><tr><th>Moment</th><th>Basse</th><th>Moyenne</th><th>Haute</th></tr></thead>
<tbody>
<tr><td><strong>Matin (7–12h)</strong></td><td>Explorer</td><td>Construire</td><td><strong>Finir / Construire</strong></td></tr>
<tr><td><strong>Midi (13–15h)</strong></td><td>Ranger</td><td>Ranger</td><td>Digestion</td></tr>
<tr><td><strong>Après-midi (15–19h)</strong></td><td>Explorer</td><td>Explorer</td><td>Construire</td></tr>
<tr><td><strong>Soir (19h+)</strong></td><td>Ranger léger</td><td>Explorer léger</td><td>Protéger sommeil</td></tr>
</tbody>
</table>
</details>
<details class="box">
<summary><span>Lire les 9 fiches sources (1_apprendre/methode/)</span><span>▸</span></summary>
<div class="filter-row" id="docChips" style="margin-bottom:8px">
${docsList.map(f => `<button class="chip doc-chip" data-doc="${f}">${f.replace(".md", "")}</button>`).join("")}
</div>
<pre class="doc-pre" id="docViewer">Clique sur une fiche ci-dessus pour la lire en direct depuis ~/Music/Ableton/1_apprendre/methode/.</pre>
</details>
`;
document.querySelectorAll(".doc-chip").forEach(btn => {
btn.addEventListener("click", () => {
document.querySelectorAll(".doc-chip").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
const name = btn.dataset.doc;
$("docViewer").textContent = "Chargement…";
fetch(`${API}/doc/${encodeURIComponent(name)}`)
.then(r => r.json())
.then(d => { $("docViewer").textContent = d.ok ? d.content : ("Erreur : " + d.error); })
.catch(() => { $("docViewer").textContent = "Ouvre le module Joker dans Ableton Live (serveur :4849) pour lire les fiches .md en direct."; });
});
});
}
document.addEventListener("DOMContentLoaded", () => {
document.querySelectorAll(".mode-pill").forEach(btn => {
btn.addEventListener("click", () => {
state.mode = btn.dataset.mode;
renderModeUI();
if (state.liveConnected) postLive("set_mode", state.mode);
else drawCard(false);
});
});
document.querySelectorAll(".tab-btn").forEach(btn => {
btn.addEventListener("click", () => {
document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
document.querySelectorAll(".panel").forEach(p => p.classList.add("hidden"));
$(`panel-${btn.dataset.tab}`).classList.remove("hidden");
});
});
document.querySelectorAll(".filter-row .chip").forEach(chip => {
chip.addEventListener("click", () => {
document.querySelectorAll(".filter-row .chip").forEach(c => c.classList.remove("active"));
chip.classList.add("active");
state.filterCat = chip.dataset.cat;
drawCard(true);
});
});
$("btnDraw").addEventListener("click", () => drawCard(true));
$("btnSprint").addEventListener("click", () => {
if (state.liveConnected) postLive("toggle_sprint", 1);
else {
state.sprintActive = !state.sprintActive;
if (state.sprintActive) state.sprintRemaining = 1200;
renderTimersUI();
}
});
$("btnBreath").addEventListener("click", () => {
if (state.liveConnected) postLive("toggle_breath", 1);
else { state.breathActive = !state.breathActive; state.breathTick = 0; renderTimersUI(); }
});
$("btnBreathStop").addEventListener("click", () => {
if (state.liveConnected) postLive("toggle_breath", 1);
else { state.breathActive = false; renderTimersUI(); }
});
$("btnResetSession").addEventListener("click", () => {
if (state.liveConnected) postLive("reset_session", 1);
else { state.sessionSec = 0; renderTimersUI(); }
});
$("btnResetChecks").addEventListener("click", () => {
localStorage.removeItem("joker:checks:v1");
renderRituels();
});
renderModeUI();
renderCardUI();
renderTimersUI();
renderRituels();
renderDeblocage();
renderBoussole();
initSSE();
startLocalFallbackTimer();
});
