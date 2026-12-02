/* Diorama #1: Museu da Língua Portuguesa (Estação da Luz) — Canvas 2D ES5 puro, zero degradês, pousada geométrica real. */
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

  var cachedTextures = null;

  /* ---------- Utilitários determinísticos (tons pastel chapados, ZERO degradê) ---------- */
  var seed = 1901;
  function resetSeed() { seed = 1901; }
  function rnd() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }

  function mk(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function paperGrain(g, w, h, alpha, count) {
    var i, x, y, s;
    for (i = 0; i < count; i += 1) {
      x = Math.floor(rnd() * w);
      y = Math.floor(rnd() * h);
      s = 1 + Math.floor(rnd() * 2);
      g.fillStyle = rnd() > 0.5 ? 'rgba(255,250,238,' + alpha + ')' : 'rgba(68,52,36,' + alpha + ')';
      g.fillRect(x, y, s, s);
    }
  }

  function brickPanel(g, x, y, w, h, bw, bh) {
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
    g.fillStyle = '#c5806c';
    g.fillRect(x, y, w, h);
    var tones = ['#be7561', '#c77f6a', '#b56c58', '#cd8873', '#bc7460'];
    var row = 0, yy, xx, off;
    for (yy = y; yy < y + h; yy += bh) {
      off = (row % 2) ? -bw * 0.5 : 0;
      for (xx = x + off; xx < x + w; xx += bw) {
        g.fillStyle = tones[Math.floor(rnd() * tones.length)];
        g.fillRect(xx + 0.7, yy + 0.7, bw - 1.4, bh - 1.4);
      }
      row += 1;
    }
    g.fillStyle = 'rgba(66,38,30,0.18)';
    g.fillRect(x, y, w, 4);
    g.restore();
  }

  function rusticatedPilaster(g, x, y, w, h, step) {
    g.fillStyle = '#ebdab0';
    g.fillRect(x, y, w, h);
    g.fillStyle = '#f5ead0';
    g.fillRect(x, y, Math.max(2, w * 0.24), h);
    g.fillStyle = '#d7c18f';
    g.fillRect(x + w - Math.max(2, w * 0.18), y, Math.max(2, w * 0.18), h);
    var yy;
    for (yy = y + step; yy < y + h; yy += step) {
      g.fillStyle = 'rgba(130,104,64,0.28)';
      g.fillRect(x, yy, w, 1.3);
      g.fillStyle = 'rgba(255,250,235,0.45)';
      g.fillRect(x, yy + 1.3, w, 1);
    }
  }

  function corniceBand(g, x, y, w, h) {
    g.fillStyle = '#f7eed6';
    g.fillRect(x, y, w, h * 0.34);
    g.fillStyle = '#e7d3a0';
    g.fillRect(x, y + h * 0.34, w, h * 0.44);
    g.fillStyle = '#c4ab75';
    g.fillRect(x, y + h * 0.78, w, h * 0.22);
    g.fillStyle = 'rgba(72,54,36,0.18)';
    g.fillRect(x, y + h, w, Math.max(3, h * 0.35));
  }

  function archWindow(g, x, y, w, h, style) {
    var r = w * 0.5, ay = y + r, bh = h - r;
    var pad = style === 'grand' ? 5.5 : (style === 'trif' ? 2.8 : 4);
    g.save();
    g.fillStyle = '#f5ebd1';
    g.beginPath();
    g.arc(x + r, ay, r + pad, Math.PI, 0, false);
    g.lineTo(x + w + pad, y + h);
    g.lineTo(x - pad, y + h);
    g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(136,108,66,0.42)';
    g.lineWidth = 1.2;
    g.stroke();

    if (style === 'grand') {
      g.fillStyle = '#f8f0dc';
      g.fillRect(x + r - 3.5, y - pad - 2, 7, pad + 5);
      g.strokeStyle = 'rgba(136,108,66,0.40)';
      g.strokeRect(x + r - 3.5, y - pad - 2, 7, pad + 5);
    }

    g.beginPath();
    g.arc(x + r, ay, r, Math.PI, 0, false);
    g.lineTo(x + w, y + h);
    g.lineTo(x, y + h);
    g.closePath();
    g.clip();

    g.fillStyle = style === 'ground' ? '#4a3d34' : '#4a5c6b';
    g.fillRect(x, y, w, h);
    g.fillStyle = style === 'ground' ? '#362c25' : '#3a4956';
    g.fillRect(x, y, w, Math.max(6, h * 0.20));

    if (style !== 'ground') {
      g.fillStyle = 'rgba(225,238,246,0.22)';
      g.beginPath();
      g.moveTo(x - 2, y + h * 0.56);
      g.lineTo(x + w * 0.62, y);
      g.lineTo(x + w * 0.92, y);
      g.lineTo(x + w * 0.14, y + h * 0.72);
      g.closePath();
      g.fill();
    }

    g.strokeStyle = style === 'ground' ? '#8b7358' : '#e5d8b7';
    g.lineWidth = style === 'trif' ? 1.1 : 1.5;
    g.beginPath();
    g.moveTo(x, ay); g.lineTo(x + w, ay);
    g.moveTo(x + r, ay); g.lineTo(x + r, y + h);
    if (style === 'grand') {
      g.moveTo(x, ay + bh * 0.45); g.lineTo(x + w, ay + bh * 0.45);
      g.moveTo(x + r, ay); g.lineTo(x + r, y);
      g.moveTo(x + r, ay); g.lineTo(x + r - r * 0.7, ay - r * 0.7);
      g.moveTo(x + r, ay); g.lineTo(x + r + r * 0.7, ay - r * 0.7);
    } else if (style === 'ground') {
      g.arc(x + r, ay, r * 0.55, Math.PI, 0, false);
    }
    g.stroke();
    g.restore();

    if (style !== 'ground') {
      g.fillStyle = '#f6edd5';
      g.fillRect(x - pad - 1, y + h, w + pad * 2 + 2, 4);
      g.fillStyle = 'rgba(84,64,42,0.24)';
      g.fillRect(x - pad, y + h + 4, w + pad * 2, 3);
    }
  }

  function makeMainFacadeTex(cols, w) {
    var h = 440, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#ead8ae';
    g.fillRect(0, 0, w, h);
    var cw = w / cols, i, x0, tw;
    for (i = 0; i < cols; i += 1) {
      x0 = i * cw;
      rusticatedPilaster(g, x0, 16, 12, 120, 12);
      brickPanel(g, x0 + 13, 30, cw - 15, 92, 9, 5);
      tw = (cw - 28) / 3;
      archWindow(g, x0 + 16, 40, tw - 4, 72, 'trif');
      archWindow(g, x0 + 16 + tw, 40, tw - 4, 72, 'trif');
      archWindow(g, x0 + 16 + tw * 2, 40, tw - 4, 72, 'trif');
    }
    rusticatedPilaster(g, w - 12, 16, 12, 120, 12);
    corniceBand(g, 0, 0, w, 18);
    corniceBand(g, 0, 134, w, 16);

    for (i = 0; i < cols; i += 1) {
      x0 = i * cw;
      rusticatedPilaster(g, x0, 150, 15, 144, 13);
      brickPanel(g, x0 + 16, 160, cw - 18, 126, 11, 5.5);
      g.fillStyle = '#f4e7c6';
      g.beginPath(); g.arc(x0 + 25, 173, 4.5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(x0 + cw - 12, 173, 4.5, 0, Math.PI * 2); g.fill();
      archWindow(g, x0 + 24, 168, cw - 36, 110, 'grand');
    }
    rusticatedPilaster(g, w - 15, 150, 15, 144, 13);
    corniceBand(g, 0, 290, w, 14);

    g.fillStyle = '#d3be90';
    g.fillRect(0, 304, w, h - 304);
    for (i = 0; i < cols; i += 1) {
      x0 = i * cw;
      rusticatedPilaster(g, x0, 304, 16, h - 304, 14);
      archWindow(g, x0 + 22, 322, cw - 34, h - 322, 'ground');
    }
    rusticatedPilaster(g, w - 16, 304, 16, h - 304, 14);
    g.fillStyle = 'rgba(56,42,30,0.26)';
    g.fillRect(0, 304, w, 18);
    g.fillStyle = 'rgba(56,42,30,0.14)';
    g.fillRect(0, h - 10, w, 10);
    paperGrain(g, w, h, 0.04, Math.round(w * 1.4));
    return c;
  }

  function makePavilionTex(isSide) {
    var w = 420, h = 460, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#ecdcb4';
    g.fillRect(0, 0, w, h);
    var bays = isSide ? 3 : 2, bw = (w - 40) / bays, i, x0, tw;
    rusticatedPilaster(g, 0, 18, 22, h - 18, 13);
    rusticatedPilaster(g, w - 22, 18, 22, h - 18, 13);
    for (i = 0; i < bays; i += 1) {
      x0 = 20 + i * bw;
      if (i > 0) { rusticatedPilaster(g, x0 - 7, 18, 14, 126, 12); }
      brickPanel(g, x0 + 8, 30, bw - 16, 98, 9, 5);
      tw = (bw - 26) / 3;
      archWindow(g, x0 + 14, 42, tw - 4, 76, 'trif');
      archWindow(g, x0 + 14 + tw, 42, tw - 4, 76, 'trif');
      archWindow(g, x0 + 14 + tw * 2, 42, tw - 4, 76, 'trif');
    }
    corniceBand(g, 0, 0, w, 19);
    corniceBand(g, 0, 140, w, 16);
    for (i = 0; i < bays; i += 1) {
      x0 = 20 + i * bw;
      if (i > 0) { rusticatedPilaster(g, x0 - 8, 156, 16, 146, 13); }
      brickPanel(g, x0 + 10, 168, bw - 20, 124, 11, 5.5);
      g.fillStyle = '#f5ead0';
      g.beginPath(); g.arc(x0 + 21, 181, 5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(x0 + bw - 21, 181, 5, 0, Math.PI * 2); g.fill();
      archWindow(g, x0 + 24, 176, bw - 48, 110, 'grand');
    }
    corniceBand(g, 0, 300, w, 15);
    g.fillStyle = '#d3be90';
    g.fillRect(22, 315, w - 44, h - 315);
    for (i = 0; i < bays; i += 1) {
      x0 = 20 + i * bw;
      if (i > 0) { rusticatedPilaster(g, x0 - 8, 315, 16, h - 315, 14); }
      archWindow(g, x0 + 22, 330, bw - 44, h - 330, 'ground');
    }
    g.fillStyle = 'rgba(56,42,30,0.26)';
    g.fillRect(0, 315, w, 18);
    g.fillStyle = 'rgba(56,42,30,0.14)';
    g.fillRect(0, h - 10, w, 10);
    paperGrain(g, w, h, 0.04, 700);
    return c;
  }

  function makePedimentTex() {
    var w = 128, h = 136, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#ebdab0';
    g.fillRect(0, 0, w, h);
    rusticatedPilaster(g, 0, 26, 20, h - 26, 12);
    rusticatedPilaster(g, w - 20, 26, 20, h - 26, 12);
    brickPanel(g, 20, 32, w - 40, h - 36, 9, 5);
    corniceBand(g, 0, 22, w, 12);
    g.fillStyle = '#f6edd5';
    g.beginPath(); g.arc(w * 0.5, 14, 10, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#4a5c6b';
    g.beginPath(); g.arc(w * 0.5, 14, 5.5, 0, Math.PI * 2); g.fill();
    archWindow(g, 34, 46, w - 68, 76, 'grand');
    paperGrain(g, w, h, 0.04, 150);
    return c;
  }

  function makeTowerShaftTex() {
    var w = 240, h = 560, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#ead8ae';
    g.fillRect(0, 0, w, h);
    rusticatedPilaster(g, 0, 0, 44, h, 14);
    rusticatedPilaster(g, w - 44, 0, 44, h, 14);
    brickPanel(g, 44, 18, w - 88, h - 18, 12, 6);
    var tx = 52, ty = 44, tw = (w - 104) / 3;
    archWindow(g, tx + 2, ty, tw - 4, 86, 'trif');
    archWindow(g, tx + tw + 2, ty, tw - 4, 86, 'trif');
    archWindow(g, tx + tw * 2 + 2, ty, tw - 4, 86, 'trif');
    g.fillStyle = '#efe0ba';
    g.fillRect(tx + tw - 3, ty + 84, 6, 170);
    g.fillRect(tx + tw * 2 - 3, ty + 84, 6, 170);
    archWindow(g, w * 0.5 - 16, 200, 32, 62, 'trif');
    corniceBand(g, 0, 310, w, 16);
    archWindow(g, w * 0.5 - 32, 344, 64, 96, 'grand');
    corniceBand(g, 0, 456, w, 14);
    archWindow(g, w * 0.5 - 34, 480, 68, 80, 'ground');
    corniceBand(g, 0, 0, w, 18);
    paperGrain(g, w, h, 0.04, 550);
    return c;
  }

  function makeClockBoxTex() {
    var w = 240, h = 240, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#ead8ae';
    g.fillRect(0, 0, w, h);
    rusticatedPilaster(g, 0, 14, 28, h - 14, 15);
    rusticatedPilaster(g, w - 28, 14, 28, h - 14, 15);
    brickPanel(g, 28, 18, w - 56, h - 32, 11, 5.5);
    corniceBand(g, 0, 0, w, 16);
    corniceBand(g, 0, h - 22, w, 10);
    g.fillStyle = '#3f3834';
    g.fillRect(w * 0.5 - 10, h - 24, 20, 20);
    g.strokeStyle = '#f3e7c8';
    g.lineWidth = 2;
    g.strokeRect(w * 0.5 - 10, h - 24, 20, 20);

    var cx = w * 0.5, cy = 112, R = 68;
    g.strokeStyle = '#f4e8ca';
    g.lineWidth = 4;
    g.strokeRect(cx - R - 8, cy - R - 8, (R + 8) * 2, (R + 8) * 2);
    var cs = [[-1, -1], [1, -1], [-1, 1], [1, 1]], ci;
    g.fillStyle = '#f4e6be';
    for (ci = 0; ci < 4; ci += 1) {
      g.beginPath(); g.arc(cx + cs[ci][0] * (R - 2), cy + cs[ci][1] * (R - 2), 6, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#f8f0dc';
    g.beginPath(); g.arc(cx, cy, R + 4, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#9c7e4a'; g.lineWidth = 2.5; g.stroke();
    g.fillStyle = '#dfe8ec';
    g.beginPath(); g.arc(cx, cy, R - 3, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#eef4f6';
    g.beginPath(); g.arc(cx, cy, R * 0.66, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#363d44'; g.lineWidth = 2;
    g.beginPath(); g.arc(cx, cy, R - 4, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 1.4;
    g.beginPath(); g.arc(cx, cy, R * 0.66, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(cx, cy, R * 0.28, 0, Math.PI * 2); g.stroke();

    var m, a, r1, r2;
    for (m = 0; m < 60; m += 1) {
      a = (m / 60) * Math.PI * 2 - Math.PI * 0.5;
      r1 = (m % 5 === 0) ? R - 11 : R - 8;
      r2 = R - 4;
      g.strokeStyle = '#32383e';
      g.lineWidth = (m % 5 === 0) ? 2 : 1;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      g.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      g.stroke();
    }
    var nums = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    g.fillStyle = '#2a3036';
    g.font = 'bold 11px Georgia,serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (m = 0; m < 12; m += 1) {
      a = (m / 12) * Math.PI * 2 - Math.PI * 0.5;
      g.save();
      g.translate(cx + Math.cos(a) * (R * 0.78), cy + Math.sin(a) * (R * 0.78));
      g.rotate(a + Math.PI * 0.5);
      g.fillText(nums[m], 0, 0);
      g.restore();
    }
    function hand(angleRad, len, wid) {
      g.save(); g.translate(cx, cy); g.rotate(angleRad);
      g.fillStyle = '#262b30';
      g.beginPath(); g.moveTo(-wid, 9); g.lineTo(0, -len); g.lineTo(wid, 9); g.closePath(); g.fill();
      g.restore();
    }
    hand((-60) * Math.PI / 180, R * 0.56, 4.2);
    hand((60) * Math.PI / 180, R * 0.78, 3.0);
    g.fillStyle = '#cfa95c';
    g.beginPath(); g.arc(cx, cy, 4.5, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#32383e'; g.lineWidth = 1.2; g.stroke();
    paperGrain(g, w, h, 0.036, 300);
    return c;
  }

  function makeBelfryTex() {
    var w = 180, h = 180, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#ead8ae';
    g.fillRect(0, 0, w, h);
    rusticatedPilaster(g, 0, 12, 26, h - 12, 14);
    rusticatedPilaster(g, w - 26, 12, 26, h - 12, 14);
    brickPanel(g, 26, 16, w - 52, h - 16, 10, 5);
    corniceBand(g, 0, 0, w, 15);
    archWindow(g, 46, 36, w - 92, 118, 'grand');
    var yy;
    g.strokeStyle = '#343c44'; g.lineWidth = 2;
    for (yy = 78; yy < 148; yy += 9) { g.beginPath(); g.moveTo(50, yy); g.lineTo(w - 50, yy); g.stroke(); }
    g.fillStyle = '#efe0b8'; g.fillRect(26, 152, w - 52, 28);
    g.fillStyle = '#ad8c54';
    for (yy = 34; yy < w - 34; yy += 12) { g.fillRect(yy, 158, 5, 16); }
    paperGrain(g, w, h, 0.036, 180);
    return c;
  }

  function makeZincTex() {
    var w = 256, h = 256, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#758592'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8596a3'; g.fillRect(0, 0, w, 34);
    g.fillStyle = '#657582'; g.fillRect(0, h - 28, w, 28);
    var x, y;
    for (x = 12; x < w; x += 20) {
      g.fillStyle = 'rgba(225,236,244,0.28)'; g.fillRect(x, 0, 1.6, h);
      g.fillStyle = 'rgba(38,48,58,0.28)'; g.fillRect(x + 1.6, 0, 1.8, h);
    }
    for (y = 36; y < h; y += 40) {
      g.fillStyle = 'rgba(38,48,58,0.14)'; g.fillRect(0, y, w, 1.4);
    }
    paperGrain(g, w, h, 0.036, 360);
    return c;
  }

  function makeNaveSideTex() {
    var w = 256, h = 280, c = mk(w, h), g = c.getContext('2d');
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#48413c'; g.fillRect(0, 140, w, 140);
    var x;
    g.fillStyle = '#685c53';
    for (x = 0; x <= w; x += 64) { g.fillRect(x - 6, 140, 12, 140); }
    g.fillStyle = '#4e433c'; g.fillRect(0, 128, w, 26);
    g.strokeStyle = '#927f6f'; g.lineWidth = 2.2;
    for (x = 0; x < w; x += 22) {
      g.beginPath(); g.moveTo(x, 128); g.lineTo(x + 22, 154); g.moveTo(x + 22, 128); g.lineTo(x, 154); g.stroke();
    }
    g.save();
    g.beginPath(); g.moveTo(0, 128); g.quadraticCurveTo(w * 0.5, -108, w, 128); g.closePath(); g.clip();
    g.fillStyle = '#606d78'; g.fillRect(0, 0, w, 128);
    g.fillStyle = '#4d5862'; g.fillRect(0, 86, w, 42);
    g.strokeStyle = 'rgba(205,216,224,0.42)'; g.lineWidth = 1.6;
    for (x = 12; x < w; x += 14) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); }
    g.restore();
    g.strokeStyle = '#745c4d'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(2, 128); g.quadraticCurveTo(w * 0.5, -104, w - 2, 128); g.stroke();
    return c;
  }

  function makeBrickWallTex() {
    var w = 220, h = 96, c = mk(w, h), g = c.getContext('2d');
    brickPanel(g, 0, 10, w, h - 22, 11, 5.5);
    corniceBand(g, 0, 0, w, 12);
    g.fillStyle = '#bfb6a6'; g.fillRect(0, h - 14, w, 14);
    var n = 4, aw = (w - 24) / n, i, ax;
    for (i = 0; i < n; i += 1) {
      ax = 12 + i * aw + 5;
      g.fillStyle = 'rgba(72,38,28,0.26)';
      g.beginPath();
      g.arc(ax + (aw - 10) * 0.5, 36, (aw - 10) * 0.5, Math.PI, 0, false);
      g.lineTo(ax + aw - 10, h - 18); g.lineTo(ax, h - 18); g.closePath(); g.fill();
    }
    paperGrain(g, w, h, 0.036, 160);
    return c;
  }

  function makeLambrequimTex() {
    var w = 320, h = 36, c = mk(w, h), g = c.getContext('2d');
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#f6edd5'; g.fillRect(0, 0, w, 12);
    g.fillStyle = '#6d7c6d'; g.fillRect(0, 12, w, 3);
    var x;
    g.fillStyle = '#f4ebd2';
    for (x = 0; x < w; x += 8) {
      g.beginPath();
      g.moveTo(x + 0.5, 15); g.lineTo(x + 7.5, 15); g.lineTo(x + 6.5, 29); g.lineTo(x + 4, 34); g.lineTo(x + 1.5, 29);
      g.closePath(); g.fill();
      g.fillStyle = '#d3c097'; g.fillRect(x + 3.4, 18, 1.2, 6);
      g.fillStyle = '#f4ebd2';
    }
    return c;
  }

  function makePlazaGroundTex() {
    var w = 720, h = 460, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#ddd5c4'; g.fillRect(0, 0, w, h);
    var x, y;
    g.strokeStyle = 'rgba(136,122,100,0.18)'; g.lineWidth = 1;
    for (x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h * 0.78); g.stroke(); }
    for (y = 0; y < h * 0.78; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = '#efe8d9'; g.fillRect(0, h * 0.78, w, 10);
    g.fillStyle = '#b9af9b'; g.fillRect(0, h * 0.78 + 10, w, 4);
    g.fillStyle = '#7c7a76'; g.fillRect(0, h * 0.81, w, h * 0.19);
    g.fillStyle = 'rgba(240,232,212,0.38)';
    for (x = 24; x < w - 24; x += 68) { g.fillRect(x, h * 0.90, 32, 3.5); }
    g.fillStyle = '#5d5752'; g.fillRect(52, 30, 445, 112);
    g.strokeStyle = 'rgba(182,176,164,0.36)'; g.lineWidth = 2;
    for (y = 50; y <= 118; y += 22) { g.beginPath(); g.moveTo(52, y); g.lineTo(497, y); g.stroke(); }
    g.fillStyle = 'rgba(72,58,52,0.16)'; g.fillRect(96, 134, 574, 224);
    g.fillStyle = 'rgba(72,58,52,0.13)'; g.fillRect(100, 322, 560, 22);
    g.strokeStyle = 'rgba(116,94,68,0.28)'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4);
    paperGrain(g, w, h, 0.04, 1000);
    return c;
  }

  function makePlinthTex(withPlaque) {
    var w = 800, h = 50, c = mk(w, h), g = c.getContext('2d');
    g.fillStyle = '#7e6248'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8d7054'; g.fillRect(0, 0, w, 12);
    g.fillStyle = '#6c523b'; g.fillRect(0, h - 10, w, 10);
    var y;
    for (y = 14; y < h - 10; y += 6) {
      g.fillStyle = y % 12 === 0 ? 'rgba(255,236,205,0.06)' : 'rgba(42,26,14,0.09)';
      g.fillRect(0, y, w, 1.5);
    }
    g.fillStyle = '#dcc07a'; g.fillRect(0, 3, w, 2);
    if (withPlaque) {
      var pw = 218, ph = 26, px = (w - pw) * 0.5, py = 13;
      g.fillStyle = '#e5cb89'; g.fillRect(px, py, pw, ph);
      g.fillStyle = '#f2dfa8'; g.fillRect(px, py, pw, 5);
      g.fillStyle = '#cca95e'; g.fillRect(px, py + ph - 5, pw, 5);
      g.strokeStyle = '#7b5f2b'; g.lineWidth = 1.6; g.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1);
      g.fillStyle = '#7b5f2b';
      g.beginPath(); g.arc(px + 9, py + ph * 0.5, 2, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(px + pw - 9, py + ph * 0.5, 2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3d2c14';
      g.font = 'bold 12px Georgia,serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('ESTAÇÃO DA LUZ · 1901', w * 0.5, py + ph * 0.5 + 0.5);
    }
    paperGrain(g, w, h, 0.03, 200);
    return c;
  }

  function makeLampSprite(lit) {
    var w = 52, h = 148, c = mk(w, h), g = c.getContext('2d');
    var cx = w * 0.5;
    if (lit) {
      g.fillStyle = 'rgba(248,218,136,0.22)';
      g.beginPath(); g.arc(cx, 27, 21, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,232,162,0.34)';
      g.beginPath(); g.arc(cx, 27, 14, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#3d4447';
    g.fillRect(cx - 2.2, 36, 4.4, 104);
    g.fillRect(cx - 5.5, 118, 11, 22);
    g.fillRect(cx - 8, 138, 16, 7);
    g.fillRect(cx - 6, 38, 12, 3.5);
    g.fillStyle = lit ? '#fdf0be' : '#b7bec0';
    g.beginPath(); g.arc(cx, 27, 9, 0, Math.PI * 2); g.fill();
    if (lit) {
      g.fillStyle = '#fffbe8';
      g.beginPath(); g.arc(cx - 2, 24, 3.5, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = '#3d4447'; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = '#33393c';
    g.beginPath(); g.moveTo(cx - 10, 20); g.lineTo(cx, 10); g.lineTo(cx + 10, 20); g.closePath(); g.fill();
    return c;
  }

  function getTextures() {
    if (cachedTextures) { return cachedTextures; }
    resetSeed();
    cachedTextures = {
      main: makeMainFacadeTex(6, 640),
      avant: makeMainFacadeTex(2, 240),
      pavF: makePavilionTex(false),
      pavS: makePavilionTex(true),
      ped: makePedimentTex(),
      shaft: makeTowerShaftTex(),
      clock: makeClockBoxTex(),
      belfry: makeBelfryTex(),
      zinc: makeZincTex(),
      naveSide: makeNaveSideTex(),
      brickWall: makeBrickWallTex(),
      lamb: makeLambrequimTex(),
      ground: makePlazaGroundTex(),
      plinthF: makePlinthTex(true),
      plinthS: makePlinthTex(false),
      lampOn: makeLampSprite(true),
      lampOff: makeLampSprite(false)
    };
    return cachedTextures;
  }

  /* Monta instância interativa do Diorama #1 dentro de um <canvas> */
  function mount(cv, opts) {
    opts = opts || {};
    if (!cv || !cv.getContext) { return null; }
    var ctx = cv.getContext('2d');
    var T = getTextures();

    var BASE_W = 680, BASE_H = 460;
    var DPR = Math.min(root.devicePixelRatio || 1, 2);
    var silCv = document.createElement('canvas');
    var silCtx = silCv.getContext('2d');

    var EL = 20.5 * Math.PI / 180;
    var CE = Math.cos(EL), SE = Math.sin(EL);
    var S = 30.2 * DPR, CX = 342 * DPR, CY = 344 * DPR;

    var A0 = -0.30, AMP = 0.45;
    var ang = A0, overPull = 0, hitSide = 0, hitFlash = 0;
    var dragging = false, lastX = 0, vel = 0;
    var need = true, silMode = !!opts.silhouette;
    var clockT = 0, lampFlickerOn = true, lampForce = null;
    var rafId = null, alive = true;

    var LX = 0.56, LY = 0.64, LZ = 0.52;
    var LL = Math.sqrt(LX * LX + LY * LY + LZ * LZ);
    LX /= LL; LY /= LL; LZ /= LL;
    var ca = 1, sa = 0, qx = 0, qy = 0;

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

    function resize(dispW, dispH) {
      DPR = Math.min(root.devicePixelRatio || 1, 2);
      var cw = Math.round(BASE_W * DPR);
      var ch = Math.round(BASE_H * DPR);
      if (cv.width !== cw || cv.height !== ch) {
        cv.width = cw;
        cv.height = ch;
        silCv.width = cw;
        silCv.height = ch;
      }
      if (dispW && dispH) {
        cv.style.width = Math.floor(dispW) + 'px';
        cv.style.height = Math.floor(dispH) + 'px';
      }
      S = 30.2 * DPR;
      CX = 342 * DPR;
      CY = 344 * DPR;
      need = true;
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

    function polyColor(target, pts, n, rgb, strokeCol) {
      var spts = [], i;
      for (i = 0; i < pts.length; i += 1) {
        pt(pts[i][0], pts[i][1], pts[i][2]);
        spts.push([qx, qy]);
      }
      var ax = spts[1][0] - spts[0][0], ay = spts[1][1] - spts[0][1];
      var bx = spts[2][0] - spts[0][0], by = spts[2][1] - spts[0][1];
      if (ax * by - ay * bx <= 0) { return; }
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

    function polyTexTrap(target, pTL, pTR, pBR, pBL, n, tex) {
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
      target.strokeStyle = 'rgba(218,228,236,0.34)';
      target.lineWidth = 1.0 * DPR;
      target.beginPath();
      target.moveTo(s[0][0], s[0][1]); target.lineTo(s[1][0], s[1][1]); target.lineTo(s[2][0], s[2][1]);
      target.moveTo(s[3][0], s[3][1]); target.lineTo(s[0][0], s[0][1]);
      target.stroke();
    }

    function drawBox(target, x0, x1, y0, y1, z0, z1, spec) {
      var w = x1 - x0, h = y1 - y0, d = z1 - z0;
      var defTop = spec.topCol || [220, 206, 170];
      var defWall = spec.wallCol || [234, 214, 166];
      if (spec.front) { quadTex(target, [x0, y1, z1], [w, 0, 0], [0, -h, 0], [0, 0, 1], spec.front); }
      else if (spec.front !== false) { polyColor(target, [[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]], [0, 0, 1], defWall); }
      if (spec.right) { quadTex(target, [x1, y1, z1], [0, 0, -d], [0, -h, 0], [1, 0, 0], spec.right); }
      else if (spec.right !== false) { polyColor(target, [[x1, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1]], [1, 0, 0], defWall); }
      if (spec.back) { quadTex(target, [x1, y1, z0], [-w, 0, 0], [0, -h, 0], [0, 0, -1], spec.back); }
      else if (spec.back !== false) { polyColor(target, [[x1, y1, z0], [x0, y1, z0], [x0, y0, z0], [x1, y0, z0]], [0, 0, -1], defWall); }
      if (spec.left) { quadTex(target, [x0, y1, z0], [0, 0, d], [0, -h, 0], [-1, 0, 0], spec.left); }
      else if (spec.left !== false) { polyColor(target, [[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]], [-1, 0, 0], defWall); }
      if (spec.top) { quadTex(target, [x0, y1, z0], [w, 0, 0], [0, 0, d], [0, 1, 0], spec.top); }
      else if (spec.top !== false) { polyColor(target, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], defTop); }
    }

    function drawMansard(target, x0, x1, z0, z1, y0, y1, insetX, insetZ, tex, hasSpire, spireH) {
      var tx0 = x0 + insetX, tx1 = x1 - insetX, tz0 = z0 + insetZ, tz1 = z1 - insetZ;
      var hy = y1 - y0, nx = hy, ny = Math.max(0.4, (insetX + insetZ) * 0.5);
      var nl = Math.sqrt(nx * nx + ny * ny);
      nx /= nl; ny /= nl;
      polyTexTrap(target, [tx0, y1, tz1], [tx1, y1, tz1], [x1, y0, z1], [x0, y0, z1], [0, ny, nx], tex);
      polyTexTrap(target, [tx1, y1, tz1], [tx1, y1, tz0], [x1, y0, z0], [x1, y0, z1], [nx, ny, 0], tex);
      polyTexTrap(target, [tx1, y1, tz0], [tx0, y1, tz0], [x0, y0, z0], [x1, y0, z0], [0, ny, -nx], tex);
      polyTexTrap(target, [tx0, y1, tz0], [tx0, y1, tz1], [x0, y0, z1], [x0, y0, z0], [-nx, ny, 0], tex);
      polyColor(target, [[tx0, y1, tz0], [tx1, y1, tz0], [tx1, y1, tz1], [tx0, y1, tz1]], [0, 1, 0], [132, 146, 158], 'rgba(224,234,242,0.48)');
      if (hasSpire) {
        var mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;
        pt(mx, y1, mz); var bx = qx, by = qy;
        pt(mx, y1 + spireH, mz); var ex = qx, ey = qy;
        target.strokeStyle = '#4a545d'; target.lineWidth = 2.0 * DPR;
        target.beginPath(); target.moveTo(bx, by); target.lineTo(ex, ey); target.stroke();
        target.fillStyle = '#dec074';
        target.beginPath(); target.arc(bx, by - 2 * DPR, 2.8 * DPR, 0, Math.PI * 2); target.fill();
        target.beginPath(); target.arc(ex, ey, 1.9 * DPR, 0, Math.PI * 2); target.fill();
      }
    }

    function drawPediment(target, cx, y0, z, w, h, alongZ) {
      var hw = w * 0.5, d = 0.24;
      if (!alongZ) {
        drawBox(target, cx - hw, cx + hw, y0, y0 + h, z - d, z, { front: T.ped, wallCol: [236, 218, 170], topCol: [248, 236, 198] });
        drawBox(target, cx - hw * 0.65, cx + hw * 0.65, y0 + h, y0 + h + 0.16, z - d * 0.9, z + 0.02, { wallCol: [246, 232, 190], topCol: [250, 240, 206] });
        pt(cx, y0 + h + 0.16, z - d * 0.45); var px = qx, py = qy;
        pt(cx, y0 + h + 0.48, z - d * 0.45);
        target.strokeStyle = '#7e6844'; target.lineWidth = 1.4 * DPR;
        target.beginPath(); target.moveTo(px, py); target.lineTo(qx, qy); target.stroke();
      } else {
        drawBox(target, cx, cx + d, y0, y0 + h, z - hw, z + hw, { left: T.ped, wallCol: [236, 218, 170], topCol: [248, 236, 198] });
        drawBox(target, cx - 0.02, cx + d * 0.9, y0 + h, y0 + h + 0.16, z - hw * 0.65, z + hw * 0.65, { wallCol: [246, 232, 190], topCol: [250, 240, 206] });
        pt(cx + d * 0.45, y0 + h + 0.16, z); var px2 = qx, py2 = qy;
        pt(cx + d * 0.45, y0 + h + 0.48, z);
        target.strokeStyle = '#7e6844'; target.lineWidth = 1.4 * DPR;
        target.beginPath(); target.moveTo(px2, py2); target.lineTo(qx, qy); target.stroke();
      }
    }

    function drawPinnacle(target, cx, y0, cz) {
      drawBox(target, cx - 0.13, cx + 0.13, y0, y0 + 0.44, cz - 0.13, cz + 0.13, { wallCol: [238, 220, 172], topCol: [248, 236, 196] });
      drawMansard(target, cx - 0.12, cx + 0.12, cz - 0.12, cz + 0.12, y0 + 0.44, y0 + 0.78, 0.10, 0.10, T.zinc, true, 0.24);
    }

    /* POUSADA GEOMÉTRICA REAL: sombra projetada exata do plinto acompanhando o giro (ZERO elipse artificial!) */
    function drawGroundedShadow(target) {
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
      /* Camada 1: sombra projetada longa na direção oposta à luz solar (chapada e fiel ao ângulo do plinto) */
      projQuad(-8.05, 6.85, -5.08, 4.25, -1.12, 'rgba(54,44,34,0.10)');
      /* Camada 2: sombra de contato rente ao rodapé recuado (peso físico de maquete assentada na mesa) */
      projQuad(-7.58, 7.22, -4.74, 4.52, -1.12, 'rgba(42,32,24,0.18)');
    }

    function drawPlinth(target) {
      /* Rodapé/socalco recuado escuro de museu (ancora o plinto com peso físico real!) */
      drawBox(target, -7.12, 7.12, -1.10, -0.92, -4.32, 4.32, {
        wallCol: [74, 56, 40],
        top: false
      });
      /* Plinto principal em nogueira pastel com plaquinha 1:1 */
      drawBox(target, -7.35, 7.35, -0.92, 0, -4.55, 4.55, {
        front: T.plinthF, left: T.plinthS, right: T.plinthS, back: T.plinthS, top: T.ground
      });
    }

    function drawTrainShed(target) {
      var x0 = -6.10, x1 = 3.25, z0 = -4.00, z1 = -1.68;
      drawBox(target, x0, x1, 0, 2.02, z0, z1, { wallCol: [86, 78, 72], top: false });
      var segs = 6, i, cz = (z0 + z1) * 0.5, rad = (z1 - z0) * 0.5;
      var a1, a2, za, ya, zb, yb, nmz, nmy;
      for (i = 0; i < segs; i += 1) {
        a1 = Math.PI - (i / segs) * Math.PI;
        a2 = Math.PI - ((i + 1) / segs) * Math.PI;
        za = cz + Math.cos(a1) * rad; ya = 2.02 + Math.sin(a1) * 1.88;
        zb = cz + Math.cos(a2) * rad; yb = 2.02 + Math.sin(a2) * 1.88;
        nmz = Math.cos((a1 + a2) * 0.5); nmy = Math.sin((a1 + a2) * 0.5);
        quadTex(target, [x0, ya, za], [x1 - x0, 0, 0], [0, yb - ya, zb - za], [0, nmy, nmz], T.zinc);
      }
      drawBox(target, x0 + 0.15, x1 - 0.15, 3.84, 4.10, cz - 0.30, cz + 0.30, { wallCol: [142, 154, 164], topCol: [160, 172, 182] });
      quadTex(target, [x0 - 0.02, 3.92, z0], [0, 0, z1 - z0], [0, -3.92, 0], [-1, 0, 0], T.naveSide);
    }

    function drawRightWing(target) {
      drawBox(target, 5.75, 6.95, 0, 3.05, -1.25, 1.55, { front: T.pavF, right: T.pavS, wallCol: [232, 214, 168], topCol: [128, 138, 148] });
      drawBox(target, 5.75, 7.05, 3.05, 3.22, -1.32, 1.64, { wallCol: [246, 232, 192], topCol: [138, 148, 158] });
      drawMansard(target, 5.82, 6.90, -1.18, 1.48, 3.22, 3.95, 0.25, 0.55, T.zinc, false, 0);
    }

    function drawClockTower(target) {
      var x0 = 3.65, x1 = 5.78, z0 = -0.35, z1 = 1.82;
      var cx = (x0 + x1) * 0.5, cz = (z0 + z1) * 0.5;
      drawBox(target, x0, x1, 0, 6.35, z0, z1, { front: T.shaft, left: T.shaft, right: T.shaft, back: T.shaft, topCol: [234, 218, 176] });
      drawBox(target, x0 - 0.20, x1 + 0.20, 6.35, 6.62, z0 - 0.20, z1 + 0.20, { wallCol: [246, 232, 188], topCol: [238, 222, 182] });
      drawBox(target, x0 + 0.08, x1 - 0.08, 6.62, 8.45, z0 + 0.08, z1 - 0.08, { front: T.clock, left: T.clock, right: T.clock, back: T.clock, topCol: [232, 216, 174] });
      drawBox(target, x0 - 0.14, x1 + 0.14, 8.45, 8.70, z0 - 0.14, z1 + 0.14, { wallCol: [248, 234, 194], topCol: [224, 210, 174] });

      var pins = [{ x: x0 + 0.02, z: z0 + 0.02 }, { x: x1 - 0.02, z: z0 + 0.02 }, { x: x0 + 0.02, z: z1 - 0.02 }, { x: x1 - 0.02, z: z1 - 0.02 }];
      var topItems = [{
        k: -cx * sa + cz * ca,
        fn: function () { drawBox(target, cx - 0.68, cx + 0.68, 8.70, 9.95, cz - 0.68, cz + 0.68, { front: T.belfry, left: T.belfry, right: T.belfry, back: T.belfry, topCol: [234, 218, 176] }); }
      }];
      var pi;
      for (pi = 0; pi < 4; pi += 1) {
        (function (p) {
          topItems.push({ k: -p.x * sa + p.z * ca, fn: function () { drawPinnacle(target, p.x, 8.70, p.z); } });
        }(pins[pi]));
      }
      topItems.sort(function (a, b) { return a.k - b.k; });
      for (pi = 0; pi < topItems.length; pi += 1) { topItems[pi].fn(); }

      drawBox(target, cx - 0.80, cx + 0.80, 9.95, 10.16, cz - 0.80, cz + 0.80, { wallCol: [248, 234, 194], topCol: [224, 210, 172] });
      drawBox(target, cx - 0.44, cx + 0.44, 10.16, 10.82, cz - 0.44, cz + 0.44, { front: T.belfry, left: T.belfry, right: T.belfry, back: T.belfry, topCol: [152, 162, 172] });
      drawMansard(target, cx - 0.48, cx + 0.48, cz - 0.48, cz + 0.48, 10.82, 11.24, 0.12, 0.12, T.zinc, false, 0);
      drawMansard(target, cx - 0.36, cx + 0.36, cz - 0.36, cz + 0.36, 11.24, 11.58, 0.24, 0.24, T.zinc, true, 1.38);
    }

    function drawMainBody(target) {
      var x0 = -1.55, x1 = 3.65, z0 = -1.65, z1 = 1.65;
      drawBox(target, x0, x1, 0, 3.88, z0, z1, { front: T.main, wallCol: [232, 212, 164], topCol: [182, 172, 148] });
      drawBox(target, 0.18, 1.92, 0, 3.88, 1.63, 1.82, { front: T.avant, wallCol: [238, 220, 172], topCol: [234, 218, 176] });
      drawBox(target, x0 - 0.08, x1 + 0.06, 3.88, 4.06, z0 - 0.08, z1 + 0.24, { wallCol: [248, 234, 194], topCol: [214, 204, 174] });
      drawMansard(target, x0 + 0.08, 0.12, z0 + 0.25, z1 - 0.12, 4.06, 4.72, 0.15, 0.55, T.zinc, false, 0);
      drawMansard(target, 1.98, x1 - 0.06, z0 + 0.25, z1 - 0.12, 4.06, 4.72, 0.15, 0.55, T.zinc, false, 0);
      drawMansard(target, 0.02, 2.08, z0 + 0.18, z1 + 0.08, 4.06, 5.72, 0.52, 0.80, T.zinc, false, 0);
      drawPediment(target, 1.05, 4.06, 1.82, 0.94, 1.06, false);
      drawPinnacle(target, 0.12, 4.06, 1.74);
      drawPinnacle(target, 1.98, 4.06, 1.74);
    }

    function drawPavilion(target, effAng) {
      var x0 = -5.02, x1 = -1.52, z0 = -1.72, z1 = 2.08;
      drawBox(target, x0, x1, 0, 4.12, z0, z1, { front: T.pavF, left: T.pavS, right: T.pavS, wallCol: [236, 218, 170], topCol: [200, 190, 166] });
      drawBox(target, x0 - 0.18, x1 + 0.16, 4.12, 4.34, z0 - 0.16, z1 + 0.18, { wallCol: [248, 236, 198], topCol: [220, 208, 178] });
      if (effAng < 0) {
        drawPediment(target, x0 - 0.06, 4.34, -0.78, 0.92, 0.98, true);
        drawPediment(target, x0 - 0.06, 4.34, 1.12, 0.92, 0.98, true);
      }
      drawMansard(target, x0 + 0.18, x1 - 0.24, z0 + 0.16, 0.08, 4.34, 6.22, 0.85, 0.48, T.zinc, true, 1.35);
      drawMansard(target, x0 + 0.18, x1 - 0.24, 0.26, z1 - 0.16, 4.34, 6.22, 0.85, 0.48, T.zinc, true, 1.35);
      if (effAng >= 0) {
        drawPediment(target, x0 - 0.06, 4.34, -0.78, 0.92, 0.98, true);
        drawPediment(target, x0 - 0.06, 4.34, 1.12, 0.92, 0.98, true);
      }
      drawPediment(target, -4.08, 4.34, z1 + 0.08, 0.92, 0.96, false);
      drawPediment(target, -2.42, 4.34, z1 + 0.08, 0.92, 0.96, false);
      drawPinnacle(target, x0 + 0.02, 4.34, z1 - 0.02);
      drawPinnacle(target, x1 - 0.04, 4.34, z1 - 0.02);
    }

    function drawLeftMarquee(target) {
      quadTex(target, [-5.66, 1.44, -1.52], [0.66, 0.16, 0], [0, 0, 4.26], [-0.24, 0.97, 0], T.zinc);
      quadTex(target, [-5.66, 1.44, -1.52], [0, 0, 4.26], [0, -0.34, 0], [-1, 0, 0], T.lamb, true);
    }

    function drawFrontMarquee(target) {
      quadTex(target, [-5.66, 1.60, 2.08], [4.16, 0, 0], [0, -0.16, 0.66], [0, 0.97, 0.24], T.zinc);
      quadTex(target, [-5.66, 1.44, 2.74], [4.16, 0, 0], [0, -0.34, 0], [0, 0, 1], T.lamb, true);
      quadTex(target, [-1.52, 1.60, 1.65], [8.50, 0, 0], [0, -0.18, 0.78], [0, 0.97, 0.24], T.zinc);
      quadTex(target, [-1.52, 1.42, 2.43], [8.50, 0, 0], [0, -0.34, 0], [0, 0, 1], T.lamb, true);
    }

    function drawEntryWall(target) {
      drawBox(target, -6.68, -5.02, 0, 0.96, 1.56, 1.94, { front: T.brickWall, left: T.brickWall, topCol: [238, 224, 186], wallCol: [190, 118, 98] });
      drawBox(target, -6.96, -6.54, 0, 1.24, 1.48, 2.02, { wallCol: [242, 226, 182], topCol: [250, 240, 206] });
      drawBox(target, -7.02, -6.48, 1.24, 1.36, 1.42, 2.08, { wallCol: [248, 236, 198], topCol: [252, 244, 214] });
    }

    function drawLampPost(target, x, z, isLit) {
      pt(x, 0, z);
      var sx = qx, sy = qy;
      target.save();
      target.fillStyle = 'rgba(66,54,48,0.18)';
      target.beginPath();
      target.ellipse(sx - 9 * DPR, sy - 2 * DPR, 12 * DPR, 2.6 * DPR, -0.18, 0, Math.PI * 2);
      target.fill();
      if (isLit) {
        target.fillStyle = 'rgba(248,224,148,0.16)';
        target.beginPath();
        target.ellipse(sx, sy + 1 * DPR, 15 * DPR, 4.6 * DPR, 0, 0, Math.PI * 2);
        target.fill();
      }
      target.restore();
      var spr = isLit ? T.lampOn : T.lampOff;
      var sw = 0.78 * S;
      var sh = sw * (spr.height / spr.width);
      target.drawImage(spr, sx - sw * 0.5, sy - sh + 2 * DPR, sw, sh);
    }

    function drawScene(target, includeShadow) {
      var effAng = ang + overPull;
      ca = Math.cos(effAng);
      sa = Math.sin(effAng);
      if (includeShadow) { drawGroundedShadow(target); }
      drawPlinth(target);
      drawTrainShed(target);
      if (effAng < 0) {
        drawLeftMarquee(target);
        drawEntryWall(target);
      }
      var blocks = [
        { k: -6.35 * sa + 0.15 * ca, fn: function () { drawRightWing(target); } },
        { k: -4.72 * sa + 0.74 * ca, fn: function () { drawClockTower(target); } },
        { k: -1.05 * sa + 0.00 * ca, fn: function () { drawMainBody(target); } },
        { k:  3.27 * sa + 0.18 * ca, fn: function () { drawPavilion(target, effAng); } }
      ];
      blocks.sort(function (a, b) { return a.k - b.k; });
      var i;
      for (i = 0; i < blocks.length; i += 1) { blocks[i].fn(); }
      if (effAng >= 0) {
        drawLeftMarquee(target);
        drawEntryWall(target);
      }
      drawFrontMarquee(target);
      var firstLit = lampForce !== null ? lampForce : lampFlickerOn;
      var lamps = [
        { x: -4.3, z: 3.45, lit: firstLit },
        { x:  0.6, z: 3.45, lit: true },
        { x:  5.1, z: 3.45, lit: true }
      ];
      for (i = 0; i < lamps.length; i += 1) { lamps[i].k = -lamps[i].x * sa + lamps[i].z * ca; }
      lamps.sort(function (a, b) { return a.k - b.k; });
      for (i = 0; i < lamps.length; i += 1) { drawLampPost(target, lamps[i].x, lamps[i].z, lamps[i].lit); }
    }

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
      if (!silMode) {
        drawScene(ctx, true);
        notifyRail();
        return;
      }
      var effAng = ang + overPull;
      ca = Math.cos(effAng);
      sa = Math.sin(effAng);
      drawGroundedShadow(ctx);
      silCtx.setTransform(1, 0, 0, 1, 0, 0);
      silCtx.clearRect(0, 0, silCv.width, silCv.height);
      drawScene(silCtx, false);
      silCtx.save();
      silCtx.globalCompositeOperation = 'source-in';
      silCtx.fillStyle = opts.silhouetteColor || '#4e5b52';
      silCtx.fillRect(0, 0, silCv.width, silCv.height);
      silCtx.restore();
      ctx.drawImage(silCv, 0, 0);
      notifyRail();
    }

    function down(x) {
      dragging = true; lastX = x; vel = 0;
      if (cv.classList) { cv.classList.add('is-dragging'); }
    }
    function move(x) {
      if (!dragging) { return; }
      var dx = x - lastX; lastX = x;
      var raw = ang + dx * 0.0085;
      var minA = A0 - AMP, maxA = A0 + AMP;
      if (raw < minA) {
        ang = minA; overPull = Math.max(-0.042, overPull + dx * 0.0018); hitSide = -1; hitFlash = 1; vel = 0;
      } else if (raw > maxA) {
        ang = maxA; overPull = Math.min(0.042, overPull + dx * 0.0018); hitSide = 1; hitFlash = 1; vel = 0;
      } else {
        vel = (raw - ang) * 26; ang = raw; overPull = 0; hitSide = 0;
      }
      need = true;
    }
    function up() {
      if (!dragging) { return; }
      dragging = false;
      if (cv.classList) { cv.classList.remove('is-dragging'); }
    }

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

    function evalLampFlicker(t) {
      var c = t % 5.6;
      if ((c > 3.60 && c < 3.74) || (c > 3.86 && c < 3.98) || (c > 4.22 && c < 4.30)) { return false; }
      return true;
    }

    var lastT = new Date().getTime();
    function tick(now) {
      if (!alive) { return; }
      var t = typeof now === 'number' && now > 1e11 ? now : new Date().getTime();
      var dt = Math.min(0.05, Math.max(0.001, (t - lastT) / 1000));
      lastT = t;
      clockT += dt;

      var nextLit = evalLampFlicker(clockT);
      if (nextLit !== lampFlickerOn) {
        lampFlickerOn = nextLit;
        if (!silMode) { need = true; }
      }
      if (!dragging) {
        if (Math.abs(overPull) > 0.0006) { overPull *= Math.pow(0.002, dt); need = true; }
        else { overPull = 0; }
        if (hitFlash > 0) { hitFlash = Math.max(0, hitFlash - dt * 1.15); notifyRail(); }
        if (Math.abs(vel) > 0.003) {
          var nextA = ang + vel * dt;
          var minA = A0 - AMP, maxA = A0 + AMP;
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
      setLamp: function (on) { lampForce = on; render(); },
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

  E.dioramaLuz = {
    BASE_W: 680,
    BASE_H: 460,
    mount: mount
  };
}(typeof window !== 'undefined' ? window : this));
