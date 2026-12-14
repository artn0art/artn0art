---
title: "Manuel d’utilisation — Prod2Perf V1"
description: "Guide complet de prise en main de Prod2Perf (V1) pour Ableton Live 11, 12 & 13 sur iPad, iPhone et Mac — mis à jour en continu."
date: 2026-12-08
showBreadcrumbs: true
hideCTA: true
aliases:
  - /prod2perf/manuel/
  - /prod2live/manuel/
---

> **Manuel en ligne (en cours d’enrichissement pendant la bêta)** · [← Retour à la page Prod2Perf](/prod2perf/) · [⬇ Télécharger l’installeur macOS (.pkg)](/downloads/Prod2Perf-v1-Installer.pkg)

> **Fondateur** : **artn0art**
> Mis à jour le 08/12/2026 — pont natif `prod2perf-bridge` + Remote Script `Prod2Perf`.
> Les images ont été prises en direct sur une copie d'essai de Prod2Perf (faux Live, morceau de démonstration), sur iPad et iPhone.

![L'écran de Prod2Perf sur iPad : la barre du haut, le module Clips au centre, le rail des modules à droite](/images/prod2perf-manuel/clips.png)

## En un coup d'œil

- **En haut** : la barre de transport et les réglages (chapitre 3).
- **Au centre** : le module ouvert — Clips, Arrange, Mixer… (chapitre 4).
- **À droite** : le rail des modules. 1 appui = ouvrir · appui long = options du module · icône du bas = barre d'options en bas de l'écran.
- Le bouton **?** explique chaque bouton sans rien envoyer à Live (chapitre 8).

## La philosophie : 4 gestes, partout les mêmes

Prod2Perf est un cockpit musical fait pour les doigts, pas une télécommande de souris. Un même geste fait toujours le même genre de chose, dans tous les modules.

| Geste | Ce qu'il fait | Exemples |
|---|---|---|
| **1 appui** | action directe, ou sélection | lancer un clip · sélectionner une piste · aller à un repère · passer à l'espace 1, 2 ou 3 |
| **Glisser** | réglage continu | déplacer ou étirer un clip · bouger un fader ou un potard · parcourir la timeline · dessiner des notes |
| **2 appuis** | raccourci direct, jamais un menu à lire | ouvrir l'éditeur d'un clip · créer un clip sur une case vide · remettre à zéro (0 dB, centre) · Stop puis retour à 1.1.1 |
| **Appui long** | le menu de ce que tu touches | les options d'un clip, d'une piste, d'un pad, d'un espace, de STOPS, d'un repère |

- Un petit tremblement du doigt ne compte pas comme un glisser : ton 2 appuis ou ton appui long ne se cassent pas.
- En **⚡ Perf**, 2 appuis sur un clip ne créent ni n'ouvrent rien : les clips se jouent, c'est tout.

## 1. Ce qu'il te faut

Seules ces configurations sont testées et prises en charge en V1 :

- **Ordinateur (pont)** : **macOS 12 (Monterey) ou plus récent**, Mac Apple Silicon (**M1/M2/M3/M4**) et Mac **Intel** (binaire Universal). *Windows non supporté en V1.*
- **Ableton Live** : **Live 12** et **Live 13** *(Live 11 et avant : non testés)*.
- **Écrans** : **Safari** (iPadOS / iOS récents, macOS), **Google Chrome** et **Firefox** *(anciens iPad / iOS et tablettes Android : non testés en V1)*.
- **Réseau** : Wi-Fi local ou câble USB-C (Mac ↔ iPad/iPhone). Pour un atelier à plusieurs appareils, prévoir un petit routeur Wi-Fi 5 GHz dédié (le partage de connexion d'un iPhone plafonne à ~5 appareils).

## 2. Démarrer

1. Double-cliquer sur **`Installer-Prod2Perf.command`** : il installe le Remote Script **`Prod2Perf`** dans `~/Music/Ableton/User Library/Remote Scripts/` et lance le pont `prod2perf-bridge`.
   - **Si macOS bloque l'ouverture** (« développeur non identifié ») — *une seule fois* :
     1. Clique sur **OK** (ou **Terminé**).
     2. Ouvre **Réglages Système → Confidentialité et sécurité**, tout en bas, section **Sécurité**.
     3. Clique sur **« Ouvrir quand même »** à côté de `Installer-Prod2Perf.command` (et de `prod2perf-bridge` si demandé), puis confirme (mot de passe ou Touch ID).
     4. *Sur macOS 12 à 14, **clic droit → Ouvrir** sur le fichier marche aussi.*
2. Dans **Ableton Live** : *Réglages → Link, Tempo & MIDI → Surface de contrôle* → choisir **`Prod2Perf`**.
3. Sur l'iPad, l'iPhone ou dans Chrome / Firefox, ouvrir l'adresse affichée dans le Terminal (ex. `http://prod2perf.local:8899` ou `http://192.168.x.x:8899`).
   - *iPad / iPhone* : dans Safari, **Partager → Sur l'écran d'accueil** donne le vrai plein écran, sans barre d'adresse.
4. Si Prod2Perf affiche **🔑 Activation**, colle ta clé personnelle (`P2P1-…`). L'activation se fait hors ligne, une seule fois sur le Mac, et vaut pour tes iPad.
5. Wi-Fi ou câble USB-C : les deux marchent. Si la liaison coupe, l'appli se reconnecte seule et recale les faders sur Live.

Code d'accès Wi-Fi : l'installeur crée un jeton dans `~/.prod2perf_token` (`?token=...`).

## 3. La barre du haut

![La barre du haut, de Play à la connexion](/images/prod2perf-manuel/barre-du-haut.png)

| Bouton | 1 appui | Appui long |
|---|---|---|
| ▶ Play | Lecture (2 appuis rapides = Stop) | Play, Stop, Stop tous les clips, Retour 1.1.1 |
| ■ Stop | Stop (2 appuis, ou déjà à l'arrêt = retour à 1.1.1) | — |
| Capture | Capture MIDI | Capture, Undo, Redo |
| ● Rec | Enregistrement Arrangement on/off | Enregistrement fixe de 1, 2, 4 ou 8 mesures |
| Position | lecture seule : ne fait jamais sauter à 1.1.1 | — |
| Tempo | ouvre le tiroir Tempo | — |
| Métronome | on/off | Métronome, Resynchroniser Live, 🩺 Diagnostic |
| Boucle | on/off | Boucler entre 2 repères, boucle de 4 ou 8 mesures ici |
| Snap (courbe · 1/4) | ouvre le tiroir Snap | — |
| ↶ Undo | annuler | Historique (Undo / Redo) |
| ↷ Redo | rétablir | — |
| 💾 | sauvegarder le Set sur le Mac (⌘S) | Sauvegarder sous… |
| 1 · 2 · 3 | changer d'espace (chapitre 5) | configurer cet espace |
| Prod / ⚡ Perf | basculer Prod ↔ Perf (chapitre 6) | — |
| ? | mode Aide (chapitre 8) | — |
| ↻ | resynchroniser avec Live | — |
| ● (point vert) | ouvrir les Préférences (chapitre 7) | — |
| Split | choisir la disposition : 1 · 2 · 2/4 + 1/4 + 1/4 · 4 zones | — |
| Zen | cacher la barre ; un petit bouton dans le coin la rappelle | — |

- Sur un iPad 11 pouces, **Split** et **Zen** sont au bout de la barre : fais-la glisser vers la gauche. Sur iPhone, Split n'existe pas.
- **🎯** et **✍️** n'apparaissent qu'en **Mode Dev** (Préférences) : viser un élément pour noter #bug, #idee, #opti, puis voir le carnet.

### Tiroir Tempo

![Le tiroir Tempo : chiffres, − / +, Nudge et TAP](/images/prod2perf-manuel/tiroir-tempo.png)

- Touche le chiffre à changer (centaines, dizaines, unités, dixièmes), puis **−** ou **+**.
- **TAP** : au moins 3 appuis en rythme avant que le tempo change.
- **Nudge − / +** : recale un instant la synchro, puis le tempo revient seul.

### Tiroir Snap

![Le tiroir Snap : durée de retour et courbe](/images/prod2perf-manuel/tiroir-snap.png)

Règle le retour des contrôles quand tu lâches le doigt (boutons **Snap** du Mixer, du Device et du Studio).
- **Snap Length** : None, 4 bar, 2 bar, 1 bar, 1/2, 1/4, 1/8, 1/16.
- **Snap Curve** : EXP, LIN, LOG, S-CURVE.

## 4. Les modules

Le rail en a huit : **Clips · Arrange · Mixer · Device · Browser · Keys · Studio · Prompt**. Dans les Préférences, **Accès & vues** choisit ceux qui s'affichent en Prod et en Perf.

### Clips (vue Session)

- **Clip** : 1 appui = le lancer (2 doigts = 2 clips à la fois) · 2 appuis = l'ouvrir dans l'éditeur · appui long = menu (le clip ne part jamais sur un appui long).
- **Case vide** : 1 appui = stoppe le clip de la piste · 2 appuis = crée un clip d'une mesure · appui long = menu.
- **En-tête de piste** : 1 appui = sélectionner · 2 appuis = mute · appui long = menu de la piste.
- **+ Piste** : ajouter une piste.
- **Colonne de droite** : un numéro = la scène (appui long : lancer, Session → Arrangement, ajouter une scène après…). **STOPS** : 1 appui = afficher ou cacher la ligne Stop sous chaque piste · appui long = garder cette colonne toujours visible.
- **Barre d'options** : Show All, Lock Nav (bloque le défilement pour jouer), Stop Clips, Tracks + / −, Scenes + / −.

![Appui long sur un clip : le menu](/images/prod2perf-manuel/clip-menu.png)

Menu d'un clip : **Notes MIDI / Courbe Audio** (ouvre l'éditeur) · **Session → Arrangement** · Solo piste · Armer piste · Mute Clip · Double longueur · Dupliquer · Copier · Effacer.

### L'éditeur de clip

![L'éditeur d'un clip de batterie](/images/prod2perf-manuel/clip-editor.png)

- **En haut** : ← Retour · ● armer la piste · ▶ / ■ lancer ou stopper le clip · ✏️ dessin (glisser pour peindre ou effacer) · ⬚ sélection (glisser un cadre ; ensuite déplacer, monter, descendre, supprimer).
- **Affichage** : Fold (cache les lignes vides) · Scale (seulement la gamme) · Highlight Scale (surligne la gamme) · Notes / Envelopes / MPE · grille 1/16 ou 1/8 · 🎧 préécoute (appui long = options).
- **À gauche**, les outils MIDI : Clip · Pitch & Time · Transform · Generate.
- **En bas**, les lignes de réglage : Velocity · Repeat · Offset · Length · Pitch · Chance, avec Randomize et Ramp.
- Un clip de batterie s'affiche par pads (Kick, Snare…), un clip mélodique en piano roll :

![L'éditeur en piano roll](/images/prod2perf-manuel/clip-editor-notes.png)

Clip audio : le même menu ouvre la **courbe** — Warp on/off, Loop on/off, ✂ Recadrer, Gain 0 dB, + Warp Marker.

### Arrange (vue Arrangement)

![Le module Arrange : boucle, repères, pistes](/images/prod2perf-manuel/arrange.png)

- **Gestes** : pincer = zoom · glisser un clip = le déplacer · bord droit = l'étirer · appui long = menu · 2 appuis dans le vide = nouveau clip MIDI.
- **En haut** : Session → Arrangement (coller une scène sur la timeline) · **Zone** (sélectionner plusieurs clips : créer, dupliquer, mute, effacer, boucler) · 🔒 Mode Scène (bloque les gestes accidentels en live) · grille · **→ Follow** (la vue suit la lecture ; glisser à la main le coupe).
- **VUE** : la mini-carte du morceau ; toucher ou glisser = y aller · 2 appuis = tout voir.
- **LOC** : les repères ; 1 appui = y aller · appui long = pré-roll 2 mesures ou boucler jusqu'au repère suivant.
- **Pistes** : nom = sélectionner · ● armer · S solo.
- **Barre d'options** : Zoom + / −, Loop 4B · 8B · 16B, Loop Ici, ◀ Loc / Loc ▶, ↻ Sync.

### Mixer

![Le module Mixer en vue Volume](/images/prod2perf-manuel/mixer.png)

- **Vues** (colonne de droite) : Multi (volume, pan et boutons sur la même tranche) · Volume · Panning · Slots (les devices de chaque piste) · Toggles (M, S, ● en grand) · Send A à D. **Retours** et **Master** les affichent ou les cachent.
- 2 appuis sur un fader = 0 dB · 2 appuis sur un pan = centre.
- Vue Slots : 1 appui sur un device = l'ouvrir · 2 appuis = l'allumer ou l'éteindre.
- **Snap** : le fader revient au relâcher (réglé par le tiroir Snap) · **All Trk** : vue compacte ou large.
- **Barre d'options** : Toutes / Groupes · Relative (le fader ne saute pas sous le doigt) · 0 dB Limit · Zoom + / −.

### Device

![Le module Device : les devices de chaque piste](/images/prod2perf-manuel/device.png)

- **Grid** : les devices de toutes les pistes. Une tuile = un device : 1 appui = l'ouvrir dans son panneau · 2 appuis = l'allumer ou l'éteindre · ⠿ pour le déplacer · ★ pour l'épingler dans le **Combo** (les devices épinglés de toutes les pistes, réunis sur un écran) · **+** pour ajouter un instrument ou un effet · **+ Piste** pour ajouter une piste MIDI ou audio.
- **Colonne de droite** : Grid · Dev On · 🔓 Auto (suit la piste sélectionnée) / 🔒 Lock (reste sur cette piste) · Combo · Snap · Bank + / −.
- **Barre d'options** : ◀ Track / Track ▶ · Vue (Auto, Faders, Rotatifs) · ★ Pin Combo · Masquer Chaîne · ◀ Dépl. / Dépl. ▶ · 🗑 Suppr.
- Les Racks gardent leur vue à 32 macros, avec les variations.

#### Les panneaux des instruments et des effets

Touche une tuile : le device s'ouvre dans un panneau fait pour lui, rangé par onglets (Operator : OSC A/B · OSC C/D · FILTER/PITCH · LFO/GLOBAL). **ALL** montre tous ses réglages ; **◫ Vue Live** met les panneaux côte à côte, comme dans Live ; **Overview** ramène à la grille.

- **Drift** : sa surface complète.
- **Instruments en panneaux** : Analog, Operator, Meld, Wavetable, Simpler, Sampler, Drum Sampler, Electric, Collision, Tension, Impulse, Bass, Poli, Granulator, Tree Tone, Vector FM, Vector Grain, Emit.
- **Drum Synth** (DS Kick, Snare, Clap, HH, Tom…) : la barre du type de son, la courbe de pitch, le modèle et 4 potards.
- **Effets** : EQ (EQ Eight, Channel EQ, filtres) · compresseurs (Glue, limiteur, gate, multibande…) · saturations (Saturator, Roar, Amp, Cabinet…) · réverbes · delays (Echo, Beat Repeat…) · modulations (Chorus, Phaser, Utility…) · Transient · effets MIDI (Arpeggiator, Chord, Scale…).
- Les autres devices (VST, AU, Max for Live) ont un panneau visuel simple.

![Le panneau d'Operator, par onglets](/images/prod2perf-manuel/device-operator.png)

![Le panneau d'Electric](/images/prod2perf-manuel/device-electric.png)

*(Images prises sur la copie d'essai : le faux Live ne donne que quelques réglages par device. Avec ton Live, le panneau se remplit.)*

### Browser

![Le module Browser : piste visée, chaîne, catégories](/images/prod2perf-manuel/browser.png)

- **CIBLE** : la piste qui recevra ce que tu charges. **CHAÎNE** : ses devices ; **+ FX** pour en ajouter.
- **Catégories** : ★ Favoris, Instruments, Audio FX, MIDI FX, Drums, Sounds, Samples, Clips, User Lib, Packs, Plugins · **Récents** · champ **Filtrer ce dossier…**
- Sur un élément : **+** = le charger sur la piste visée · **☆** = l'épingler aux Favoris.
- Colonne de droite : Retour · Racine · Maj · **← Session** pour revenir.

### Keys

![Le module Keys en Pads](/images/prod2perf-manuel/keys.png)

- **Trois surfaces** (colonne de droite) : **ISO** (grille façon Push) · **Keys** (piano) · **Pads** (4×4, ou 2×(4×4) = 32 pads).
- **En haut** : Oct − / + · gamme du morceau · disposition · In-Key ou Chromatique · Accord (OFF → Triade → 7e : un doigt joue l'accord de la gamme) · Dyn Vel ou Vel 127 · la piste jouée.
- **Colonne de droite** : canal MIDI (Ch.1 à 16) · Arm · Panic.
- Les notes sortent sur le port MIDI virtuel **« Prod2Perf MIDI »** : dans Live, choisis ce port en entrée MIDI de la piste armée.

### Studio (surfaces sur mesure)

![Le module Studio : une page de contrôles](/images/prod2perf-manuel/studio.png)

- Des pages de contrôles à toi (1 A…), changées par **Up / Down**.
- **Edit** : + Bouton, + Toggle, + Fader, + Rotatif, + XY · courbe Lin, Log, Exp, S, Inv · ⤡ pour redimensionner · Vider la page · Modèle par défaut.
- Chaque contrôle vise : une note MIDI, un CC MIDI, le volume, le mute, le solo ou l'armement d'une piste, ou un paramètre de device.
- **Snap** · **Panic**.

### Prompt (prompteur)

Affiche des messages sur l'écran pendant le morceau (tops, notes de scène).
1. Dans Live, crée une piste MIDI **PROD2LIVE COMS** avec un **Drum Rack**.
2. Chaque pad devient un message : renomme le pad (⌘R), ex. `[TOP] Break`, `[NOTE] Refrain`. Un sample vocal sur le pad = le message s'affiche **et** se dit au casque.
3. Le clip de cette piste fait défiler les messages au passage de la tête de lecture.
- Sans son : laisse la piste mutée. Avec son au casque : sortie de la piste vers une sortie casque (Ext. Out, Cue), pas vers le Master.

## 5. Espaces 1 · 2 · 3

![Un espace à trois zones : Arrange en haut, Clips et Mixer en bas](/images/prod2perf-manuel/espace-1.png)

- 1 appui sur **1**, **2** ou **3** = passer à cet espace.
- Appui long = le configurer : son icône, sa disposition, le module de chaque zone.
- **Split** change la disposition de l'écran en cours.

## 6. Prod ↔ Perf

![Sur iPhone, en Perf : les clips en grand, sans menus](/images/prod2perf-manuel/iphone-perf.png)

- **Prod** : l'édition complète.
- **⚡ Perf** : les menus de côté disparaissent, pour la scène.
- Les modules de chaque mode se choisissent dans les Préférences → **Accès & vues**.

## 7. Les Préférences (toucher le point vert)

![La fenêtre Préférences](/images/prod2perf-manuel/connexion.png)

*(Image prise sur la copie d'essai : chez toi, l'adresse se termine par `:8899`.)*

- **État** : Bridge Server · Ableton Live · LOM Smooth 44.1 kHz · Adresse réseau · Licence (bouton **Clé**).
- **Apparence** : 🌙 Sombre ou ☀️ Clair · **Mode Dev** on/off.
- **Accès & vues** : Prod ou Perf, et les modules visibles dans chaque mode.
- **↻ Resynchroniser** · **📋 Copier diagnostic** (le rapport, à coller dans un message).
- **Multi-écrans** : 📱 iPhone Perf · 📟 iPad Arrange · 💻 Mix + Dev.
- **Modes & outils** : 🎤 Prompteur · 📓 Journal (les événements de la session ; Copier MD, Vider) · 🧠 Quiz Flash (4 thèmes : Prod2Perf, raccourcis de Live, interface, notions ; hors ligne).

## 8. Le mode Aide (?)

![Le mode Aide : la fiche du bouton Tempo](/images/prod2perf-manuel/aide.png)

Touche **?** puis n'importe quel bouton : sa fiche dit à quoi il sert et comment s'en servir. Rien n'est envoyé à Live. **Quitter** pour sortir.

## 9. Si ça ne répond plus

1. Touche le **point vert** : les Préférences montrent le pont, Live, le lissage LOM et l'adresse. **↻ Resynchroniser**, et au besoin **📋 Copier diagnostic**.
2. Appui long sur **Métronome** → Resynchroniser Live, ou 🩺 Diagnostic.
3. Pare-feu macOS : autoriser `prod2perf-bridge`, et vérifier que le Terminal est activé dans *Réglages Système → Confidentialité et sécurité → Réseau local*.

## 10. Comment c'est fait (pour mémoire)

- `prod2perf-bridge` tourne sur le Mac (binaire natif C++20 Universal `arm64 + x86_64`, sans dépendance) : serveur web + WebSocket sur le port 8899, annonce Bonjour `prod2perf.local`, port MIDI virtuel CoreMIDI **« Prod2Perf MIDI »**.
- Il parle à Live par le Remote Script **Prod2Perf** (TCP 9877) ; Live lui pousse les changements en temps réel (UDP 9879).
- Faders lissés à 44,1 kHz par le device Max for Live `AblePlay-LOM-Smooth.amxd` (OSC sur UDP 9878), s'il est chargé.
- L'écran est une page web : rien à installer sur l'iPad ou l'iPhone, mais le Mac doit faire tourner le pont.
