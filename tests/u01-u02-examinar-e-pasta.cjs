/* Executar: node tests/u01-u02-examinar-e-pasta.cjs
 * Valida U01 (controle Escrevaral: foco, teclado Escape, cancelamento, uma lente por escolha,
 * manuscrito imutável) e U02 / Fases 8-9 (escopo intermediário "só esta pasta" em impressão,
 * .DOCX e .EPUB, além de menu do caderno). */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const scripts = require('./helpers/sources.cjs').scripts();
const rootDir = path.resolve(__dirname, '..');

/* === PARTE 1: U02 / FASES 8-9 — ESCOPO "SÓ ESTA PASTA" (IMPRESSÃO, .DOCX, .EPUB) === */
function createStorage() {
  const data = new Map();
  return {
    get length() { return data.size; },
    key(i) { return Array.from(data.keys())[i] || null; },
    getItem(k) { return data.has(k) ? data.get(k) : null; },
    setItem(k, v) { data.set(k, String(v)); },
    removeItem(k) { data.delete(k); }
  };
}

const nodeRegistry = {};
function makeEl(tag) {
  const attrs = {};
  const listeners = {};
  const el = {
    nodeType: 1,
    tagName: tag.toUpperCase(),
    id: '',
    className: '',
    textContent: '',
    innerHTML: '',
    hidden: false,
    disabled: false,
    value: '',
    checked: false,
    selected: false,
    style: {},
    children: [],
    childNodes: [],
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    removeAttribute(k) { delete attrs[k]; },
    appendChild(c) {
      el.children.push(c);
      el.childNodes.push(c);
      if (c && c.id) { nodeRegistry[c.id] = c; }
      return c;
    },
    addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    click() { (listeners.click || []).forEach(fn => fn({ preventDefault() {}, stopPropagation() {} })); },
    querySelectorAll(sel) {
      const out = [];
      function walk(node) {
        if (!node || !node.children) { return; }
        for (const ch of node.children) {
          if (sel === '[data-print-tab]' && ch.getAttribute && ch.getAttribute('data-print-tab')) { out.push(ch); }
          else if (sel === 'button' && ch.tagName === 'BUTTON') { out.push(ch); }
          walk(ch);
        }
      }
      walk(el);
      return out;
    },
    focus() {}
  };
  return el;
}

const headEl = makeEl('head');
const bodyEl = makeEl('body');
const printSheetEl = makeEl('article');
printSheetEl.id = 'print-sheet';
nodeRegistry['print-sheet'] = printSheetEl;

const printCtx = vm.createContext({
  Event: function (t) { this.type = t; },
  document: {
    head: headEl,
    body: bodyEl,
    activeElement: null,
    getElementById(id) { return nodeRegistry[id] || null; },
    getElementsByTagName(tag) { return tag === 'head' ? [headEl] : []; },
    createElement: makeEl,
    createTextNode(val) { return { nodeType: 3, nodeValue: val }; },
    createDocumentFragment() {
      const f = { nodeType: 11, childNodes: [], firstChild: null, appendChild(c) { f.childNodes.push(c); return c; } };
      return f;
    }
  }
});
printCtx.window = printCtx;

const cofreCount = require('../build/modules.json').cofre.length;
for (let i = 0; i < cofreCount; i += 1) { vm.runInContext(scripts[i], printCtx); }
for (const marker of [
  "var prefix = 'escrevaral.astra.v1.doc.'",
  '/* Cadernos: dados ES5',
  'var PALETTES =',
  'root.Escr.richEditor =',
  'createProjectFromTemplate',
  'root.Escr.printCore =',
  'root.Escr.editorialExport ='
]) {
  const s = scripts.find(src => src.includes(marker));
  assert.ok(s, 'Faltando módulo: ' + marker);
  vm.runInContext(s, printCtx);
}

const E = printCtx.Escr;
const store = createStorage();
const archive = E.createArchive(store);
const books = E.createNotebooks(store);
const romance = E.templates.createProject(books, archive, 'livro-ficcao', 'Mar de Pedra', 'salvia');

// Conferir listProjectFolders e selectFolderDocs
const folders = E.printCore.listProjectFolders(romance.book, romance.notes);
assert.ok(folders.includes('04 · Manuscrito') && folders.includes('02 · Personagens'), 'lista pastas reais do projeto');

const persDocs = E.printCore.selectFolderDocs(romance.book, romance.notes, '02 · Personagens');
assert.ok(persDocs.length >= 1 && persDocs.every(d => d.folder === '02 · Personagens'), 'selectFolderDocs isola apenas a pasta pedida');

// Adicionar texto identificável em 02 · Personagens e em 04 · Manuscrito
persDocs[0].text = 'Ficha exclusiva da protagonista Clara no cais.';
const msDocs = E.printCore.selectFolderDocs(romance.book, romance.notes, '04 · Manuscrito');
msDocs[0].text = 'Texto exclusivo do primeiro capítulo sobre o farol.';

// Normalização preserva scope = 'folder' e folderName
const normFolder = E.printCore.normalizeConfig({ scope: 'folder', folderName: '02 · Personagens' }, 'livro-ficcao');
assert.equal(normFolder.scope, 'folder');
assert.equal(normFolder.folderName, '02 · Personagens');

// Impressão e exportação .DOCX / .EPUB filtradas estritamente para "só esta pasta"
const downloads = [];
const studio = E.mountPrintStudio({
  storage: store,
  getCurrentDoc: () => msDocs[0],
  getActiveBook: () => romance.book,
  getBookDocs: () => romance.notes,
  download: (contents, mime, name) => { downloads.push({ contents, mime, name }); return true; }
});

bodyEl.setAttribute('data-locked', 'true');
assert.equal(studio.prepareFolderPrint('02 · Personagens'), false, 'bloqueia impressão da pasta com gabinete trancado');
bodyEl.setAttribute('data-locked', 'false');

assert.equal(studio.prepareFolderPrint('02 · Personagens'), true, 'monta #print-sheet apenas para a pasta escolhida');
assert.ok(printSheetEl.innerHTML.includes('protagonista Clara'), 'impressão da pasta inclui conteúdo da pasta');
assert.ok(!printSheetEl.innerHTML.includes('sobre o farol'), 'impressão da pasta NÃO mistura capítulos de outra pasta');
studio.finishPrint();

const dec = new TextDecoder('utf-8');
const docxFolder = studio.exportDocx({ scope: 'folder', folderName: '02 · Personagens' });
const epubFolder = studio.exportEpub({ scope: 'folder', folderName: '02 · Personagens' });
assert.ok(docxFolder && docxFolder.filename.endsWith('.docx'));
assert.ok(epubFolder && epubFolder.filename.endsWith('.epub'));
const docxRaw = dec.decode(docxFolder.bytes);
const epubRaw = dec.decode(epubFolder.bytes);
assert.ok(docxRaw.includes('protagonista Clara') && !docxRaw.includes('sobre o farol'), '.DOCX da pasta contém apenas a pasta selecionada');
assert.ok(epubRaw.includes('protagonista Clara') && !epubRaw.includes('sobre o farol'), '.EPUB da pasta contém apenas a pasta selecionada');

// Menu do projeto em tres-colunas.js inclui atalho para Imprimir / exportar obra
const tcSrc = fs.readFileSync(path.join(rootDir, 'src/ui/tres-colunas.js'), 'utf8');
assert.ok(tcSrc.includes('Imprimir / exportar obra'), 'menu do projeto oferece Imprimir / exportar obra');

/* === PARTE 2: U01 — CONTROLE ESCREVARAL (FOCO, ESCAPE, CANCELAMENTO, MANUSCRITO IMUTÁVEL) === */
function PNode(tag) {
  this.tagName = tag; this.childNodes = []; this.listeners = {}; this.attrs = {};
  this._text = ''; this.hidden = false; this.value = ''; this.firstChild = null; this.disabled = false; this.focused = 0;
}
Object.defineProperty(PNode.prototype, 'textContent', {
  get: function () { return this._text + this.childNodes.map(n => n.textContent).join(''); },
  set: function (v) { this._text = String(v); this.childNodes = []; this.firstChild = null; }
});
PNode.prototype.appendChild = function (n) {
  if (n.parentNode) { const o = n.parentNode; o.childNodes.splice(o.childNodes.indexOf(n), 1); o.firstChild = o.childNodes[0] || null; }
  n.parentNode = this; this.childNodes.push(n); this.firstChild = this.childNodes[0]; return n;
};
PNode.prototype.insertBefore = function (n) { return this.appendChild(n); };
PNode.prototype.setAttribute = function (k, v) { this.attrs[k] = String(v); };
PNode.prototype.getAttribute = function (k) { return this.attrs[k] || null; };
PNode.prototype.addEventListener = function (k, f) { (this.listeners[k] || (this.listeners[k] = [])).push(f); };
PNode.prototype.emit = function (k, ev) {
  const payload = ev || { keyCode: 0, preventDefault() {} };
  (this.listeners[k] || []).forEach(f => f.call(this, payload));
};
PNode.prototype.click = function () { this.emit('click'); };
PNode.prototype.focus = function () { this.focused += 1; this.emit('focus'); };
PNode.prototype.querySelector = function (s) { return s === '.sheet-heading' ? this.heading : null; };
PNode.prototype.querySelectorAll = function (s) { return s === 'button' ? this.childNodes.filter(n => n.tagName === 'button') : []; };
PNode.prototype.setSelectionRange = function (a, b) { this.selectionStart = a; this.selectionEnd = b; };

const pDoc = new PNode('document'), panel = new PNode('section'), manuscript = new PNode('textarea'), opener = new PNode('button'), back = new PNode('button');
const timers = [], calls = []; let nextId = 0;
pDoc.head = new PNode('head');
pDoc.createElement = tag => new PNode(tag);
panel.hidden = false; panel.heading = new PNode('header');
const originalText = 'Havia excessão na carta antiga.';
manuscript.value = originalText;
pDoc.getElementById = id => ({ oficina: panel, manuscrito: manuscript, 'examinar-toggle': opener, 'back-writing': back })[id] || null;

const pE = {
  knowledge: { rules: [{ lens: 'ortografia', forms: { 'excessão': 'exceção' } }] },
  styleData: { entries: [{ term: 'ao longo do tempo' }] },
  studioData: { adverbs: [] },
  maturationData: { stopwords: [], repeatWindow: 40, repeatMinimum: 3 },
  lensCatalog: [],
  protectedText: s => s,
  reading: { tokens: s => { const out = [], re = /[A-Za-zÀ-ÖØ-öø-ÿ]+/g; let m; while ((m = re.exec(s))) out.push({ value: m[0].toLowerCase(), start: m.index, end: m.index + m[0].length }); return out; }, sentences: () => [] },
  grammar: { readings: () => ({ classes: [] }) },
  ptbrPanelChoices: () => [],
  createVault: () => ({
    analyze: (lens) => {
      calls.push(lens);
      return { findings: lens === 'ortografia' ? [{ id: 'PTBR-ORT-001', snippet: 'excessão', start: 6, end: 14, message: 'Grafia', confidence: 'moderada', evidence: { observation: 'obs', interpretation: 'int', ambiguity: 'amb', limit: 'lim' } }] : [], limited: false };
    }
  })
};
const pWin = {
  document: pDoc,
  Escr: pE,
  setTimeout: (fn, delay) => { const t = { id: ++nextId, fn, delay, cancelled: false }; timers.push(t); return t.id; },
  clearTimeout: id => { timers.forEach(t => { if (t.id === id) t.cancelled = true; }); }
};
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'ptbr/regras-locais.js'), 'utf8'), { window: pWin });
pE.createSignalTriage = require('../ptbr/triagem');
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'ptbr/leitura-visual.js'), 'utf8'), { window: pWin });
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'src/ui/transferencia.js'), 'utf8'), { window: pWin });
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'ptbr/preparacao.js'), 'utf8'), { window: pWin });
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'ptbr/pertinencia.js'), 'utf8'), { window: pWin });
vm.runInNewContext(fs.readFileSync(path.join(rootDir, 'ptbr/painel.js'), 'utf8'), { window: pWin, document: pDoc });

const board = panel.childNodes[0];
const titleEl = board.childNodes.find(n => n.className === 'ptbr-title');
const statusEl = board.childNodes.find(n => n.className === 'ptbr-status' && n.getAttribute('role') === 'status');
assert.equal(titleEl.getAttribute('tabindex'), '-1', 'título do Examinar é focável programaticamente');
assert.equal(calls.length, 0, 'abrir o painel Examinar não executa nenhuma lente automaticamente');

// 1. Iniciar exame e cancelar via tecla Escape (keyCode 27)
pE.ptbrPanelOpen({ lens: 'ortografia' });
let prevented = false;
const focusBeforeEsc = titleEl.focused;
panel.emit('keydown', { keyCode: 27, isComposing: false, preventDefault() { prevented = true; } });
assert.equal(prevented, true, 'Escape durante exame previne ação padrão');
assert.ok(statusEl.textContent.includes('cancelada'), 'Escape durante exame cancela a análise');
assert.ok(titleEl.focused > focusBeforeEsc, 'Escape devolve foco ao título do painel');
// Disparar timers pendentes após cancelamento não executa motor
while (timers.length) { const t = timers.shift(); if (!t.cancelled) t.fn(); }
assert.equal(calls.length, 0, 'análise cancelada por Escape não executa o motor');

// 2. Executar uma única lente, verificar resultado e sair via Escape voltando ao grupo com foco no título
pE.ptbrPanelOpen({ lens: 'ortografia' });
while (timers.length) { const t = timers.shift(); if (!t.cancelled) t.fn(); }
assert.deepEqual(calls, ['ortografia'], 'executa apenas a lente escolhida');
const focusBeforeBackEsc = titleEl.focused;
panel.emit('keydown', { keyCode: 27, isComposing: false, preventDefault() {} });
assert.ok(titleEl.focused > focusBeforeBackEsc, 'Escape na tela de resultado retorna ao grupo focando título');

// 3. Invariante absoluto: manuscrito intacto
assert.equal(manuscript.value, originalText, 'manuscrito permanece 100% intacto após todo fluxo U01');

console.log('U01/U02 OK: Examinar (foco, Escape/cancelamento, lente única, manuscrito intacto) e escopo "só esta pasta" (impressão, .DOCX, .EPUB) verificados.');
