/* Executar: node tests/superfoco-papel-paginado.cjs
 * Valida Fase 7: Papel paginado por lauda (30 linhas x 60 toques) no Superfoco com a Máquina,
 * troca de folha, preferência persistente, ausência de interferência no scrollTop e offsets UTF-16 intactos. */
'use strict';
const vm = require('node:vm');
const assert = require('node:assert/strict');
const scripts = require('./helpers/sources.cjs').scripts();

function makeEl(tag, id) {
  const attrs = {};
  const listeners = {};
  const props = {};
  let _text = '';
  const el = {
    tagName: tag.toUpperCase(),
    id: id || '',
    className: '',
    get textContent() { return _text; },
    set textContent(v) { _text = String(v); el.children = []; },
    hidden: false,
    readOnly: false,
    disabled: false,
    value: '',
    selectionEnd: 0,
    scrollTop: 0,
    children: [],
    style: {
      setProperty(k, v) { props[k] = String(v); },
      removeProperty(k) { delete props[k]; },
      getPropertyValue(k) { return props[k] || ''; }
    },
    setAttribute(k, v) { attrs[k] = String(v); },
    removeAttribute(k) { delete attrs[k]; },
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
    appendChild(c) {
      c.parentNode = el;
      el.children.push(c);
      if (c && c.id) { byIdMap[c.id] = c; }
      return c;
    },
    addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    removeEventListener(ev, fn) { if (listeners[ev]) listeners[ev] = listeners[ev].filter(f => f !== fn); },
    dispatch(ev, e) { (listeners[ev] || []).forEach(fn => fn(e || { target: el })); },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    contains(n) { return n === el || el.children.includes(n); }
  };
  return el;
}

const storeMap = {};
const storage = {
  getItem: k => (Object.prototype.hasOwnProperty.call(storeMap, k) ? storeMap[k] : null),
  setItem: (k, v) => { storeMap[k] = String(v); }
};
const docListeners = {};
const timers = [];
const body = makeEl('body');
const manuscript = makeEl('textarea', 'manuscrito');
const byIdMap = { manuscrito: manuscript };

const doc = {
  body,
  documentElement: makeEl('html'),
  createElement: tag => makeEl(tag),
  createElementNS: (_ns, tag) => makeEl(tag),
  getElementById: id => byIdMap[id] || null,
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener(ev, fn) { (docListeners[ev] = docListeners[ev] || []).push(fn); },
  removeEventListener(ev, fn) { if (docListeners[ev]) docListeners[ev] = docListeners[ev].filter(f => f !== fn); },
  emit(ev, e) { (docListeners[ev] || []).forEach(fn => fn(e)); }
};

const ctx = vm.createContext({
  window: null,
  document: doc,
  getComputedStyle: () => ({ lineHeight: '34px' }),
  setTimeout(fn, ms) { const id = timers.length + 1; timers.push({ id, fn, ms, cleared: false }); return id; },
  clearTimeout(id) { const t = timers.find(x => x.id === id); if (t) t.cleared = true; }
});
ctx.window = ctx;

const cofreCount = require('../build/modules.json').cofre.length;
for (let i = 0; i < cofreCount; i += 1) { vm.runInContext(scripts[i], ctx); }
const sfSrc = scripts.find(s => s.includes('root.Escr.mountSuperfoco ='));
assert.ok(sfSrc, 'superfoco.js ausente');
vm.runInContext(sfSrc, ctx);

const core = ctx.Escr.superfocoCore;

/* === 1. FUNÇÃO PURA computeLaudaMetrics (30 linhas x 60 toques) === */
const mEmpty = core.computeLaudaMetrics('', 0);
assert.equal(mEmpty.totalLines, 1);
assert.equal(mEmpty.totalPages, 1);
assert.equal(mEmpty.currentPage, 1);
assert.equal(mEmpty.lineInPage, 1);
assert.equal(mEmpty.nearEnd, false);

// Parágrafo longo de 125 caracteres = 3 linhas (60 + 60 + 5)
const mWrap = core.computeLaudaMetrics('a'.repeat(125), 125);
assert.equal(mWrap.totalLines, 3);
assert.equal(mWrap.cursorLine, 3);
assert.equal(mWrap.currentPage, 1);

// 29 linhas: cursor na linha 28 ativa nearEnd (>= 27)
const lines29 = Array.from({ length: 29 }, (_, i) => 'Linha ' + (i + 1)).join('\n');
const mNear = core.computeLaudaMetrics(lines29, lines29.length);
assert.equal(mNear.totalPages, 1);
assert.equal(mNear.lineInPage, 29);
assert.equal(mNear.nearEnd, true, 'últimas 3 linhas da lauda marcam nearEnd');

// 65 linhas (3 laudas): cursor no início da 10ª linha mantém currentPage=1, totalPages=3
const lines65 = Array.from({ length: 65 }, (_, i) => 'Verso ' + (i + 1)).join('\n');
const posLine10 = lines65.indexOf('Verso 10') + 2;
const mMid = core.computeLaudaMetrics(lines65, posLine10);
assert.equal(mMid.totalLines, 65);
assert.equal(mMid.totalPages, 3);
assert.equal(mMid.currentPage, 1);
assert.equal(mMid.lineInPage, 10);
assert.equal(mMid.nearEnd, false);

// Cursor na linha 31 entra na Lauda 2, linha 1/30
const posLine31 = lines65.indexOf('Verso 31') + 2;
const mPage2 = core.computeLaudaMetrics(lines65, posLine31);
assert.equal(mPage2.currentPage, 2);
assert.equal(mPage2.lineInPage, 1);

/* === 2. INTEGRAÇÃO NO SUPERFOCO + VIRADA DE LAUDA + PREFERÊNCIA + SCROLLTOP === */
let active = true;
let machineOn = true;
const sf = ctx.Escr.mountSuperfoco({
  storage,
  manuscriptEl: manuscript,
  clock: ctx,
  isActive: () => active,
  getMachineEnabled: () => machineOn,
  onOpen: () => { active = true; },
  onClose: () => { active = false; }
});

// Abrir Superfoco na linha 30 (fim da Lauda 1)
const lines30 = Array.from({ length: 30 }, (_, i) => 'Linha ' + (i + 1) + ' com acento café').join('\n');
manuscript.value = lines30;
manuscript.selectionEnd = lines30.length;
manuscript.scrollTop = 212;
sf.notifyState(true, 'manual');

assert.equal(body.getAttribute('data-esc-paged'), 'on', 'modo lauda ativo por padrão com máquina ligada');
assert.equal(body.style.getPropertyValue('--esc-lauda-height'), String(34 * 30) + 'px', 'calcula altura exata da lauda (30 x lineHeight)');
assert.equal(byIdMap['esc-lauda-pill'].hidden, false);
assert.ok(byIdMap['esc-lauda-pill'].textContent.includes('Lauda 1 de 1') && byIdMap['esc-lauda-pill'].textContent.includes('linha 30/30'));
assert.equal(byIdMap['esc-lauda-pill'].getAttribute('data-near-end'), 'true');
assert.equal(manuscript.scrollTop, 212, 'ativar papel paginado nunca altera scrollTop do textarea');

// Digitar quebra de linha entrando na 31ª linha -> vira para Lauda 2 e dispara pulso breve
const lines31 = lines30 + '\nNova folha na máquina';
manuscript.value = lines31;
manuscript.selectionEnd = lines31.length;
doc.emit('input', { target: manuscript, inputType: 'insertText', data: 'a' });

assert.ok(byIdMap['esc-lauda-pill'].textContent.includes('Lauda 2 de 2') && byIdMap['esc-lauda-pill'].textContent.includes('linha 1/30'));
assert.equal(body.getAttribute('data-esc-lauda-turn'), 'true', 'dispara pulso tátil breve ao virar para a Lauda 2');
assert.equal(manuscript.scrollTop, 212, 'virada de lauda nunca sobrescreve scrollTop do textarea');
const turnTimer = timers.filter(t => !t.cleared && t.ms === 260).pop();
assert.ok(turnTimer, 'timer de 260ms limpa o pulso de virada');
turnTimer.fn();
assert.equal(body.getAttribute('data-esc-lauda-turn'), null);

// Offsets UTF-16 do Cofre permanecem 100% fiéis ao manuscrito
const vault = ctx.Escr.createVault(ctx.Escr.knowledge);
const rep = vault.analyze('repeticao', manuscript.value);
for (const f of rep.findings) {
  assert.equal(manuscript.value.slice(f.start, f.end), f.snippet, 'offset UTF-16 preservado no texto paginado');
}

// Alternar para Papel contínuo pelo botão da barra e conferir persistência
const pagedBtn = byIdMap['esc-writing-paged'];
assert.ok(pagedBtn && pagedBtn.getAttribute('aria-pressed') === 'true');
pagedBtn.dispatch('click');
assert.equal(sf.pagedPreference.get(), false);
assert.equal(storage.getItem(core.PAGED_KEY), 'false');
assert.equal(body.getAttribute('data-esc-paged'), null);
assert.equal(byIdMap['esc-lauda-pill'].hidden, true);
assert.ok(pagedBtn.children[1].textContent.includes('Papel contínuo'));

// Reativar lauda e esconder a máquina -> papel paginado desativa automaticamente sem máquina
pagedBtn.dispatch('click');
assert.equal(body.getAttribute('data-esc-paged'), 'on');
machineOn = false;
sf.syncBar();
assert.equal(body.getAttribute('data-esc-paged'), null, 'sem máquina ligada, desativa papel paginado');
assert.equal(byIdMap['esc-lauda-pill'].hidden, true);

sf.destroy();
console.log('FASE 7 OK: papel paginado por lauda (30x60), virada de folha, preferência persistente, scrollTop e offsets UTF-16 verificados.');
