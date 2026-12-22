---
title: "Comprendre les gestes et la navigation"
shortTitle: "Gestes & navigation"
chapter: 3
weight: 30
kicker: "Chapitre 3 · Grammaire tactile"
subtitle: "Un seul langage tactile partout dans l’application, plus les exceptions naturelles du jeu musical."
description: "Grammaire tactile générale (1 tap, 2 taps, appui long, glisser), exceptions musicales, barre de transport, tiroir Tempo, rail des modules et Mode Aide ?."
keywords: "gestes, tap, double tap, appui long, glisser, barre de transport, tempo, métronome, capture midi, mode aide, navigation"
parcours: ["decouvre", "apprends", "recherche"]
statusBadge: "v1"
readTime: "5 min"
prevURL: "/manuel-prod2perf/02-installer/"
prevTitle: "2. Installer et réussir sa première connexion"
nextURL: "/manuel-prod2perf/04-premier-morceau/"
nextTitle: "4. Créer son premier morceau"
---

## Un repère pour tous les modules

Prod2Perf est conçu pour les doigts, pas comme une télécommande de souris. Une fois cette règle mémorisée, vous savez déjà naviguer dans **tous** les modules :

> **Un tap pour jouer, ouvrir ou sélectionner. Deux taps pour accéder aux actions rapides. Un appui long pour organiser et personnaliser.** *(Et glisser pour régler en continu.)*

<div class="p2p-diagram" aria-label="Les 4 gestes tactiles universels de Prod2Perf">
  <svg viewBox="0 0 720 155" xmlns="http://www.w3.org/2000/svg" role="img">
    <rect x="8" y="10" width="164" height="135" rx="14" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
    <text x="90" y="42" text-anchor="middle" font-size="22">👆</text>
    <text x="90" y="68" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14" fill="#161616">1 tap</text>
    <text x="90" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="11" fill="#92400e">Jouer · Ouvrir · Sélectionner</text>
    <text x="90" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">Clip, piste, module,</text>
    <text x="90" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">repère LOC, pad</text>

    <rect x="188" y="10" width="164" height="135" rx="14" fill="#ffffff" stroke="#161616" stroke-width="1.5"/>
    <text x="270" y="42" text-anchor="middle" font-size="22">👆👆</text>
    <text x="270" y="68" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14" fill="#161616">2 taps</text>
    <text x="270" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="11" fill="#161616">Actions rapides</text>
    <text x="270" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">Éditer/créer clip, 0 dB,</text>
    <text x="270" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">centre pan, Mute piste</text>

    <rect x="368" y="10" width="164" height="135" rx="14" fill="#ffffff" stroke="#15803d" stroke-width="1.5"/>
    <text x="450" y="42" text-anchor="middle" font-size="22">👇⏱️</text>
    <text x="450" y="68" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14" fill="#161616">Appui long</text>
    <text x="450" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="11" fill="#15803d">Organiser · Personnaliser</text>
    <text x="450" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">Menu clip/piste/scène,</text>
    <text x="450" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">options d’un module</text>

    <rect x="548" y="10" width="164" height="135" rx="14" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"/>
    <text x="630" y="42" text-anchor="middle" font-size="22">↔️</text>
    <text x="630" y="68" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14" fill="#161616">Glisser</text>
    <text x="630" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-weight="600" font-size="11" fill="#1d4ed8">Réglage continu</text>
    <text x="630" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">Fader, potard, XY,</text>
    <text x="630" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">timeline, dessin de notes</text>
  </svg>
</div>

Un léger tremblement du doigt (`< 10 px`) ne compte jamais comme un glisser : vos doubles taps et appuis longs restent fiables même sur scène.

---

## Les exceptions propres aux gestes musicaux

La musique passe toujours avant la mécanique. C’est pourquoi certains gestes de jeu font volontairement exception à la grammaire générale :

<div class="p2p-callout p2p-callout--music">
  <p class="p2p-callout__title">🎹 Exceptions musicales à connaître</p>
  <ul>
    <li><strong>Touches de piano, pads et grille ISO (Keys)</strong> : elles réagissent <em>dès le premier contact</em> (aucun délai d’attente pour un double tap ou un appui long) afin de jouer en rythme avec une latence minimale. Pour changer de clavier ou ouvrir les options, faites vos gestes sur le bouton du module ou du bandeau.</li>
    <li><strong>Lancement de clips en vue Scène / Perf</strong> : 2 taps sur un clip ne créent ni n’ouvrent rien — les clips se jouent, c’est tout. Un appui long sur un clip ne le déclenche jamais par erreur.</li>
    <li><strong>EQ Eight (courbe de fréquences)</strong> : 1er tap sur un point = <em>sélectionner la bande sans la déplacer</em> ; glisser ensuite = régler fréquence et gain ; 2 taps rapides = On/Off. Cela évite de dérégler un filtre en voulant simplement le sélectionner.</li>
    <li><strong>Position de lecture (barre du haut)</strong> : en lecture seule au 1er tap (ne fait jamais sauter brutalement à <code>1.1.1</code> pendant un morceau).</li>
  </ul>
</div>

---

## La barre du haut (transport)

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/barre-du-haut.png" alt="La barre de transport en haut de Prod2Perf, de Play jusqu'au bouton Connexion" />
  <figcaption>La barre du haut rassemble l’essentiel du transport et de la connexion, personnalisable selon vos besoins.</figcaption>
</figure>

<div class="p2p-table-wrap">
<table>
  <thead>
    <tr>
      <th>Commande</th>
      <th>1 tap</th>
      <th>2 taps / Appui long</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>▶ Play</strong></td>
      <td>Lecture</td>
      <td>2 taps = Stop · Appui long = Play, Stop, Stop tous les clips, Retour <code>1.1.1</code></td>
    </tr>
    <tr>
      <td><strong>■ Stop</strong></td>
      <td>Stop</td>
      <td>2 taps (ou déjà arrêté) = Retour à <code>1.1.1</code></td>
    </tr>
    <tr>
      <td><strong>Capture</strong></td>
      <td>Capture MIDI</td>
      <td>Appui long = Capture, Undo, Redo</td>
    </tr>
    <tr>
      <td><strong>● Rec</strong></td>
      <td>Enregistrement Arrangement On/Off</td>
      <td>Appui long = Prise fixe <code>1 · 2 · 4 · 8</code> mesures</td>
    </tr>
    <tr>
      <td><strong>Tempo</strong></td>
      <td>Ouvre le <strong>Tiroir Tempo</strong></td>
      <td>Chiffre par chiffre (− / +), <strong>TAP</strong> (≥ 3 appuis) et <strong>Nudge − / +</strong></td>
    </tr>
    <tr>
      <td><strong>Métronome</strong></td>
      <td>On / Off</td>
      <td>Appui long = Décompte (<code>Off · 1 · 2 · 4 mes.</code>), Signature (<code>4/4 · 3/4 · 6/8…</code>), Resync</td>
    </tr>
    <tr>
      <td><strong>Boucle</strong></td>
      <td>Loop On / Off</td>
      <td>Appui long = Boucler entre 2 repères ou sur 4 / 8 mesures</td>
    </tr>
    <tr>
      <td><strong>Gamme (♭♯)</strong></td>
      <td>Activer/choisir tonique &amp; gamme</td>
      <td>Synchronisé en direct avec Ableton Live</td>
    </tr>
    <tr>
      <td><strong>↶ Undo / ↷ Redo</strong></td>
      <td>Annuler / Rétablir</td>
      <td>Appui long = Historique</td>
    </tr>
    <tr>
      <td><strong>? · ↻ · ● · ⚙ · Vues</strong></td>
      <td>Mode Aide · Resync · Connexion · Préférences · Vues</td>
      <td><em>Espaces 1·2·3</em> et <em>Plein écran / Zen</em> sont masqués par défaut et réactivables dans Vues.</td>
    </tr>
  </tbody>
</table>
</div>

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/tiroir-tempo.png" alt="Le tiroir Tempo : réglage chiffre par chiffre, Nudge et TAP" />
  <figcaption>Le tiroir Tempo : touchez un chiffre pour l’ajuster précisément, ou battez la mesure sur TAP (3 appuis minimum).</figcaption>
</figure>

---

## Le rail des modules et le Mode Aide (`?`)

Sur le côté de l’écran (à droite par défaut, plaçable à gauche dans les Préférences), le **rail** donne accès aux **9 modules** + à l’icône **clavier ⌨️** tout en bas (Télécommande Mac & boîtes de dialogue Live).

- **1 tap** sur un module du rail = l’ouvrir.
- **Appui long** sur un module du rail = ouvrir ses **Options**, choisir ce qui s’affiche ou se masque, activer son **Mode Logo** ou réinitialiser uniquement ce module (`↺ Réglages d’usine`).

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/aide.png" alt="Le Mode Aide intégré affichant la fiche explicative du bouton Tempo" />
  <figcaption>Le Mode Aide (?) : 51 fiches intégrées, sans jamais rien envoyer à Ableton Live.</figcaption>
</figure>

Besoin d’un rappel en pleine répétition ? Touchez **`?`** puis n’importe quel bouton : sa fiche explique à quoi il sert sans rien déclencher dans Live. Touchez **Quitter** pour reprendre le jeu.

---

## Exercice pratique

<div class="p2p-exercise">
  <div class="p2p-exercise__head">
    <span class="p2p-exercise__tag">Exercice · Grammaire tactile</span>
    <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span>
  </div>
  <h3>Apprivoiser les 3 gestes sans stress</h3>
  <ol>
    <li>Touchez <strong>Keys</strong> (1 tap) pour ouvrir le clavier, jouez quelques notes.</li>
    <li>Maintenez le doigt sur l’icône <strong>Keys</strong> dans le rail (appui long) pour découvrir ses options, sans rien modifier, puis refermez.</li>
    <li>Ouvrez <strong>Mixer</strong> (1 tap), baissez un fader en glissant, puis faites <strong>2 taps</strong> dessus : il revient exactement à <code>0,0 dB</code>.</li>
  </ol>
  <div class="p2p-exercise__jam"><strong>🎧 Clé de voûte :</strong> activez le bouton <code>?</code> et explorez 3 commandes inconnues en 30 secondes, l’esprit tranquille.</div>
</div>

---

## Quiz express

<div class="p2p-quiz" data-quiz-id="ch3-q1" data-explain="Les touches et pads de Keys répondent dès le premier contact (0 délai) pour rester parfaitement en rythme. L’appui long et les options se font sur le bouton du module ou du bandeau.">
  <div class="p2p-quiz__head">
    <strong>Vérifiez le réflexe</strong>
    <span class="p2p-quiz__level">🌱 Débutant</span>
  </div>
  <p class="p2p-quiz__q">Pourquoi une touche de piano dans Keys ne déclenche-t-elle pas de menu si vous maintenez votre doigt dessus pendant 2 secondes ?</p>
  <div class="p2p-quiz__options">
    <button type="button" class="p2p-quiz__opt" data-correct="false">Parce que l’appui long n’existe pas dans Prod2Perf</button>
    <button type="button" class="p2p-quiz__opt" data-correct="true">Parce que maintenir une note est un geste musical : les touches réagissent toujours au jeu direct</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">Parce qu’il faut activer le Mode Aide avant</button>
  </div>
  <div class="p2p-quiz__actions">
    <button type="button" class="p2p-quiz__hint-btn">💡 Indice</button>
    <button type="button" class="p2p-quiz__reset-btn">↺ Recommencer</button>
  </div>
  <div class="p2p-quiz__hint" hidden>Pensez à ce qui se passe quand on tient un accord sur un vrai synthétiseur.</div>
  <div class="p2p-quiz__feedback" hidden></div>
</div>
