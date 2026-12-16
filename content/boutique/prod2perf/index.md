---
title: Prod2Perf
description: "De la production à la scène : console tactile 100 % locale pour Ableton Live 12 & 13 sur iPad, iPhone et navigateur."
date: 2026-12-08
showBreadcrumbs: true
hideCTA: true
weight: 10
icon: "🎛️"
image: "/images/prod2perf-ipad.png"
price: "9 € (Early Bird · au lieu de 15 €)"
status: "Bêta ouverte · Sortie 18 déc."
gumroad: "https://artn0art.gumroad.com/l/prod2perf"
aliases:
  - /prod2perf/
  - /prod2live/
---

<style>
  .p2l-hero {
    background: linear-gradient(145deg, #0d1117 0%, #111b22 60%, #0b2427 100%);
    color: #f1f5f9;
    border-radius: 16px;
    padding: 28px 26px;
    margin: 12px 0 28px;
    border: 1px solid rgba(94, 234, 212, 0.25);
    box-shadow: 0 18px 44px rgba(0, 0, 0, 0.22);
  }
  .p2l-badge {
    display: inline-block;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #091314;
    background: #5eead4;
    padding: 4px 11px;
    border-radius: 999px;
    margin-bottom: 12px;
  }
  .p2l-hero h2 {
    margin: 0 0 10px !important;
    font-size: 1.7rem;
    line-height: 1.2;
    color: #ffffff !important;
  }
  .p2l-hero p {
    margin: 0 0 18px;
    color: #cbd5e1;
    font-size: 1.02rem;
    line-height: 1.55;
  }
  .p2l-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .p2l-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 18px;
    border-radius: 10px;
    font-weight: 800;
    font-size: 0.95rem;
    text-decoration: none !important;
    transition: transform .12s ease, opacity .12s ease;
  }
  .p2l-btn:hover { transform: translateY(-1px); opacity: 0.94; }
  .p2l-btn--primary { background: #5eead4; color: #091314 !important; }
  .p2l-btn--ghost { background: rgba(255,255,255,0.08); color: #f8fafc !important; border: 1px solid rgba(255,255,255,0.22); }
  .p2l-meta {
    margin-top: 14px;
    font-size: 0.85rem;
    color: #94a3b8;
  }
  .p2l-shot {
    width: 100%;
    border-radius: 12px;
    border: 1px solid rgba(148, 163, 184, 0.25);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
    margin: 10px 0 28px;
  }
  .p2l-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 14px;
    margin: 14px 0 28px;
  }
  .p2l-card {
    background: rgba(15, 23, 42, 0.04);
    border: 1px solid rgba(15, 23, 42, 0.12);
    border-radius: 12px;
    padding: 16px 16px 14px;
  }
  .p2l-card h3 {
    margin: 0 0 6px !important;
    font-size: 1rem;
  }
  .p2l-card p {
    margin: 0;
    font-size: 0.9rem;
    line-height: 1.48;
    opacity: 0.88;
  }
  .p2l-steps {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 14px;
    margin: 14px 0 24px;
  }
  .p2l-step {
    border-left: 3px solid #0f766e;
    background: rgba(15, 118, 110, 0.06);
    border-radius: 0 10px 10px 0;
    padding: 14px 16px;
  }
  .p2l-step strong {
    display: block;
    margin-bottom: 5px;
    font-size: 0.96rem;
  }
  .p2l-step p { margin: 0; font-size: 0.9rem; line-height: 1.45; }
  .p2l-faq details {
    border: 1px solid rgba(15, 23, 42, 0.12);
    border-radius: 10px;
    padding: 12px 15px;
    margin-bottom: 10px;
  }
  .p2l-faq summary {
    font-weight: 700;
    cursor: pointer;
  }
  .p2l-faq p {
    margin: 8px 0 0;
    font-size: 0.92rem;
    line-height: 1.5;
  }
  .p2l-demo-wrap {
    margin: 14px 0 28px;
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid rgba(94, 234, 212, 0.28);
    background: #0c0c0e;
    box-shadow: 0 18px 44px rgba(0, 0, 0, 0.24);
  }
  .p2l-demo-iframe {
    width: 100%;
    height: 520px;
    border: 0;
    display: block;
    background: #0c0c0e;
  }
  .p2l-demo-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    padding: 8px 14px;
    background: #101014;
    border-top: 1px solid #2a2a36;
    font-size: 0.84rem;
    color: #94a3b8;
  }
  .p2l-demo-bar a {
    color: #5eead4 !important;
    font-weight: 800;
    text-decoration: none !important;
  }
</style>

<div class="p2l-hero">
  <span class="p2l-badge">Bêta ouverte · Fondé par artn0art · Early Bird le 18 déc. 2026</span>
  <h2>Pilote Ableton Live au doigt — de la production à la scène.</h2>
  <p>
    <strong>Prod2Perf</strong> transforme ton iPad, ton iPhone ou ton navigateur Mac en console tactile <strong>100 % locale, très faible latence, sans App Store, sans Max for Live et sans abonnement</strong>. Une seule licence sur ton Mac = tes écrans synchronisés en temps réel.
  </p>
  <div class="p2l-actions">
    <a class="p2l-btn p2l-btn--primary" href="https://artn0art.gumroad.com/l/prod2perf" target="_blank" rel="noopener">🛒 Acheter Early Bird — 9 € (Gumroad)</a>
    <a class="p2l-btn p2l-btn--ghost" href="#demo">🎮 Essayer la démo interactive</a>
    <a class="p2l-btn p2l-btn--ghost" href="/downloads/Prod2Perf-v1.0.5-Installer.pkg" download>⬇ Télécharger l’installeur macOS (.pkg)</a>
    <a class="p2l-btn p2l-btn--ghost" href="/prod2perf/manuel/">📖 Manuel d’utilisation</a>
    <a class="p2l-btn p2l-btn--ghost" href="mailto:artn0art@proton.me?subject=Prod2Perf%20—%20Demande%20de%20cl%C3%A9%20B%C3%AAta&body=Salut%20artn0art%2C%0A%0AJe%20souhaite%20tester%20Prod2Perf%20en%20b%C3%AAta%20!%0A-%20Pr%C3%A9nom%20%2F%20Collectif%20%3A%20%0A-%20M%C3%A9tier%20%2F%20Usage%20(sc%C3%A8ne%2C%20studio%2C%20r%C3%A9gie%2C%20formation...)%20%3A%20%0A-%20Mac%20(Intel%20%2F%20M1-M4%20%2B%20macOS)%20%3A%20%0A-%20Version%20Ableton%20Live%20%3A%20%0A-%20Tablette%20%2F%20iPad%20%2F%20iPhone%20%3A%20">🔑 Demander une clé Bêta gratuite (90 j)</a>
  </div>
  <div class="p2l-meta">
    macOS 12+ (Universal Intel &amp; Apple Silicon) · Ableton Live 12 &amp; 13 *(Live 11 non testé)* · iPad / iPhone / Mac · Mode Sombre &amp; Clair · Early Bird <strong>9 €</strong> <s>15 €</s> (accès complet · offert aux bêta-testeurs actifs)
  </div>
</div>

<img class="p2l-shot" src="/images/prod2perf-ipad.png" alt="Interface tactile Prod2Perf en Split Screen iPad (Clips en haut, Arrangement en bas)" />

## Essaie Prod2Perf directement ici {#demo}

<div class="p2l-demo-wrap">
  <iframe class="p2l-demo-iframe" src="/prod2perf-demo/?embed=1" title="Démo interactive Prod2Perf" loading="lazy"></iframe>
  <div class="p2l-demo-bar">
    <span>Teste les Clips, le Mixer, le XY 4 balles (Snap) et l’EQ Eight — active le son démo en haut à droite.</span>
    <a href="/prod2perf-demo/" target="_blank" rel="noopener">Ouvrir la démo en plein écran ↗</a>
  </div>
</div>

## 8 modules pensés pour créer et jouer sans toucher la souris

<div class="p2l-grid">
  <div class="p2l-card">
    <h3>🎛️ Mode Prod &amp; Mode ⚡ Perf</h3>
    <p>Split Screen libre (1 à 4 volets), 3 Workspaces personnalisables avec logos musicaux, Mode Sombre / Mode Clair dans Préférences, et priorité temps réel absolue en mode Perf.</p>
  </div>
  <div class="p2l-card">
    <h3>🎹 Surface dédiée Drift (bêta)</h3>
    <p>Les paramètres d’Ableton Drift accessibles au doigt sans Max for Live : Filter XY, Enveloppes ADSR/Cycling, Oscillateurs, LFO et Mod Matrix en 8 onglets <em>(en cours de validation terrain V1)</em>.</p>
  </div>
  <div class="p2l-card">
    <h3>🎤 Prompteur &amp; Coms Drum Rack (bêta)</h3>
    <p>Chaque pad d’un Drum Rack Live devient une com ou un top activable (texte seul muet ou texte + voix routée dans les In-Ears), avec bandeau scène flottant <em>(en cours de validation terrain V1)</em>.</p>
  </div>
  <div class="p2l-card">
    <h3>🎼 Vraie vue Arrangement</h3>
    <p>Timeline tactile fluide : déplacer/étirer/créer des clips, zoom 2 doigts + 2-tap zoom sur la boucle, pistes Groupes pliables, repères instantanés et synchro multi-écrans.</p>
  </div>
  <div class="p2l-card">
    <h3>🎚️ Mixer, Clip Editor &amp; Browser</h3>
    <p>Faders absolus/relatifs, Pan, Sends A–D, Piano Roll &amp; Drum Pad, et parcours complet de ta bibliothèque &amp; Collections Ableton Live.</p>
  </div>
  <div class="p2l-card">
    <h3>🎸 Mode Jam Collectif (jusqu’à 5 écrans)</h3>
    <p>Idéal en atelier, répétition ou petit collectif (jusqu’à 5 appareils en bêta) : connexion par QR Code hors-ligne, droits par pupitre (Clips, Mix, Keys, FX) et Gel global.</p>
  </div>
</div>

## Installation en 3 étapes (zéro Terminal)

<div class="p2l-steps">
  <div class="p2l-step">
    <strong>1. Installe Prod2Perf sur ton Mac</strong>
    <p>Télécharge et ouvre <a href="/downloads/Prod2Perf-v1.0.5-Installer.pkg" download><code>Prod2Perf-v1.0.5-Installer.pkg</code></a>. L’assistant installe l’app, le Remote Script Ableton et le pont local automatiquement.</p>
  </div>
  <div class="p2l-step">
    <strong>2. Active la surface dans Ableton Live</strong>
    <p>Ouvre Ableton Live → <em>Réglages → Link, Tempo &amp; MIDI → Surface de contrôle</em> → sélectionne <strong>Prod2Perf</strong>.</p>
  </div>
  <div class="p2l-step">
    <strong>3. Ouvre sur ton iPad / iPhone</strong>
    <p>Sur le même Wi‑Fi (ou câble USB‑C Apple), scanne le <strong>QR Code</strong> affiché dans Préférences sur ton Mac (le code PIN est inclus automatiquement), puis colle ta clé <code>P2P1-…</code> une seule fois → <strong>100 % hors-ligne ensuite</strong>.</p>
  </div>
</div>

## Compatibilité & Questions fréquentes

<div class="p2l-faq">
  <details>
    <summary>Quels Mac, tablettes et versions d’Ableton Live sont compatibles ?</summary>
    <p><strong>Mac :</strong> macOS 12 ou plus récent, binaire natif Universal (Intel et Apple Silicon M1/M2/M3/M4).<br><strong>Ableton Live :</strong> Live 12 et Live 13 <em>(Live 11 non testé)</em>.<br><strong>Écrans recommandés (V1) :</strong> iPad / iPhone <strong>iPadOS / iOS 15+</strong> (Safari plein écran, Wi‑Fi &amp; USB‑C), navigateur Mac, et <strong>Android 10+ en Wi‑Fi via QR Code</strong> <em>(Best Effort V1 ; anciens iPads iOS 10–14 non garantis en temps réel ; Android USB hors V1 ; Windows prévu en V3)</em>.</p>
  </details>
  <details>
    <summary>macOS affiche « développeur non identifié » lors de la bêta : que faire ?</summary>
    <p>Pendant la V1 / Early Bird, fais simplement <strong>clic droit → Ouvrir</strong> sur <code>Prod2Perf-v1.0.5-Installer.pkg</code> (ou ouvre <em>Réglages Système → Confidentialité et sécurité → « Ouvrir quand même »</em>). La signature et notarisation Apple Developer sont prévues pour la V1.1.<br>Si tu utilises la <strong>Télécommande Mac</strong> (<code>⌘S</code>, raccourcis clavier), macOS demandera aussi l’autorisation <em>Accessibilité / Automatisation</em> (optionnel, inutile pour piloter Ableton Live).</p>
  </details>
  <details>
    <summary>Est-ce que Prod2Perf a besoin d’Internet sur scène ?</summary>
    <p><strong>Jamais.</strong> Une fois ta clé nominative <code>P2P1-…</code> collée sur ton Mac, tout est vérifié localement. Tous tes iPads/iPhones/tablettes Wi‑Fi connectés à ce Mac héritent automatiquement de la licence, même en mode avion sur un routeur Wi‑Fi local ou en USB‑C.</p>
  </details>
  <details>
    <summary>Comment signaler un bug pendant la bêta ?</summary>
    <p>Touche le voyant Wi‑Fi en haut à droite (<strong>Préférences</strong>) → <strong>Copier diagnostic</strong> (la Boîte Noire intègre automatiquement les dernières erreurs techniques) et envoie-le par mail à <a href="mailto:artn0art@proton.me?subject=Prod2Perf%20—%20Retour%20B%C3%AAta">artn0art@proton.me</a>.</p>
  </details>
  <details>
    <summary>Et la suite (Roadmap V2 &amp; V3) ?</summary>
    <p><strong>V2 :</strong> Synthé <strong>Meld 100 %</strong>, instruments de l’<strong>Ableton Move</strong>, nouveautés complètes Live 13, <strong>Studio multi-destinations &amp; courbes</strong>, et <strong>Mode Custom</strong> (identité visuelle personnalisable &amp; packs d’icônes).<br><strong>Futurs modules issus de la boutique M4L :</strong> une fois mûris individuellement, les 6 devices Max for Live (<a href="/boutique/push3-harmonic-companion/">Push 3 Harmonic</a>, <a href="/boutique/push3-finger-drumming/">Push 3 Finger Drumming</a>, <a href="/boutique/chant-companion/">Chant Companion</a>, <a href="/boutique/smooth-automator-pro/">Smooth Automator Pro</a>, <a href="/boutique/mastering-check/">Mastering Check</a> et <a href="/boutique/joker/">Joker</a>) ont vocation à rejoindre l’écosystème <strong>Prod2Perf</strong>.<br><strong>V3 :</strong> Portage <strong>Windows (PC) &amp; Android</strong> et partage communautaire.</p>
  </details>
</div>
