---
title: "Module Studio (surfaces sur mesure & courbes)"
shortTitle: "Studio"
icon: "🛠️"
weight: 80
kicker: "Chapitre 5 · Module 8 / 9"
subtitle: "Construisez votre propre instrument tactile (faders, rotatifs, boutons, XY), reliez-le à Live, MIDI ou OSC et sculptez des courbes auditionnées en direct."
description: "Guide du module Studio de Prod2Perf : Mode Edit, Inspecteur, multi-sorties Ableton Live / MIDI / OSC, courbes interactives et Curseur Test."
keywords: "studio, surface sur mesure, edit, inspecteur, courbes, midi, osc, fader, rotatif, macro, json, patchs"
statusBadge: "mix"
readTime: "5 min"
prevURL: "/manuel-prod2perf/05-modules/xy/"
prevTitle: "Module XY (4 balles)"
nextURL: "/manuel-prod2perf/05-modules/prompteur/"
nextTitle: "Module Prompteur"
---

## En bref

**Studio** est votre atelier de lutherie tactile. Il vous permet de composer une page qui ne contient *que* les commandes qui comptent pour votre morceau — un seul gros fader, quatre boutons d’effets ou un pédalier sur mesure.

- <span class="p2p-badge p2p-badge--v1">🟢 Disponible · V1.0.8</span> : 1 module Studio / 1 sortie, Mode Edit complet, courbes interactives avec Curseur Test en direct, import/export `.json`.
- <span class="p2p-badge p2p-badge--v23">🟣 Perspective V2</span> : modules Studio illimités, jusqu’à 4 sorties simultanées par contrôle et partage communautaire de patchs métiers.

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/studio.png" alt="Le module Studio avec contrôles personnalisés (faders, rotatifs, boutons)" />
  <figcaption>Studio : une surface sur mesure que vous dessinez exactement pour vos mains.</figcaption>
</figure>

---

## Les gestes essentiels (Mode `Edit`)

Touchez **`Edit`** (ancré en bas de la colonne) pour passer en mode création : la colonne affiche les contrôles à ajouter (**Bouton, Toggle, Switchs/Radio, Fader, Rotatif, XY**) et l’outil **`Sélect.`** (lasso multi-sélection).

<div class="p2p-table-wrap">
<table>
  <thead>
    <tr>
      <th>Geste en Mode Edit</th>
      <th>Effet</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1 tap</strong> sur un contrôle</td>
      <td>Ouvre l’<strong>Inspecteur</strong> (projeté automatiquement sur le volet voisin en Split Screen, sans déformer la grille)</td>
    </tr>
    <tr>
      <td><strong>Glisser</strong> / poignée <code>⤡</code></td>
      <td>Déplacer / redimensionner le contrôle sur la grille</td>
    </tr>
    <tr>
      <td><strong>2 taps rapides</strong></td>
      <td>Supprimer le contrôle</td>
    </tr>
    <tr>
      <td><strong>Appui long</strong></td>
      <td>Menu rapide (<em>Dupliquer / Supprimer</em>)</td>
    </tr>
  </tbody>
</table>
</div>

---

## Options avancées

<details class="p2p-details">
  <summary>Sorties (Live · MIDI · OSC), Courbes interactives et Curseur Test</summary>
  <div class="p2p-details__body">
    <figure class="p2p-figure">
      <img src="/images/prod2perf-manuel/courbes.png" alt="Éditeur de courbe interactive dans le module Studio" />
      <figcaption>Courbe interactive : double-tap pour ajouter/retirer un point, glisser un segment pour courber en douceur.</figcaption>
    </figure>
    <ul>
      <li><strong>Destinations</strong> : choisissez <strong>Ableton Live</strong>, <strong>MIDI</strong> (grilles tactiles Canal 4×4 et CC/Note 8×4) ou <strong>OSC</strong>.</li>
      <li><strong>Courbe interactive</strong> : <strong>double-tap</strong> = ajouter/retirer un point · <strong>glisser un point</strong> = déplacer · <strong>glisser haut/bas sur un segment</strong> = incurver la réponse.</li>
      <li><strong>Curseur Test</strong> : faites glisser le curseur de test pour <strong>entendre votre courbe en direct dans Ableton Live</strong> pendant que vous la réglez.</li>
      <li><strong>Courbes mémorisées (<code>Courbes (N) ▾</code>)</strong> : Appliquer, Renommer (<code>✎</code>), Dupliquer (<code>⧉</code>), Supprimer (<code>✕</code>).</li>
      <li><strong>Sécurité</strong> : <em>Vider la page</em> et <em>Modèle par défaut</em> demandent toujours une confirmation en 2 appuis.</li>
    </ul>
  </div>
</details>

---

## Exercice musical concret

<div class="p2p-exercise">
  <div class="p2p-exercise__head">
    <span class="p2p-exercise__tag">Exercice · Studio</span>
    <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span>
  </div>
  <h3>Créer un « Super Fader » de transition</h3>
  <p><strong>Intention :</strong> disposer d’un unique grand fader facile à attraper les yeux fermés pour ouvrir un filtre pendant un break.</p>
  <ol>
    <li>Ouvrez <strong>Studio</strong>, touchez <strong>Edit</strong> et ajoutez un <strong>Fader</strong>. Étirez-le bien grand avec la poignée <code>⤡</code>.</li>
    <li>Touchez le fader pour ouvrir son <strong>Inspecteur</strong>, reliez-le à la fréquence d’un filtre dans Live.</li>
    <li>Incurvez légèrement la courbe pour que l’ouverture reste douce au début, vérifiez avec le <strong>Curseur Test</strong>, puis quittez <strong>Edit</strong>.</li>
  </ol>
  <div class="p2p-exercise__jam"><strong>🎧 Clé de voûte (30 s) :</strong> jouez votre morceau et utilisez uniquement ce grand fader pour faire monter la tension avant un drop.</div>
</div>

---

## Quiz ludique

<div class="p2p-quiz" data-quiz-id="mod-studio-q1" data-explain="Le Curseur Test intégré au panneau de sortie vous permet d’auditionner en direct l’effet exact de votre courbe dans Ableton Live avant même de quitter l’Inspecteur.">
  <div class="p2p-quiz__head">
    <strong>Quiz · Studio</strong>
    <span class="p2p-quiz__level">🌿 Confirmé</span>
  </div>
  <p class="p2p-quiz__q">Comment écouter en direct dans Ableton Live l’effet d’une courbe que vous êtes en train de dessiner dans l’Inspecteur Studio ?</p>
  <div class="p2p-quiz__options">
    <button type="button" class="p2p-quiz__opt" data-correct="false">Il faut exporter en .json et redémarrer Live</button>
    <button type="button" class="p2p-quiz__opt" data-correct="true">En glissant le Curseur Test directement sous la courbe</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">En activant le Mode Aide ?</button>
  </div>
  <div class="p2p-quiz__actions">
    <button type="button" class="p2p-quiz__hint-btn">💡 Indice</button>
    <button type="button" class="p2p-quiz__reset-btn">↺ Recommencer</button>
  </div>
  <div class="p2p-quiz__hint" hidden>Il existe un curseur dédié à l’audition en direct juste sous le graphique de courbe.</div>
  <div class="p2p-quiz__feedback" hidden></div>
</div>
