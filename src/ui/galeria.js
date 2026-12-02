/* Galeria Literária — Salão Nobre (Álbum de Saquinhos Eternos × AFK Journey) → Palco 3D (efeito tilt-shift). ES5 estrito. */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};
  var E = root.Escr;

  var ROMAN = ['I', 'II', 'III'];

  function mk(tag, cls, txt) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (typeof txt !== 'undefined' && txt !== null) { el.textContent = String(txt); }
    return el;
  }

  function svgEl(tag, attrs) {
    var ns = 'http://www.w3.org/2000/svg';
    var el = document.createElementNS(ns, tag);
    var k;
    if (attrs) {
      for (k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          el.setAttribute(k, String(attrs[k]));
        }
      }
    }
    return el;
  }

  /* Emblema astrolábio geométrico Eternos para o topo solene do Salão */
  function buildCrestSvg() {
    var s = svgEl('svg', { 'class': 'gal-crest-svg', viewBox: '0 0 180 28', 'aria-hidden': 'true' });
    s.appendChild(svgEl('line', { x1: '4', y1: '14', x2: '68', y2: '14', stroke: 'currentColor', 'stroke-width': '1' }));
    s.appendChild(svgEl('line', { x1: '112', y1: '14', x2: '176', y2: '14', stroke: 'currentColor', 'stroke-width': '1' }));
    s.appendChild(svgEl('polygon', { points: '90,3 102,14 90,25 78,14', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.3' }));
    s.appendChild(svgEl('polygon', { points: '90,7 97,14 90,21 83,14', fill: 'currentColor', opacity: '0.28' }));
    s.appendChild(svgEl('circle', { cx: '90', cy: '14', r: '2.2', fill: 'currentColor' }));
    s.appendChild(svgEl('polygon', { points: '66,14 70,11 74,14 70,17', fill: 'currentColor' }));
    s.appendChild(svgEl('polygon', { points: '106,14 110,11 114,14 110,17', fill: 'currentColor' }));
    return s;
  }

  /* Borda serrilhada de saquinho de figurinhas (topo ou base) */
  function buildZigzagSvg(flip) {
    var s = svgEl('svg', { 'class': 'gal-pack-teeth' + (flip ? ' is-bottom' : ' is-top'), viewBox: '0 0 200 10', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    var pts = [], x;
    if (!flip) {
      pts.push('0,10');
      for (x = 0; x < 200; x += 10) {
        pts.push((x + 5) + ',0');
        pts.push((x + 10) + ',10');
      }
      pts.push('200,10');
    } else {
      pts.push('0,0');
      for (x = 0; x < 200; x += 10) {
        pts.push((x + 5) + ',10');
        pts.push((x + 10) + ',0');
      }
      pts.push('200,0');
    }
    s.appendChild(svgEl('polygon', { points: pts.join(' '), fill: 'currentColor' }));
    return s;
  }

  /* Filigrana geométrica Eternos sutil gravada no saquinho */
  function buildPackFiligreeSvg() {
    var s = svgEl('svg', { 'class': 'gal-pack-filigree', viewBox: '0 0 200 260', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    s.appendChild(svgEl('rect', { x: '10', y: '10', width: '180', height: '240', fill: 'none', stroke: 'currentColor', 'stroke-width': '1', opacity: '0.45' }));
    s.appendChild(svgEl('rect', { x: '15', y: '15', width: '170', height: '230', fill: 'none', stroke: 'currentColor', 'stroke-width': '0.6', opacity: '0.28' }));
    /* Arco geométrico Eternos atrás da silhueta */
    s.appendChild(svgEl('path', { d: 'M30,174 L30,78 Q100,26 170,78 L170,174', fill: 'none', stroke: 'currentColor', 'stroke-width': '1', opacity: '0.35' }));
    s.appendChild(svgEl('polygon', { points: '100,28 106,34 100,40 94,34', fill: 'currentColor', opacity: '0.5' }));
    /* Cantos gravados */
    s.appendChild(svgEl('path', { d: 'M10,28 L28,10 M190,28 L172,10 M10,232 L28,250 M190,232 L172,250', stroke: 'currentColor', 'stroke-width': '1', opacity: '0.45' }));
    return s;
  }

  /* Cantoneiras ornamentais Eternos em SVG para placas desbloqueadas e fichinha */
  function addNobleCorners(box) {
    var pos = ['tl', 'tr', 'bl', 'br'], i, c, s;
    for (i = 0; i < pos.length; i += 1) {
      c = mk('span', 'gal-ec gal-ec-' + pos[i]);
      s = svgEl('svg', { viewBox: '0 0 20 20', 'aria-hidden': 'true' });
      s.appendChild(svgEl('path', { d: 'M1,19 L1,1 L19,1 M5,14 L5,5 L14,5', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.4' }));
      s.appendChild(svgEl('polygon', { points: '5,5 8,5 5,8', fill: 'currentColor' }));
      c.appendChild(s);
      box.appendChild(c);
    }
  }

  /* Astrolábio de Latão Eternos × AFK Journey para limite visual da rotação */
  function buildAstrolabeRail() {
    var wrap = mk('div', 'gal-astro');
    var msg = mk('div', 'gal-astro-msg', '✦ Limite da rotação ✦');
    wrap.appendChild(msg);

    var track = mk('div', 'gal-astro-track');
    var svg = svgEl('svg', { 'class': 'gal-astro-svg', viewBox: '0 0 340 36', 'aria-hidden': 'true' });

    svg.appendChild(svgEl('line', { x1: '28', y1: '18', x2: '312', y2: '18', 'class': 'gal-astro-wire' }));
    svg.appendChild(svgEl('line', { x1: '46', y1: '14', x2: '294', y2: '14', 'class': 'gal-astro-wire-sub' }));
    svg.appendChild(svgEl('line', { x1: '46', y1: '22', x2: '294', y2: '22', 'class': 'gal-astro-wire-sub' }));

    var ticks = [78, 124, 170, 216, 262], ti;
    for (ti = 0; ti < ticks.length; ti += 1) {
      var h = ticks[ti] === 170 ? 6.5 : 3.5;
      svg.appendChild(svgEl('line', { x1: ticks[ti], y1: 18 - h, x2: ticks[ti], y2: 18 + h, 'class': 'gal-astro-tick' }));
    }

    var stopL = svgEl('g', { 'class': 'gal-astro-stop' });
    stopL.appendChild(svgEl('path', { d: 'M26,6 L15,18 L26,30 L29,27 L20,18 L29,9 Z' }));
    stopL.appendChild(svgEl('polygon', { points: '8,18 13.5,12.5 19,18 13.5,23.5' }));
    svg.appendChild(stopL);

    var stopR = svgEl('g', { 'class': 'gal-astro-stop' });
    stopR.appendChild(svgEl('path', { d: 'M314,6 L325,18 L314,30 L311,27 L320,18 L311,9 Z' }));
    stopR.appendChild(svgEl('polygon', { points: '332,18 326.5,12.5 321,18 326.5,23.5' }));
    svg.appendChild(stopR);

    var knob = svgEl('g', { 'class': 'gal-astro-knob', transform: 'translate(170,18)' });
    knob.appendChild(svgEl('polygon', { points: '0,-12 12,0 0,12 -12,0', 'class': 'gal-astro-outer' }));
    knob.appendChild(svgEl('polygon', { points: '0,-6.5 6.5,0 0,6.5 -6.5,0', 'class': 'gal-astro-inner' }));
    knob.appendChild(svgEl('circle', { cx: '0', cy: '0', r: '2.3', 'class': 'gal-astro-core' }));
    svg.appendChild(knob);

    track.appendChild(svg);
    wrap.appendChild(track);

    return {
      el: wrap,
      update: function (norm, hitSide, hitFlash) {
        var x = 34 + norm * 272;
        knob.setAttribute('transform', 'translate(' + x.toFixed(1) + ',18)');
        var atL = hitSide === -1 && hitFlash > 0.02;
        var atR = hitSide === 1 && hitFlash > 0.02;
        stopL.setAttribute('class', atL ? 'gal-astro-stop is-hit' : 'gal-astro-stop');
        stopR.setAttribute('class', atR ? 'gal-astro-stop is-hit' : 'gal-astro-stop');
        knob.setAttribute('class', (atL || atR) ? 'gal-astro-knob is-hit' : 'gal-astro-knob');
        msg.className = (atL || atR) ? 'gal-astro-msg is-on' : 'gal-astro-msg';
      }
    };
  }

  E.mountGaleria = function (opts) {
    opts = opts || {};
    var data = E.galeriaData;
    var sil = E.galeriaSilhuetas;
    if (!data || !sil) { return null; }

    var tracker = opts.tracker;
    var overlay = null;
    var viewMode = 'album'; /* 'album' | 'stage' */
    var dioramaInst = null;
    var albumWrap = null;
    var stageWrap = null;
    var toastEl = null;
    var toastTimer = null;
    var countEl = null;
    var timeEl = null;
    var progressBar = null;
    var progressLabel = null;
    var resizeBound = null;
    var keyBound = null;
    var prevFocus = null;

    function isOpen() { return !!(overlay && !overlay.hidden); }

    function destroyDiorama() {
      if (dioramaInst) {
        try { dioramaInst.destroy(); } catch (ignore) {}
        dioramaInst = null;
      }
    }

    function showSealNotice(msg) {
      if (!toastEl) { return; }
      toastEl.textContent = msg;
      toastEl.className = 'gal-seal-notice is-on';
      if (toastTimer) { root.clearTimeout(toastTimer); }
      toastTimer = root.setTimeout(function () {
        if (toastEl) { toastEl.className = 'gal-seal-notice'; }
      }, 3200);
    }

    function updateAlbumStats(snap) {
      if (!snap) { return; }
      if (countEl) { countEl.textContent = snap.unlockedCount + ' / ' + snap.totalCount; }
      if (timeEl) { timeEl.textContent = snap.formattedTime + ' trabalhando na oficina'; }
      if (progressBar && progressLabel) {
        if (!snap.nextOrder) {
          progressBar.style.width = '100%';
          progressLabel.textContent = 'Todos os 15 lacres revelados';
        } else {
          progressBar.style.width = snap.stepPercent + '%';
          progressLabel.textContent = 'Próximo lacre em ' + data.formatDuration(snap.nextRemainingSeconds);
        }
      }
    }

    /* ---------- VISTA 1: SALÃO NOBRE / ÁLBUM DE FIGURINHAS ---------- */
    function renderAlbum() {
      destroyDiorama();
      viewMode = 'album';
      if (!overlay) { return; }
      overlay.setAttribute('data-gal-view', 'album');
      stageWrap.hidden = true;
      stageWrap.innerHTML = '';
      albumWrap.hidden = false;
      albumWrap.innerHTML = '';

      var snap = tracker ? tracker.getSnapshot() : null;
      var inner = mk('div', 'gal-album-inner');

      /* Cabeçalho solene do Salão */
      var topBar = mk('div', 'gal-album-top');
      var backBtn = mk('button', 'gal-btn gal-btn-salao', '← Voltar à oficina');
      backBtn.type = 'button';
      backBtn.addEventListener('click', close, false);
      topBar.appendChild(backBtn);

      var backupBtn = mk('button', 'gal-btn gal-btn-gold', 'Guardar cópia (.scrvrl)');
      backupBtn.type = 'button';
      backupBtn.addEventListener('click', function () {
        if (typeof opts.onExportBackup === 'function') { opts.onExportBackup(); }
      }, false);
      topBar.appendChild(backupBtn);
      inner.appendChild(topBar);

      /* Pórtico nobre de exposição */
      var hero = mk('header', 'gal-salao-hero');
      hero.appendChild(buildCrestSvg());
      hero.appendChild(mk('h1', 'gal-salao-title', 'Galeria de Dioramas'));
      hero.appendChild(mk('p', 'gal-salao-sub', 'Cada tempo de trabalho real na oficina rompe um lacre e revela um monumento da nossa literatura.'));

      var metrics = mk('div', 'gal-salao-metrics');
      var med = mk('div', 'gal-medallion');
      countEl = mk('strong', 'gal-med-num', '0 / 15');
      med.appendChild(countEl);
      med.appendChild(mk('span', 'gal-med-lbl', 'revelados'));
      metrics.appendChild(med);

      var progBox = mk('div', 'gal-salao-prog');
      timeEl = mk('div', 'gal-salao-time', '');
      progressLabel = mk('div', 'gal-salao-next', '');
      var track = mk('div', 'gal-salao-track');
      progressBar = mk('div', 'gal-salao-fill');
      track.appendChild(progressBar);
      progBox.appendChild(timeEl);
      progBox.appendChild(progressLabel);
      progBox.appendChild(track);
      metrics.appendChild(progBox);

      var backupNote = mk('p', 'gal-salao-backup-note', 'Sua mesa de trabalho reúne tudo o que você cria aqui: gavetas, cadernos soltos, quadro de giz, universo e esta galeria de dioramas. Guarde uma cópia (.scrvrl) para levar a mesa inteira com você.');
      hero.appendChild(metrics);
      hero.appendChild(backupNote);
      inner.appendChild(hero);

      updateAlbumStats(snap);

      /* Grade nobre: placas abertas + saquinhos de figurinhas selados (ZERO informação nos bloqueados!) */
      var grid = mk('div', 'gal-album-grid');
      var i, place, unlockedIso, isUnlocked, isOpened, card, leftSec;
      for (i = 0; i < data.PLACES.length; i += 1) {
        place = data.PLACES[i];
        unlockedIso = snap && snap.unlocked ? snap.unlocked[place.id] : null;
        isUnlocked = !!unlockedIso;
        isOpened = !!(isUnlocked && snap && snap.opened && snap.opened[place.id]);

        if (isOpened) {
          /* FIGURINHA / PLACA REVELADA E COLADA NO ÁLBUM */
          card = mk('button', 'gal-plate');
          card.type = 'button';
          card.setAttribute('data-place-id', place.id);
          addNobleCorners(card);

          var pTop = mk('div', 'gal-plate-top');
          pTop.appendChild(mk('span', 'gal-plate-roman', place.roman));
          pTop.appendChild(mk('span', 'gal-plate-badge', place.ready ? 'Diorama 3D' : 'Aguarde atualização'));
          card.appendChild(pTop);

          var pThumb = mk('div', 'gal-plate-thumb');
          pThumb.appendChild(sil.createSvg(place.id, 'gal-plate-sil'));
          card.appendChild(pThumb);

          card.appendChild(mk('h3', 'gal-plate-title', place.name));
          card.appendChild(mk('p', 'gal-plate-city', place.city));
          card.appendChild(mk('div', 'gal-plate-birth', 'Desbloqueado em ' + data.formatBirthDate(unlockedIso)));
          card.appendChild(mk('div', 'gal-plate-cta', place.ready ? 'Abrir diorama ›' : 'Conquista garantida · ver 3 fatos ›'));

          (function (p) {
            card.addEventListener('click', function () { renderStage(p); }, false);
          }(place));
          grid.appendChild(card);
        } else {
          /* Lacre fechado (ou pronto para revelar) — ZERO nome, ZERO cidade, ZERO pista */
          var canOpen = isUnlocked;
          card = mk('button', 'gal-pack' + (canOpen ? ' is-ready' : ' is-sealed'));
          card.type = 'button';
          card.setAttribute('data-place-id', place.id);
          card.setAttribute('aria-label', canOpen
            ? 'Lacre ' + place.roman + ' pronto para revelar'
            : 'Lacre ' + place.roman + ' fechado');

          card.appendChild(buildZigzagSvg(false));
          var body = mk('div', 'gal-pack-body');
          body.appendChild(buildPackFiligreeSvg());

          var crimpTop = mk('div', 'gal-pack-crimp');
          crimpTop.appendChild(mk('span', 'gal-pack-series', 'ESCREVARAL'));
          body.appendChild(crimpTop);

          var silWrap = mk('div', 'gal-pack-sil-wrap');
          silWrap.appendChild(sil.createSvg(place.id, 'gal-pack-sil'));
          body.appendChild(silWrap);

          var seal = mk('div', 'gal-pack-seal');
          seal.appendChild(mk('span', 'gal-pack-roman', place.roman));
          body.appendChild(seal);

          var packFoot = mk('div', 'gal-pack-foot');
          if (canOpen) {
            packFoot.textContent = '✦ Romper lacre';
          } else {
            leftSec = Math.max(0, place.targetSeconds - (snap ? snap.activeSeconds : 0));
            packFoot.textContent = data.formatDuration(leftSec);
          }
          body.appendChild(packFoot);

          card.appendChild(body);
          card.appendChild(buildZigzagSvg(true));

          (function (p, readyToOpen, remSec, packEl) {
            card.addEventListener('click', function () {
              if (readyToOpen) {
                if (tracker && tracker.markOpened) { tracker.markOpened(p.id); }
                renderStage(p);
              } else {
                packEl.classList.remove('is-shake');
                void packEl.offsetWidth;
                packEl.classList.add('is-shake');
                showSealNotice('Lacre ' + p.roman + ' fechado · trabalhe mais ' + data.formatDuration(remSec) + ' na oficina para revelar.');
              }
            }, false);
          }(place, canOpen, leftSec, card));

          grid.appendChild(card);
        }
      }

      inner.appendChild(grid);
      albumWrap.appendChild(inner);
    }

    function fitStageCanvas(cv, host) {
      if (!cv || !host || !dioramaInst) { return; }
      var availW = Math.max(240, host.clientWidth - 24);
      var availH = Math.max(190, host.clientHeight - 16);
      var ratio = E.dioramaLuz.BASE_W / E.dioramaLuz.BASE_H;
      var w = availW;
      var h = w / ratio;
      if (h > availH) {
        h = availH;
        w = h * ratio;
      }
      dioramaInst.resize(w, h);
    }

    /* ---------- VISTA 2: PALCO 3D (TROCA DE AMBIENTE TILT-SHIFT — ZERO SCROLLBAR) ---------- */
    function renderStage(place) {
      destroyDiorama();
      viewMode = 'stage';
      if (!overlay) { return; }

      var snap = tracker ? tracker.getSnapshot() : null;
      var birthIso = snap && snap.unlocked ? snap.unlocked[place.id] : null;
      if (!birthIso) {
        renderAlbum();
        return;
      }
      if (tracker && tracker.markOpened) { tracker.markOpened(place.id); }

      overlay.setAttribute('data-gal-view', 'stage');
      albumWrap.hidden = true;
      stageWrap.hidden = false;
      stageWrap.innerHTML = '';

      /* Cabeçalho limpo do Palco (áreas nobres livres — 1 linha) */
      var stageBar = mk('header', 'gal-stage-bar');
      var backAlbum = mk('button', 'gal-btn', '← Voltar à galeria');
      backAlbum.type = 'button';
      backAlbum.addEventListener('click', renderAlbum, false);
      stageBar.appendChild(backAlbum);

      var barMid = mk('div', 'gal-stage-bar-mid');
      barMid.appendChild(mk('span', 'gal-stage-bar-kicker', 'GALERIA DE DIORAMAS · PEÇA ' + place.roman));
      barMid.appendChild(mk('span', 'gal-stage-bar-birth', 'Desbloqueado em ' + data.formatBirthDate(birthIso)));
      stageBar.appendChild(barMid);

      var dioramaFactory = null;
      if (place.ready) {
        if (place.id === 'museu-lingua-portuguesa' && E.dioramaLuz) { dioramaFactory = E.dioramaLuz; }
        else if (E.dioramas && E.dioramas[place.id]) { dioramaFactory = E.dioramas[place.id]; }
      }

      var silToggleBtn = null;
      var silOn = false;
      var barRight = mk('div', 'gal-stage-bar-right');
      if (dioramaFactory) {
        silToggleBtn = mk('button', 'gal-btn', 'Ver silhueta');
        silToggleBtn.type = 'button';
        barRight.appendChild(silToggleBtn);
      }
      var closeAllBtn = mk('button', 'gal-btn', 'Oficina');
      closeAllBtn.type = 'button';
      closeAllBtn.addEventListener('click', close, false);
      barRight.appendChild(closeAllBtn);
      stageBar.appendChild(barRight);

      stageWrap.appendChild(stageBar);

      /* Corpo do Palco em 2 colunas nobres (ZERO barra de rolagem) */
      var layout = mk('div', 'gal-stage-layout');

      /* ESQUERDA: Diorama 3D + Astrolábio Eternos × AFK */
      var left = mk('div', 'gal-stage-main');
      var canvasHost = mk('div', 'gal-canvas-host');
      left.appendChild(canvasHost);

      if (dioramaFactory) {
        var cv = document.createElement('canvas');
        cv.className = 'gal-diorama-cv';
        canvasHost.appendChild(cv);

        var astro = buildAstrolabeRail();
        left.appendChild(astro.el);

        var hint = mk('div', 'gal-stage-hint', 'Arraste o diorama para girar');
        left.appendChild(hint);

        dioramaInst = dioramaFactory.mount(cv, {
          silhouette: false,
          onRail: function (norm, hitSide, hitFlash) {
            astro.update(norm, hitSide, hitFlash);
          }
        });

        if (silToggleBtn) {
          silToggleBtn.addEventListener('click', function () {
            silOn = !silOn;
            if (dioramaInst) { dioramaInst.setSilhouette(silOn); }
            silToggleBtn.className = silOn ? 'gal-btn is-active' : 'gal-btn';
            silToggleBtn.textContent = silOn ? 'Ver diorama' : 'Ver silhueta';
          }, false);
        }

        root.setTimeout(function () { fitStageCanvas(cv, canvasHost); }, 0);
        resizeBound = function () { fitStageCanvas(cv, canvasHost); };
      } else {
        var silBox = mk('div', 'gal-sil-stage-box');
        silBox.appendChild(sil.createSvg(place.id, 'gal-sil-stage-svg'));
        silBox.appendChild(mk('p', 'gal-sil-stage-cap', 'Conquista garantida em ' + data.formatBirthDate(birthIso) + '. Aguarde atualização do Escrevaral para explorar este diorama 3D — seu tempo de oficina já está salvo.'));
        canvasHost.appendChild(silBox);
        resizeBound = null;
      }

      layout.appendChild(left);

      /* DIREITA: Fichinha Editorial Nobre com 3 Fatos + Data de Nascimento */
      var card = mk('aside', 'gal-facts-card');
      addNobleCorners(card);

      card.appendChild(mk('div', 'gal-facts-kicker', place.roman + ' · ' + place.city.toUpperCase() + ' · ' + place.year));
      card.appendChild(mk('h2', 'gal-facts-title', place.name));
      card.appendChild(mk('p', 'gal-facts-sub', place.subtitle));

      var birthTag = mk('div', 'gal-facts-birth', '✦ Desbloqueado em ' + data.formatBirthDate(birthIso));
      card.appendChild(birthTag);

      var divider = mk('div', 'gal-facts-rule');
      divider.appendChild(mk('span', 'gal-facts-diamond', '✦'));
      card.appendChild(divider);

      var factsList = mk('ol', 'gal-facts-list');
      var f, li, numSpan, bodyDiv;
      for (f = 0; f < place.facts.length && f < 3; f += 1) {
        li = mk('li', 'gal-fact-item');
        numSpan = mk('span', 'gal-fact-roman', ROMAN[f]);
        bodyDiv = mk('div', 'gal-fact-body');
        bodyDiv.appendChild(mk('strong', 'gal-fact-label', place.facts[f].label));
        bodyDiv.appendChild(mk('p', 'gal-fact-text', place.facts[f].text));
        li.appendChild(numSpan);
        li.appendChild(bodyDiv);
        factsList.appendChild(li);
      }
      card.appendChild(factsList);

      var cardFoot = mk('div', 'gal-facts-foot');
      cardFoot.appendChild(mk('span', 'gal-facts-backup-hint', 'Uma cópia .scrvrl guarda toda a sua mesa: gavetas, cadernos, quadro de giz, universo e dioramas.'));
      var cardBackupBtn = mk('button', 'gal-btn gal-btn-gold', 'Guardar .scrvrl');
      cardBackupBtn.type = 'button';
      cardBackupBtn.addEventListener('click', function () {
        if (typeof opts.onExportBackup === 'function') { opts.onExportBackup(); }
      }, false);
      cardFoot.appendChild(cardBackupBtn);
      card.appendChild(cardFoot);

      layout.appendChild(card);
      stageWrap.appendChild(layout);
    }

    function ensureOverlay() {
      if (overlay) { return; }
      overlay = mk('section', 'gal-screen');
      overlay.id = 'esc-galeria-screen';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Galeria Literária do Escrevaral');
      overlay.hidden = true;

      albumWrap = mk('div', 'gal-album-wrap');
      stageWrap = mk('div', 'gal-stage-wrap');
      stageWrap.hidden = true;
      toastEl = mk('div', 'gal-seal-notice');
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');

      overlay.appendChild(albumWrap);
      overlay.appendChild(stageWrap);
      overlay.appendChild(toastEl);
      document.body.appendChild(overlay);

      root.addEventListener('resize', function () {
        if (isOpen() && resizeBound) { resizeBound(); }
      }, false);
    }

    function onKeyDown(e) {
      if (!isOpen()) { return; }
      if (e.key === 'Escape' || e.keyCode === 27) {
        e.preventDefault();
        if (viewMode === 'stage') { renderAlbum(); }
        else { close(); }
      }
    }

    function open(placeId) {
      ensureOverlay();
      prevFocus = document.activeElement;
      if (tracker) { tracker.markSeen(); }
      overlay.hidden = false;
      document.body.setAttribute('data-galeria', 'open');
      if (!keyBound) {
        keyBound = onKeyDown;
        document.addEventListener('keydown', keyBound, false);
      }
      if (placeId) {
        var i, target = null;
        for (i = 0; i < data.PLACES.length; i += 1) {
          if (data.PLACES[i].id === placeId) { target = data.PLACES[i]; break; }
        }
        var snap = tracker ? tracker.getSnapshot() : null;
        if (target && snap && snap.unlocked && snap.unlocked[target.id]) {
          renderStage(target);
          return;
        }
      }
      renderAlbum();
    }

    function close() {
      if (!overlay) { return; }
      destroyDiorama();
      overlay.hidden = true;
      document.body.removeAttribute('data-galeria');
      if (keyBound) {
        document.removeEventListener('keydown', keyBound, false);
        keyBound = null;
      }
      if (prevFocus && prevFocus.focus) {
        try { prevFocus.focus(); } catch (ignore) {}
      }
    }

    if (tracker && tracker.subscribe) {
      tracker.subscribe(function (snap) {
        if (isOpen() && viewMode === 'album') { updateAlbumStats(snap); }
      });
    }

    return {
      open: open,
      close: close,
      isOpen: isOpen,
      getDiorama: function () { return dioramaInst; },
      openStage: function (placeId) { open(placeId || 'museu-lingua-portuguesa'); }
    };
  };
}(typeof window !== 'undefined' ? window : this));
