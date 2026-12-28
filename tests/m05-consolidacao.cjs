/* Executar: node tests/m05-consolidacao.cjs
 * Validação dirigida do Lote 3 (fechamento de M05 / P07 — Convenções v1):
 * - Crase proibitiva ampliada (PTBR-CRA-001..006)
 * - Concordância ampliada com PortiLexicon e ponte P01 (PTBR-CON-001..005)
 * - Regência clássica (PTBR-REG-001..004), 4 Porquês (PTBR-PRQ-001..003)
 *   e Espelho de Registro/Pronomes (PTBR-PRN-001..002)
 * - ES5 estrito, UTF-16/NFD, manuscrito imutável e 0 falsos positivos no corpus multi-gênero. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const acorn = require('acorn');

const root = path.resolve(__dirname, '..');

/* === 1. ES5 ESTRITO NOS MÓDULOS DE M05 === */
for (const rel of [
  'packages/cofre/src/lentes/concordancia-crase.js',
  'packages/cofre/src/lentes/regencia-registro.js',
  'resources/pt-BR/local/maturacao.js'
]) {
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

function runLens(lens, text) {
  const before = text;
  const res = vault.analyze(lens, text);
  assert.equal(text, before, 'manuscrito imutável em ' + lens);
  for (const f of res.findings) {
    assert.equal(text.slice(f.start, f.end), f.snippet, 'offset UTF-16 exato em ' + f.id + ': ' + JSON.stringify(f.snippet));
  }
  return res.findings;
}

/* === 3. CRASE PROIBITIVA AMPLIADA (PTBR-CRA-001..006) === */
const craText = [
  'Começou à partir de hoje e voltou à pé para entregar à ela.',
  'O texto se dirige à pessoas e à ideias novas.',
  'Ficaram frente à frente, trabalhando dia à dia e passo à passo.',
  'Não contou à ninguém nem deu atenção à esta proposta nem à uma casa antiga.'
].join('\n');
const craHits = runLens('crase', craText);
const craIds = new Set(Array.from(craHits, f => f.id));
for (const expectedId of ['PTBR-CRA-001', 'PTBR-CRA-002', 'PTBR-CRA-003', 'PTBR-CRA-004', 'PTBR-CRA-005', 'PTBR-CRA-006']) {
  assert.ok(craIds.has(expectedId), 'esperava ' + expectedId + ' em crase');
}
assert.ok(craHits.some(f => f.id === 'PTBR-CRA-005' && f.snippet === 'frente à frente' && f.reference === 'frente a frente'));
assert.ok(craHits.some(f => f.id === 'PTBR-CRA-004' && f.snippet === 'à pessoas'));
assert.ok(craHits.some(f => f.id === 'PTBR-CRA-006' && f.snippet === 'à ninguém'));

/* Abstenções obrigatórias de crase */
const craTraps = [
  'A reunião começou à uma hora e seguiu até às duas.',
  'Chegou à uma da tarde e voltou às vezes para visitar à Maria.',
  'Estavam frente a frente, dia a dia, passo a passo.',
  '— Voltei à pé para contar à ele — disse o personagem.',
  'Em citação: “frente à frente e à ninguém”.'
].join('\n');
assert.equal(runLens('crase', craTraps).length, 0, '0 falsos positivos nas armadilhas de crase');

/* === 4. CONCORDÂNCIA AMPLIADA + PONTE P01 (PTBR-CON-001..005) === */
const conText = [
  'Houveram muitos desafios na escola.',
  'Observa-se que haviam políticas públicas pendentes, pois existe barreiras antigas.',
  'Dizem que fazem dois anos que o projeto começou.',
  'Devem haver soluções novas e deve existir caminhos claros.'
].join('\n');
const conHits = runLens('concordancia', conText);
assert.ok(conHits.some(f => f.id === 'PTBR-CON-001' && f.snippet === 'Houveram' && f.reference === 'houve'));
assert.ok(conHits.some(f => f.id === 'PTBR-CON-001' && f.snippet === 'haviam' && f.reference === 'havia'));
assert.ok(conHits.some(f => f.id === 'PTBR-CON-002' && f.snippet === 'existe' && f.reference === 'existem'));
assert.ok(conHits.some(f => f.id === 'PTBR-CON-005' && f.snippet === 'fazem' && f.reference === 'faz'));
assert.ok(conHits.some(f => f.id === 'PTBR-CON-003' && f.snippet === 'Devem haver' && f.reference === 'deve haver'));
assert.ok(conHits.some(f => f.id === 'PTBR-CON-004' && f.snippet === 'deve existir' && f.reference === 'devem existir'));

/* Prova da ponte P01 aquecida (substantivo plural fora de D.pluralNouns) */
E.getLexicoP01 = function () {
  return {
    peekPos: function (w) {
      if (w === 'violinos') { return { classes: ['substantivo'], lemma: 'violino', definition: 'instrumento' }; }
      if (w === 'ônibus') { return { classes: ['substantivo'], lemma: 'ônibus', definition: 'veículo' }; }
      return null;
    }
  };
};
const conP01 = runLens('concordancia', 'Houveram violinos na sala.');
assert.equal(conP01.length, 1, 'concordância usa ponte P01 aquecida para substantivo plural');
assert.equal(conP01[0].reference, 'houve');
/* Invariável em -s (lemma === word) não vira plural artificial via P01 */
assert.equal(runLens('concordancia', 'Existe ônibus na avenida.').length, 0, 'invariável em -s (ônibus) não gera falso positivo via P01');
delete E.getLexicoP01;

/* Abstenções obrigatórias de concordância */
const conTraps = [
  'Houve muitos desafios e existem soluções claras.',
  'Faz dois anos que a oficina abriu.',
  'Eles houveram por bem encerrar a sessão.',
  '— Houveram problemas lá fora — contou o vizinho.',
  'Na citação: “haviam motivos antigos”.'
].join('\n');
assert.equal(runLens('concordancia', conTraps).length, 0, '0 falsos positivos nas armadilhas de concordância');

/* === 5. REGÊNCIA CLÁSSICA, PORQUÊS E REGISTRO (LENTE regencia) === */
const regPositives = [
  'Eu prefiro ler livros do que ver televisão.',
  'Essa medida implica em atrasos no projeto.',
  'Ontem assistimos o filme na sala cheia.',
  'Todos devem obedecer as leis e desobedecer o medo.',
  'Você saiu cedo por que? Ninguém entendeu o porque da pressa.',
  'Porquê você faltou à aula? Não fui, porquê choveu forte.'
].join('\n');
const regHits = runLens('regencia', regPositives);
const regIds = new Set(Array.from(regHits, f => f.id));
for (const expectedId of ['PTBR-REG-001', 'PTBR-REG-002', 'PTBR-REG-003', 'PTBR-REG-004', 'PTBR-PRQ-001', 'PTBR-PRQ-002', 'PTBR-PRQ-003']) {
  assert.ok(regIds.has(expectedId), 'esperava ' + expectedId + ' em regencia');
}

/* Espelho de registro (fora de diálogo e citação): severidade obrigatoriamente 'informação' */
const registroText = [
  'Me disse toda a verdade na reunião.',
  'Se observa uma desigualdade persistente.',
  'O estudante chegou na escola atrasado e namorava com a vizinha.',
  'Ele foi pra casa, tá tudo pronto, né, tipo assim.'
].join('\n');
const registroHits = runLens('regencia', registroText);
assert.ok(registroHits.some(f => f.id === 'PTBR-PRN-001' && f.snippet === 'Me disse'));
assert.ok(registroHits.some(f => f.id === 'PTBR-PRN-001' && f.snippet === 'Se observa'));
assert.ok(registroHits.some(f => f.id === 'PTBR-PRN-002' && f.snippet === 'chegou na escola'));
assert.ok(registroHits.some(f => f.id === 'PTBR-PRN-002' && f.snippet === 'namorava com'));
assert.ok(registroHits.some(f => f.id === 'PTBR-PRN-002' && f.snippet === 'pra'));
assert.ok(registroHits.some(f => f.id === 'PTBR-PRN-002' && f.snippet === 'tipo assim'));
for (const f of registroHits) {
  assert.equal(f.severity, 'informação', 'observação de registro deve ter severidade informação em ' + f.snippet);
}

/* Abstenções obrigatórias de regência, porquês e registro */
const regTraps = [
  'Eu prefiro ler livros a ver televisão.',
  'Ele se implicou no caso e a médica assistiu o paciente com cuidado.',
  'Os cidadãos devem obedecer a regras claras e assistir ao filme.',
  'Por que você saiu? Não sei o porquê, mas fiquei sem porquê e cheio de porquês porque choveu.',
  'Nos dias atuais, a escola avança. Se chover amanhã, ficamos em casa.',
  'Observa-se uma melhora real. O programa PRO atingiu a meta.',
  '— Me passa aquela lupa, tá? Cheguei na escola pra te ver, né, tipo assim.',
  'Na citação: “Me disse pra chegar na escola e assistir o filme, porquê quis”.'
].join('\n');
const regTrapHits = runLens('regencia', regTraps);
assert.equal(regTrapHits.length, 0, '0 falsos positivos em armadilhas de regencia: ' + JSON.stringify(Array.from(regTrapHits, f => f.id + ':' + f.snippet)));

/* === 6. OFFSETS UTF-16 COM NFD === */
const nfdText = 'Cafe\u0301.\nFicaram frente à frente e assisti o filme.';
const nfdCra = runLens('crase', nfdText);
const nfdReg = runLens('regencia', nfdText);
assert.equal(nfdCra[0].snippet, 'frente à frente');
assert.equal(nfdReg[0].snippet, 'assisti o filme');

/* === 7. CORPUS MULTI-GÊNERO LIMPO (5 MANUSCRITOS = 0 FALSOS POSITIVOS) === */
const corpus = JSON.parse(fs.readFileSync(path.join(root, 'ptbr/corpus/release-multigenero.json'), 'utf8'));
for (const doc of corpus.documents) {
  for (const lens of ['crase', 'concordancia', 'regencia']) {
    const hits = runLens(lens, doc.text);
    assert.equal(hits.length, 0, '0 falsos positivos [' + doc.id + '/' + lens + ']: ' + JSON.stringify(Array.from(hits, f => f.id + ':' + f.snippet)));
  }
}

console.log('M05-LOTE3 OK: crase (6 IDs), concordancia (PortiLexicon+P01), regencia/porques/registro (9 IDs), ES5, UTF-16/NFD e 5 manuscritos multi-gênero com 0 falsos positivos.');
