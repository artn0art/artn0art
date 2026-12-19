# Status — Antigravity (🟧)

[RELEASE: antigravity 2026-12-19 18h17 — Site artn0art : Boutique/Ventes + Accueil dynamique 9 ambiances & 37 variantes logos]
- ✅ **Boutique & Ventes** : [layouts/boutique/list.html](layouts/boutique/list.html) (tablette iPad Prod2Perf pleine largeur avec 5 vues simples WebP aléatoires + filtres M4L/Tellurack + exclusion propre de `prod2perf-manuel`), [layouts/boutique/single.html](layouts/boutique/single.html) (cross-sell automatique), 6 fiches M4L enrichies (hero + CTA Gumroad + Problème/Résultat), 6 nouveaux SVG M4L, barre CTA sticky sur [content/boutique/prod2perf/index.md](content/boutique/prod2perf/index.md), recadrage propre `tellurack-eq-card.webp`, archivage de 6,3 Mo d'images orphelines dans `_trash/2026-12-19-optim-images/`.
- ✅ **Accueil dynamique & Logos** : [data/profils.yaml](data/profils.yaml) (37 variantes actives : 5 vues Prod2Perf + 8 Jukbike `S01,S02,S04,S06,S07,S11,S12,K001` en masques transparents recolorables + 8 DJ + 11 Prod dont Push 3 fidèle + 5 Bricodage), [static/js/home-randomizer.js](static/js/home-randomizer.js), [static/js/theme-fx.js](static/js/theme-fx.js), [static/css/theme-fx.css](static/css/theme-fx.css) (9 ambiances dont Horreur avec tache/hache réaliste détourée, Geek avec Matrix filigrane + console secrète + Snake + Warp Zone/Konami, Sexy avec visuel Prod2Perf Club Rose).
- ✅ **Labos internes (`noindex`)** : `static/lab-logos/` et `static/lab-jukbike/` avec boutons `Garder` + `💡 À dev`.
- ✅ **Vérifications** : `node --check` OK, `hugo` (282 ms), `_scripts/garde_manuel_prod2perf.py` VERT, 37/37 variantes accueil + 62/62 images boutique OK (0 cassée), HTTP 200 sur 10/10 pages clés. Aucun commit ni push sans accord de Didier. Zone libre.

[RELEASE: antigravity 2026-12-19 04h22 — Optimisation Boutique, Images WebP/SVG et Conversion Prod2Perf + 6 M4L]
- ✅ Ergonomie : [layouts/boutique/list.html](layouts/boutique/list.html) (carte produit phare Prod2Perf, filtres catégories, exclusion propre de `prod2perf-manuel` sans toucher le fichier auto-sync), [layouts/boutique/single.html](layouts/boutique/single.html) (cross-sell automatique sur les 6 fiches M4L), [assets/css/custom.css](assets/css/custom.css).
- ✅ Images : conversion WebP des 11 PNG boutique/Prod2Perf (1 129,6 Ko → 537,8 Ko, -52 %), refonte des 6 SVG M4L en aperçus d'interface Ableton Live / Push 3, archivage des doublons orphelins (`prod2live-manuel/`, `tellurack-couverture.png`) dans `_trash/2026-12-19-optim-images/`.
- ✅ Ventes : refonte des 6 fiches M4L (hero + CTA Gumroad au-dessus de la ligne de flottaison + bloc Problème/Résultat + cross-sell), barre CTA sticky discrète sur `content/boutique/prod2perf/index.md`.
- ✅ Vérification : `hugo` (179 ms), `_scripts/garde_manuel_prod2perf.py` VERT, 58/58 images vérifiées (0 cassée), HTTP 200 sur `127.0.0.1:1313`. Aucun commit ni push. Zone libre (`content/manuel-prod2perf/**` intacte pour la session pédagogie).

[RELEASE: antigravity 2026-12-19 03h09 — Chromatic (◈) & Atelier Jouer à l'oreille]
- ✅ `content/manuel-prod2perf/05-modules/{keys,device}.md` : 3 indices Chromatic (`◈`) reliés entre eux avec clés repliées.
- ✅ `content/manuel-prod2perf/10-quiz.md` + `static/js/manuel-prod2perf.js` + `static/css/manuel-prod2perf.css` : question Chromatic EQ (440 → 880 Hz), tableau Reconnaître/Reproduire, et atelier Web Audio jouable sans installation « La note qui change tout » (Do & Ré, écoute comparée, repères Chromatic sur demande, aucun téléchargement annoncé).
- ✅ `node --check` + `_scripts/garde_manuel_prod2perf.py` verts (build Hugo OK, protection `sync-manuel.py` intacte). Aucun commit ni push. Zone libre.

[RELEASE: antigravity 2026-12-19 00h55 — Manuel pédagogique Prod2Perf (/manuel-prod2perf/)]
- ✅ `_docs/ARCHITECTURE-MANUEL-PROD2PERF.md` : architecture éditoriale, audit anti-écrasement `sync-manuel.py` (`content/boutique/prod2perf-manuel/index.md` intouché).
- ✅ `content/manuel-prod2perf/**` (20 pages : accueil avec Note aux musiciens + fil conducteur + 3 portes d'entrée, 10 chapitres complets, 9 fiches modules autonomes avec gestes, options avancées repliées, exercices musicaux et quiz interactifs).
- ✅ `layouts/manuel-prod2perf/{list,single}.html`, `layouts/partials/manuel-sidebar.html`, `static/css/manuel-prod2perf.css`, `static/js/manuel-prod2perf.js` : navigation desktop/tablette/mobile, recherche instantanée, filtres par parcours, quiz 3 niveaux + progression locale privée, lightbox.
- ✅ `_scripts/garde_manuel_prod2perf.py` : vert (20 pages source, 9/9 fiches modules, 23 images, 10/10 chapitres en sommaire sur chaque page, build Hugo OK, protection `sync-manuel.py` intacte).
- ✅ QA navigateur réel (`127.0.0.1:1313/manuel-prod2perf/`, desktop `1280×800` & mobile `390×844`) : 0 erreur JS, recherche OK, quiz & filtres OK, tiroir mobile OK. Aucun commit ni push. Zone libre.

[RELEASE: antigravity 2026-12-16 — Démo interactive multipiste 4 pistes Prod2Perf]
- ✅ `static/prod2perf-demo/index.html` : moteur Web Audio 4 pistes (Drums, Bass, Chords, Lead), éditeur de notes 16 pas, création/effacement/édition de clips, Arrangement (création, déplacement, allongement poignée droite, effacement), Mixer (Volume/Pan/Mute/Solo + VU-mètres réels), EQ Eight 4 bandes réelles, Studio XY 4 balles (Filter/Reverb/Delay/Drive).
- ✅ `content/boutique/prod2perf/index.md` : mise en avant de la démo multipiste 4 pistes (bandeau 4 puces, hauteur 640 px, textes mis à jour).
- Build Hugo OK (158 ms) + QA navigateur validée (0 erreur JS, 0 débordement).

[RELEASE: antigravity 2026-10-20 — Finalisation Production & Plaquettes 2026]
- Intégration complète de l'univers Production : lecteurs SoundCloud (sets Downtempo et Boom Bap en accent #d97706), modules Push / Move / Max for Live, tarifs et mention de pause jusqu'au 1er novembre (formation Victoria).
- Les 4 plaquettes 2026 A4 au gabarit unifié (Jukbike, DJ, Production, Bricodage) compilées en PDF et reliées aux 4 cartes de la page d'accueil (/data/profils.yaml) ainsi qu'aux sections Ressources.
- Harmonisation CSS des badges, boutons et typographies de modules. Build Hugo validé à 100%.

[RELEASE: antigravity 2026-06-04 — artn0art-DEEP-04 completed]
- Reduced git submodule size of Blowfish (`themes/blowfish`) from 527MB to 62MB by deinitializing it, removing cached git history, and re-cloning with `--depth 1`.
