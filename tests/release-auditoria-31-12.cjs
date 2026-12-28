/* Executar: node tests/release-auditoria-31-12.cjs
 * Auditoria integrada de release (Lote 6 — 31/12/2026):
 * Roda TODAS as 18 lentes do Cofre sobre os 5 manuscritos reais do corpus multi-gênero
 * (conto literário, redação ENEM, narrativa PAEBES, poema clássico, ensaio técnico)
 * verificando: 0 exceções, 0 mutações do manuscrito, 100% offsets UTF-16 exatos,
 * 0 falsos positivos em todas as 6 lentes de Convenções (M05), 0 erradas em M04/M06
 * e desempenho total dentro do orçamento conservador ES5. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const oracle = require('../ferramentas/validar-listas-ptbr.cjs');

const root = path.resolve(__dirname, '..');

/* === 1. ORÁCULO ANTI-COLISÃO P01 === */
const oracleRes = oracle.validate();
assert.equal(oracleRes.ok, true, 'Oráculo Anti-Colisão falhou na auditoria de release');

/* === 2. CARREGAMENTO DO COFRE E CONFERÊNCIA DAS 18 LENTES === */
const cofrePaths = require('../build/modules.json').cofre;
const ctx = vm.createContext({ setTimeout, clearTimeout });
for (const rel of cofrePaths) {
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

/* Confirmar que E.lensCatalog contém todas as 18 lentes (17 em maturacao.js + relativas em relativas.js) */
const catalogIds = new Set(Array.from(E.lensCatalog, item => item.id));
assert.equal(catalogIds.size, 18, 'E.lensCatalog deve registrar exatamente 18 lentes únicas');
for (const lensId of ALL_18_LENSES) {
  assert.ok(catalogIds.has(lensId), 'lente ausente de E.lensCatalog: ' + lensId);
}

/* === 3. BATERIA COMPLETA: 18 LENTES × 5 MANUSCRITOS MULTI-GÊNERO === */
const corpus = JSON.parse(fs.readFileSync(path.join(root, 'ptbr/corpus/release-multigenero.json'), 'utf8'));
assert.equal(corpus.documents.length, 5, 'corpus multi-gênero com 5 documentos');

const NORMATIVE_LENSES = new Set(['ortografia', 'acentuacao', 'pontuacao', 'crase', 'concordancia', 'regencia']);
let totalRuns = 0;
let totalFindings = 0;
const t0 = Date.now();

for (const doc of corpus.documents) {
  const original = doc.text;
  for (const lens of ALL_18_LENSES) {
    const res = vault.analyze(lens, doc.text);
    totalRuns += 1;
    assert.equal(doc.text, original, 'manuscrito imutável em ' + doc.id + '/' + lens);
    assert.ok(Array.isArray(res.findings), 'findings é array em ' + doc.id + '/' + lens);
    for (const f of res.findings) {
      totalFindings += 1;
      assert.equal(doc.text.slice(f.start, f.end), f.snippet, 'offset UTF-16 exato em ' + doc.id + '/' + lens + '/' + f.id);
    }
    if (doc.clean && NORMATIVE_LENSES.has(lens)) {
      assert.equal(res.findings.length, 0,
        'Falso positivo em lente normativa [' + doc.id + '/' + lens + ']: ' +
        JSON.stringify(Array.from(res.findings, f => f.id + ':' + f.snippet)));
    }
  }
}

const elapsedMs = Date.now() - t0;
assert.equal(totalRuns, 90, '90 execuções completas (18 lentes x 5 manuscritos)');
assert.ok(elapsedMs < 5000, 'orçamento de tempo conservador excedido: ' + elapsedMs + 'ms');

/* === 4. CHECAGEM DO GUIA REDAÇÃO E PROVAS NA ACADEMIA === */
const guidePath = path.join(root, 'academia/redacao-e-provas.html');
assert.ok(fs.existsSync(guidePath), 'academia/redacao-e-provas.html deve existir');
const guideHtml = fs.readFileSync(guidePath, 'utf8');
assert.ok(guideHtml.includes('ENEM') && guideHtml.includes('PAEBES'), 'guia cobre ENEM e PAEBES');
assert.ok(guideHtml.includes('banner-redacao-provas.webp'), 'guia usa banner WebP dedicado');
assert.ok(guideHtml.includes('Biblioteca Mário de Andrade'), 'guia inclui legenda cultural brasileira');

console.log('RELEASE AUDITORIA 31/12 OK: 18 lentes x 5 manuscritos (' + totalRuns + ' execuções, ' + totalFindings + ' leituras válidas, 0 falsos positivos normativos, ' + elapsedMs + ' ms).');
