/* Executar: node tests/consolidacao-m03.cjs
 * Consolidação do marco M03 (Relações da oração da primeira versão — P05).
 * Avalia o corpus fechado ptbr/corpus/m03-consolidacao.json (20 positivos + 20 abstenções),
 * mede úteis/abstenções/erradas separadamente e comprova todos os invariantes estruturais. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const scripts = require('./helpers/sources.cjs').scripts();
const rootDir = path.resolve(__dirname, '..');

const ctx = vm.createContext({ setTimeout, clearTimeout });
const cofreCount = require('../build/modules.json').cofre.length;
for (let i = 0; i < cofreCount; i += 1) { vm.runInContext(scripts[i], ctx); }

const E = ctx.Escr;
const vault = E.createVault(E.knowledge);
const corpus = JSON.parse(fs.readFileSync(path.join(rootDir, 'ptbr/corpus/m03-consolidacao.json'), 'utf8'));

function checkInvariants(text, findings, caseId) {
  const nodes = new Map(findings.map(f => [f.nodeId, f]));
  assert.equal(nodes.size, findings.length, caseId + ': nodeId único');
  for (const f of findings) {
    for (const s of [f, f.clause, f.head, ...(f.context || []), ...(f.components || [])].filter(Boolean)) {
      assert.equal(text.slice(s.start, s.end), s.snippet, caseId + ': slice UTF-16 exato');
    }
    assert.ok(f.start >= f.clause.start && f.end <= f.clause.end, caseId + ': termo contido na oração');
    if (f.head) {
      assert.ok(f.head.start >= f.start && f.head.end <= f.end, caseId + ': núcleo contido no termo');
    }
    for (const edge of f.relations) {
      assert.ok(nodes.has(edge.from) && nodes.has(edge.to), caseId + ': sem vínculos órfãos');
      assert.equal(nodes.get(edge.from).clause.start, nodes.get(edge.to).clause.start, caseId + ': vínculo na mesma oração');
    }
    if (f.parentId && f.parentId.endsWith('-predicado')) {
      const pred = nodes.get(f.parentId);
      assert.ok(pred && f.start >= pred.start && f.end <= pred.end, caseId + ': termo contido no predicado');
    }
  }
}

let useful = 0;
let abstained = 0;
let wrong = 0;

/* 1. 20 construções positivas combinadas */
for (const c of corpus.positives) {
  const snapshot = c.text;
  const res = vault.analyze('sintaxe', c.text);
  assert.equal(c.text, snapshot, c.id + ': texto intacto');
  checkInvariants(c.text, res.findings, c.id);

  let ok = res.findings.length > 0;
  if (ok && typeof c.constructions === 'number') {
    ok = ok && res.coverageInfo.constructions === c.constructions;
  }
  if (ok && typeof c.verbGroups === 'number') {
    ok = ok && res.coverageInfo.verbGroups === c.verbGroups;
  }
  if (ok && c.implicitPronoun) {
    const imp = res.findings.find(f => f.implicitSubject);
    ok = ok && !!imp && imp.implicitSubject.pronoun === c.implicitPronoun;
  }
  if (ok && c.roles) {
    for (const [role, expected] of Object.entries(c.roles)) {
      const match = res.findings.find(f => f.feature === role && f.snippet === expected);
      if (!match) { ok = false; break; }
    }
  }
  if (ok && c.heads) {
    for (const [role, expectedHead] of Object.entries(c.heads)) {
      const match = res.findings.find(f => f.feature === role && f.head && f.head.snippet === expectedHead);
      if (!match) { ok = false; break; }
    }
  }
  if (ok) { useful += 1; } else { wrong += 1; assert.fail(c.id + ' falhou em: ' + c.text); }
}

/* 2. 20 exclusões / abstenções obrigatórias */
for (const a of corpus.abstentions) {
  const res = vault.analyze('sintaxe', a.text);
  if (res.findings.length === 0) {
    abstained += 1;
  } else {
    wrong += 1;
    assert.fail(a.id + ' (' + a.reason + ') deveria abster em: ' + a.text);
  }
}

assert.equal(useful, 20, '20 decisões úteis no corpus fechado M03');
assert.equal(abstained, 20, '20 abstenções esperadas no corpus fechado M03');
assert.equal(wrong, 0, 'zero decisões erradas no corpus fechado M03');

/* 3. Limite de saída nunca divide construção ou período composto pela metade */
assert.equal(E.syntaxRelations.analyze('Caminhamos pela praia, mas a chuva começou a cair.', 4).length, 0, 'cap pequeno não corta período composto');
assert.equal(E.syntaxRelations.analyze('A carta foi escrita pela escritora ontem.', 2).length, 0, 'cap pequeno não corta passiva analítica');

console.log('CONSOLIDAÇÃO M03 OK: ' + (useful + abstained) + ' alvos (' + useful + ' úteis, ' + abstained + ' abstenções, ' + wrong + ' erradas), invariantes estruturais e UTF-16/NFD verificados.');
