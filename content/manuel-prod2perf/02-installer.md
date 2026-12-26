---
title: "Installer et réussir sa première connexion"
shortTitle: "Installer & connecter"
chapter: 2
weight: 20
kicker: "Chapitre 2 · Mise en route"
subtitle: "En cinq minutes, reliez votre Mac, Ableton Live et votre iPad ou iPhone — sans ligne de commande."
description: "Prérequis V1.0.8 Mac, installation du .pkg sur Mac, activation du Remote Script dans Ableton Live 12/13, activation sans Terminal (.txt), récupération de licence, QR/PIN 30 s, Wi-Fi et USB-C."
keywords: "installer, pkg, mac, ableton live, remote script, licence, P2P1, qr code, pin, wifi, usb-c, ipad, iphone, leçon"
parcours: ["decouvre", "apprends", "recherche"]
statusBadge: "v1"
readTime: "5 min"
prevURL: "/manuel-prod2perf/01-philosophie/"
prevTitle: "1. Comprendre Prod2Perf et sa philosophie"
nextURL: "/manuel-prod2perf/03-gestes/"
nextTitle: "3. Comprendre les gestes et la navigation"
---

## Comment tout est relié (en 10 secondes)

Rien n’est à installer sur votre iPad ou iPhone : votre écran affiche une interface web locale servie directement par votre Mac sur le réseau local (ou par câble USB-C).

<div class="p2p-diagram" aria-label="Architecture locale Ableton Live, Pont Mac et Tablettes">
  <svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg" role="img">
    <rect x="14" y="24" width="190" height="92" rx="14" fill="#ffffff" stroke="#161616" stroke-width="1.8"/>
    <text x="109" y="54" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14" fill="#161616">Ableton Live 12 / 13</text>
    <text x="109" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#525252">Remote Script « Prod2Perf »</text>
    <text x="109" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#737373">TCP 9877 · UDP 9879</text>

    <line x1="204" y1="70" x2="264" y2="70" stroke="#d97706" stroke-width="2.5"/>
    <polygon points="264,70 255,65 255,75" fill="#d97706"/>
    <polygon points="204,70 213,65 213,75" fill="#d97706"/>

    <rect x="264" y="24" width="192" height="92" rx="14" fill="#171717" stroke="#d97706" stroke-width="2"/>
    <text x="360" y="54" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14" fill="#fbbf24">Pont Mac (C++20)</text>
    <text x="360" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#e5e7eb">prod2perf-bridge · :8899</text>
    <text x="360" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#9ca3af">Port MIDI « Prod2Perf MIDI »</text>

    <line x1="456" y1="70" x2="516" y2="70" stroke="#15803d" stroke-width="2.5"/>
    <polygon points="516,70 507,65 507,75" fill="#15803d"/>
    <polygon points="456,70 465,65 465,75" fill="#15803d"/>

    <rect x="516" y="24" width="190" height="92" rx="14" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>
    <text x="611" y="54" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14" fill="#161616">Vos écrans tactiles</text>
    <text x="611" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#525252">iPad · iPhone · Mac</text>
    <text x="611" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#15803d">Wi-Fi local ou câble USB-C</text>
  </svg>
</div>

---

## Ce qu’il vous faut (Mac V1 · 1.0.8)

- **Mac (hôte)** : **macOS 12 Monterey ou plus récent**, Mac **Apple Silicon (M1–M4)** ou **Intel** (binaire Universal). *Windows reste un chantier indépendant, non inclus dans la V1 Mac.*
- **Ableton Live** : **Live 12** et **Live 13**. *(Live 11 et antérieurs non pris en charge en V1.)*
- **Écrans** : **iPad** et **iPhone (iPadOS / iOS 15+)** et navigateur sur **Mac** (Safari recommandé). *Anciens iPads (iOS 10–14) et tablettes Android : non qualifiés en V1 Mac.*
- **Liaison** : Wi-Fi local (même réseau que le Mac) ou câble **USB-C** direct entre le Mac et l’iPad/iPhone.
- **Vérification rapide avant achat** : utilisez l’[assistant de compatibilité en 4 clics](/boutique/prod2perf-compat/).

---

## Installation en 6 étapes

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/multi-vues.png" alt="Prod2Perf connecté sur plusieurs écrans iPad en disposition multi-vues" />
  <figcaption>Une fois le Mac relié, un ou plusieurs écrans peuvent piloter Live simultanément.</figcaption>
</figure>

### Étape 1 — Installer sur le Mac
Double-cliquez sur **`Prod2Perf-v1.0.8-Installer.pkg`**. L’assistant installe automatiquement :
- l’application `/Applications/Prod2Perf.app`,
- le Remote Script **`Prod2Perf`** dans `~/Music/Ableton/User Library/Remote Scripts/`,
- le service local `prod2perf-bridge` en arrière-plan (zéro Terminal).

<details class="p2p-details">
  <summary>Si macOS bloque l’ouverture (« développeur non identifié »)</summary>
  <div class="p2p-details__body">
    <p>Cette autorisation ne se fait qu’<strong>une seule fois</strong> :</p>
    <ol>
      <li>Cliquez sur <strong>OK</strong> (ou <strong>Terminé</strong>).</li>
      <li>Ouvrez <strong>Réglages Système → Confidentialité et sécurité</strong>, descendez jusqu’à la section <strong>Sécurité</strong>.</li>
      <li>Cliquez sur <strong>« Ouvrir quand même »</strong> à côté de <code>Prod2Perf-v1.0.8-Installer.pkg</code>, puis confirmez (mot de passe ou Touch ID).</li>
    </ol>
    <p><em>Astuce : sur macOS 12 à 14, un <strong>clic droit → Ouvrir</strong> sur le fichier <code>.pkg</code> fonctionne directement.</em></p>
  </div>
</details>

### Étape 2 — Activer le Remote Script dans Ableton Live
1. Ouvrez **Ableton Live 12 ou 13** *(si Live était déjà ouvert pendant l’installation, quittez-le puis relancez-le une fois)*.
2. Allez dans **Réglages → Link, Tempo & MIDI → Surface de contrôle**.
3. Choisissez **`Prod2Perf`**.

### Étape 3 — Activer votre licence sans Terminal (100 % hors-ligne)
1. Ouvrez **Prod2Perf** depuis votre dossier Applications, puis ouvrez la console dans Safari sur votre Mac à l’adresse `http://127.0.0.1:8899`.
2. Si la fenêtre **Activation** s’affiche, ou dans **Préférences (⚙)**, cliquez sur **Choisir mon fichier de licence (.txt)** et sélectionnez le fichier `Prod2Perf-Licence-….txt` reçu par e-mail (ou collez directement la clé `P2P1-…`). **Aucune commande Terminal n’est requise.**
3. Cliquez sur **Activer ma licence**. L’activation est **100 % hors-ligne**, se fait une seule fois sur le Mac et couvre tous vos écrans connectés.

<div class="p2p-callout p2p-callout--tip">
  <p class="p2p-callout__title">🔑 Vous ne retrouvez pas votre clé ou votre fichier .txt ?</p>
  <p>Le reçu Gumroad ne contient pas la licence. Le fichier s’appelle <code>Prod2Perf-Licence-….txt</code> et arrive avec la clé <code>P2P1-…</code> dans un e-mail séparé (<code>licence@artn0art.com</code>). Si vous n’avez que la clé dans le message, collez-la. N’inventez jamais de clé. Vérifiez vos indésirables, ou suivez le <a href="/boutique/prod2perf-compat/#recuperer">guide de récupération de licence</a>.</p>
</div>

### Étape 4 — Premier geste sur le Mac
1. Vérifiez que le point de **Connexion** est **vert**. Si Live est ouvert et que Play ne répond pas, choisissez encore **`Prod2Perf`** dans Live.
2. Touchez **▶ Play** : Live démarre.
3. Si le Set est vide, ouvrez **Mixer** et glissez un fader. Un clip ne se lance que s’il existe déjà.

<div class="p2p-callout p2p-callout--tip">
  <p class="p2p-callout__title">Live d’essai</p>
  <p>Live d’essai peut jouer, mais ne peut pas enregistrer. Vous pouvez quand même faire ce premier geste, puis ouvrir la copie de leçon.</p>
</div>

### Étape 5 — Essayer la leçon guidée intégrée dans Live
Dans l’application Mac **Prod2Perf**, choisissez **Options → Afficher la leçon Live**. Le Finder sélectionne une copie toute prête de `Prod2Perf Tablette.als` (avec sa leçon en 6 pages FR/EN dans le dossier `Prod2Perf Tablette Lessons`). Si Live peut enregistrer, enregistrez votre Set en cours avant de l’ouvrir. Avec Live d’essai, ouvrez la copie sans enregistrer, puis jouez directement dessus.

### Étape 6 — Connecter votre iPad ou iPhone
1. Sur le Mac, cliquez sur le bouton **● Connexion** puis sur **Afficher PIN et QR · 30 s**.
2. Scannez le QR code avec votre tablette ou votre téléphone sur le même Wi-Fi (ou saisissez l’adresse et le PIN affichés).
3. **Astuce plein écran Apple** : dans Safari sur iPad/iPhone, touchez **Partager → Sur l’écran d’accueil** pour obtenir un vrai plein écran sans barre d’adresse.

<div class="p2p-callout p2p-callout--tip">
  <p class="p2p-callout__title">🔌 Wi-Fi ou câble USB-C ?</p>
  <p>Les deux fonctionnent ! Dès qu’un câble USB-C relie votre Mac à votre iPad/iPhone et que le lien réseau est prêt, Prod2Perf donne la priorité au câble. Si le voyant reste sur Wi-Fi, gardez l’iPad déverrouillé une vingtaine de secondes le temps que le Mac attribue une adresse au câble. <strong>Bon à savoir :</strong> régénérer le PIN déconnecte les appareils déjà reliés et invalide les anciens liens (le masquage automatique au bout de 30 s ne change pas le PIN).</p>
</div>

---

## Premier geste réussi (30 secondes)

<div class="p2p-exercise">
  <div class="p2p-exercise__head">
    <span class="p2p-exercise__tag">Exercice · Connexion</span>
    <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span>
  </div>
  <h3>Confirmer que la table vous obéit au doigt</h3>
  <ol>
    <li>Vérifiez que le point de <strong>Connexion</strong> en haut à droite est <strong>vert</strong>.</li>
    <li>Touchez <strong>▶ Play</strong> dans la barre du haut : Live démarre.</li>
    <li>Si le Set est vide, glissez un fader dans <strong>Mixer</strong>. S’il y a déjà un clip, touchez-le dans <strong>Clips</strong> : observez Live réagir.</li>
  </ol>
  <div class="p2p-exercise__jam"><strong>🎧 Clé de voûte :</strong> si le Set a des clips, lancez-en et coupez-en deux en rythme. Sinon, montez et baissez un fader pendant 30 secondes.</div>
</div>

---

## Quiz express

<div class="p2p-quiz" data-quiz-id="ch2-q1" data-explain="Le masquage du QR/PIN après 30 secondes est une simple mesure de discrétion à l’écran : il ne change pas le PIN. Seule une régénération volontaire invalide les anciens liens.">
  <div class="p2p-quiz__head">
    <strong>Vérifiez le réflexe</strong>
    <span class="p2p-quiz__level">🌱 Débutant</span>
  </div>
  <p class="p2p-quiz__q">Le QR code et le PIN se sont masqués automatiquement après 30 secondes. Vos tablettes déjà connectées vont-elles se déconnecter ?</p>
  <div class="p2p-quiz__options">
    <button type="button" class="p2p-quiz__opt" data-correct="false">Oui, il faut tout reconnecter toutes les 30 secondes</button>
    <button type="button" class="p2p-quiz__opt" data-correct="true">Non, le masquage ne change pas le PIN et les appareils restent connectés</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">Seulement si elles sont en Wi-Fi</button>
  </div>
  <div class="p2p-quiz__actions">
    <button type="button" class="p2p-quiz__hint-btn">💡 Indice</button>
    <button type="button" class="p2p-quiz__reset-btn">↺ Recommencer</button>
  </div>
  <div class="p2p-quiz__hint" hidden>Comparez « masquage automatique » et « Régénérer le PIN ».</div>
  <div class="p2p-quiz__feedback" hidden></div>
</div>
