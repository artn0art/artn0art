---
title: "Module Mixer"
shortTitle: "Mixer"
icon: "🎚️"
weight: 30
kicker: "Chapitre 5 · Module 3 / 9"
subtitle: "Équilibrez vos pistes avec précision : faders anti-saut, panoramiques, Sends A–D, Retours, Master et vue Slots."
description: "Guide du module Mixer de Prod2Perf V1.0.8 : vues Multi/Volume/Pan/Slots/Toggles/Sends, double-tap 0 dB, mode Relative et 0 dB Limit."
keywords: "mixer, fader, volume, 0 db, pan, sends, retours, master, mute, solo, relative, slots, multi"
statusBadge: "v1"
readTime: "4 min"
prevURL: "/manuel-prod2perf/05-modules/arrange/"
prevTitle: "Module Arrange"
nextURL: "/manuel-prod2perf/05-modules/device/"
nextTitle: "Module Device & Panneaux"
---

## En bref

**Mixer** transforme votre tablette en console de mixage tactile, fluide et sûre. Grâce au mode **Relative**, poser le doigt sur un fader ne crée jamais de saut brusque de volume — un détail qui change tout sur scène.

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/mixer.png" alt="Le module Mixer en vue Volume avec tranches, Retours et Master" />
  <figcaption>Le module Mixer : faders lisibles, bloc Retours &amp; Master à droite, et changement de vue en un tap.</figcaption>
</figure>

---

## Les gestes essentiels

<div class="p2p-table-wrap">
<table>
  <thead>
    <tr>
      <th>Élément</th>
      <th>1 tap / Glisser</th>
      <th>2 taps</th>
      <th>Appui long</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Fader de volume / Send</strong></td>
      <td>Glisser = ajuster le niveau</td>
      <td><strong>Retour exact à <code>0,0 dB</code></strong></td>
      <td>—</td>
    </tr>
    <tr>
      <td><strong>Panoramique</strong></td>
      <td>Glisser = gauche / droite</td>
      <td><strong>Retour exact au centre</strong></td>
      <td>—</td>
    </tr>
    <tr>
      <td><strong>En-tête de piste</strong></td>
      <td>Sélectionner la piste</td>
      <td><strong>Mute / Unmute</strong></td>
      <td>Menu piste (Solo, Armer, Instruments/Effets…)</td>
    </tr>
    <tr>
      <td><strong>Vue Slots (devices)</strong></td>
      <td>1 tap = ouvrir le device</td>
      <td>Allumer / Éteindre le device</td>
      <td>Options du device</td>
    </tr>
  </tbody>
</table>
</div>

---

## Options avancées

<details class="p2p-details">
  <summary>Les 6 vues du Mixer + Retours, Master et options de confort</summary>
  <div class="p2p-details__body">
    <ul>
      <li><strong>Colonne de droite</strong> : <strong>Multi</strong> (volume, pan et boutons sur la même tranche) · <strong>Volume</strong> · <strong>Panning</strong> · <strong>Slots</strong> (les devices de chaque piste) · <strong>Toggles</strong> (<code>S</code> et <code>●</code> en grand) · <strong>Send A à D</strong>.</li>
      <li><strong>Retours &amp; Master</strong> : affichables ou masquables indépendamment à droite de la console.</li>
      <li><strong>Mode <em>Relative</em></strong> (barre d’options) : le fader suit le déplacement relatif de votre doigt au lieu de sauter à l’endroit touché.</li>
      <li><strong><code>0 dB Limit</code></strong> : empêche un fader de dépasser <code>0 dB</code> par mégarde pendant un concert.</li>
      <li><strong>Zoom 2 doigts</strong> &amp; <strong>All Trk</strong> : élargissez les tranches à votre convenance (<code>48</code> à <code>180 px</code>) ou affichez toutes les pistes d’un coup.</li>
      <li><strong>Supprimer un retour</strong> (en mode Production, Live arrêté) : affichez les Retours, maintenez le nom du retour et confirmez sous 15 s (retire aussi ses effets).</li>
    </ul>
  </div>
</details>

<div class="p2p-callout p2p-callout--tip">
  <p class="p2p-callout__title">🏠 Analogie musicale : pourquoi utiliser un Send vers un Return ?</p>
  <p>Envoyer plusieurs pistes vers une même réverbe en <strong>Return A</strong> place tous vos musiciens <em>dans la même pièce</em> — le mix gagne en cohésion et votre Mac économise du CPU.</p>
</div>

---

## Exercice musical concret

<div class="p2p-exercise">
  <div class="p2p-exercise__head">
    <span class="p2p-exercise__tag">Exercice · Mixer</span>
    <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span>
  </div>
  <h3>Créer de la profondeur puis revenir à l’équilibre</h3>
  <p><strong>Intention :</strong> faire passer une mélodie « au loin » puis la ramener au premier plan.</p>
  <ol>
    <li>En vue <strong>Volume</strong>, baissez doucement votre piste mélodique pour faire de la place.</li>
    <li>Passez sur <strong>Send A</strong> (Reverb) et montez l’envoi de cette même piste jusqu’à entendre la queue de réverbe.</li>
    <li>Revenez en vue <strong>Volume</strong> et faites <strong>2 taps</strong> sur le fader : il retourne instantanément à <code>0,0 dB</code>.</li>
  </ol>
  <div class="p2p-exercise__jam"><strong>🎧 Clé de voûte (30 s) :</strong> isolez une piste en Solo (<code>S</code>), écoutez ses détails, puis libérez tout d’un tap avec <code>S✕ Unsolo</code>.</div>
</div>

---

## Quiz ludique

<div class="p2p-quiz" data-quiz-id="mod-mixer-q1" data-explain="Le mode Relative fait bouger le fader en fonction du mouvement de votre doigt, sans jamais le faire sauter brutalement au point de contact.">
  <div class="p2p-quiz__head">
    <strong>Quiz · Mixer</strong>
    <span class="p2p-quiz__level">🌿 Confirmé</span>
  </div>
  <p class="p2p-quiz__q">Sur scène, quelle option du Mixer évite qu’un volume ne saute brutalement si vous posez le doigt un peu trop haut sur un fader ?</p>
  <div class="p2p-quiz__options">
    <button type="button" class="p2p-quiz__opt" data-correct="true">Le mode Relative</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">La vue Slots</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">All Trk</button>
  </div>
  <div class="p2p-quiz__actions">
    <button type="button" class="p2p-quiz__hint-btn">💡 Indice</button>
    <button type="button" class="p2p-quiz__reset-btn">↺ Recommencer</button>
  </div>
  <div class="p2p-quiz__hint" hidden>Son nom indique que le mouvement est « relatif » à la position précédente du fader.</div>
  <div class="p2p-quiz__feedback" hidden></div>
</div>
