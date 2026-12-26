# Architecture éditoriale et pédagogique — Manuel Prod2Perf

> **Fil conducteur éditorial** : *La liberté de faire simple, même lorsque l’on maîtrise un outil puissant.*
> **Philosophie** : *Simple à découvrir. Libre à personnaliser. Puissant à maîtriser. Laisser l’attention à la musique.*
> **Référence fonctionnelle** : `~/Code/_projets/dd-prod2perf-v1-108` (Prod2Perf **V1.0.8**) · **Documents fondateurs** : `VISION-PROD2PERF-V1-V2-V3.md`, `CHARTE-CONCEPTION.md`, `PEDAGOGIE-PROD2PERF.md`, `RECETTE-CREATION-V1.md`, `GESTES-RACCOURCIS-ERGO.md`.

---

## 1. Protection contre l'écrasement (`sync-manuel.py`)

### Constat mesuré
Le script `~/Code/_projets/dd-prod2perf/_scripts/sync-manuel.py` (appelé par `valider-avant-push.sh --check`) synchronise automatiquement :
- `dd-prod2perf/MANUEL.md` → `artn0art/content/boutique/prod2perf-manuel/index.md`
- `dd-prod2perf/manuel/*.png` → `artn0art/static/images/prod2perf-manuel/*.png`

### Décision d'isolation
Pour garantir qu'**aucun travail éditorial ne puisse être écrasé** tout en respectant l'interdiction de modifier `dd-prod2perf` et les pages commerciales (`content/boutique/prod2perf/index.md`) :
1. Le manuel pédagogique est construit dans sa propre section Hugo dédiée : **`content/manuel-prod2perf/`** (URL locale : `/manuel-prod2perf/`).
2. `content/boutique/prod2perf-manuel/index.md` reste **strictement intact** (la garde `sync-manuel.py --check` continue de passer sans erreur).
3. Toutes les captures existantes (`/images/prod2perf-manuel/*.png`, 24 PNG) sont réutilisées en lecture seule, complétées par des schémas SVG vectoriels intégrés.
4. Une fois le manuel validé par Didier, la bascule de l'alias `/prod2perf/manuel/` et du lien boutique se fera en une étape dédiée et autorisée.

---

## 2. Les trois portes d'entrée

La page d'accueil `/manuel-prod2perf/` s'ouvre sur la **Note à l'attention des musiciens** (*« Avant de commencer… »*, signée *Didier — artn0art*), suivie du fil conducteur éditorial et de **trois portes d'entrée** adaptées à l'intention du lecteur :

| Parcours | Intention | Destination directe |
|---|---|---|
| **🎹 Je découvre** | *Je veux jouer tout de suite.* | Installation express → Les 3 gestes clés → Jouer ses premiers clips & notes (`02-installer` → `03-gestes` → `04-premier-morceau`) |
| **🎼 J'apprends** | *Je veux construire un morceau accompagné.* | Parcours guidé complet du Set vierge jusqu'à la scène (`04-premier-morceau` → `05-modules` → `06-interactions` → `07-scene` → `10-quiz`) |
| **🔍 Je recherche** | *Je veux comprendre une fonction précise.* | Barre de recherche instantanée + index direct des 9 modules, des gestes, des concepts et du dépannage (`05-modules`, `08-personnaliser`, `09-depannage`) |

---

## 3. Arborescence complète (10 chapitres + 9 fiches modules)

| # | URL | Titre | Contenu principal |
|---:|---|---|---|
| 0 | `/manuel-prod2perf/` | Accueil du manuel | Note aux musiciens, fil conducteur, 3 portes d'entrée, recherche instantanée, légende V1.0.8 / En dev / V2–V3, carte des 10 chapitres |
| 1 | `/manuel-prod2perf/01-philosophie/` | 1. Comprendre Prod2Perf et sa philosophie | Laisser l'attention à la musique, les **4 concepts fondamentaux** (Vue, Disposition, Permissions, Conduite), progression Débutant/Confirmé/Avancé, horizons V1 / V2 / V3 |
| 2 | `/manuel-prod2perf/02-installer/` | 2. Installer et réussir sa première connexion | Prérequis V1.0.8 (Mac, Live 12/13, iPad/iPhone/Android Wi-Fi), `.pkg`, Remote Script, licence hors-ligne `P2P1-…`, QR/PIN 30 s, Wi-Fi vs USB-C, leçon guidée Live |
| 3 | `/manuel-prod2perf/03-gestes/` | 3. Comprendre les gestes et la navigation | **Grammaire tactile** (1 tap · 2 taps · appui long + glisser), **exceptions musicales** (jeu en direct, faders, EQ Eight, Perf), barre de transport, tiroir Tempo, rail des modules, Mode Aide `?` |
| 4 | `/manuel-prod2perf/04-premier-morceau/` | 4. Créer son premier morceau depuis un Set vierge | Parcours musical complet issu de `RECETTE-CREATION-V1.md` : Batterie → Basse → Mélodie (Capture MIDI) → Audio → Effets & Sends → Automation → Arrangement → Scène |
| 5 | `/manuel-prod2perf/05-modules/` | 5. Découvrir chaque module indépendamment | Hub des **9 modules V1.0.8** avec carte interactive |
| 5.1 | `/manuel-prod2perf/05-modules/clips/` | Module Clips & Éditeur de clip | Grille Session, scènes, STOPS, Piano Roll, Drum Pad, Courbe Audio/Warp, Enveloppes Session |
| 5.2 | `/manuel-prod2perf/05-modules/arrange/` | Module Arrange | Timeline, `⫴→☰` Session → Arrangement & Tampon, outil `⟲ Loop`, repères `LOC`, mini-carte `VUE` |
| 5.3 | `/manuel-prod2perf/05-modules/mixer/` | Module Mixer | Multi/Volume/Pan/Slots/Toggles/Sends A–D, Retours & Master, mode Relative, 0 dB Limit |
| 5.4 | `/manuel-prod2perf/05-modules/device/` | Module Device & Panneaux | Grille, 19 instruments + 83 FX, Combo, Racks 32 macros & Variations, EQ Eight tactile |
| 5.5 | `/manuel-prod2perf/05-modules/browser/` | Module Biblio (Bibliothèque) | 13 catégories, Récents contextualisés, préécoute 1 tap, Favoris & 7 Collections, cible piste |
| 5.6 | `/manuel-prod2perf/05-modules/keys/` | Module Keys | ISO (Push), Piano 2/3 claviers, Pads 4×4 / 32 / Drum+Notes, gammes verrouillées, canal MIDI |
| 5.7 | `/manuel-prod2perf/05-modules/xy/` | Module XY | 4 balles multi-paramètres, Snapshots `S1`–`S10`, Snap/Chaos/Rec&Loop, Figer |
| 5.8 | `/manuel-prod2perf/05-modules/studio/` | Module Studio | Surfaces sur mesure, Mode Edit, multi-sorties Live/MIDI/OSC, courbes interactives & Curseur Test |
| 5.9 | `/manuel-prod2perf/05-modules/prompteur/` | Module Prompteur | 3 sources (Repères, Clips, Drum Rack), Auto-vue `[tag]`, Bandeau, Coms |
| 6 | `/manuel-prod2perf/06-interactions/` | 6. Comprendre les interactions entre modules | Comment les modules travaillent ensemble (Biblio → Device → Mixer, Clips → Arrange, Keys → Clips/Éditeur, Prompteur → Vues/Studio, Split Screen 2/3/4 zones) |
| 7 | `/manuel-prod2perf/07-scene/` | 7. Préparer une performance scénique | Checklist avant concert, Mode Avion + Wi-Fi / USB-C, vue Scène & Théâtre, multi-tablettes, épreuves de scène V1/V2/V3 |
| 8 | `/manuel-prod2perf/08-personnaliser/` | 8. Personnaliser son environnement | Atelier Vues, Dispositions (`1` à `4 Quad`), Permissions règle par règle (`PERF_RULES_SCHEMA`), Visibilité barre/rail/modules, Conduite, Préférences, Skins & Ambiances, Import/Export `.json` |
| 9 | `/manuel-prod2perf/09-depannage/` | 9. Résoudre les difficultés courantes | Diagnostic liaison, Resync, pare-feu macOS, tableau Apple & Android, USB-C, latence, réinitialisation usine |
| 10 | `/manuel-prod2perf/10-quiz/` | 10. Vérifier ses acquis avec des quiz ludiques | Centre de quiz interactifs 3 niveaux (🌱 Débutant · 🌿 Confirmé · 🌳 Avancé) avec indices repliés, analogies flash, explications musicales et suivi local (privé par défaut) |

---

## 4. Gabarit pédagogique obligatoire de chaque fiche module

Chaque fiche du Chapitre 5 suit exactement le même rythme clair :
1. **Introduction courte** (intention musicale + pastille de statut).
2. **Capture réelle & repères visuels** (image haute définition de l'interface).
3. **Gestes essentiels** (tableau 1 tap / 2 taps / appui long / glisser + exceptions musicales).
4. **Options avancées** (accordéon replié par défaut pour respecter la découverte progressive).
5. **Exercice musical concret** (*Intention → Geste → Écoute → Clé de voûte 30 s*).
6. **Quiz ludique interactif** (1 à 2 questions ciblées avec indice replié et explication).

---

## 5. Convention des pastilles de disponibilité

Chaque fonction ou section avancée affiche clairement son statut réel :
- `🟢 Disponible · V1.0.8` — Vérifié dans `dd-prod2perf-v1-108` et livré dans le `.pkg` V1.0.8.
- `🔵 En développement` — Prototypé dans la branche V2 (`dd-prod2perf`, ex. Conduite avancée, Pédagogie temps réel HUD).
- `🟣 Perspective V2 / V3` — Direction d'évolution issue de `VISION-PROD2PERF-V1-V2-V3.md` (ex. Studio illimité, TOPS collectifs multi-rôles V3).

---

## 6. Ergonomie multi-écrans & Garde automatisée

- **Desktop (≥ 1024 px)** : sommaire latéral fixe à gauche, barre de recherche rapide, contenu confortable centré (`max-width: 780px`), navigation Précédent / Suivant en bas de page.
- **Tablette (768–1023 px)** : tiroir sommaire escamotable, cartes 2 colonnes, cibles tactiles ≥ 44 px.
- **Téléphone (< 768 px)** : barre supérieure compacte avec bouton Sommaire, empilement 1 colonne, tableaux défilables horizontalement sans débordement.
- **Garde automatisée** : `_scripts/garde_manuel_prod2perf.py` vérifie l'intégrité des 10 chapitres, 9 modules, images, liens internes, quiz, et l'absence de modification de `content/boutique/prod2perf-manuel/index.md`.
