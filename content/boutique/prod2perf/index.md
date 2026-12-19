---
title: Prod2Perf
description: "De la production à la scène : console tactile 100 % locale pour Ableton Live 12 et Live 13 (bêta) sur iPad, iPhone et navigateur."
date: 2026-12-08
showBreadcrumbs: true
hideCTA: true
weight: 10
icon: "🎛️"
image: "/images/prod2perf-manuel/mixer.webp"
price: "Dès 9 € (Early Bird · au lieu de 15 €)"
status: "Accès anticipé · V1.0.7"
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
  <span class="p2l-badge">Accès anticipé · V1.0.7</span>
  <h2>Pilote Ableton Live au doigt<br><span class="p2l-h2-sub">de la production à la scène.</span></h2>
  <p>
    Console tactile 100 % locale pour Ableton Live 12 et Live 13 (bêta) sur iPad, iPhone et Mac.<br>Mac requis · Installateur non signé · Clé envoyée manuellement par e-mail après achat.
  </p>
  <div class="p2l-actions">
    <a class="p2l-btn p2l-btn--primary" href="https://artn0art.gumroad.com/l/prod2perf" target="_blank" rel="noopener">🛒 Early Bird — dès 9 €</a>
    <a class="p2l-btn p2l-btn--ghost" href="#demo">🎛️ Essayer la démo (30 s)</a>
    <a class="p2l-btn p2l-btn--ghost" href="/prod2perf/en/">🇬🇧 English</a>
  </div>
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

## Essaie Prod2Perf en direct (multipiste 4 pistes) {#demo}

<div class="p2l-try-strip">
  <div class="p2l-try-step"><strong>1. Lance le son (5 s)</strong>Clique sur <em>🔊 Son</em> puis tape un clip Drums ou Bass.</div>
  <div class="p2l-try-step"><strong>2. Manipule en live (10 s)</strong>Bascule en <em>⚡ Perf</em>, bouge les faders ou le pavé <em>XY 4 balles</em>.</div>
  <div class="p2l-try-step"><strong>3. Édite au doigt (15 s)</strong>Ouvre un clip (✎) ou allonge un bloc dans la vue <em>Arrangement</em>.</div>
</div>

<div class="p2l-demo-wrap">
  <div class="p2l-demo-head">
    <span class="p2l-demo-chip">🎵 4 pistes live · Drums, Bass, Chords, Lead</span>
    <span class="p2l-demo-chip">🧩 Clips : créer · effacer · éditer les notes</span>
    <span class="p2l-demo-chip">🎼 Arrangement : créer · déplacer · allonger · effacer</span>
    <span class="p2l-demo-chip">🎚️ Mixer · EQ Eight · XY 4 balles</span>
  </div>
  <iframe class="p2l-demo-iframe" src="/prod2perf-demo/?embed=1" title="Démo interactive multipiste 4 pistes Prod2Perf" loading="lazy"></iframe>
  <div class="p2l-demo-bar">
    <span>Clique sur <strong>🔊 Son</strong> (ou lance un clip) pour manipuler le multipiste en direct : édite les notes (✎), crée/efface des clips et allonge-les dans l’Arrangement.</span>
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

## 7 atouts pensés pour créer et jouer sans toucher la souris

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
    <h3>Progression des clips en vue Session</h3>
    <p>Une fine barre sous le nom de chaque piste indique où en est le clip en lecture. Les cases restent libres pour lire les noms et lancer les clips. Tu peux masquer la barre dans les Préférences.</p>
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
    <p>Télécharge et ouvre <a href="/downloads/Prod2Perf-v1.0.7-Installer.pkg?v=60d5590c" download><code>Prod2Perf-v1.0.7-Installer.pkg</code></a>. Cet installateur non signé installe l’app, la surface de contrôle et le pont local. Ouvre Prod2Perf dans Applications. Le menu <strong>Options</strong> permet de choisir ta bibliothèque Live, de réparer le pont et de copier le diagnostic. Si Live était ouvert, redémarre-le après installation.</p>
  </div>
  <div class="p2l-step">
    <strong>2. Active la surface dans Ableton Live</strong>
    <p>Ouvre Ableton Live → <em>Réglages → Link, Tempo &amp; MIDI → Surface de contrôle</em> → sélectionne <strong>Prod2Perf</strong> dans une seule version de Live à la fois.</p>
  </div>
  <div class="p2l-step">
    <strong>3. Active la licence sur le Mac et connecte ta tablette</strong>
    <p>Sur le Mac, ouvre Prod2Perf et colle ta clé <code>P2P1-…</code> ou importe ton fichier .txt dans Préférences. Clique sur <strong>Activer ma licence</strong> puis choisis <strong>Connexion → Afficher PIN et QR · 30 s</strong>. Scanne le QR depuis la tablette sur le même réseau. Pour invalider un ancien lien, régénère le PIN puis reconnecte les tablettes. L’activation fonctionne hors ligne. Garde le QR code privé.</p>
    <p>Pour suivre la leçon dans Live, choisis <strong>Options → Afficher la leçon Live</strong> dans l’application Mac. Enregistre ton Set avant d’ouvrir la copie sélectionnée dans le Finder. Six pages sont disponibles en français et en anglais.</p>
  </div>
</div>

## Compatibilité & Questions fréquentes

<div class="p2l-faq">
  <details>
    <summary>Quels Mac, tablettes et versions d’Ableton Live sont compatibles ?</summary>
    <p><strong>Mac :</strong> macOS 12 ou plus récent, binaire natif Universal (Intel et Apple Silicon M1/M2/M3/M4).<br><strong>Ableton Live :</strong> Live 12 et Live 13 (bêta) <em>(Live 11 non pris en charge en V1)</em>.<br><strong>Écrans recommandés (V1) :</strong> iPad / iPhone <strong>iPadOS / iOS 15+</strong> (Safari plein écran, Wi‑Fi &amp; USB‑C), navigateur Mac, et <strong>Android 10+ en Wi‑Fi via QR Code</strong> <em>(Best Effort V1 ; anciens iPads iOS 10–14 non garantis en temps réel ; Android USB hors V1 ; Windows prévu en V3)</em>.</p>
  </details>
  <details>
    <summary>Que faire si macOS bloque l’installation ?</summary>
    <p>Le paquet V1.0.7 est non signé et non notarisé. Télécharge-le ici ou depuis ton achat Gumroad. Après une tentative d’ouverture, si tu as vérifié la provenance du fichier, consulte les <a href="https://support.apple.com/fr-fr/102445">instructions d’Apple</a> pour « Ouvrir quand même » dans Réglages Système → Confidentialité et sécurité. Si macOS indique que le fichier est endommagé ou malveillant, arrête l’installation et contacte le support.<br>Si tu utilises la <strong>Télécommande Mac</strong> (<code>⌘S</code>, raccourcis clavier), macOS demandera aussi l’autorisation <em>Accessibilité / Automatisation</em> (optionnel, inutile pour piloter Ableton Live).</p>
  </details>
  <details>
    <summary>Où est ma clé après le paiement ?</summary>
    <p>Le téléchargement de l’installateur est libre. L’achat sur Gumroad donne droit à une clé personnelle envoyée manuellement, séparément du reçu, à l’adresse de ta commande. Vérifie les indésirables. Si la clé manque, écris à <a href="mailto:artn0art@proton.me">artn0art@proton.me</a> avec ta référence de commande, sans envoyer de clé ni de PIN.</p>
  </details>
  <details>
    <summary>La tablette ou Live ne répond pas. Que vérifier ?</summary>
    <p>Sur le Mac, ouvre Prod2Perf et vérifie que Live est connecté. Si le port 9877 est occupé, désactive la surface Prod2Perf dans l’autre version de Live et réactive-la dans celle que tu utilises. Si seul l’écran distant est déconnecté, rejoins le même Wi-Fi que le Mac et scanne à nouveau son QR code. Sur Android, utilise le Wi-Fi.</p>
  </details>
  <details>
    <summary>Est-ce que Prod2Perf a besoin d’Internet sur scène ?</summary>
    <p><strong>Jamais.</strong> Ta clé nominative <code>P2P1-…</code> est envoyée par email après achat sur Gumroad. Une fois collée sur ton Mac, tout est vérifié localement. Tous tes iPads/iPhones/tablettes Wi‑Fi connectés à ce Mac héritent automatiquement de la licence, même en mode avion sur un routeur Wi‑Fi local ou en USB‑C.</p>
  </details>
  <details>
    <summary>Comment signaler un bug pendant la bêta ?</summary>
    <p>Touche le voyant Wi‑Fi en haut à droite (<strong>Préférences</strong>) → <strong>Copier diagnostic</strong> (la Boîte Noire intègre automatiquement les dernières erreurs techniques) et retire toute donnée personnelle, clé ou adresse privée avant de l’envoyer par mail à <a href="mailto:artn0art@proton.me?subject=Prod2Perf%20—%20Retour%20B%C3%AAta">artn0art@proton.me</a>.</p>
  </details>
  <details>
    <summary>Et la suite (Roadmap V2 &amp; V3) ?</summary>
    <p><strong>V2 :</strong> Synthé <strong>Meld 100 %</strong>, instruments de l’<strong>Ableton Move</strong>, nouveautés complètes Live 13, <strong>Studio multi-destinations &amp; courbes</strong>, et <strong>Mode Custom</strong> (identité visuelle personnalisable &amp; packs d’icônes).<br><strong>Futurs modules issus de la boutique M4L :</strong> une fois mûris individuellement, les 6 devices Max for Live (<a href="/boutique/push3-harmonic-companion/">Push 3 Harmonic</a>, <a href="/boutique/push3-finger-drumming/">Push 3 Finger Drumming</a>, <a href="/boutique/chant-companion/">Chant Companion</a>, <a href="/boutique/smooth-automator-pro/">Smooth Automator Pro</a>, <a href="/boutique/mastering-check/">Mastering Check</a> et <a href="/boutique/joker/">Joker</a>) ont vocation à rejoindre l’écosystème <strong>Prod2Perf</strong>.<br><strong>V3 :</strong> Portage <strong>Windows (PC) &amp; Android</strong> et partage communautaire.</p>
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
        <td class="is-hi">Dès 9 € (une fois, sans abo)</td>
        <td>200 € – 1 800 €</td>
        <td>Abonnement ou 20–50 €</td>
      </tr>
      <tr>
        <td><strong>Écrans &amp; recyclage</strong></td>
        <td class="is-hi">iPad, iPhone, Mac, Android Wi‑Fi (jusqu’à 5 écrans)</td>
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
        <td><strong>Vraie vue Arrangement + Prompteur</strong></td>
        <td class="is-hi">Oui (timeline tactile + coms scène)</td>
        <td>Rare / écran étroit</td>
        <td>Souvent Session uniquement</td>
      </tr>
      <tr>
        <td><strong>Ableton Live 12 &amp; 13</strong></td>
        <td class="is-hi">Natif (Remote Script + pont C++20)</td>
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
    <span class="p2l-cross-tag">2 € · Live 12 &amp; 13 · 29 presets</span>
    <strong>Tellurack — Basses 3 bandes</strong>
    <span style="font-size:0.86rem;opacity:0.85">Basses façon Rumble 100 % Ableton natif + contrôleur M4L XY, pilotable au doigt depuis Prod2Perf.</span>
  </a>
  <a class="p2l-cross-card" href="/boutique/patchs-max/">
    <span class="p2l-cross-tag">6 devices · 0 €+ à 1 €</span>
    <strong>Collection Max for Live</strong>
    <span style="font-size:0.86rem;opacity:0.85">Push 3 Harmonic &amp; Finger Drumming, Mastering Check, Joker, Chant Companion…</span>
  </a>
</div>

<section class="p2l-feedback" id="retours-v2" aria-labelledby="p2l-fb-title">
  <h3 id="p2l-fb-title">💡 Proposer une idée ou un retour pour les prochaines versions</h3>
  <p class="p2l-feedback-lead">Prod2Perf évolue avec tes besoins sur scène et en studio (V2 : Meld, Move, Live 13, Mode Custom · V3 : Windows / Android). Envoie une suggestion, un besoin de contrôleur ou un retour d’usage en 30 secondes.</p>
  <form id="p2lFeedbackForm" novalidate>
    <div class="p2l-fb-grid">
      <div class="p2l-fb-field">
        <label for="p2lFbType">Type de retour</label>
        <select id="p2lFbType">
          <option value="Idée / fonctionnalité (V2–V3)">✨ Idée / fonctionnalité (V2–V3)</option>
          <option value="Instrument ou contrôleur souhaité">🎛️ Instrument / contrôleur souhaité</option>
          <option value="Retour d’usage scène / studio">🎤 Retour d’usage scène / studio</option>
          <option value="Bug ou friction">🐛 Bug ou friction</option>
        </select>
      </div>
      <div class="p2l-fb-field">
        <label for="p2lFbLive">Ableton Live</label>
        <select id="p2lFbLive">
          <option value="Ableton Live 12">Ableton Live 12</option>
          <option value="Ableton Live 13 (bêta)">Ableton Live 13 (bêta)</option>
          <option value="Live 11 ou autre">Live 11 ou autre</option>
          <option value="Pas encore installé">Pas encore installé</option>
        </select>
      </div>
      <div class="p2l-fb-field">
        <label for="p2lFbDevice">Écran utilisé</label>
        <select id="p2lFbDevice">
          <option value="iPad">iPad</option>
          <option value="iPhone">iPhone</option>
          <option value="Android (Wi-Fi)">Android (Wi-Fi)</option>
          <option value="Navigateur Mac">Navigateur Mac</option>
          <option value="Plusieurs écrans">Plusieurs écrans</option>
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
    <p>Offre Early Bird <strong>dès 9 €</strong> <s>15 €</s> · Sans abonnement.</p>
  </div>
  <div class="p2l-actions">
    <a class="p2l-btn p2l-btn--primary" href="https://artn0art.gumroad.com/l/prod2perf" target="_blank" rel="noopener">🛒 Acheter Early Bird — dès 9 € (Gumroad)</a>
    <a class="p2l-btn p2l-btn--ghost" href="/downloads/Prod2Perf-v1.0.7-Installer.pkg?v=60d5590c" download>⬇ Installeur macOS (.pkg)</a>
    <a class="p2l-btn p2l-btn--ghost" href="/prod2perf/manuel/">📖 Manuel</a>
    <a class="p2l-btn p2l-btn--ghost" href="/downloads/Prod2Perf-Manuel-v1.0.7.pdf" download>⬇ Manuel PDF</a>
    <a class="p2l-btn p2l-btn--ghost" href="mailto:artn0art@proton.me?subject=Prod2Perf%20—%20Demande%20de%20cl%C3%A9%20B%C3%AAta&body=Salut%20artn0art%2C%0A%0AJe%20souhaite%20tester%20Prod2Perf%20en%20b%C3%AAta%20!%0A-%20Pr%C3%A9nom%20%2F%20Collectif%20%3A%20%0A-%20M%C3%A9tier%20%2F%20Usage%20(sc%C3%A8ne%2C%20studio%2C%20r%C3%A9gie%2C%20formation...)%20%3A%20%0A-%20Mac%20(Intel%20%2F%20M1-M4%20%2B%20macOS)%20%3A%20%0A-%20Version%20Ableton%20Live%20%3A%20%0A-%20Tablette%20%2F%20iPad%20%2F%20iPhone%20%3A%20">🔑 Clé Bêta (90 j)</a>
  </div>
</div>

<div class="p2l-sticky-bar" id="p2lStickyBar" aria-label="Accès rapide Prod2Perf">
  <div class="p2l-sticky-bar__info">
    <strong>Prod2Perf V1.0.7</strong> · Dès 9 € <span>(Early Bird · zéro abonnement)</span>
  </div>
  <div class="p2l-sticky-bar__actions">
    <a class="p2l-sticky-bar__btn p2l-sticky-bar__btn--ghost" href="#demo">Démo live</a>
    <a class="p2l-sticky-bar__btn p2l-sticky-bar__btn--primary" href="https://artn0art.gumroad.com/l/prod2perf" target="_blank" rel="noopener">Obtenir — 9 €</a>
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
