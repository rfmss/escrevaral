/* Executar: node tests/m05-pontuacao.cjs
 * Validação dirigida do Lote 2 (M05 — Pontuação editorial PTBR-PON-001..007
 * e vírgula sujeito-predicado via M03 PTBR-PON-008).
 * Verifica positivos, bateria pesada de abstenções obrigatórias, UTF-16/NFD,
 * manuscrito imutável, ES5 estrito e corpus multi-gênero limpo. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const acorn = require('acorn');

const root = path.resolve(__dirname, '..');

/* === 1. VERIFICAÇÃO ES5 ESTRITO DO NOVO MÓDULO === */
const modSrc = fs.readFileSync(path.join(root, 'packages/cofre/src/lentes/pontuacao-editorial.js'), 'utf8');
acorn.parse(modSrc, { ecmaVersion: 5 });

/* === 2. CARREGAMENTO DO COFRE PURO === */
const cofrePaths = require('../build/modules.json').cofre;
const ctx = vm.createContext({ setTimeout, clearTimeout });
for (const rel of cofrePaths) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel });
}
const vault = ctx.Escr.createVault(ctx.Escr.knowledge);

function analyzePont(text) {
  const res = vault.analyze('pontuacao', text);
  for (const f of res.findings) {
    assert.equal(text.slice(f.start, f.end), f.snippet, 'offset UTF-16 exato em ' + f.id + ': ' + JSON.stringify(f.snippet));
  }
  return res.findings;
}

function idsOf(findings) {
  return Array.from(findings, f => f.id);
}

/* === 3. REGRESSÃO PTBR-PON-001 E 002 === */
assert.deepEqual(idsOf(analyzePont('A rua excessão,, que é ao longo do tempo.')), ['PTBR-PON-001']);
assert.deepEqual(idsOf(analyzePont('Primeira parte;; segunda parte.')), ['PTBR-PON-002']);

/* === 4. PTBR-PON-003: ESPAÇO ANTES DE PONTUAÇÃO === */
const p03 = analyzePont('Casa , jardim . Atenção : confira ; urgente !');
assert.equal(p03.filter(f => f.id === 'PTBR-PON-003').length, 5, 'detecta os 5 espaços antes de pontuação');
assert.deepEqual(Array.from(p03, f => f.snippet), [' ,', ' .', ' :', ' ;', ' !']);

const p03Quote = analyzePont('Como disse o autor: “texto” , depois seguiu.');
assert.deepEqual(idsOf(p03Quote), ['PTBR-PON-003']);
assert.equal(p03Quote[0].snippet, ' ,');

/* Abstenções obrigatórias de PTBR-PON-003 */
const p03Traps = [
  'Como disse o autor: “texto longo sem espaço antes da vírgula”, depois seguiu.',
  'Ele parou ... e pensou em silêncio.',
  'O valor foi de .5 metros.',
  'Uma anotação amistosa :) no caderno.',
  '— Diálogo com travessão normal.'
].join('\n');
assert.equal(analyzePont(p03Traps).length, 0, '0 falsos positivos em armadilhas de PTBR-PON-003');

/* === 5. PTBR-PON-004: SINAL COLADO À PALAVRA SEGUINTE === */
const p04 = analyzePont('casa,jardim;esperou:nota?Sim!Agora terminou.Depois saiu.');
const p04Hits = p04.filter(f => f.id === 'PTBR-PON-004');
assert.equal(p04Hits.length, 6, 'detecta os 6 sinais colados sem espaço');
assert.deepEqual(Array.from(p04Hits, f => f.snippet), [',jardim', ';esperou', ':nota', '?Sim', '!Agora', '.Depois']);

/* Abstenções obrigatórias de PTBR-PON-004 */
const p04Traps = [
  'A média ficou em 3,14 e 0,5 às 14:30 na versão 1.0 do programa.',
  'Abra index.html ou acesse exemplo.com.br para ver o manual.',
  'Os E.U.A. e o século III a.C. aparecem no texto, p.ex. na nota.',
  'O Dr.Silva e a Prof.Ana revisaram a lista.',
  '...então ela abriu a janela.',
  'Veja https://example.org/a,b;c e o trecho `a,b;c:d`.'
].join('\n');
assert.equal(analyzePont(p04Traps).length, 0, '0 falsos positivos em armadilhas de PTBR-PON-004');

/* === 6. PTBR-PON-005: ESPAÇOS MÚLTIPLOS INTERNOS === */
const p05 = analyzePont('A casa  antiga   brilha.');
assert.deepEqual(idsOf(p05), ['PTBR-PON-005', 'PTBR-PON-005']);
assert.deepEqual(Array.from(p05, f => f.snippet), ['  ', '   ']);

const p05Traps = [
  '    Indentação no início da linha é permitida.',
  'Coluna A  |  Coluna B',
  'Coluna A\t  Coluna B',
  'Ele citou “uma frase bem longa protegida por aspas”, depois sorriu.'
].join('\n');
assert.equal(analyzePont(p05Traps).length, 0, '0 falsos positivos em armadilhas de PTBR-PON-005');

/* === 7. PTBR-PON-006: PARÊNTESES E COLCHETES DESBALANCEADOS === */
assert.deepEqual(idsOf(analyzePont('Texto com (parêntese aberto sem fechar.')), ['PTBR-PON-006']);
assert.deepEqual(idsOf(analyzePont('Texto com parêntese fechado) sem abrir.')), ['PTBR-PON-006']);
assert.deepEqual(idsOf(analyzePont('Texto com [colchete aberto sem fechar.')), ['PTBR-PON-006']);
assert.deepEqual(idsOf(analyzePont('Texto com colchete fechado] sem abrir.')), ['PTBR-PON-006']);

const p06Traps = [
  'Texto com (parêntese equilibrado) e [Refrão] fechado.',
  '1) Primeiro item da prova.\n2) Segundo item.\na) Alternativa a.\nb) Alternativa b.',
  'Em código `(aberto` e `[aberto` ficam protegidos.',
  'Em citação “texto (aberto” fica protegido.'
].join('\n\n');
assert.equal(analyzePont(p06Traps).length, 0, '0 falsos positivos em armadilhas de PTBR-PON-006');

/* === 8. PTBR-PON-007: ASPAS ABERTAS SEM FECHO NO PARÁGRAFO === */
assert.deepEqual(idsOf(analyzePont('Ele disse: “uma frase sem fechar.')), ['PTBR-PON-007']);
assert.deepEqual(idsOf(analyzePont('Ele disse: "outra frase sem fechar.')), ['PTBR-PON-007']);
assert.deepEqual(idsOf(analyzePont('Ele disse: «mais uma sem fechar.')), ['PTBR-PON-007']);
assert.deepEqual(idsOf(analyzePont('Texto com fecho” sem abertura.')), ['PTBR-PON-007']);

const p07Traps = [
  'Ele disse: “tudo fechado” e "tudo certo" e «também fechado».',
  'Um copo d\'água e a igreja de Sant’Ana na praça.',
  'A tela de 12" funciona sem ruído.',
  '“Primeiro parágrafo de uma citação longa que continua.\n\n“Segundo parágrafo que retoma e fecha com clareza.”',
  'Em código `"aberto` e ```\n“aberto\n``` permanecem protegidos.'
].join('\n\n');
assert.equal(analyzePont(p07Traps).length, 0, '0 falsos positivos em armadilhas de PTBR-PON-007');

/* === 9. PTBR-PON-008: VÍRGULA SUJEITO-PREDICADO VIA M03 (POSITIVOS) === */
const p08Positives = [
  'O menino atento, leu o livro.',
  'A menina, escreveu a carta.',
  'O livro antigo, caiu.',
  'A casa antiga, está silenciosa.',
  'A carta longa, foi escrita pela escritora.',
  'A menina e o menino, leram o livro.',
  'O menino, não leu a carta.',
  'Eu, escrevi a carta.',
  'O menino, está lendo o livro.'
];
for (const sentence of p08Positives) {
  const hits = analyzePont(sentence).filter(f => f.id === 'PTBR-PON-008');
  assert.equal(hits.length, 1, 'esperava PTBR-PON-008 em: ' + sentence);
  assert.equal(hits[0].snippet, ',', 'span exato na vírgula em: ' + sentence);
}

/* === 10. PTBR-PON-008: ABSTENÇÕES OBRIGATÓRIAS (0 FALSO POSITIVO) === */
const p08Negatives = [
  /* Vocativos */
  'Maria, escreveu a carta.',
  'Pedro, escute o compasso.',
  'Meu amigo, leia este livro.',
  'Você, leu a carta.',
  'Querida mãe, escrevi hoje.',
  /* Aposto / predicativo intercalado (2 vírgulas) */
  'O autor, cansado, escreveu a carta.',
  'O velho relojoeiro, cansado da semana inteira, acendeu a lâmpada.',
  'O menino, leitor atento, leu o livro.',
  /* Adjuntos adverbiais antepostos */
  'Ontem, o menino leu o livro.',
  'Na sala, a menina escreveu a carta.',
  'Naquela tarde de sábado, Marina encontrou uma caixa.',
  'De manhã, o pássaro cantou.',
  'Silenciosamente, ela fechou a porta.',
  /* Predicativos antepostos */
  'Curiosa, ela chamou o irmão.',
  'Cansada, a escritora parou.',
  /* Orações reduzidas, subordinadas e coordenação */
  'Chegando cedo, o aluno estudou.',
  'Ao abrir a janela, o vento entrou.',
  'Embora chovesse, o menino saiu.',
  'A menina leu o livro, e o menino escreveu a carta.',
  /* Diálogo, citação e pergunta */
  '— O menino, leu o livro.',
  '“O menino, leu o livro.”',
  'O menino, leu o livro?'
];
for (const sentence of p08Negatives) {
  const hits = analyzePont(sentence);
  assert.equal(hits.length, 0, 'falso positivo em abstenção obrigatória: ' + sentence + ' -> ' + JSON.stringify(Array.from(hits, f => f.id + ':' + f.snippet)));
}

/* === 11. OFFSETS UTF-16 COM NFD ANTERIOR E MANUSCRITO IMUTÁVEL === */
const nfdSentence = 'Cafe\u0301 quente.\nO menino, escreveu a carta.';
const nfdBefore = nfdSentence;
const nfdHits = analyzePont(nfdSentence);
assert.equal(nfdSentence, nfdBefore, 'manuscrito imutável');
assert.deepEqual(idsOf(nfdHits), ['PTBR-PON-008']);
assert.equal(nfdHits[0].start, nfdSentence.indexOf(','));

/* === 12. CORPUS MULTI-GÊNERO LIMPO (5 MANUSCRITOS = 0 FALSOS POSITIVOS) === */
const corpus = JSON.parse(fs.readFileSync(path.join(root, 'ptbr/corpus/release-multigenero.json'), 'utf8'));
for (const doc of corpus.documents) {
  const hits = analyzePont(doc.text);
  assert.equal(hits.length, 0, '0 falsos positivos de pontuação no corpus limpo [' + doc.id + ']: ' + JSON.stringify(Array.from(hits, f => f.id + ':' + f.snippet)));
}

console.log('M05-LOTE2 OK: PTBR-PON-001..008 validados (9 positivos sujeito-verbo, ' + p08Negatives.length + ' abstenções sintáticas, 5 manuscritos multi-gênero limpos, ES5 e UTF-16/NFD).');
