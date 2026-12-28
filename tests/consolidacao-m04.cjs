/* Executar: node tests/consolidacao-m04.cjs
 * Validação dirigida do marco M04 (Subordinação v1 / P06 — PTBR-ORA-001..006).
 * Verifica corpus fechado de 36 alvos (18 úteis / 18 abstenções / 0 erradas),
 * invariantes estruturais e UTF-16/NFD, ES5 estrito e compatibilidade no corpus multi-gênero. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const acorn = require('acorn');

const root = path.resolve(__dirname, '..');

/* === 1. ES5 ESTRITO === */
acorn.parse(fs.readFileSync(path.join(root, 'ptbr/relativas.js'), 'utf8'), { ecmaVersion: 5 });
acorn.parse(fs.readFileSync(path.join(root, 'ptbr/leitura-visual.js'), 'utf8'), { ecmaVersion: 5 });

/* === 2. CARREGAMENTO DO COFRE PURO === */
const cofrePaths = require('../build/modules.json').cofre;
const ctx = vm.createContext({ setTimeout, clearTimeout });
for (const rel of cofrePaths) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}
const vault = ctx.Escr.createVault(ctx.Escr.knowledge);

function checkInvariants(text, findings) {
  const seenIds = new Set();
  for (const f of findings) {
    assert.ok(!seenIds.has(f.nodeId), 'nodeId único: ' + f.nodeId);
    seenIds.add(f.nodeId);
    for (const sp of [f, f.head, f.clause, ...f.components, ...f.context]) {
      assert.equal(text.slice(sp.start, sp.end), sp.snippet, 'offset UTF-16 exato em ' + f.id + ': ' + JSON.stringify(sp.snippet));
    }
    assert.ok(f.start >= f.clause.start && f.end <= f.clause.end, 'achado contido no período');
    for (const c of f.components) {
      assert.ok(c.start >= f.start && c.end <= f.end, 'componente contido no achado');
    }
  }
}

/* === 3. CORPUS FECHADO M04 (36 ALVOS: 18 ÚTEIS / 18 ABSTENÇÕES / 0 ERRADAS) === */
const corpus = JSON.parse(fs.readFileSync(path.join(root, 'ptbr/corpus/m04-consolidacao.json'), 'utf8'));
let useful = 0, abstentions = 0, errors = [];

for (const item of corpus.cases) {
  const before = item.text;
  const res = vault.analyze('relativas', item.text);
  assert.equal(item.text, before, 'manuscrito imutável em ' + item.id);
  checkInvariants(item.text, res.findings);

  if (item.expect === 'abstencao') {
    if (res.findings.length !== 0) {
      errors.push(item.id + ' (esperava abstenção: ' + item.reason + '; obteve ' + res.findings.map(f => f.id + ':' + f.snippet).join(', ') + ')');
    } else {
      abstentions += 1;
    }
    continue;
  }

  if (res.findings.length !== 1) {
    errors.push(item.id + ' (esperava 1 leitura, obteve ' + res.findings.length + ')');
    continue;
  }
  const f = res.findings[0];
  if (f.id !== item.ruleId || f.relativeType !== item.type || f.snippet !== item.snippet) {
    errors.push(item.id + ' (esperava ' + item.ruleId + '/' + item.type + '/' + item.snippet + ', obteve ' + f.id + '/' + f.relativeType + '/' + f.snippet + ')');
    continue;
  }
  if (f.id === 'PTBR-ORA-005') {
    assert.equal(f.context.find(s => s.role === 'Antecedente'), undefined, 'integrante nunca inventa antecedente em ' + item.id);
  }
  useful += 1;
}

assert.deepEqual(errors, [], 'Erros no corpus fechado M04:\n' + errors.join('\n'));
assert.equal(useful, 18, '18 leituras úteis exatas');
assert.equal(abstentions, 18, '18 abstenções obrigatórias exatas');

/* === 4. NFD COM EXPLICATIVA, INTEGRANTE E ADVERBIAL === */
const nfdText = 'Cafe\u0301 quente. A menina, que canta, trabalha. Eu sei que a menina canta. Embora chovesse, a menina saiu.';
const nfdRes = vault.analyze('relativas', nfdText);
checkInvariants(nfdText, nfdRes.findings);
assert.deepEqual(Array.from(nfdRes.findings, f => f.id), ['PTBR-ORA-004', 'PTBR-ORA-005', 'PTBR-ORA-006']);

/* === 5. CORPUS MULTI-GÊNERO RODA COM INVARIANTES 100% ÍNTEGROS === */
const multi = JSON.parse(fs.readFileSync(path.join(root, 'ptbr/corpus/release-multigenero.json'), 'utf8'));
for (const doc of multi.documents) {
  const res = vault.analyze('relativas', doc.text);
  checkInvariants(doc.text, res.findings);
}

console.log('M04-CONSOLIDACAO OK: ' + useful + ' úteis / ' + abstentions + ' abstenções / 0 erradas (PTBR-ORA-001..006, ES5, UTF-16/NFD e corpus multi-gênero).');
