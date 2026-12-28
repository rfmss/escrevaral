/* Executar: node tests/m06-coesao.cjs
 * Validação dirigida do Lote 4 (M06 v1 / P08 — Lente Coesão e conectivos):
 * - ES5 estrito de resources/pt-BR/local/coesao.js e packages/cofre/src/lentes/coesao.js
 * - Inventário >= 120 operadores em 9 famílias
 * - PTBR-COE-001..005 (panorama, interparágrafos, repetição, queísmo, mapa longest-match)
 * - Guardas anti-falso-positivo (segundo ordinal, caso substantivo, diálogos, poesia)
 * - UTF-16/NFD, manuscrito imutável e comportamento sobre o corpus multi-gênero. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const acorn = require('acorn');

const root = path.resolve(__dirname, '..');

/* === 1. ES5 ESTRITO === */
for (const rel of ['resources/pt-BR/local/coesao.js', 'packages/cofre/src/lentes/coesao.js']) {
  acorn.parse(fs.readFileSync(path.join(root, rel), 'utf8'), { ecmaVersion: 5 });
}

/* === 2. CARREGAMENTO DO COFRE PURO === */
const cofrePaths = require('../build/modules.json').cofre;
const ctx = vm.createContext({ setTimeout, clearTimeout });
for (const rel of cofrePaths) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}
const E = ctx.Escr;
const vault = E.createVault(E.knowledge);

assert.ok(E.cohesionData.entries.length >= 120, 'inventário deve ter >= 120 operadores');
assert.equal(Object.keys(E.cohesionData.families).length, 9, '9 famílias semânticas explícitas');

function runCoesao(text) {
  const before = text;
  const res = vault.analyze('coesao', text);
  assert.equal(text, before, 'manuscrito imutável');
  for (const f of res.findings) {
    assert.equal(text.slice(f.start, f.end), f.snippet, 'offset UTF-16 exato em ' + f.id + ': ' + JSON.stringify(f.snippet));
  }
  return res.findings;
}

/* === 3. REDAÇÃO ENEM LIMPA DO CORPUS MULTI-GÊNERO === */
const corpus = JSON.parse(fs.readFileSync(path.join(root, 'ptbr/corpus/release-multigenero.json'), 'utf8'));
const enemDoc = corpus.documents.find(d => d.id === 'redacao-enem');
const enemHits = runCoesao(enemDoc.text);

const pano = enemHits.find(f => f.id === 'PTBR-COE-001');
assert.ok(pano, 'panorama PTBR-COE-001 emitido');
assert.equal(pano.metrics.paragraphs, 4, '4 parágrafos na redação ENEM');
assert.ok(pano.metrics.estimatedLines >= 20 && pano.metrics.estimatedLines <= 38, 'estimativa realista de linhas ENEM');
assert.ok(pano.metrics.connectorsTotal >= 8, 'detecta múltiplos operadores na redação ENEM');
assert.ok(pano.metrics.familiesUsed >= 4, 'detecta variedade de famílias lógicas');
assert.deepEqual(
  Array.from(pano.metrics.interParagraphOpeners, o => o.term),
  ['em primeiro plano', 'ademais', 'diante disso'],
  'mapeia operadores interparágrafos reais dos parágrafos 2, 3 e 4'
);
assert.equal(enemHits.filter(f => f.id === 'PTBR-COE-002').length, 0, 'redação ENEM bem conectada não recebe aviso PTBR-COE-002');
assert.equal(enemHits.filter(f => f.id === 'PTBR-COE-004').length, 0, 'redação ENEM limpa sem queísmo');

/* === 4. PTBR-COE-002: PARÁGRAFO SEM OPERADOR EM PROSA DISSERTATIVA === */
const dissertSemElo = [
  'A formação leitora nas escolas públicas brasileiras enfrenta desafios estruturais há décadas. Bibliotecas fechadas e acervos reduzidos afastam jovens da leitura autônoma e comprometem o domínio da escrita.',
  'O orçamento municipal muitas vezes prioriza obras imediatas sem manter verba contínua para livros novos. Professores acumulam jornadas longas e raramente encontram tempo disponível para mediar clubes de leitura.',
  'As famílias também sofrem com a falta de espaços gratuitos nos bairros mais afastados. Quando o livro não circula no cotidiano comunitário, o hábito de ler perde força antes mesmo do ensino médio.'
].join('\n\n');
const semEloHits = runCoesao(dissertSemElo);
const coe002 = semEloHits.filter(f => f.id === 'PTBR-COE-002');
assert.equal(coe002.length, 2, 'sinaliza parágrafos 2 e 3 sem operador interparágrafo explícito');
assert.deepEqual(Array.from(coe002, f => f.metrics.paragraph), [2, 3]);

/* Conto literário e poema clássico NÃO recebem PTBR-COE-002 */
const contoDoc = corpus.documents.find(d => d.id === 'conto-literario');
const poemaDoc = corpus.documents.find(d => d.id === 'poema-classico');
assert.equal(runCoesao(contoDoc.text).filter(f => f.id === 'PTBR-COE-002').length, 0, 'conto com diálogos não recebe aviso interparágrafo');
assert.equal(runCoesao(poemaDoc.text).filter(f => f.id === 'PTBR-COE-002').length, 0, 'poema versificado não recebe aviso interparágrafo');

/* === 5. PTBR-COE-003: REPETIÇÃO DE CONECTIVO (MESMO PARÁGRAFO E 3 CONSECUTIVOS) === */
const repPara = 'Portanto, a leitura transforma a escola. A medida avança e, portanto, reduz desigualdades.';
const repParaHits = runCoesao(repPara).filter(f => f.id === 'PTBR-COE-003');
assert.equal(repParaHits.length, 1, 'detecta repetição do mesmo conectivo no parágrafo');
assert.equal(repParaHits[0].metrics.term, 'portanto');

const rep3 = [
  'Além disso, o acervo cresceu muito no último ano.',
  'Além disso, a oficina recebeu novos participantes.',
  'Além disso, o caderno ficou completo para revisão.'
].join('\n\n');
const rep3Hits = runCoesao(rep3).filter(f => f.id === 'PTBR-COE-003');
assert.equal(rep3Hits.length, 1, 'detecta repetição do mesmo conectivo em 3 parágrafos consecutivos');
assert.equal(rep3Hits[0].metrics.consecutiveParagraphs, 3);

/* === 6. PTBR-COE-004: QUEÍSMO (3+ "que" NA FRASE, ABSTENÇÃO EM 2 "que" E DIÁLOGO) === */
const queismoText = 'O autor disse que o livro que chegou na sala que visitamos ontem mudou tudo.\n\nA carta que escrevi diz que voltarei.\n\n— Eu acho que o menino que disse que vinha já saiu.';
const queHits = runCoesao(queismoText).filter(f => f.id === 'PTBR-COE-004');
assert.equal(queHits.length, 1, 'detecta queísmo somente na frase narrativa com >= 3 que');
assert.equal(queHits[0].metrics.count, 3);

/* === 7. PARÁGRAFO LONGO DE PERÍODO ÚNICO E BLOCO ÚNICO (PTBR-COE-001) === */
const singleLong = 'A escola pública brasileira precisa garantir que estudantes de todas as regiões tenham acesso regular a bibliotecas comunitárias bem equipadas com livros contemporâneos e clássicos além de mediadores qualificados que acompanhem projetos contínuos de escrita criativa e leitura crítica ao longo de todo o ano letivo sem interrupções administrativas.';
const longPano = runCoesao(singleLong).find(f => f.id === 'PTBR-COE-001');
assert.deepEqual(Array.from(longPano.metrics.singleSentenceLongParagraphs), [1], 'identifica parágrafo longo de período único (>= 45 palavras)');

/* === 8. LONGEST MATCH, GUARDAS HOMÓGRAFAS E NFD === */
const guardText = 'Trabalhamos a fim de que o segundo livro esclareça esse caso; até logo, tipo assim, Ale\u0301m disso tudo avançou.';
const guardHits = runCoesao(guardText).filter(f => f.id === 'PTBR-COE-005');
const guardTerms = Array.from(guardHits, f => f.metrics.canonical);
assert.deepEqual(guardTerms, ['a fim de que', 'além disso'], 'longest match (a fim de que), NFD (além disso) e abstenção em segundo/caso/logo/assim');

/* === 9. TODOS OS 5 MANUSCRITOS DO CORPUS RODAM SEM EXCEÇÃO === */
for (const doc of corpus.documents) {
  const hits = runCoesao(doc.text);
  assert.ok(hits.some(f => f.id === 'PTBR-COE-001'), 'panorama gerado para ' + doc.id);
}

console.log('M06-LOTE4 OK: Coesão (' + E.cohesionData.entries.length + ' operadores em 9 famílias), PTBR-COE-001..005, guardas literárias/homógrafas, NFD e corpus multi-gênero verificados.');
