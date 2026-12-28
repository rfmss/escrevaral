/* Executar: node tests/m05-ortografia-acentuacao.cjs
 * Validação dirigida do Lote 1 (M05 — Ortografia, pré-AO 1990 e Acentuação).
 * Roda o Oráculo Anti-Colisão P01/PortiLexicon/OWN-PT, valida positivos,
 * abstenções obrigatórias (pares mínimos, homógrafos verbais, maiúsculas,
 * regiões protegidas), offsets UTF-16/NFD, modo incremental e corpus multi-gênero. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const oracle = require('../ferramentas/validar-listas-ptbr.cjs');

const root = path.resolve(__dirname, '..');

/* === 1. ORÁCULO ANTI-COLISÃO (TRAVA PERMANENTE NO CI) === */
const oracleRes = oracle.validate();
assert.equal(oracleRes.ok, true, 'Oráculo Anti-Colisão falhou:\n' + oracleRes.errors.join('\n'));
assert.ok(oracleRes.countsByRule['PTBR-ORT-001'] >= 140, 'PTBR-ORT-001 deve ter >= 140 grafias curadas');
assert.ok(oracleRes.countsByRule['PTBR-ORT-002'] >= 100, 'PTBR-ORT-002 (pré-AO 1990) deve ter >= 100 grafias curadas');
assert.ok(oracleRes.countsByRule['PTBR-ACE-001'] >= 300, 'PTBR-ACE-001 deve ter >= 300 formas sem acento livres de homografia');

/* === 2. CARREGAMENTO DO COFRE PURO === */
const cofrePaths = require('../build/modules.json').cofre;
const ctx = vm.createContext({ setTimeout, clearTimeout });
for (const rel of cofrePaths) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}
const vault = ctx.Escr.createVault(ctx.Escr.knowledge);

function assertOffsets(text, findings) {
  for (const f of findings) {
    assert.equal(text.slice(f.start, f.end), f.snippet, 'offset UTF-16 exato para ' + f.snippet);
  }
}

/* === 3. POSITIVOS: ORTOGRAFIA INEQUÍVOCA (PTBR-ORT-001) === */
const ortSample = 'Sem excessão, apartir de hoje ele quer reinvindicar um projeto beneficiente, paralizar a burucracia e garantir coezão para os cidadões sem impecilho.';
const ortSnapshot = ortSample;
const ortRes = vault.analyze('ortografia', ortSample);
assert.equal(ortSample, ortSnapshot, 'manuscrito imutável');
assert.equal(ortRes.processing.mode, 'incremental-lexical', 'modo incremental-lexical preservado em ortografia');
assertOffsets(ortSample, ortRes.findings);

const ortMap = new Map(ortRes.findings.map(f => [f.snippet, { id: f.id, ref: f.reference }]));
for (const [wrong, right] of [
  ['excessão', 'exceção'],
  ['apartir', 'a partir'],
  ['reinvindicar', 'reivindicar'],
  ['beneficiente', 'beneficente'],
  ['paralizar', 'paralisar'],
  ['burucracia', 'burocracia'],
  ['coezão', 'coesão'],
  ['cidadões', 'cidadãos'],
  ['impecilho', 'empecilho']
]) {
  assert.deepEqual(ortMap.get(wrong), { id: 'PTBR-ORT-001', ref: right }, 'esperava PTBR-ORT-001 para ' + wrong);
}

/* === 4. POSITIVOS: PRÉ-ACORDO ORTOGRÁFICO DE 1990 (PTBR-ORT-002) === */
const aoSample = 'A idéia surgiu na assembléia: um vôo tranqüilo e freqüente, sem infra-estrutura precária no dia-a-dia, nem auto-escola sem pára-quedas; eles crêem nisso e ele pára para ouvir.';
const aoRes = vault.analyze('ortografia', aoSample);
assertOffsets(aoSample, aoRes.findings);
const aoMap = new Map(aoRes.findings.map(f => [f.snippet, { id: f.id, ref: f.reference }]));
for (const [oldForm, newForm] of [
  ['idéia', 'ideia'],
  ['assembléia', 'assembleia'],
  ['vôo', 'voo'],
  ['tranqüilo', 'tranquilo'],
  ['freqüente', 'frequente'],
  ['infra-estrutura', 'infraestrutura'],
  ['dia-a-dia', 'dia a dia'],
  ['auto-escola', 'autoescola'],
  ['pára-quedas', 'paraquedas'],
  ['crêem', 'creem'],
  ['pára', 'para']
]) {
  assert.deepEqual(aoMap.get(oldForm), { id: 'PTBR-ORT-002', ref: newForm }, 'esperava PTBR-ORT-002 para ' + oldForm);
}

/* === 5. POSITIVOS: ACENTUAÇÃO LIVRE DE HOMOGRAFIA (PTBR-ACE-001) === */
const aceSample = 'Eu nao sei se voce tambem notou: entao a educacao e a redacao exigem repertorio, memoria, saude, paciencia e decisao possivel, sem prejuizo para a familia nem para o onibus.';
const aceRes = vault.analyze('acentuacao', aceSample);
assert.equal(aceRes.processing.mode, 'incremental-lexical', 'modo incremental-lexical preservado em acentuacao');
assertOffsets(aceSample, aceRes.findings);
const aceMap = new Map(aceRes.findings.map(f => [f.snippet, { id: f.id, ref: f.reference }]));
for (const [plain, accented] of [
  ['nao', 'não'],
  ['voce', 'você'],
  ['tambem', 'também'],
  ['entao', 'então'],
  ['educacao', 'educação'],
  ['redacao', 'redação'],
  ['repertorio', 'repertório'],
  ['memoria', 'memória'],
  ['saude', 'saúde'],
  ['paciencia', 'paciência'],
  ['decisao', 'decisão'],
  ['possivel', 'possível'],
  ['prejuizo', 'prejuízo'],
  ['familia', 'família'],
  ['onibus', 'ônibus']
]) {
  assert.deepEqual(aceMap.get(plain), { id: 'PTBR-ACE-001', ref: accented }, 'esperava PTBR-ACE-001 para ' + plain);
}

/* === 6. ABSTENÇÃO OBRIGATÓRIA: PARES MÍNIMOS, HOMÓGRAFOS VERBAIS, MAIÚSCULAS E PROTEÇÃO === */
const traps = [
  'Esta casa está aberta e ele pode, mas ontem não pôde.',
  'Os pais amam o país e ele sabia que o sabiá cantava até tarde.',
  'Eu publico o livro e ela duvida da dúvida enquanto ele musica a música.',
  'Ela critica a crítica, pratica a prática e fabrica na fábrica sem medo.',
  'Que eles contem a história e provem o argumento para porem os cadernos na mesa.',
  'Ela advinha da serra quando tu ferias o dedo; o agente foi ao concerto.',
  'Eles mantem ou mantêm? Fica fora da lista cega para não sugerir singular no plural.',
  'Excessão, Idéia e Nao em maiúscula inicial permanecem em silêncio conservador.',
  'Dentro de citação: “excessão, idéia e nao tambem” e "concerteza e voçê".',
  'Dentro de código `apartir` e ```\nparalizar\ntambem\n``` e URL https://example.org/voce/excessao.'
].join('\n');

const trapOrt = vault.analyze('ortografia', traps);
const trapAce = vault.analyze('acentuacao', traps);
assert.equal(trapOrt.findings.length, 0, 'zero falsos positivos em ortografia nas armadilhas: ' + JSON.stringify(trapOrt.findings.map(f => f.snippet)));
assert.equal(trapAce.findings.length, 0, 'zero falsos positivos em acentuacao nas armadilhas: ' + JSON.stringify(trapAce.findings.map(f => f.snippet)));

/* === 7. OFFSETS UTF-16 EXATOS COM SEQUÊNCIA NFD NO TEXTO === */
const nfdText = 'Cafe\u0301 nao tem excessão nem idéia.';
const nfdOrt = vault.analyze('ortografia', nfdText);
const nfdAce = vault.analyze('acentuacao', nfdText);
assertOffsets(nfdText, nfdOrt.findings);
assertOffsets(nfdText, nfdAce.findings);
assert.deepEqual(Array.from(nfdOrt.findings, f => f.snippet), ['excessão', 'idéia']);
assert.deepEqual(Array.from(nfdAce.findings, f => f.snippet), ['nao']);

/* === 8. CORPUS MULTI-GÊNERO LIMPO === */
const corpus = JSON.parse(fs.readFileSync(path.join(root, 'ptbr/corpus/release-multigenero.json'), 'utf8'));
assert.equal(corpus.documents.length, 5, 'corpus multi-gênero possui 5 manuscritos');
for (const doc of corpus.documents) {
  assert.equal(vault.analyze('ortografia', doc.text).findings.length, 0, '0 falsos positivos ortografia em ' + doc.id);
  assert.equal(vault.analyze('acentuacao', doc.text).findings.length, 0, '0 falsos positivos acentuacao em ' + doc.id);
}

console.log('M05-LOTE1 OK: Oráculo P01 (' + oracleRes.stats.totalValid + ' formas), ORT-001=' + oracleRes.countsByRule['PTBR-ORT-001'] + ', ORT-002=' + oracleRes.countsByRule['PTBR-ORT-002'] + ', ACE-001=' + oracleRes.countsByRule['PTBR-ACE-001'] + ', 0 falsos positivos.');
