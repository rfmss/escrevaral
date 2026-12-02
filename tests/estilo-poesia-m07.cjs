/* Executar: node tests/estilo-poesia-m07.cjs
 * Validação dirigida do marco M07 (Estilo e poesia da primeira versão — P08).
 * Cobre repeticao, expressoes, ritmo, metrica, rima, versoCore, sonnetCore e songCore. */
'use strict';
const vm = require('node:vm');
const assert = require('node:assert/strict');
const scripts = require('./helpers/sources.cjs').scripts();

const ctx = vm.createContext({
  Event: function (t) { this.type = t; }
});
const cofreCount = require('../build/modules.json').cofre.length;
for (let i = 0; i < cofreCount; i += 1) {
  vm.runInContext(scripts[i], ctx);
}
for (const marker of [
  'root.Escr.versoCore =',
  'root.Escr.mountSonnetAssistant',
  'root.Escr.songCore ='
]) {
  const found = scripts.find(s => s.includes(marker));
  assert.ok(found, 'Script ausente para marker: ' + marker);
  vm.runInContext(found, ctx);
}

const E = ctx.Escr;
const vault = E.createVault(E.knowledge);

function assertOffsetsExact(text, findings) {
  for (const f of findings) {
    assert.equal(text.slice(f.start, f.end), f.snippet, 'offset UTF-16 exato: ' + f.id);
    if (f.related) {
      assert.equal(text.slice(f.related.start, f.related.end), f.related.snippet, 'offset related exato');
    }
    if (f.occurrences) {
      for (const o of f.occurrences) {
        assert.ok(o.start >= 0 && o.end > o.start && o.end <= text.length, 'occurrence dentro dos limites');
      }
    }
  }
}

/* === 1. REPETIÇÃO (PTBR-REP-001, 002, 003 + proteções + diacríticos + NFD) === */
const repAdjText = 'A casa casa vazia ficou muda.';
const repAdj = vault.analyze('repeticao', repAdjText);
assert.equal(repAdj.findings.length, 1);
assert.equal(repAdj.findings[0].id, 'PTBR-REP-002');
assertOffsetsExact(repAdjText, repAdj.findings);

const repRetText = 'O vento passa e corre que corre pelo vale.';
const repRet = vault.analyze('repeticao', repRetText);
assert.equal(repRet.findings.length, 1);
assert.equal(repRet.findings[0].id, 'PTBR-REP-003');
assertOffsetsExact(repRetText, repRet.findings);

const repNearText = 'A janela abriu cedo, depois a janela rangeu e a janela bateu forte.';
const repNear = vault.analyze('repeticao', repNearText);
assert.equal(repNear.findings.length, 1);
assert.equal(repNear.findings[0].id, 'PTBR-REP-001');
assert.equal(repNear.findings[0].occurrences.length, 3);
assertOffsetsExact(repNearText, repNear.findings);

// Parágrafos e aspas interrompem a janela; diacríticos distintos (sabia != sabiá) não se misturam
const repGuardText = 'Ela sabia tudo sobre o canto.\n\nO sabiá pousou.\n\nEle sabia pouco e "sabia" demais.';
const repGuard = vault.analyze('repeticao', repGuardText);
assert.equal(repGuard.findings.length, 0, 'parágrafo, aspas e diacríticos distintos impedem falso positivo');

// NFD equivalente ("cafe\u0301" == "café") preserva posições UTF-16 reais
const repNfdText = 'Tomou cafe\u0301 com calma, pediu café quente e voltou ao café frio.';
const repNfd = vault.analyze('repeticao', repNfdText);
assert.equal(repNfd.findings.length, 1);
assert.equal(repNfd.findings[0].id, 'PTBR-REP-001');
assertOffsetsExact(repNfdText, repNfd.findings);

/* === 2. EXPRESSÕES (catálogo 1.448 entradas, Trie longest-match, proteções) === */
assert.equal(E.styleData.entries.length, 1448, 'catálogo versionado com 1.448 entradas (1.447 + inclusão local)');
const expText = 'De vez em quando, no final das contas, ela sorriu. "No final das contas" ficou entre aspas.\nNo final\ndas contas quebrou linha.';
const expRes = vault.analyze('expressoes', expText);
assert.deepEqual(Array.from(expRes.findings, f => f.id), ['PTBR-EST-003', 'PTBR-EST-001']);
assert.deepEqual(Array.from(expRes.findings, f => f.snippet), ['De vez em quando', 'no final das contas']);
assertOffsetsExact(expText, expRes.findings);

/* === 3. RITMO (abstenção < 3 frases, panorama, frase longa >= 35, sequência regular, proteções) === */
const ritShort = vault.analyze('ritmo', 'Primeira frase curta. Segunda frase curta.');
assert.equal(ritShort.findings.length, 0, 'abstém com menos de 3 frases fechadas');

const ritOpenAndQuoted = vault.analyze('ritmo', 'Frase um fechada. "Frase dois entre aspas." Frase três sem ponto final');
assert.equal(ritOpenAndQuoted.findings.length, 0, 'ignora frase entre aspas e frase sem pontuação final');

const fraseLonga = 'Quando o trem atravessou lentamente a ponte metálica sobre o rio turvo naquela madrugada fria de julho os passageiros silenciosos encostaram a testa no vidro embaçado para acompanhar o desenho das luzes distantes da pequena cidade adormecida no vale.';
const ritFullText = 'O barco saiu cedo. O mar estava calmo. A rede caiu limpa. ' + fraseLonga;
const ritFull = vault.analyze('ritmo', ritFullText);
const ritPan = ritFull.findings.find(f => f.id === 'PTBR-RIT-001');
const ritLong = ritFull.findings.find(f => f.id === 'PTBR-RIT-002');
const ritRun = ritFull.findings.find(f => f.id === 'PTBR-RIT-003');
assert.ok(ritPan && ritPan.metrics.sentences === 4 && ritPan.metrics.shortest === 4, 'panorama com 4 frases e mínimo 4');
assert.ok(ritLong && ritLong.metrics.words >= 35, 'destaca frase longa >= 35 palavras');
assert.ok(ritRun && ritRun.metrics.runLength === 3, 'destaca corrida de 3 frases com extensão parecida');
assertOffsetsExact(ritFullText, ritFull.findings);

/* === 4. MÉTRICA (tabela curada, metros clássicos, oxítona/paroxítona/proparoxítona, sinalefa, abstenção) === */
// Leituras curadas de hiatos e ditongos
assert.deepEqual(Array.from(E.poetry.syllables('água')), ['á', 'gua']);
assert.deepEqual(Array.from(E.poetry.syllables('poesia')), ['po', 'e', 'si', 'a']);
assert.deepEqual(Array.from(E.poetry.syllables('país')), ['pa', 'ís']);
assert.deepEqual(Array.from(E.poetry.syllables('saudade')), ['sau', 'da', 'de']);

// Descarte exato de sílabas pós-tônicas no fim do verso (oxítona=0, paroxítona=1, proparoxítona=2)
const ox = E.poetry.scan('Canta o sabiá');       // can-ta o sa-bi-á -> raw 6, last oxítona -> max 6
const par = E.poetry.scan('Canta a menina');     // can-ta a me-ni-na -> raw 6, last paroxítona -> max 5
const pro = E.poetry.scan('Canta o pássaro');    // can-ta o pás-sa-ro -> raw 6, last proparoxítona -> max 4
assert.equal(ox.max, 6, 'oxítona final não descarta pós-tônicas');
assert.equal(par.max, 5, 'paroxítona final descarta 1 pós-tônica');
assert.equal(pro.max, 4, 'proparoxítona final descarta 2 pós-tônicas');

// Metros tradicionais reconhecidos quando min === max
const redMenor = E.poetry.scan('Sol de primavera'); // sol(1) de(2) pri(3) ma(4) ve(5) [ra]
assert.equal(redMenor.max, 5);
assert.equal(redMenor.meterName, 'redondilha menor');

const redMaior = E.poetry.scan('Minha terra tem palmeiras'); // mi-nha ter-ra tem pal-mei-[ras] = 7
assert.equal(redMaior.max, 7);
assert.equal(redMaior.meterName, 'redondilha maior');

const deca = E.poetry.scan('No meio do caminho tinha pedra');
assert.equal(deca.min, 10);
assert.equal(deca.max, 10);
assert.equal(deca.meterName, 'decassílabo');

const alex = E.poetry.scan('No tempo da manhã cantam versos no mar');
assert.equal(alex.min, 12);
assert.equal(alex.max, 12);
assert.equal(alex.meterName, 'alexandrino');

// Encontro vocálico com 'h' inicial conta como sinalefa possível
const comH = E.poetry.scan('Casa hoje calma'); // ca-sa ho-je cal-[ma] -> raw 6, max 5, 1 fusão (a+ho) -> min 4
assert.equal(comH.possibleFusions, 1, 'reconhece possível sinalefa com h inicial');
assert.equal(comH.min, 4);
assert.equal(comH.max, 5);

// Abstenção explícita na lente metrica para palavra com hífen ou número
const metAbstText = 'Beija-flor no quintal\n12 passos na estrada\nNo meio do caminho tinha pedra';
const metAbst = vault.analyze('metrica', metAbstText);
assert.equal(metAbst.findings.length, 3);
assert.equal(metAbst.findings[0].id, 'PTBR-MET-002');
assert.equal(metAbst.findings[0].confidence, 'insuficiente');
assert.equal(metAbst.findings[1].id, 'PTBR-MET-002');
assert.equal(metAbst.findings[2].id, 'PTBR-MET-001');
assert.equal(metAbst.findings[2].confidence, 'baixa', 'escansão sempre declara confiança baixa (aproximação)');
assertOffsetsExact(metAbstText, metAbst.findings);

/* === 5. RIMA (consoante, toante, precedência, limite gráfico documentado) === */
const rimaPoem = [
  'O barco segue no vento',
  'O remo corta mais lento',
  'O passo firme na casa',
  'A voz antiga que fala',
  'A luz serena na beleza',
  'O pão partido na mesa'
].join('\n');
const rimaRes = vault.analyze('rima', rimaPoem);
assert.ok(rimaRes.findings.some(f => f.id === 'PTBR-RIM-001' && f.rhymeKind === 'consoante' && f.snippet === 'lento' && f.related.snippet === 'vento'), 'consoante vento/lento');
assert.ok(rimaRes.findings.some(f => f.id === 'PTBR-RIM-002' && f.rhymeKind === 'toante' && f.snippet === 'fala' && f.related.snippet === 'casa'), 'toante casa/fala');
// Limite documentado em ESTILO-POESIA-1.md: beleza/mesa diferem na grafia z vs s -> não dá consoante, mas aproxima por toante (ea)
const mesaFinding = rimaRes.findings.find(f => f.snippet === 'mesa');
assert.ok(mesaFinding && mesaFinding.id === 'PTBR-RIM-002' && mesaFinding.rhymeKind === 'toante', 'limite gráfico documentado: beleza/mesa cai em toante sem dicionário fonético');
assertOffsetsExact(rimaPoem, rimaRes.findings);

/* === 6. OFICINA (versoCore, sonnetCore, songCore) === */
// Partitura silábica com alternância manual de sinalefa
const scanSinalefa = E.versoCore.scanLine('Amor é fogo que arde sem se ver');
const cellsDefault = E.versoCore.buildSyllableCells(scanSinalefa, null);
assert.equal(cellsDefault.poeticCount, 10, 'sinalefa padrão funde que+ar => decassílabo (10)');
assert.ok(cellsDefault.elisionCount >= 1);
const toggleKey = cellsDefault.cells.find(c => c.canToggleElision).elisionKey;
const cellsSplit = E.versoCore.buildSyllableCells(scanSinalefa, { [toggleKey]: false });
assert.equal(cellsSplit.poeticCount, cellsDefault.poeticCount + 1, 'desligar sinalefa separa em +1 sílaba poética');
assert.deepEqual(Array.from(E.versoCore.expectedSupports('heroic', 10)), [6, 10]);
assert.deepEqual(Array.from(E.versoCore.expectedSupports('sapphic', 10)), [4, 8, 10]);
assert.deepEqual(Array.from(E.versoCore.expectedSupports('alexandrine', 12)), [6, 12]);

// Soneto Ao Vivo: esquema italiano com consoante + toante + aberto
const sonnetSample = [
  'Amor é fogo que arde sem se ver',
  'É ferida que dói e não se sente',
  'É um contentamento descontente',
  'É dor que desatina sem doer',
  '',
  'A luz pousava mansa sobre a casa',
  'A voz subia leve pela mata'
].join('\n');
const sonSettings = E.sonnetCore.normalizeSettings({ scheme: 'ABBA ABBA CDC DCD', target: 10, rhythm: 'heroic' });
const sonAnalysis = E.sonnetCore.analyze(sonnetSample, 0, sonSettings);
assert.equal(sonAnalysis.written, 6);
assert.equal(sonAnalysis.rows[0].rhymeState, 'consonant');
assert.equal(sonAnalysis.rows[3].rhymeState, 'consonant');
assert.equal(sonAnalysis.rows[1].rhymeState, 'consonant');
assert.equal(sonAnalysis.rows[2].rhymeState, 'consonant');

// Oficina de Canção: seções, cifras inline ignoradas na métrica, transposição sem mexer na letra, rimas internas
const songSample = [
  '[Estrofe 1]',
  'C        G       Am     F',
  '[C]Canto lento no [G]vento que passa',
  '[Am]Guardo o som dessa [F]rua sem pressa',
  '',
  '[Refrão]',
  'Na calma da sala a fala se espalha'
].join('\n');
const parsedSong = E.songCore.parseSong(songSample, 2, { bpm: 96, meter: '4/4', showChords: true, internalRhymes: true });
assert.equal(parsedSong.sections.length, 2);
assert.equal(parsedSong.sections[0].kind, 'verse');
assert.equal(parsedSong.sections[1].kind, 'chorus');
assert.equal(parsedSong.totalSungLines, 3, 'linha pura de cifra não entra como verso cantado');
assert.equal(parsedSong.hasChords, true, 'detecta presença de cifras');
assert.ok(parsedSong.internalRhymes.some(g => g.includes('lento') && g.includes('vento')), 'detecta rima interna lento/vento na estrofe');
assert.equal(E.songCore.stripInlineChords('[C]Canto lento no [G]vento'), 'Canto lento no vento');

const transposed = E.songCore.transposeSongText(songSample, 2);
assert.ok(transposed.includes('D        A       Bm     G'), 'transpõe linha de cifras em +2 semitons');
assert.ok(transposed.includes('[D]Canto lento no [A]vento que passa'), 'transpõe acordes inline preservando letra intacta');
assert.ok(transposed.includes('Na calma da sala a fala se espalha'), 'preserva versos sem cifra intactos');

/* === 7. INVARIANTE GLOBAL: zero mutação do manuscrito em todas as lentes M07 === */
const originalSnapshot = rimaPoem + '\n\n' + ritFullText + '\n\n' + expText;
for (const lensId of ['repeticao', 'expressoes', 'ritmo', 'metrica', 'rima']) {
  const res = vault.analyze(lensId, originalSnapshot);
  assertOffsetsExact(originalSnapshot, res.findings);
  assert.equal(typeof res.lens, 'string');
}

console.log('M07 ESTILO & POESIA OK: repetição, expressões (1.448), ritmo, métrica, rima, versoCore, Soneto e Canção validados com limites explícitos.');
