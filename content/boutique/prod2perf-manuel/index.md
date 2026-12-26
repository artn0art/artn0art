---
title: "Manuel d’utilisation — Prod2Perf V1.0.8"
description: "Guide complet de prise en main de Prod2Perf (V1.0.8) pour Ableton Live 12 & 13 sur iPad, iPhone, Mac et Android Wi-Fi — synchronisé automatiquement avec le logiciel."
date: 2026-12-16
showBreadcrumbs: true
hideCTA: true
aliases:
  - /prod2perf/manuel/
  - /prod2live/manuel/
---

> **Manuel officiel Prod2Perf V1.0.8** · [← Retour à la page Prod2Perf](/boutique/prod2perf/) · Version en préparation, pas encore en vente

> **Fondateur** : **artn0art** · **Version** : **V1.0.8**
> Pont natif C++20 `prod2perf-bridge` (port `8899`) + Remote Script `Prod2Perf` · Installateur `Prod2Perf-v1.0.8-Installer.pkg`.
> Un seul manuel pour tout Prod2Perf : les options avancées portent une pastille **`V1`** *(découverte limitée)* / **`V2`** *(illimité)*.
> Les images ont été prises en direct sur une copie d'essai de Prod2Perf (faux Live, morceau de démonstration), sur iPad et iPhone.

![L'écran de Prod2Perf sur iPad : la barre du haut, le module Clips au centre, le rail des modules à droite](/images/prod2perf-manuel/clips.png)

<a id="avant-de-commencer"></a>

## Avant de commencer…

Vous n’avez pas besoin de tout connaître pour commencer à jouer.

Prod2Perf a été imaginé pour vous accompagner dans votre manière de faire de la musique, du premier geste de création jusqu’à la scène.

Commencez avec un seul fader, quelques pads, un clavier ou un simple bouton de lecture.

Explorez à votre rythme.

Certaines fonctions vous seront immédiatement utiles. D’autres prendront tout leur sens au fil de vos créations. Certaines ne vous seront peut-être jamais nécessaires.

Et c’est très bien ainsi.

Vous pouvez construire votre environnement, l’enrichir, le transformer, puis revenir à quelque chose d’extrêmement simple.

**La maîtrise d’un outil peut aussi se traduire par la simplicité de son utilisation.**

Gardez à portée de main ce qui compte pour vous.

Et lorsque vous jouez, laissez toute votre attention à la musique.

*Didier — artn0art*

<a id="coup-doeil"></a>

## En un coup d'œil — Du studio à la scène, à votre manière

Prod2Perf repose sur **4 choix indépendants** :
- **Vue** — Je décide de ce que je vois *(Prod, Scène, Théâtre ou vue personnalisée : des points de départ libres, jamais enfermants)*.
- **Disposition** — Je décide où se trouvent mes outils *(1 à 4 zones, rail à gauche ou à droite)*.
- **Permissions** — Je décide de ce que je peux modifier *(chaque règle est modifiable individuellement, sans perturber les autres vues ; une commande verrouillée explique toujours pourquoi)*.
- **Conduite** — Je décide quand mon environnement évolue *(manuelle, ou rappels automatiques `[NomDeVue]` depuis clips, repères et pads — toujours respectueux du choix manuel)*.

**Découverte progressive** :
- 🟢 **Débutant — Je joue** : écran épuré dès la première connexion, commandes essentielles prêtes, aide **?** sans toucher Live.
- 🔵 **Confirmé — Je personnalise** : affichage/masquage des commandes (toute commande masquée reste retrouvable dans **Vues → Visibilité**), vues sur mesure, permissions fines.
- 🟣 **Avancé — Je scénarise** : conduite automatique, prompteur synchronisé, multi-appareils avec rôles dédiés.

- **Macro (l’écran global)** : en haut, la barre de transport commune à toutes les vues (chapitre 3) ; sur le côté, le rail des **8 modules** propre à la vue (chapitres 4 à 12) + l’icône **clavier ⌨️** en bas pour la Télécommande Mac/PC & Live.
- **Micro (chaque élément)** : les **4 mêmes gestes** partout — 1 appui = jouer/sélectionner · glisser = régler · 2 appuis = raccourci direct · appui long = options et personnalisation de l’élément.
- Le bouton **?** explique chaque bouton et propose un **Guide en 4 étapes** sans rien envoyer à Live (chapitre 16).

---

## Sommaire

Accès rapide : choisis un **thème**, ou cherche un **mot** page suivante. Chaque lien saute directement au bon chapitre.

### Par thèmes

| | Thème | Contenu |
|---:|---|---|
| | [En un coup d’œil](#coup-doeil) | L’écran en 4 lignes |
| | [Les 4 gestes](#gestes) | 1 appui · glisser · 2 appuis · appui long |
| 1 | [Ce qu’il te faut](#besoins) | Mac, Live, Safari / Chrome, réseau |
| 2 | [Démarrer](#demarrer) | Installer, Live, iPad, clé |
| 3 | [Barre du haut](#barre) | Play, tempo, espaces, Zen… |
| | → [Tiroir Tempo](#tempo) | Chiffres, TAP, Nudge |
| 4 | [Modules — vue d’ensemble](#modules) | Les modules du rail |
| 5 | [Clips](#clips) | Session, scènes, menus |
| | → [Éditeur de clip](#editeur) | Notes, audio, warp |
| 6 | [Arrange](#arrange) | Timeline, repères, boucle |
| 7 | [Mixer](#mixer) | Volume, pan, sends, master |
| 8 | [Device](#device) | Grille, Combo, racks |
| | → [Panneaux instruments / effets](#panneaux) | Operator, Drift, EQ… |
| 9 | [Browser](#browser) | Charger instruments et samples |
| 10 | [Keys](#keys) | ISO, piano, pads |
| 11 | [Studio](#studio) | Surfaces sur mesure, multi-sorties & courbes |
| 12 | [Prompteur](#prompt) & [XY](#xy) | Tops scène, Drum Rack Coms & Pad XY 4 balles |
| 13 | [Espaces 1 · 2 · 3](#espaces) | Dispositions sauvegardées (`V2` / option) |
| 14 | [Prod ↔ Perf & Profils](#perf) | Édition vs scène, profils sauvegardables |
| 15 | [Préférences](#preferences) | Profils, icônes, barre, réglages d’usine |
| 16 | [Mode Aide (?)](#aide) | Fiches sans toucher Live |
| 17 | [Si ça ne répond plus](#depannage) | Resync, diagnostic, pare-feu |
| 18 | [Comment c’est fait](#technique) | Pont, ports, LOM |

---

### Accès rapide par mots

| Mot / besoin | Aller à |
|---|---|
| activer · clé · licence | [Démarrer](#demarrer) · [Préférences](#preferences) |
| aide · ? · fiche | [Mode Aide](#aide) |
| arrange · timeline · repère · LOC | [Arrange](#arrange) |
| armement · mute · solo | [Clips](#clips) · [Mixer](#mixer) |
| browser · charger · favoris | [Browser](#browser) |
| clip · scène · session | [Clips](#clips) |
| connexion · pont · Wi-Fi · USB | [Démarrer](#demarrer) · [Dépannage](#depannage) |
| courbes · macro · destination | [Studio](#studio) |
| device · instrument · effet · Combo | [Device](#device) |
| éditeur · notes · piano roll · warp | [Éditeur de clip](#editeur) |
| espace · split · zen | [Espaces](#espaces) · [Barre du haut](#barre) |
| fader · pan · send · 0 dB | [Mixer](#mixer) |
| gestes · double appui · appui long | [Les 4 gestes](#gestes) |
| installer · Remote Script | [Démarrer](#demarrer) |
| keys · pads · ISO · MIDI | [Keys](#keys) |
| métronome · play · stop · rec | [Barre du haut](#barre) |
| ne répond plus · resync | [Dépannage](#depannage) |
| Operator · Drift · EQ · panneau | [Panneaux](#panneaux) |
| Perf · Prod · scène | [Prod ↔ Perf](#perf) |
| préférences · diagnostic | [Préférences](#preferences) |
| prompt · tops · messages | [Prompt](#prompt) |
| retour fader · snap | [Mixer](#mixer) |
| studio · page de contrôles | [Studio](#studio) |
| tempo · TAP · nudge | [Tiroir Tempo](#tempo) |

---

<a id="gestes"></a>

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

---

<a id="besoins"></a>

## 1. Ce qu'il te faut

Seules ces configurations sont testées et prises en charge en V1 :

- **Ordinateur (pont)** : **macOS 12 (Monterey) ou plus récent**, Mac Apple Silicon (**M1/M2/M3/M4**) et Mac **Intel** (binaire Universal). *Windows non supporté en V1.*
- **Ableton Live** : **Live 12** et **Live 13** *(Live 11 et avant : non testés)*.
- **Écrans testés en V1** : **Apple uniquement** — **iPad** (iPadOS récent), **iPhone** (iOS récent) et **Mac** (Safari, Chrome, Firefox). **Android** : compatible **en Wi-Fi uniquement** (scanner le QR Code depuis Chrome ou Samsung Internet ; la connexion Android USB via `adb` n'est pas plug & play et n'est pas supportée en V1).
- **Réseau** : Wi-Fi local ou câble USB-C (Mac ↔ iPad/iPhone). Pour un atelier à plusieurs appareils, prévoir un petit routeur Wi-Fi 5 GHz dédié (le partage de connexion d'un iPhone plafonne à ~5 appareils).

---

<a id="demarrer"></a>

## 2. Démarrer

![Prod2Perf sur plusieurs écrans : iPad et disposition multi-vues](/images/prod2perf-manuel/multi-vues.png)

1. Double-cliquer sur **`Prod2Perf-v1.0.8-Installer.pkg`** : l’assistant installe l’application **`/Applications/Prod2Perf.app`**, le Remote Script **`Prod2Perf`** dans `~/Music/Ableton/User Library/Remote Scripts/` et le service local `prod2perf-bridge` en arrière-plan (zéro Terminal).

   **Si macOS bloque l’ouverture du paquet parce que le développeur est non identifié**

   Continue uniquement si tu connais la provenance du fichier et si tu as vérifié son intégrité. Si macOS indique que le paquet est endommagé ou malveillant, arrête l’installation.

   1. Ferme l’alerte avec **Terminé** ou **OK**. Garde le fichier dans Téléchargements.
   2. Clique sur la **pomme ** en haut à gauche de l’écran, puis sur **Réglages Système**.
   3. Dans la colonne de gauche, clique sur **Confidentialité et sécurité**. Fais défiler le panneau de droite jusqu’à **Sécurité**.
   4. Repère le message de blocage. Vérifie que le nom affiché correspond exactement au fichier Prod2Perf que tu viens d’ouvrir, puis clique sur **Ouvrir quand même**.
   5. Si le Mac le demande, utilise Touch ID ou le mot de passe administrateur du Mac. Confirme avec **Ouvrir**, puis suis les étapes de l’assistant d’installation.

   **Le bouton n’apparaît pas ?** Double-clique à nouveau sur le paquet dans le Finder, puis retourne immédiatement dans **Confidentialité et sécurité**. Si le bouton reste absent, consulte [l’aide Apple](https://support.apple.com/fr-fr/102445). Laisse les réglages généraux de sécurité inchangés.

2. Dans **Ableton Live** (12 ou 13) : *Réglages → Link, Tempo & MIDI → Surface de contrôle* → choisir **`Prod2Perf`**. *(Si Live était déjà ouvert pendant l’installation, quitte-le puis relance-le une fois.)*
3. Sur le Mac, ouvre **Prod2Perf** dans Applications puis la console dans Safari à l’adresse **http://127.0.0.1:8899**. Si la fenêtre **🔑 Activation** s’affiche, ou dans Préférences, importe le fichier **`Prod2Perf-Licence-….txt`** reçu dans l’e-mail séparé (`licence@artn0art.com`), ou colle la clé `P2P1-…` de ce même e-mail. N’invente jamais de clé. Clique ensuite sur **Activer ma licence**. L’activation se fait **100 % hors ligne**, une seule fois sur le Mac, et vaut pour tous tes écrans connectés.
4. Vérifie que le voyant **Connexion** est vert. Si Live est ouvert et que Play ne répond pas, choisis encore **`Prod2Perf`** dans Live.
5. Premier geste, sur le Mac : touche **▶ Play**. Si le Set est vide, glisse un fader dans **Mixer**. Un clip ne se lance que s’il existe déjà.
6. Ensuite seulement, sur le Mac, ouvre **Connexion** puis **Afficher PIN et QR · 30 s**. Scanne le QR avec ton iPad ou ton iPhone sur le même réseau, ou ouvre l’adresse indiquée et saisis le PIN. Le QR disparaît si la connexion au pont est perdue.
   - *iPad / iPhone* : dans Safari, **Partager → Sur l’écran d’accueil** donne le vrai plein écran, sans barre d’adresse.
7. Wi-Fi ou câble USB-C : les deux marchent (priorité USB-C dès que le lien réseau est disponible). Si la liaison coupe, l’appli se reconnecte seule et recale les faders sur Live.
   Si le voyant reste sur Wi-Fi, garde l’iPad déverrouillé et attends que le Mac attribue une adresse au câble. Cette étape peut prendre plus de 20 secondes. En cas de coupures, essaie un câble de données directement sur un autre port, puis ouvre le diagnostic liaison.

**Leçon guidée dans Live** — Dans l’application Mac Prod2Perf, choisis **Options → Afficher la leçon Live**. Le Finder sélectionne une nouvelle copie de `Prod2Perf Tablette.als` dans Musique/Ableton. Si Live peut enregistrer, enregistre ton Set en cours avant de l’ouvrir. Live d’essai peut jouer, mais ne peut pas enregistrer : ouvre quand même la copie. Garde le dossier `Prod2Perf Tablette Lessons` à côté du Set. La leçon comporte six pages en français ou en anglais. Le Set de démonstration a été préparé à partir de Live 12.4.17.

**Régénérer le PIN** déconnecte les tablettes et invalide les anciens liens. Reconnecte chaque appareil avec le nouveau QR. Le masquage après 30 secondes ne change pas le PIN.

---

<a id="barre"></a>

Dans **Vues**, activez le mode iPhone pour alléger le transport. Le bouton ••• réaffiche les commandes. Dans l’éditeur MIDI, faites glisser la barre horizontalement.

### Conduite des vues

Touchez le **drapeau** près du bouton Vues pour rappeler une vue. Maintenez-le ou choisissez **Réglages** pour sélectionner la source et la piste du prompteur. Choisissez **Manuelle** pour préparer le spectacle. **Arrangement** suit les clips de la piste choisie, **Session** suit ses lancements, **Repères** suit les positions de Live et **Drum Rack** suit les pads. **Automatique** donne la priorité aux pads touchés, puis au clip Session en cours, au clip Arrangement et enfin aux repères. Un repère masqué au passage ne revient pas à la fin du clip.

Le verrou suspend le pilotage automatique. Après un choix manuel, la reprise peut se faire à la prochaine commande ou attendre que vous retiriez le verrou. Les préférences sont propres au navigateur et à l’adresse de connexion. Dans **Sur cet appareil**, choisissez la vue reçue puis la vue à afficher sur cet écran.

En production, maintenez un clip, un repère ou un pad du prompteur et choisissez **Conduite · Vue et couleur**. Le bouton **Éditer un message** des réglages donne aussi accès aux quatre sources. Prévisualisez puis confirmez le renommage. Avec un ancien Remote Script, copiez le nom du clip Arrangement puis collez-le dans Live. Le renommage direct exige le pont et le Remote Script compatibles, sans enregistrement en cours. Exemple de nom complet : `Refrain [Scène] [#FF8800]`. La couleur explicite prime sur celle du clip puis sur celle de la vue. La couleur du transport est indépendante de la couleur du texte du prompteur.

Dans **Prompt**, le bouton Auto-vue permet aussi de passer de la conduite manuelle à la conduite automatique.

**Répétition et MIDI** se trouve dans les réglages du drapeau. Le tableau réunit repères et clips Arrangement. Les positions sont exprimées en noires depuis le début du morceau. Les lignes marquées ⚠ se chevauchent. Modifiez une position pour simuler un déplacement. La simulation disparaît à la fermeture. Un appui sur le nom d’une vue la rappelle réellement sur cet écran. Pour modifier un nom dans Live, utilisez Éditer en mode production.

Pour un contrôleur externe, ouvrez le pont dans Chrome sur le Mac avec localhost, autorisez l’entrée MIDI et choisissez le périphérique. Sélectionnez une vue, touchez Apprendre puis envoyez un Program Change ou un Control Change de valeur 64 à 127. Redescendez sous 64 avant de rappeler la vue avec le même CC. Le canal MIDI fait partie de la commande. Fermer le tableau laisse le contrôleur actif. Le verrou bloque les commandes MIDI. Désactivez l’entrée pour effacer les affectations temporaires.

Les réglages du drapeau proposent la sauvegarde locale et le transfert de profils JSON. La piste et les vues doivent correspondre sur l’appareil cible. Les affectations du contrôleur MIDI restent temporaires. Pour suivre une scène, placez un clip nommé avec la balise de vue sur la piste Coms de cette scène.

Les enveloppes de clip Session permettent de travailler le volume, le panoramique, les envois et les paramètres de périphériques. En Arrangement, si Live ne fournit aucune enveloppe de clip éditable, utilisez les pistes d’automation dans Live. **Ouvrir dans Live** demande l’affichage du clip et du paramètre sélectionné dans la boîte Enveloppes. Le statut du paramètre est lu à l’ouverture. Utilisez **Relire** pour le mettre à jour. Si Live signale une automation suspendue, **Réactiver ce paramètre** ne concerne que la cible sélectionnée. L’action **Réactiver tout le Set** dans l’éditeur Session concerne toutes les automations suspendues.

## 3. La barre du haut

![La barre du haut, de Play à la connexion](/images/prod2perf-manuel/barre-du-haut.png)

| Bouton | 1 appui | Appui long |
|---|---|---|
| ▶ Play | Lecture (2 appuis rapides = Stop) | Play, Stop, Stop tous les clips, Retour 1.1.1 |
| ■ Stop | Stop (2 appuis, ou déjà à l'arrêt = retour à 1.1.1) | — |
| Capture | Capture MIDI | Capture, Undo, Redo |
| ● Rec | Enregistrement Arrangement on/off | Enregistrement fixe de 1, 2, 4 ou 8 mesures |
| Position | lecture seule : ne fait jamais sauter à 1.1.1 | Suivi de lecture (**Follow**) on/off |
| Tempo | ouvre le tiroir Tempo | — |
| Métronome | on/off | Métronome on/off, Décompte (Off · 1 · 2 · 4 mes.), Rythme / Signature (4/4 · 3/4 · 6/8…) |
| Boucle | on/off | Boucler entre 2 repères, boucle de 4 ou 8 mesures ici |
| Gamme (♭♯ · Tonique · Gamme) | activer/désactiver le mode Gamme, choisir la tonique et la gamme synchronisées avec Live | — |
| ↶ Undo | annuler | Historique (Undo / Redo) |
| ↷ Redo | rétablir | — |
| 💾 | sauvegarder le Set sur le Mac (⌘S) | Sauvegarder sous… |
| 1 · 2 · 3 *(masqué par défaut)* | changer d'espace (chapitre 13) — activable dans Préférences → Barre de transport | configurer cet espace |
| ? | mode Aide (chapitre 16) | — |
| ↻ | resynchroniser avec Live | — |
| ● Connexion (point vert + Wi-Fi/USB-C) | ouvrir le panneau **Connexion** non-bloquant (QR Code, PIN, IP, Bonjour, diagnostic liaison) | — |
| ⚙ Préférences | ouvrir les **Préférences** (chapitre 15) | — |
| Vues & Disposition | créer, nommer et rappeler tes **Vues** (tag `[Nom]` pour le Prompteur) + disposition 1 · 2 · 3 · 4 volets | — |
| ⤢ Plein écran *(masqué par défaut)* | plein écran navigateur — activable dans Préférences → Barre de transport | Mode Zen (masque la barre du haut) |

- Par défaut au premier lancement, **Espaces `1·2·3`** et **Plein écran / Zen** sont masqués pour une barre épurée. Chaque bloc de la barre est activable/masquable séparément en **Prod** et en **⚡ Perf** dans *Préférences → Barre de transport*.
- **🎯** et **✍️** n'apparaissent qu'en **Mode Dev** (Préférences) : viser un élément pour noter #bug, #idee, #opti, puis voir le carnet.

---

<a id="tempo"></a>

### Tiroir Tempo

![Le tiroir Tempo : chiffres, − / +, Nudge et TAP](/images/prod2perf-manuel/tiroir-tempo.png)

- Touche le chiffre à changer (centaines, dizaines, unités, dixièmes), puis **−** ou **+**.
- **TAP** : au moins 3 appuis en rythme avant que le tempo change.
- **Nudge − / +** : recale un instant la synchro, puis le tempo revient seul.

---

<a id="modules"></a>

## 4. Les modules — vue d’ensemble

Le rail latéral (à droite ou à gauche selon tes Préférences) donne accès aux **8 modules** de Prod2Perf.

| Module | Rôle principal | Chapitre |
|---|---|---:|
| **Clips** | Grille Session : lancer des clips, scènes, stops et édition MIDI/Audio | [5](#clips) |
| **Arrange** | Vue Arrangement : timeline, boucle, repères LOC, mini-carte VUE | [6](#arrange) |
| **Mixer** | Volumes, panoramiques, sends A–D, M/S/Arm, vue Slots | [7](#mixer) |
| **Device** | Chaîne d’instruments et d’effets, panneaux dédiés, Racks 32 macros | [8](#device) |
| **Biblio** | Parcourir et charger instruments, effets, presets, samples et favoris | [9](#browser) |
| **Keys** | Jouer en MIDI : grille ISO (Push), clavier piano (2 ou 3 claviers) et pads 4×4 / 32 pads | [10](#keys) |
| **Studio** | Construire tes propres surfaces (Live · MIDI · OSC), courbes tactiles et audition en direct | [11](#studio) |
| **Prompteur** | Afficher tes tops, clips ou repères sur scène et basculer les modules automatiquement | [12](#prompt) |

- **1 appui** sur une icône du rail : ouvrir le module.
- **Appui long** sur une icône du rail : ouvre **Options · `<Module>`**, avec :
  - les réglages propres au module,
  - la section **Affichage (`Prod` | `Perf`)** pour afficher/masquer chaque bouton ou catégorie du module séparément en Prod et en Perf,
  - le bouton **`Logo`** propre à ce module (actif quand *Préférences → Icône* est sur `Modules`),
  - le bouton **`↺ Réglages d’usine (<Module>)`** pour remettre uniquement ce module à zéro.
- **Icône clavier ⌨️ tout en bas du rail** : ouvrir la **Télécommande Mac & Boîtes de dialogue Live**.

---

<a id="clips"></a>

## 5. Clips (vue Session)

- **Clip** : 1 appui = le lancer (2 doigts = 2 clips à la fois) · 2 appuis = ouvrir l’éditeur (MIDI ou Courbe Audio) · appui long = menu (le clip ne part jamais sur un appui long).
- **Case vide** : 1 appui = stoppe la piste · 2 appuis = crée un clip MIDI (1 mes.) ou ouvre **Sélection des samples** sur une piste Audio · appui long = menu (`1B·2B·4B·8B` en MIDI, **Sélection des samples 🎵** en Audio).
- **En-tête de piste** : 1 appui = sélectionner (synchro multi-écrans) · 2 appuis = mute · appui long = menu de la piste. **+ Piste → Instrument…** : 1er appui déroule les presets, 2ᵉ appui charge l’instrument brut.
- **Colonne de droite** : un numéro = la scène (**appui long** sans lancer : *Lancer*, **Session → Arrangement** avec choix `1B·2B·4B·8B·16B`, ajouter/dupliquer/supprimer). **STOPS** : afficher/épingler la ligne Stop.

![Appui long sur un clip : le menu](/images/prod2perf-manuel/clip-menu.png)

Menu d'un clip : **Notes MIDI / Courbe Audio** (ouvre l'éditeur) · **Session → Arrangement** · Solo piste · Armer piste · Mute Clip · Double longueur · Dupliquer · Copier · Effacer.

---

<a id="editeur"></a>

### L'éditeur de clip

![L'éditeur d'un clip de batterie](/images/prod2perf-manuel/clip-editor.png)

- **Ouverture épurée** : le panneau gauche (**▶** : *Clip · Pitch & Time · Transform · Generate*) et la barre inférieure (**▲** : *Velocity · Repeat · Offset · Length · Pitch · Chance*) sont **repliés par défaut** pour maximiser la grille.
- **Gestes grille & règle** : **2 appuis sur une note** = l’effacer · **glisser sur la règle** `1 · 1.2 · 1.3` = déplacer ↔ ou zoomer ↕ · **2 appuis sur la règle ou `LOOP`** = zoom **100 % largeur** sans scrollbar.
- **En haut** : ← Retour · ● armer · ▶ / ■ play/stop · ✏️ dessin · ⬚ sélection · *Notes / Envelopes / MPE* · *Fold / Scale / Highlight* · grille `1/16` ou `1/8` · 🎧 préécoute.
- Un clip de batterie s'affiche par pads (Kick, Snare…), un clip mélodique en piano roll :

![L'éditeur en piano roll](/images/prod2perf-manuel/clip-editor-notes.png)

Clip audio : le même menu ouvre la **courbe** — Warp on/off, Loop on/off, ✂ Recadrer, Gain 0 dB, + Warp Marker.

**Enveloppes de Session**. Choisis un paramètre proposé par Live, dessine la courbe puis touche **Appliquer à Live**. La confirmation remplace la courbe de ce paramètre par 64 pas. Réinitialiser modifie le dessin local. Applique tes changements avant de quitter la vue ou de changer de paramètre. Si le clip ou la courbe a changé dans Live, recharge la vue. Dans l’éditeur d’Arrangement, le dessin reste un aperçu local.

---

<a id="arrange"></a>

## 6. Arrange (vue Arrangement)

![Le module Arrange : boucle, repères, pistes](/images/prod2perf-manuel/arrange.png)

- **Gestes** : pincer = zoom · glisser un clip = le déplacer · bord droit = l'étirer · **appui long = menu** (Lire, Loop, Dupliquer, **Effacer le clip**, Warp/Gain/Pitch) · 2 appuis dans le vide = nouveau clip MIDI.
- **En haut** : **`⫴→☰` Session → Arrangement** (choisir un **Clip ou une Scène** sans rien lancer, sa durée `1–32 mes.`, la mesure cible ou le mode **📋 Tampon** : 1 appui sur une mesure = coller) · **`⟲ Loop`** · **Zone** · 🔒 Mode Scène · grille · **→ Follow**.
- **Outil `⟲ Loop`** : 1 appui ouvre la barre complète (appui long = ON/OFF direct) — **Activer / Désactiver**, **Déplacer** (`◀ −4 · −1 · Ici · +1 · +4 ▶`), **Ajuster la longueur** (`÷2 · 1B · 2B · 4B · 8B · 16B · ×2 · ◀ Loc ▶`) avec affichage temps réel `M.début→fin (durée)`.
- **VUE** : la mini-carte du morceau ; toucher ou glisser = y aller · 2 appuis = tout voir.
- **LOC** : les repères ; 1 appui = y aller · appui long = pré-roll 2 mesures ou boucler jusqu'au repère suivant.
- **Pistes** : nom = sélectionner · ● armer · S solo.
- **Barre d'options** : Zoom + / −, Loop 4B · 8B · 16B, Loop Ici, ◀ Loc / Loc ▶, ↻ Sync.

---

<a id="mixer"></a>

## 7. Mixer

![Le module Mixer en vue Volume](/images/prod2perf-manuel/mixer.png)

- **Vues** (colonne de droite) : Multi (volume, pan et boutons sur la même tranche) · Volume · Panning · Slots (les devices de chaque piste) · Toggles (M, S, ● en grand) · Send A à D. **Retours** et **Master** les affichent ou les cachent.
- 2 appuis sur un fader = 0 dB · 2 appuis sur un pan = centre.
- Vue Slots : 1 appui sur un device = l'ouvrir · 2 appuis = l'allumer ou l'éteindre.
- **All Trk** bascule entre les vues compacte et large.
- **Supprimer un retour** en mode Production. Arrête Live, affiche les retours du Mixer et maintiens le nom du retour. Vérifie le nom avant de confirmer sous 15 secondes. La suppression retire aussi les effets du retour. En Jam, seul le chef peut confirmer.
- **Barre d'options** : Toutes / Groupes · Relative (le fader ne saute pas sous le doigt) · 0 dB Limit · Zoom + / −.

---

<a id="device"></a>

## 8. Device

![Le module Device : les devices de chaque piste](/images/prod2perf-manuel/device.png)

- **Grid** : les devices de toutes les pistes. Une tuile = un device : 1 appui = l'ouvrir dans son panneau · 2 appuis = l'allumer ou l'éteindre · ⠿ pour le déplacer · ★ pour l'épingler dans le **Combo** (les devices épinglés de toutes les pistes, réunis sur un écran) · **+** pour ajouter un instrument ou un effet · **+ Piste** pour ajouter une piste MIDI ou audio.
- **Colonne de droite** : Grid · Dev On · 🔓 Auto (suit la piste sélectionnée) / 🔒 Lock (reste sur cette piste) · Combo · Bank + / −.
- **Barre d'options** : ◀ Track / Track ▶ · Vue (Auto, Faders, Rotatifs) · ★ Pin Combo · Masquer Chaîne · ◀ Dépl. / Dépl. ▶ · 🗑 Suppr.
- **Variations de rack**. Affecte les macros dans Live avant de mémoriser une variation. Au rappel, vérifie les valeurs des macros assignées. Une macro libre peut garder sa valeur courante.

---

<a id="panneaux"></a>

### Les panneaux des instruments et des effets

Touche une tuile : le device s'ouvre dans un panneau fait pour lui, rangé par onglets (Operator : OSC A/B · OSC C/D · FILTER/PITCH · LFO/GLOBAL). **ALL** montre tous ses réglages ; **◫ Vue Live** met les panneaux côte à côte, comme dans Live ; **Overview** ramène à la grille.

- **Drift** : sa surface complète.
- **Instruments en panneaux** : Analog, Operator, Meld, Wavetable, Simpler, Sampler, Drum Sampler, Electric, Collision, Tension, Impulse, Bass, Poli, Granulator, Tree Tone, Vector FM, Vector Grain, Emit.
- **Drum Synth** (DS Kick, Snare, Clap, HH, Tom…) : la barre du type de son, la courbe de pitch, le modèle et 4 potards.

<a id="chromatic-2"></a>

> ✦ **Piste d’écoute 2/3 · Instruments** — *« Si ton oscillateur affiche des hertz, essaie 220, 440 puis 880 Hz. Trois hauteurs, un même nom de note. Que fait la fréquence à chaque octave ? »*
> *(Autres pistes ✦ : [Keys · 1/3](#chromatic-1) · [Effets · 3/3](#chromatic-3))*
>
> <details><summary>Après avoir écouté, ouvrir la clé ✦</summary>
>
> Avec le La de référence à **440 Hz**, **doubler la fréquence fait monter d’une octave** (220 Hz → 440 Hz → 880 Hz). Un oscillateur produit une hauteur musicale : chaque doublement ramène le même nom de note, une octave plus haut.
>
> </details>

- **Effets** : EQ (EQ Eight, Channel EQ, filtres) · compresseurs (Glue, limiteur, gate, multibande…) · saturations (Saturator, Roar, Amp, Cabinet…) · réverbes · delays (Echo, Beat Repeat…) · modulations (Chorus, Phaser, Utility…) · Transient · effets MIDI (Arpeggiator, Chord, Scale…).
- Les autres devices (VST, AU, Max for Live) ont un panneau visuel simple.

<a id="chromatic-3"></a>

> ✦ **Piste d’écoute 3/3 · Effets** — *« Tiens un La à 220 Hz avec un son riche en harmoniques. Sur un filtre passe-bas, descends doucement de 880 vers 220 Hz. Le son s’assombrit. La note jouée a-t-elle changé ? »*
> *(Autres pistes ✦ : [Keys · 1/3](#chromatic-1) · [Instruments · 2/3](#chromatic-2))*
>
> <details><summary>Après avoir écouté, ouvrir la clé ✦</summary>
>
> **Non, la note jouée reste la même.** La fréquence de coupure indique où le filtre commence à atténuer une partie du spectre (les harmoniques). De même, dans un égaliseur, la fréquence centrale situe la bande travaillée : un repère à 440 Hz sur un effet ne signifie donc pas que l’on joue un La.
>
> </details>

![Le panneau d'Operator, par onglets](/images/prod2perf-manuel/device-operator.png)

![Le panneau d'Electric](/images/prod2perf-manuel/device-electric.png)

*(Images prises sur la copie d'essai : le faux Live ne donne que quelques réglages par device. Avec ton Live, le panneau se remplit.)*

---

<a id="browser"></a>

## 9. Bibliothèque (Browser)

![Le module Browser : piste visée, chaîne, catégories](/images/prod2perf-manuel/browser.png)

- **Barre du haut** : `← Retour` · champ **Filtrer ce dossier…** · **Cible** (piste visée) · bandeau **Chaîne FX** (+ `＋ FX`).
- **Catégories & Récents contextualisés** : choisis une catégorie (*Favoris, Instruments, Drums, Audio FX, MIDI FX, Sounds, Samples, Clips, User Lib, Packs, Dossiers, Projet, Plugins*) — juste en dessous, la barre **Récents / + Utilisés / Favoris** filtre automatiquement sur la catégorie choisie (repliable via le bouton **`▲ / ▼ Récents`** de la colonne).
- **Personnalisation (`Prod` | `Perf`)** : appui long sur l’icône **Biblio** → affiche ou masque les boutons, la chaîne FX, le chemin et chacune des 13 catégories.
- **Instruments / Presets** : **1er appui** sur un instrument/effet = déroule ses presets (`⚡ défaut` tout en haut). **☆** : 1 appui = Favori · **appui long = choisir une Collection**.

---

<a id="keys"></a>

## 10. Keys

![Le module Keys en Pads](/images/prod2perf-manuel/keys.png)

- **Trois surfaces** (colonne latérale, dernier clavier choisi mémorisé au rechargement) :
  - **ISO** (grille en quartes façon Push),
  - **Keys** (piano empilé sur **2 ou 3 claviers**, réglable par appui long sur `Keys`),
  - **Pads** (menu 3 dispositions : **`4×4`** 16 pads · **`2×(4×4)`** 32 pads avec glissement horizontal sur petits écrans · **`4×4 Drum + 4×4 Notes`**).
- **Bandeau supérieur indépendant par surface** : appui long sur **`ISO`**, **`Keys`** ou **`Pads`** pour choisir quels boutons du bandeau s’affichent en **Prod** et en **Perf** (+ `↺ Bandeau d’usine`).
- **Colonne latérale** : **Canal MIDI** (1 tap = grille `Ch.1` à `Ch.16`) · **Arm** · **Panic**.
- Les notes sortent sur le port MIDI virtuel **« Prod2Perf MIDI »**.

<a id="chromatic-1"></a>

> ✦ **Piste d’écoute 1/3 · Keys** — *« Joue un La, puis retrouve-le une octave plus haut. Sa hauteur change. Qu’est-ce qui te permet de reconnaître la même note sur le piano et sur le clavier isomorphe ? »*
> *(Autres pistes ✦ : [Instruments · 2/3](#chromatic-2) · [Effets · 3/3](#chromatic-3))*
>
> <details><summary>Après avoir écouté, ouvrir la clé ✦</summary>
>
> Sur le piano, le motif des touches noires se répète à l’identique à chaque octave ; sur le clavier isomorphe (ISO), le même écart géométrique ramène la même note une octave plus haut. La hauteur double en fréquence, mais l’identité de la note reste la même — à l’oreille comme sous les doigts.
>
> </details>

---

<a id="studio"></a>

## 11. Studio (surfaces sur mesure, multi-sorties & courbes)

![Le module Studio : une page de contrôles](/images/prod2perf-manuel/studio.png)

- Des **Modules Studio** sur mesure (changés par **Up / Down** ou le menu **Modules Studio ▾**), avec **Patchs métiers** et **Import / Export `.json`** *(V1 : 1 module / 1 sortie · V2 : illimité)*.
- **Mode `Edit`** *(bouton ancré en bas de la colonne)* : remplace la colonne par les icônes d’ajout (**Bouton, Toggle, Switchs/Radio, Fader, Rotatif, XY**) et **`Sélect.`** (rectangle lasso au glisser + **Tout / ⧉ Dupl. / Suppr.**).
  - **1 appui** sur un élément = ouvre l’**Inspecteur** (projeté automatiquement sur le volet voisin en Split Screen, sans jamais déformer la grille ; bouton `◫` pour basculer).
  - **Glisser** = déplacer · poignée **`⤡`** = redimensionner · **2 appuis rapides** = supprimer · **Appui long** = menu rapide (*Dupliquer / Supprimer*).
- **Multi-sorties & Courbes façon Ableton Live** : chaque contrôle pilote **1 à 4 sorties** (**Ableton Live · MIDI · OSC**). Dans le panneau de sortie (intégré directement en bas du volet inspecteur) :
  - sélecteurs tactiles en grille pour **Canal (4×4)** et **CC / Note (8×4)**,
  - **Courbe interactive** : **double-clic** = ajouter/retirer un point · **glisser un point** = déplacer · **glisser haut/bas sur un segment** = courber la ligne en douceur,
  - **Curseur Test** : auditionne ta courbe **en direct dans Ableton Live** pendant le réglage,
  - **Courbes mémorisées (`Courbes (N) ▾`)** : Appliquer, Renommer (`✎`), Dupliquer (`⧉`), Supprimer (`✕`).

---

<a id="prompt"></a>

## 12. Prompteur (tops, repères & bascule auto de modules)

![Le module Prompt : pads du Drum Rack Coms et guide de mise en place](/images/prod2perf-manuel/prompt.png)

Affiche tes indications de scène en grand et peut piloter automatiquement tes changements de modules au fil du morceau *(V1 : mode basique · V2 : plein écran scène, Drum Rack Coms & Mode Jam jusqu’à 5 écrans en bêta)*.
- **3 sources au choix** dans le menu en haut du Prompteur :
  1. **Repères** : lit directement les **repères (Locators)** de la timeline Ableton Live (zéro piste à créer, liste cliquable `M1`, `M17`… pour y sauter).
  2. **Clips** : affiche les noms des clips Session ou Arrangement d’une piste dédiée.
  3. **Drum Rack** : chaque pad d’une piste MIDI est un top (`[TOP] Break`, `[NOTE] Refrain`) ; un sample vocal sur le pad le joue aussi au casque.
- **Couplage automatique aux Vues & Modules (`Auto-vue [tag]`)** : ajoute un tag entre crochets dans le nom d’un repère, clip ou pad dans Live — ex. `Intro [Drop]` (rappelle toute une **Vue** nommée), `Refrain [keys]` (bascule un module) ou `Solo [Module 1]` (ouvre un module interne Studio) — le Prompteur affiche le message proprement **et** reconfigure l’écran automatiquement !
- **Bandeau** : garde le top en cours et le suivant visibles par-dessus tous les autres modules.

<a id="xy"></a>

### Module XY (4 balles multi-paramètres)

Le module **XY** permet de piloter jusqu’à **4 balles** simultanément au doigt, chacune assignée à un axe X, un axe Y, un volume de piste et un gate tactile Z :
- **Snapshots `S1`–`S10`** (barre du haut) : mémorise et rappelle des positions de balles (appui long pour sauver, 1 appui pour rappeler).
- **Snap / Chaos / Boucle (Rec & Loop)** : enregistre un geste dans le temps et fais-le boucler, ou active le retour progressif au relâchement.
- **Figer** : verrouille les positions actuelles sur scène.

---

<a id="espaces"></a>

## 13. Espaces 1 · 2 · 3

![Un espace à trois zones : Arrange en haut, Clips et Mixer en bas](/images/prod2perf-manuel/espace-1.png)

- Masqués par défaut au premier lancement pour une prise en main épurée ; réactivables dans *Préférences → Barre de transport*.
- 1 appui sur **1**, **2** ou **3** = passer à cet espace ; appui long = configurer son icône, sa disposition et ses modules.

---

<a id="perf"></a>

## 14. Vues & Sécurité par Vue

![Sur iPhone, en Perf : les clips en grand, sans menus](/images/prod2perf-manuel/iphone-perf.png)

Un seul concept pour tout organiser : **les Vues** (bouton **Vues** en haut à droite, séparé des Préférences).
- **Atelier visuel en direct (de haut en bas)** :
  1. **Vue : choix & édition** — menu déroulant des Vues + boutons `[ ]` (copier le tag Prompt), `↻` (mettre à jour), `✎` (renommer), `✕` (supprimer), champ **Nouvelle Vue… ＋ Créer** et aide `?`.
  2. **Barre de transport** — choisis les boutons visibles en haut *(conserve toujours ton dernier choix)*.
  3. **Disposition** — `1 vue · 2 H/B · 2 G/D · 3 Bas · 3 Haut · 4 Quad` sur une ligne.
  4. **Rail & Écran de la Vue** — à gauche les symboles du rail latéral (`Aucun / Tous`), à droite l’écran cliquable codé par couleur : clique une zone, puis clique un gros logo dans **Insérer** pour y placer le module.
  5. **Affichage & 🔒 Règles du module** — ajuste en direct les options d’affichage (`Logo`, catégories, sous-vues Keys) et les **règles de sécurité** propres au module sélectionné, puis valide avec **`✓ Appliquer`**.
- **3 Vues prêtes d’origine** : **`Prod`** (`3t` Arrange · Device · Mixer, vue par défaut), **`Scène 🔒`** (`2h` Clips · Keys Pads) et **`Théâtre 🔒`** (`2v` Prompteur · Mixer). Toutes modifiables et renommables à volonté.
- **Synchro automatique Mac ↔ iPad & Sauvegarde `.json`** : toute Vue créée ou modifiée est synchronisée automatiquement via le pont (`~/.prod2perf_vues.json`) entre le Mac et l’iPad. Les boutons **Exporter** / **Importer** en bas de la fenêtre permettent aussi de sauvegarder ou partager tes Vues en fichier `.json`.

---

<a id="preferences"></a>

## 15. Les Préférences (icône engrenage ⚙)

![La fenêtre Préférences](/images/prod2perf-manuel/connexion.png)

*(Image prise sur la copie d'essai : chez toi, l'adresse se termine par `:8899`.)*

- **Icône (Mode Logo)** : **`OFF`** (texte + icônes) · **`Modules`** (suit le bouton `Logo` choisi dans chaque module) · **`Général`** (force icônes seules partout).
- **Disposition** : placement des **Modules** et **Sous-menus** (`Gauche` / `Droite`).
- **Apparence** : Sombre / Clair · Ambiances (*Obsidienne, Jour, Ardoise, Graphite, Émeraude*) · Skins (*KO-II, Matrix, Gattaca, Rétro*).
- **Outils & Système** : état Bridge / Live / Adresse / Licence (**Clé**) · **Journal** · **Copier diagnostic** · **Quiz** · **Réglages d’usine** *(confirmation en 2 appuis : remet toute l’interface à zéro sans toucher à ta licence ni au jeton Wi-Fi)*.

---

<a id="aide"></a>

## 16. Le mode Aide (?)

![Le mode Aide : la fiche du bouton Tempo](/images/prod2perf-manuel/aide.png)

Touche **?** puis n'importe quel bouton : sa fiche dit à quoi il sert et comment s'en servir (**52 fiches intégrées**, synchronisées avec l'interface). Rien n'est envoyé à Live. **Quitter** pour sortir.

---

<a id="depannage"></a>

## 17. Si ça ne répond plus

![Les Préférences : état du pont, Live, adresse réseau, Copier diagnostic](/images/prod2perf-manuel/preferences.png)

1. Touche le bouton **Connexion** (point vert) pour voir l'état Wi-Fi / USB-C et lancer le **Diagnostic liaison**, ou ouvre **Préférences (⚙)** pour **↻ Resynchroniser** et **Copier diagnostic**.
   La version de Prod2Perf apparaît dans le titre du panneau **Connexion**. Sur Mac, sélectionne Prod2Perf dans Applications et appuie sur **⌘ I**. Le pont technique a son propre numéro de version. **Mac piloté** indique le Mac auquel cet écran est relié. Vérifie son nom avant de modifier un Set lorsque plusieurs ponts sont ouverts.

   **Durée de la liaison** compte le temps depuis la confirmation de la liaison actuelle. Le compteur repart à zéro après reconnexion ou passage du Wi-Fi à l’USB-C. **Aller-retour au pont** indique le délai réseau et de réponse du pont en millisecondes. **Dernière interruption** apparaît après une coupure.
2. Appui long sur **Métronome** → Resynchroniser Live, ou 🩺 Diagnostic.
3. Pare-feu macOS : autoriser `prod2perf-bridge`, et vérifier que le Terminal est activé dans *Réglages Système → Confidentialité et sécurité → Réseau local*.

### Dépannage connexion — Apple (iPad / iPhone) & Android

| Appareil | Symptôme fréquent | Cause | Solution rapide |
|---|---|---|---|
| **Mac** | Live ouvert, Play ne répond pas | Surface **Prod2Perf** pas choisie, ou choisie dans une autre version de Live | *Réglages → Link, Tempo & MIDI → Surface de contrôle* → **Prod2Perf**, dans une seule version de Live |
| **Mac** | Set vide, aucun clip à lancer | Set neuf sans clip | Glisser un fader dans **Mixer** après **Play** |
| **Apple (iPad / iPhone)** | Page inaccessible en Wi-Fi | Permission *Réseau local* refusée ou VPN actif | *Réglages → Confidentialité → Réseau local* → autoriser Safari · couper le VPN |
| **Apple (iPad / iPhone)** | Coupure sur scène sans internet | Bascule auto vers la 4G/5G | Activer **Mode Avion + Wi-Fi ON** (ou brancher le **câble USB-C** direct) |
| **Apple (iPad / iPhone)** | `<nom-du-mac>.local` ne répond pas | Box filtrant Bonjour / mDNS | Utiliser l’**IP directe** `http://192.168.x.x:8899` (ou le QR code) |
| **Android (Samsung, Pixel…)** | *« Ce site est inaccessible »* | Navigateur qui force **`https://`** au lieu de `http://` | Ouvrir **Google Chrome** et taper explicitement **`http://192.168.x.x:8899`** |
| **Android (16 / 17+)** | Pop-up *« Modifier les autorisations »* / blocage local | Restriction d’accès au réseau local | Cliquer **Autoriser** l’accès au réseau local (ou utiliser **Chrome**) |
| **Android** | Reste sur la 5G au lieu du Wi-Fi | Bascule auto données mobiles (surtout sur scène sans internet) | Connecter au **même Wi-Fi** que le Mac (pas le Wi-Fi Invité) · **Mode Avion + Wi-Fi ON** |
| **Android** | Impossible de joindre `192.168.x.x` | **VPN** actif ou `<nom-du-mac>.local` non résolu | Couper le VPN · utiliser l’**IP directe** `http://192.168.x.x:8899` |
| **Android (câble USB-C)** | Connexion filaire sans Wi-Fi | Pas de réseau USB automatique comme sur iPad | Activer **Modem USB / Partage de connexion USB** (ou `adb reverse tcp:8899 tcp:8899` → `http://127.0.0.1:8899`) |

---

<a id="technique"></a>

## 18. Comment c'est fait (pour mémoire)

- `prod2perf-bridge` tourne sur le Mac (binaire natif C++20 Universal `arm64 + x86_64`, sans dépendance) : serveur web + WebSocket sur le port 8899, annonce Bonjour `<nom-du-mac>.local`, port MIDI virtuel CoreMIDI **« Prod2Perf MIDI »**.
- Il parle à Live par le Remote Script **Prod2Perf** (TCP 9877) ; Live lui pousse les changements en temps réel (UDP 9879).
- L’écran est une page web : rien à installer sur l’iPad ou l’iPhone, mais le Mac doit faire tourner le pont.

---

<a id="licence"></a>

## 19. Licence d’utilisation (usage personnel)

- **Usage autorisé** : ta clé nominative (`P2P1-…`) t’accorde une licence personnelle, non transférable, pour installer et utiliser **Prod2Perf** sur tes propres Mac (studio, live, secours) et y connecter tes propres écrans (iPad, iPhone, navigateur).
- **Mises à jour** : toutes les mises à jour correctives de la V1 (`1.x`) sont incluses.
- **Interdictions** : revente, redistribution du fichier `.pkg` ou partage public de ta clé personnelle.
- **Support & contact** : `artn0art@proton.me` — https://artn0art.com/prod2perf/
