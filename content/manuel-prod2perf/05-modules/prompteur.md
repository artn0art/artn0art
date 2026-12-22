---
title: "Module Prompteur (tops, repères & Auto-vue)"
shortTitle: "Prompteur"
icon: "📜"
weight: 90
kicker: "Chapitre 5 · Module 9 / 9"
subtitle: "Affichez vos tops, paroles et repères en grand sur scène — et laissez le morceau basculer automatiquement vos vues."
description: "Guide du module Prompteur de Prod2Perf : 3 sources (Repères, Clips, Drum Rack), Auto-vue [tag], Bandeau superposé, Conduite V2 et TOPS collectifs V3."
keywords: "prompteur, prompt, tops, repères, locators, drum rack, coms, auto-vue, tag, bandeau, scène, théâtre, conduite"
statusBadge: "mix"
readTime: "4 min"
prevURL: "/manuel-prod2perf/05-modules/studio/"
prevTitle: "Module Studio"
nextURL: "/manuel-prod2perf/06-interactions/"
nextTitle: "6. Comprendre les interactions entre modules"
---

## En bref

**Prompteur** affiche vos indications de scène en grand format lisible de loin et peut reconfigurer automatiquement votre écran à chaque moment clé du morceau grâce aux tags **`[Nom]`**.

- <span class="p2p-badge p2p-badge--v1">🟢 Disponible · V1.0.8</span> : 3 sources (Repères, Clips, Drum Rack), Auto-vue `[tag]` et Bandeau superposé.
- <span class="p2p-badge p2p-badge--dev">🔵 En développement</span> : Conduite dédiée avec priorité manuelle, éditeur de repères et mode répétition.
- <span class="p2p-badge p2p-badge--v23">🟣 Perspective V2 / V3</span> : TOPS collectifs multi-rôles (Chant, Guitare, Batterie, Régie) et mode Jam multi-écrans complet.

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/prompt.png" alt="Le module Prompteur avec pads du Drum Rack Coms et guide de mise en place" />
  <figcaption>Le Prompteur : vos tops, paroles ou indications de structure lisibles en un coup d’œil.</figcaption>
</figure>

---

## Les 3 sources & gestes essentiels

Dans le menu en haut du Prompteur, choisissez librement la source la plus simple pour votre Set :

<div class="p2p-table-wrap">
<table>
  <thead>
    <tr>
      <th>Source</th>
      <th>Comment ça marche</th>
      <th>Idéal pour…</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1. Repères</strong></td>
      <td>Lit directement les <strong>Locators</strong> de la timeline Live (liste cliquable <code>M1</code>, <code>M17</code>… pour y sauter)</td>
      <td>Zéro piste à créer, structure linéaire</td>
    </tr>
    <tr>
      <td><strong>2. Clips</strong></td>
      <td>Affiche les noms des clips Session ou Arrangement d’une piste dédiée</td>
      <td>Paroles, grilles d’accords, sections libres</td>
    </tr>
    <tr>
      <td><strong>3. Drum Rack</strong></td>
      <td>Chaque pad d’une piste MIDI est un top (<code>[TOP] Break</code>, <code>[NOTE] Refrain</code>) ; un sample vocal sur le pad le joue aussi au casque</td>
      <td>Tops In-Ears (retours oreillettes) &amp; théâtre</td>
    </tr>
  </tbody>
</table>
</div>

- **Bandeau** : garde le top en cours et le suivant visibles en haut par-dessus tous les autres modules.

---

## Options avancées

<details class="p2p-details">
  <summary>Auto-vue <code>[tag]</code> : changer d’écran au fil du morceau</summary>
  <div class="p2p-details__body">
    <p>Ajoutez un tag entre crochets dans le nom d’un repère, d’un clip ou d’un pad dans Ableton Live. Le Prompteur affiche le texte proprement (sans les crochets) <strong>et</strong> adapte automatiquement votre écran :</p>
    <ul>
      <li><code>Intro [Scène]</code> → rappelle toute votre <strong>Vue</strong> nommée <em>Scène</em>.</li>
      <li><code>Refrain [keys]</code> → bascule directement sur le module <strong>Keys</strong>.</li>
      <li><code>Solo [Module 1]</code> → ouvre un module interne de <strong>Studio</strong>.</li>
    </ul>
    <p><em>Astuce : dans l’atelier Vues, le bouton <code>[ ]</code> copie automatiquement le tag exact de votre vue.</em></p>
  </div>
</details>

<details class="p2p-details">
  <summary>🟣 Perspective V3 : le TOP collectif, un rendez-vous commun</summary>
  <div class="p2p-details__body">
    <p>À l’horizon V3, un même repère <code>Refrain [Refrain]</code> enverra un <strong>TOP commun</strong> où chaque musicien verra uniquement ce qui lui est utile : paroles plein écran pour le chant, pédalier et accords pour la guitare, compteur de break pour la batterie, conduite lumière pour la régie. <em>Une case vide conserve toujours l’état en cours.</em></p>
  </div>
</details>

---

## Exercice musical concret

<div class="p2p-exercise">
  <div class="p2p-exercise__head">
    <span class="p2p-exercise__tag">Exercice · Prompteur</span>
    <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span>
  </div>
  <h3>Faire apparaître vos repères et basculer automatiquement</h3>
  <p><strong>Intention :</strong> que votre tablette passe toute seule sur le clavier quand arrive le solo, sans lâcher votre instrument.</p>
  <ol>
    <li>Dans Ableton Live, nommez deux repères : <code>Couplet [clips]</code> et <code>Solo [keys]</code>.</li>
    <li>Ouvrez <strong>Prompteur</strong>, choisissez la source <strong>Repères</strong> et activez <strong>Auto-vue</strong> (plus le <strong>Bandeau</strong>).</li>
    <li>Lancez la lecture : au passage du repère <em>Solo</em>, le clavier s’ouvre tout seul !</li>
  </ol>
  <div class="p2p-exercise__jam"><strong>🎧 Clé de voûte (30 s) :</strong> cliquez dans la liste des repères du Prompteur pour sauter directement au refrain et tester le changement de vue.</div>
</div>

---

## Quiz ludique

<div class="p2p-quiz" data-quiz-id="mod-prompt-q1" data-explain="Le texte entre crochets [keys] agit comme un tag Auto-vue : le Prompteur affiche proprement « Solo » et bascule automatiquement l’écran sur le module Keys.">
  <div class="p2p-quiz__head">
    <strong>Quiz · Prompteur</strong>
    <span class="p2p-quiz__level">🌿 Confirmé</span>
  </div>
  <p class="p2p-quiz__q">Vous nommez un repère Live <code>Solo [keys]</code> avec Auto-vue activé. Que fait Prod2Perf quand la tête de lecture atteint ce repère ?</p>
  <div class="p2p-quiz__options">
    <button type="button" class="p2p-quiz__opt" data-correct="true">Il affiche « Solo » et bascule automatiquement sur le module Keys</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">Il met Ableton Live en pause</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">Il mute toutes les pistes sauf le piano</button>
  </div>
  <div class="p2p-quiz__actions">
    <button type="button" class="p2p-quiz__hint-btn">💡 Indice</button>
    <button type="button" class="p2p-quiz__reset-btn">↺ Recommencer</button>
  </div>
  <div class="p2p-quiz__hint" hidden>Regardez ce qui se trouve entre crochets <code>[…]</code>.</div>
  <div class="p2p-quiz__feedback" hidden></div>
</div>
