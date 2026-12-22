---
title: "Préparer une performance scénique"
shortTitle: "Préparer la scène"
chapter: 7
weight: 70
kicker: "Chapitre 7 · Sur scène"
subtitle: "Fiabiliser votre liaison, protéger vos gestes et garder l’esprit 100 % libre pour la musique devant un public."
description: "Préparer un concert avec Prod2Perf V1.0.8 : checklist réseau (Mode Avion + Wi-Fi, USB-C), vue Scène & Théâtre, multi-tablettes et épreuves de scène."
keywords: "scène, concert, live, perf, mode avion, usb-c, multi-tablettes, checklist, sécurité, verrou, théâtre"
parcours: ["apprends", "recherche"]
statusBadge: "mix"
readTime: "5 min"
prevURL: "/manuel-prod2perf/06-interactions/"
prevTitle: "6. Comprendre les interactions entre modules"
nextURL: "/manuel-prod2perf/08-personnaliser/"
nextTitle: "8. Personnaliser son environnement"
---

## L’exigence de la scène

Sur scène, quand vous posez le doigt sur une commande, vous devez savoir exactement ce qui va se passer. Quand vous le retirez, le geste est terminé. Si la liaison coupe une seconde, vous devez le voir immédiatement et retrouver un état fidèle à Live sans fausse manœuvre.

<figure class="p2p-figure">
  <img src="/images/prod2perf-manuel/iphone-perf.png" alt="Prod2Perf sur iPhone en mode Perf : les clips en grand, zéro menu superflu" />
  <figcaption>Sur iPhone comme sur iPad, la vue Scène ne garde que ce qui compte sous vos doigts.</figcaption>
</figure>

---

## Checklist 15 minutes avant de monter sur scène

- [ ] **Mode Avion + Wi-Fi ON** sur iPad, iPhone et Android : empêche l’appareil de basculer vers la 4G/5G si la salle n’a pas d’internet, et coupe les notifications entrantes.
- [ ] **Câble USB-C** (si disponible sur iPad/iPhone) : branchez-le pour profiter de la liaison filaire prioritaire et garder la batterie chargée.
- [ ] **Couper tout VPN** sur le Mac et sur les tablettes.
- [ ] **Vérifier « Mac piloté »** dans le panneau **● Connexion** si plusieurs Mac tournent sur scène.
- [ ] **Activer votre vue Scène (ou Théâtre)** : vérifiez que les actions destructives (`Rec`, suppression, édition de clips) correspondent bien à vos choix de permissions.
- [ ] **Activer `0 dB Limit` et `Relative`** dans le **Mixer** si vous manipulez des volumes en direct.
- [ ] **Plein écran PWA** : ouvrez Prod2Perf depuis l’icône ajoutée sur l’écran d’accueil pour éviter de toucher la barre d’adresse Safari par mégarde.

<div class="p2p-callout p2p-callout--tip">
  <p class="p2p-callout__title">🛡️ Sanctuaire de scène absolu</p>
  <p>Aucun quiz, aucune fenêtre pédagogique et aucun menu d’édition involontaire ne s’ouvrent jamais pendant un concert. En vue Scène, un double tap sur un clip le joue simplement.</p>
</div>

---

## Multi-écrans & rôles sur scène

Vous pouvez connecter plusieurs écrans au même Mac : par exemple un **iPad** sur *Clips + Keys* et un **iPhone** sur *Mixer* ou *Prompteur* (pour un groupe ou un atelier de plus de 5 appareils, utilisez un petit routeur Wi-Fi 5 GHz dédié plutôt qu’un partage de connexion iPhone).

### Les trois épreuves de scène (V1 · V2 · V3)

- <span class="p2p-badge p2p-badge--v1">🟢 V1.0.8</span> **Épreuve de fiabilité** : vous jouez pendant qu’un autre appareil se reconnecte. Vos notes s’arrêtent quand vous levez les doigts, vos volumes restent stables et vous gardez la main.
- <span class="p2p-badge p2p-badge--dev">🔵 En dev / V2</span> **Épreuve de personnalisation** : vous préparez deux vues du même morceau (une vue où vous pouvez armer une piste, une seconde protégée). Après changement de vue et reconnexion, vous retrouvez tous vos choix.
- <span class="p2p-badge p2p-badge--v23">🟣 Perspective V3</span> **Épreuve collective** : une tablette perd le réseau pendant le refrain pendant que le groupe continue. À son retour, elle retrouve le bon passage sans rejouer les TOPS manqués et vous laisse choisir quand reprendre la conduite.

---

## Quiz express

<div class="p2p-quiz" data-quiz-id="ch7-q1" data-explain="Le Mode Avion + Wi-Fi ON empêche votre iPad, iPhone ou Android de quitter votre réseau local de scène pour chercher la 4G/5G (et coupe les appels/notifications).">
  <div class="p2p-quiz__head">
    <strong>Quiz · Scène</strong>
    <span class="p2p-quiz__level">🌿 Confirmé</span>
  </div>
  <p class="p2p-quiz__q">Pourquoi est-il fortement recommandé d’activer « Mode Avion + Wi-Fi ON » sur votre tablette avant un concert sans internet ?</p>
  <div class="p2p-quiz__options">
    <button type="button" class="p2p-quiz__opt" data-correct="true">Pour empêcher la tablette de basculer automatiquement sur la 4G/5G et éviter les notifications</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">Pour augmenter le tempo d’Ableton Live</button>
    <button type="button" class="p2p-quiz__opt" data-correct="false">Parce que le câble USB-C ne fonctionne qu’en Mode Avion</button>
  </div>
  <div class="p2p-quiz__actions">
    <button type="button" class="p2p-quiz__hint-btn">💡 Indice</button>
    <button type="button" class="p2p-quiz__reset-btn">↺ Recommencer</button>
  </div>
  <div class="p2p-quiz__hint" hidden>Que fait un téléphone quand il détecte un Wi-Fi « sans accès à Internet » ?</div>
  <div class="p2p-quiz__feedback" hidden></div>
</div>
