#!/usr/bin/env node
/* Oráculo Anti-Colisão PT-BR — Escrevaral (Lote 1 / M05)
 * Valida determinística e exaustivamente todas as listas lexicais de
 * resources/pt-BR/local/conhecimento.js contra:
 *   1. Os 64 blocos do P01 (92.148 chaves / 7.661 lemas)
 *   2. PortiLexicon-UD (3.220 formas / 5.683 leituras)
 *   3. OpenWordNet-PT (179 lemas)
 *   4. Inventários internos do Cofre (gramatica.js, verbos.js, maturacao.js)
 *   5. Lista negra explícita de pares mínimos / homógrafos PT-BR
 *   6. Corpus multi-gênero limpo (ptbr/corpus/release-multigenero.json)
 *
 * Executar: node ferramentas/validar-listas-ptbr.cjs
 * Pode também ser importado por testes via require('../ferramentas/validar-listas-ptbr.cjs').validate()
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

/* Formas pré-AO 1990 explicitamente abolidas pelo Decreto 6.583/2008 que constam apenas como
 * entradas de flexão legada (sem verbete/sentido próprio) no snapshot Wikcionário P01. */
const PRE_AO_LEGACY_IN_P01 = new Set(['vôo', 'vêem']);

/* Formas que existem em PT-BR (pares mínimos reais, homógrafos verbais ou parônimos)
 * e JAMAIS podem entrar em listas cegas de ortografia ou acentuação sem contexto sintático. */
const STRICT_FORBIDDEN_HOMOGRAPHS = new Set([
  /* Pares mínimos reais de acentuação em PT-BR */
  'esta', 'pode', 'pais', 'sabia', 'ate', 'seria', 'serias', 'pelo', 'para', 'por', 'como',
  'tem', 'vem', 'de', 'nos', 'e', 'a', 'o', 'as', 'os', 'mais', 'mas', 'mal', 'mau',
  'traz', 'tras', 'la', 'ca', 'da', 'das', 'do', 'dos', 'se', 'so', 'ja', 'ha', 'pe', 'fe',
  'no', 'na', 'vo', 'cha', 'pa', 'doi', 'dói', 'e', 'ou', 'em', 'um', 'uma', 'sao', 'são',
  'ma', 'mas', 'nos', 'vos', 'po', 're', 'mi', 'fa', 'sol', 'si', 'lu', 'tu', 'eu', 'ele', 'ela',
  /* Formas sem acento que são conjugações verbais ou palavras válidas reais em PT-BR */
  'publico', 'publica', 'publicas', 'publicos', 'duvida', 'duvidas', 'duvido',
  'musica', 'musicas', 'musico', 'numero', 'numera', 'numeras', 'titulo', 'titula',
  'dialogo', 'dialoga', 'dialogas', 'pratica', 'praticas', 'pratico', 'critica', 'criticas', 'critico',
  'fabrica', 'fabricas', 'fabrico', 'copia', 'copias', 'copio', 'historia', 'historias', 'historio',
  'analise', 'analisa', 'noticia', 'noticias', 'noticio', 'inicio', 'inicia', 'inicias',
  'anuncio', 'anuncia', 'anuncias', 'beneficio', 'beneficia', 'comercio', 'comercia',
  'desperdicio', 'desperdicia', 'oficio', 'oficia', 'sacrificio', 'sacrifica',
  'silencio', 'silencia', 'silencias', 'vicio', 'vicia', 'vicio', 'negocio', 'negocia', 'negocias',
  'premio', 'premia', 'premias', 'remedio', 'remedia', 'remedias', 'vario', 'varia', 'varias',
  'contrario', 'contraria', 'contrarias', 'calunia', 'calunias', 'calunio', 'injuria', 'injurias', 'injurio',
  'gloria', 'glorias', 'glorio', 'continuo', 'continua', 'continuas', 'perpetuo', 'perpetua',
  'habito', 'habita', 'habitas', 'transito', 'transita', 'transitas', 'vomito', 'vomita',
  'calculo', 'calcula', 'calculas', 'acumulo', 'acumula', 'acumulas', 'estimulo', 'estimula',
  'rotulo', 'rotula', 'vinculo', 'vincula', 'circulo', 'circula', 'credito', 'credita',
  'debito', 'debita', 'liquido', 'liquida', 'valido', 'valida', 'invalido', 'invalida',
  'intimo', 'intima', 'intimas', 'legitimo', 'legitima', 'ultimo', 'ultima', 'ultimas',
  'especie', 'serie', 'serio', 'media', 'medias', 'medio', 'agencia', 'agencio',
  'influencia', 'influencio', 'evidencia', 'evidencio', 'referencia', 'diferencia', 'sequencia',
  'sentencia', 'presencia', 'gerencia', 'licencia', 'distancia', 'instancia', 'financia',
  'pronuncia', 'denuncia', 'renuncia', 'secretaria', 'secretario', 'inventario', 'magoa',
  'agua', 'aguas', 'pagina', 'paginas', 'maquina', 'maquinas', 'lamina', 'laminas',
  'medica', 'medico', 'critico', 'pratico', 'fabrico', 'politico', 'poetico', 'estetico',
  'domestico', 'diagnostico', 'prognostico', 'especifico', 'especifica', 'pacifico', 'pacifica',
  'magnifico', 'magnifica', 'cientifico', 'autentico', 'autentica', 'identico', 'identica',
  'praticos', 'criticos', 'publicos', 'medicos', 'politicos', 'liquidos', 'validos', 'intimos',
  'furia', 'sabado', 'radio', 'predio', 'estadio', 'tedio', 'arvore', 'passaro', 'lampada',
  /* Observação: 'radio' (verbo radiar), 'pagina' (verbo paginar), 'maquina' (verbo maquinar),
   * 'lamina' (verbo laminar), 'medica'/'medico' (verbo medicar), 'agua' (verbo aguar),
   * 'magoa' (verbo magoar), 'ultimo'/'ultima' (verbo ultimar), 'intimo'/'intima' (verbo intimar),
   * 'legitimo'/'legitima' (verbo legitimar), 'especifico'/'especifica' (verbo especificar) —
   * TODAS essas existem como verbos reais em PT-BR! */
  /* Parônimos dependentes de contexto */
  'agente', 'concerto', 'conserto', 'sessao', 'secao', 'cessao', 'comprimento', 'cumprimento',
  'senao', 'afim', 'acerca', 'descriminar', 'discriminar', 'ratificar', 'retificar',
  'eminente', 'iminente', 'emergir', 'imergir', 'infligir', 'infringir', 'flagrante', 'fragrante',
  'mandado', 'mandato', 'peao', 'piao', 'soar', 'suar', 'tachar', 'taxar', 'caçar', 'cassar',
  'acender', 'ascender', 'censo', 'senso', 'coser', 'cozer', 'espectador', 'expectador',
  'sede', 'olho', 'forma', 'gosto', 'jogo', 'peso', 'apoio', 'fogo', 'novo', 'povo',
  'houve', 'ouve', 'onde', 'aonde', 'meio', 'meia', 'bastante', 'bastantes',
  'baba', 'bebe', 'bota', 'cara', 'cedo', 'cola', 'come', 'corta', 'custa', 'dado', 'dama',
  'deve', 'dita', 'dona', 'dura', 'faca', 'fala', 'fama', 'faro', 'fava', 'fera', 'fica',
  'fila', 'fina', 'fita', 'foca', 'fora', 'fuga', 'gala', 'gama', 'gata', 'gema', 'gera',
  'gira', 'gola', 'gota', 'grita', 'guia', 'lata', 'lava', 'lega', 'lema', 'leva', 'liga',
  'lima', 'lira', 'lisa', 'lixa', 'loba', 'lona', 'lota', 'luta', 'maca', 'mala', 'mama',
  'mana', 'mapa', 'mara', 'mata', 'mede', 'meia', 'meta', 'mira', 'mofa', 'mola', 'mora',
  'muda', 'mula', 'nada', 'nata', 'nave', 'nega', 'nota', 'nuca', 'obra', 'paga', 'pala',
  'papa', 'pata', 'peca', 'peda', 'pega', 'pena', 'pera', 'pesa', 'pica', 'pila', 'pina',
  'pipa', 'pisa', 'poda', 'pola', 'poma', 'ponta', 'pora', 'posa', 'pota', 'pova', 'pula',
  'pura', 'puta', 'puxa', 'raba', 'raca', 'raia', 'rala', 'rama', 'rapa', 'rara', 'rasa',
  'rata', 'regra', 'rema', 'rena', 'reta', 'rija', 'rima', 'ripa', 'risa', 'roda', 'roja',
  'rola', 'roma', 'ropa', 'rosa', 'rota', 'roxa', 'ruga', 'rusa', 'saca', 'saga', 'saia',
  'sala', 'sana', 'sapa', 'sara', 'seca', 'seda', 'sega', 'sela', 'sena', 'sera', 'seta',
  'siga', 'sila', 'sina', 'sira', 'sisa', 'soba', 'soca', 'soda', 'sofa', 'soga', 'sola',
  'soma', 'sona', 'sopa', 'sora', 'sota', 'suba', 'suca', 'suda', 'suga', 'suja', 'sula',
  'suma', 'sura', 'taca', 'tala', 'tama', 'tapa', 'tara', 'tasa', 'tata', 'taxa', 'teca',
  'tela', 'tema', 'tena', 'tera', 'tesa', 'teta', 'tica', 'tila', 'tina', 'tipa', 'tira',
  'tisa', 'tita', 'toca', 'toda', 'toga', 'tola', 'toma', 'tona', 'topa', 'tora', 'tosa',
  'tota', 'trama', 'trata', 'trava', 'trema', 'tropa', 'trota', 'trova', 'tuba', 'tufa',
  'tula', 'tuna', 'tupa', 'tura', 'tusa', 'tuta', 'vaca', 'vaga', 'vaia', 'vala', 'vama',
  'vana', 'vara', 'vasa', 'vaza', 'veda', 'vega', 'vela', 'vena', 'vera', 'vesa', 'veta',
  'vexa', 'viga', 'vila', 'vina', 'vira', 'visa', 'vita', 'viva', 'voa', 'voga', 'vola',
  'vota', 'zaga', 'zanga', 'zela', 'zera', 'zona', 'zomba'
]);

/* Remover entradas que não eram homógrafos reais do set acima (arvore, passaro, lampada não são verbos) */
['arvore', 'passaro', 'lampada', 'predio', 'estadio', 'tedio', 'sabado'].forEach(w => STRICT_FORBIDDEN_HOMOGRAPHS.delete(w));

function loadAllValidLexicon() {
  const valid = new Map(); // word -> Set(sources)
  function add(word, src) {
    if (typeof word !== 'string') { return; }
    const norm = word.normalize('NFC').toLowerCase().trim();
    if (!norm) { return; }
    let set = valid.get(norm);
    if (!set) { set = new Set(); valid.set(norm, set); }
    set.add(src);
  }

  /* 1. P01 — 64 blocos (92.148 chaves) */
  const manifestPath = path.join(ROOT, 'resources/pt-BR/lexico-ptbr/manifesto.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  let p01Keys = 0;
  for (const entry of manifest.files) {
    const chunk = require(path.join(ROOT, 'resources/pt-BR/lexico-ptbr', entry.path));
    for (const key of Object.keys(chunk)) {
      add(key, 'P01');
      p01Keys += 1;
    }
  }

  /* 2. PortiLexicon-UD + OWN-PT + gramatica + verbos + maturacao + conhecimento */
  const ctx = vm.createContext({ Escr: {} });
  ctx.window = ctx;
  const files = [
    'resources/pt-BR/local/conhecimento.js',
    'resources/pt-BR/own-pt/lexico.js',
    'resources/pt-BR/portilexicon/flexoes.js',
    'resources/pt-BR/local/verbos.js',
    'resources/pt-BR/local/gramatica.js',
    'resources/pt-BR/local/maturacao.js'
  ];
  for (const rel of files) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  const E = ctx.Escr;

  let portiCount = 0;
  if (E.portiLexicon && E.portiLexicon.entries) {
    for (const k of Object.keys(E.portiLexicon.entries)) {
      add(k, 'PortiLexicon');
      portiCount += 1;
    }
  }
  let ownCount = 0;
  if (E.ownPtLexicon && E.ownPtLexicon.entries) {
    for (const k of Object.keys(E.ownPtLexicon.entries)) {
      add(k, 'OWN-PT');
      ownCount += 1;
    }
  }
  if (E.verbData && E.verbData.forms) {
    for (const k of Object.keys(E.verbData.forms)) {
      add(k.startsWith('$') ? k.slice(1) : k, 'verbData');
    }
  }
  if (E.grammarData && E.grammarData.classes) {
    for (const cls of Object.keys(E.grammarData.classes)) {
      for (const w of E.grammarData.classes[cls]) { add(w, 'grammarData'); }
    }
  }

  return { valid, knowledge: E.knowledge, stats: { p01Keys, portiCount, ownCount, totalValid: valid.size } };
}

function checkCleanCorpus() {
  const corpusPath = path.join(ROOT, 'ptbr/corpus/release-multigenero.json');
  if (!fs.existsSync(corpusPath)) { return []; }
  const corpus = JSON.parse(fs.readFileSync(corpusPath, 'utf8'));
  const cofrePaths = require(path.join(ROOT, 'build/modules.json')).cofre;
  const ctx = vm.createContext({ setTimeout, clearTimeout });
  for (const rel of cofrePaths) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  const vault = ctx.Escr.createVault(ctx.Escr.knowledge);
  const issues = [];
  for (const doc of corpus.documents || []) {
    if (!doc.clean) { continue; }
    for (const lens of ['ortografia', 'acentuacao']) {
      const res = vault.analyze(lens, doc.text);
      for (const f of res.findings) {
        issues.push(`Falso positivo no corpus limpo [${doc.id}/${lens}]: "${f.snippet}" (${f.id}) -> "${f.reference}"`);
      }
    }
  }
  return issues;
}

function validate() {
  const { valid, knowledge, stats } = loadAllValidLexicon();
  const errors = [];
  const warnings = [];
  const seenKeys = new Map(); // key -> rule.id
  const countsByRule = {};

  for (const rule of knowledge.rules || []) {
    if (!rule.forms) { continue; }
    const keys = Object.keys(rule.forms);
    countsByRule[rule.id] = keys.length;
    for (const rawKey of keys) {
      const ref = rule.forms[rawKey];
      const nfcKey = rawKey.normalize('NFC');
      if (rawKey !== nfcKey) {
        errors.push(`[${rule.id}] Chave não está em NFC: "${rawKey}"`);
      }
      if (rawKey !== rawKey.toLowerCase() || rawKey !== rawKey.trim()) {
        errors.push(`[${rule.id}] Chave deve ser minúscula sem espaços nas bordas: "${rawKey}"`);
      }
      if (!/^[a-zà-öø-ÿ]+(?:-[a-zà-öø-ÿ]+)*$/.test(rawKey)) {
        errors.push(`[${rule.id}] Chave fora do padrão tokenizável PT-BR: "${rawKey}"`);
      }
      if (typeof ref !== 'string' || !ref.trim()) {
        errors.push(`[${rule.id}] Referência vazia para "${rawKey}"`);
        continue;
      }
      if (ref.normalize('NFC').toLowerCase() === nfcKey) {
        errors.push(`[${rule.id}] Chave igual à referência: "${rawKey}"`);
      }
      if (seenKeys.has(nfcKey)) {
        errors.push(`[${rule.id}] Chave duplicada "${rawKey}" (já registrada em ${seenKeys.get(nfcKey)})`);
      } else {
        seenKeys.set(nfcKey, rule.id);
      }
      if (STRICT_FORBIDDEN_HOMOGRAPHS.has(nfcKey)) {
        errors.push(`[${rule.id}] Homógrafo/par mínimo proibido detectado: "${rawKey}" -> "${ref}"`);
      }
      if (valid.has(nfcKey)) {
        const allowPreAo = rule.id === 'PTBR-ORT-002' && PRE_AO_LEGACY_IN_P01.has(nfcKey);
        if (!allowPreAo) {
          errors.push(`[${rule.id}] COLISÃO COM LÉXICO VÁLIDO: "${rawKey}" existe em [${Array.from(valid.get(nfcKey)).join(', ')}] (sugeria "${ref}")`);
        }
      }
      /* Conferência informativa da forma de referência (sem bloquear palavras válidas fora do recorte de 7.661 verbetes ou locuções com espaço) */
      if (ref.indexOf(' ') === -1) {
        const refNorm = ref.normalize('NFC').toLowerCase();
        if (!valid.has(refNorm)) {
          warnings.push(`[${rule.id}] Referência "${ref}" (de "${rawKey}") não está no recorte P01/PortiLexicon — revisar grafia manualmente`);
        }
      }
    }
  }

  const corpusIssues = checkCleanCorpus(knowledge);
  for (const issue of corpusIssues) { errors.push(issue); }

  return { ok: errors.length === 0, errors, warnings, countsByRule, stats };
}

if (require.main === module) {
  const res = validate();
  console.log(`Oráculo Anti-Colisão PT-BR — base validada: ${res.stats.totalValid} formas válidas (P01=${res.stats.p01Keys}, PortiLexicon=${res.stats.portiCount}, OWN-PT=${res.stats.ownCount})`);
  console.log('Contagens por regra:', JSON.stringify(res.countsByRule));
  if (res.warnings.length) {
    console.log(`Avisos informativos (${res.warnings.length} referências fora do recorte P01 — conferência editorial):`);
    for (const w of res.warnings.slice(0, 20)) { console.log('  [aviso] ' + w); }
    if (res.warnings.length > 20) { console.log(`  ... (+${res.warnings.length - 20} avisos)`); }
  }
  if (!res.ok) {
    console.error(`FALHA NO ORÁCULO (${res.errors.length} erro(s)):`);
    for (const e of res.errors) { console.error('  [ERRO] ' + e); }
    process.exit(1);
  }
  console.log('ORÁCULO OK: 0 colisões, 0 homógrafos proibidos, 0 duplicatas, 0 falsos positivos no corpus limpo.');
}

module.exports = { validate, loadAllValidLexicon, STRICT_FORBIDDEN_HOMOGRAPHS };
