(function (root) {
  'use strict';
  root.Escr = root.Escr || {};

  /* Duas tintas de texto para máximo contraste editorial (pastéis foscos claros × escuros) */
  var INK_DARK = '#1c231b';
  var INK_LIGHT = '#f7f2e6';

  /* Paleta curada de pastéis foscos fortes — separada explicitamente em claras (fonte escura)
   * e escuras (fonte clara), mantendo os IDs legados para projetos já salvos. */
  var LIGHT_PALETTES = [
    { id: 'salvia', name: 'Sálvia Claro', tone: 'light', color: '#b7cab0', ink: INK_DARK, paper: '#edf2ea', edge: '#30432a' },
    { id: 'areia', name: 'Areia Dourada', tone: 'light', color: '#d7c39d', ink: INK_DARK, paper: '#f4f0e6', edge: '#4e3f27' },
    { id: 'pessego', name: 'Pêssego Fosco', tone: 'light', color: '#e0ab90', ink: INK_DARK, paper: '#f6ede6', edge: '#5c3422' },
    { id: 'rosa', name: 'Rosa Antigo', tone: 'light', color: '#d7adb4', ink: INK_DARK, paper: '#f5ebeb', edge: '#572f34' },
    { id: 'lavanda', name: 'Lavanda Fosca', tone: 'light', color: '#c2b7d3', ink: INK_DARK, paper: '#f3f1f6', edge: '#4e435b' },
    { id: 'nevoa', name: 'Névoa Celeste', tone: 'light', color: '#a8c6cd', ink: INK_DARK, paper: '#e9f0f2', edge: '#2b444b' },
    { id: 'palha', name: 'Ocre Palha', tone: 'light', color: '#dcd09b', ink: INK_DARK, paper: '#f5f2e4', edge: '#52471f' }
  ];

  var DARK_PALETTES = [
    { id: 'musgo', name: 'Musgo Profundo', tone: 'dark', color: '#4d6c55', ink: INK_LIGHT, paper: '#eaf0eb', edge: '#233829' },
    { id: 'terracota', name: 'Terracota Fosca', tone: 'dark', color: '#8f5848', ink: INK_LIGHT, paper: '#f5ece9', edge: '#4b281e' },
    { id: 'ardosia', name: 'Ardósia Marinha', tone: 'dark', color: '#4c6676', ink: INK_LIGHT, paper: '#eaeff2', edge: '#223642' },
    { id: 'ameixa', name: 'Ameixa Velada', tone: 'dark', color: '#785364', ink: INK_LIGHT, paper: '#f3ecf0', edge: '#3f2431' },
    { id: 'bronze', name: 'Bronze Ocre', tone: 'dark', color: '#7e6642', ink: INK_LIGHT, paper: '#f3efe7', edge: '#44341c' },
    { id: 'indigo', name: 'Índigo Fosco', tone: 'dark', color: '#5b5675', ink: INK_LIGHT, paper: '#eeedf4', edge: '#2c2842' },
    { id: 'eucalipto', name: 'Eucalipto Fosco', tone: 'dark', color: '#3f645d', ink: INK_LIGHT, paper: '#e8f0ee', edge: '#1b3833' }
  ];

  var PALETTES = LIGHT_PALETTES.concat(DARK_PALETTES);

  var DEFAULT_PALETTE = {
    id: 'padrao',
    name: 'Sálvia padrão',
    tone: 'light',
    color: '#c4cfc2',
    ink: INK_DARK,
    paper: '#ccd5c7',
    edge: '#354231'
  };

  function byId(id) {
    var i;
    for (i = 0; i < PALETTES.length; i += 1) {
      if (PALETTES[i].id === id) { return PALETTES[i]; }
    }
    return null;
  }

  function byColor(hex) {
    var norm = String(hex || '').toLowerCase(), i;
    for (i = 0; i < PALETTES.length; i += 1) {
      if (PALETTES[i].color.toLowerCase() === norm) { return PALETTES[i]; }
    }
    return null;
  }

  function isLightColor(hex) {
    var found = byColor(hex);
    if (found) { return found.tone === 'light'; }
    var m = /^#([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) { return false; }
    var n = parseInt(m[1], 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) >= 152;
  }

  function inkFor(hex) {
    return isLightColor(hex) ? INK_DARK : INK_LIGHT;
  }

  function pickRandom(existingBooks) {
    var active = [], used = Object.create(null), lastColor = '', i, b, pool = [], c;
    if (existingBooks && existingBooks.length) {
      for (i = 0; i < existingBooks.length; i += 1) {
        b = existingBooks[i];
        if (b && !b.trashed && b.color) {
          c = String(b.color).toLowerCase();
          used[c] = true;
          active.push(b);
          lastColor = c;
        }
      }
    }
    for (i = 0; i < PALETTES.length; i += 1) {
      if (!used[PALETTES[i].color.toLowerCase()]) {
        pool.push(PALETTES[i]);
      }
    }
    if (!pool.length) {
      for (i = 0; i < PALETTES.length; i += 1) {
        if (PALETTES[i].color.toLowerCase() !== lastColor) {
          pool.push(PALETTES[i]);
        }
      }
    }
    if (!pool.length) { pool = PALETTES; }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function resolveBookPalette(book) {
    if (!book) { return DEFAULT_PALETTE; }
    var key = book.data && typeof book.data.palette === 'string' ? book.data.palette : '';
    if (key === 'padrao') { return DEFAULT_PALETTE; }
    var found = key ? byId(key) : null;
    if (found) { return found; }
    if (book.color) {
      var matched = byColor(book.color);
      if (matched) { return matched; }
      return {
        id: 'custom',
        name: book.name || 'Projeto',
        tone: isLightColor(book.color) ? 'light' : 'dark',
        color: book.color,
        ink: inkFor(book.color),
        paper: '#e6ece3',
        edge: '#354231'
      };
    }
    return PALETTES[0];
  }

  function applyToDocument(docEl, book) {
    if (!docEl || !docEl.style) { return DEFAULT_PALETTE; }
    var p = resolveBookPalette(book);
    if (docEl.style.setProperty) {
      docEl.style.setProperty('--esc-project-color', p.color);
      docEl.style.setProperty('--esc-project-ink', p.ink || inkFor(p.color));
      docEl.style.setProperty('--esc-project-paper', p.paper);
      docEl.style.setProperty('--esc-project-edge', p.edge);
    }
    if (docEl.setAttribute) {
      docEl.setAttribute('data-project-palette', p.id);
    }
    return p;
  }

  function assignPalette(notebooks, bookId, paletteId) {
    if (!notebooks || !bookId) { return null; }
    var book = notebooks.get(bookId), pal = paletteId === 'padrao' ? DEFAULT_PALETTE : byId(paletteId);
    if (!book || !pal) { return null; }
    var nextData = book.data ? JSON.parse(JSON.stringify(book.data)) : {};
    nextData.palette = pal.id;
    return notebooks.update(bookId, { color: pal.color, data: nextData });
  }

  root.Escr.projectColors = {
    INK_DARK: INK_DARK,
    INK_LIGHT: INK_LIGHT,
    lightList: function () { return LIGHT_PALETTES.slice(); },
    darkList: function () { return DARK_PALETTES.slice(); },
    list: function () { return PALETTES.slice(); },
    byId: byId,
    byColor: byColor,
    isLightColor: isLightColor,
    inkFor: inkFor,
    pickRandom: pickRandom,
    resolve: resolveBookPalette,
    apply: applyToDocument,
    assign: assignPalette
  };
}(typeof window !== 'undefined' ? window : this));
