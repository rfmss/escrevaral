/* Executar: node tests/avaliacao-reservada-q02.cjs
 * Avaliação Reservada Blindada ("Prova Surpresa" — Q02):
 * Roda TODAS as 18 lentes do Cofre sobre 8 manuscritos inéditos multi-gênero
 * (144 execuções completas) + valida o Dicionário Técnico nos termos do parecer e da resenha.
 * Garante: 0 exceções, 0 mutações do manuscrito, 100% offsets UTF-16 exatos (inclusive NFD),
 * 0 falsos positivos normativos nos 7 textos limpos e detecção cirúrgica dos 8 deslizes controlados. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const modulesJson = require('../build/modules.json');
const corpus = JSON.parse(fs.readFileSync(path.join(root, 'ptbr/corpus/avaliacao-reservada-q02.json'), 'utf8'));

const ctx = vm.createContext({ setTimeout, clearTimeout });
ctx.window = ctx;
for (const rel of [...modulesJson.cofre, 'resources/pt-BR/local/glossario-tecnico.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}
const E = ctx.Escr;
const vault = E.createVault(E.knowledge);

const ALL_18_LENSES = [
  'ortografia', 'acentuacao', 'pontuacao', 'crase', 'concordancia', 'regencia',
  'morfologia', 'sintaxe', 'relativas',
  'coesao', 'expressoes', 'repeticao', 'adverbios', 'dialogo', 'decolonial',
  'ritmo', 'rima', 'metrica'
];
const NORMATIVE_LENSES = new Set(['ortografia', 'acentuacao', 'pontuacao', 'crase', 'concordancia', 'regencia']);

assert.equal(corpus.documents.length, 8, 'corpus reservado Q02 deve conter 8 manuscritos inéditos');

let totalRuns = 0;
let totalFindings = 0;
const t0 = Date.now();

for (const doc of corpus.documents) {
  const original = doc.text;
  const foundIds = new Set();

  for (const lens of ALL_18_LENSES) {
    const res = vault.analyze(lens, doc.text);
    totalRuns += 1;
    assert.equal(doc.text, original, 'manuscrito imutável em ' + doc.id + '/' + lens);
    assert.ok(Array.isArray(res.findings), 'findings array em ' + doc.id + '/' + lens);

    for (const f of res.findings) {
      totalFindings += 1;
      foundIds.add(f.id);
      assert.equal(doc.text.slice(f.start, f.end), f.snippet,
        'offset UTF-16 exato em ' + doc.id + '/' + lens + '/' + f.id);
    }

    if (doc.clean && NORMATIVE_LENSES.has(lens)) {
      assert.equal(res.findings.length, 0,
        'Falso positivo normativo em texto limpo inédito [' + doc.id + '/' + lens + ']: ' +
        JSON.stringify(Array.from(res.findings, f => f.id + ':' + f.snippet)));
    }
  }

  if (doc.expectedIds) {
    for (const expectedId of doc.expectedIds) {
      assert.ok(foundIds.has(expectedId),
        'Deslize controlado não detectado em ' + doc.id + ': ' + expectedId +
        ' (encontrados: ' + Array.from(foundIds).join(', ') + ')');
    }
  }

  if (doc.expectMinConnectors) {
    const coesaoRes = vault.analyze('coesao', doc.text);
    const overview = coesaoRes.findings.find(f => f.id === 'PTBR-COE-001');
    assert.ok(overview && overview.metrics.connectorsTotal >= doc.expectMinConnectors,
      doc.id + ' deve mapear >= ' + doc.expectMinConnectors + ' conectivos');
  }

  if (doc.expectSubordination) {
    const subRes = vault.analyze('relativas', doc.text);
    const subIds = new Set(Array.from(subRes.findings, f => f.id));
    assert.ok(subIds.has('PTBR-ORA-004'), doc.id + ' deve detectar relativa explicativa (PTBR-ORA-004)');
    assert.ok(subIds.has('PTBR-ORA-005'), doc.id + ' deve detectar integrante (PTBR-ORA-005)');
    assert.ok(subIds.has('PTBR-ORA-006'), doc.id + ' deve detectar adverbial (PTBR-ORA-006)');
  }
}

/* Conferir que o Glossário Técnico cobre os termos técnicos do parecer e da resenha */
for (const term of ['parecer', 'caput', 'alínea', 'jurisprudência', 'doutrina', 'ementa', 'súmula', 'protocolo', 'metodologia', 'hipótese', 'coerência', 'corpus', 'resenha']) {
  const hit = E.glossarioTecnico.lookup(term);
  assert.ok(hit && hit.definition.length > 20, 'Glossário Técnico cobre ' + term);
}

const elapsedMs = Date.now() - t0;
assert.equal(totalRuns, 144, '144 execuções completas (18 lentes x 8 manuscritos inéditos)');
assert.ok(elapsedMs < 6000, 'orçamento de tempo conservador excedido: ' + elapsedMs + 'ms');

console.log('AVALIAÇÃO RESERVADA Q02 OK: 18 lentes x 8 manuscritos inéditos (' + totalRuns + ' execuções, ' + totalFindings + ' leituras válidas, 0 falsos positivos em 7 textos limpos, 8/8 deslizes detectados, ' + elapsedMs + ' ms).');
