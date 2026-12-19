(function () {
  var matrixTimer = null;
  var snakeTimer = null;
  var fxTimers = [];
  var audioCtx = null;
  var activeUiNodes = [];
  var konamiSeq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  var konamiIdx = 0;

  function ensureLayer() {
    var el = document.getElementById('themeFxLayer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'themeFxLayer';
      document.body.appendChild(el);
    }
    return el;
  }

  function stopAudio() {
    if (audioCtx) {
      try { audioCtx.close(); } catch (e) {}
      audioCtx = null;
    }
    document.documentElement.classList.remove('fx-groove-pulse');
  }

  function cleanup() {
    if (matrixTimer) { clearInterval(matrixTimer); matrixTimer = null; }
    if (snakeTimer) { clearInterval(snakeTimer); snakeTimer = null; }
    fxTimers.forEach(function (t) { clearTimeout(t); clearInterval(t); });
    fxTimers = [];
    stopAudio();
    var layer = document.getElementById('themeFxLayer');
    if (layer) layer.innerHTML = '';
    activeUiNodes.forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
    activeUiNodes = [];
    document.querySelectorAll('.fx-horror-axe, .fx-blood-spot, .fx-ooze-drop, .fx-blood-pool, .fx-geek-wall, .fx-geek-corner').forEach(function (a) { a.remove(); });
  }

  function track(node) {
    activeUiNodes.push(node);
    return node;
  }

  // ==================== 🩸 HORREUR (gouttes aléatoires qui s'accumulent en flaque + hache dans le coin de la tablette) ====================
  function scheduleOozeWithPool(thumb, leftCss, startTopPx, poolLeftCss) {
    var pool = document.createElement('div');
    pool.className = 'fx-blood-pool';
    pool.style.left = poolLeftCss || leftCss;
    thumb.appendChild(pool);
    var hits = 0;

    function spawn() {
      if (document.documentElement.getAttribute('data-ambiance') !== 'horreur') return;
      var dist = Math.max(90, (thumb.clientHeight || 220) - startTopPx - 8);
      var drop = document.createElement('div');
      drop.className = 'fx-ooze-drop is-falling';
      drop.style.left = leftCss;
      drop.style.top = startTopPx + 'px';
      drop.style.setProperty('--drop-dist', dist + 'px');
      thumb.appendChild(drop);

      // À l'impact en bas de la vignette, la flaque grandit progressivement
      fxTimers.push(setTimeout(function () {
        hits++;
        var w = Math.min(118, 16 + hits * 11);
        var h = Math.min(15, 6 + hits * 1.1);
        pool.style.width = w + 'px';
        pool.style.height = h + 'px';
      }, 2050));

      fxTimers.push(setTimeout(function () { if (drop.parentNode) drop.remove(); }, 2350));
      fxTimers.push(setTimeout(spawn, 2600 + Math.floor(Math.random() * 5400)));
    }
    fxTimers.push(setTimeout(spawn, 500 + Math.floor(Math.random() * 1800)));
  }

  function mountHorror() {
    var layer = ensureLayer();
    // Filtre SVG de déformation organique des lignes (feTurbulence + feDisplacementMap)
    var svgFilter = document.createElement('div');
    svgFilter.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    svgFilter.innerHTML =
      '<svg width="0" height="0" aria-hidden="true">' +
      '<defs><filter id="fxHorrorWarp" x="-5%" y="-5%" width="110%" height="110%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="2" seed="7" result="noise"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="noise" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>' +
      '</filter></defs></svg>';
    layer.appendChild(svgFilter);

    var cards = Array.prototype.slice.call(document.querySelectorAll('.device-card'));
    if (!cards.length) return;

    // 1. Hache plantée dans le coin supérieur droit de la carte Boutique (tablette) + flaque en bas de la tablette
    var boutiqueCard = document.getElementById('device-boutique') || cards[0];
    var boutiqueThumb = boutiqueCard.querySelector('.device-thumb');
    if (boutiqueThumb) {
      var axe = document.createElement('div');
      axe.className = 'fx-horror-axe';
      axe.setAttribute('aria-hidden', 'true');
      axe.innerHTML = '<img src="/images/fx-horror-axe.png" alt="" width="92" height="92" style="width:100%;height:100%;object-fit:contain;display:block;">';
      boutiqueCard.appendChild(axe);
      scheduleOozeWithPool(boutiqueThumb, 'calc(100% - 46px)', 24, 'calc(100% - 44px)');
    }

    // 2. Tache localisée sur une autre carte (ex. Bricodage / radio) + accumulation en bas de la vignette
    var otherCards = cards.filter(function (c) { return c !== boutiqueCard; });
    var spotCard = document.getElementById('device-bricodage') || otherCards[Math.floor(Math.random() * otherCards.length)] || boutiqueCard;
    var spotThumb = spotCard.querySelector('.device-thumb');
    if (spotThumb) {
      var offsetPct = 36 + Math.floor(Math.random() * 28);
      var spot = document.createElement('div');
      spot.className = 'fx-blood-spot';
      spot.style.left = offsetPct + '%';
      spot.innerHTML =
        '<svg viewBox="0 0 60 26" width="54" height="22">' +
        '<path fill="#991b1b" d="M2,0 L58,0 C54,8 48,14 42,10 C38,8 36,22 31,22 C26,22 25,9 19,12 C14,15 10,7 2,0 Z"/>' +
        '<path fill="#dc2626" opacity="0.7" d="M18,0 L42,0 C39,6 35,14 31,14 C27,14 23,6 18,0 Z"/>' +
        '</svg>';
      spotThumb.appendChild(spot);
      var dropLeft = 'calc(' + offsetPct + '% + 24px)';
      scheduleOozeWithPool(spotThumb, dropLeft, 14, dropLeft);
    }
  }

  // ==================== 👾 GEEK (Matrix + Console + Snake + Warp Zone) ====================
  function openModal(htmlContent, isSexy) {
    var existing = document.getElementById('fxModalBackdrop');
    if (existing) existing.remove();
    if (snakeTimer) { clearInterval(snakeTimer); snakeTimer = null; }

    var bg = document.createElement('div');
    bg.id = 'fxModalBackdrop';
    bg.className = 'fx-modal-backdrop';
    bg.innerHTML =
      '<div class="fx-modal' + (isSexy ? ' fx-modal--sexy' : '') + '">' +
      '<button type="button" class="fx-modal__close" id="fxModalClose">✕</button>' +
      htmlContent +
      '</div>';
    document.body.appendChild(bg);
    track(bg);

    function close() {
      if (snakeTimer) { clearInterval(snakeTimer); snakeTimer = null; }
      bg.remove();
    }
    bg.querySelector('#fxModalClose').addEventListener('click', close);
    bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
    return bg;
  }

  function openSnake() {
    var best = 0;
    try { best = parseInt(localStorage.getItem('artn0art_snake_best') || '0', 10) || 0; } catch (e) {}
    var bg = openModal(
      '<div style="font-weight:800;font-size:15px;margin-bottom:4px;">👾 SNAKE.EXE — ZONE CACHÉE</div>' +
      '<div style="font-size:12px;color:#86efac;">Score : <strong id="snScore">0</strong> · Record : <strong id="snBest">' + best + '</strong> · Flèches ou boutons</div>' +
      '<canvas id="fxSnakeCanvas" width="320" height="320"></canvas>' +
      '<div class="fx-snake-pad">' +
        '<div></div><button type="button" data-dir="0,-1">▲</button><div></div>' +
        '<button type="button" data-dir="-1,0">◀</button><button type="button" data-dir="0,1">▼</button><button type="button" data-dir="1,0">▶</button>' +
      '</div>',
      false
    );

    var cv = bg.querySelector('#fxSnakeCanvas');
    var ctx = cv.getContext('2d');
    var N = 16, S = 20;
    var snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
    var dir = { x: 1, y: 0 }, nextDir = { x: 1, y: 0 };
    var food = { x: 12, y: 8 };
    var score = 0;

    function placeFood() {
      food = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
    }

    function setDir(dx, dy) {
      if (dx === -dir.x && dy === -dir.y) return;
      nextDir = { x: dx, y: dy };
    }

    function onKey(e) {
      if (!document.getElementById('fxSnakeCanvas')) { window.removeEventListener('keydown', onKey); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); setDir(0, -1); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); setDir(0, 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); setDir(-1, 0); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); setDir(1, 0); }
    }
    window.addEventListener('keydown', onKey);

    bg.querySelectorAll('.fx-snake-pad button').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-dir').split(',');
        setDir(parseInt(p[0], 10), parseInt(p[1], 10));
      });
    });

    snakeTimer = setInterval(function () {
      dir = nextDir;
      var head = { x: (snake[0].x + dir.x + N) % N, y: (snake[0].y + dir.y + N) % N };
      var hit = snake.some(function (seg) { return seg.x === head.x && seg.y === head.y; });
      if (hit) {
        snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
        dir = { x: 1, y: 0 }; nextDir = { x: 1, y: 0 }; score = 0;
        bg.querySelector('#snScore').textContent = '0';
      } else {
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          score += 10;
          bg.querySelector('#snScore').textContent = String(score);
          if (score > best) {
            best = score;
            bg.querySelector('#snBest').textContent = String(best);
            try { localStorage.setItem('artn0art_snake_best', String(best)); } catch (e) {}
          }
          placeFood();
        } else {
          snake.pop();
        }
      }
      ctx.fillStyle = '#030a06';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#ff2a9d';
      ctx.fillRect(food.x * S + 3, food.y * S + 3, S - 6, S - 6);
      snake.forEach(function (seg, idx) {
        ctx.fillStyle = idx === 0 ? '#5eead4' : '#22ff88';
        ctx.fillRect(seg.x * S + 2, seg.y * S + 2, S - 4, S - 4);
      });
    }, 120);
  }

  function openWarpZone() {
    openModal(
      '<div style="font-weight:800;font-size:15px;margin-bottom:6px;">🌀 WARP ZONE — ACCÈS SECRET ARTN0ART</div>' +
      '<div style="font-size:12px;color:#86efac;">Tu as déverrouillé les passages cachés du studio :</div>' +
      '<div class="fx-warp-links">' +
        '<a href="/prod2perf-demo/">🎛️ Warp 1 — Démo tactile Prod2Perf 4 pistes</a>' +
        '<a href="/lab-logos/">🎨 Warp 2 — Atelier secret des 60 logos</a>' +
        '<a href="/lab-jukbike/">🚲 Warp 3 — Laboratoire 100 logos Jukbike</a>' +
        '<a href="/boutique/smooth-automator-pro/">〰️ Warp 4 — Device Max for Live gratuit (0 €)</a>' +
      '</div>',
      false
    );
  }

  function mountGeek() {
    var layer = ensureLayer();
    // Pluie Matrix sur canvas
    var cv = document.createElement('canvas');
    cv.id = 'fxMatrixCanvas';
    layer.appendChild(cv);
    var ctx = cv.getContext('2d');
    var chars = '01ABCDEF∑∆Ωλ<>/{}[]ARTN0ARTアイウエオカキクケコ';
    var cols, drops;
    function resize() {
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
      cols = Math.floor(cv.width / 32);
      drops = Array.from({ length: cols }, function () { return Math.floor(Math.random() * -40); });
    }
    resize();
    matrixTimer = setInterval(function () {
      ctx.fillStyle = 'rgba(5, 13, 8, 0.18)';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#22ff88';
      ctx.font = '13px ui-monospace, monospace';
      for (var i = 0; i < drops.length; i++) {
        var ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * 32, drops[i] * 22);
        if (drops[i] * 22 > cv.height && Math.random() > 0.985) drops[i] = 0;
        drops[i]++;
      }
    }, 85);

    // Remplacer les 4 bordures + séparateur + angles (┌ ┐ └ ┘ ├ ┤) par des chiffres entiers non coupés
    var hexChars = '01010123456789ABCDEF';
    function randWall(len) {
      var s = '';
      for (var k = 0; k < Math.max(4, len); k++) s += hexChars[Math.floor(Math.random() * hexChars.length)];
      return s;
    }
    var walls = [];
    document.querySelectorAll('.device-card').forEach(function (card) {
      var cw = card.clientWidth || 340;
      var ch = card.clientHeight || 420;
      var hCount = Math.floor((cw - 28) / 7.2);
      var vCount = Math.floor((ch - 28) / 10.6);

      [['tl', '┌'], ['tr', '┐'], ['bl', '└'], ['br', '┘']].forEach(function (c) {
        var co = document.createElement('div');
        co.className = 'fx-geek-corner fx-geek-corner--' + c[0];
        co.setAttribute('aria-hidden', 'true');
        co.textContent = c[1];
        card.appendChild(co);
      });

      ['top', 'bot', 'left', 'right'].forEach(function (side) {
        var el = document.createElement('div');
        el.className = 'fx-geek-wall fx-geek-wall--' + side;
        el.setAttribute('aria-hidden', 'true');
        el.textContent = randWall(side === 'left' || side === 'right' ? vCount : hCount);
        card.appendChild(el);
        walls.push(el);
      });
      var thumb = card.querySelector('.device-thumb');
      if (thumb) {
        [['ml', '├'], ['mr', '┤']].forEach(function (c) {
          var co = document.createElement('div');
          co.className = 'fx-geek-corner fx-geek-corner--' + c[0];
          co.setAttribute('aria-hidden', 'true');
          co.textContent = c[1];
          thumb.appendChild(co);
        });
        var wm = document.createElement('div');
        wm.className = 'fx-geek-wall fx-geek-wall--mid';
        wm.setAttribute('aria-hidden', 'true');
        wm.textContent = randWall(hCount);
        thumb.appendChild(wm);
        walls.push(wm);
      }
    });
    if (walls.length) {
      fxTimers.push(setInterval(function () {
        if (document.documentElement.getAttribute('data-ambiance') !== 'geek') return;
        walls.forEach(function (w) {
          var arr = w.textContent.split('');
          for (var j = 0; j < 7; j++) {
            var pos = Math.floor(Math.random() * arr.length);
            arr[pos] = hexChars[Math.floor(Math.random() * hexChars.length)];
          }
          w.textContent = arr.join('');
        });
      }, 140));
    }

    // Mini-terminal secret (commandes : help, snake, warp, matrix)
    var term = document.createElement('div');
    term.className = 'fx-geek-console';
    term.innerHTML =
      '<div class="fx-geek-console__bar"><span>root@artn0art:~#</span><span style="opacity:.75;">tape: help · snake · warp</span></div>' +
      '<div class="fx-geek-console__log" id="fxGeekLog">Connexion établie. Tape <b>help</b>, <b>snake</b> ou <b>warp</b> (ou ↑↑↓↓←→←→BA).</div>' +
      '<form class="fx-geek-console__form" id="fxGeekForm"><span>&gt;</span><input class="fx-geek-console__input" id="fxGeekIn" autocomplete="off" placeholder="formule secrète..."></form>';
    document.body.appendChild(term);
    track(term);

    var log = term.querySelector('#fxGeekLog');
    var inp = term.querySelector('#fxGeekIn');
    term.querySelector('#fxGeekForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var cmd = (inp.value || '').trim().toLowerCase();
      inp.value = '';
      if (!cmd) return;
      if (cmd === 'snake') {
        log.innerHTML += '<br>&gt; Lancement de SNAKE.EXE...';
        openSnake();
      } else if (cmd === 'warp' || cmd === '42' || cmd === 'konami') {
        log.innerHTML += '<br>&gt; Portail WARP ZONE ouvert !';
        openWarpZone();
      } else if (cmd === 'help' || cmd === '?') {
        log.innerHTML += '<br>&gt; Formules : <b>snake</b> (jeu caché), <b>warp</b> (portails secrets), <b>42</b>.';
      } else {
        log.innerHTML += '<br>&gt; Commande « ' + cmd.replace(/</g, '&lt;') + ' » inconnue. Essaie <b>help</b>.';
      }
      log.scrollTop = log.scrollHeight;
    });
  }

  // ==================== ⚡ SEXY FLASHY ====================
  function openSexyPolaroid() {
    openModal(
      '<div style="font-weight:900;font-size:16px;color:#ff2a9d;letter-spacing:.03em;">⚡ PROD2PERF — ÉDITION SEXY FLASHY</div>' +
      '<div class="fx-polaroid" style="padding:8px 8px 18px;background:#1a0622;color:#fff0f8;border:1px solid rgba(255,42,157,0.55);max-width:340px;">' +
        '<img src="/images/easter-sexy-prod2perf.webp" alt="Prod2Perf — Édition Sexy Flashy Rose sur iPad" style="aspect-ratio:3/4;border-radius:6px;">' +
        '<div class="fx-polaroid__cap" style="color:#f9a8d4;">Console tactile Ableton Live · Mode Club Néon</div>' +
      '</div>' +
      '<div style="margin-top:12px;"><a href="/boutique/prod2perf/" style="display:inline-block;padding:9px 18px;border-radius:999px;background:linear-gradient(135deg,#ff2a9d,#9333ea);color:#fff;font-weight:800;text-decoration:none;box-shadow:0 0 18px rgba(255,42,157,0.5);">Découvrir Prod2Perf (dès 9 €) →</a></div>',
      true
    );
  }

  function mountSexy() {
    var layer = ensureLayer();
    var icons = ['🩷', '🦄', '💖', '✨', '💗', '🦄', '💋', '💖'];
    for (var i = 0; i < icons.length; i++) {
      var sp = document.createElement('div');
      sp.className = 'fx-sexy-sparkle';
      sp.textContent = icons[i];
      sp.style.left = (6 + i * 12 + (i % 2) * 3) + '%';
      sp.style.fontSize = (icons[i] === '🦄' ? '22px' : '17px');
      sp.style.animationDuration = (9 + (i % 4) * 2.4) + 's';
      sp.style.animationDelay = (i * 1.35) + 's';
      layer.appendChild(sp);
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fx-sexy-trigger';
    btn.textContent = '💋 VIP · Ne pas cliquer';
    btn.addEventListener('click', openSexyPolaroid);
    document.body.appendChild(btn);
    track(btn);
  }

  // ==================== 🌲 FORÊT (3 feuilles douces + vent synthétisé au clic) ====================
  function mountForet() {
    var layer = ensureLayer();
    for (var i = 0; i < 3; i++) {
      var lf = document.createElement('div');
      lf.className = 'fx-leaf';
      lf.textContent = '🍃';
      lf.style.left = (15 + i * 32) + '%';
      lf.style.animationDuration = (12 + i * 3.5) + 's';
      lf.style.animationDelay = (i * 3) + 's';
      layer.appendChild(lf);
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fx-theme-pill';
    btn.textContent = '🌿 Brise forêt';
    var playing = false;
    btn.addEventListener('click', function () {
      if (playing) {
        stopAudio();
        playing = false;
        btn.classList.remove('is-on');
        btn.textContent = '🌿 Brise forêt';
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      var bufSize = audioCtx.sampleRate * 2;
      var buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      var data = buf.getChannelData(0);
      var b0 = 0, b1 = 0, b2 = 0;
      for (var k = 0; k < bufSize; k++) {
        var white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[k] = (b0 + b1 + b2) * 0.12;
      }
      var src = audioCtx.createBufferSource();
      src.buffer = buf; src.loop = true;
      var flt = audioCtx.createBiquadFilter();
      flt.type = 'bandpass'; flt.frequency.value = 420; flt.Q.value = 0.8;
      var gain = audioCtx.createGain(); gain.gain.value = 0.35;
      src.connect(flt); flt.connect(gain); gain.connect(audioCtx.destination);
      src.start();
      playing = true;
      btn.classList.add('is-on');
      btn.textContent = '🌿 Brise ON';
    });
    document.body.appendChild(btn);
    track(btn);
  }

  // ==================== 🌌 INDIGO (étoile filante rare + mode Constellation) ====================
  function mountIndigo() {
    var layer = ensureLayer();
    function shoot() {
      if (document.documentElement.getAttribute('data-ambiance') !== 'indigo') return;
      var s = document.createElement('div');
      s.className = 'fx-shooting-star';
      s.style.left = (10 + Math.floor(Math.random() * 55)) + '%';
      s.style.top = (4 + Math.floor(Math.random() * 18)) + '%';
      layer.appendChild(s);
      fxTimers.push(setTimeout(function () { if (s.parentNode) s.remove(); }, 1500));
      fxTimers.push(setTimeout(shoot, 7000 + Math.floor(Math.random() * 8000)));
    }
    fxTimers.push(setTimeout(shoot, 1800));

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fx-theme-pill';
    btn.textContent = '✨ Constellation';
    var on = false;
    btn.addEventListener('click', function () {
      on = !on;
      btn.classList.toggle('is-on', on);
      btn.textContent = on ? '✨ Constellation ON' : '✨ Constellation';
      layer.querySelectorAll('.fx-star-dot').forEach(function (n) { n.remove(); });
      if (on) {
        for (var i = 0; i < 14; i++) {
          var st = document.createElement('div');
          st.className = 'fx-star-dot';
          st.style.left = (6 + Math.random() * 88) + '%';
          st.style.top = (6 + Math.random() * 84) + '%';
          st.style.animationDelay = (i * 0.28) + 's';
          layer.appendChild(st);
        }
      }
    });
    document.body.appendChild(btn);
    track(btn);
  }

  // ==================== ☀️ TERRACOTTA (crépitement vinyle analogique au clic) ====================
  function mountTerracotta() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fx-theme-pill';
    btn.textContent = '☀️ Vinyle craquant';
    var playing = false;
    btn.addEventListener('click', function () {
      if (playing) {
        stopAudio(); playing = false;
        btn.classList.remove('is-on'); btn.textContent = '☀️ Vinyle craquant';
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      var bufSize = audioCtx.sampleRate * 3;
      var buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < bufSize; i++) {
        d[i] = (Math.random() * 2 - 1) * 0.012 + (Math.random() > 0.9985 ? (Math.random() * 2 - 1) * 0.28 : 0);
      }
      var src = audioCtx.createBufferSource(); src.buffer = buf; src.loop = true;
      var hp = audioCtx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1100;
      var g = audioCtx.createGain(); g.gain.value = 0.45;
      src.connect(hp); hp.connect(g); g.connect(audioCtx.destination);
      src.start();
      playing = true; btn.classList.add('is-on'); btn.textContent = '☀️ Vinyle ON';
    });
    document.body.appendChild(btn);
    track(btn);
  }

  // ==================== 🌊 PÉTROLE (ping sonar visuel & harmonique au clic) ====================
  function mountPetrole() {
    var layer = ensureLayer();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fx-theme-pill';
    btn.textContent = '🌊 Ping Sonar';
    btn.addEventListener('click', function () {
      var ring = document.createElement('div');
      ring.className = 'fx-sonar-ring';
      layer.appendChild(ring);
      fxTimers.push(setTimeout(function () { if (ring.parentNode) ring.remove(); }, 1900));
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(396, audioCtx.currentTime + 0.9);
      g.gain.setValueAtTime(0.14, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.1);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + 1.15);
    });
    document.body.appendChild(btn);
    track(btn);
  }

  // ==================== 🪩 PRUNE (micro-groove 116 BPM au clic) ====================
  function mountPrune() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fx-theme-pill';
    btn.textContent = '🪩 Groove 116 BPM';
    var playing = false;
    var beatTimer = null;
    btn.addEventListener('click', function () {
      if (playing) {
        if (beatTimer) { clearInterval(beatTimer); beatTimer = null; }
        stopAudio(); playing = false;
        btn.classList.remove('is-on'); btn.textContent = '🪩 Groove 116 BPM';
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      var step = 0;
      function tick() {
        if (!audioCtx) return;
        var t = audioCtx.currentTime;
        if (step % 2 === 0) {
          var osc = audioCtx.createOscillator();
          var g = audioCtx.createGain();
          osc.frequency.setValueAtTime(118, t);
          osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
          g.gain.setValueAtTime(0.22, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
          osc.connect(g); g.connect(audioCtx.destination);
          osc.start(t); osc.stop(t + 0.2);
          document.documentElement.classList.add('fx-groove-pulse');
          fxTimers.push(setTimeout(function () { document.documentElement.classList.remove('fx-groove-pulse'); }, 110));
        } else {
          var buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.04), audioCtx.sampleRate);
          var ch = buf.getChannelData(0);
          for (var i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          var src = audioCtx.createBufferSource(); src.buffer = buf;
          var hp = audioCtx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 6500;
          var hg = audioCtx.createGain(); hg.gain.value = 0.09;
          src.connect(hp); hp.connect(hg); hg.connect(audioCtx.destination);
          src.start(t);
        }
        step++;
      }
      tick();
      beatTimer = setInterval(tick, Math.round(60000 / 116 / 2));
      fxTimers.push(beatTimer);
      playing = true; btn.classList.add('is-on'); btn.textContent = '🪩 Groove ON';
    });
    document.body.appendChild(btn);
    track(btn);
  }

  function applyAmbianceFx(id) {
    cleanup();
    if (id === 'horreur') mountHorror();
    else if (id === 'geek') mountGeek();
    else if (id === 'sexy') mountSexy();
    else if (id === 'foret') mountForet();
    else if (id === 'indigo') mountIndigo();
    else if (id === 'terracotta') mountTerracotta();
    else if (id === 'petrole') mountPetrole();
    else if (id === 'prune') mountPrune();
  }

  window.addEventListener('artn0art:ambiance', function (e) {
    if (e && e.detail && e.detail.id) applyAmbianceFx(e.detail.id);
  });

  // Konami Code global -> ouvre la Warp Zone
  window.addEventListener('keydown', function (e) {
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === konamiSeq[konamiIdx]) {
      konamiIdx++;
      if (konamiIdx === konamiSeq.length) {
        konamiIdx = 0;
        openWarpZone();
      }
    } else {
      konamiIdx = 0;
    }
  });

  // Init si l'attribut est déjà posé avant le chargement du script
  var cur = document.documentElement.getAttribute('data-ambiance');
  if (cur) applyAmbianceFx(cur);
})();
