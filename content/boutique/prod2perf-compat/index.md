---
title: "Prod2Perf — Compatibilité & Récupération de licence"
description: "Vérifie en 4 clics si ton Mac, Ableton Live et ton iPad/iPhone sont compatibles avec Prod2Perf Mac V1, et retrouve facilement ta licence."
date: 2026-12-21
showBreadcrumbs: true
hideCTA: true
hideInBoutique: true
status: "Mac V1 (1.0.8) · Pas encore en vente"
price: "Vérification gratuite"
aliases:
  - /prod2perf/compat/
  - /prod2perf-compat/
---

<style>
  .p2c-box {
    background: linear-gradient(145deg, #0d1117 0%, #111b22 60%, #0b2427 100%);
    color: #f1f5f9;
    border: 1px solid rgba(94, 234, 212, 0.28);
    border-radius: 16px;
    padding: 24px 22px;
    margin: 12px 0 28px;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.2);
  }
  .p2c-badge {
    display: inline-block;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #091314;
    background: #5eead4;
    padding: 4px 11px;
    border-radius: 999px;
    margin-bottom: 10px;
  }
  .p2c-box h2 {
    margin: 0 0 8px !important;
    color: #ffffff !important;
    font-size: 1.45rem;
  }
  .p2c-lead {
    margin: 0 0 18px;
    color: #cbd5e1;
    font-size: 0.96rem;
    line-height: 1.5;
  }
  .p2c-steps {
    display: grid;
    gap: 14px;
  }
  .p2c-q {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 12px;
    padding: 14px 16px;
  }
  .p2c-q.is-disabled {
    opacity: 0.45;
    pointer-events: none;
  }
  .p2c-q-title {
    font-weight: 800;
    font-size: 0.96rem;
    color: #f8fafc;
    margin: 0 0 10px;
  }
  .p2c-opts {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .p2c-opt {
    appearance: none;
    border: 1px solid rgba(148, 163, 184, 0.34);
    background: #070b10;
    color: #e2e8f0;
    border-radius: 10px;
    padding: 9px 14px;
    font: inherit;
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    transition: border-color .12s ease, background .12s ease, color .12s ease;
  }
  .p2c-opt:hover {
    border-color: #5eead4;
  }
  .p2c-opt.is-selected {
    background: #5eead4;
    color: #091314;
    border-color: #5eead4;
  }
  .p2c-verdict {
    margin-top: 18px;
    border-radius: 12px;
    padding: 18px;
    border: 1px solid rgba(148, 163, 184, 0.28);
    background: rgba(7, 11, 16, 0.85);
  }
  .p2c-verdict.is-ok {
    border-color: rgba(34, 197, 94, 0.65);
    background: rgba(20, 83, 45, 0.28);
  }
  .p2c-verdict.is-warn {
    border-color: rgba(245, 158, 11, 0.7);
    background: rgba(120, 53, 15, 0.32);
  }
  .p2c-verdict.is-ko {
    border-color: rgba(239, 68, 68, 0.75);
    background: rgba(127, 29, 29, 0.34);
  }
  .p2c-verdict-title {
    margin: 0 0 6px !important;
    font-size: 1.12rem;
    color: #ffffff !important;
  }
  .p2c-verdict p {
    margin: 0 0 12px;
    font-size: 0.93rem;
    color: #e2e8f0;
    line-height: 1.5;
  }
  .p2c-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .p2c-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: 10px;
    font-weight: 800;
    font-size: 0.92rem;
    text-decoration: none !important;
    border: 0;
    cursor: pointer;
    font-family: inherit;
  }
  .p2c-btn--primary { background: #5eead4; color: #091314 !important; }
  .p2c-btn--ghost { background: rgba(255, 255, 255, 0.08); color: #f8fafc !important; border: 1px solid rgba(255, 255, 255, 0.22); }
  .p2c-card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 14px;
    margin: 14px 0 26px;
  }
  .p2c-card {
    background: rgba(15, 23, 42, 0.04);
    border: 1px solid rgba(15, 23, 42, 0.14);
    border-radius: 12px;
    padding: 16px;
  }
  .p2c-card h3 {
    margin: 0 0 6px !important;
    font-size: 1rem;
  }
  .p2c-card p, .p2c-card li {
    font-size: 0.9rem;
    line-height: 1.48;
  }
  .p2c-version-box {
    border: 1px solid rgba(15, 118, 110, 0.28);
    background: rgba(15, 118, 110, 0.06);
    border-radius: 12px;
    padding: 16px;
    margin: 16px 0 24px;
    font-size: 0.92rem;
  }
</style>

<div class="p2c-box" id="compat-assistant">
  <span class="p2c-badge">Vérification · 4 clics</span>
  <h2>Est-ce que Prod2Perf Mac V1 fonctionne avec ton matériel ?</h2>
  <p class="p2c-lead">
    Réponds aux 4 questions simples ci-dessous (aucune donnée n’est envoyée). Tu sais immédiatement si ton environnement correspond à la version prévue. Prod2Perf n’est pas encore en vente.
  </p>

  <div class="p2c-steps">
    <div class="p2c-q" data-step="os">
      <p class="p2c-q-title">1. Quel ordinateur fait tourner Ableton Live ?</p>
      <div class="p2c-opts">
        <button type="button" class="p2c-opt" data-q="os" data-v="mac">🍎 Un Mac (Apple Silicon M1–M4 ou Intel)</button>
        <button type="button" class="p2c-opt" data-q="os" data-v="win">🪟 Un PC sous Windows</button>
      </div>
    </div>

    <div class="p2c-q" data-step="macos" id="p2c-step-macos">
      <p class="p2c-q-title">2. Quelle version de macOS est installée sur ce Mac ?</p>
      <div class="p2c-opts">
        <button type="button" class="p2c-opt" data-q="macos" data-v="12plus">macOS 12 Monterey ou plus récent (12, 13, 14, 15…)</button>
        <button type="button" class="p2c-opt" data-q="macos" data-v="old">macOS 11 Big Sur ou plus ancien</button>
        <button type="button" class="p2c-opt" data-q="macos" data-v="unknown">Je ne sais pas</button>
      </div>
    </div>

    <div class="p2c-q" data-step="live" id="p2c-step-live">
      <p class="p2c-q-title">3. Quelle version d’Ableton Live utilises-tu ?</p>
      <div class="p2c-opts">
        <button type="button" class="p2c-opt" data-q="live" data-v="12-13">Ableton Live 12 ou Live 13</button>
        <button type="button" class="p2c-opt" data-q="live" data-v="11old">Ableton Live 11 ou plus ancien</button>
      </div>
    </div>

    <div class="p2c-q" data-step="screen" id="p2c-step-screen">
      <p class="p2c-q-title">4. Quel écran tactile veux-tu utiliser ?</p>
      <div class="p2c-opts">
        <button type="button" class="p2c-opt" data-q="screen" data-v="ios15">iPad ou iPhone (iOS / iPadOS 15 ou plus récent)</button>
        <button type="button" class="p2c-opt" data-q="screen" data-v="macbrowser">Navigateur directement sur le Mac</button>
        <button type="button" class="p2c-opt" data-q="screen" data-v="legacy">Ancien iPad (iOS 10–14) ou tablette Android</button>
      </div>
    </div>
  </div>

  <div class="p2c-verdict" id="p2c-verdict" role="status" aria-live="polite">
    <h3 class="p2c-verdict-title" id="p2c-verdict-title">Sélectionne tes réponses ci-dessus</h3>
    <p id="p2c-verdict-desc">L’assistant vérifiera automatiquement la compatibilité avec le périmètre prévu pour Prod2Perf Mac V1 (1.0.8).</p>
    <div class="p2c-actions" id="p2c-verdict-actions">
      <a class="p2c-btn p2c-btn--ghost" href="/prod2perf-demo/" target="_blank" rel="noopener">🎛️ Tester la démo navigateur</a>
      <a class="p2c-btn p2c-btn--ghost" href="/manuel-prod2perf/">📖 Lire le manuel</a>
    </div>
  </div>
</div>

<script>
(function () {
  var state = { os: null, macos: null, live: null, screen: null };
  var opts = Array.prototype.slice.call(document.querySelectorAll('.p2c-opt'));
  var stepMacos = document.getElementById('p2c-step-macos');
  var stepLive = document.getElementById('p2c-step-live');
  var stepScreen = document.getElementById('p2c-step-screen');
  var verdict = document.getElementById('p2c-verdict');
  var titleEl = document.getElementById('p2c-verdict-title');
  var descEl = document.getElementById('p2c-verdict-desc');
  var actionsEl = document.getElementById('p2c-verdict-actions');

  function render() {
    var isWin = state.os === 'win';
    stepMacos.classList.toggle('is-disabled', isWin);
    stepLive.classList.toggle('is-disabled', isWin);
    stepScreen.classList.toggle('is-disabled', isWin);

    verdict.classList.remove('is-ok', 'is-warn', 'is-ko');

    if (state.os === 'win') {
      verdict.classList.add('is-ko');
      titleEl.textContent = '🔴 Non compatible — Windows non inclus dans Prod2Perf Mac V1';
      descEl.textContent = 'Prod2Perf V1 fonctionne uniquement sur Mac (macOS 12+). Windows reste un chantier technique indépendant qui n’est ni inclus ni livré avec la licence Mac V1. N’achète pas cette version si tu travailles sur PC Windows.';
      actionsEl.innerHTML = '<a class="p2c-btn p2c-btn--ghost" href="/prod2perf-demo/" target="_blank" rel="noopener">🎛️ Tester la démo navigateur quand même</a> <a class="p2c-btn p2c-btn--ghost" href="/boutique/prod2perf/">← Retour fiche Prod2Perf</a>';
      return;
    }

    if (state.macos === 'old') {
      verdict.classList.add('is-ko');
      titleEl.textContent = '🔴 Non compatible — macOS 12 Monterey ou plus récent requis';
      descEl.textContent = 'macOS 11 Big Sur et les versions antérieures ne sont pas supportés par le pont natif Mac V1. Mets à jour macOS vers macOS 12+ si ton Mac le permet.';
      actionsEl.innerHTML = '<a class="p2c-btn p2c-btn--ghost" href="/manuel-prod2perf/02-installer/">📖 Voir les prérequis détaillés</a>';
      return;
    }

    if (state.live === '11old') {
      verdict.classList.add('is-ko');
      titleEl.textContent = '🔴 Non compatible — Ableton Live 12 ou Live 13 requis';
      descEl.textContent = 'Ableton Live 11 et les versions antérieures ne sont pas pris en charge en V1. Prod2Perf nécessite Ableton Live 12 ou Live 13.';
      actionsEl.innerHTML = '<a class="p2c-btn p2c-btn--ghost" href="/prod2perf-demo/" target="_blank" rel="noopener">🎛️ Tester la démo navigateur</a> <a class="p2c-btn p2c-btn--ghost" href="/boutique/prod2perf/">← Retour fiche Prod2Perf</a>';
      return;
    }

    if (!state.os || !state.macos || !state.live || !state.screen) {
      titleEl.textContent = 'Continue les 4 clics ci-dessus…';
      descEl.textContent = 'Complète les étapes restantes pour obtenir un diagnostic exact de ton matériel.';
      actionsEl.innerHTML = '<a class="p2c-btn p2c-btn--ghost" href="/prod2perf-demo/" target="_blank" rel="noopener">🎛️ Essayer la démo navigateur</a>';
      return;
    }

    if (state.macos === 'unknown' || state.screen === 'legacy') {
      verdict.classList.add('is-warn');
      titleEl.textContent = '🟠 Compatibilité limitée ou à vérifier';
      var reasons = [];
      if (state.macos === 'unknown') {
        reasons.push('Vérifie ta version de macOS en 2 clics : menu Pomme  en haut à gauche → « À propos de ce Mac ». Il faut macOS 12 ou supérieur.');
      }
      if (state.screen === 'legacy') {
        reasons.push('Les anciens iPads (iOS 10–14) et les tablettes Android ne font pas partie du périmètre prévu pour la V1 Mac (qui cible iPad / iPhone iOS 15+ et navigateur Mac).');
      }
      descEl.textContent = reasons.join(' ');
      actionsEl.innerHTML = '<a class="p2c-btn p2c-btn--ghost" href="/prod2perf-demo/" target="_blank" rel="noopener">🎛️ Tester la démo sur ton écran</a> <a class="p2c-btn p2c-btn--ghost" href="/manuel-prod2perf/02-installer/">📖 Voir le guide d’installation</a>';
      return;
    }

    verdict.classList.add('is-ok');
    titleEl.textContent = '🟢 Compatible — Ton matériel correspond au périmètre prévu';
    descEl.textContent = 'Mac (macOS 12+) + Ableton Live 12 / Live 13 Beta (expérimental) + ' + (state.screen === 'ios15' ? 'iPad / iPhone (iOS 15+)' : 'Navigateur Mac') + ' : tout est dans le périmètre prévu pour la V1 Mac (en cours de qualification). Note : les 2 leçons d’exemple (.als, facultatives) demandent Live 12.4.17+, mais le pilotage de tes propres Sets fonctionne dès Live 12.0.';
    actionsEl.innerHTML = '<a class="p2c-btn p2c-btn--primary" href="/prod2perf-demo/" target="_blank" rel="noopener">🎛️ Essayer la démo (30 s)</a> <a class="p2c-btn p2c-btn--ghost" href="/manuel-prod2perf/02-installer/">📖 Étapes d’installation</a>';
  }

  opts.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var q = btn.getAttribute('data-q');
      var v = btn.getAttribute('data-v');
      state[q] = v;
      opts.forEach(function (other) {
        if (other.getAttribute('data-q') === q) {
          other.classList.toggle('is-selected', other === btn);
        }
      });
      render();
    });
  });

  render();
})();
</script>

## Retrouver ma licence ou mon téléchargement {#recuperer}

Tu as déjà commandé Prod2Perf et tu ne retrouves plus ton fichier d’installation ou ta clé ? Pas d’inquiétude : aucune ligne de commande n’est nécessaire.

<div class="p2c-card-grid">
  <div class="p2c-card">
    <h3>1. Comprendre les deux e-mails reçus</h3>
    <p>Lors d’un achat sur Gumroad, tu reçois <strong>deux messages distincts</strong> :</p>
    <ul>
      <li><strong>Le reçu Gumroad</strong> : contient ton numéro de commande et le lien de téléchargement du paquet d’installation (<code>.pkg</code>).</li>
      <li><strong>L’e-mail de licence Prod2Perf</strong> (<code>licence@artn0art.com</code>) : contient ta clé personnelle <code>P2P1-…</code> et la pièce jointe <strong><code>Prod2Perf-Licence-….txt</code></strong>.</li>
    </ul>
  </div>
  <div class="p2c-card">
    <h3>2. Vérifier tes dossiers et ton adresse</h3>
    <ul>
      <li>Regarde dans tes dossiers <strong>Indésirables / Spam / Promotions</strong> en cherchant <code>licence@artn0art.com</code> ou <code>Prod2Perf-Licence</code>.</li>
      <li>Vérifie l’adresse e-mail exacte saisie lors du paiement sur Gumroad (Apple Pay ou PayPal utilisent parfois une autre adresse).</li>
      <li>Pour retrouver ton installateur : ouvre ton reçu Gumroad ou connecte-toi à ta bibliothèque Gumroad avec cet e-mail.</li>
    </ul>
  </div>
  <div class="p2c-card">
    <h3>3. Activer en 1 clic (zéro Terminal)</h3>
    <p>Sur ton Mac, ouvre <strong>Prod2Perf → Préférences (⚙)</strong>, clique sur <strong>Choisir mon fichier de licence (.txt)</strong> et sélectionne <code>Prod2Perf-Licence-….txt</code> (ou colle la clé <code>P2P1-…</code>), puis clique sur <strong>Activer ma licence</strong>.</p>
    <p><strong>Besoin d’un renvoi ?</strong> Écris à <a href="mailto:artn0art@proton.me?subject=Prod2Perf%20—%20R%C3%A9cup%C3%A9ration%20de%20licence">artn0art@proton.me</a> avec l’adresse e-mail d’achat et ta référence de commande Gumroad <em>(n’envoie jamais ta clé ni ton PIN)</em>.</p>
  </div>
</div>

## État de version et vérification du paquet {#version}

<div class="p2c-version-box" id="p2c-version-box">
  <strong>Version Mac V1 de référence :</strong> <code>1.0.8</code> (référence technique <code>F01</code> · statut actuel : <strong>répétition privée avant mise en ligne publique</strong>).<br>
  <strong>Empreinte SHA-256 attendue :</strong> <code>55bd4081422d4abdd85150a6df8000fa8051b458e59ce7ac0daa4e414c864cc5</code><br>
  <span id="p2c-version-live">Manifeste vérifiable directement sur <a href="/downloads/version.json"><code>/downloads/version.json</code></a>.</span>
</div>

<script>
(function () {
  var el = document.getElementById('p2c-version-live');
  if (!el || !window.fetch) return;
  fetch('/downloads/version.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.version) return;
      el.innerHTML = 'Manifeste <code>/downloads/version.json</code> lu : version <strong>' + d.version + '</strong> · statut <code>' + d.status + '</code> · <a href="/manuel-prod2perf/">Manuel en ligne →</a>';
    })
    .catch(function () {});
})();
</script>

## Liens utiles

- [← Fiche produit Prod2Perf](/boutique/prod2perf/)
- [🎛️ Essayer la démo interactive dans le navigateur](/prod2perf-demo/)
- [📖 Manuel d’utilisation unifié Prod2Perf](/manuel-prod2perf/)
- [🔧 Chapitre Dépannage du manuel](/manuel-prod2perf/09-depannage/)
