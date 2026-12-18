---
title: "Prod2Perf — Touch Console for Ableton Live 12 & 13"
description: "From production to stage: 100% local, zero-subscription touch console for Ableton Live 12 & 13 (beta) on iPad, iPhone, Android (Wi-Fi) and Mac browser."
date: 2026-12-18
showBreadcrumbs: true
hideCTA: true
build:
  list: never
aliases:
  - /prod2perf/en/
  - /en/prod2perf/
---

<style>
  .p2e-hero {
    background: linear-gradient(145deg, #0d1117 0%, #111b22 60%, #0b2427 100%);
    color: #f1f5f9;
    border-radius: 16px;
    padding: 28px 26px;
    margin: 12px 0 24px;
    border: 1px solid rgba(94, 234, 212, 0.25);
    box-shadow: 0 18px 44px rgba(0, 0, 0, 0.22);
  }
  .p2e-badge {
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
  .p2e-hero h2 { margin: 0 0 10px !important; font-size: 1.7rem; line-height: 1.2; color: #ffffff !important; }
  .p2e-hero p { margin: 0 0 18px; color: #cbd5e1; font-size: 1rem; line-height: 1.55; }
  .p2e-actions { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
  .p2e-btn {
    display: inline-flex; align-items: center; gap: 8px; padding: 11px 18px;
    border-radius: 10px; font-weight: 800; font-size: 0.94rem; text-decoration: none !important;
    transition: transform .12s ease, opacity .12s ease; border: 0; cursor: pointer; font-family: inherit;
  }
  .p2e-btn:hover { transform: translateY(-1px); opacity: 0.94; }
  .p2e-btn--primary { background: #5eead4; color: #091314 !important; }
  .p2e-btn--ghost { background: rgba(255,255,255,0.08); color: #f8fafc !important; border: 1px solid rgba(255,255,255,0.22); }
  .p2e-try-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin: 10px 0 14px; }
  .p2e-try-step { background: rgba(15,118,110,0.08); border: 1px solid rgba(15,118,110,0.24); border-radius: 10px; padding: 10px 12px; font-size: 0.88rem; line-height: 1.4; }
  .p2e-try-step strong { display: block; color: #0f766e; margin-bottom: 2px; }
  .p2e-demo-wrap { margin: 12px 0 28px; border-radius: 14px; overflow: hidden; border: 1px solid rgba(94,234,212,0.28); background: #0c0c0e; box-shadow: 0 18px 44px rgba(0,0,0,0.24); }
  .p2e-demo-iframe { width: 100%; height: 640px; border: 0; display: block; background: #0c0c0e; }
  @media (max-width: 640px) { .p2e-demo-iframe { height: 520px; } }
  .p2e-demo-bar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; padding: 8px 14px; background: #101014; border-top: 1px solid #2a2a36; font-size: 0.84rem; color: #94a3b8; }
  .p2e-demo-bar a { color: #5eead4 !important; font-weight: 800; text-decoration: none !important; }
  .p2e-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin: 14px 0 28px; }
  .p2e-card { background: rgba(15,23,42,0.04); border: 1px solid rgba(15,23,42,0.12); border-radius: 12px; padding: 16px; }
  .p2e-card h3 { margin: 0 0 6px !important; font-size: 1rem; }
  .p2e-card p { margin: 0; font-size: 0.9rem; line-height: 1.48; opacity: 0.88; }
  .p2e-cmp-wrap { overflow-x: auto; margin: 12px 0 28px; border-radius: 12px; border: 1px solid rgba(15,23,42,0.14); }
  .p2e-cmp { width: 100%; min-width: 560px; border-collapse: collapse; font-size: 0.9rem; }
  .p2e-cmp th, .p2e-cmp td { padding: 10px 12px; border-bottom: 1px solid rgba(15,23,42,0.1); text-align: left; }
  .p2e-cmp thead th { background: #0d1117; color: #f8fafc; font-weight: 800; }
  .p2e-cmp thead th.is-hi { color: #5eead4; }
  .p2e-cmp td.is-hi { background: rgba(15,118,110,0.08); font-weight: 700; }
  .p2e-cross-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin: 12px 0 26px; }
  .p2e-cross-card { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 14px 16px; border-radius: 12px; background: rgba(15,23,42,0.04); border: 1px solid rgba(15,23,42,0.14); text-decoration: none !important; color: inherit !important; }
  .p2e-cross-tag { display: inline-block; font-size: 0.74rem; font-weight: 800; padding: 2px 8px; border-radius: 999px; background: rgba(15,118,110,0.14); color: #0f766e; width: fit-content; }
  .p2e-feedback { background: linear-gradient(145deg, #0d1117 0%, #111b22 100%); color: #f1f5f9; border: 1px solid rgba(94,234,212,0.28); border-radius: 16px; padding: 22px; margin: 24px 0 28px; }
  .p2e-feedback h3 { margin: 0 0 6px !important; color: #ffffff !important; font-size: 1.15rem; }
  .p2e-fb-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin-bottom: 10px; }
  .p2e-fb-field { display: flex; flex-direction: column; gap: 5px; }
  .p2e-fb-field label { font-size: 0.78rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; }
  .p2e-fb-field select, .p2e-fb-field textarea { width: 100%; box-sizing: border-box; border-radius: 10px; border: 1px solid rgba(148,163,184,0.28); background: #070b10; color: #f8fafc; font: inherit; font-size: 0.92rem; padding: 9px 11px; }
  .p2e-fb-field textarea { min-height: 90px; resize: vertical; }
</style>

<div class="p2e-hero">
  <span class="p2e-badge">Early Access · V1.0.7 · Zero Subscription</span>
  <h2>Control Ableton Live by Touch<br>from Studio to Stage.</h2>
  <p>
    100% local, offline touch console for <strong>Ableton Live 12 &amp; Live 13 (beta)</strong> on iPad, iPhone, Android (Wi‑Fi) and Mac browser. Native C++20 bridge on macOS · No App Store · No cloud · Pay once.<br>
    <em>macOS 12+ host required · Unsigned installer · Personal offline license key emailed after Gumroad purchase.</em>
  </p>
  <div class="p2e-actions">
    <a class="p2e-btn p2e-btn--primary" href="https://artn0art.gumroad.com/l/prod2perf" target="_blank" rel="noopener">🛒 Early Bird — from €9 (Gumroad)</a>
    <a class="p2e-btn p2e-btn--ghost" href="#demo">🎛️ Try Interactive Demo (30s)</a>
    <a class="p2e-btn p2e-btn--ghost" href="/boutique/prod2perf/">🇫🇷 Version française</a>
  </div>
</div>

## Try Prod2Perf Live in Your Browser (4-Track Demo) {#demo}

<div class="p2e-try-strip">
  <div class="p2e-try-step"><strong>1. Trigger Audio (5s)</strong>Tap <em>🔊 Son</em> and launch a Drums or Bass clip.</div>
  <div class="p2e-try-step"><strong>2. Perform Live (10s)</strong>Switch to <em>⚡ Perf</em>, move faders or the <em>4-Ball XY Pad</em>.</div>
  <div class="p2e-try-step"><strong>3. Edit by Touch (15s)</strong>Open a clip (✎) or drag/extend clips in the <em>Arrangement</em> view.</div>
</div>

<div class="p2e-demo-wrap">
  <iframe class="p2e-demo-iframe" src="/prod2perf-demo/?embed=1" title="Prod2Perf Interactive 4-Track Demo" loading="lazy"></iframe>
  <div class="p2e-demo-bar">
    <span>Runs directly in your browser — zero install required.</span>
    <a href="/prod2perf-demo/" target="_blank" rel="noopener">Open Fullscreen Demo ↗</a>
  </div>
</div>

## Why Prod2Perf vs Hardware Controllers & Subscription Apps

<div class="p2e-cmp-wrap">
  <table class="p2e-cmp">
    <thead>
      <tr>
        <th>Feature</th>
        <th class="is-hi">Prod2Perf (artn0art)</th>
        <th>Hardware Controller</th>
        <th>Typical iPad Apps</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Pricing</strong></td>
        <td class="is-hi">From €9 once (no subscription)</td>
        <td>€200 – €1,800</td>
        <td>Subscription or €20–€50</td>
      </tr>
      <tr>
        <td><strong>Multi-screen &amp; Reuse</strong></td>
        <td class="is-hi">Up to 5 screens (iPad, iPhone, Android Wi‑Fi, Mac)</td>
        <td>Single dedicated unit</td>
        <td>Often recent iOS only</td>
      </tr>
      <tr>
        <td><strong>Stage Offline Mode</strong></td>
        <td class="is-hi">100% local (Wi‑Fi / USB‑C, zero cloud)</td>
        <td>100% local (USB)</td>
        <td>Varies</td>
      </tr>
      <tr>
        <td><strong>Arrangement + Stage Prompter</strong></td>
        <td class="is-hi">Yes (touch timeline + live cues / In-Ears)</td>
        <td>Rare / tiny screen</td>
        <td>Usually Session view only</td>
      </tr>
      <tr>
        <td><strong>Ableton Live 12 &amp; 13</strong></td>
        <td class="is-hi">Native Remote Script + C++20 bridge</td>
        <td>Yes</td>
        <td>Depends on updates</td>
      </tr>
    </tbody>
  </table>
</div>

## 6 Core Capabilities

<div class="p2e-grid">
  <div class="p2e-card">
    <h3>🎛️ Prod Mode &amp; ⚡ Perf Mode</h3>
    <p>Flexible 1–4 pane Split Screen, 3 custom Workspaces, Dark/Light mode, and real-time priority in Perf mode.</p>
  </div>
  <div class="p2e-card">
    <h3>🎼 Real Touch Arrangement</h3>
    <p>Move, resize and create clips, pinch-to-zoom, collapsible Group tracks, instant Locators and multi-screen sync.</p>
  </div>
  <div class="p2e-card">
    <h3>🎚️ Mixer, 32-Macro Racks &amp; Browser</h3>
    <p>Absolute/relative faders, Sends A–D, 32-macro Rack rotary banks with Variations, and live Browser preview.</p>
  </div>
  <div class="p2e-card">
    <h3>🎹 Dedicated Drift Surface (beta)</h3>
    <p>Hands-on control of Ableton Drift without Max for Live: Filter XY, ADSR/Cycling envelopes, Oscillators &amp; Mod Matrix.</p>
  </div>
  <div class="p2e-card">
    <h3>🎤 Stage Prompter &amp; Cue Pads</h3>
    <p>Turn Drum Rack pads into live visual cues or In-Ear voice prompts with a floating stage banner.</p>
  </div>
  <div class="p2e-card">
    <h3>🎸 Collective Jam Mode (up to 5 screens)</h3>
    <p>Offline QR-code pairing for workshops, rehearsals or bands, with per-tablet role permissions and global freeze.</p>
  </div>
</div>

## Complete Your Ableton Live Setup (Max for Live & Tellurack)

<div class="p2e-cross-grid">
  <a class="p2e-cross-card" href="https://artn0art.gumroad.com/l/smooth-automator-pro" target="_blank" rel="noopener">
    <span class="p2e-cross-tag">Free · €0+ (Pay What You Want)</span>
    <strong>Smooth Automator Pro (M4L)</strong>
    <span style="font-size:0.86rem;opacity:0.85">Stair-step-free automation &amp; macro smoothing for Live 12 &amp; 13 Suite.</span>
  </a>
  <a class="p2e-cross-card" href="https://artn0art.gumroad.com/l/tellurack" target="_blank" rel="noopener">
    <span class="p2e-cross-tag">€2 · Live 12 &amp; 13 · 29 Presets</span>
    <strong>Tellurack — 3-Band Bass Rack</strong>
    <span style="font-size:0.86rem;opacity:0.85">100% native 3-band bass design + M4L XY controller, playable on iPad with Prod2Perf.</span>
  </a>
  <a class="p2e-cross-card" href="/boutique/patchs-max/">
    <span class="p2e-cross-tag">6 Devices · €0+ to €1</span>
    <strong>Max for Live Collection</strong>
    <span style="font-size:0.86rem;opacity:0.85">Push 3 Harmonic &amp; Finger Drumming, Mastering Check, Joker, Chant Companion.</span>
  </a>
</div>

## Download & Install (macOS 12+)

1. Download [Prod2Perf-v1.0.7-Installer.pkg](/downloads/Prod2Perf-v1.0.7-Installer.pkg?v=60d5590c) (Universal Apple Silicon &amp; Intel, unsigned — see [Apple instructions](https://support.apple.com/en-us/102445) for first open) or read the [PDF Manual](/downloads/Prod2Perf-Manuel-v1.0.7.pdf).
2. In Ableton Live (*Settings → Link, Tempo &amp; MIDI → Control Surface*), select **Prod2Perf** in one Live version at a time.
3. Open Prod2Perf on your Mac, paste your `P2P1-…` license key (offline activation), and scan the QR code on your iPad/tablet.

<section class="p2e-feedback" id="feedback">
  <h3>💡 Suggest a Feature or Feedback for V2 / V3</h3>
  <p style="margin:0 0 14px;color:#cbd5e1;font-size:0.9rem">Roadmap V2: Meld, Ableton Move, Live 13 &amp; Custom Mode · V3: Windows &amp; Android. Zero trackers, prepares a direct email to <a href="mailto:artn0art@proton.me" style="color:#5eead4">artn0art@proton.me</a>.</p>
  <form id="p2eFbForm" novalidate>
    <div class="p2e-fb-grid">
      <div class="p2e-fb-field">
        <label for="p2eType">Topic</label>
        <select id="p2eType">
          <option value="Feature idea (V2–V3)">✨ Feature idea (V2–V3)</option>
          <option value="Device / Controller request">🎛️ Device / Controller request</option>
          <option value="Live / Studio feedback">🎤 Live / Studio feedback</option>
          <option value="Bug or friction">🐛 Bug or friction</option>
        </select>
      </div>
      <div class="p2e-fb-field">
        <label for="p2eLive">Ableton Live</label>
        <select id="p2eLive">
          <option value="Ableton Live 12">Ableton Live 12</option>
          <option value="Ableton Live 13 (beta)">Ableton Live 13 (beta)</option>
          <option value="Other / Not yet">Other / Not yet</option>
        </select>
      </div>
      <div class="p2e-fb-field">
        <label for="p2eDev">Screen</label>
        <select id="p2eDev">
          <option value="iPad">iPad</option>
          <option value="iPhone">iPhone</option>
          <option value="Android (Wi-Fi)">Android (Wi-Fi)</option>
          <option value="Mac Browser">Mac Browser</option>
        </select>
      </div>
    </div>
    <div class="p2e-fb-field">
      <label for="p2eMsg">Your idea or feedback</label>
      <textarea id="p2eMsg" placeholder="Tell me what would make Prod2Perf indispensable in your setup…" required></textarea>
    </div>
    <div class="p2e-actions" style="margin-top:12px">
      <button type="submit" class="p2e-btn p2e-btn--primary">✉️ Send via Email</button>
      <button type="button" id="p2eCopy" class="p2e-btn p2e-btn--ghost">📋 Copy for Webmail</button>
      <span id="p2eStatus" style="font-size:0.85rem;font-weight:700;color:#5eead4"></span>
    </div>
  </form>
</section>

<script>
(function () {
  var form = document.getElementById('p2eFbForm');
  var copyBtn = document.getElementById('p2eCopy');
  var statusEl = document.getElementById('p2eStatus');
  if (!form) return;
  function build() {
    var t = document.getElementById('p2eType').value;
    var l = document.getElementById('p2eLive').value;
    var d = document.getElementById('p2eDev').value;
    var m = (document.getElementById('p2eMsg').value || '').trim();
    return {
      subject: '[Prod2Perf · Feedback EN] ' + t,
      body: 'Topic: ' + t + '\nAbleton Live: ' + l + '\nScreen: ' + d + '\nPage: https://artn0art.com/prod2perf/en/\n\nFeedback:\n' + m,
      msg: m
    };
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var p = build();
    if (!p.msg) { statusEl.textContent = 'Please write a short note first.'; return; }
    window.location.href = 'mailto:artn0art@proton.me?subject=' + encodeURIComponent(p.subject) + '&body=' + encodeURIComponent(p.body);
    statusEl.textContent = 'Email draft ready to artn0art@proton.me.';
  });
  copyBtn.addEventListener('click', function () {
    var p = build();
    if (!p.msg) { statusEl.textContent = 'Please write a short note first.'; return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('To: artn0art@proton.me\nSubject: ' + p.subject + '\n\n' + p.body).then(function () {
        statusEl.textContent = '✓ Copied! Paste into your email client.';
      }).catch(function () {});
    }
  });
})();
</script>
