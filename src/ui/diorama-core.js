/* Motor compartilhado de Dioramas — Canvas 2D ortográfico ES5 puro, zero degradês, pousada geométrica real e giro manual. */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};
  var E = root.Escr;

  var RAF = root.requestAnimationFrame ||
    root.webkitRequestAnimationFrame ||
    root.mozRequestAnimationFrame ||
    function (fn) { return root.setTimeout(function () { fn(new Date().getTime()); }, 16); };

  var CAF = root.cancelAnimationFrame ||
    root.webkitCancelAnimationFrame ||
    root.mozCancelAnimationFrame ||
    function (id) { root.clearTimeout(id); };

  function makeRng(seedStart) {
    var s = seedStart || 1901;
    return function () {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  }

  function mk(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function paperGrain(g, w, h, alpha, count, rnd) {
    var i, x, y, s;
    for (i = 0; i < count; i += 1) {
      x = Math.floor(rnd() * w);
      y = Math.floor(rnd() * h);
      s = 1 + Math.floor(rnd() * 2);
      g.fillStyle = rnd() > 0.5 ? 'rgba(255,250,238,' + alpha + ')' : 'rgba(62,48,34,' + alpha + ')';
      g.fillRect(x, y, s, s);
    }
  }

  /* Textura de plinto de nogueira pastel com plaquinha 1:1 (ZERO degradê!) */
  function makePlinthTex(plaqueText, wRatio) {
    var h = 50;
    var w = Math.max(400, Math.round(h * (wRatio || 15.5)));
    var c = mk(w, h), g = c.getContext('2d'), rnd = makeRng(701);
    g.fillStyle = '#7e6248'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8d7054'; g.fillRect(0, 0, w, 11);
    g.fillStyle = '#6b513a'; g.fillRect(0, h - 10, w, 10);
    var y;
    for (y = 13; y < h - 10; y += 6) {
      g.fillStyle = y % 12 === 0 ? 'rgba(255,236,205,0.06)' : 'rgba(42,26,14,0.09)';
      g.fillRect(0, y, w, 1.5);
    }
    g.fillStyle = '#dcc07a'; g.fillRect(0, 3, w, 2);
    if (plaqueText) {
      var pw = Math.min(w - 40, Math.max(196, plaqueText.length * 10.5 + 34));
      var ph = 26, px = (w - pw) * 0.5, py = 13;
      g.fillStyle = '#e5cb89'; g.fillRect(px, py, pw, ph);
      g.fillStyle = '#f2dfa8'; g.fillRect(px, py, pw, 5);
      g.fillStyle = '#cca95e'; g.fillRect(px, py + ph - 5, pw, 5);
      g.strokeStyle = '#7b5f2b'; g.lineWidth = 1.6; g.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1);
      g.fillStyle = '#7b5f2b';
      g.beginPath(); g.arc(px + 9, py + ph * 0.5, 2, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(px + pw - 9, py + ph * 0.5, 2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3d2c14';
      g.font = 'bold 11.5px Georgia,serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(plaqueText, w * 0.5, py + ph * 0.5 + 0.5);
    }
    paperGrain(g, w, h, 0.03, 180, rnd);
    return c;
  }

  /* Telha colonial cerâmica terracota pastel (sem degradê) */
  function makeClayTileTex(seedNum) {
    var w = 256, h = 256, c = mk(w, h), g = c.getContext('2d'), rnd = makeRng(seedNum || 221);
    var tones = ['#c57d62', '#bc7257', '#cd876c', '#b36a50', '#c17a5e'];
    g.fillStyle = '#be7459'; g.fillRect(0, 0, w, h);
    var col, row, cw = 16, rh = 18;
    for (row = 0; row < h; row += rh) {
      for (col = 0; col < w; col += cw) {
        g.fillStyle = tones[Math.floor(rnd() * tones.length)];
        g.fillRect(col + 1, row + 1, cw - 2, rh - 2);
        /* Canal vertical da telha colonial (luz à esquerda, sombra à direita) */
        g.fillStyle = 'rgba(255,236,216,0.22)';
        g.fillRect(col + 1.5, row, 2.2, rh);
        g.fillStyle = 'rgba(72,34,22,0.26)';
        g.fillRect(col + cw - 2.4, row, 2.2, rh);
      }
      g.fillStyle = 'rgba(66,30,18,0.24)';
      g.fillRect(0, row + rh - 2, w, 2);
    }
    paperGrain(g, w, h, 0.035, 340, rnd);
    return c;
  }

  /* Pedra rústica colonial (muros e embasamentos, sem degradê) */
  function makeStoneTex(seedNum, baseHex) {
    var w = 256, h = 140, c = mk(w, h), g = c.getContext('2d'), rnd = makeRng(seedNum || 313);
    g.fillStyle = baseHex || '#a9a091'; g.fillRect(0, 0, w, h);
    var tones = ['#b9b0a1', '#9d9486', '#c3bba9', '#8f8679', '#aea596'];
    var y = 0, x, bh, bw, off = 0;
    while (y < h) {
      bh = 14 + Math.floor(rnd() * 8);
      x = -off;
      while (x < w) {
        bw = 20 + Math.floor(rnd() * 20);
        g.fillStyle = tones[Math.floor(rnd() * tones.length)];
        g.fillRect(x + 1.5, y + 1.5, bw - 3, bh - 3);
        g.fillStyle = 'rgba(255,250,238,0.18)';
        g.fillRect(x + 1.5, y + 1.5, bw - 3, 2);
        x += bw;
      }
      off = (off + 11) % 24;
      y += bh;
    }
    paperGrain(g, w, h, 0.04, 260, rnd);
    return c;
  }

  /* Monta um diorama interativo genérico a partir de uma definição (def) */
  function mount(cv, def, opts) {
    opts = opts || {};
    if (!cv || !cv.getContext || !def) { return null; }
    var ctx = cv.getContext('2d');
    var BASE_W = 680, BASE_H = 460;
    var DPR = Math.min(root.devicePixelRatio || 1, 2);
    var silCv = document.createElement('canvas');
    var silCtx = silCv.getContext('2d');

    var EL = (def.elevationDeg || 20.5) * Math.PI / 180;
    var CE = Math.cos(EL), SE = Math.sin(EL);
    var baseScale = def.scale || 32.0;
    var baseCx = def.cx || 340;
    var baseCy = def.cy || 338;
    var S = baseScale * DPR, CX = baseCx * DPR, CY = baseCy * DPR;

    var A0 = typeof def.centerAng === 'number' ? def.centerAng : -0.34;
    var AMP = typeof def.ampAng === 'number' ? def.ampAng : 0.42;
    var ang = A0, overPull = 0, hitSide = 0, hitFlash = 0;
    var dragging = false, lastX = 0, vel = 0;
    var need = true, silMode = !!opts.silhouette;
    var clockT = 0, aliveState = null, aliveForce = null;
    var rafId = null, alive = true;

    var LX = 0.56, LY = 0.64, LZ = 0.52;
    var LL = Math.sqrt(LX * LX + LY * LY + LZ * LZ);
    LX /= LL; LY /= LL; LZ /= LL;
    var ca = 1, sa = 0, qx = 0, qy = 0;

    var texCache = def.getTextures ? def.getTextures() : {};

    function clampAng(a) {
      if (a < A0 - AMP) { return A0 - AMP; }
      if (a > A0 + AMP) { return A0 + AMP; }
      return a;
    }

    function pt(x, y, z) {
      var xr = x * ca + z * sa;
      var zr = -x * sa + z * ca;
      qx = CX + S * xr;
      qy = CY - S * (y * CE - zr * SE);
    }

    function normShade(nx, ny, nz) {
      var rx = nx * ca + nz * sa;
      var rz = -nx * sa + nz * ca;
      return rx * LX + ny * LY + rz * LZ;
    }

    function shadeOverlay(target, d, w, h) {
      if (d > 0.28) {
        var warm = Math.min(0.09, (d - 0.28) * 0.13);
        target.fillStyle = 'rgba(255,240,196,' + warm.toFixed(3) + ')';
        target.fillRect(-0.7, -0.7, w + 1.4, h + 1.4);
      } else {
        var dark = Math.min(0.32, (0.28 - d) * 0.30);
        target.fillStyle = 'rgba(54,44,68,' + dark.toFixed(3) + ')';
        target.fillRect(-0.7, -0.7, w + 1.4, h + 1.4);
      }
    }

    function quadTex(target, p0, u, v, n, tex, noCull) {
      pt(p0[0], p0[1], p0[2]);
      var ax = qx, ay = qy;
      pt(p0[0] + u[0], p0[1] + u[1], p0[2] + u[2]);
      var ux = qx - ax, uy = qy - ay;
      pt(p0[0] + v[0], p0[1] + v[1], p0[2] + v[2]);
      var vx = qx - ax, vy = qy - ay;
      if (!noCull && (ux * vy - uy * vx <= 0)) { return; }
      var w = tex.width, h = tex.height;
      target.setTransform(ux / w, uy / w, vx / h, vy / h, ax, ay);
      target.drawImage(tex, -0.7, -0.7, w + 1.4, h + 1.4);
      shadeOverlay(target, normShade(n[0], n[1], n[2]), w, h);
      target.setTransform(1, 0, 0, 1, 0, 0);
    }

    function polyColor(target, pts, n, rgb, strokeCol, noCull) {
      var spts = [], i;
      for (i = 0; i < pts.length; i += 1) {
        pt(pts[i][0], pts[i][1], pts[i][2]);
        spts.push([qx, qy]);
      }
      var ax = spts[1][0] - spts[0][0], ay = spts[1][1] - spts[0][1];
      var bx = spts[2][0] - spts[0][0], by = spts[2][1] - spts[0][1];
      if (!noCull && (ax * by - ay * bx <= 0)) { return; }
      var d = normShade(n[0], n[1], n[2]);
      var mul = 0.72 + 0.30 * Math.max(0, d);
      var r = Math.min(255, Math.round(rgb[0] * mul));
      var gr = Math.min(255, Math.round(rgb[1] * mul));
      var b = Math.min(255, Math.round(rgb[2] * mul + (d < 0 ? 8 : 0)));
      target.beginPath();
      target.moveTo(spts[0][0], spts[0][1]);
      for (i = 1; i < spts.length; i += 1) { target.lineTo(spts[i][0], spts[i][1]); }
      target.closePath();
      target.fillStyle = 'rgb(' + r + ',' + gr + ',' + b + ')';
      target.fill();
      if (strokeCol) {
        target.strokeStyle = strokeCol;
        target.lineWidth = 0.8 * DPR;
        target.stroke();
      }
    }

    function polyTexTrap(target, pTL, pTR, pBR, pBL, n, tex, edgeCol) {
      var pts = [pTL, pTR, pBR, pBL], s = [], i;
      for (i = 0; i < 4; i += 1) {
        pt(pts[i][0], pts[i][1], pts[i][2]);
        s.push([qx, qy]);
      }
      var ax = s[1][0] - s[0][0], ay = s[1][1] - s[0][1];
      var bx = s[3][0] - s[0][0], by = s[3][1] - s[0][1];
      if (ax * by - ay * bx <= 0) { return; }
      target.save();
      target.beginPath();
      target.moveTo(s[0][0], s[0][1]);
      target.lineTo(s[1][0], s[1][1]);
      target.lineTo(s[2][0], s[2][1]);
      target.lineTo(s[3][0], s[3][1]);
      target.closePath();
      target.clip();
      var ux = s[2][0] - s[3][0], uy = s[2][1] - s[3][1];
      var vx = s[3][0] - s[0][0], vy = s[3][1] - s[0][1];
      var w = tex.width, h = tex.height;
      var ox = s[3][0] - vx, oy = s[3][1] - vy;
      target.setTransform(ux / w, uy / w, vx / h, vy / h, ox, oy);
      target.drawImage(tex, -2, -2, w + 4, h + 4);
      shadeOverlay(target, normShade(n[0], n[1], n[2]), w, h);
      target.setTransform(1, 0, 0, 1, 0, 0);
      target.restore();
      if (edgeCol) {
        target.strokeStyle = edgeCol;
        target.lineWidth = 0.9 * DPR;
        target.beginPath();
        target.moveTo(s[0][0], s[0][1]); target.lineTo(s[1][0], s[1][1]);
        target.stroke();
      }
    }

    function drawBox(target, x0, x1, y0, y1, z0, z1, spec) {
      spec = spec || {};
      var w = x1 - x0, h = y1 - y0, d = z1 - z0;
      var defTop = spec.topCol || [220, 206, 174];
      var defWall = spec.wallCol || [236, 224, 200];
      if (spec.front) { quadTex(target, [x0, y1, z1], [w, 0, 0], [0, -h, 0], [0, 0, 1], spec.front); }
      else if (spec.front !== false) { polyColor(target, [[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]], [0, 0, 1], spec.frontCol || defWall); }
      if (spec.right) { quadTex(target, [x1, y1, z1], [0, 0, -d], [0, -h, 0], [1, 0, 0], spec.right); }
      else if (spec.right !== false) { polyColor(target, [[x1, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1]], [1, 0, 0], spec.rightCol || defWall); }
      if (spec.back) { quadTex(target, [x1, y1, z0], [-w, 0, 0], [0, -h, 0], [0, 0, -1], spec.back); }
      else if (spec.back !== false) { polyColor(target, [[x1, y1, z0], [x0, y1, z0], [x0, y0, z0], [x1, y0, z0]], [0, 0, -1], defWall); }
      if (spec.left) { quadTex(target, [x0, y1, z0], [0, 0, d], [0, -h, 0], [-1, 0, 0], spec.left); }
      else if (spec.left !== false) { polyColor(target, [[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]], [-1, 0, 0], spec.leftCol || defWall); }
      if (spec.top) { quadTex(target, [x0, y1, z0], [w, 0, 0], [0, 0, d], [0, 1, 0], spec.top); }
      else if (spec.top !== false) { polyColor(target, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], defTop); }
    }

    /* Telhado colonial de 4 águas (tronco de pirâmide / cumeeira) */
    function drawHipRoof(target, x0, x1, z0, z1, y0, y1, ridgeXInset, ridgeZInset, tex, edgeCol) {
      var tx0 = x0 + ridgeXInset, tx1 = x1 - ridgeXInset;
      var tz0 = z0 + ridgeZInset, tz1 = z1 - ridgeZInset;
      var hy = y1 - y0, nx = hy, ny = Math.max(0.4, (ridgeXInset + ridgeZInset) * 0.5);
      var nl = Math.sqrt(nx * nx + ny * ny); nx /= nl; ny /= nl;
      polyTexTrap(target, [tx0, y1, tz1], [tx1, y1, tz1], [x1, y0, z1], [x0, y0, z1], [0, ny, nx], tex, edgeCol);
      polyTexTrap(target, [tx1, y1, tz1], [tx1, y1, tz0], [x1, y0, z0], [x1, y0, z1], [nx, ny, 0], tex, edgeCol);
      polyTexTrap(target, [tx1, y1, tz0], [tx0, y1, tz0], [x0, y0, z0], [x1, y0, z0], [0, ny, -nx], tex, edgeCol);
      polyTexTrap(target, [tx0, y1, tz0], [tx0, y1, tz1], [x0, y0, z1], [x0, y0, z0], [-nx, ny, 0], tex, edgeCol);
      if (tx1 > tx0 + 0.04 && tz1 > tz0 + 0.04) {
        polyColor(target, [[tx0, y1, tz0], [tx1, y1, tz0], [tx1, y1, tz1], [tx0, y1, tz1]], [0, 1, 0], [186, 114, 88]);
      }
    }

    function drawGroundedShadow(target, halfW, halfD, baseY) {
      function projQuad(x0, x1, z0, z1, y, fill) {
        var pts = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], i;
        target.beginPath();
        for (i = 0; i < 4; i += 1) {
          pt(pts[i][0], pts[i][1], pts[i][2]);
          if (i === 0) { target.moveTo(qx, qy); } else { target.lineTo(qx, qy); }
        }
        target.closePath();
        target.fillStyle = fill;
        target.fill();
      }
      projQuad(-halfW - 0.68, halfW - 0.45, -halfD - 0.52, halfD - 0.28, baseY, 'rgba(54,44,34,0.10)');
      projQuad(-halfW - 0.22, halfW - 0.10, -halfD - 0.18, halfD - 0.03, baseY, 'rgba(42,32,24,0.18)');
    }

    function drawPlinth(target, halfW, halfD, plinthF, plinthS, groundTex) {
      drawBox(target, -halfW + 0.22, halfW - 0.22, -1.08, -0.90, -halfD + 0.22, halfD - 0.22, { wallCol: [74, 56, 40], top: false });
      drawBox(target, -halfW, halfW, -0.90, 0, -halfD, halfD, { front: plinthF, left: plinthS, right: plinthS, back: plinthS, top: groundTex });
    }

    var api = {
      pt: function (x, y, z) { pt(x, y, z); return [qx, qy]; },
      quadTex: quadTex,
      polyColor: polyColor,
      polyTexTrap: polyTexTrap,
      drawBox: drawBox,
      drawHipRoof: drawHipRoof,
      drawGroundedShadow: drawGroundedShadow,
      drawPlinth: drawPlinth,
      getDpr: function () { return DPR; },
      getScale: function () { return S; },
      getCos: function () { return ca; },
      getSin: function () { return sa; }
    };

    function notifyRail() {
      if (typeof opts.onRail === 'function') {
        var norm = (ang - (A0 - AMP)) / (AMP * 2);
        if (norm < 0) { norm = 0; }
        if (norm > 1) { norm = 1; }
        opts.onRail(norm, hitSide, hitFlash);
      }
    }

    function render() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      var effAng = ang + overPull;
      ca = Math.cos(effAng);
      sa = Math.sin(effAng);
      var curAlive = aliveForce !== null ? aliveForce : aliveState;

      if (!silMode) {
        def.draw(ctx, api, texCache, effAng, true, curAlive);
        notifyRail();
        return;
      }
      if (def.drawShadowOnly) { def.drawShadowOnly(ctx, api); }
      silCtx.setTransform(1, 0, 0, 1, 0, 0);
      silCtx.clearRect(0, 0, silCv.width, silCv.height);
      def.draw(silCtx, api, texCache, effAng, false, curAlive);
      silCtx.save();
      silCtx.globalCompositeOperation = 'source-in';
      silCtx.fillStyle = opts.silhouetteColor || '#4e5b52';
      silCtx.fillRect(0, 0, silCv.width, silCv.height);
      silCtx.restore();
      ctx.drawImage(silCv, 0, 0);
      notifyRail();
    }

    function resize(dispW, dispH) {
      DPR = Math.min(root.devicePixelRatio || 1, 2);
      var cw = Math.round(BASE_W * DPR);
      var ch = Math.round(BASE_H * DPR);
      if (cv.width !== cw || cv.height !== ch) {
        cv.width = cw; cv.height = ch;
        silCv.width = cw; silCv.height = ch;
      }
      if (dispW && dispH) {
        cv.style.width = Math.floor(dispW) + 'px';
        cv.style.height = Math.floor(dispH) + 'px';
      }
      S = baseScale * DPR;
      CX = baseCx * DPR;
      CY = baseCy * DPR;
      need = true;
    }

    function down(x) { dragging = true; lastX = x; vel = 0; if (cv.classList) { cv.classList.add('is-dragging'); } }
    function move(x) {
      if (!dragging) { return; }
      var dx = x - lastX; lastX = x;
      var raw = ang + dx * 0.0085, minA = A0 - AMP, maxA = A0 + AMP;
      if (raw < minA) { ang = minA; overPull = Math.max(-0.042, overPull + dx * 0.0018); hitSide = -1; hitFlash = 1; vel = 0; }
      else if (raw > maxA) { ang = maxA; overPull = Math.min(0.042, overPull + dx * 0.0018); hitSide = 1; hitFlash = 1; vel = 0; }
      else { vel = (raw - ang) * 26; ang = raw; overPull = 0; hitSide = 0; }
      need = true;
    }
    function up() { if (!dragging) { return; } dragging = false; if (cv.classList) { cv.classList.remove('is-dragging'); } }

    function onMouseDown(e) { down(e.clientX); }
    function onMouseMove(e) { move(e.clientX); }
    function onMouseUp() { up(); }
    function onTouchStart(e) { if (e.touches && e.touches.length) { e.preventDefault(); down(e.touches[0].clientX); } }
    function onTouchMove(e) { if (dragging && e.touches && e.touches.length) { e.preventDefault(); move(e.touches[0].clientX); } }
    function onTouchEnd() { up(); }

    cv.addEventListener('mousedown', onMouseDown, false);
    root.addEventListener('mousemove', onMouseMove, false);
    root.addEventListener('mouseup', onMouseUp, false);
    cv.addEventListener('touchstart', onTouchStart, false);
    root.addEventListener('touchmove', onTouchMove, false);
    root.addEventListener('touchend', onTouchEnd, false);
    root.addEventListener('touchcancel', onTouchEnd, false);

    if (def.evalAlive) { aliveState = def.evalAlive(0); }

    var lastT = new Date().getTime();
    function tick(now) {
      if (!alive) { return; }
      var t = typeof now === 'number' && now > 1e11 ? now : new Date().getTime();
      var dt = Math.min(0.05, Math.max(0.001, (t - lastT) / 1000));
      lastT = t;
      clockT += dt;

      if (def.evalAlive) {
        var nextAlive = def.evalAlive(clockT);
        if (nextAlive !== aliveState) {
          aliveState = nextAlive;
          if (!silMode) { need = true; }
        }
      }
      if (!dragging) {
        if (Math.abs(overPull) > 0.0006) { overPull *= Math.pow(0.002, dt); need = true; }
        else { overPull = 0; }
        if (hitFlash > 0) { hitFlash = Math.max(0, hitFlash - dt * 1.15); notifyRail(); }
        if (Math.abs(vel) > 0.003) {
          var nextA = ang + vel * dt, minA = A0 - AMP, maxA = A0 + AMP;
          if (nextA <= minA) { ang = minA; vel = 0; hitSide = -1; hitFlash = 1; }
          else if (nextA >= maxA) { ang = maxA; vel = 0; hitSide = 1; hitFlash = 1; }
          else { ang = nextA; vel *= Math.pow(0.035, dt); }
          need = true;
        }
      }
      if (need) { render(); need = false; }
      rafId = RAF.call(root, tick);
    }

    resize(opts.width || 680, opts.height || 460);
    render();
    rafId = RAF.call(root, tick);

    return {
      resize: resize,
      setAngle: function (a, hit) { ang = clampAng(a); hitSide = hit || 0; hitFlash = hit ? 1 : 0; overPull = 0; render(); },
      setSilhouette: function (on) { silMode = !!on; render(); },
      setAlive: function (v) { aliveForce = v; render(); },
      destroy: function () {
        alive = false;
        if (rafId) { CAF.call(root, rafId); rafId = null; }
        cv.removeEventListener('mousedown', onMouseDown, false);
        root.removeEventListener('mousemove', onMouseMove, false);
        root.removeEventListener('mouseup', onMouseUp, false);
        cv.removeEventListener('touchstart', onTouchStart, false);
        root.removeEventListener('touchmove', onTouchMove, false);
        root.removeEventListener('touchend', onTouchEnd, false);
        root.removeEventListener('touchcancel', onTouchEnd, false);
      }
    };
  }

  E.dioramaCore = {
    BASE_W: 680,
    BASE_H: 460,
    makeRng: makeRng,
    mk: mk,
    paperGrain: paperGrain,
    makePlinthTex: makePlinthTex,
    makeClayTileTex: makeClayTileTex,
    makeStoneTex: makeStoneTex,
    mount: mount
  };
}(typeof window !== 'undefined' ? window : this));
