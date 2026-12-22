/* Manuel pédagogique Prod2Perf — Interactions (recherche, parcours, quiz, progression, lightbox) */
(function () {
  'use strict';

  const STORAGE_KEY = 'p2p-manuel-progress-v1';
  const PARCOURS_KEY = 'p2p-manuel-parcours-v1';

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        visited: Array.isArray(raw.visited) ? raw.visited : [],
        quizzes: raw.quizzes && typeof raw.quizzes === 'object' ? raw.quizzes : {},
      };
    } catch (_) {
      return { visited: [], quizzes: {} };
    }
  }

  function saveProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function normalize(val) {
    const str = Array.isArray(val) ? val.join(' ') : String(val || '');
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  // 1. Drawer mobile / tablette
  const sidebar = document.getElementById('p2p-sidebar');
  const backdrop = document.getElementById('p2p-backdrop');
  const openBtn = document.getElementById('p2p-sidebar-open');
  const closeBtn = document.getElementById('p2p-sidebar-close');

  function setDrawer(open) {
    if (!sidebar) return;
    sidebar.classList.toggle('is-open', open);
    if (backdrop) backdrop.hidden = !open;
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

  // Toggle sous-menu 9 modules
  const modToggle = document.querySelector('.p2p-nav__toggle');
  const modSub = document.getElementById('p2p-modules-sub');
  if (modToggle && modSub) {
    modToggle.addEventListener('click', () => {
      const willOpen = modSub.hidden;
      modSub.hidden = !willOpen;
      modToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  }

  // 2. Progression locale (privée sur cet appareil)
  const shell = document.querySelector('.p2p-manual-shell');
  const currentUrl = shell ? shell.getAttribute('data-page-url') : '';
  const progress = loadProgress();
  if (currentUrl && currentUrl !== '/manuel-prod2perf/' && !progress.visited.includes(currentUrl)) {
    progress.visited.push(currentUrl);
    saveProgress(progress);
  }

  function renderProgress() {
    const links = Array.from(document.querySelectorAll('[data-page-id]'));
    const total = links.length || 1;
    let done = 0;
    links.forEach((a) => {
      const id = a.getAttribute('data-page-id');
      const chk = a.querySelector('.p2p-nav__check');
      const ok = progress.visited.includes(id);
      if (ok) done += 1;
      if (chk) chk.textContent = ok ? '✓' : '';
    });
    const pct = Math.min(100, Math.round((done / total) * 100));
    const pctEl = document.getElementById('p2p-progress-pct');
    const fillEl = document.getElementById('p2p-progress-fill');
    if (pctEl) pctEl.textContent = pct + ' %';
    if (fillEl) fillEl.style.width = pct + '%';
  }
  renderProgress();

  const resetProgressBtn = document.getElementById('p2p-progress-reset');
  if (resetProgressBtn) {
    resetProgressBtn.addEventListener('click', () => {
      progress.visited = currentUrl && currentUrl !== '/manuel-prod2perf/' ? [currentUrl] : [];
      progress.quizzes = {};
      saveProgress(progress);
      renderProgress();
      updateQuizScorebar();
    });
  }

  // 3. Recherche instantanée
  const searchInput = document.getElementById('p2p-search-input');
  const searchResults = document.getElementById('p2p-search-results');
  const index = Array.isArray(window.P2P_MANUEL_INDEX) ? window.P2P_MANUEL_INDEX : [];

  function runSearch(query) {
    if (!searchResults) return;
    const q = normalize(query.trim());
    if (q.length < 2) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      return;
    }
    const hits = index
      .map((item) => {
        const kw = Array.isArray(item.keywords) ? item.keywords.join(' ') : (item.keywords || '');
        const hay = normalize((item.title || '') + ' ' + (item.section || '') + ' ' + kw + ' ' + (item.summary || ''));
        let score = 0;
        if (normalize(item.title).includes(q)) score += 3;
        if (normalize(kw).includes(q)) score += 2;
        if (hay.includes(q)) score += 1;
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);

    if (!hits.length) {
      searchResults.innerHTML = '<div class="p2p-search-empty">Aucun résultat pour « ' + query.replace(/</g, '&lt;') + ' ».</div>';
    } else {
      searchResults.innerHTML = hits
        .map(
          ({ item }) =>
            '<a class="p2p-search-hit" href="' +
            item.url +
            '"><strong>' +
            item.title +
            '</strong><small>' +
            item.section +
            (item.summary ? ' · ' + item.summary : '') +
            '</small></a>'
        )
        .join('');
    }
    searchResults.hidden = false;
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => runSearch(e.target.value));
    document.addEventListener('click', (e) => {
      if (searchResults && !searchResults.contains(e.target) && e.target !== searchInput) {
        searchResults.hidden = true;
      }
    });
  }

  // Bouton focus recherche depuis la porte "Je recherche"
  document.querySelectorAll('[data-focus-search]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.innerWidth < 1024) setDrawer(true);
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    });
  });

  // 4. Parcours (Découvrir / Apprendre / Chercher)
  const parcoursBtns = Array.from(document.querySelectorAll('.p2p-pill-btn[data-parcours]'));
  const navItems = Array.from(document.querySelectorAll('.p2p-nav__item[data-parcours-tags]'));

  function applyParcours(mode) {
    try {
      if (mode) localStorage.setItem(PARCOURS_KEY, mode);
      else localStorage.removeItem(PARCOURS_KEY);
    } catch (_) {}

    parcoursBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-parcours') === mode));
    navItems.forEach((li) => {
      if (!mode) {
        li.classList.remove('is-dimmed');
        return;
      }
      const tags = (li.getAttribute('data-parcours-tags') || '').split(',');
      li.classList.toggle('is-dimmed', !tags.includes(mode));
    });
  }

  parcoursBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-parcours');
      const current = localStorage.getItem(PARCOURS_KEY);
      if (mode === 'recherche') {
        applyParcours(current === mode ? '' : mode);
        if (searchInput) searchInput.focus();
      } else {
        applyParcours(current === mode ? '' : mode);
      }
    });
  });

  const savedParcours = localStorage.getItem(PARCOURS_KEY);
  if (savedParcours) applyParcours(savedParcours);

  // 5. Quiz interactifs
  function updateQuizScorebar() {
    const scoreEl = document.getElementById('p2p-quiz-score');
    const totalEl = document.getElementById('p2p-quiz-total');
    const allQuizzes = Array.from(document.querySelectorAll('.p2p-quiz[data-quiz-id]'));
    if (!scoreEl || !totalEl) return;
    let ok = 0;
    allQuizzes.forEach((q) => {
      const id = q.getAttribute('data-quiz-id');
      if (progress.quizzes[id] === true) ok += 1;
    });
    scoreEl.textContent = String(ok);
    totalEl.textContent = String(allQuizzes.length);
  }

  document.querySelectorAll('.p2p-quiz').forEach((quiz) => {
    const quizId = quiz.getAttribute('data-quiz-id') || '';
    const opts = Array.from(quiz.querySelectorAll('.p2p-quiz__opt'));
    const hintBtn = quiz.querySelector('.p2p-quiz__hint-btn');
    const hintBox = quiz.querySelector('.p2p-quiz__hint');
    const resetBtn = quiz.querySelector('.p2p-quiz__reset-btn');
    const feedback = quiz.querySelector('.p2p-quiz__feedback');

    if (hintBtn && hintBox) {
      hintBtn.addEventListener('click', () => {
        hintBox.hidden = !hintBox.hidden;
      });
    }

    function resetQuiz() {
      opts.forEach((o) => {
        o.disabled = false;
        o.classList.remove('is-correct', 'is-wrong');
      });
      if (feedback) {
        feedback.hidden = true;
        feedback.className = 'p2p-quiz__feedback';
        feedback.innerHTML = '';
      }
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        resetQuiz();
        if (quizId && quizId in progress.quizzes) {
          delete progress.quizzes[quizId];
          saveProgress(progress);
          updateQuizScorebar();
        }
      });
    }

    opts.forEach((opt) => {
      opt.addEventListener('click', () => {
        const isRight = opt.getAttribute('data-correct') === 'true';
        const explain = quiz.getAttribute('data-explain') || '';
        opts.forEach((o) => {
          o.disabled = true;
          if (o.getAttribute('data-correct') === 'true') o.classList.add('is-correct');
        });
        if (!isRight) opt.classList.add('is-wrong');
        if (feedback) {
          feedback.hidden = false;
          feedback.className = 'p2p-quiz__feedback ' + (isRight ? 'is-ok' : 'is-ko');
          feedback.innerHTML =
            (isRight ? '<strong>✅ Bien joué !</strong> ' : '<strong>💡 Pas tout à fait.</strong> ') + explain;
        }
        if (quizId) {
          progress.quizzes[quizId] = isRight;
          saveProgress(progress);
          updateQuizScorebar();
        }
      });
    });
  });

  // Filtres de niveau sur la page 10-quiz
  const levelFilterBtns = Array.from(document.querySelectorAll('[data-quiz-filter]'));
  if (levelFilterBtns.length) {
    levelFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const level = btn.getAttribute('data-quiz-filter');
        levelFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        document.querySelectorAll('.p2p-quiz[data-level]').forEach((q) => {
          q.hidden = level !== 'all' && q.getAttribute('data-level') !== level;
        });
        document.querySelectorAll('[data-level-group]').forEach((h) => {
          h.hidden = level !== 'all' && h.getAttribute('data-level-group') !== level;
        });
      });
    });
  }
  updateQuizScorebar();

  // 6. Lightbox images
  const lightbox = document.getElementById('p2p-lightbox');
  const lbImg = document.getElementById('p2p-lightbox-img');
  const lbCap = document.getElementById('p2p-lightbox-cap');
  const lbClose = document.getElementById('p2p-lightbox-close');

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  document.querySelectorAll('.p2p-content img').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lbImg) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      if (lbCap) lbCap.textContent = img.alt || '';
      lightbox.hidden = false;
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      setDrawer(false);
    }
  });

  // 7. Atelier interactif « Jouer à l'oreille — La note qui change tout » (Web Audio)
  const earLab = document.getElementById('p2p-ear-lab');
  if (earLab) {
    let audioCtx = null;
    function getCtx() {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }

    function midiToFreq(m) {
      return 440 * Math.pow(2, (m - 69) / 12);
    }

    // Timbre doux et constant (même timbre, même octave, même niveau)
    function playNote(midi, startOffset, dur, gainLevel) {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime + (startOffset || 0);
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      const f = midiToFreq(midi);
      osc1.frequency.setValueAtTime(f, now);
      osc2.frequency.setValueAtTime(f * 2, now);

      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.14, now);

      const peak = gainLevel || 0.16;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(peak * 0.55, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (dur || 0.95));

      osc1.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + (dur || 0.95) + 0.04);
      osc2.stop(now + (dur || 0.95) + 0.04);
    }

    function playChord(notes, offset) {
      const perVoice = notes.length ? 0.28 / Math.max(notes.length, 3) : 0.12;
      notes.forEach((m) => playNote(m, offset || 0, 1.05, perVoice));
    }

    const CHROMATIC_META = {
      0: { sym: '●', bg: '#fee2e2', fg: '#991b1b' }, // Do
      1: { sym: '◐', bg: '#ffedd5', fg: '#9a3412' },
      2: { sym: '▲', bg: '#fef3c7', fg: '#92400e' }, // Ré
      3: { sym: '◇', bg: '#ecfccb', fg: '#3f6212' }, // Mi♭
      4: { sym: '◆', bg: '#dcfce7', fg: '#166534' }, // Mi
      5: { sym: '■', bg: '#ccfbf1', fg: '#115e59' }, // Fa
      6: { sym: '◩', bg: '#cffafe', fg: '#155e75' }, // Fa♯
      7: { sym: '⬟', bg: '#e0f2fe', fg: '#075985' }, // Sol
      8: { sym: '✧', bg: '#e0e7ff', fg: '#3730a3' },
      9: { sym: '★', bg: '#dbeafe', fg: '#1d4ed8' }, // La (bleu + étoile)
    };

    const KEYS_CFG = {
      C: {
        name: 'Do',
        chord1: [60, 64, 67], // Do - Mi - Sol
        chord2: [60, 63, 67], // Do - Mi♭ - Sol
        reveal: 'La <strong>tierce descend d’un demi-ton</strong> (Mi → Mi♭) : on passe de <strong>Do majeur</strong> à <strong>Do mineur</strong>.',
        notes: [
          { m: 60, label: 'Do', sharp: false },
          { m: 61, label: 'Do♯', sharp: true },
          { m: 62, label: 'Ré', sharp: false },
          { m: 63, label: 'Mi♭', sharp: true },
          { m: 64, label: 'Mi', sharp: false },
          { m: 65, label: 'Fa', sharp: false },
          { m: 66, label: 'Fa♯', sharp: true },
          { m: 67, label: 'Sol', sharp: false },
          { m: 68, label: 'Sol♯', sharp: true },
          { m: 69, label: 'La', sharp: false },
        ],
      },
      D: {
        name: 'Ré',
        chord1: [62, 66, 69], // Ré - Fa♯ - La
        chord2: [62, 65, 69], // Ré - Fa - La
        reveal: 'Même rapport en Ré : la <strong>tierce descend d’un demi-ton</strong> (Fa♯ → Fa), de <strong>Ré majeur</strong> à <strong>Ré mineur</strong>. Votre oreille suit bien le rapport entre les notes !',
        notes: [
          { m: 62, label: 'Ré', sharp: false },
          { m: 63, label: 'Mi♭', sharp: true },
          { m: 64, label: 'Mi', sharp: false },
          { m: 65, label: 'Fa', sharp: false },
          { m: 66, label: 'Fa♯', sharp: true },
          { m: 67, label: 'Sol', sharp: false },
          { m: 68, label: 'Sol♯', sharp: true },
          { m: 69, label: 'La', sharp: false },
          { m: 70, label: 'Si♭', sharp: true },
          { m: 71, label: 'Si', sharp: false },
        ],
      },
    };

    let activeKey = 'C';
    let userNotes = [...KEYS_CFG.C.chord1];

    const kbEl = document.getElementById('p2p-ear-kb');
    const recMsg = document.getElementById('p2p-ear-rec-msg');
    const repMsg = document.getElementById('p2p-ear-rep-msg');
    const chromBtn = document.getElementById('p2p-ear-chromatic');

    function renderKeyboard() {
      if (!kbEl) return;
      const cfg = KEYS_CFG[activeKey];
      kbEl.innerHTML = cfg.notes
        .map((n) => {
          const pc = n.m % 12;
          const meta = CHROMATIC_META[pc] || { sym: '●', bg: '#f3f4f6', fg: '#374151' };
          const sel = userNotes.includes(n.m) ? ' is-selected' : '';
          const sharp = n.sharp ? ' p2p-ear__key--sharp' : '';
          return (
            '<button type="button" class="p2p-ear__key' +
            sharp +
            sel +
            '" data-midi="' +
            n.m +
            '">' +
            '<span class="p2p-ear__key-cue" style="background:' +
            meta.bg +
            ';color:' +
            meta.fg +
            '">' +
            meta.sym +
            '</span>' +
            '<span>' +
            n.label +
            '</span></button>'
          );
        })
        .join('');

      kbEl.querySelectorAll('.p2p-ear__key').forEach((btn) => {
        btn.addEventListener('click', () => {
          const m = Number(btn.getAttribute('data-midi'));
          playNote(m, 0, 0.7, 0.16);
          if (userNotes.includes(m)) {
            userNotes = userNotes.filter((x) => x !== m);
          } else {
            userNotes.push(m);
            userNotes.sort((a, b) => a - b);
          }
          renderKeyboard();
        });
      });
    }

    function setTonality(key) {
      activeKey = key;
      userNotes = [...KEYS_CFG[key].chord1];
      earLab.querySelectorAll('[data-ear-key]').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-ear-key') === key);
      });
      earLab.querySelectorAll('[data-ear-voice]').forEach((b) => {
        b.classList.remove('is-ok', 'is-ko');
      });
      if (recMsg) recMsg.hidden = true;
      if (repMsg) repMsg.hidden = true;
      renderKeyboard();
    }

    earLab.querySelectorAll('[data-ear-key]').forEach((btn) => {
      btn.addEventListener('click', () => setTonality(btn.getAttribute('data-ear-key')));
    });

    const play1 = document.getElementById('p2p-ear-play1');
    const play2 = document.getElementById('p2p-ear-play2');
    const playBoth = document.getElementById('p2p-ear-playboth');
    if (play1) play1.addEventListener('click', () => playChord(KEYS_CFG[activeKey].chord1, 0));
    if (play2) play2.addEventListener('click', () => playChord(KEYS_CFG[activeKey].chord2, 0));
    if (playBoth) {
      playBoth.addEventListener('click', () => {
        playChord(KEYS_CFG[activeKey].chord1, 0);
        playChord(KEYS_CFG[activeKey].chord2, 1.15);
      });
    }

    earLab.querySelectorAll('[data-ear-voice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const v = btn.getAttribute('data-ear-voice');
        earLab.querySelectorAll('[data-ear-voice]').forEach((b) => b.classList.remove('is-ok', 'is-ko'));
        const ok = v === 'mid';
        btn.classList.add(ok ? 'is-ok' : 'is-ko');
        if (recMsg) {
          recMsg.hidden = false;
          recMsg.className = 'p2p-ear__msg ' + (ok ? 'is-ok' : 'is-ko');
          recMsg.innerHTML = ok
            ? '<strong>✅ Exact !</strong> C’est bien la <strong>note du milieu</strong> qui descend d’un demi-ton. Essayez maintenant de la reproduire sur le clavier ci-dessous.'
            : '<strong>🎧 Réécoutez attentivement :</strong> la basse et la note aiguë restent immobiles. Enchaînez 1 → 2 et écoutez la voix du milieu.';
        }
      });
    });

    const playUser = document.getElementById('p2p-ear-playuser');
    const compareBtn = document.getElementById('p2p-ear-compare');
    const checkBtn = document.getElementById('p2p-ear-check');
    const resetBtn = document.getElementById('p2p-ear-reset');

    if (playUser) {
      playUser.addEventListener('click', () => {
        if (!userNotes.length) return;
        playChord(userNotes, 0);
      });
    }
    if (compareBtn) {
      compareBtn.addEventListener('click', () => {
        if (!userNotes.length) return;
        playChord(userNotes, 0);
        playChord(KEYS_CFG[activeKey].chord2, 1.15);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        userNotes = [...KEYS_CFG[activeKey].chord1];
        if (repMsg) repMsg.hidden = true;
        renderKeyboard();
      });
    }
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        const target = KEYS_CFG[activeKey].chord2;
        const ok =
          userNotes.length === target.length &&
          userNotes.every((n, i) => n === target[i]);
        if (repMsg) {
          repMsg.hidden = false;
          if (ok) {
            repMsg.className = 'p2p-ear__msg is-ok';
            repMsg.innerHTML =
              '<strong>✅ Bravo, vous avez reconstruit l’Accord 2 !</strong> ' +
              KEYS_CFG[activeKey].reveal +
              (activeKey === 'C' ? ' <em>Essayez maintenant en Ré pour vérifier que votre oreille suit le rapport.</em>' : '');
            playChord(target, 0);
          } else {
            repMsg.className = 'p2p-ear__msg is-ko';
            repMsg.innerHTML =
              '<strong>🎧 Pas encore tout à fait :</strong> utilisez <em>Écouter ma réponse à côté du modèle</em> pour comparer à l’oreille. Indice : gardez la 1re et la 3e note, et descendez la note du milieu d’une touche.';
          }
        }
      });
    }
    if (chromBtn) {
      chromBtn.addEventListener('click', () => {
        const active = earLab.classList.toggle('show-chromatic');
        chromBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    renderKeyboard();
  }
})();
