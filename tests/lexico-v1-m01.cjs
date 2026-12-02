/* Executar: node tests/lexico-v1-m01.cjs
 * Validação dirigida do marco M01 (Léxico e flexões da primeira versão — P03).
 * Verifica integridade SHA-256 das 3 camadas, cobertura combinada, acentuação/NFD,
 * lacunas explícitas, orçamento de cache LRU e fallback para o portátil offline. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const scripts = require('./helpers/sources.cjs').scripts();
const rootDir = path.resolve(__dirname, '..');

function sha256File(relPath) {
  const buf = fs.readFileSync(path.join(rootDir, relPath));
  return { bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex') };
}

/* === 1. INTEGRIDADE CRIPTOGRÁFICA DAS 3 CAMADAS (ORIGEM.json + manifesto.json) === */
const ownOrigem = JSON.parse(fs.readFileSync(path.join(rootDir, 'resources/pt-BR/own-pt/ORIGEM.json'), 'utf8'));
const ownFile = sha256File('resources/pt-BR/own-pt/lexico.js');
assert.equal(ownFile.bytes, ownOrigem.outputBytes, 'OWN-PT bytes conferem com ORIGEM.json');
assert.equal(ownFile.sha256, ownOrigem.outputSha256, 'OWN-PT SHA-256 confere com ORIGEM.json');

const portiOrigem = JSON.parse(fs.readFileSync(path.join(rootDir, 'resources/pt-BR/portilexicon/ORIGEM.json'), 'utf8'));
const portiFile = sha256File('resources/pt-BR/portilexicon/flexoes.js');
assert.equal(portiFile.bytes, portiOrigem.outputBytes, 'PortiLexicon bytes conferem com ORIGEM.json');
assert.equal(portiFile.sha256, portiOrigem.outputSha256, 'PortiLexicon SHA-256 confere com ORIGEM.json');

const p01Manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'resources/pt-BR/lexico-ptbr/manifesto.json'), 'utf8'));
assert.equal(p01Manifest.headwords, 7661);
assert.equal(p01Manifest.lookupKeys, 92148);
assert.equal(p01Manifest.files.length, 64, 'P01 particionado em 64 blocos');
for (const entry of p01Manifest.files) {
  const checked = sha256File(path.join('resources/pt-BR/lexico-ptbr', entry.path));
  assert.equal(checked.bytes, entry.bytes, 'bytes conferem em ' + entry.path);
  assert.equal(checked.sha256, entry.sha256, 'SHA-256 confere em ' + entry.path);
}

/* === 2. CARREGAMENTO DO COFRE + P01 COM CONTADOR DE LEITURAS === */
const ctx = vm.createContext({ setTimeout, clearTimeout });
const cofreCount = require('../build/modules.json').cofre.length;
for (let i = 0; i < cofreCount; i += 1) {
  vm.runInContext(scripts[i], ctx);
}
const p01Src = scripts.find(s => s.includes('root.Escr.createLexicoP01 = createService'));
assert.ok(p01Src, 'src/storage/lexico-p01.js ausente');
vm.runInContext(p01Src, ctx);

const E = ctx.Escr;
let diskLoads = 0;
function loadLocalBucket(id, done) {
  const filePath = path.join(rootDir, 'resources/pt-BR/lexico-ptbr/partes', id + '.js');
  if (!fs.existsSync(filePath)) { done(new Error('missing')); return; }
  diskLoads += 1;
  const sandbox = { EscrevaralLexicoDados: {} };
  vm.runInNewContext(fs.readFileSync(filePath, 'utf8'), sandbox);
  done(null, sandbox.EscrevaralLexicoDados[id] || null);
}

const p01 = E.createLexicoP01({ loadPart: loadLocalBucket });

function lookupSync(svc, word) {
  let out = null;
  svc.lookup(word, res => { out = res; });
  assert.ok(out, 'lookup retornou resultado para ' + word);
  return out;
}

/* === 3. COBERTURA COMBINADA, FLEXÕES IRREGULARES, ACENTUAÇÃO E NFD === */
// Verbos irregulares e flexões -> resolução até o lema com definições/sinônimos
for (const form of ['escrevi', 'escreveram', 'fizemos', 'soube', 'trouxe', 'coube', 'pus', 'tínhamos', 'corações', 'pássaros', 'saudades']) {
  const r = lookupSync(p01, form);
  assert.equal(r.state, 'found', 'P01 resolve flexão/forma: ' + form);
  assert.ok(r.entries.length > 0, 'P01 traz sentidos para: ' + form);
}

// Pares mínimos acentuais preservados (diacríticos nunca são descartados)
const sabia = lookupSync(p01, 'sabia');
const sabiaAcent = lookupSync(p01, 'sabiá');
assert.equal(sabia.state, 'found');
assert.equal(sabiaAcent.state, 'found');
assert.notEqual(sabia.entries[0].lemma, sabiaAcent.entries[0].lemma, 'sabia (saber) != sabiá (ave)');

const pode = lookupSync(p01, 'pode');
const podeCirc = lookupSync(p01, 'pôde');
assert.equal(pode.state, 'found');
assert.equal(podeCirc.state, 'found');
assert.equal(pode.query, 'pode');
assert.equal(podeCirc.query, 'pôde');

// Equivalência NFD -> NFC ("corac\u0327a\u0303o" == "coração")
const nfd = lookupSync(p01, 'corac\u0327a\u0303o');
assert.equal(nfd.state, 'found');
assert.equal(nfd.query, 'coração');

// Palavras funcionais ausentes no P01 são cobertas no núcleo síncrono (PortiLexicon + inventário contextual)
assert.equal(lookupSync(p01, 'por').state, 'uncovered', 'lacuna documentada: funcional "por" fora do P01');
assert.ok(E.lookupMorphology('de').length > 0 && E.lookupMorphology('que').length > 0 && E.lookupMorphology('se').length > 0, 'funcionais nucleares (de/que/se) cobertos no PortiLexicon síncrono');
assert.ok(E.contextualMorphology.lexicalReadings('por').classes.includes('preposição'), '"por" coberto no inventário contextual');
assert.ok(E.contextualMorphology.lexicalReadings('porque').classes.includes('conjunção'), '"porque" coberto no inventário contextual');
assert.ok(E.contextualMorphology.lexicalReadings('enquanto').classes.includes('conjunção'), '"enquanto" coberto no inventário contextual');

// Homógrafos preservados na consulta morfológica (ex.: "canto" -> NOUN + VERB)
const cantoMorph = E.lookupMorphology('canto');
const cantoPos = new Set(cantoMorph.map(m => m.pos));
assert.ok(cantoPos.has('NOUN') && cantoPos.has('VERB'), 'homógrafo "canto" preserva NOUN e VERB');

// Exclusões documentadas da fonte PortiLexicon-UD nunca entram
for (const excluded of ['tinhas:', 'vens:', 'vinhas:']) {
  assert.equal(E.lookupMorphology(excluded).length, 0, 'forma anômala excluída: ' + excluded);
}

/* === 4. LACUNAS CONHECIDAS E ENTRADAS INVÁLIDAS (SEM ERRO NEM CHUTE) === */
// Forma pré-Acordo Ortográfico (pára) e plurais fora do recorte retornam uncovered limpo
assert.equal(lookupSync(p01, 'pára').state, 'uncovered', 'pré-AO "pára" retorna uncovered');
assert.equal(lookupSync(p01, 'cidadãos').state, 'uncovered', 'lacuna documentada retorna uncovered sem erro');

for (const bad of ['', '   ', 'duas palavras', '1234', 'a'.repeat(65)]) {
  assert.equal(lookupSync(p01, bad).state, 'invalid', 'entrada inválida rejeitada no P01: ' + JSON.stringify(bad));
  assert.equal(E.lookupLexeme(bad).state, 'invalid', 'entrada inválida rejeitada no Cofre: ' + JSON.stringify(bad));
}

/* === 5. ORÇAMENTO DE CACHE LRU (MAX_CACHE = 4) + FALLBACK PORTÁTIL OFFLINE === */
// Encontrar 5 palavras em 5 buckets distintos para comprovar despejo LRU após 4 blocos
const distinctWords = [];
const usedBuckets = new Set();
for (const candidate of ['casa', 'carro', 'livro', 'tempo', 'noite', 'mar', 'sol', 'flor', 'vento', 'pedra', 'fogo', 'terra', 'lua', 'rio']) {
  const b = p01.bucketFor(candidate);
  if (!usedBuckets.has(b)) {
    usedBuckets.add(b);
    distinctWords.push(candidate);
    if (distinctWords.length === 5) { break; }
  }
}
assert.equal(distinctWords.length, 5);
const p01Lru = E.createLexicoP01({ loadPart: loadLocalBucket });
const beforeLru = diskLoads;
lookupSync(p01Lru, distinctWords[0]);
const afterFirst = diskLoads;
lookupSync(p01Lru, distinctWords[0]);
assert.equal(diskLoads, afterFirst, 'segunda consulta no mesmo bucket usa cache sem novo I/O');
for (let i = 1; i < 5; i += 1) { lookupSync(p01Lru, distinctWords[i]); }
const beforeEvictedReload = diskLoads;
lookupSync(p01Lru, distinctWords[0]);
assert.ok(diskLoads > beforeEvictedReload, 'após visitar 5 buckets distintos, o 1º foi despejado do LRU de 4 blocos');

// Fallback automático para OWN-PT do Cofre quando blocos P01 estão indisponíveis (modo portátil)
const p01Offline = E.createLexicoP01({ loadPart: (_id, done) => done(new Error('offline-portable')) });
const fbFound = lookupSync(p01Offline, 'casa');
assert.equal(fbFound.state, 'found');
assert.equal(fbFound.fallback, true, 'fallback automático ao OWN-PT do Cofre no portátil');
assert.ok(fbFound.entries.length > 0);
const fbUnavailable = lookupSync(p01Offline, 'palavra_totalmente_inexistente_xyz');
assert.equal(fbUnavailable.state, 'invalid');
const fbUnavailWord = lookupSync(p01Offline, 'xilofone');
assert.equal(fbUnavailWord.state, 'unavailable', 'quando bloco falha e lema não está no OWN-PT base, declara unavailable');

console.log('M01 LÉXICO V1 OK: 64 blocos P01 (SHA-256), OWN-PT, PortiLexicon, flexões, acentuação/NFD, lacunas, LRU=4 e fallback portátil verificados.');
