/* Executar: node tests/dicionario-tecnico.cjs
 * Valida o Dicionário Elaborado & Ficha Técnica (Etapa 2):
 * - ES5 estrito no glossário técnico, serviço P01 e UI;
 * - 110+ verbetes técnicos/editoriais/acadêmicos/jurídicos + plurais/compostos;
 * - Faixa prosódica (sílabas + tonicidade), marcas de uso, todas as acepções,
 *   navegação clicável por sinônimos com histórico (←), Ficha Técnica (morfologia,
 *   prosódia/rima, função em Coesão e referência ortográfica). */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const acorn = require('acorn');

const root = path.resolve(__dirname, '..');
const lexDir = path.join(root, 'resources/pt-BR/lexico-ptbr');

/* 1. ES5 estrito */
for (const rel of [
  'resources/pt-BR/local/glossario-tecnico.js',
  'src/storage/lexico-p01.js',
  'src/ui/cartao-sinonimos.js'
]) {
  acorn.parse(fs.readFileSync(path.join(root, rel), 'utf8'), { ecmaVersion: 5 });
}

/* 2. Montar ambiente real com Cofre + Glossário Técnico + P01 + Card UI */
function makeEl(tag) {
  const attrs = {};
  const listeners = {};
  const el = {
    tagName: tag.toUpperCase(),
    id: '',
    className: '',
    textContent: '',
    title: '',
    value: '',
    placeholder: '',
    type: '',
    hidden: false,
    disabled: false,
    readOnly: false,
    children: [],
    parentNode: null,
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    removeAttribute(k) { delete attrs[k]; },
    appendChild(c) { c.parentNode = el; el.children.push(c); return c; },
    addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    contains(t) { let cur = t; while (cur) { if (cur === el) return true; cur = cur.parentNode; } return false; },
    click() { (listeners.click || []).forEach(fn => fn({ preventDefault() {}, stopPropagation() {}, target: el })); },
    querySelector() { return null; },
    focus() {}
  };
  return el;
}

const docBody = makeEl('body');
const ctx = vm.createContext({
  Escr: {},
  document: {
    body: docBody,
    activeElement: null,
    createElement: makeEl,
    getElementById() { return null; },
    addEventListener() {}
  },
  setTimeout(fn) { fn(); return 1; },
  clearTimeout() {}
});
ctx.window = ctx;

const modulesJson = require('../build/modules.json');
for (const rel of [
  ...modulesJson.cofre,
  'resources/pt-BR/local/glossario-tecnico.js',
  'src/storage/lexico-p01.js',
  'src/ui/cartao-sinonimos.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}

const E = ctx.Escr;
assert.ok(E.glossarioTecnico && E.glossarioTecnico.count >= 100, 'glossário técnico com >= 100 verbetes');

function loadRealShard(id, cb) {
  try {
    const raw = fs.readFileSync(path.join(lexDir, 'partes', id + '.js'), 'utf8');
    const start = '(function(r){var d=';
    const end = ';if(typeof module===';
    cb(null, JSON.parse(raw.slice(start.length, raw.lastIndexOf(end))));
  } catch (e) { cb(e, null); }
}

const p01 = E.createLexicoP01({ loadPart: loadRealShard });

/* 3. Consultas técnicas: simples, plurais, compostas e combinadas com P01 */
for (const [query, expectedLemma, expectedArea] of [
  ['metáfora', 'metáfora', 'Retórica'],
  ['metáforas', 'metáfora', 'Retórica'],
  ['lauda', 'lauda', 'Editorial'],
  ['colofão', 'colofão', 'Editorial'],
  ['hermenêutica', 'hermenêutica', 'Acadêmico'],
  ['jurisprudência', 'jurisprudência', 'Jurídico'],
  ['súmulas', 'súmula', 'Jurídico'],
  ['anacoluto', 'anacoluto', 'Linguística'],
  ['colocação pronominal', 'colocação pronominal', 'Linguística'],
  ['ficha catalográfica', 'ficha catalográfica', 'Editorial']
]) {
  let res = null;
  p01.lookup(query, r => { res = r; });
  assert.equal(res.state, 'found', 'termo técnico encontrado: ' + query);
  const techEntry = res.entries.find(e => e.technical);
  assert.ok(techEntry, 'entrada técnica presente para ' + query);
  assert.equal(techEntry.lemma, expectedLemma);
  assert.equal(techEntry.area, expectedArea);
  assert.ok(techEntry.definition.length > 20);
}

/* 4. Compatibilidade P01 + marcas de uso + formas */
let bomRes = null;
p01.lookup('bom', r => { bomRes = r; });
assert.equal(bomRes.state, 'found');
assert.ok(bomRes.entries.some(e => Array.isArray(e.labels) && e.labels.includes('Brasil')), 'labels do P01 expostas');

let bonitasRes = null;
p01.lookup('bonitas', r => { bonitasRes = r; });
assert.equal(bonitasRes.state, 'found');
assert.ok(Array.isArray(bonitasRes.forms) && bonitasRes.forms.length >= 1, 'forms do P01 expostas');

/* 5. UI completa: prosódia, sinônimos clicáveis + histórico (←), Ver todas, Ficha Técnica, Coesão e Ortografia */
function textOf(node) {
  let s = node.textContent || '';
  for (const c of (node.children || [])) s += ' ' + textOf(c);
  return s;
}
function findAll(node, pred) {
  let out = [];
  if (pred(node)) out.push(node);
  for (const c of (node.children || [])) out = out.concat(findAll(c, pred));
  return out;
}

const card = E.mountWordCard({ service: p01, manuscriptEl: makeEl('textarea') });
card.openManual('metáfora');
const cardNode = docBody.children.find(c => c.id === 'esc-word-card');
assert.ok(cardNode && !cardNode.hidden);
const txtMeta = textOf(cardNode);
assert.ok(txtMeta.includes('proparoxítona'), 'faixa prosódica identifica metáfora como proparoxítona');
assert.ok(txtMeta.includes('4 sílabas'), 'contagem silábica correta');
assert.ok(txtMeta.includes('Retórica'), 'badge da área técnica exibido');

// Clicar num termo relacionado (ex.: metonímia) e voltar com ←
const relBtn = findAll(cardNode, n => n.tagName === 'BUTTON' && n.className === 'esc-palavra-rel-btn' && n.textContent === 'metonímia')[0];
assert.ok(relBtn, 'chip clicável de termo relacionado');
relBtn.click();
assert.ok(textOf(cardNode).includes('metonímia'), 'navegou para metonímia');
const backBtn = findAll(cardNode, n => n.tagName === 'BUTTON' && n.className === 'esc-palavra-back')[0];
assert.ok(backBtn, 'botão ← de histórico exibido');
backBtn.click();
assert.ok(textOf(cardNode).includes('metáfora'), 'voltou ao verbete anterior');

// Ver todas as acepções em "casa"
card.openManual('casa');
const allBtn = findAll(cardNode, n => n.tagName === 'BUTTON' && n.className === 'esc-palavra-all-btn')[0];
assert.ok(allBtn, 'botão Ver todas presente em verbete com múltiplas acepções');
allBtn.click();
assert.ok(findAll(cardNode, n => n.tagName === 'OL' && n.className === 'esc-palavra-all-senses').length === 1, 'lista numerada de todas as acepções');

// Abrir Ficha técnica em "entretanto" (papel na Coesão + Morfologia + Prosódia)
card.openManual('entretanto');
assert.ok(textOf(cardNode).includes('Operador de coesão'), 'nota de operador de coesão exibida');
const techToggle = findAll(cardNode, n => n.tagName === 'BUTTON' && n.className === 'esc-palavra-tech-toggle')[0];
assert.ok(techToggle, 'botão Ficha técnica presente');
techToggle.click();
const techText = textOf(cardNode);
assert.ok(techText.includes('Morfologia') && techText.includes('Sílabas') && techText.includes('Função textual'), 'ficha técnica exibe morfologia, sílabas e função textual');

// Referência ortográfica em "excessão"
card.openManual('excessão');
assert.ok(textOf(cardNode).includes('exceção'), 'aviso de grafia de referência exibido para excessão');

console.log('DICIONÁRIO TÉCNICO OK: ' + E.glossarioTecnico.count + ' verbetes técnicos, prosódia, labels P01, histórico ←, todas as acepções, Ficha Técnica e ponte Coesão/Ortografia verificados.');
