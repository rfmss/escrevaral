/* Silhuetas arquitetônicas fiéis em cor chapada pura (SVG leve) para os 15 lugares da Galeria Literária. ES5 estrito. */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};
  var E = root.Escr;

  /* Cada silhueta usa viewBox 0 0 220 144, pousada num plinto reto geométrico (y=124..132) com sombra geométrica chapada. */
  var SHAPES = {
    /* 1. Museu da Língua Portuguesa (Estação da Luz): torre escalonada + 4 pináculos + mansardas gêmeas + mansarda central */
    'museu-lingua-portuguesa':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M26,124 L26,112 L34,112 L34,115 L44,115 L44,74 L48,74 L48,66 L54,66 L54,52 L60,44 L61,32 L63,32 L64,44 L70,52 L73,52 L79,44 L80,35 L82,35 L83,44 L89,52 L92,72 L106,72 L113,56 L128,56 L135,72 L144,72 L144,44 L141,44 L141,41 L145,41 L145,35 L147,35 L147,41 L150,41 L150,28 L153,28 L153,22 L159,16 L160,6 L162,6 L163,16 L169,22 L169,28 L172,28 L172,41 L175,41 L175,35 L177,35 L177,41 L181,41 L181,44 L178,44 L178,86 L184,86 L192,94 L192,124 Z',

    /* 2. Casa Velha da Ponte (Cora Coralina): casa baixa comprida + telhado em degraus + ponte sobre rio + torre de igreja ao fundo */
    'casa-cora-coralina':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M28,124 L28,104 L42,104 L42,88 L50,80 L114,80 L122,88 L122,92 L138,92 L144,98 L144,114 L154,114 L154,104 L188,104 L188,112 L196,112 L196,124 Z ' +
      'M158,104 L158,52 L168,36 L169,28 L171,28 L172,36 L182,52 L182,104 Z',

    /* 3. Sobrado de Clarice Lispector (Recife): sobrado estreito alto de 3 pisos + platibanda recortada + balcão + casario vizinho */
    'sobrado-clarice':
      'M24,124 L196,124 L196,130 L24,130 Z ' +
      'M34,124 L34,88 L68,88 L68,124 Z ' +
      'M70,124 L70,48 L76,48 L82,38 L94,38 L100,30 L110,24 L120,30 L126,38 L138,38 L144,48 L150,48 L150,124 Z ' +
      'M64,74 L156,74 L156,79 L64,79 Z ' +
      'M152,124 L152,82 L186,82 L186,124 Z',

    /* 4. Real Gabinete Português de Leitura: fachada neomanuelina com pináculos rendilhados, torreões laterais e claraboia */
    'real-gabinete':
      'M20,124 L200,124 L200,130 L20,130 Z ' +
      'M36,124 L36,48 L41,34 L43,22 L45,34 L50,48 L58,48 L62,40 L66,48 L78,48 L84,36 L94,28 Q110,18 126,28 L136,36 L142,48 L154,48 L158,40 L162,48 L170,48 L175,34 L177,22 L179,34 L184,48 L184,124 Z',

    /* 5. Casa do Rio Vermelho (Jorge Amado): casarão baiano largo com telhado colonial em águas, varanda e escada lateral */
    'casa-rio-vermelho':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M30,124 L30,114 L40,108 L40,86 L34,86 L56,64 L164,64 L186,86 L178,86 L178,124 Z ' +
      'M66,64 L78,50 L142,50 L154,64 Z',

    /* 6. Casa de Mário de Andrade (Lopes Chaves): sobradinho modernista paulistano dos anos 1920 com frontão triangular e sacada */
    'casa-mario-andrade':
      'M24,124 L196,124 L196,130 L24,130 Z ' +
      'M54,124 L54,54 L66,54 L110,30 L154,54 L166,54 L166,124 Z ' +
      'M84,82 L136,82 L136,88 L84,88 Z ' +
      'M34,124 L34,104 L54,104 L54,124 Z ' +
      'M166,124 L166,104 L186,104 L186,124 Z',

    /* 7. Museu Casa Guimarães Rosa (Cordisburgo): casarão mineiro de esquina com grande beiral de 4 águas e chaminé */
    'casa-guimaraes-rosa':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M32,124 L32,84 L24,84 L52,58 L166,58 L194,84 L186,84 L186,124 Z ' +
      'M142,58 L142,42 L152,42 L152,58 Z',

    /* 8. Biblioteca Nacional do Brasil: palácio monumental com escadaria larga, pórtico de colunas, frontão e cúpula central */
    'biblioteca-nacional':
      'M16,124 L204,124 L204,130 L16,130 Z ' +
      'M24,124 L24,116 L32,110 L32,68 L42,68 L42,60 L66,60 L66,66 L76,66 L110,48 L144,66 L154,66 L154,60 L178,60 L178,68 L188,68 L188,110 L196,116 L196,124 Z ' +
      'M86,56 Q110,18 134,56 Z ' +
      'M107,26 L113,26 L111,16 L109,16 Z',

    /* 9. Mirante da Moreninha (Paquetá): penhasco/rochedo sobre a baía coroado pelo mirante-pavilhonete romântico */
    'pedra-moreninha':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M28,124 L42,96 L64,84 L74,72 L142,72 L158,88 L178,100 L192,124 Z ' +
      'M86,72 L86,44 L80,44 L110,24 L140,44 L134,44 L134,72 Z ' +
      'M108,24 L110,14 L112,24 Z',

    /* 10. Casa de Graciliano Ramos (Palmeira dos Índios): fachada nordestina de platibanda geométrica escalonada */
    'casa-graciliano':
      'M20,124 L200,124 L200,130 L20,130 Z ' +
      'M34,124 L34,70 L56,70 L56,62 L84,62 L96,48 L124,48 L136,62 L164,62 L164,70 L186,70 L186,124 Z',

    /* 11. Casa de José de Alencar (Messejana): casa-grande baixa de alpendre comprido + alta chaminé de engenho ao lado */
    'casa-jose-alencar':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M26,124 L26,92 L20,92 L48,70 L132,70 L154,92 L148,92 L148,124 Z ' +
      'M162,124 L165,30 L179,30 L182,124 Z ' +
      'M163,28 L181,28 L181,33 L163,33 Z',

    /* 12. Petit Trianon (ABL): palacete neoclássico simétrico com balaustrada no topo e escadaria frontal dupla */
    'petit-trianon-abl':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M32,124 L32,114 L42,108 L42,60 L48,60 L48,52 L172,52 L172,60 L178,60 L178,108 L188,114 L188,124 Z ' +
      'M66,52 L66,44 L154,44 L154,52 Z',

    /* 13. Casa de Érico Veríssimo (Cruz Alta): casarão gaúcho de esquina com platibanda neoclássica e frontão central */
    'casa-erico-verissimo':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M30,124 L30,68 L44,68 L44,62 L92,62 L110,46 L128,62 L176,62 L176,68 L190,68 L190,124 Z ' +
      'M46,62 L62,48 L158,48 L174,62 Z',

    /* 14. Teatro Amazonas (Manaus): fachada neoclássica com frontão triangular + imensa cúpula renascentista escamada */
    'teatro-amazonas':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M30,124 L30,74 L56,74 L56,66 L80,66 L110,50 L140,66 L164,66 L164,74 L190,74 L190,124 Z ' +
      'M74,64 C74,26 146,26 146,64 Z ' +
      'M102,32 L102,22 L110,14 L118,22 L118,32 Z ' +
      'M109,14 L111,6 L111,14 Z',

    /* 15. Parque Castro Alves (Fazenda Cabaceiras): casarão sertanejo de beiral longo sobre platô + cruzeiro lateral */
    'casa-castro-alves':
      'M18,124 L202,124 L202,130 L18,130 Z ' +
      'M28,124 L28,112 L40,104 L40,84 L32,84 L58,62 L148,62 L172,84 L164,84 L164,104 L176,112 L176,124 Z ' +
      'M184,124 L184,56 L176,56 L176,52 L184,52 L184,42 L188,42 L188,52 L196,52 L196,56 L188,56 L188,124 Z'
  };

  function createSvg(placeId, cls) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 220 144');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (cls) { svg.setAttribute('class', cls); }

    /* Sombra geométrica chapada rente ao plinto (pousada firme, sem elipse!) */
    var sh = document.createElementNS(ns, 'polygon');
    sh.setAttribute('points', '14,132 198,132 206,136 22,136');
    sh.setAttribute('fill', 'currentColor');
    sh.setAttribute('opacity', '0.18');
    svg.appendChild(sh);

    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', SHAPES[placeId] || SHAPES['museu-lingua-portuguesa']);
    path.setAttribute('fill', 'currentColor');
    svg.appendChild(path);
    return svg;
  }

  E.galeriaSilhuetas = {
    SHAPES: SHAPES,
    createSvg: createSvg
  };
}(typeof window !== 'undefined' ? window : this));
