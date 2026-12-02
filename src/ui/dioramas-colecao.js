/* Coleção de Dioramas #2 a #5 (Cora Coralina, Clarice Lispector, Real Gabinete, Casa do Rio Vermelho). ES5 puro, zero degradês. */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};
  var E = root.Escr;
  var C = E.dioramaCore;
  if (!C) { return; }

  E.dioramas = E.dioramas || {};

  /* =========================================================================
   * DIORAMA #2 — CASA VELHA DA PONTE (MUSEU CASA DE CORA CORALINA, GOIÁS)
   * ========================================================================= */
  var coraCache = null;
  function coraWindow(g, x, y, w, h, lit) {
    /* Moldura verde-petróleo escura fiel a cora_1.jpg */
    g.fillStyle = '#325d56';
    g.fillRect(x, y, w, h);
    /* Parte superior: vidraça quadriculada branca (3x3) */
    var ix = x + 6, iy = y + 6, iw = w - 12, ih = h - 12;
    var topH = Math.round(ih * 0.46);
    g.fillStyle = lit ? '#f6d98c' : '#3d4f59';
    g.fillRect(ix, iy, iw, topH);
    if (lit) {
      g.fillStyle = '#fdf0c4';
      g.fillRect(ix + 4, iy + 4, iw - 8, topH - 8);
    } else {
      g.fillStyle = 'rgba(225,238,244,0.20)';
      g.beginPath(); g.moveTo(ix, iy + topH); g.lineTo(ix + iw * 0.7, iy); g.lineTo(ix + iw, iy); g.lineTo(ix + iw * 0.25, iy + topH); g.closePath(); g.fill();
    }
    /* Quadriculado branco */
    g.strokeStyle = '#f2efe6';
    g.lineWidth = 2;
    g.strokeRect(ix + 1, iy + 1, iw - 2, topH - 2);
    g.beginPath();
    g.moveTo(ix + iw / 3, iy); g.lineTo(ix + iw / 3, iy + topH);
    g.moveTo(ix + iw * 2 / 3, iy); g.lineTo(ix + iw * 2 / 3, iy + topH);
    g.moveTo(ix, iy + topH / 2); g.lineTo(ix + iw, iy + topH / 2);
    g.stroke();

    /* Parte inferior: veneziana branca dupla (fiel a cora_1.jpg!) */
    var by = iy + topH + 1, bh = ih - topH - 1;
    g.fillStyle = '#eeebe2';
    g.fillRect(ix, by, iw, bh);
    g.strokeStyle = '#b9b4a6';
    g.lineWidth = 1.2;
    g.strokeRect(ix + 1, by + 1, iw - 2, bh - 2);
    g.beginPath(); g.moveTo(ix + iw * 0.5, by); g.lineTo(ix + iw * 0.5, by + bh); g.stroke();
    var ly;
    for (ly = by + 5; ly < by + bh - 2; ly += 4.5) {
      g.fillStyle = 'rgba(98,92,82,0.34)';
      g.fillRect(ix + 3, ly, iw * 0.5 - 5, 1.4);
      g.fillRect(ix + iw * 0.5 + 2, ly, iw * 0.5 - 5, 1.4);
    }
  }

  function buildCoraTextures() {
    if (coraCache) { return coraCache; }
    var rnd = C.makeRng(1780);

    /* Fachada frontal (voltada para a rua/ponte): 2 janelas + porta verde-água + 2 janelas */
    var wf = 520, hf = 210, cf = C.mk(wf, hf), gf = cf.getContext('2d');
    gf.fillStyle = '#f0ede4'; gf.fillRect(0, 0, wf, hf);
    /* Sombra dura sob o beiral + embasamento de pedra */
    gf.fillStyle = 'rgba(72,62,50,0.16)'; gf.fillRect(0, 0, wf, 14);
    gf.fillStyle = '#c4bba9'; gf.fillRect(0, hf - 26, wf, 26);
    gf.fillStyle = '#a39988'; gf.fillRect(0, hf - 28, wf, 3);
    /* 5 vãos regulares (fiel a cora_0.jpg!) */
    coraWindow(gf, 36, 42, 66, 108, false);
    coraWindow(gf, 126, 42, 66, 108, false);
    /* Porta central verde-petróleo/verde-água */
    gf.fillStyle = '#325d56'; gf.fillRect(222, 34, 76, hf - 36);
    gf.fillStyle = '#7fa698'; gf.fillRect(230, 42, 60, hf - 44);
    gf.strokeStyle = '#325d56'; gf.lineWidth = 2;
    gf.strokeRect(234, 48, 24, 62); gf.strokeRect(262, 48, 24, 62);
    gf.strokeRect(234, 118, 24, 52); gf.strokeRect(262, 118, 24, 52);
    coraWindow(gf, 328, 42, 66, 108, false);
    coraWindow(gf, 418, 42, 66, 108, false);
    C.paperGrain(gf, wf, hf, 0.036, 600, rnd);

    /* Lateral voltada para o Rio Vermelho (4 janelas) — versão apagada e versão acesa (micro-detalhe vivo!) */
    function makeCoraSide(litIdx) {
      var ws = 420, hs = 220, cs = C.mk(ws, hs), gs = cs.getContext('2d');
      gs.fillStyle = '#f0ede4'; gs.fillRect(0, 0, ws, hs);
      gs.fillStyle = 'rgba(72,62,50,0.16)'; gs.fillRect(0, 0, ws, 14);
      /* Embasamento mais alto de pedra sobre a margem do rio */
      var stone = C.makeStoneTex(319, '#aba292');
      gs.drawImage(stone, 0, hs - 54, ws, 54);
      gs.fillStyle = '#8b8273'; gs.fillRect(0, hs - 56, ws, 3);
      var xs = [26, 122, 218, 314], i;
      for (i = 0; i < 4; i += 1) {
        coraWindow(gs, xs[i], 38, 66, 106, i === litIdx);
      }
      C.paperGrain(gs, ws, hs, 0.036, 520, rnd);
      return cs;
    }

    /* Guarda-corpo branco em X da ponte (fiel a cora_0.jpg!) */
    var wr = 420, hr = 52, cr = C.mk(wr, hr), gr = cr.getContext('2d');
    gr.clearRect(0, 0, wr, hr);
    gr.fillStyle = '#f5f2ea';
    gr.fillRect(0, 2, wr, 6);
    gr.fillRect(0, hr - 9, wr, 7);
    gr.strokeStyle = '#f2eee5';
    gr.lineWidth = 4;
    var rx;
    for (rx = 0; rx < wr; rx += 30) {
      gr.fillStyle = '#e7e2d5';
      gr.fillRect(rx, 4, 4, hr - 8);
      gr.beginPath();
      gr.moveTo(rx + 2, 8); gr.lineTo(rx + 28, hr - 10);
      gr.moveTo(rx + 28, 8); gr.lineTo(rx + 2, hr - 10);
      gr.stroke();
    }

    /* Chão: calçamento de Goiás + Rio Vermelho atravessando na frente-esquerda */
    var wg = 640, hg = 440, cg = C.mk(wg, hg), gg = cg.getContext('2d');
    /* Calçamento em pedra clara */
    gg.fillStyle = '#d8d0bf'; gg.fillRect(0, 0, wg, hg);
    var gx, gy;
    gg.strokeStyle = 'rgba(130,118,98,0.22)'; gg.lineWidth = 1;
    for (gy = 0; gy < hg; gy += 22) {
      gg.beginPath(); gg.moveTo(0, gy); gg.lineTo(wg, gy); gg.stroke();
      for (gx = (gy % 44 === 0 ? 0 : 14); gx < wg; gx += 28) {
        gg.beginPath(); gg.moveTo(gx, gy); gg.lineTo(gx, gy + 22); gg.stroke();
      }
    }
    /* Leito do Rio Vermelho (faixa larga de água verde-oliva pastel na frente e esquerda!) */
    gg.fillStyle = '#8b8170'; gg.fillRect(0, 250, wg, 190);
    gg.fillStyle = '#6f8d84'; gg.fillRect(0, 266, wg, 158);
    /* Reflexos horizontais chapados na água (sem degradê) */
    gg.fillStyle = 'rgba(218,236,228,0.34)';
    for (gy = 282; gy < 410; gy += 16) {
      for (gx = 18 + (gy % 32); gx < wg - 30; gx += 76) {
        gg.fillRect(gx, gy, 34, 3);
      }
    }
    /* Margem de pedra junto à casa */
    gg.fillStyle = '#a49b8a'; gg.fillRect(0, 244, wg, 18);
    /* Sombra chapada sob a casa */
    gg.fillStyle = 'rgba(54,46,38,0.18)'; gg.fillRect(102, 56, 434, 186);
    C.paperGrain(gg, wg, hg, 0.036, 900, rnd);

    /* Tabuleiro de madeira escura da ponte */
    var wp = 360, hp = 80, cp = C.mk(wp, hp), gp = cp.getContext('2d');
    gp.fillStyle = '#7c644c'; gp.fillRect(0, 0, wp, hp);
    for (gx = 0; gx < wp; gx += 12) {
      gp.fillStyle = gx % 24 === 0 ? '#866e55' : '#735c46';
      gp.fillRect(gx + 1, 0, 10, hp);
    }

    coraCache = {
      front: cf,
      sideOff: makeCoraSide(-1),
      sideOn: makeCoraSide(1),
      roof: C.makeClayTileTex(241),
      stone: C.makeStoneTex(311, '#a9a091'),
      rail: cr,
      deck: cp,
      ground: cg,
      plinthF: C.makePlinthTex('CASA VELHA DA PONTE · SÉC. XVIII', 15.6),
      plinthS: C.makePlinthTex('', 10.6)
    };
    return coraCache;
  }

  E.dioramas['casa-cora-coralina'] = {
    mount: function (cv, opts) {
      return C.mount(cv, {
        elevationDeg: 21,
        scale: 31.5,
        cx: 342,
        cy: 304,
        centerAng: -0.36,
        ampAng: 0.44,
        getTextures: buildCoraTextures,
        evalAlive: function (t) {
          /* Luz morna de um cômodo acendendo e apagando suavemente a cada 7s */
          return (t % 7.0) > 2.4 && (t % 7.0) < 5.8;
        },
        drawShadowOnly: function (target, api) { api.drawGroundedShadow(target, 7.1, 4.8, -1.10); },
        draw: function (target, api, T, effAng, includeShadow, roomLit) {
          if (includeShadow) { api.drawGroundedShadow(target, 7.1, 4.8, -1.10); }
          api.drawPlinth(target, 7.1, 4.8, T.plinthF, T.plinthS, T.ground);

          /* Embasamento de pedra da casa + ala recuada traseira (telhado em degrau) */
          api.drawBox(target, -3.6, 2.2, 0, 2.15, -3.5, -1.5, {
            wallCol: [236, 232, 222], topCol: [186, 114, 88]
          });
          api.drawHipRoof(target, -3.85, 2.45, -3.72, -1.35, 2.15, 3.15, 0.9, 0.7, T.roof);

          /* Corpo principal da Casa Velha da Ponte (branca caiada + esquadrias verde-petróleo) */
          var sideTex = roomLit ? T.sideOn : T.sideOff;
          api.drawBox(target, -4.6, 4.4, 0, 2.95, -2.0, 0.95, {
            front: T.front,
            left: sideTex,
            right: sideTex,
            wallCol: [240, 237, 228],
            topCol: [186, 114, 88]
          });
          /* Beiral colonial generoso + telhado de 4 águas em telha terracota */
          api.drawHipRoof(target, -4.98, 4.78, -2.35, 1.32, 2.92, 4.42, 1.45, 1.12, T.roof, 'rgba(246,232,212,0.34)');

          /* Pilares de madeira escura da ponte dentro do Rio Vermelho */
          var px = [-5.4, -2.6, 0.2, 3.0, 5.4], i;
          for (i = 0; i < px.length; i += 1) {
            api.drawBox(target, px[i] - 0.14, px[i] + 0.14, 0, 1.02, 1.52, 1.80, { wallCol: [94, 74, 56], topCol: [108, 86, 66] });
            api.drawBox(target, px[i] - 0.14, px[i] + 0.14, 0, 1.02, 3.25, 3.53, { wallCol: [94, 74, 56], topCol: [108, 86, 66] });
          }
          /* Tabuleiro da ponte */
          api.drawBox(target, -6.55, 6.55, 0.96, 1.18, 1.45, 3.60, {
            top: T.deck, wallCol: [102, 82, 62]
          });
          /* Guarda-corpos brancos em X (traseiro e frontal da ponte!) */
          api.quadTex(target, [-6.50, 2.02, 1.50], [13.0, 0, 0], [0, -0.84, 0], [0, 0, 1], T.rail, true);
          api.quadTex(target, [-6.50, 2.02, 3.55], [13.0, 0, 0], [0, -0.84, 0], [0, 0, 1], T.rail, true);

          /* Cabeceiras / muretas baixas caiadas nas pontas da ponte */
          api.drawBox(target, -6.85, -6.45, 0, 1.85, 1.35, 1.75, { wallCol: [242, 239, 230], topCol: [248, 245, 238] });
          api.drawBox(target, -6.85, -6.45, 0, 1.85, 3.32, 3.72, { wallCol: [242, 239, 230], topCol: [248, 245, 238] });
          api.drawBox(target, 6.45, 6.85, 0, 1.85, 1.35, 1.75, { wallCol: [242, 239, 230], topCol: [248, 245, 238] });
          api.drawBox(target, 6.45, 6.85, 0, 1.85, 3.32, 3.72, { wallCol: [242, 239, 230], topCol: [248, 245, 238] });
        }
      }, opts);
    }
  };

  /* =========================================================================
   * DIORAMA #3 — SOBRADO DE CLARICE LISPECTOR (PRAÇA MACIEL PINHEIRO, RECIFE)
   * ========================================================================= */
  var clariceCache = null;
  function buildClariceTextures() {
    if (clariceCache) { return clariceCache; }
    var rnd = C.makeRng(1925);

    function makeSobradoFront(doorAjar) {
      var w = 360, h = 520, c = C.mk(w, h), g = c.getContext('2d');
      /* 2º e 3º andares: rosê-pêssego pastel fiel a clarice2_1.jpg! */
      g.fillStyle = '#dfb8aa'; g.fillRect(0, 0, w, 360);
      /* Térreo: ocre-creme suave */
      g.fillStyle = '#ddd2b5'; g.fillRect(0, 360, w, 160);
      /* Pilastras laterais creme */
      g.fillStyle = '#f2ece0';
      g.fillRect(0, 18, 20, h - 18);
      g.fillRect(w - 20, 18, 20, h - 18);
      /* Platibanda reta neoclássica e frisos */
      g.fillStyle = '#f5f0e4'; g.fillRect(0, 0, w, 24);
      g.fillStyle = '#c8baa0'; g.fillRect(0, 24, w, 5);
      g.fillStyle = '#f2ece0'; g.fillRect(0, 354, w, 9);
      g.fillStyle = 'rgba(72,54,42,0.18)'; g.fillRect(0, 363, w, 6);

      /* Helper para porta-janela alta com moldura branca */
      function tallDoor(x, y, dw, dh, ajar) {
        g.fillStyle = '#f6f2e8'; g.fillRect(x - 10, y - 10, dw + 20, dh + 10);
        g.fillStyle = '#392e29'; g.fillRect(x, y, dw, dh);
        /* Folhas de madeira */
        g.fillStyle = '#745642';
        g.fillRect(x + 2, y + 2, dw * 0.5 - 3, dh - 4);
        if (ajar) {
          /* Folha esquerda entreaberta revelando fresta de luz morna lá dentro! */
          g.fillStyle = '#f4d990';
          g.fillRect(x + dw * 0.5 + 1, y + 2, dw * 0.5 - 3, dh - 4);
          g.fillStyle = '#624736';
          g.fillRect(x + dw * 0.5 + 10, y + 2, dw * 0.5 - 12, dh - 4);
        } else {
          g.fillRect(x + dw * 0.5 + 1, y + 2, dw * 0.5 - 3, dh - 4);
        }
        g.strokeStyle = '#4e392b'; g.lineWidth = 1.6;
        g.strokeRect(x + 5, y + 8, dw * 0.5 - 9, dh * 0.44);
        g.strokeRect(x + 5, y + dh * 0.58, dw * 0.5 - 9, dh * 0.36);
      }

      /* 3º andar: 2 portas-janelas (a esquerda entreabre suavemente!) */
      tallDoor(68, 66, 68, 122, doorAjar);
      tallDoor(224, 66, 68, 122, false);
      /* 2º andar: 2 portas-janelas altas sobre a sacada corrida */
      tallDoor(68, 224, 68, 122, false);
      tallDoor(224, 224, 68, 122, false);

      /* Térreo: exatamente 4 portas retas com moldura branca (fiel a clarice2_1.jpg!) */
      var px = [34, 114, 194, 274], i;
      for (i = 0; i < 4; i += 1) {
        g.fillStyle = '#f5f1e6'; g.fillRect(px[i] - 6, 386, 64, 134);
        g.fillStyle = '#5e4839'; g.fillRect(px[i], 392, 52, 128);
        g.fillStyle = '#745a47';
        g.fillRect(px[i] + 4, 398, 20, 118);
        g.fillRect(px[i] + 28, 398, 20, 118);
      }
      C.paperGrain(g, w, h, 0.036, 700, rnd);
      return c;
    }

    /* Gradil de ferro trabalhado das sacadas */
    var wg = 240, hg = 54, cg = C.mk(wg, hg), gg = cg.getContext('2d');
    gg.clearRect(0, 0, wg, hg);
    gg.fillStyle = '#3c4042';
    gg.fillRect(0, 2, wg, 5);
    gg.fillRect(0, hg - 7, wg, 5);
    var gx;
    for (gx = 6; gx < wg; gx += 12) {
      gg.fillRect(gx, 4, 2.5, hg - 8);
      gg.strokeStyle = '#4c5154'; gg.lineWidth = 1.6;
      gg.beginPath(); gg.arc(gx + 6, hg * 0.5, 4.5, 0, Math.PI * 2); gg.stroke();
    }

    /* Casario vizinho baixo à esquerda (nº 381 de clarice2_1.jpg!) */
    var wn = 220, hn = 230, cn = C.mk(wn, hn), gn = cn.getContext('2d');
    gn.fillStyle = '#dcd7cc'; gn.fillRect(0, 0, wn, hn);
    gn.fillStyle = '#ebe6dc'; gn.fillRect(0, 0, wn, 44);
    gn.strokeStyle = '#b4ae9f'; gn.lineWidth = 2;
    gn.strokeRect(10, 8, wn - 20, 28);
    /* 2 portas altas brancas */
    gn.fillStyle = '#f5f2ea';
    gn.fillRect(28, 72, 66, hn - 72);
    gn.fillRect(126, 72, 66, hn - 72);
    gn.strokeStyle = '#b5afa0'; gn.lineWidth = 1.6;
    gn.strokeRect(28, 72, 66, hn - 72); gn.strokeRect(126, 72, 66, hn - 72);
    C.paperGrain(gn, wn, hn, 0.035, 220, rnd);

    /* Chão: calçada de pedra portuguesa preta e branca + rua da Praça Maciel Pinheiro */
    var wc = 600, hc = 440, cc = C.mk(wc, hc), gc = cc.getContext('2d');
    gc.fillStyle = '#e7e1d4'; gc.fillRect(0, 0, wc, hc);
    /* Padrão de pedra portuguesa na calçada frontal (y = 240..335) */
    var x, y;
    for (y = 246; y < 332; y += 14) {
      for (x = 24; x < wc - 24; x += 14) {
        if (((x / 14 + y / 14) % 2) === 0) {
          gc.fillStyle = '#54585c';
          gc.fillRect(x, y, 8, 8);
        }
      }
    }
    gc.fillStyle = '#efe9dc'; gc.fillRect(0, 336, wc, 10);
    gc.fillStyle = '#7c7a76'; gc.fillRect(0, 346, wc, hc - 346);
    gc.fillStyle = 'rgba(240,232,212,0.34)';
    for (x = 26; x < wc - 26; x += 64) { gc.fillRect(x, 392, 30, 3.5); }
    gc.fillStyle = 'rgba(66,54,48,0.16)'; gc.fillRect(72, 54, 446, 198);
    C.paperGrain(gc, wc, hc, 0.036, 800, rnd);

    clariceCache = {
      frontClosed: makeSobradoFront(false),
      frontAjar: makeSobradoFront(true),
      rail: cg,
      neighbor: cn,
      roof: C.makeClayTileTex(263),
      ground: cc,
      plinthF: C.makePlinthTex('PRAÇA MACIEL PINHEIRO · 387', 14.0),
      plinthS: C.makePlinthTex('', 10.2)
    };
    return clariceCache;
  }

  E.dioramas['sobrado-clarice'] = {
    mount: function (cv, opts) {
      return C.mount(cv, {
        elevationDeg: 20,
        scale: 31.5,
        cx: 340,
        cy: 342,
        centerAng: -0.28,
        ampAng: 0.40,
        getTextures: buildClariceTextures,
        evalAlive: function (t) {
          /* Folha da janela do 3º andar entreabre suavemente a cada 6.5s */
          var c = t % 6.5;
          return c > 2.2 && c < 4.6;
        },
        drawShadowOnly: function (target, api) { api.drawGroundedShadow(target, 6.3, 4.6, -1.10); },
        draw: function (target, api, T, effAng, includeShadow, doorAjar) {
          if (includeShadow) { api.drawGroundedShadow(target, 6.3, 4.6, -1.10); }
          api.drawPlinth(target, 6.3, 4.6, T.plinthF, T.plinthS, T.ground);

          /* Casario vizinho baixo à esquerda (dá escala autêntica da Boa Vista, Recife) */
          api.drawBox(target, -5.2, -1.8, 0, 3.25, -2.5, 1.15, {
            front: T.neighbor, wallCol: [216, 210, 198], topCol: [184, 178, 166]
          });
          api.drawHipRoof(target, -5.1, -1.85, -2.4, 1.0, 3.25, 3.85, 0.4, 0.7, T.roof);

          /* Mureta colonial baixa à direita (quina da Travessa do Veras, com coroamento em pedra) */
          api.drawBox(target, 2.6, 5.1, 0, 1.15, -2.3, 0.85, {
            wallCol: [228, 220, 204], topCol: [214, 206, 190]
          });
          api.drawBox(target, 2.6, 5.18, 1.15, 1.32, -2.35, 0.94, {
            wallCol: [242, 236, 222], topCol: [236, 228, 212]
          });
          /* Pilarzinho de esquina com acabamento colonial */
          api.drawBox(target, 4.78, 5.18, 0, 1.62, 0.54, 0.94, {
            wallCol: [236, 228, 214], topCol: [244, 238, 226]
          });

          /* SOBRADO PRINCIPAL DE CLARICE (3 pavimentos, rosê-pêssego + térreo creme!) */
          api.drawBox(target, -1.8, 2.6, 0, 7.65, -2.6, 1.35, {
            front: doorAjar ? T.frontAjar : T.frontClosed,
            wallCol: [216, 178, 164],
            topCol: [224, 214, 194]
          });
          /* Cornija superior + telhado atrás da platibanda */
          api.drawBox(target, -1.94, 2.74, 7.55, 7.82, -2.70, 1.50, {
            wallCol: [242, 236, 224], topCol: [232, 224, 208]
          });
          api.drawHipRoof(target, -1.65, 2.45, -2.45, 1.15, 7.82, 8.75, 0.55, 0.85, T.roof);

          /* Sacada corrida do 2º andar (piso em pedra + 5 mísulas + gradil de ferro em 3D real!) */
          var mx = [-1.45, -0.52, 0.40, 1.32, 2.25], mi;
          for (mi = 0; mi < mx.length; mi += 1) {
            api.drawBox(target, mx[mi] - 0.12, mx[mi] + 0.12, 2.26, 2.52, 1.35, 1.82, { wallCol: [238, 232, 218], topCol: [246, 242, 232] });
          }
          api.drawBox(target, -1.65, 2.45, 2.52, 2.68, 1.35, 1.94, { wallCol: [242, 236, 224], topCol: [226, 218, 204] });
          api.quadTex(target, [-1.62, 3.42, 1.94], [4.04, 0, 0], [0, -0.74, 0], [0, 0, 1], T.rail, true);
          api.quadTex(target, [-1.62, 3.42, 1.35], [0, 0, 0.59], [0, -0.74, 0], [-1, 0, 0], T.rail, true);
          api.quadTex(target, [2.42, 3.42, 1.94], [0, 0, -0.59], [0, -0.74, 0], [1, 0, 0], T.rail, true);

          /* Duas sacadinhas individuais do 3º andar (com 2 mísulas cada!) */
          var bpos = [[-1.32, 0.02], [0.78, 2.12]], bi, bx0, bx1;
          for (bi = 0; bi < 2; bi += 1) {
            bx0 = bpos[bi][0]; bx1 = bpos[bi][1];
            api.drawBox(target, bx0 + 0.16, bx0 + 0.36, 4.78, 5.02, 1.35, 1.78, { wallCol: [238, 232, 218] });
            api.drawBox(target, bx1 - 0.36, bx1 - 0.16, 4.78, 5.02, 1.35, 1.78, { wallCol: [238, 232, 218] });
            api.drawBox(target, bx0, bx1, 5.02, 5.18, 1.35, 1.88, { wallCol: [242, 236, 224], topCol: [226, 218, 204] });
            api.quadTex(target, [bx0, 5.88, 1.88], [bx1 - bx0, 0, 0], [0, -0.70, 0], [0, 0, 1], T.rail, true);
            api.quadTex(target, [bx0, 5.88, 1.35], [0, 0, 0.53], [0, -0.70, 0], [-1, 0, 0], T.rail, true);
            api.quadTex(target, [bx1, 5.88, 1.88], [0, 0, -0.53], [0, -0.70, 0], [1, 0, 0], T.rail, true);
          }
        }
      }, opts);
    }
  };

  /* =========================================================================
   * DIORAMA #4 — REAL GABINETE PORTUGUÊS DE LEITURA (RIO DE JANEIRO, 1887)
   * ========================================================================= */
  var gabCache = null;
  function buildGabineteTextures() {
    if (gabCache) { return gabCache; }
    var rnd = C.makeRng(1887);

    function gothicWin(g, x, y, w, h, cols, lit) {
      /* Moldura esculpida neomanuelina em pedra lioz */
      g.fillStyle = '#f5f0e4';
      g.beginPath();
      g.moveTo(x - 6, y + h);
      g.lineTo(x - 6, y + w * 0.35);
      g.quadraticCurveTo(x + w * 0.5, y - 16, x + w + 6, y + w * 0.35);
      g.lineTo(x + w + 6, y + h);
      g.closePath();
      g.fill();
      g.strokeStyle = '#b4aa94'; g.lineWidth = 1.6; g.stroke();

      /* Vão interno */
      g.save();
      g.beginPath();
      g.moveTo(x, y + h);
      g.lineTo(x, y + w * 0.35);
      g.quadraticCurveTo(x + w * 0.5, y - 6, x + w, y + w * 0.35);
      g.lineTo(x + w, y + h);
      g.closePath();
      g.clip();
      g.fillStyle = lit ? '#e5be62' : '#3d4a54';
      g.fillRect(x, y - 8, w, h + 10);
      if (lit) {
        g.fillStyle = '#f6dc8e';
        g.fillRect(x + 8, y + 12, w - 16, h - 18);
      } else {
        g.fillStyle = 'rgba(218,232,242,0.18)';
        g.beginPath(); g.moveTo(x, y + h * 0.7); g.lineTo(x + w * 0.75, y); g.lineTo(x + w, y); g.lineTo(x + w * 0.25, y + h * 0.85); g.closePath(); g.fill();
      }
      /* Colunetas e rosáceas manuelinas com contraste nítido mesmo aceso */
      var i, cw = w / cols;
      g.strokeStyle = lit ? '#6e5c3e' : '#ebe4d5';
      g.lineWidth = lit ? 3.2 : 2.6;
      for (i = 1; i < cols; i += 1) {
        g.beginPath(); g.moveTo(x + i * cw, y + 18); g.lineTo(x + i * cw, y + h); g.stroke();
      }
      /* Travessas horizontais finas do vitral gótico */
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(x, y + h * 0.45); g.lineTo(x + w, y + h * 0.45);
      g.moveTo(x, y + h * 0.74); g.lineTo(x + w, y + h * 0.74);
      g.stroke();
      /* Rosácea central no topo */
      g.lineWidth = lit ? 2.6 : 2.4;
      g.beginPath(); g.arc(x + w * 0.5, y + 20, Math.min(13, w * 0.16), 0, Math.PI * 2); g.stroke();
      if (lit) {
        g.strokeStyle = '#efe6d2'; g.lineWidth = 1.2;
        for (i = 1; i < cols; i += 1) {
          g.beginPath(); g.moveTo(x + i * cw, y + 18); g.lineTo(x + i * cw, y + h); g.stroke();
        }
      }
      g.restore();
    }

    function makeCenterFacade(lit) {
      var w = 260, h = 480, c = C.mk(w, h), g = c.getContext('2d');
      g.fillStyle = '#ebe4d5'; g.fillRect(0, 0, w, h);
      /* Contrafortes verticais laterais */
      g.fillStyle = '#dfd7c5'; g.fillRect(0, 0, 24, h); g.fillRect(w - 24, 0, 24, h);
      /* Ameias rendilhadas no topo + inscrição histórica (fiel a gabinete_3.jpg!) */
      g.fillStyle = '#d6cebc'; g.fillRect(24, 24, w - 48, 52);
      g.fillStyle = '#f5f0e4';
      var ax;
      for (ax = 26; ax < w - 30; ax += 14) {
        g.fillRect(ax, 6, 8, 18);
      }
      g.fillStyle = '#474238';
      g.font = 'bold 10px Georgia,serif';
      g.textAlign = 'center';
      g.fillText('REAL GABINETE', w * 0.5, 44);
      g.fillText('PORTUGUEZ DE LEITURA', w * 0.5, 60);

      /* Arcos cegos sob a inscrição + medalhões */
      g.strokeStyle = '#b6ac98'; g.lineWidth = 1.6;
      for (ax = 34; ax < w - 36; ax += 22) {
        g.beginPath(); g.arc(ax + 11, 86, 10, Math.PI, 0, false); g.stroke();
      }
      g.fillStyle = '#d8d0be';
      g.beginPath(); g.arc(62, 114, 11, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(w - 62, 114, 11, 0, Math.PI * 2); g.fill();

      /* Grande janelão duplo ogival central (2º andar — ilumina no detalhe vivo!) */
      gothicWin(g, 66, 146, 128, 138, 2, lit);

      /* Grande portal em arco pleno no térreo */
      g.fillStyle = '#f5f0e4';
      g.beginPath();
      g.arc(w * 0.5, 368, 56, Math.PI, 0, false);
      g.lineTo(w * 0.5 + 56, h); g.lineTo(w * 0.5 - 56, h); g.closePath(); g.fill();
      g.strokeStyle = '#b4aa94'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#2d2926';
      g.beginPath();
      g.arc(w * 0.5, 370, 44, Math.PI, 0, false);
      g.lineTo(w * 0.5 + 44, h); g.lineTo(w * 0.5 - 44, h); g.closePath(); g.fill();
      /* Grade rendada no alto do portal */
      g.strokeStyle = '#9a8f7a'; g.lineWidth = 1.6;
      g.beginPath(); g.arc(w * 0.5, 370, 32, Math.PI, 0, false); g.stroke();

      C.paperGrain(g, w, h, 0.036, 520, rnd);
      return c;
    }

    function makeWingFacade(lit) {
      var w = 220, h = 400, c = C.mk(w, h), g = c.getContext('2d');
      g.fillStyle = '#e7dfd0'; g.fillRect(0, 0, w, h);
      /* Ameias rendilhadas no topo da ala */
      g.fillStyle = '#f4efe3';
      var ax;
      for (ax = 8; ax < w - 12; ax += 15) { g.fillRect(ax, 2, 9, 16); }
      g.fillStyle = '#cfc7b4'; g.fillRect(0, 18, w, 10);
      /* Trifório superior (3 janelas em arco — fiel a gabinete_4.jpg!) */
      gothicWin(g, 34, 62, 152, 114, 3, lit);
      /* Grande janelão ogival triplo do térreo */
      gothicWin(g, 28, 224, 164, 150, 3, false);
      C.paperGrain(g, w, h, 0.036, 400, rnd);
      return c;
    }

    /* Gradil baixo frontal de ferro */
    var wr = 240, hr = 44, cr = C.mk(wr, hr), gr = cr.getContext('2d');
    gr.clearRect(0, 0, wr, hr);
    gr.fillStyle = '#383d40';
    gr.fillRect(0, 6, wr, 4); gr.fillRect(0, hr - 6, wr, 5);
    var rx;
    for (rx = 4; rx < wr; rx += 10) {
      gr.fillRect(rx, 2, 2.5, hr - 4);
    }

    /* Chão em paralelepípedos da Rua Luís de Camões */
    var wg = 640, hg = 440, cg = C.mk(wg, hg), gg = cg.getContext('2d');
    gg.fillStyle = '#ccc4b5'; gg.fillRect(0, 0, wg, hg);
    var x, y;
    for (y = 260; y < hg; y += 16) {
      for (x = (y % 32 === 0 ? 0 : 12); x < wg; x += 24) {
        gg.fillStyle = ((x + y) % 48 === 0) ? '#9e978b' : '#aba498';
        gg.fillRect(x + 1, y + 1, 22, 14);
      }
    }
    gg.fillStyle = '#e4ddcf'; gg.fillRect(0, 246, wg, 16);
    gg.fillStyle = 'rgba(56,48,42,0.16)'; gg.fillRect(88, 56, 464, 196);
    C.paperGrain(gg, wg, hg, 0.036, 840, rnd);

    gabCache = {
      centerOff: makeCenterFacade(false),
      centerOn: makeCenterFacade(true),
      wingOff: makeWingFacade(false),
      wingOn: makeWingFacade(true),
      rail: cr,
      ground: cg,
      plinthF: C.makePlinthTex('REAL GABINETE · 1887', 15.2),
      plinthS: C.makePlinthTex('', 10.4)
    };
    return gabCache;
  }

  E.dioramas['real-gabinete'] = {
    mount: function (cv, opts) {
      return C.mount(cv, {
        elevationDeg: 19.5,
        scale: 31.5,
        cx: 342,
        cy: 348,
        centerAng: -0.24,
        ampAng: 0.38,
        getTextures: buildGabineteTextures,
        evalAlive: function (t) {
          /* Luz quente do salão de leitura acendendo e suavizando na claraboia e janelão central */
          return (t % 7.4) > 2.2 && (t % 7.4) < 5.8;
        },
        drawShadowOnly: function (target, api) { api.drawGroundedShadow(target, 6.9, 4.7, -1.10); },
        draw: function (target, api, T, effAng, includeShadow, hallLit) {
          if (includeShadow) { api.drawGroundedShadow(target, 6.9, 4.7, -1.10); }
          api.drawPlinth(target, 6.9, 4.7, T.plinthF, T.plinthS, T.ground);

          var wingTex = hallLit ? T.wingOn : T.wingOff;
          var centerTex = hallLit ? T.centerOn : T.centerOff;

          /* Corpo principal: alas + salão posterior ordenados longe->perto em X (sem z-fighting) */
          function drawLeftWing() {
            api.drawBox(target, -5.2, -1.75, 0, 5.75, -2.5, 1.35, {
              front: wingTex, wallCol: [225, 218, 204], topCol: [198, 192, 178]
            });
          }
          function drawRightWing() {
            api.drawBox(target, 1.75, 5.2, 0, 5.75, -2.5, 1.35, {
              front: wingTex, wallCol: [225, 218, 204], topCol: [198, 192, 178]
            });
          }
          function drawCenterRear() {
            api.drawBox(target, -1.75, 1.75, 0, 5.75, -2.5, 1.35, {
              wallCol: [228, 222, 208], topCol: [204, 198, 184]
            });
          }
          if (effAng < 0) {
            drawLeftWing(); drawCenterRear(); drawRightWing();
          } else {
            drawRightWing(); drawCenterRear(); drawLeftWing();
          }

          /* Claraboia de ferro e vidro sobre o salão de leitura — atrás da platibanda frontal! */
          var glassCol = hallLit ? [242, 208, 118] : [116, 134, 148];
          api.drawBox(target, -1.95, 1.95, 5.75, 6.72, -2.15, -0.25, {
            wallCol: glassCol, topCol: hallLit ? [250, 224, 148] : [132, 150, 164]
          });
          /* Lanternim superior da claraboia com moldura de ferro escuro */
          api.drawBox(target, -1.45, 1.45, 6.72, 7.28, -1.85, -0.55, {
            wallCol: hallLit ? [248, 218, 134] : [104, 122, 136],
            topCol: [86, 94, 100]
          });

          /* Corpo central elevado e levemente ressaltado — na frente da claraboia, com inscrição nítida! */
          api.drawBox(target, -1.75, 1.75, 5.75, 7.05, 0.35, 1.55, {
            wallCol: [232, 225, 212], topCol: [208, 202, 188]
          });
          api.drawBox(target, -1.75, 1.75, 0, 7.05, 1.35, 1.55, {
            front: centerTex, wallCol: [232, 225, 212], topCol: [208, 202, 188]
          });

          /* 4 Pináculos neomanuelinos (2 altos no centro com esferas armilares + 2 nos cantos!) */
          function spire(cx, baseY, cz, h, hasArmillary) {
            api.drawBox(target, cx - 0.24, cx + 0.24, baseY, baseY + h * 0.45, cz - 0.24, cz + 0.24, {
              wallCol: [236, 230, 216], topCol: [244, 240, 228]
            });
            api.drawBox(target, cx - 0.14, cx + 0.14, baseY + h * 0.45, baseY + h, cz - 0.14, cz + 0.14, {
              wallCol: [240, 234, 220], topCol: [248, 244, 234]
            });
            if (hasArmillary) {
              var topP = api.pt(cx, baseY + h + 0.24, cz);
              var dpr = api.getDpr();
              target.fillStyle = '#d4b468';
              target.beginPath(); target.arc(topP[0], topP[1], 4.2 * dpr, 0, Math.PI * 2); target.fill();
              target.strokeStyle = '#7d6634'; target.lineWidth = 1.2 * dpr; target.stroke();
            }
          }
          spire(-5.05, 5.75, 1.20, 1.65, false);
          spire(5.05, 5.75, 1.20, 1.65, false);
          spire(-1.60, 7.05, 1.40, 2.05, true);
          spire(1.60, 7.05, 1.40, 2.05, true);

          /* Escadinha de entrada + gradil baixo de ferro na frente das alas */
          api.drawBox(target, -1.1, 1.1, 0, 0.22, 1.55, 2.05, { wallCol: [228, 222, 208], topCol: [238, 232, 220] });
          api.quadTex(target, [-5.15, 0.92, 1.98], [3.65, 0, 0], [0, -0.92, 0], [0, 0, 1], T.rail, true);
          api.quadTex(target, [1.50, 0.92, 1.98], [3.65, 0, 0], [0, -0.92, 0], [0, 0, 1], T.rail, true);
        }
      }, opts);
    }
  };

  /* =========================================================================
   * DIORAMA #5 — CASA DO RIO VERMELHO (JORGE AMADO & ZÉLIA GATTAI, SALVADOR)
   * ========================================================================= */
  var rvCache = null;
  function buildRioVermelhoTextures() {
    if (rvCache) { return rvCache; }
    var rnd = C.makeRng(1963);

    /* Padrão de azulejos brancos com motivos azuis (fiel a rv_facade_0.jpg e vermelho_1.jpg!) */
    function paintBlueTiles(g, x, y, w, h, step) {
      g.fillStyle = '#eef2f5'; g.fillRect(x, y, w, h);
      var tx, ty;
      for (ty = y; ty < y + h; ty += step) {
        for (tx = x; tx < x + w; tx += step) {
          g.strokeStyle = 'rgba(130,145,165,0.35)'; g.lineWidth = 0.8;
          g.strokeRect(tx, ty, step, step);
          g.fillStyle = '#3b6496';
          g.beginPath(); g.arc(tx + step * 0.5, ty + step * 0.5, step * 0.24, 0, Math.PI * 2); g.fill();
        }
      }
    }

    /* Textura dos cacos de azulejos da escadaria (Lina Bo Bardi / Udo Knoff — fiel a vermelho_0.jpg!) */
    var ws = 240, hs = 120, cs = C.mk(ws, hs), gs = cs.getContext('2d');
    gs.fillStyle = '#c8bc9e'; gs.fillRect(0, 0, ws, hs);
    var shardCols = ['#385f91', '#f3f1ea', '#d6a95b', '#567fb2', '#e9e4d6', '#33537d'];
    var si, sx, sy, sw, sh;
    for (si = 0; si < 180; si += 1) {
      sx = Math.floor(rnd() * (ws - 12));
      sy = Math.floor(rnd() * (hs - 8));
      sw = 6 + Math.floor(rnd() * 12);
      sh = 5 + Math.floor(rnd() * 9);
      gs.fillStyle = shardCols[Math.floor(rnd() * shardCols.length)];
      gs.fillRect(sx, sy, sw, sh);
    }

    /* Fachada principal da casa branca no platô elevado (com portas e venezianas azul-cobalto!) */
    function makeRvHouse(lit) {
      var w = 480, h = 210, c = C.mk(w, h), g = c.getContext('2d');
      g.fillStyle = '#f2efe8'; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(72,62,50,0.14)'; g.fillRect(0, 0, w, 14);
      /* Rodapé de azulejos brancos e azuis */
      paintBlueTiles(g, 0, h - 34, w, 34, 14);

      /* 3 grandes janelas venezianas azul-cobalto + porta principal azul-cobalto */
      function blueWin(x, y, ww, wh, isLit) {
        g.fillStyle = '#365e8f'; g.fillRect(x, y, ww, wh);
        g.fillStyle = isLit ? '#f6da8a' : '#2b4d78';
        g.fillRect(x + 6, y + 6, ww - 12, wh - 12);
        if (!isLit) {
          var ly;
          g.fillStyle = '#4772a6';
          for (ly = y + 10; ly < y + wh - 8; ly += 6) {
            g.fillRect(x + 9, ly, ww * 0.5 - 11, 2.2);
            g.fillRect(x + ww * 0.5 + 2, ly, ww * 0.5 - 11, 2.2);
          }
        } else {
          g.fillStyle = '#fdf0c4';
          g.fillRect(x + 12, y + 12, ww - 24, wh - 24);
        }
      }
      blueWin(34, 44, 78, 98, false);
      /* Porta azul-cobalto da varanda */
      g.fillStyle = '#2d5282'; g.fillRect(148, 36, 74, h - 38);
      g.strokeStyle = '#537bb0'; g.lineWidth = 2;
      g.strokeRect(156, 46, 58, 72); g.strokeRect(156, 126, 58, 42);
      blueWin(258, 44, 82, 98, lit);
      blueWin(366, 44, 82, 98, false);
      C.paperGrain(g, w, h, 0.036, 560, rnd);
      return c;
    }

    /* Muro esquerdo (parede branca + placa 33 + ombreira de azulejos azuis/brancos) */
    var wl = 220, hl = 150, cl = C.mk(wl, hl), gl = cl.getContext('2d');
    gl.fillStyle = '#f2efe8'; gl.fillRect(0, 0, wl, hl);
    gl.fillStyle = 'rgba(72,62,50,0.10)'; gl.fillRect(0, 0, wl, 10);
    /* Ombreira direita do pórtico revestida de azulejos */
    paintBlueTiles(gl, wl - 42, 0, 42, hl, 14);
    /* Placa nº 33 em relevo pastel */
    gl.fillStyle = '#ebe4d4'; gl.fillRect(92, 42, 52, 36);
    gl.strokeStyle = '#9aa7b8'; gl.lineWidth = 1.6; gl.strokeRect(92, 42, 52, 36);
    gl.fillStyle = '#2d4e78'; gl.font = 'bold 17px Georgia,serif'; gl.textAlign = 'center';
    gl.fillText('33', 118, 66);
    C.paperGrain(gl, wl, hl, 0.036, 220, rnd);

    /* Muro direito (ombreira de azulejos + pedra natural + cobogó azul no topo — fiel a rv_facade_0.jpg!) */
    var wr = 270, hr = 150, cr = C.mk(wr, hr), gr = cr.getContext('2d');
    var stTex = C.makeStoneTex(963, '#9d9689');
    gr.drawImage(stTex, 38, 30, wr - 38, hr - 30);
    /* Faixa superior de cobogó azul-cobalto */
    gr.fillStyle = '#3b6496'; gr.fillRect(38, 0, wr - 38, 30);
    var gx;
    for (gx = 46; gx < wr - 8; gx += 18) {
      gr.fillStyle = '#dce4ec'; gr.fillRect(gx, 6, 9, 18);
    }
    /* Ombreira esquerda revestida de azulejos azuis e brancos */
    paintBlueTiles(gr, 0, 0, 40, hr, 14);
    C.paperGrain(gr, wr, hr, 0.036, 260, rnd);

    /* Verga azulejada sobre o vão do pórtico nº 33 */
    var wb = 168, hb = 36, cb = C.mk(wb, hb), gb = cb.getContext('2d');
    paintBlueTiles(gb, 0, 0, wb, hb, 12);
    gb.fillStyle = 'rgba(42,58,82,0.18)'; gb.fillRect(0, hb - 5, wb, 5);

    /* Folha do portão de ferro preto de Carybé (entreaberta deixando a escadaria à mostra!) */
    var wt = 96, ht = 140, ct = C.mk(wt, ht), gt = ct.getContext('2d');
    gt.clearRect(0, 0, wt, ht);
    gt.fillStyle = '#24282b';
    gt.fillRect(0, 0, wt, 5);
    gt.fillRect(0, ht - 6, wt, 6);
    gt.fillRect(0, 0, 5, ht);
    gt.fillRect(wt - 5, 0, 5, ht);
    gt.fillRect(0, Math.round(ht * 0.48), wt, 4);
    for (gx = 14; gx < wt - 8; gx += 14) {
      gt.fillRect(gx, 4, 2.8, ht - 8);
    }
    /* Detalhe orgânico sutil em ferro forjado */
    gt.strokeStyle = '#24282b'; gt.lineWidth = 2;
    gt.beginPath(); gt.arc(wt * 0.5, ht * 0.25, 11, 0, Math.PI * 2); gt.stroke();

    /* Chão da Rua Alagoinhas + terraço elevado */
    var wg = 640, hg = 440, cg = C.mk(wg, hg), gg = cg.getContext('2d');
    gg.fillStyle = '#d9d0c0'; gg.fillRect(0, 0, wg, hg);
    gg.fillStyle = '#ece4d5'; gg.fillRect(0, 326, wg, 12);
    gg.fillStyle = '#7e7b76'; gg.fillRect(0, 338, wg, hg - 338);
    gg.fillStyle = 'rgba(240,232,212,0.34)';
    for (gx = 24; gx < wg - 24; gx += 66) { gg.fillRect(gx, 384, 30, 3.5); }
    gg.fillStyle = 'rgba(66,54,48,0.16)'; gg.fillRect(62, 42, 516, 252);
    C.paperGrain(gg, wg, hg, 0.036, 840, rnd);

    rvCache = {
      houseOff: makeRvHouse(false),
      houseOn: makeRvHouse(true),
      wallLeft: cl,
      wallRight: cr,
      lintel: cb,
      gate: ct,
      shards: cs,
      roof: C.makeClayTileTex(196),
      ground: cg,
      plinthF: C.makePlinthTex('RUA ALAGOINHAS · 33', 15.8),
      plinthS: C.makePlinthTex('', 10.8)
    };
    return rvCache;
  }

  E.dioramas['casa-rio-vermelho'] = {
    mount: function (cv, opts) {
      return C.mount(cv, {
        elevationDeg: 21,
        scale: 31.0,
        cx: 342,
        cy: 312,
        centerAng: -0.34,
        ampAng: 0.42,
        getTextures: buildRioVermelhoTextures,
        evalAlive: function (t) {
          /* Luz morna do escritório acende e lanterna da varanda dá leve piscadinha */
          var c = t % 6.4;
          return c > 1.8 && c < 5.2;
        },
        drawShadowOnly: function (target, api) { api.drawGroundedShadow(target, 7.2, 4.9, -1.10); },
        draw: function (target, api, T, effAng, includeShadow, studyLit) {
          if (includeShadow) { api.drawGroundedShadow(target, 7.2, 4.9, -1.10); }
          api.drawPlinth(target, 7.2, 4.9, T.plinthF, T.plinthS, T.ground);

          /* Platô elevado da residência sobre o nível da rua (característica marcante da Rua Alagoinhas!) */
          api.drawBox(target, -6.1, 6.1, 0, 1.55, -3.9, 1.25, {
            wallCol: [236, 232, 222], topCol: [224, 214, 196]
          });

          /* Casa branca caiada sobre o platô + portas/venezianas azul-cobalto */
          api.drawBox(target, -5.2, 5.2, 1.55, 4.35, -3.4, -0.25, {
            front: studyLit ? T.houseOn : T.houseOff,
            wallCol: [242, 239, 232],
            topCol: [192, 118, 90]
          });

          /* Varanda sombreada com 4 pilares brancos + mureta com cacos de azulejo */
          var vx = [-4.8, -1.6, 1.6, 4.8], vi;
          for (vi = 0; vi < vx.length; vi += 1) {
            api.drawBox(target, vx[vi] - 0.14, vx[vi] + 0.14, 1.55, 4.05, 0.72, 1.00, {
              wallCol: [244, 241, 234], topCol: [230, 236, 242]
            });
          }
          api.drawBox(target, -4.9, -1.48, 1.55, 2.12, 0.74, 0.98, { wallCol: [242, 239, 232], top: T.shards });
          api.drawBox(target, 0.58, 4.9, 1.55, 2.12, 0.74, 0.98, { wallCol: [242, 239, 232], top: T.shards });

          /* Lanterna colonial discreta sob o beiral junto à porta azul da varanda */
          var lp = api.pt(-0.45, 3.68, 0.94);
          var dpr = api.getDpr();
          if (studyLit) {
            target.fillStyle = 'rgba(248,224,148,0.28)';
            target.beginPath(); target.arc(lp[0], lp[1], 11 * dpr, 0, Math.PI * 2); target.fill();
          }
          target.fillStyle = studyLit ? '#fdf0be' : '#9aa4aa';
          target.beginPath(); target.arc(lp[0], lp[1], 4.2 * dpr, 0, Math.PI * 2); target.fill();
          target.strokeStyle = '#2d353b'; target.lineWidth = 1.2 * dpr; target.stroke();

          /* Telhado colonial terracota em 4 águas cobrindo casa + varanda */
          api.drawHipRoof(target, -5.6, 5.6, -3.75, 1.32, 4.02, 5.75, 1.65, 1.35, T.roof, 'rgba(246,232,212,0.34)');

          /* Escadaria externa em cacos de azulejos coloridos (Lina Bo Bardi) — desenhada de trás para frente! */
          var st;
          for (st = 4; st >= 0; st -= 1) {
            var sy1 = 0.31 * (st + 1);
            var sz0 = 1.25 + (4 - st) * 0.26;
            api.drawBox(target, -1.42, 0.52, 0, sy1, sz0, sz0 + 0.30, {
              front: T.shards, top: T.shards, wallCol: [228, 222, 210]
            });
          }

          /* Muro frontal da Rua Alagoinhas nº 33 com vão aberto para revelar a escadaria! */
          function drawLeftWall() {
            api.drawBox(target, -6.1, -1.48, 0, 1.98, 2.42, 2.86, {
              front: T.wallLeft, wallCol: [240, 237, 230], topCol: [226, 220, 208]
            });
          }
          function drawRightWall() {
            api.drawBox(target, 0.58, 6.1, 0, 1.98, 2.42, 2.86, {
              front: T.wallRight, wallCol: [164, 158, 148], topCol: [66, 108, 158]
            });
          }
          if (effAng < 0) {
            drawLeftWall();
            /* Folha do portão preto de Carybé entreaberta no batente esquerdo */
            api.quadTex(target, [-1.46, 1.88, 2.66], [0.58, 0, -0.58], [0, -1.86, 0], [0.7, 0, 0.7], T.gate, true);
            drawRightWall();
          } else {
            drawRightWall();
            api.quadTex(target, [-1.46, 1.88, 2.66], [0.58, 0, -0.58], [0, -1.86, 0], [0.7, 0, 0.7], T.gate, true);
            drawLeftWall();
          }

          /* Verga azulejada coroando o pórtico nº 33 acima da escadaria */
          api.drawBox(target, -1.72, 0.82, 1.96, 2.34, 2.38, 2.90, {
            front: T.lintel, wallCol: [232, 238, 244], topCol: [224, 230, 238]
          });
        }
      }, opts);
    }
  };
}(typeof window !== 'undefined' ? window : this));
