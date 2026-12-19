(function () {
  var LIGHT_DEFAULTS = {
    text: '#141414',
    muted: '#5a5a5a',
    border: 'rgba(0, 0, 0, 0.1)',
    tagBorder: 'rgba(0, 0, 0, 0.35)',
    dark: false
  };

  var PALETTES = [
    { id: 'foret',      name: '🌲 Forêt',      weight: 17, ink: '#2d5232', paper: '#f8f7f3', bg: '#e4e4e4', surface: '#ebebeb', rowHover: '#f3f3f3' },
    { id: 'indigo',     name: '🌌 Indigo',     weight: 17, ink: '#1e3a5f', paper: '#f4f6fa', bg: '#dfe5ee', surface: '#e9eef5', rowHover: '#f2f5fa' },
    { id: 'terracotta', name: '☀️ Terracotta', weight: 17, ink: '#8c3b2b', paper: '#faf5f2', bg: '#e9e1dc', surface: '#f1eae6', rowHover: '#f7f1ee' },
    { id: 'petrole',    name: '🌊 Pétrole',    weight: 17, ink: '#164e63', paper: '#f2f8f9', bg: '#dce7e9', surface: '#e7f0f2', rowHover: '#f0f7f8' },
    { id: 'prune',      name: '🪩 Prune',      weight: 17, ink: '#582f68', paper: '#f8f4fa', bg: '#e6e0eb', surface: '#efeaf3', rowHover: '#f6f2f9' },
    {
      id: 'horreur', name: '🩸 Horreur', weight: 5, dark: true,
      ink: '#ef4444', paper: '#16070a', bg: '#0e0507', surface: '#1a090d', rowHover: '#260d13',
      text: '#fde8e8', muted: '#e5a3a8', border: 'rgba(239, 68, 68, 0.28)', tagBorder: 'rgba(239, 68, 68, 0.55)'
    },
    {
      id: 'sexy', name: '⚡ Sexy', weight: 5, dark: true,
      ink: '#ff2a9d', paper: '#1d0726', bg: '#13051a', surface: '#22092e', rowHover: '#2e0d3d',
      text: '#fff0f8', muted: '#f5a8d4', border: 'rgba(255, 42, 157, 0.34)', tagBorder: 'rgba(255, 42, 157, 0.6)'
    },
    {
      id: 'geek', name: '👾 Geek', weight: 5, dark: true,
      ink: '#22ff88', paper: '#07140d', bg: '#050d08', surface: '#0a1b12', rowHover: '#10291b',
      text: '#d8fce8', muted: '#74d6a3', border: 'rgba(34, 255, 136, 0.28)', tagBorder: 'rgba(34, 255, 136, 0.55)'
    }
  ];

  var svgCache = {};

  function pickDifferent(len, storageKey) {
    if (len <= 1) return 0;
    var last = -1;
    try { last = parseInt(sessionStorage.getItem(storageKey), 10); } catch (e) {}
    var idx = Math.floor(Math.random() * len);
    if (idx === last) idx = (idx + 1 + Math.floor(Math.random() * (len - 1))) % len;
    try { sessionStorage.setItem(storageKey, String(idx)); } catch (e) {}
    return idx;
  }

  function applyPalette(p) {
    var root = document.documentElement;
    var isDark = Boolean(p.dark);
    root.setAttribute('data-ambiance', p.id);
    root.setAttribute('data-ambiance-dark', isDark ? 'true' : 'false');
    root.style.setProperty('--bg', p.bg);
    root.style.setProperty('--surface', p.surface);
    root.style.setProperty('--row-hover', p.rowHover || p.surface);
    root.style.setProperty('--text', p.text || LIGHT_DEFAULTS.text);
    root.style.setProperty('--muted', p.muted || LIGHT_DEFAULTS.muted);
    root.style.setProperty('--border', p.border || LIGHT_DEFAULTS.border);
    root.style.setProperty('--tag-border', p.tagBorder || LIGHT_DEFAULTS.tagBorder);
    root.style.setProperty('--visit-ink', p.ink);
    root.style.setProperty('--visit-paper', p.paper);
    var badge = document.getElementById('artn0artAmbianceLabel');
    if (badge) badge.textContent = 'Ambiance : ' + p.name;
    try {
      window.dispatchEvent(new CustomEvent('artn0art:ambiance', { detail: p }));
    } catch (e) {}
  }

  function loadInlineSvg(url, palette, container, altText) {
    function render(raw) {
      var tinted = raw
        .replace(/#2d5232/gi, palette.ink)
        .replace(/#f8f7f3/gi, palette.paper);
      container.innerHTML = tinted;
      var svg = container.querySelector('svg');
      if (svg) {
        svg.setAttribute('role', 'img');
        if (altText) svg.setAttribute('aria-label', altText);
        svg.classList.add('device-thumb__svg');
      }
    }
    if (svgCache[url]) {
      render(svgCache[url]);
      return;
    }
    fetch(url)
      .then(function (r) { return r.ok ? r.text() : Promise.reject(); })
      .then(function (txt) {
        svgCache[url] = txt;
        render(txt);
      })
      .catch(function () {});
  }

  function pickWeightedPalette(storageKey) {
    var last = -1;
    try { last = parseInt(sessionStorage.getItem(storageKey), 10); } catch (e) {}
    var total = 0;
    for (var i = 0; i < PALETTES.length; i++) {
      if (i !== last) total += (PALETTES[i].weight || 10);
    }
    var r = Math.random() * total;
    var acc = 0;
    var chosen = 0;
    for (var j = 0; j < PALETTES.length; j++) {
      if (j === last) continue;
      acc += (PALETTES[j].weight || 10);
      if (r <= acc) { chosen = j; break; }
    }
    try { sessionStorage.setItem(storageKey, String(chosen)); } catch (e) {}
    return chosen;
  }

  function randomizeHome(forcedId) {
    var urlTheme = '';
    try { urlTheme = new URLSearchParams(location.search).get('theme') || ''; } catch (e) {}
    var target = forcedId || urlTheme;
    var pIdx = -1;
    if (target) {
      pIdx = PALETTES.findIndex(function (x) { return x.id === target; });
    }
    if (pIdx < 0) pIdx = pickWeightedPalette('artn0art_palette_idx');
    var palette = PALETTES[pIdx];
    applyPalette(palette);

    var thumbs = document.querySelectorAll('.device-thumb[data-variants]');
    thumbs.forEach(function (thumb, i) {
      var raw = thumb.getAttribute('data-variants');
      var list;
      try { list = JSON.parse(raw); } catch (e) { return; }
      if (!Array.isArray(list) || !list.length) return;

      var cardId = (thumb.closest('.device-card') && thumb.closest('.device-card').id) || ('card_' + i);
      var vIdx = pickDifferent(list.length, 'artn0art_var_' + cardId);
      var url = list[vIdx];
      var existingImg = thumb.querySelector('img');
      var altText = (existingImg && existingImg.getAttribute('alt')) || thumb.getAttribute('data-alt') || '';
      if (altText) thumb.setAttribute('data-alt', altText);

      if (/\.svg(\?|$)/i.test(url)) {
        thumb.style.background = palette.paper;
        loadInlineSvg(url, palette, thumb, altText);
      } else if (/-mask\.png(\?|$)/i.test(url)) {
        thumb.style.background = palette.paper;
        thumb.innerHTML =
          '<div class="device-thumb__mask" role="img" aria-label="' + altText.replace(/"/g, '&quot;') + '"' +
          ' style="-webkit-mask-image:url(\'' + url + '\');mask-image:url(\'' + url + '\');"></div>';
      } else {
        if (existingImg) {
          existingImg.src = url;
        } else {
          thumb.innerHTML = '<img src="' + url + '" alt="' + altText.replace(/"/g, '&quot;') + '" loading="eager" decoding="async">';
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', randomizeHome);
  } else {
    randomizeHome();
  }

  document.addEventListener('click', function (e) {
    if (!e.target) return;
    if (e.target.closest('#artn0artAmbianceBtn')) {
      randomizeHome();
      return;
    }
    var q = e.target.closest('[data-set-ambiance]');
    if (q) {
      randomizeHome(q.getAttribute('data-set-ambiance'));
    }
  });
})();
