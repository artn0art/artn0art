---
title: Prod2Perf
description: "De la production à la scène : pilote Ableton Live 12 et 13 au doigt sur iPad et iPhone, 100 % local (Wi-Fi ou câble USB-C)."
date: 2026-12-08
showBreadcrumbs: true
hideCTA: true
weight: 10
icon: "🎛️"
image: "/images/prod2perf-manuel/mixer.webp"
price: "Pas encore en vente"
status: "Mac V1 (1.0.8) · Répétition privée"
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
  .p2l-hero h2 .p2l-h2-sub { white-space: nowrap; font-size: clamp(1.05rem, 4.6vw, 1.7rem); }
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
  .p2l-video-jump {
    margin: -14px 0 24px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
  .p2l-btn--video {
    background: #0d1117;
    color: #5eead4 !important;
    border: 1px solid rgba(94, 234, 212, 0.45);
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.14);
  }
  .p2l-btn--video:hover {
    background: #111b22;
  }
  .p2l-btn--video-link {
    background: rgba(15, 23, 42, 0.06);
    color: #0f172a !important;
    border: 1px solid rgba(15, 23, 42, 0.16);
  }
  .p2l-shot {
    width: 100%;
    border-radius: 12px;
    border: 1px solid rgba(148, 163, 184, 0.25);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
    margin: 10px 0 28px;
  }
  .p2l-gallery {
    margin: 10px 0 28px;
    background: #0d1117;
    border: 1px solid rgba(94, 234, 212, 0.24);
    border-radius: 16px;
    padding: 14px;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22);
  }
  .p2l-gallery-stage {
    position: relative;
    border-radius: 10px;
    overflow: hidden;
    background: #05070a;
    cursor: zoom-in;
  }
  .p2l-gallery-stage img {
    width: 100%;
    max-height: 480px;
    object-fit: contain;
    display: block;
    margin: 0 auto;
    background: #05070a;
  }
  .p2l-gallery-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 38px;
    height: 38px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.24);
    background: rgba(13, 17, 23, 0.78);
    color: #f8fafc;
    font-size: 1.35rem;
    line-height: 1;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: background .12s ease;
  }
  .p2l-gallery-nav:hover { background: rgba(94, 234, 212, 0.92); color: #091314; }
  .p2l-gallery-nav--prev { left: 10px; }
  .p2l-gallery-nav--next { right: 10px; }
  .p2l-gallery-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 10px 4px 12px;
    color: #e2e8f0;
    font-size: 0.9rem;
  }
  .p2l-gallery-bar strong { color: #5eead4; }
  .p2l-gallery-hint { font-size: 0.78rem; color: #94a3b8; }
  .p2l-gallery-thumbs {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
    gap: 8px;
  }
  .p2l-thumb {
    appearance: none;
    border: 2px solid transparent;
    background: #141a23;
    border-radius: 9px;
    padding: 4px;
    cursor: pointer;
    text-align: left;
    color: #cbd5e1;
    transition: border-color .12s ease, transform .12s ease, background .12s ease;
  }
  .p2l-thumb:hover { border-color: rgba(94, 234, 212, 0.5); transform: translateY(-1px); }
  .p2l-thumb.is-active {
    border-color: #5eead4;
    background: rgba(94, 234, 212, 0.14);
    color: #ffffff;
  }
  .p2l-thumb img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: 6px;
    display: block;
    background: #05070a;
  }
  .p2l-thumb span {
    display: block;
    margin-top: 5px;
    font-size: 0.74rem;
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .p2l-lightbox {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(5, 8, 12, 0.94);
    display: none;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
    gap: 12px;
  }
  .p2l-lightbox.is-open { display: flex; }
  .p2l-lightbox img {
    max-width: 94vw;
    max-height: 82vh;
    object-fit: contain;
    border-radius: 10px;
    border: 1px solid rgba(94, 234, 212, 0.3);
  }
  .p2l-lightbox-caption {
    color: #e2e8f0;
    font-size: 0.95rem;
    text-align: center;
  }
  .p2l-lightbox-close {
    position: fixed;
    top: 16px;
    right: 18px;
    width: 40px;
    height: 40px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.28);
    background: rgba(15, 23, 42, 0.85);
    color: #fff;
    font-size: 1.25rem;
    cursor: pointer;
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
  .p2l-card h3 {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .p2l-ico {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    background: #14161b;
    color: #5eead4;
    border: 1px solid rgba(94, 234, 212, 0.35);
    flex-shrink: 0;
  }
  .p2l-ico svg {
    width: 17px;
    height: 17px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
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
  .p2l-demo-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    background: #101014;
    border-bottom: 1px solid #2a2a36;
    font-size: 0.8rem;
    color: #cbd5e1;
  }
  .p2l-demo-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 999px;
    background: rgba(94, 234, 212, 0.1);
    border: 1px solid rgba(94, 234, 212, 0.28);
    color: #e2e8f0;
    font-weight: 700;
  }
  .p2l-demo-iframe {
    width: 100%;
    height: 640px;
    border: 0;
    display: block;
    background: #0c0c0e;
  }
  @media (max-width: 640px) {
    .p2l-demo-iframe { height: 520px; }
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
  .p2l-feedback {
    background: linear-gradient(145deg, #0d1117 0%, #111b22 100%);
    color: #f1f5f9;
    border: 1px solid rgba(94, 234, 212, 0.28);
    border-radius: 16px;
    padding: 22px 22px 20px;
    margin: 24px 0 28px;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.18);
  }
  .p2l-feedback h3 {
    margin: 0 0 6px !important;
    color: #ffffff !important;
    font-size: 1.18rem;
  }
  .p2l-feedback-lead {
    margin: 0 0 16px;
    color: #cbd5e1;
    font-size: 0.92rem;
    line-height: 1.5;
  }
  .p2l-fb-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 10px;
    margin-bottom: 10px;
  }
  .p2l-fb-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .p2l-fb-field label {
    font-size: 0.78rem;
    font-weight: 700;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
  .p2l-fb-field select,
  .p2l-fb-field textarea {
    width: 100%;
    box-sizing: border-box;
    border-radius: 10px;
    border: 1px solid rgba(148, 163, 184, 0.28);
    background: #070b10;
    color: #f8fafc;
    font: inherit;
    font-size: 0.92rem;
    padding: 9px 11px;
  }
  .p2l-fb-field textarea {
    min-height: 92px;
    resize: vertical;
  }
  .p2l-fb-field select:focus,
  .p2l-fb-field textarea:focus {
    outline: none;
    border-color: #5eead4;
  }
  .p2l-fb-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    margin-top: 12px;
  }
  .p2l-fb-btn {
    border: 0;
    cursor: pointer;
    font-family: inherit;
  }
  .p2l-fb-note {
    margin: 10px 0 0;
    font-size: 0.8rem;
    color: #94a3b8;
  }
  .p2l-fb-status {
    font-size: 0.85rem;
    font-weight: 700;
    color: #5eead4;
    min-height: 1.2em;
  }
  .p2l-try-strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 10px;
    margin: 10px 0 14px;
  }
  .p2l-try-step {
    background: rgba(15, 118, 110, 0.08);
    border: 1px solid rgba(15, 118, 110, 0.24);
    border-radius: 10px;
    padding: 10px 12px;
    font-size: 0.88rem;
    line-height: 1.4;
  }
  .p2l-try-step strong {
    display: block;
    color: #0f766e;
    margin-bottom: 2px;
  }
  .p2l-cmp-wrap {
    overflow-x: auto;
    margin: 12px 0 28px;
    border-radius: 12px;
    border: 1px solid rgba(15, 23, 42, 0.14);
  }
  .p2l-cmp {
    width: 100%;
    min-width: 560px;
    border-collapse: collapse;
    font-size: 0.9rem;
  }
  .p2l-cmp th, .p2l-cmp td {
    padding: 10px 12px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.1);
    text-align: left;
  }
  .p2l-cmp thead th {
    background: #0d1117;
    color: #f8fafc;
    font-weight: 800;
  }
  .p2l-cmp thead th.is-hi {
    color: #5eead4;
  }
  .p2l-cmp td.is-hi {
    background: rgba(15, 118, 110, 0.08);
    font-weight: 700;
  }
  .p2l-cross-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
    margin: 12px 0 26px;
  }
  .p2l-cross-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 8px;
    padding: 14px 16px;
    border-radius: 12px;
    background: rgba(15, 23, 42, 0.04);
    border: 1px solid rgba(15, 23, 42, 0.14);
    text-decoration: none !important;
    color: inherit !important;
    transition: border-color .15s ease, transform .15s ease;
  }
  .p2l-cross-card:hover {
    border-color: #0f766e;
    transform: translateY(-1px);
  }
  .p2l-cross-tag {
    display: inline-block;
    font-size: 0.74rem;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 999px;
    background: rgba(15, 118, 110, 0.14);
    color: #0f766e;
    width: fit-content;
  }
  .p2l-videos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
    gap: 14px;
    margin: 14px 0 18px;
  }
  .p2l-video-card {
    background: #0d1117;
    border: 1px solid rgba(94, 234, 212, 0.22);
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.16);
  }
  .p2l-video-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 9 / 16;
    background: #000;
  }
  .p2l-video-frame iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }
  .p2l-video-caption {
    padding: 10px 12px 12px;
    font-size: 0.84rem;
    line-height: 1.38;
    color: #e2e8f0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
    justify-content: space-between;
  }
  .p2l-video-caption a {
    color: #5eead4 !important;
    font-weight: 700;
    font-size: 0.8rem;
    text-decoration: none !important;
  }
  .p2l-videos-cta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin: 0 0 28px;
    padding: 12px 16px;
    border-radius: 12px;
    background: rgba(15, 118, 110, 0.08);
    border: 1px solid rgba(15, 118, 110, 0.22);
    font-size: 0.9rem;
  }
  .p2l-videos-cta a {
    color: #0f766e !important;
    font-weight: 800;
    text-decoration: none !important;
  }
  .p2l-buy-bottom {
    margin: 28px 0 8px;
    padding: 24px 24px;
    border-radius: 16px;
    background: linear-gradient(145deg, #0d1117 0%, #111b22 60%, #0b2427 100%);
    color: #f1f5f9;
    border: 1px solid rgba(94, 234, 212, 0.25);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.2);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .p2l-buy-bottom h3 {
    margin: 0 0 4px !important;
    font-size: 1.2rem;
    color: #ffffff !important;
  }
  .p2l-buy-bottom p {
    margin: 0;
    font-size: 0.9rem;
    color: #cbd5e1;
  }
</style>

<div class="p2l-hero">
  <span class="p2l-badge">Mac V1 (1.0.8) · En préparation / Répétition privée</span>
  <h2>Pilote Ableton Live au doigt<br><span class="p2l-h2-sub">de la production à la scène.</span></h2>
  <p>
    Transforme ton <strong>iPad ou ton iPhone</strong> en console tactile pour <strong>Ableton Live 12 et Live 13</strong> : lance tes clips, règle tes faders, joue des accords et tiens ton set sur scène sans toucher la souris.<br>
    <strong>100 % local (Wi-Fi ou câble USB-C)</strong> · Mac requis (macOS 12+) · Zéro abonnement · Windows reste un chantier indépendant.
  </p>
  <div class="p2l-actions">
    <a class="p2l-btn p2l-btn--primary" href="/boutique/prod2perf-compat/">Vérifier ma compatibilité</a>
    <a class="p2l-btn p2l-btn--ghost" href="/manuel-prod2perf/">Manuel en ligne</a>
    <a class="p2l-btn p2l-btn--ghost" href="/prod2perf/en/">English</a>
  </div>
  <p class="p2l-meta">
    <strong>Vente suspendue</strong> le temps de stabiliser la version Mac V1 (1.0.8), en répétition privée (<a href="/downloads/version.json" style="color:#5eead4">manifeste technique</a>) · Sans ligne de commande pour l’utilisateur · <a href="/boutique/prod2perf-compat/#recuperer" style="color:#cbd5e1;text-decoration:underline">Retrouver ma licence</a>.
  </p>
</div>

<div class="p2l-gallery" id="apercu">
  <div class="p2l-gallery-stage" id="p2l-stage" title="Cliquer pour agrandir">
    <img id="p2l-main-img" src="/images/prod2perf-ipad.webp" alt="Split Screen iPad : Clips en haut, Arrangement en bas" />
    <button type="button" class="p2l-gallery-nav p2l-gallery-nav--prev" id="p2l-prev" aria-label="Vue précédente">‹</button>
    <button type="button" class="p2l-gallery-nav p2l-gallery-nav--next" id="p2l-next" aria-label="Vue suivante">›</button>
  </div>
  <div class="p2l-gallery-bar">
    <span id="p2l-caption"><strong>Split Screen</strong> — Clips en haut, Arrangement en bas sur iPad</span>
    <span class="p2l-gallery-hint">Clique sur une vignette ou sur l’image pour agrandir</span>
  </div>
  <div class="p2l-gallery-thumbs" id="p2l-thumbs" role="tablist" aria-label="Vues Prod2Perf">
    <button type="button" class="p2l-thumb is-active" data-src="/images/prod2perf-ipad.webp" data-title="Split Screen" data-desc="Clips en haut, Arrangement en bas sur iPad"><img src="/images/prod2perf-ipad.webp" alt="Split Screen" loading="lazy" /><span>Split Screen</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/clips.webp" data-title="Clips" data-desc="Grille Session tactile pour lancer clips et scènes"><img src="/images/prod2perf-manuel/clips.webp" alt="Clips" loading="lazy" /><span>Clips</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/arrange.webp" data-title="Arrangement" data-desc="Vraie timeline tactile : boucles, zoom et repères Locators"><img src="/images/prod2perf-manuel/arrange.webp" alt="Arrangement" loading="lazy" /><span>Arrangement</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/mixer.webp" data-title="Mixer" data-desc="Faders absolus/relatifs, Pan, Mute/Solo et Sends A–D"><img src="/images/prod2perf-manuel/mixer.webp" alt="Mixer" loading="lazy" /><span>Mixer</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/device.webp" data-title="Devices &amp; FX" data-desc="Contrôle tactile des effets et instruments Live"><img src="/images/prod2perf-manuel/device.webp" alt="Devices" loading="lazy" /><span>Devices &amp; FX</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/keys.webp" data-title="Keys &amp; Pads" data-desc="Clavier, gammes verrouillées et Drum Pads"><img src="/images/prod2perf-manuel/keys.webp" alt="Keys" loading="lazy" /><span>Keys &amp; Pads</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/studio-stock-ipad.webp" data-title="Studio &amp; XY" data-desc="Surfaces sur mesure et pavé XY 4 balles"><img src="/images/prod2perf-manuel/studio-stock-ipad.webp" alt="Studio XY" loading="lazy" /><span>Studio &amp; XY</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/prompt.webp" data-title="Prompteur" data-desc="Tops de scène et coms In-Ears en grand format"><img src="/images/prod2perf-manuel/prompt.webp" alt="Prompteur" loading="lazy" /><span>Prompteur</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/clip-editor-notes.webp" data-title="Piano Roll" data-desc="Édition de notes MIDI directement au doigt"><img src="/images/prod2perf-manuel/clip-editor-notes.webp" alt="Piano Roll" loading="lazy" /><span>Piano Roll</span></button>
    <button type="button" class="p2l-thumb" data-src="/images/prod2perf-manuel/iphone-perf.webp" data-title="Mode Perf" data-desc="Cockpit scène épuré sur iPhone &amp; iPad"><img src="/images/prod2perf-manuel/iphone-perf.webp" alt="Mode Perf" loading="lazy" /><span>Mode Perf</span></button>
  </div>
</div>

<div class="p2l-lightbox" id="p2l-lightbox" role="dialog" aria-modal="true" aria-label="Aperçu plein écran">
  <button type="button" class="p2l-lightbox-close" id="p2l-lb-close" aria-label="Fermer">✕</button>
  <button type="button" class="p2l-gallery-nav p2l-gallery-nav--prev" id="p2l-lb-prev" aria-label="Vue précédente">‹</button>
  <img id="p2l-lb-img" src="" alt="" />
  <div class="p2l-lightbox-caption" id="p2l-lb-caption"></div>
  <button type="button" class="p2l-gallery-nav p2l-gallery-nav--next" id="p2l-lb-next" aria-label="Vue suivante">›</button>
</div>

<script>
(function () {
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('#p2l-thumbs .p2l-thumb'));
  if (!thumbs.length) return;
  var mainImg = document.getElementById('p2l-main-img');
  var caption = document.getElementById('p2l-caption');
  var lb = document.getElementById('p2l-lightbox');
  var lbImg = document.getElementById('p2l-lb-img');
  var lbCap = document.getElementById('p2l-lb-caption');
  var idx = 0;

  function show(i) {
    idx = (i + thumbs.length) % thumbs.length;
    var btn = thumbs[idx];
    var src = btn.getAttribute('data-src');
    var title = btn.getAttribute('data-title');
    var desc = btn.getAttribute('data-desc');
    mainImg.src = src;
    mainImg.alt = title + ' — ' + desc;
    caption.innerHTML = '<strong>' + title + '</strong> — ' + desc;
    lbImg.src = src;
    lbImg.alt = mainImg.alt;
    lbCap.textContent = title + ' — ' + desc;
    thumbs.forEach(function (t, k) { t.classList.toggle('is-active', k === idx); });
  }

  thumbs.forEach(function (btn, k) {
    btn.addEventListener('click', function () { show(k); });
  });
  document.getElementById('p2l-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  document.getElementById('p2l-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  document.getElementById('p2l-lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  document.getElementById('p2l-lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });

  mainImg.addEventListener('click', function () { lb.classList.add('is-open'); });
  document.getElementById('p2l-lb-close').addEventListener('click', function () { lb.classList.remove('is-open'); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.classList.remove('is-open'); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') lb.classList.remove('is-open');
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
</script>

## Essayer la démo interactive dans le navigateur (30 s) {#demo}

<div class="p2l-try-strip">
  <div class="p2l-try-step"><strong>1. Lance un son (5 s)</strong>Touche <em>🔊 Son</em> puis déclenche un clip Batterie ou Basse.</div>
  <div class="p2l-try-step"><strong>2. Mixe en direct (10 s)</strong>Passe en mode <em>⚡ Perf</em>, glisse les faders ou le pavé <em>XY 4 balles</em>.</div>
  <div class="p2l-try-step"><strong>3. Compose au doigt (15 s)</strong>Ouvre un clip (✎) ou déplace tes blocs dans la vue <em>Arrangement</em>.</div>
</div>

<div class="p2l-demo-wrap">
  <div class="p2l-demo-head">
    <span class="p2l-demo-chip">4 pistes audio autonomes</span>
    <span class="p2l-demo-chip">Aucune installation requise</span>
    <span class="p2l-demo-chip">Idéal pour découvrir Prod2Perf</span>
  </div>
  <iframe class="p2l-demo-iframe" src="/prod2perf-demo/?embed=1" title="Démo interactive Prod2Perf dans le navigateur" loading="lazy"></iframe>
  <div class="p2l-demo-bar">
    <span>Tu as un Mac + Live 12/13 ? <a href="/boutique/prod2perf-compat/">Vérifie ta compatibilité en 4 clics →</a></span>
    <a href="/prod2perf-demo/" target="_blank" rel="noopener">Ouvrir la démo en plein écran ↗</a>
  </div>
</div>

## Voir Prod2Perf en action (vidéos YouTube) {#videos}

<div class="p2l-videos-grid">
  <div class="p2l-video-card">
    <div class="p2l-video-frame">
      <iframe src="https://www.youtube-nocookie.com/embed/rZWSeq8BgNw" title="4 fonctions uniques de Prod2Perf pour Ableton Live 12 & 13" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    <div class="p2l-video-caption">
      <span>4 fonctions uniques pour Ableton Live 12 &amp; 13</span>
      <a href="https://www.youtube.com/shorts/rZWSeq8BgNw" target="_blank" rel="noopener">Voir sur YouTube ↗</a>
    </div>
  </div>
  <div class="p2l-video-card">
    <div class="p2l-video-frame">
      <iframe src="https://www.youtube-nocookie.com/embed/fcYjnG5GADI" title="4 gestes pour piloter tout Ableton Live au doigt" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    <div class="p2l-video-caption">
      <span>4 gestes pour piloter tout Ableton Live au doigt</span>
      <a href="https://www.youtube.com/shorts/fcYjnG5GADI" target="_blank" rel="noopener">Voir sur YouTube ↗</a>
    </div>
  </div>
  <div class="p2l-video-card">
    <div class="p2l-video-frame">
      <iframe src="https://www.youtube-nocookie.com/embed/JPKouCcN7UA" title="Connecte ton iPad à Ableton Live en 30 secondes (sans App Store)" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    <div class="p2l-video-caption">
      <span>Connecte ton iPad à Ableton Live en 30 secondes</span>
      <a href="https://www.youtube.com/shorts/JPKouCcN7UA" target="_blank" rel="noopener">Voir sur YouTube ↗</a>
    </div>
  </div>
  <div class="p2l-video-card">
    <div class="p2l-video-frame">
      <iframe src="https://www.youtube-nocookie.com/embed/WN9TWDunrZE" title="iPad déconnecté d’Ableton Live ? 4 réflexes en 30 secondes" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    <div class="p2l-video-caption">
      <span>iPad déconnecté d’Ableton Live ? 4 réflexes</span>
      <a href="https://www.youtube.com/shorts/WN9TWDunrZE" target="_blank" rel="noopener">Voir sur YouTube ↗</a>
    </div>
  </div>
  <div class="p2l-video-card">
    <div class="p2l-video-frame">
      <iframe src="https://www.youtube-nocookie.com/embed/ET7DDjICSz0" title="Prod2Perf — Ableton Live, iPad, finger drumming et arrangement au doigt" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
    <div class="p2l-video-caption">
      <span>Finger drumming &amp; arrangement au doigt sur iPad</span>
      <a href="https://www.youtube.com/shorts/ET7DDjICSz0" target="_blank" rel="noopener">Voir sur YouTube ↗</a>
    </div>
  </div>
</div>

<div class="p2l-videos-cta">
  <span>Toutes les démos et tutos courts sont disponibles sur la chaîne YouTube.</span>
  <a href="https://www.youtube.com/channel/UC4OWp2pg_20HJYxIcX4W64A" target="_blank" rel="noopener">▶ Ouvrir la chaîne YouTube ↗</a>
</div>

## Pensé pour créer et jouer sans toucher la souris

<div class="p2l-grid">
  <div class="p2l-card">
    <h3><span class="p2l-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span><span>Mode Prod &amp; Mode Perf</span></h3>
    <p>Split Screen libre (1 à 4 volets), 3 Workspaces personnalisables, Mode Sombre / Clair et verrouillage scène en mode Perf pour limiter les fausses manipulations.</p>
  </div>
  <div class="p2l-card">
    <h3><span class="p2l-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 8l6 4-6 4Z" fill="currentColor"/></svg></span><span>Grille Clips &amp; Barre de progression</span></h3>
    <p>Lance tes clips et scènes du bout du doigt. Une fine barre sous chaque piste suit la lecture en temps réel sans gêner la lisibilité des noms.</p>
  </div>
  <div class="p2l-card">
    <h3><span class="p2l-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 3v18M3 6h3m6 0h9M3 12h3m6 0h5M12 18h8" stroke-width="2.4"/></svg></span><span>Vraie vue Arrangement</span></h3>
    <p>Timeline tactile fluide : déplacer et étirer des clips, zoom 2 doigts, pistes Groupes pliables et repères instantanés.</p>
  </div>
  <div class="p2l-card">
    <h3><span class="p2l-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 3v3m0 4v11M12 3v11m0 4v3M19 3v5m0 4v9M2.5 8h5m2 8h5m2-6h5" stroke-width="2.2"/></svg></span><span>Mixer, Devices &amp; Browser</span></h3>
    <p>Faders absolus/relatifs, Pan, Sends A–D, contrôle des effets Live, Piano Roll / Drum Pad et parcours complet de ta bibliothèque Ableton Live.</p>
  </div>
  <div class="p2l-card">
    <h3><span class="p2l-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 19a10 10 0 1 1 16 0M12 12l4-5"/><circle cx="12" cy="12" r="5.6"/></svg></span><span>Keys, Pads &amp; Studio XY</span></h3>
    <p>Clavier à gammes verrouillées, pads de batterie, pavé XY 4 balles et surfaces de contrôle sur mesure pour tes synthés et racks.</p>
  </div>
  <div class="p2l-card">
    <h3><span class="p2l-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="1.875" y="2.625" width="20.25" height="14.25" rx="2.25" stroke-width="2.25"/><path d="M6.75 7.5h10.5M6.75 12h6.75M12 17.25V21M7.5 21h9" stroke-width="2.25"/></svg></span><span>100 % local &amp; sans Terminal</span></h3>
    <p>Aucune app sur l’App Store, aucun cloud : ton Mac héberge l’interface sur ton Wi-Fi local ou ton câble USB-C, avec activation hors-ligne en 1 clic.</p>
  </div>
</div>

## Installation en 4 étapes (zéro Terminal)

<div class="p2l-steps">
  <div class="p2l-step">
    <strong>1. Vérifie ton Mac et installe Prod2Perf</strong>
    <p>Prod2Perf n’est pas encore en vente. En attendant, utilise l’<a href="/boutique/prod2perf-compat/">assistant de compatibilité en 4 clics</a> (macOS 12+ et Live 12/13 requis). La nouvelle version Mac V1 (<code>1.0.8</code>) est en répétition privée avant mise en ligne publique (voir <a href="/downloads/version.json"><code>version.json</code></a>). Le paquet s’appelle <code>Prod2Perf-v1.0.8-Installer.pkg</code>.</p>
  </div>
  <div class="p2l-step">
    <strong>2. Active la surface dans Ableton Live</strong>
    <p>Ouvre Ableton Live 12 ou 13 → <em>Réglages → Link, Tempo &amp; MIDI → Surface de contrôle</em> → sélectionne <strong>Prod2Perf</strong> dans une seule version de Live à la fois. Si Live est ouvert et que Play ne répond pas, c’est souvent cette étape.</p>
  </div>
  <div class="p2l-step">
    <strong>3. Active ta licence, puis joue sur le Mac</strong>
    <p>Dans Prod2Perf sur ton Mac, importe le fichier <code>Prod2Perf-Licence-….txt</code> reçu par e-mail séparé (ou colle ta clé <code>P2P1-…</code>) et clique sur <strong>Activer ma licence</strong>. N’invente jamais de clé. Ensuite : <strong>Play</strong>, puis un fader si le Set n’a pas de clip. Live d’essai peut jouer, pas enregistrer.</p>
    <p>Pour la leçon, choisis <strong>Options → Afficher la leçon Live</strong> dans l’application Mac. Si Live peut enregistrer, enregistre d’abord ; avec Live d’essai, ouvre quand même la copie.</p>
  </div>
  <div class="p2l-step">
    <strong>4. Connecte ensuite la tablette</strong>
    <p>Choisis <strong>Connexion → Afficher PIN et QR · 30 s</strong> et scanne le QR code depuis ton iPad ou iPhone sur le même réseau (ou en USB-C). Le manuel pas à pas est sur <a href="/manuel-prod2perf/02-installer/">Installer et réussir sa première connexion</a>.</p>
  </div>
</div>

## Compatibilité & Questions fréquentes

<div class="p2l-faq">
  <details>
    <summary>Quels Mac, tablettes et versions d’Ableton Live sont compatibles ?</summary>
    <p><strong>Périmètre prévu pour la V1 Mac (en cours de qualification) :</strong><br>• <strong>Ordinateur hôte :</strong> Mac sous <strong>macOS 12 ou plus récent</strong> (Apple Silicon M1–M4 et Intel). <em>Windows reste un chantier indépendant, non inclus dans la V1 Mac.</em><br>• <strong>Ableton Live :</strong> <strong>Live 12</strong> et <strong>Live 13 Beta (expérimental)</strong>, une seule version ouverte à la fois <em>(Live 11 et versions antérieures non supportés)</em>. <em>Note : les 2 Sets de leçons d’exemple (<code>.als</code>, facultatifs) exigent Live 12.4.17+ ; le pilotage de tes propres Sets fonctionne dès Live 12.0.</em><br>• <strong>Écrans :</strong> <strong>iPad et iPhone (iOS / iPadOS 15+)</strong> via Safari en Wi‑Fi local ou câble USB‑C, et navigateur du Mac.<br><a href="/boutique/prod2perf-compat/">→ Tester ma configuration en 4 clics</a></p>
  </details>
  <details>
    <summary>Que faire si macOS bloque l’installation ?</summary>
    <p>L’installateur V1 actuel n’est pas encore signé Apple Developer. Si tu as vérifié sa provenance sur ton espace d’achat ou sur <code>artn0art.com</code>, consulte les <a href="https://support.apple.com/fr-fr/102445">instructions d’Apple</a> pour autoriser « Ouvrir quand même » dans <em>Réglages Système → Confidentialité et sécurité</em>. Si macOS indique que le fichier est endommagé ou malveillant, arrête l’installation et contacte le support.<br>Si tu utilises la <strong>Télécommande Mac</strong> (<code>⌘S</code>, raccourcis clavier), macOS demandera aussi l’autorisation <em>Accessibilité / Automatisation</em> (optionnel, inutile pour piloter Ableton Live).</p>
  </details>
  <details>
    <summary>Où retrouver ma clé de licence ou mon téléchargement ?</summary>
    <p>Si tu as acheté Prod2Perf avant la suspension de la vente, tu as reçu deux éléments distincts : le reçu Gumroad (avec ton accès au téléchargement) et ta licence nominative <code>P2P1-…</code> accompagnée d’un fichier <code>.txt</code> importable sans Terminal. Vérifie d’abord tes indésirables (expéditeur <code>licence@artn0art.com</code>) puis consulte notre <a href="/boutique/prod2perf-compat/#recuperer">guide pas à pas de récupération</a> ou écris à <a href="mailto:artn0art@proton.me">artn0art@proton.me</a> avec ton e-mail d’achat (sans jamais envoyer ta clé ni ton PIN).</p>
  </details>
  <details>
    <summary>La tablette ou Live ne répond pas. Que vérifier ?</summary>
    <p>Sur le Mac, ouvre Prod2Perf et vérifie que Live est connecté. Si plusieurs versions de Live sont installées, désactive la surface Prod2Perf dans l’autre version et ne la garde active que dans celle utilisée. Si seul l’iPad/iPhone est déconnecté, vérifie qu’il est sur le même Wi‑Fi que le Mac (ou relié en USB‑C) et scanne à nouveau le QR code. Consulte le <a href="/manuel-prod2perf/09-depannage/">chapitre Dépannage du manuel</a>.</p>
  </details>
  <details>
    <summary>Est-ce que Prod2Perf a besoin d’Internet sur scène ?</summary>
    <p><strong>Jamais.</strong> Une fois ta licence activée sur ton Mac, la vérification est 100 % locale. Tous tes iPads/iPhones connectés à ce Mac en Wi‑Fi local (même sans Internet, en Mode Avion + Wi‑Fi ON) ou par câble USB‑C fonctionnent hors ligne.</p>
  </details>
  <details>
    <summary>Comment signaler un bug ou consulter le manuel complet ?</summary>
    <p>Le manuel unifié est disponible en ligne sur <a href="/manuel-prod2perf/">/manuel-prod2perf/</a>. Pour signaler un souci : touche le voyant <strong>Connexion</strong> → <strong>Diagnostic liaison / Copier diagnostic</strong> et écris à <a href="mailto:artn0art@proton.me?subject=Prod2Perf%20—%20Support">artn0art@proton.me</a> sans joindre ta clé de licence ni ton PIN.</p>
  </details>
  <details>
    <summary>Et la suite après la V1 Mac ?</summary>
    <p>Les retours de la qualification Mac V1 (1.0.8) préparent les évolutions futures (instruments additionnels Live 13, personnalisation avancée). Le portage Windows reste un chantier technique séparé, sans calendrier annoncé ni inclus dans la licence V1 Mac.</p>
  </details>
</div>

## Prod2Perf vs contrôleur matériel & apps tactiles

<div class="p2l-cmp-wrap">
  <table class="p2l-cmp">
    <thead>
      <tr>
        <th>Critère</th>
        <th class="is-hi">Prod2Perf (artn0art)</th>
        <th>Contrôleur matériel</th>
        <th>Apps iPad classiques</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Prix</strong></td>
        <td class="is-hi">Paiement unique prévu, sans abonnement</td>
        <td>200 € – 1 800 €</td>
        <td>Achat unique ou abonnement</td>
      </tr>
      <tr>
        <td><strong>Écrans compatibles (Mac V1)</strong></td>
        <td class="is-hi">iPad &amp; iPhone (iOS 15+) + navigateur Mac</td>
        <td>1 seul matériel dédié</td>
        <td>Souvent iOS récent seul</td>
      </tr>
      <tr>
        <td><strong>Scène hors-ligne</strong></td>
        <td class="is-hi">100 % local (Wi‑Fi / USB‑C, zéro cloud)</td>
        <td>100 % local (USB)</td>
        <td>Variable</td>
      </tr>
      <tr>
        <td><strong>Vraie vue Arrangement + Clips</strong></td>
        <td class="is-hi">Oui (timeline tactile + grille Session)</td>
        <td>Rare / écran étroit</td>
        <td>Souvent Session uniquement</td>
      </tr>
      <tr>
        <td><strong>Ableton Live 12 &amp; 13</strong></td>
        <td class="is-hi">Natif (Remote Script + pont macOS dédié)</td>
        <td>Oui</td>
        <td>Dépend des mises à jour</td>
      </tr>
    </tbody>
  </table>
</div>

## Complète ton setup Ableton Live (M4L & Tellurack)

<div class="p2l-cross-grid">
  <a class="p2l-cross-card" href="/boutique/smooth-automator-pro/">
    <span class="p2l-cross-tag">Gratuit · 0 €+ (prix libre)</span>
    <strong>Smooth Automator Pro</strong>
    <span style="font-size:0.86rem;opacity:0.85">Teste gratuitement l’approche artn0art : lissage fluide d’automations &amp; macros dans Live 12 &amp; 13.</span>
  </a>
  <a class="p2l-cross-card" href="/boutique/tellurack/">
    <span class="p2l-cross-tag">Bientôt · Live 12 &amp; 13 · 29 presets</span>
    <strong>Tellurack — Basses 3 bandes</strong>
    <span style="font-size:0.86rem;opacity:0.85">Basses façon Rumble 100 % Ableton natif + contrôleur M4L XY, pilotable au doigt depuis Prod2Perf.</span>
  </a>
  <a class="p2l-cross-card" href="/boutique/patchs-max/">
    <span class="p2l-cross-tag">6 devices · 1 gratuit, 5 bientôt</span>
    <strong>Collection Max for Live</strong>
    <span style="font-size:0.86rem;opacity:0.85">Push 3 Harmonic &amp; Finger Drumming, Mastering Check, Joker, Chant Companion…</span>
  </a>
</div>

<section class="p2l-feedback" id="retours-v2" aria-labelledby="p2l-fb-title">
  <h3 id="p2l-fb-title">💡 Proposer une idée ou un retour d’usage</h3>
  <p class="p2l-feedback-lead">Prod2Perf évolue avec tes besoins sur scène et en studio. Envoie une suggestion, un besoin de contrôleur ou un retour d’usage en 30 secondes.</p>
  <form id="p2lFeedbackForm" novalidate>
    <div class="p2l-fb-grid">
      <div class="p2l-fb-field">
        <label for="p2lFbType">Type de retour</label>
        <select id="p2lFbType">
          <option value="Idée / fonctionnalité">✨ Idée / fonctionnalité</option>
          <option value="Instrument ou contrôleur souhaité">🎛️ Instrument / contrôleur souhaité</option>
          <option value="Retour d’usage scène / studio">🎤 Retour d’usage scène / studio</option>
          <option value="Bug ou friction">🐛 Bug ou friction</option>
        </select>
      </div>
      <div class="p2l-fb-field">
        <label for="p2lFbLive">Ableton Live</label>
        <select id="p2lFbLive">
          <option value="Ableton Live 12">Ableton Live 12</option>
          <option value="Ableton Live 13">Ableton Live 13</option>
          <option value="Live 11 ou autre">Live 11 ou autre</option>
          <option value="Pas encore installé">Pas encore installé</option>
        </select>
      </div>
      <div class="p2l-fb-field">
        <label for="p2lFbDevice">Écran utilisé</label>
        <select id="p2lFbDevice">
          <option value="iPad">iPad</option>
          <option value="iPhone">iPhone</option>
          <option value="Navigateur Mac">Navigateur Mac</option>
          <option value="Autre">Autre</option>
        </select>
      </div>
    </div>
    <div class="p2l-fb-field">
      <label for="p2lFbMsg">Ton idée, besoin ou retour</label>
      <textarea id="p2lFbMsg" placeholder="Ex : j’aimerais un module dédié pour…, en live sur scène il me manque…, j’ai remarqué que…" required></textarea>
    </div>
    <div class="p2l-fb-actions">
      <button type="submit" class="p2l-btn p2l-btn--primary p2l-fb-btn">✉️ Envoyer par email</button>
      <button type="button" id="p2lFbCopy" class="p2l-btn p2l-btn--ghost p2l-fb-btn">📋 Copier pour webmail</button>
      <span id="p2lFbStatus" class="p2l-fb-status" role="status" aria-live="polite"></span>
    </div>
    <p class="p2l-fb-note">Zéro compte, zéro tracker : le formulaire prépare ton message vers <a href="mailto:artn0art@proton.me" style="color:#5eead4">artn0art@proton.me</a> (ne colle jamais ta clé de licence ni de PIN).</p>
  </form>
</section>

<script>
(function () {
  var form = document.getElementById('p2lFeedbackForm');
  var copyBtn = document.getElementById('p2lFbCopy');
  var statusEl = document.getElementById('p2lFbStatus');
  if (!form) return;

  function buildPayload() {
    var type = (document.getElementById('p2lFbType') || {}).value || 'Retour';
    var live = (document.getElementById('p2lFbLive') || {}).value || '';
    var dev = (document.getElementById('p2lFbDevice') || {}).value || '';
    var msg = ((document.getElementById('p2lFbMsg') || {}).value || '').trim();
    var subject = '[Prod2Perf · Retour] ' + type;
    var body = [
      'Type : ' + type,
      'Ableton Live : ' + live,
      'Écran : ' + dev,
      'Page : https://artn0art.com/boutique/prod2perf/',
      '',
      'Retour / Idée :',
      msg || '(à compléter)'
    ].join('\n');
    return { subject: subject, body: body, msg: msg };
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var p = buildPayload();
    if (!p.msg) {
      statusEl.textContent = 'Écris quelques mots avant d’envoyer.';
      var ta = document.getElementById('p2lFbMsg');
      if (ta) ta.focus();
      return;
    }
    var mailto = 'mailto:artn0art@proton.me?subject=' + encodeURIComponent(p.subject) + '&body=' + encodeURIComponent(p.body);
    window.location.href = mailto;
    statusEl.textContent = 'Brouillon email prêt vers artn0art@proton.me.';
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var p = buildPayload();
      if (!p.msg) {
        statusEl.textContent = 'Écris quelques mots avant de copier.';
        var ta = document.getElementById('p2lFbMsg');
        if (ta) ta.focus();
        return;
      }
      var full = 'À : artn0art@proton.me\nObjet : ' + p.subject + '\n\n' + p.body;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(full).then(function () {
          statusEl.textContent = '✓ Copié ! Colle-le dans un mail vers artn0art@proton.me.';
        }).catch(function () {
          statusEl.textContent = 'Copie bloquée par le navigateur — utilise le bouton Envoyer par email.';
        });
      } else {
        statusEl.textContent = 'Utilise le bouton Envoyer par email.';
      }
    });
  }
})();
</script>

<div class="p2l-buy-bottom">
  <div>
    <h3>Prêt à passer au tactile ?</h3>
    <p>Mac V1 (1.0.8) en préparation · <strong>Pas encore en vente</strong> · La démo est ouverte à tous.</p>
  </div>
  <div class="p2l-actions">
    <a class="p2l-btn p2l-btn--ghost" href="/boutique/prod2perf-compat/">✓ Compatibilité &amp; Licence</a>
    <a class="p2l-btn p2l-btn--ghost" href="/manuel-prod2perf/">📖 Manuel en ligne</a>
    <a class="p2l-btn p2l-btn--primary" href="/prod2perf-demo/" target="_blank" rel="noopener">🎛️ Démo navigateur</a>
    <a class="p2l-btn p2l-btn--ghost" href="/downloads/version.json">📋 Version V1 (1.0.8)</a>
  </div>
</div>

<div class="p2l-sticky-bar" id="p2lStickyBar" aria-label="Accès rapide Prod2Perf">
  <div class="p2l-sticky-bar__info">
    <strong>Prod2Perf Mac V1 (1.0.8)</strong> · <span>Pas encore en vente</span>
  </div>
  <div class="p2l-sticky-bar__actions">
    <a class="p2l-sticky-bar__btn p2l-sticky-bar__btn--ghost" href="/boutique/prod2perf-compat/">Compatibilité</a>
    <a class="p2l-sticky-bar__btn p2l-sticky-bar__btn--primary" href="/prod2perf-demo/" target="_blank" rel="noopener">Essayer la démo</a>
  </div>
</div>

<script>
(function () {
  var bar = document.getElementById('p2lStickyBar');
  var hero = document.querySelector('.p2l-hero');
  var bottom = document.querySelector('.p2l-buy-bottom');
  if (!bar || !hero) return;
  var heroVisible = true;
  var bottomVisible = false;
  function update() {
    bar.classList.toggle('is-visible', !heroVisible && !bottomVisible);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.target === hero) heroVisible = e.isIntersecting;
        if (e.target === bottom) bottomVisible = e.isIntersecting;
      });
      update();
    }, { threshold: 0.1 });
    io.observe(hero);
    if (bottom) io.observe(bottom);
  }
})();
</script>
