---
title: "Personnaliser son environnement"
shortTitle: "Personnaliser"
chapter: 8
weight: 80
kicker: "Chapitre 8 · Sur mesure"
subtitle: "Façonnez vos Vues, Dispositions, Permissions, Conduite et Préférences — tout en sachant que chaque réglage reste réversible."
description: "Atelier Vues, dispositions 1 à 4 zones, permissions par vue (PERF_RULES_SCHEMA), Conduite, Espaces 1-2-3, Préférences, Ambiances, Skins et export JSON."
keywords: "personnaliser, vues, dispositions, permissions, conduite, préférences, ambiances, skins, logo, json, exporter, réinitialiser, espaces"
parcours: ["apprends", "recherche"]
statusBadge: "mix"
readTime: "5 min"
prevURL: "/manuel-prod2perf/07-scene/"
prevTitle: "7. Préparer une performance scénique"
nextURL: "/manuel-prod2perf/09-depannage/"
nextTitle: "9. Résoudre les difficultés courantes"
---

## L’Atelier Vues : un seul endroit pour tout organiser

Touchez le bouton **Vues** en haut à droite (séparé des Préférences). De haut en bas, vous retrouvez les quatre piliers de Prod2Perf en direct :

1. **Choix & édition de Vue** : choisissez parmi les 3 vues de départ (**`Prod`**, **`Scène 🔒`**, **`Théâtre 🔒`**) ou créez la vôtre (**Nouvelle Vue… ＋ Créer**). Boutons `[ ]` (copier le tag Prompteur), `↻` (mettre à jour), `✎` (renommer), `✕` (supprimer).
2. **Barre de transport** : cochez ou masquez les boutons visibles en haut (y compris *Espaces `1·2·3`* et *Plein écran / Zen*, masqués par défaut au démarrage).
3. **Disposition** : choisissez sur une ligne entre **`1 vue` · `2 H/B` · `2 G/D` · `3 Bas` · `3 Haut` · `4 Quad`**.
4. **Rail & Écran de la Vue** : choisissez quels modules apparaissent dans le rail (`Aucun / Tous`), touchez une zone de l’écran miniature, puis touchez un module dans **Insérer**.
5. **Affichage & 🔒 Permissions du module** : masquez des sous-éléments ou verrouillez une permission précise, puis validez avec **`✓ Appliquer`**.

<div class="p2p-callout p2p-callout--tip">
  <p class="p2p-callout__title">🔒 Les 3 garanties de confort de la personnalisation</p>
  <ul>
    <li><strong>Rien ne disparaît jamais vraiment</strong> : toute commande masquée reste visible et réactivable dans <strong>Vues</strong>.</li>
    <li><strong>Isolation stricte entre vues</strong> : verrouiller <code>Rec</code> ou <code>Armer</code> dans <strong>Scène</strong> ne bloque jamais votre vue <strong>Prod</strong>.</li>
    <li><strong>Synchro &amp; Sauvegarde <code>.json</code></strong> : vos vues sont synchronisées automatiquement entre Mac et iPad via le pont (<code>~/.prod2perf_vues.json</code>), et exportables/importables en fichier <code>.json</code>.</li>
  </ul>
</div>

---

## Permissions règle par règle (`V1.0.8`)

Dans chaque vue, vous pouvez autoriser ou verrouiller individuellement : l’enregistrement (`Rec`), `Undo/Save`, l’armement de piste, le menu piste, l’édition ou la création de clips, l’édition et les repères Arrangement, le mode Edit de Studio, les options de module et l’édition des Vues.

<details class="p2p-details">
  <summary>🔵 En développement : Conduite dédiée &amp; explication de verrou</summary>
  <div class="p2p-details__body">
    <p>Dans la prochaine évolution en cours de développement :</p>
    <ul>
      <li><strong>Conduite dédiée</strong> : choix explicite de la source (<code>auto</code>, <code>manual</code>, <code>session</code>, <code>arrangement</code>, <code>drum</code>) et <strong>priorité manuelle</strong> (si vous changez de vue à la main, un rappel automatique ne reprend jamais la main tant que vous ne demandez pas la reprise).</li>
      <li><strong>Explication de verrouillage</strong> : toucher une commande verrouillée explique exactement quelle règle la bloque et où la trouver, sans jamais déverrouiller ni rejouer le geste par surprise.</li>
    </ul>
  </div>
</details>

---

## Préférences (icône engrenage `⚙`)

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/connexion.png" alt="Fenêtre des Préférences et Connexion dans Prod2Perf" />
  <figcaption>Les Préférences : apparence, côté du rail, mode Logo, diagnostic et réglages d’usine.</figcaption>
</figure>

- **Mode Logo (Icône)** : **`OFF`** (texte + icônes) · **`Modules`** (suit le bouton `Logo` choisi dans chaque module) · **`Général`** (icônes seules partout pour un maximum d’épure).
- **Côté du rail & sous-menus** : **`Gauche`** ou **`Droite`** (idéal pour les gauchers ou les configurations double-tablette).
- **Apparence** : Sombre / Clair · **5 Ambiances** (*Obsidienne, Jour, Ardoise, Graphite, Émeraude*) · **4 Skins** (*KO-II, Matrix, Gattaca, Rétro*).
- **Réglages d’usine** : confirmation en 2 appuis — remet l’interface à zéro **sans jamais toucher à votre licence ni à votre connexion Wi-Fi**.

---

## Exercice pratique

<div class="p2p-exercise">
  <div class="p2p-exercise__head">
    <span class="p2p-exercise__tag">Exercice · Personnalisation</span>
    <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span>
  </div>
  <h3>Créer votre vue « Minimaliste »</h3>
  <ol>
    <li>Ouvrez <strong>Vues</strong>, saisissez <code>Minimaliste</code> puis touchez <strong>＋ Créer</strong>.</li>
    <li>Choisissez la disposition <strong>1 vue</strong>, placez uniquement <strong>Mixer</strong> ou <strong>Keys</strong>, puis verrouillez <code>Rec</code>.</li>
    <li>Validez (<code>✓ Appliquer</code>), basculez vers <strong>Prod</strong> puis revenez sur <strong>Minimaliste</strong> : vos deux univers cohabitent sans jamais se gêner.</li>
  </ol>
</div>
