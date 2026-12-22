---
title: "Module Keys (ISO, Piano & Pads)"
shortTitle: "Keys"
icon: "🎹"
weight: 60
kicker: "Chapitre 5 · Module 6 / 9"
subtitle: "Jouez directement en MIDI sur une grille ISO façon Push, un piano multi-claviers ou des pads 4×4 / 32 pads."
description: "Guide du module Keys de Prod2Perf V1.0.8 : surfaces ISO, Piano (2/3 claviers), Pads (4×4, 32 pads, Drum+Notes), gammes, accords et canal MIDI."
keywords: "keys, clavier, piano, iso, push, pads, 4x4, 32 pads, midi, gammes, accords, panic, canal midi"
statusBadge: "v1"
readTime: "4 min"
prevURL: "/manuel-prod2perf/05-modules/browser/"
prevTitle: "Module Biblio"
nextURL: "/manuel-prod2perf/05-modules/xy/"
nextTitle: "Module XY (4 balles)"
---

## En bref

**Keys** transforme votre tablette ou votre téléphone en véritable instrument de jeu MIDI (via le port virtuel **`Prod2Perf MIDI`**). Trois surfaces sont disponibles à tout moment dans la colonne latérale — et Prod2Perf mémorise toujours votre dernière surface choisie.

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/keys.png" alt="Le module Keys affiché en grille de Pads" />
  <figcaption>Le module Keys en mode Pads : réponse immédiate au premier contact, Arm et Panic à portée de pouce.</figcaption>
</figure>

---

## Les trois surfaces & gestes essentiels

<div class="p2p-table-wrap">
<table>
  <thead>
    <tr>
      <th>Surface</th>
      <th>Pour quel jeu ?</th>
      <th>Gestes &amp; options</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>ISO</strong></td>
      <td>Grille chromatique ou verrouillée en gamme (quartes façon Push)</td>
      <td>Toutes les cases portant la même note MIDI s’allument simultanément.</td>
    </tr>
    <tr>
      <td><strong>Keys (Piano)</strong></td>
      <td>Clavier piano empilé sur <strong>2 ou 3 claviers</strong></td>
      <td>Appui long sur le bouton <code>Keys</code> pour choisir 2 ou 3 claviers empilés.</td>
    </tr>
    <tr>
      <td><strong>Pads</strong></td>
      <td>Batterie, Drum Rack ou jeu mixte</td>
      <td>3 dispositions : <code>4×4</code> (16 pads) · <code>2×(4×4)</code> (32 pads) · <code>4×4 Drum + 4×4 Notes</code>.</td>
    </tr>
  </tbody>
</table>
</div>

- **Colonne latérale** : **Canal MIDI** (1 tap = grille `Ch.1` à `Ch.16`) · **Arm (`●`)** · **Panic** (coupe instantanément toute note bloquée).
- **Exception musicale** : chaque touche et chaque pad joue *dès le premier contact* — aucun délai d’appui long sur les touches elles-mêmes.

---

## Options avancées

<details class="p2p-details">
  <summary>Bandeau supérieur indépendant par surface &amp; mode Accords</summary>
  <div class="p2p-details__body">
    <ul>
      <li><strong>Bandeau indépendant</strong> : faites un <strong>appui long sur <code>ISO</code>, <code>Keys</code> ou <code>Pads</code></strong> pour choisir quels boutons du bandeau s’affichent en <strong>Prod</strong> et en <strong>Perf</strong> (avec bouton <code>↺ Bandeau d’usine</code>).</li>
      <li><strong>Mode Accord</strong> : jouez une note seule, une <strong>Triade</strong> ou un accord de <strong>7e</strong> en un seul doigt, en harmonie avec la gamme active dans Live.</li>
    </ul>
  </div>
</details>

---

## Exercice musical concret

<div class="p2p-exercise">
  <div class="p2p-exercise__head">
    <span class="p2p-exercise__tag">Exercice · Keys</span>
    <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span>
  </div>
  <h3>Improviser dans la tonalité sans fausse note</h3>
  <p><strong>Intention :</strong> trouver une mélodie ou une suite d’accords expressive en mode ISO.</p>
  <ol>
    <li>Dans la barre du haut, activez <strong>Gamme (♭♯)</strong> et choisissez une tonalité (ex. <em>Do mineur</em>).</li>
    <li>Ouvrez <strong>Keys → ISO</strong> et armez une piste synthé (<code>●</code>).</li>
    <li>Jouez librement pendant 4 mesures, puis essayez le mode <strong>Accord : Triade</strong> pour enrichir votre harmonie.</li>
  </ol>
  <div class="p2p-exercise__jam"><strong>🎧 Clé de voûte (30 s) :</strong> passez en <code>4×4 Drum + 4×4 Notes</code> pour déclencher un kick/snare de la main gauche tout en jouant une basse de la main droite.</div>
</div>

<div class="p2p-chromatic" id="chromatic-keys">
  <div class="p2p-chromatic__head">
    <span class="p2p-chromatic__sym" aria-hidden="true">◈</span>
    <strong>Indice Chromatic 1 / 3 · Voir ce que l’on entend</strong>
    <span class="p2p-badge p2p-badge--v1">🟢 À écouter dans Live</span>
  </div>
  <p><em>« Joue un <strong>La</strong>, puis retrouve-le une octave plus haut. Sa hauteur change. Qu’est-ce qui te permet de reconnaître la même note sur le piano et sur le clavier isomorphe ? »</em></p>
  <details class="p2p-details">
    <summary>Prends le temps d’écouter, puis déplie la clé</summary>
    <div class="p2p-details__body">
      <p>D’une octave à l’autre, la hauteur change mais la note garde son <strong>identité</strong> (le même nom, la même famille sonore). Sur le piano, elle revient au même endroit par rapport aux touches noires ; sur la grille <strong>ISO</strong>, toutes les cases portant cette même note s’allument ensemble.</p>
      <p class="p2p-chromatic__links">Poursuivre le fil <strong>◈</strong> : <a href="/manuel-prod2perf/05-modules/device/#chromatic-osc">Indice 2 · Oscillateur (220 / 440 / 880 Hz)</a> · <a href="/manuel-prod2perf/05-modules/device/#chromatic-fx">Indice 3 · Filtre passe-bas</a> · <a href="/manuel-prod2perf/10-quiz/#jouer-a-loreille">Atelier Jouer à l’oreille</a></p>
    </div>
  </details>
</div>

---

## Quiz ludique

<div class="p2p-quiz" data-quiz-id="mod-keys-q1" data-explain="Le bouton Panic dans la colonne latérale de Keys coupe immédiatement toutes les notes MIDI tenues sans arrêter votre morceau.">
  <div class="p2p-quiz__head">
    <strong>Quiz · Keys</strong>
    <span class="p2p-quiz__level">🌱 Débutant</span>
  </div>
  <p class="p2p-quiz__q">Une note de synthé reste bloquée pendant une répétition. Quel bouton de la colonne Keys la coupe instantanément ?</p>
  <div class="p2p-quiz__options">
    <button type="button" class="p2p-quiz__opt" data-correct="false">Arm</button>
    <button type="button" class="p2p-quiz__opt" data-correct="true">Panic</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">Canal MIDI</button>
  </div>
  <div class="p2p-quiz__actions">
    <button type="button" class="p2p-quiz__hint-btn">💡 Indice</button>
    <button type="button" class="p2p-quiz__reset-btn">↺ Recommencer</button>
  </div>
  <div class="p2p-quiz__hint" hidden>C’est le nom universel du bouton « couper toutes les notes MIDI » sur un clavier maître.</div>
  <div class="p2p-quiz__feedback" hidden></div>
</div>
