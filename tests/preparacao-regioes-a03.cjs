/* Executar: node tests/preparacao-regioes-a03.cjs
 * Valida A03-regioes: prova cancelável de proteções anteriores (aspas/código/URL)
 * fora do início da folha, limites de orçamento (<= 8.000 chars / <= 4 fatias de 2.000),
 * cancelamento entre fatias (digitação, IME, aba oculta, revisão, troca de folha) e ES5. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const acorn = require('acorn');
const scripts = require('./helpers/sources.cjs').scripts();
const rootDir = path.resolve(__dirname, '..');

const ctx = vm.createContext({});
for (const s of scripts) {
  if (s.includes('root.Escr.mountUtilities')) { break; }
  vm.runInContext(s, ctx);
}
const E = ctx.Escr;
const createPrep = require('../ptbr/preparacao');
const setup = require('../ptbr/teste-painel').setup;

function runWithBoundary(fullText, start, anchor) {
  const timers = [];
  let nextId = 0;
  let delivered = null;
  let scans = 0;
  const origTriage = E.createSignalTriage;
  const wrappedE = Object.assign({}, E, {
    createSignalTriage(eng, lim) {
      const sc = origTriage(eng, lim);
      const origScan = sc.scan;
      sc.scan = function (t) { scans += 1; return origScan.call(sc, t); };
      return sc;
    }
  });
  const p = createPrep(wrappedE, {
    active: () => true,
    read: limit => ({
      head: fullText.slice(start, start + limit),
      start,
      anchor: typeof anchor === 'number' ? anchor : start,
      leftContinues: false,
      length: fullText.length,
      document: 'doc-a03',
      revision: 1,
      boundary: start > 0 && start <= 8000 && fullText.charAt(start - 1) === '\n'
        ? E.analysisContract.createBoundaryScan(fullText, start)
        : null
    }),
    deliver: r => { delivered = r; },
    setTimeout: (fn, ms) => { const t = { id: ++nextId, fn, ms, cancelled: false }; timers.push(t); return t.id; },
    clearTimeout: id => { timers.forEach(t => { if (t.id === id) t.cancelled = true; }); }
  });
  p.request();
  let steps = 0;
  while (timers.length && steps < 20) {
    const t = timers.shift();
    if (!t.cancelled) { steps += 1; t.fn(); }
  }
  return { p, delivered, scans, steps };
}

/* === 1. REGIÃO DISTANTE LIMPA (start = 4800 <= 8000) ATIVA SINAIS VERIFICADOS === */
const cleanPrefix = 'Introdução.\n'.repeat(400); // 4.800 chars, termina com \n
const targetTail = 'A excessão,, surgiu ao longo do tempo.\n';
const cleanFull = cleanPrefix + targetTail;
const rClean = runWithBoundary(cleanFull, cleanPrefix.length, cleanPrefix.length + 10);
assert.ok(rClean.delivered, 'entrega resultado para região distante limpa');
assert.equal(rClean.delivered.signalsVerified, true, 'sinais verificados fora do início quando proteção é provada limpa');
assert.equal(rClean.delivered.protectionOpen, null);
assert.equal(rClean.scans, 1, 'triagem executa uma única vez');
assert.ok(rClean.delivered.work.boundaryVisits >= cleanPrefix.length && rClean.delivered.work.boundaryVisits <= 8000, 'registra visitas limitadas da prova de fronteira');
assert.equal(rClean.p.state(rClean.delivered, 'ortografia'), 'encontrado');
assert.equal(rClean.p.state(rClean.delivered, 'pontuacao'), 'encontrado');
assert.equal(rClean.p.state(rClean.delivered, 'expressoes'), 'encontrado');
assert.equal(rClean.p.state(rClean.delivered, 'crase'), 'nao-encontrado-no-recorte');
assert.equal(rClean.p.state(rClean.delivered, 'sintaxe'), 'nao-verificado');

/* === 2. PROTEÇÕES ABERTAS ANTES DA REGIÃO MANTÊM NÃO-VERIFICADO (ZERO FALSO POSITIVO) === */
for (const [opener, expectedCloser] of [['“', '”'], ['‘', '’'], ['«', '»'], ['```\n', '```']]) {
  const openFull = opener + cleanPrefix + targetTail;
  const openStart = opener.length + cleanPrefix.length;
  const rOpen = runWithBoundary(openFull, openStart, openStart + 10);
  assert.equal(rOpen.delivered.signalsVerified, false, 'proteção aberta ' + opener + ' impede verificação de sinais');
  assert.equal(rOpen.delivered.protectionOpen, expectedCloser, 'identifica fechador pendente ' + expectedCloser);
  assert.equal(rOpen.scans, 0, 'não executa triagem dentro de proteção aberta');
  assert.equal(rOpen.p.state(rOpen.delivered, 'ortografia'), 'nao-verificado');
  assert.equal(rOpen.p.state(rOpen.delivered, 'pontuacao'), 'nao-verificado');
}

/* === 3. PROTEÇÕES FECHADAS OU URL COM ASPA ANTES DO RECORTE NÃO BLOQUEIAM SINAIS === */
for (const safe of ['“citação fechada”\n', '```\nbloco fechado\n```\n', 'https://exemplo.com/“\n']) {
  const safeFull = safe + cleanPrefix + targetTail;
  const safeStart = safe.length + cleanPrefix.length;
  const rSafe = runWithBoundary(safeFull, safeStart, safeStart + 10);
  assert.equal(rSafe.delivered.signalsVerified, true, 'proteção fechada libera sinais: ' + safe.trim());
  assert.equal(rSafe.p.state(rSafe.delivered, 'ortografia'), 'encontrado');
}

/* === 4. ALÉM DO ORÇAMENTO (start > 8000) MANTÉM NÃO-VERIFICADO SEM TRABALHO ILIMITADO === */
const farPrefix = 'Introdução.\n'.repeat(850); // 10.200 chars > 8.000
const farFull = farPrefix + targetTail;
const rFar = runWithBoundary(farFull, farPrefix.length, farPrefix.length + 10);
assert.equal(rFar.delivered.signalsVerified, false, 'acima de 8.000 chars mantém não verificado');
assert.equal(rFar.delivered.work.boundaryVisits, 0, 'não varre fronteira acima do orçamento');
assert.equal(rFar.scans, 0);
assert.equal(rFar.p.state(rFar.delivered, 'ortografia'), 'nao-verificado');

/* === 5. CANCELAMENTO ENTRE FATIAS DA PROVA (DIGITAÇÃO, IME, OCULTO, REVISÃO, TROCA DE FOLHA) === */
for (const cause of ['input', 'ime', 'hidden', 'revision', 'document', 'cancel']) {
  let isActive = true, docId = 'folha-1', rev = 1, delivered = null, scans = 0;
  const timers = []; let nextId = 0;
  const wrappedE = Object.assign({}, E, {
    createSignalTriage(eng, lim) {
      const sc = E.createSignalTriage(eng, lim);
      const origScan = sc.scan;
      sc.scan = function (t) { scans += 1; return origScan.call(sc, t); };
      return sc;
    }
  });
  const p = createPrep(wrappedE, {
    active: () => isActive,
    sameIdentity: inp => inp.document === docId && inp.revision === rev,
    read: limit => ({
      head: cleanFull.slice(cleanPrefix.length, cleanPrefix.length + limit),
      start: cleanPrefix.length,
      anchor: cleanPrefix.length + 10,
      leftContinues: false,
      length: cleanFull.length,
      document: docId,
      revision: rev,
      boundary: E.analysisContract.createBoundaryScan(cleanFull, cleanPrefix.length)
    }),
    deliver: r => { delivered = r; },
    setTimeout: (fn, ms) => { const t = { id: ++nextId, fn, ms, cancelled: false }; timers.push(t); return t.id; },
    clearTimeout: id => { timers.forEach(t => { if (t.id === id) t.cancelled = true; }); }
  });
  p.request();
  // Executa o timer de 700ms (que faz a 1ª fatia de 2.000 visitas e agenda a 2ª fatia em 0ms)
  const first = timers.shift();
  first.fn();
  assert.equal(delivered, null, 'ainda em andamento após 1ª fatia (4800 > 2000)');
  assert.ok(timers.some(t => !t.cancelled), '2ª fatia agendada');

  if (cause === 'input' || cause === 'cancel') { p.cancel(true); }
  else if (cause === 'ime' || cause === 'hidden') { isActive = false; }
  else if (cause === 'revision') { rev += 1; }
  else if (cause === 'document') { docId = 'folha-2'; }

  while (timers.length) { const t = timers.shift(); if (!t.cancelled) t.fn(); }
  assert.equal(delivered, null, cause + ' cancela prova entre fatias sem entregar');
  assert.equal(scans, 0, cause + ' não executa triagem após cancelamento');
}

/* === 6. INTEGRAÇÃO NO PAINEL: REGIÃO DISTANTE LIMPA vs CITAÇÃO ABERTA === */
const panelClean = setup(cleanFull, [], E);
panelClean.manuscript.selectionStart = cleanPrefix.length + 10;
panelClean.panel.hidden = false;
panelClean.panel.focus();
panelClean.goals.childNodes[0].click(); // Convenções (contém ortografia, pontuacao, crase...)
panelClean.flush();
assert.deepEqual(panelClean.calls, [], 'preparação em região distante nunca executa lente completa');
const filterBox = panelClean.board.childNodes.find(n => n.className === 'ptbr-reserve-filter');
const filterSel = filterBox.childNodes.find(n => n.tagName === 'select');
filterSel.value = 'signals';
filterSel.emit('change');
const visClean = panelClean.wheel.childNodes.filter(n => !n.hidden).map(n => n.getAttribute('data-ptbr-lens'));
assert.ok(visClean.includes('ortografia') && visClean.includes('pontuacao'), 'painel ativa sinais em região distante limpa');
assert.equal(panelClean.manuscript.value, cleanFull, 'manuscrito permanece intacto');

const openQuoteFull = '“' + cleanFull;
const panelOpen = setup(openQuoteFull, [], E);
panelOpen.manuscript.selectionStart = openQuoteFull.length - 10;
panelOpen.panel.hidden = false;
panelOpen.panel.focus();
panelOpen.goals.childNodes[0].click();
panelOpen.flush();
const filterOpen = panelOpen.board.childNodes.find(n => n.className === 'ptbr-reserve-filter').childNodes.find(n => n.tagName === 'select');
filterOpen.value = 'signals';
filterOpen.emit('change');
const visOpen = panelOpen.wheel.childNodes.filter(n => !n.hidden).map(n => n.getAttribute('data-ptbr-lens'));
assert.deepEqual(visOpen, [], 'painel mantém não-verificado em região distante dentro de citação aberta');

/* === 7. ES5 ESTRITO === */
acorn.parse(fs.readFileSync(path.join(rootDir, 'ptbr/preparacao.js'), 'utf8'), { ecmaVersion: 5 });
acorn.parse(fs.readFileSync(path.join(rootDir, 'ptbr/painel.js'), 'utf8'), { ecmaVersion: 5 });

console.log('A03 REGIÕES OK: prova cancelável de proteções fora do início, citação/código abertos, orçamento 8.000/4 fatias, cancelamento entre fatias, painel e ES5 verificados.');
