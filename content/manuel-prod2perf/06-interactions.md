---
title: "Comprendre les interactions entre modules"
shortTitle: "Interactions modules"
chapter: 6
weight: 60
kicker: "Chapitre 6 · Synergies"
subtitle: "Chaque module est simple seul — réunis côte à côte en Split Screen, ils dialoguent en temps réel pour fluidifier votre jeu."
description: "Comment les 9 modules de Prod2Perf interagissent : sélection de piste synchronisée, Split Screen 2/3/4 zones, duos créatifs et Inspecteur projeté."
keywords: "interactions, split screen, multi-vues, synergies, sélection piste, combo, tampon, auto-vue, inspecteur"
parcours: ["apprends", "recherche"]
statusBadge: "v1"
readTime: "4 min"
prevURL: "/manuel-prod2perf/05-modules/prompteur/"
prevTitle: "Module Prompteur"
nextURL: "/manuel-prod2perf/07-scene/"
nextTitle: "7. Préparer une performance scénique"
---

## Tout reste synchronisé autour de votre piste active

Dans Prod2Perf, la sélection d’une piste est **partagée en temps réel** entre tous vos volets et même entre plusieurs appareils connectés au même Mac. Sélectionnez votre piste *Basse* dans **Clips** : **Mixer** la met en valeur, **Device** (en mode `🔓 Auto`) affiche aussitôt ses effets, **Biblio** la choisit comme `CIBLE` et **Keys** est prêt à la jouer.

<div class="p2p-diagram" aria-label="Schéma des interactions entre modules Prod2Perf">
  <svg viewBox="0 0 720 185" xmlns="http://www.w3.org/2000/svg" role="img">
    <rect x="16" y="20" width="140" height="58" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
    <text x="86" y="45" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13" fill="#161616">📚 Biblio</text>
    <text x="86" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">Charge son / FX</text>

    <line x1="156" y1="49" x2="206" y2="49" stroke="#d97706" stroke-width="2"/>
    <polygon points="206,49 197,44 197,54" fill="#d97706"/>

    <rect x="206" y="20" width="150" height="58" rx="12" fill="#ffffff" stroke="#161616" stroke-width="1.6"/>
    <text x="281" y="45" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13" fill="#161616">🔌 Device / 🎹 Keys</text>
    <text x="281" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">Sculpte &amp; joue</text>

    <line x1="356" y1="49" x2="406" y2="49" stroke="#161616" stroke-width="2"/>
    <polygon points="406,49 397,44 397,54" fill="#161616"/>

    <rect x="406" y="20" width="140" height="58" rx="12" fill="#ffffff" stroke="#15803d" stroke-width="1.6"/>
    <text x="476" y="45" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13" fill="#161616">🎛️ Clips</text>
    <text x="476" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">Idées &amp; scènes</text>

    <line x1="546" y1="49" x2="582" y2="49" stroke="#15803d" stroke-width="2"/>
    <polygon points="582,49 573,44 573,54" fill="#15803d"/>

    <rect x="582" y="20" width="122" height="58" rx="12" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="643" y="45" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13" fill="#161616">🎞️ Arrange</text>
    <text x="643" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#525252">Structure &amp; LOC</text>

    <rect x="110" y="114" width="210" height="56" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
    <text x="215" y="139" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13" fill="#92400e">🎚️ Mixer · 🎯 XY · 🛠️ Studio</text>
    <text x="215" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#78350f">Équilibre &amp; expression en direct</text>

    <rect x="400" y="114" width="230" height="56" rx="12" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.6"/>
    <text x="515" y="139" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13" fill="#5b21b6">📜 Prompteur [tag]</text>
    <text x="515" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#6d28d9">Bascule Vues, Modules &amp; Studio</text>
  </svg>
</div>

---

## Cinq combinaisons qui changent la vie

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/espace-1.png" alt="Disposition à trois zones : Arrange en haut, Clips et Mixer en bas" />
  <figcaption>Exemple de disposition 3 zones : Arrange en haut, Clips et Mixer côte à côte en bas.</figcaption>
</figure>

1. **Clips + Keys (`2 H/B` — vue `Scène` par défaut)** : lancez vos boucles en haut pendant que vous jouez la mélodie ou les pads en bas.
2. **Arrange + Device + Mixer (`3 Haut` — vue `Prod` par défaut)** : voyez votre structure en haut, sculptez l’effet de la piste active à gauche et ajustez vos volumes à droite.
3. **Clips + Arrange (`2 G/D`)** : transférez vos scènes vers la timeline via `⫴→☰` (et le mode Tampon 📋) tout en gardant un œil sur votre grille Session.
4. **Studio + n’importe quel volet (Inspecteur projeté)** : en Split Screen, ouvrir l’Inspecteur d’un contrôle Studio le projette automatiquement dans le volet voisin, sans jamais comprimer votre grille !
5. **Prompteur + Mixer (`2 G/D` — vue `Théâtre` par défaut)** : gardez vos tops de scène en grand à gauche et vos faders essentiels à droite.

---

## Exercice musical concret

<div class="p2p-exercise">
  <div class="p2p-exercise__head">
    <span class="p2p-exercise__tag">Exercice · Synergies</span>
    <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span>
  </div>
  <h3>Jouer un duo Device + Keys sans changer d’écran</h3>
  <ol>
    <li>Ouvrez <strong>Vues</strong> et choisissez une disposition <strong>2 G/D</strong> (ou <strong>2 H/B</strong>) avec <strong>Device</strong> d’un côté et <strong>Keys</strong> de l’autre.</li>
    <li>Sur Device, ouvrez le panneau de votre synthé (ex. <em>Drift</em> ou <em>Operator</em>) et activez <strong>🔒 Lock</strong> si vous voulez qu’il reste affiché.</li>
    <li>Jouez une phrase de la main droite sur Keys pendant que votre main gauche ouvre progressivement le filtre sur Device.</li>
  </ol>
  <div class="p2p-exercise__jam"><strong>🎧 Clé de voûte (30 s) :</strong> revenez ensuite sur une vue <strong>1 seule zone</strong> pour savourer la différence entre richesse et épure.</div>
</div>
