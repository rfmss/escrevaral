/* Ornamentos das Belas Letras: cantoneiras, varão vitoriano e colofão em SVG puro ES5.
 * Sempre periféricos, sem bloquear cliques, leitura ou escrita; zero rede e custo mínimo. */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};
  var NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs) {
    var el = document.createElementNS ? document.createElementNS(NS, tag) : document.createElement(tag);
    if (attrs) {
      var k;
      for (k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    return el;
  }

  /* Cantoneira filigranada Alphonse Mucha × Eternos (56x56, espelhável via CSS) */
  function createCorner(position) {
    var wrap = document.createElement('span');
    wrap.className = 'esc-bl-corner esc-bl-corner-' + (position || 'tl');
    wrap.setAttribute('aria-hidden', 'true');
    var svg = svgEl('svg', { viewBox: '0 0 56 56', fill: 'none', 'aria-hidden': 'true', focusable: 'false' });
    /* Dupla haste sinuosa Art Nouveau em L */
    svg.appendChild(svgEl('path', { d: 'M4 52 C4 34, 4 16, 6 10 C8 6, 10 4, 16 4 L52 4', stroke: 'currentColor', 'stroke-width': '1.15', 'stroke-linecap': 'round' }));
    svg.appendChild(svgEl('path', { d: 'M8.5 44 C8.5 29, 8.5 16, 10.5 11.5 C12 8.8, 14 8.5, 20 8.5 L44 8.5', stroke: 'currentColor', 'stroke-width': '0.7', opacity: '0.68', 'stroke-linecap': 'round' }));
    /* Fios orbitais dos Eternos acompanhando a curva do vértice */
    svg.appendChild(svgEl('path', { d: 'M18 4 C14 14, 14 14, 4 18', stroke: 'currentColor', 'stroke-width': '0.6', opacity: '0.52' }));
    svg.appendChild(svgEl('path', { d: 'M26 4 C20 13, 13 20, 4 26', stroke: 'currentColor', 'stroke-width': '0.5', opacity: '0.38' }));
    /* Estrela-losango de 4 pontas no vértice (detalhe joia) */
    svg.appendChild(svgEl('path', { d: 'M15.5 11.5 L17.3 15.5 L21.3 17.3 L17.3 19.1 L15.5 23.1 L13.7 19.1 L9.7 17.3 L13.7 15.5 Z', fill: 'currentColor', opacity: '0.84' }));
    /* Volutas botânicas Mucha nos terminais */
    svg.appendChild(svgEl('path', { d: 'M26 4 C30 9, 34 8.5, 37 5.8 M4 26 C9 30, 8.5 34, 5.8 37', stroke: 'currentColor', 'stroke-width': '0.8', 'stroke-linecap': 'round', opacity: '0.78' }));
    /* Pontos de arremate nas pontas */
    svg.appendChild(svgEl('circle', { cx: '52', cy: '4', r: '1.35', fill: 'currentColor' }));
    svg.appendChild(svgEl('circle', { cx: '4', cy: '52', r: '1.35', fill: 'currentColor' }));
    wrap.appendChild(svg);
    return wrap;
  }

  /* Anexa as 4 cantoneiras silenciosas a um contêiner (position: relative) */
  function attachCorners(parent, variant) {
    if (!parent || !document.createElement) { return; }
    var frame = document.createElement('div');
    frame.className = 'esc-bl-frame' + (variant ? ' esc-bl-frame-' + variant : '');
    frame.setAttribute('aria-hidden', 'true');
    var positions = ['tl', 'tr', 'bl', 'br'], i;
    for (i = 0; i < positions.length; i += 1) {
      frame.appendChild(createCorner(positions[i]));
    }
    parent.appendChild(frame);
    return frame;
  }

  /* Varão Art Nouveau × Eternos (stair rod): hastes esguias com volutas sinuosas e ponta-de-pena central */
  function createStairRod(variant) {
    var wrap = document.createElement('div');
    wrap.className = 'esc-bl-rod' + (variant ? ' esc-bl-rod-' + variant : '');
    wrap.setAttribute('aria-hidden', 'true');
    var svg = svgEl('svg', { viewBox: '0 0 360 18', preserveAspectRatio: 'xMidYMid meet', fill: 'none', 'aria-hidden': 'true', focusable: 'false' });
    /* Pináculo esquerdo */
    svg.appendChild(svgEl('circle', { cx: '5', cy: '9', r: '2.2', fill: 'currentColor', opacity: '0.85' }));
    svg.appendChild(svgEl('path', { d: 'M10 5.5 L10 12.5 M13 6.5 L13 11.5', stroke: 'currentColor', 'stroke-width': '1', 'stroke-linecap': 'round' }));
    /* Haste esquerda + voluta Mucha */
    svg.appendChild(svgEl('line', { x1: '13', y1: '9', x2: '154', y2: '9', stroke: 'currentColor', 'stroke-width': '0.9', opacity: '0.76' }));
    svg.appendChild(svgEl('path', { d: 'M126 9 C136 3.5, 147 4.2, 157 9 C147 13.8, 136 14.5, 126 9', stroke: 'currentColor', 'stroke-width': '0.65', opacity: '0.54' }));
    /* Medalhão central (halo orbital + losango ponta-de-pena) */
    svg.appendChild(svgEl('circle', { cx: '164', cy: '9', r: '1.2', fill: 'currentColor', opacity: '0.72' }));
    svg.appendChild(svgEl('circle', { cx: '180', cy: '9', r: '7.5', stroke: 'currentColor', 'stroke-width': '0.6', opacity: '0.45' }));
    svg.appendChild(svgEl('path', { d: 'M180 2.5 L186.5 9 L180 15.5 L173.5 9 Z', stroke: 'currentColor', 'stroke-width': '1', fill: 'none' }));
    svg.appendChild(svgEl('path', { d: 'M180 5.8 L182.6 9 L180 12.2 L177.4 9 Z', fill: 'currentColor', opacity: '0.86' }));
    svg.appendChild(svgEl('circle', { cx: '196', cy: '9', r: '1.2', fill: 'currentColor', opacity: '0.72' }));
    /* Haste direita + voluta Mucha */
    svg.appendChild(svgEl('path', { d: 'M234 9 C224 3.5, 213 4.2, 203 9 C213 13.8, 224 14.5, 234 9', stroke: 'currentColor', 'stroke-width': '0.65', opacity: '0.54' }));
    svg.appendChild(svgEl('line', { x1: '206', y1: '9', x2: '347', y2: '9', stroke: 'currentColor', 'stroke-width': '0.9', opacity: '0.76' }));
    /* Pináculo direito */
    svg.appendChild(svgEl('path', { d: 'M347 6.5 L347 11.5 M350 5.5 L350 12.5', stroke: 'currentColor', 'stroke-width': '1', 'stroke-linecap': 'round' }));
    svg.appendChild(svgEl('circle', { cx: '355', cy: '9', r: '2.2', fill: 'currentColor', opacity: '0.85' }));
    wrap.appendChild(svg);
    return wrap;
  }

  /* Colofão literário de encerramento (livro aberto + pena + halo Art Nouveau × Eternos) */
  function createColophon() {
    var wrap = document.createElement('div');
    wrap.className = 'esc-bl-colophon';
    wrap.setAttribute('aria-hidden', 'true');
    var svg = svgEl('svg', { viewBox: '0 0 200 32', fill: 'none', 'aria-hidden': 'true', focusable: 'false' });
    /* Volutas laterais Alphonse Mucha + fios oscilantes Eternos */
    svg.appendChild(svgEl('path', { d: 'M14 16 C32 16, 44 7, 66 16 C48 20, 34 21, 14 16 Z', stroke: 'currentColor', 'stroke-width': '0.85', opacity: '0.66' }));
    svg.appendChild(svgEl('path', { d: 'M186 16 C168 16, 156 7, 134 16 C152 20, 166 21, 186 16 Z', stroke: 'currentColor', 'stroke-width': '0.85', opacity: '0.66' }));
    svg.appendChild(svgEl('path', { d: 'M24 16 C42 9, 56 10, 74 16 M176 16 C158 9, 144 10, 126 16', stroke: 'currentColor', 'stroke-width': '0.55', opacity: '0.45' }));
    /* Halo orbital central */
    svg.appendChild(svgEl('circle', { cx: '100', cy: '16', r: '12.5', stroke: 'currentColor', 'stroke-width': '0.7', opacity: '0.52' }));
    svg.appendChild(svgEl('circle', { cx: '100', cy: '16', r: '9.5', stroke: 'currentColor', 'stroke-width': '0.55', opacity: '0.38' }));
    /* Silhueta de livro aberto + bico de pena literária ao centro */
    svg.appendChild(svgEl('path', { d: 'M86 21 C91 18.5, 96 18.5, 100 21 C104 18.5, 109 18.5, 114 21 L114 13 C109 11, 104 11, 100 13.5 C96 11, 91 11, 86 13 Z', stroke: 'currentColor', 'stroke-width': '0.95', fill: 'currentColor', 'fill-opacity': '0.12' }));
    svg.appendChild(svgEl('path', { d: 'M100 4 L103 11.5 L100 14 L97 11.5 Z', fill: 'currentColor', opacity: '0.88' }));
    svg.appendChild(svgEl('line', { x1: '100', y1: '13.5', x2: '100', y2: '21', stroke: 'currentColor', 'stroke-width': '0.85' }));
    /* Estrelas de remate */
    svg.appendChild(svgEl('circle', { cx: '8', cy: '16', r: '1.3', fill: 'currentColor', opacity: '0.72' }));
    svg.appendChild(svgEl('circle', { cx: '192', cy: '16', r: '1.3', fill: 'currentColor', opacity: '0.72' }));
    wrap.appendChild(svg);
    return wrap;
  }

  /* Parallax leve APENAS no arbusto da esquerda, vinculado somente à rolagem dos cadernos.
   * Zero mousemove, zero getBoundingClientRect, zero rAF em repouso. */
  function initEstanteParallax() {
    if (typeof document === 'undefined' || !document.getElementById) { return; }
    var gabinete = document.getElementById('gabinete');
    if (!gabinete || gabinete.getAttribute('data-parallax-ready') === '1') { return; }
    var bush = gabinete.querySelector('.esc-cafe-bush');
    var list = document.getElementById('notebook-list');
    if (!bush || !list) { return; }
    if (typeof window !== 'undefined' && window.matchMedia) {
      try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
      } catch (e) {}
    }
    gabinete.setAttribute('data-parallax-ready', '1');

    var scheduled = false;
    function updateBush() {
      scheduled = false;
      var st = list.scrollTop || 0;
      var shift = st * 0.12;
      if (shift > 18) { shift = 18; }
      if (shift < 0) { shift = 0; }
      bush.style.transform = shift > 0.1 ? 'translate3d(0,' + (-shift).toFixed(1) + 'px,0)' : '';
    }

    if (list.addEventListener) {
      list.addEventListener('scroll', function () {
        if (scheduled) { return; }
        scheduled = true;
        if (root.requestAnimationFrame) {
          root.requestAnimationFrame(updateBush);
        } else {
          updateBush();
        }
      }, { passive: true });
    }
  }

  /* Adornos artesanais em SVG puro nas plaquinhas suspensas da Estante
   * (referência: máquina de escrever do Escrevaral × Os Eternos × AFK Journey). */
  function createPlaqueWing(side) {
    var span = document.createElement('span');
    span.className = 'esc-plaque-wing esc-plaque-wing-' + side;
    span.setAttribute('aria-hidden', 'true');
    var svg = svgEl('svg', { viewBox: '0 0 22 36', fill: 'none', 'aria-hidden': 'true', focusable: 'false' });
    /* Moldura chanfrada externa + filete interno duplo */
    svg.appendChild(svgEl('path', {
      d: 'M21 2.5 H7.5 L2.5 7.5 V28.5 L7.5 33.5 H21',
      stroke: '#e5c67e', 'stroke-width': '1.15', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }));
    svg.appendChild(svgEl('path', {
      d: 'M21 5.5 H9 L5.5 9 V27 L9 30.5 H21',
      stroke: '#caa252', 'stroke-width': '0.65', opacity: '0.75'
    }));
    /* Arco orbital fino dos Eternos + voluta botânica da máquina */
    svg.appendChild(svgEl('path', {
      d: 'M14 5.5 C7.5 10.5, 7.5 25.5, 14 30.5',
      stroke: '#f0d693', 'stroke-width': '0.7', opacity: '0.72'
    }));
    svg.appendChild(svgEl('path', {
      d: 'M18.5 7 C13 12, 13 24, 18.5 29',
      stroke: '#b68d40', 'stroke-width': '0.55', opacity: '0.56'
    }));
    /* Estrela-losango de 4 pontas (Eternos) centralizada na aba */
    svg.appendChild(svgEl('path', {
      d: 'M9.5 13.5 L10.7 16.8 L14 18 L10.7 19.2 L9.5 22.5 L8.3 19.2 L5 18 L8.3 16.8 Z',
      fill: '#f2d998', opacity: '0.92'
    }));
    /* Parafuso/rebite torneado de latão no canto superior (ref. máquina de escrever) */
    svg.appendChild(svgEl('circle', { cx: '14.5', cy: '7.5', r: '1.8', fill: '#1b2b20', stroke: '#e8ca82', 'stroke-width': '0.85' }));
    svg.appendChild(svgEl('line', { x1: '13.5', y1: '6.6', x2: '15.5', y2: '8.4', stroke: '#e8ca82', 'stroke-width': '0.65' }));
    /* Micro-ponto inferior de equilíbrio */
    svg.appendChild(svgEl('circle', { cx: '14.5', cy: '28.5', r: '1.1', fill: '#d8b468', opacity: '0.82' }));
    span.appendChild(svg);
    return span;
  }

  function initEstantePlaques() {
    if (typeof document === 'undefined' || !document.getElementById) { return; }
    var ids = ['project-new', 'desktop-organize', 'volume-new', 'reminder-new'], i, btn;
    for (i = 0; i < ids.length; i += 1) {
      btn = document.getElementById(ids[i]);
      if (!btn || btn.getAttribute('data-plaque-ready') === '1') { continue; }
      btn.setAttribute('data-plaque-ready', '1');
      btn.appendChild(createPlaqueWing('l'));
      btn.appendChild(createPlaqueWing('r'));
    }
  }

  /* Intercepta tooltips nativos (title) na tela inicial da Estante e exibe balão no tema Escrevaral. */
  function initEstanteTooltips() {
    if (typeof document === 'undefined' || !document.body) { return; }
    if (document.body.getAttribute('data-esc-tips-ready') === '1') { return; }
    document.body.setAttribute('data-esc-tips-ready', '1');

    var tip = document.createElement('div');
    tip.id = 'esc-tip';
    tip.className = 'esc-tip';
    tip.setAttribute('role', 'tooltip');
    tip.hidden = true;
    document.body.appendChild(tip);

    var activeTarget = null;
    var showTimer = 0;

    function isInEstanteScope(el) {
      if (!document.body || document.body.getAttribute('data-view') !== 'gabinete') { return false; }
      if (!el || el.nodeType !== 1) { return false; }
      if (el.closest) {
        return !!el.closest('#gabinete, #location-path, #system-bar');
      }
      return true;
    }

    function absorbTitle(el) {
      if (!el || el.nodeType !== 1 || !el.getAttribute) { return ''; }
      var nativeTitle = el.getAttribute('title');
      if (nativeTitle) {
        el.setAttribute('data-esc-tip', nativeTitle);
        el.removeAttribute('title');
      }
      return el.getAttribute('data-esc-tip') || '';
    }

    function sweepInitialTitles() {
      var nodes = document.querySelectorAll('#gabinete [title], #location-path [title], #system-bar [title]'), i;
      for (i = 0; i < nodes.length; i += 1) {
        absorbTitle(nodes[i]);
      }
    }

    function findTipOwner(start) {
      var cur = start;
      while (cur && cur !== document.body && cur.nodeType === 1) {
        if (cur.getAttribute('title') || cur.getAttribute('data-esc-tip')) {
          return cur;
        }
        cur = cur.parentNode;
      }
      return null;
    }

    function clearTimer() {
      if (showTimer) {
        root.clearTimeout(showTimer);
        showTimer = 0;
      }
    }

    function hideTip() {
      clearTimer();
      activeTarget = null;
      tip.hidden = true;
      tip.removeAttribute('data-show');
    }

    function positionAndShow(el, copy) {
      if (!el || !copy || !isInEstanteScope(el)) { hideTip(); return; }
      tip.textContent = copy;
      tip.hidden = false;
      var rect = el.getBoundingClientRect();
      var vw = root.innerWidth || document.documentElement.clientWidth || 1024;
      var vh = root.innerHeight || document.documentElement.clientHeight || 768;
      var tw = tip.offsetWidth || 160;
      var th = tip.offsetHeight || 28;
      var left = rect.left + (rect.width - tw) / 2;
      if (left < 10) { left = 10; }
      if (left + tw > vw - 10) { left = vw - tw - 10; }
      var top = rect.top - th - 10;
      if (top < 10) { top = rect.bottom + 10; }
      if (top + th > vh - 10) { top = Math.max(10, vh - th - 10); }
      tip.style.left = Math.round(left) + 'px';
      tip.style.top = Math.round(top) + 'px';
      tip.setAttribute('data-show', '1');
    }

    function scheduleShow(el, immediate) {
      if (!isInEstanteScope(el)) { return; }
      var copy = absorbTitle(el);
      if (!copy) { return; }
      activeTarget = el;
      clearTimer();
      if (immediate) {
        positionAndShow(el, copy);
      } else {
        showTimer = root.setTimeout(function () {
          showTimer = 0;
          if (activeTarget === el) {
            positionAndShow(el, copy);
          }
        }, 200);
      }
    }

    sweepInitialTitles();

    document.addEventListener('mouseover', function (ev) {
      var t = ev.target;
      if (!isInEstanteScope(t)) {
        if (activeTarget) { hideTip(); }
        return;
      }
      var owner = findTipOwner(t);
      if (!owner) {
        if (activeTarget) { hideTip(); }
        return;
      }
      absorbTitle(owner);
      if (owner === activeTarget) { return; }
      scheduleShow(owner, false);
    }, true);

    document.addEventListener('mouseout', function (ev) {
      if (!activeTarget) { return; }
      var rel = ev.relatedTarget;
      if (rel && activeTarget.contains && activeTarget.contains(rel)) { return; }
      hideTip();
    }, true);

    document.addEventListener('focusin', function (ev) {
      var owner = findTipOwner(ev.target);
      if (owner && isInEstanteScope(owner)) {
        scheduleShow(owner, true);
      }
    }, true);

    document.addEventListener('focusout', hideTip, true);
    document.addEventListener('mousedown', hideTip, true);
    document.addEventListener('click', hideTip, true);
    document.addEventListener('scroll', hideTip, true);
    document.addEventListener('keydown', function (ev) {
      if (ev.keyCode === 27) { hideTip(); }
    }, true);
  }

  function initEstanteAll() {
    initEstanteParallax();
    initEstantePlaques();
    initEstanteTooltips();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initEstanteAll);
    } else {
      initEstanteAll();
    }
  }

  root.Escr.ornaments = {
    attachCorners: attachCorners,
    createCorner: createCorner,
    createStairRod: createStairRod,
    createColophon: createColophon,
    initEstanteParallax: initEstanteParallax,
    initEstantePlaques: initEstantePlaques,
    initEstanteTooltips: initEstanteTooltips
  };
}(typeof window !== 'undefined' ? window : this));
