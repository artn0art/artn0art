---
title: Tellurack
description: "Basses façon Rumble, 100 % Ableton Live 12 & 13 — rack multibande + Max for Live + 29 presets."
date: 2026-12-03
showBreadcrumbs: true
hideCTA: true
weight: 20
icon: "🔊"
image: "/images/tellurack-eq-card.webp"
price: "2 €"
status: "Prêt"
boutiqueTags: "studio live"
# Remplace par ton URL Gumroad après création du produit :
gumroad: "https://artn0art.gumroad.com/l/tellurack"
---

## Les basses façon Rumble — sans UVI

![Tellurack — EQ multibande 3 bandes (L · M · H) Ableton Live 13 + Max for Live](/images/tellurack-eq.webp)

**Tellurack** est un Instrument Rack Ableton : trois bandes (Body · Character · Air), crossovers propres, contrôle XY. Tu construis 808, Reese, claviers lourds et UK bass avec les instruments natifs Live 12 & Live 13. *(Pilotable aussi au doigt sur iPad via le module XY de [Prod2Perf](/boutique/prod2perf/).)*

### Écouter les 3 presets (extraits 15 s)

<style>
  .tl-players { display: grid; gap: 10px; margin: 14px 0 26px; }
  .tl-player {
    display: grid;
    grid-template-columns: 44px 1fr auto;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 12px;
    background: linear-gradient(135deg, #0d1117 0%, #151e28 100%);
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-left: 4px solid var(--tl-col, #5eead4);
    color: #f1f5f9;
  }
  .tl-btn {
    width: 44px; height: 44px; border-radius: 999px; border: 0; cursor: pointer;
    background: var(--tl-col, #5eead4); color: #091314; font-size: 16px; font-weight: 900;
    display: flex; align-items: center; justify-content: center;
    transition: transform .12s ease, opacity .12s ease;
  }
  .tl-btn:hover:not(:disabled) { transform: scale(1.05); }
  .tl-btn:disabled { opacity: 0.35; cursor: not-allowed; }
  .tl-info { min-width: 0; }
  .tl-title { font-weight: 800; font-size: 0.96rem; line-height: 1.25; color: #f8fafc; }
  .tl-sub { font-size: 0.8rem; color: #94a3b8; margin-bottom: 6px; }
  .tl-bar {
    height: 6px; border-radius: 999px; background: rgba(255,255,255,0.12);
    overflow: hidden; cursor: pointer;
  }
  .tl-fill { height: 100%; width: 0%; background: var(--tl-col, #5eead4); border-radius: 999px; transition: width 0.08s linear; }
  .tl-time { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8rem; color: #cbd5e1; white-space: nowrap; }
</style>

<div class="tl-players" id="tl-players">
  <div class="tl-player" style="--tl-col:#ef4444" data-src="/audio/tellurack/monstrueux.mp3">
    <button class="tl-btn" type="button" aria-label="Écouter Tellurack Monstrueux">▶</button>
    <div class="tl-info">
      <div class="tl-title">Tellurack Monstrueux</div>
      <div class="tl-sub">808 &amp; Sub massif · bande Body saturée</div>
      <div class="tl-bar"><div class="tl-fill"></div></div>
    </div>
    <span class="tl-time">0:00 / 0:15</span>
  </div>
  <div class="tl-player" style="--tl-col:#f59e0b" data-src="/audio/tellurack/mystique.mp3">
    <button class="tl-btn" type="button" aria-label="Écouter Tellurack Mystique">▶</button>
    <div class="tl-info">
      <div class="tl-title">Tellurack Mystique</div>
      <div class="tl-sub">Reese organique · mouvement Character</div>
      <div class="tl-bar"><div class="tl-fill"></div></div>
    </div>
    <span class="tl-time">0:00 / 0:15</span>
  </div>
  <div class="tl-player" style="--tl-col:#38bdf8" data-src="/audio/tellurack/mythique.mp3">
    <button class="tl-btn" type="button" aria-label="Écouter Tellurack Mythique">▶</button>
    <div class="tl-info">
      <div class="tl-title">Tellurack Mythique</div>
      <div class="tl-sub">UK Bass &amp; Sub-Air · crossovers vifs</div>
      <div class="tl-bar"><div class="tl-fill"></div></div>
    </div>
    <span class="tl-time">0:00 / 0:15</span>
  </div>
</div>

<script>
(function () {
  var MAX_SEC = 15;
  var items = Array.prototype.slice.call(document.querySelectorAll('.tl-player'));
  var current = null;
  function fmt(s) {
    s = Math.max(0, Math.min(MAX_SEC, Math.floor(s || 0)));
    return '0:' + (s < 10 ? '0' : '') + s;
  }
  items.forEach(function (el) {
    var btn = el.querySelector('.tl-btn');
    var fill = el.querySelector('.tl-fill');
    var bar = el.querySelector('.tl-bar');
    var timeEl = el.querySelector('.tl-time');
    var audio = new Audio();
    audio.preload = 'metadata';
    audio.src = el.getAttribute('data-src');
    var ready = true;

    function resetUI() {
      btn.textContent = '▶';
      fill.style.width = '0%';
      timeEl.textContent = '0:00 / ' + fmt(Math.min(MAX_SEC, audio.duration || MAX_SEC));
    }
    audio.addEventListener('loadedmetadata', function () {
      timeEl.textContent = '0:00 / ' + fmt(Math.min(MAX_SEC, audio.duration || MAX_SEC));
    });
    audio.addEventListener('error', function () {
      ready = false;
      btn.disabled = true;
      btn.textContent = '·';
      timeEl.textContent = 'Bientôt';
    });
    audio.addEventListener('timeupdate', function () {
      var dur = Math.min(MAX_SEC, audio.duration || MAX_SEC);
      if (audio.currentTime >= MAX_SEC) {
        audio.pause();
        audio.currentTime = 0;
        resetUI();
        current = null;
        return;
      }
      fill.style.width = ((audio.currentTime / dur) * 100).toFixed(1) + '%';
      timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(dur);
    });
    audio.addEventListener('ended', function () {
      resetUI();
      current = null;
    });
    btn.addEventListener('click', function () {
      if (!ready) return;
      if (current && current !== audio) {
        current.pause();
        current.currentTime = 0;
        current._resetUI && current._resetUI();
      }
      if (audio.paused) {
        audio.play().then(function () {
          btn.textContent = '❚❚';
          current = audio;
        }).catch(function () {});
      } else {
        audio.pause();
        btn.textContent = '▶';
        current = null;
      }
    });
    bar.addEventListener('click', function (ev) {
      if (!ready || !audio.duration) return;
      var rect = bar.getBoundingClientRect();
      var ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * Math.min(MAX_SEC, audio.duration);
    });
    audio._resetUI = resetUI;
  });
})();
</script>

### Tu reçois

- `tellurack.adg` + `h-in-multiband.adg` — racks cœur multibande  
- `in-multiband-ctrl.amxd` (+ ses 2 fichiers `.js`) — contrôleur Max for Live (XY + solos)  
- **Tellurack Studio 12** (`10` presets Live 12 : `01 Rhodes Minuit` → `10 Pulsar`)  
- **Tellurack Impact 12** (`6` presets Live 12 Impact : `04 Machoire Impact` → `09 Spirale Impact`)  
- **Tellurack Studio 13** (`10` presets Live 13 : `01 Rhodes Minuit` → `10 Pulsar`) + les 3 presets `Monstrueux`, `Mystique`, `Mythique`  
- Guide des 3 gestes (808 · Reese · UK bass)

### Il te faut

Ableton **Live 12 Suite** ou **Live 13 Suite** (avec Max for Live).

### Prix

**2 €** — une fois, fichiers à toi.

<a class="boutique-cta" href="https://artn0art.gumroad.com/l/tellurack" rel="noopener noreferrer">Acheter sur Gumroad</a>

<p class="boutique-note">Lancement 18 décembre — 2 €.</p>

### Pas affilié

Ni à UVI — ici c’est le **rack Live** artn0art.
