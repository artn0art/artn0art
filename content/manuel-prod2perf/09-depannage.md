---
title: "Résoudre les difficultés courantes"
shortTitle: "Dépannage"
chapter: 9
weight: 90
kicker: "Chapitre 9 · Dépannage"
subtitle: "Un souci de connexion, un fader désynchronisé ou un pare-feu un peu zélé ? Voici les réflexes rapides pour repartir en 30 secondes."
description: "Dépannage Prod2Perf Mac V1 (1.0.8) : diagnostic liaison, Resync, pare-feu macOS, tableau iPad et iPhone (Wi-Fi & USB-C), récupération de licence et réinitialisation douce."
keywords: "dépannage, problème, connexion, resync, diagnostic, pare-feu, macos, ipad, iphone, usb-c, bonjour, latence, licence"
parcours: ["decouvre", "recherche"]
statusBadge: "v1"
readTime: "4 min"
prevURL: "/manuel-prod2perf/08-personnaliser/"
prevTitle: "8. Personnaliser son environnement"
nextURL: "/manuel-prod2perf/10-quiz/"
nextTitle: "10. Vérifier ses acquis avec des quiz ludiques"
---

## Les 3 premiers réflexes

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/preferences.png" alt="Panneau diagnostic et état du pont, de Live et de la liaison réseau" />
  <figcaption>Le panneau Connexion / Préférences indique en direct l’état du pont, de Live, le Mac piloté et la latence.</figcaption>
</figure>

1. **Touchez `↻` (Resynchroniser)** dans la barre du haut — ou faites un **appui long sur Métronome → Resynchroniser Live** : cela relit aussitôt tout l’état d’Ableton Live.
2. **Ouvrez le bouton `● Connexion`** : vérifiez la **Durée de la liaison**, l’**Aller-retour au pont** (en ms), le **Mac piloté** et lancez le **Diagnostic liaison**.
3. **Vérifiez macOS** : dans *Réglages Système → Confidentialité et sécurité → Réseau local*, vérifiez que Prod2Perf est autorisé, et autorisez `prod2perf-bridge` dans le pare-feu macOS si celui-ci est actif.

---

## Tableau de dépannage — iPad, iPhone & Mac (V1)

<div class="p2p-table-wrap">
<table>
  <thead>
    <tr>
      <th>Appareil</th>
      <th>Symptôme</th>
      <th>Cause probable</th>
      <th>Solution rapide</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Apple (iPad / iPhone)</strong></td>
      <td>Page inaccessible en Wi-Fi</td>
      <td>Permission <em>Réseau local</em> refusée ou VPN actif</td>
      <td><em>Réglages → Confidentialité → Réseau local</em> → autoriser Safari · couper le VPN</td>
    </tr>
    <tr>
      <td><strong>Apple (iPad / iPhone)</strong></td>
      <td>Coupure sur scène sans internet</td>
      <td>Bascule auto vers la 4G/5G</td>
      <td>Activer <strong>Mode Avion + Wi-Fi ON</strong> (ou brancher le <strong>câble USB-C</strong>)</td>
    </tr>
    <tr>
      <td><strong>Apple (iPad / iPhone)</strong></td>
      <td><code>&lt;nom-du-mac&gt;.local</code> ne répond pas</td>
      <td>Box ou routeur filtrant Bonjour / mDNS</td>
      <td>Utiliser l’<strong>IP directe</strong> <code>http://192.168.x.x:8899</code> (ou scanner le QR code)</td>
    </tr>
    <tr>
      <td><strong>Apple (câble USB-C)</strong></td>
      <td>Le voyant reste sur Wi-Fi</td>
      <td>Attribution d’adresse USB en cours</td>
      <td>Garder l’iPad déverrouillé ~20 s ; si besoin essayer un autre câble de données / autre port</td>
    </tr>
    <tr>
      <td><strong>Mac (Safari / Chrome)</strong></td>
      <td><code>http://127.0.0.1:8899</code> ne s’ouvre pas</td>
      <td>Pont arrêté ou autre version de Live active</td>
      <td>Ouvrir <strong>Prod2Perf.app → Options → Réparer le pont</strong> · activer la surface dans une seule version de Live</td>
    </tr>
    <tr>
      <td><strong>Mac (Live)</strong></td>
      <td>Live est ouvert, Play ne répond pas</td>
      <td><strong>Prod2Perf</strong> n’est pas choisi comme surface, ou il l’est dans une autre version de Live</td>
      <td><em>Réglages → Link, Tempo &amp; MIDI → Surface de contrôle</em> → <strong>Prod2Perf</strong>, dans une seule version de Live</td>
    </tr>
    <tr>
      <td><strong>Mac (Set vide)</strong></td>
      <td>Aucun clip à lancer</td>
      <td>Set neuf sans clip</td>
      <td>Après <strong>Play</strong>, glisser un fader dans <strong>Mixer</strong></td>
    </tr>
    <tr>
      <td><strong>Live d’essai</strong></td>
      <td>Impossible d’enregistrer avant la leçon</td>
      <td>Live d’essai peut jouer, pas enregistrer</td>
      <td>Ouvrir quand même la copie via <strong>Options → Afficher la leçon Live</strong></td>
    </tr>
    <tr>
      <td><strong>Licence (.txt / P2P1)</strong></td>
      <td>Clé refusée ou introuvable</td>
      <td>Numéro de commande Gumroad saisi à la place de la clé, fichier <code>.txt</code> non trouvé, ou espace en trop</td>
      <td>Chercher <code>Prod2Perf-Licence-….txt</code> dans l’e-mail <code>licence@artn0art.com</code>, ou coller la clé · voir <a href="/boutique/prod2perf-compat/#recuperer">Récupérer ma licence</a></td>
    </tr>
  </tbody>
</table>
</div>

---

## Revenir à zéro sans stress

- **Réinitialiser un seul module** : appui long sur son icône dans le rail → **`↺ Réglages d’usine (<Module>)`**.
- **Réinitialiser toute l’interface** : **Préférences (`⚙`) → Réglages d’usine** (confirmation en 2 appuis). Cela **ne touche jamais à votre licence `P2P1-…` ni au jeton Wi-Fi**.
- **Contacter le support** : dans Préférences, touchez **Copier diagnostic** puis écrivez à `artn0art@proton.me` (sans jamais envoyer votre clé de licence ni votre PIN).
