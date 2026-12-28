/* Subordinação v1 (M04 / P06):
 * - Relativas restritivas (PTBR-ORA-001..003): que-sujeito, que-objeto direto, onde locativo
 * - Relativas explicativas entre vírgulas (PTBR-ORA-004)
 * - Contraste que conjunção integrante — substantiva objetiva direta (PTBR-ORA-005)
 * - Subordinadas adverbiais por conjunções/locuções inequívocas (PTBR-ORA-006)
 * ES5 estrito, sem DOM, sem Storage, sem rede, manuscrito imutável, offsets UTF-16 exatos. */
(function (root) {
  'use strict';
  var E = root.Escr, version = 'subordinacao-v1';
  var own = Object.prototype.hasOwnProperty;
  var source = { title: 'Cunha e Cintra, Nova gramática do português contemporâneo, 7ª ed., 2ª imp., 2017, pp. 358, 608–625; Bechara, Lições de Português pela Análise Sintática, páginas PDF 236–253. Recorte computacional local; não é algoritmo dos autores.', url: null };
  var limit = 'Cobre relativas restritivas (que-sujeito, que-objeto direto, onde locativo), relativas explicativas entre duas vírgulas, contraste de “que” conjunção integrante (objetiva direta com verbo declarativo/cognitivo explícito) e subordinadas adverbiais com conjunções/locuções inequívocas (concessiva, causal, condicional, final, temporal). Abstém-se em “que/se/como” ambíguos, cujo, relativas preposicionadas, completivas nominais, encaixamentos múltiplos e orações sem verbo finito verificável. Ausência de leitura não indica erro.';

  var LOCATIVE_NOUNS = [
    'casa', 'casas', 'cidade', 'cidades', 'rua', 'ruas', 'sala', 'salas', 'quarto', 'quartos',
    'jardim', 'jardins', 'praça', 'praças', 'escola', 'escolas', 'biblioteca', 'bibliotecas',
    'oficina', 'oficinas', 'ilha', 'ilhas', 'praia', 'praias', 'floresta', 'florestas',
    'estrada', 'estradas', 'ponte', 'pontes', 'estação', 'estações', 'porto', 'portos',
    'lugar', 'lugares', 'espaço', 'espaços', 'campo', 'campos', 'mundo', 'mundos', 'terra', 'cozinha'
  ];

  var ARTICLES = ['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas'];

  /* Lemas declarativos/cognitivos que regem subordinada substantiva objetiva direta no indicativo.
   * Exclui volitivos de subjuntivo (querer/desejar/esperar/pedir) para manter abstenção segura (ORA-N03). */
  var INTEGRANTE_LEMMAS = [
    'dizer', 'afirmar', 'declarar', 'saber', 'crer', 'acreditar', 'pensar', 'perceber', 'notar',
    'descobrir', 'mostrar', 'provar', 'confirmar', 'explicar', 'sentir', 'reconhecer', 'concluir',
    'garantir', 'compreender', 'entender', 'observar', 'constatar', 'revelar', 'anunciar', 'demonstrar',
    'comprovar', 'verificar', 'lembrar', 'esquecer', 'achar', 'imaginar', 'supor'
  ];

  /* Formas finitas explícitas de verbos declarativos/cognitivos ausentes do recorte estreito do Cofre:
   * [lemma, person, number] — zero heurística por sufixo. */
  var EXTRA_INTEGRANTE_FORMS = {
    afirma: ['afirmar', 3, 'singular'], afirmam: ['afirmar', 3, 'plural'], afirmou: ['afirmar', 3, 'singular'], afirmaram: ['afirmar', 3, 'plural'], afirmo: ['afirmar', 1, 'singular'], afirmamos: ['afirmar', 1, 'plural'],
    declara: ['declarar', 3, 'singular'], declaram: ['declarar', 3, 'plural'], declarou: ['declarar', 3, 'singular'], declararam: ['declarar', 3, 'plural'],
    prova: ['provar', 3, 'singular'], provam: ['provar', 3, 'plural'], provou: ['provar', 3, 'singular'], provaram: ['provar', 3, 'plural'],
    confirma: ['confirmar', 3, 'singular'], confirmam: ['confirmar', 3, 'plural'], confirmou: ['confirmar', 3, 'singular'], confirmaram: ['confirmar', 3, 'plural'],
    reconhece: ['reconhecer', 3, 'singular'], reconhecem: ['reconhecer', 3, 'plural'], reconheceu: ['reconhecer', 3, 'singular'], reconheceram: ['reconhecer', 3, 'plural'], reconheço: ['reconhecer', 1, 'singular'], reconhecemos: ['reconhecer', 1, 'plural'],
    conclui: ['concluir', 3, 'singular'], concluem: ['concluir', 3, 'plural'], concluiu: ['concluir', 3, 'singular'], concluíram: ['concluir', 3, 'plural'],
    garante: ['garantir', 3, 'singular'], garantem: ['garantir', 3, 'plural'], garantiu: ['garantir', 3, 'singular'], garantiram: ['garantir', 3, 'plural'],
    constata: ['constatar', 3, 'singular'], constatam: ['constatar', 3, 'plural'], constatou: ['constatar', 3, 'singular'], constataram: ['constatar', 3, 'plural'],
    revela: ['revelar', 3, 'singular'], revelam: ['revelar', 3, 'plural'], revelou: ['revelar', 3, 'singular'], revelaram: ['revelar', 3, 'plural'],
    demonstra: ['demonstrar', 3, 'singular'], demonstram: ['demonstrar', 3, 'plural'], demonstrou: ['demonstrar', 3, 'singular'], demonstraram: ['demonstrar', 3, 'plural'],
    comprova: ['comprovar', 3, 'singular'], comprovam: ['comprovar', 3, 'plural'], comprovou: ['comprovar', 3, 'singular'], comprovaram: ['comprovar', 3, 'plural'],
    observa: ['observar', 3, 'singular'], observam: ['observar', 3, 'plural'], observou: ['observar', 3, 'singular'], observaram: ['observar', 3, 'plural'],
    verifica: ['verificar', 3, 'singular'], verificam: ['verificar', 3, 'plural'], verificou: ['verificar', 3, 'singular'], verificaram: ['verificar', 3, 'plural'],
    acredito: ['acreditar', 1, 'singular'], acreditamos: ['acreditar', 1, 'plural'], acreditam: ['acreditar', 3, 'plural'], acreditou: ['acreditar', 3, 'singular'],
    percebo: ['perceber', 1, 'singular'], percebe: ['perceber', 3, 'singular'], percebem: ['perceber', 3, 'plural'], percebemos: ['perceber', 1, 'plural'],
    noto: ['notar', 1, 'singular'], nota: ['notar', 3, 'singular'], notam: ['notar', 3, 'plural'], notaram: ['notar', 3, 'plural'],
    explico: ['explicar', 1, 'singular'], explica: ['explicar', 3, 'singular'], explicam: ['explicar', 3, 'plural'], explicaram: ['explicar', 3, 'plural'],
    creio: ['crer', 1, 'singular'], crê: ['crer', 3, 'singular'], creem: ['crer', 3, 'plural'], cremos: ['crer', 1, 'plural'],
    entendo: ['entender', 1, 'singular'], entende: ['entender', 3, 'singular'], entendem: ['entender', 3, 'plural'], entendeu: ['entender', 3, 'singular'],
    compreendo: ['compreender', 1, 'singular'], compreende: ['compreender', 3, 'singular'], compreendem: ['compreender', 3, 'plural'], compreendeu: ['compreender', 3, 'singular']
  };

  /* Formas finitas frequentes no subjuntivo (e indicativo de apoio) usadas em adverbiais concessivas, finais e condicionais. */
  var SUBJUNCTIVE_FINITE = [
    'seja', 'sejam', 'fosse', 'fossem', 'esteja', 'estejam', 'estivesse', 'estivessem',
    'tenha', 'tenham', 'tivesse', 'tivessem', 'haja', 'houvesse',
    'faça', 'façam', 'fizesse', 'fizessem', 'possa', 'possam', 'pudesse', 'pudessem',
    'saiba', 'saibam', 'soubesse', 'soubessem', 'venha', 'venham', 'viesse', 'viessem',
    'vá', 'vão', 'dê', 'deem', 'traga', 'tragam', 'diga', 'digam', 'dissesse', 'dissessem',
    'chova', 'chovesse', 'cante', 'cantem', 'cantasse', 'trabalhe', 'trabalhem', 'trabalhasse',
    'leia', 'leiam', 'lesse', 'escreva', 'escrevam', 'escrevesse', 'chegue', 'cheguem', 'chegasse',
    'saia', 'saiam', 'saísse', 'estude', 'estudem', 'estudasse', 'melhore', 'melhorem', 'melhorasse',
    'cresça', 'cresçam', 'crescesse', 'fale', 'falem', 'falasse', 'viva', 'vivam', 'vivesse',
    'corra', 'corram', 'caia', 'caiam', 'siga', 'sigam', 'invista', 'invistam', 'garanta', 'garantam',
    'mude', 'mudem', 'passe', 'passem', 'fique', 'fiquem', 'exista', 'existam', 'ocorra', 'ocorram',
    'permita', 'permitam', 'insista', 'insistam', 'precise', 'precisem', 'mantenha', 'mantenham',
    'reduza', 'reduzam', 'amplie', 'ampliem', 'diminua', 'diminuam', 'aconteça', 'aconteçam',
    'termine', 'terminem', 'comece', 'comecem', 'alcance', 'alcancem', 'aprenda', 'aprendam',
    'sopre', 'soprem', 'brilhe', 'brilhem', 'volte', 'voltem', 'continue', 'continuem'
  ];

  /* Conjunções/locuções estritamente subordinativas adverbiais (ordenar mais longas primeiro para longest match).
   * Exclui deliberadamente "que", "se", "como", "quando", "porque", "pois" isolados por ambiguidade. */
  var ADVERBIAL_CONJUNCTIONS = [
    { tokens: ['a', 'não', 'ser', 'que'], kind: 'condicional' },
    { tokens: ['a', 'fim', 'de', 'que'], kind: 'final' },
    { tokens: ['a', 'menos', 'que'], kind: 'condicional' },
    { tokens: ['uma', 'vez', 'que'], kind: 'causal' },
    { tokens: ['se', 'bem', 'que'], kind: 'concessiva' },
    { tokens: ['ainda', 'que'], kind: 'concessiva' },
    { tokens: ['mesmo', 'que'], kind: 'concessiva' },
    { tokens: ['posto', 'que'], kind: 'concessiva' },
    { tokens: ['visto', 'que'], kind: 'causal' },
    { tokens: ['já', 'que'], kind: 'causal' },
    { tokens: ['dado', 'que'], kind: 'causal' },
    { tokens: ['contanto', 'que'], kind: 'condicional' },
    { tokens: ['desde', 'que'], kind: 'condicional' },
    { tokens: ['salvo', 'se'], kind: 'condicional' },
    { tokens: ['para', 'que'], kind: 'final' },
    { tokens: ['assim', 'que'], kind: 'temporal' },
    { tokens: ['logo', 'que'], kind: 'temporal' },
    { tokens: ['antes', 'que'], kind: 'temporal' },
    { tokens: ['depois', 'que'], kind: 'temporal' },
    { tokens: ['sempre', 'que'], kind: 'temporal' },
    { tokens: ['embora'], kind: 'concessiva' },
    { tokens: ['conquanto'], kind: 'concessiva' },
    { tokens: ['porquanto'], kind: 'causal' },
    { tokens: ['enquanto'], kind: 'temporal' },
    { tokens: ['caso'], kind: 'condicional' }
  ];

  var CASO_DETS = ['o', 'um', 'este', 'esse', 'aquele', 'meu', 'seu', 'nosso', 'no', 'do', 'ao', 'pelo', 'neste', 'nesse', 'naquele', 'deste', 'desse', 'cada', 'outro', 'todo', 'nenhum', 'algum'];

  function has(list, v) { return list.indexOf(v) !== -1; }
  function span(text, a, b, role) { return { start: a, end: b, snippet: text.slice(a, b), role: role }; }
  function one(findings, feature) { var found = findings.filter(function (f) { return f.feature === feature; }); return found.length === 1 ? found[0] : null; }
  function isSpaceOnly(s) { return /^[ \t\u00a0]+$/.test(s); }
  function isCommaGap(s) { return /^,[ \t\u00a0]+$/.test(s); }

  function probeSubject(prefix, predicate) {
    /* Cópia de trabalho para testar relações; nunca devolvida como trecho do autor. */
    var text = prefix + ' ' + predicate, findings = E.syntaxRelations.analyze(text, 100);
    var subject = one(findings, 'Sujeito'), verb = one(findings, 'Núcleo verbal') || one(findings, 'Verbo de ligação') || one(findings, 'Locução verbal');
    return findings.coverageInfo.constructions === 1 && subject && subject.start === 0 && subject.end === prefix.length && verb ? { findings: findings, verb: verb, subject: subject } : null;
  }
  function probeObject(innerText, prefix) {
    var objLower = prefix.toLowerCase();
    var text = innerText + ' ' + objLower, findings = E.syntaxRelations.analyze(text, 100);
    if (findings.coverageInfo.constructions !== 1) { return null; }
    var subject = one(findings, 'Sujeito');
    var verb = one(findings, 'Núcleo verbal') || one(findings, 'Locução verbal');
    var obj = one(findings, 'Objeto direto');
    if (!subject || subject.start !== 0 || !verb || !obj) { return null; }
    if (obj.start !== innerText.length + 1 || obj.end !== text.length) { return null; }
    return { findings: findings, verb: verb, subject: subject };
  }
  function probeLocative(innerText) {
    var findings = E.syntaxRelations.analyze(innerText, 100);
    if (findings.coverageInfo.constructions !== 1) { return null; }
    var subject = one(findings, 'Sujeito');
    var verb = one(findings, 'Núcleo verbal') || one(findings, 'Verbo de ligação') || one(findings, 'Locução verbal');
    if (!subject || subject.start !== 0 || !verb) { return null; }
    if (findings.some(function (f) { return f.feature === 'Adjunto adverbial'; })) { return null; }
    return { findings: findings, verb: verb, subject: subject };
  }

  /* 1. Relativas restritivas (sem vírgula — PTBR-ORA-001..003, lógica original preservada) */
  function matchRestrictive(text, ts) {
    var i, q = -1, relWord = '', matches = [], n = ts.length;
    if (n > 24 || n < 5) { return null; }
    for (i = 0; i < n; i++) {
      if (ts[i].value === 'que' || ts[i].value === 'onde') {
        if (q >= 0) { return null; }
        q = i; relWord = ts[i].value;
      }
    }
    if (q !== 2 || ARTICLES.indexOf(ts[0].value) < 0) { return null; }
    var prefix = text.slice(ts[0].start, ts[1].end);
    for (i = q + 2; i < n; i++) {
      var outer = probeSubject(prefix, text.slice(ts[i].start, ts[n - 1].end));
      if (!outer) { continue; }
      var innerText = text.slice(ts[q + 1].start, ts[i - 1].end);
      if (relWord === 'que') {
        var innerSubj = probeSubject(prefix, innerText);
        if (innerSubj && !innerSubj.findings.some(function (f) { return f.feature === 'Objeto direto' || f.feature === 'Objeto indireto'; })) {
          matches.push({ mode: 'restritiva', q: q, end: i, kind: 'sujeito', relWord: 'que', inner: innerSubj, outer: outer, prefixLength: prefix.length, innerShift: ts[q + 1].start - prefix.length - 1 });
        }
        if (i - (q + 1) >= 2) {
          var innerObj = probeObject(innerText, prefix);
          if (innerObj) {
            matches.push({ mode: 'restritiva', q: q, end: i, kind: 'objeto direto', relWord: 'que', inner: innerObj, outer: outer, prefixLength: prefix.length, innerShift: ts[q + 1].start });
          }
        }
      } else if (relWord === 'onde') {
        if (LOCATIVE_NOUNS.indexOf(ts[1].value) >= 0 && i - (q + 1) >= 2) {
          var innerLoc = probeLocative(innerText);
          if (innerLoc) {
            matches.push({ mode: 'restritiva', q: q, end: i, kind: 'adjunto adverbial de lugar', relWord: 'onde', inner: innerLoc, outer: outer, prefixLength: prefix.length, innerShift: ts[q + 1].start });
          }
        }
      }
    }
    return matches.length === 1 ? matches[0] : null;
  }

  /* 2. Relativas explicativas entre EXATAMENTE duas vírgulas (PTBR-ORA-004):
   *    [Artigo + Substantivo], [que|onde + subordinada], [Predicado principal] */
  function matchExplicative(text, ts, commaGaps) {
    if (commaGaps.length !== 2) { return null; }
    var n = ts.length, q = 2, relWord, endIdx = commaGaps[1];
    if (n > 24 || n < 5) { return null; }
    if (commaGaps[0] !== 2 || endIdx < q + 2 || endIdx >= n) { return null; }
    relWord = ts[q].value;
    if (relWord !== 'que' && relWord !== 'onde') { return null; }
    if (ARTICLES.indexOf(ts[0].value) < 0) { return null; }
    for (var k = 0; k < n; k++) {
      if (k !== q && (ts[k].value === 'que' || ts[k].value === 'onde')) { return null; }
    }
    var prefix = text.slice(ts[0].start, ts[1].end);
    var outer = probeSubject(prefix, text.slice(ts[endIdx].start, ts[n - 1].end));
    if (!outer) { return null; }
    var innerText = text.slice(ts[q + 1].start, ts[endIdx - 1].end);
    var matches = [];
    if (relWord === 'que') {
      var innerSubj = probeSubject(prefix, innerText);
      if (innerSubj && !innerSubj.findings.some(function (f) { return f.feature === 'Objeto direto' || f.feature === 'Objeto indireto'; })) {
        matches.push({ mode: 'explicativa', q: q, end: endIdx, kind: 'sujeito', relWord: 'que', inner: innerSubj, outer: outer, prefixLength: prefix.length, innerShift: ts[q + 1].start - prefix.length - 1 });
      }
      if (endIdx - (q + 1) >= 2) {
        var innerObj = probeObject(innerText, prefix);
        if (innerObj) {
          matches.push({ mode: 'explicativa', q: q, end: endIdx, kind: 'objeto direto', relWord: 'que', inner: innerObj, outer: outer, prefixLength: prefix.length, innerShift: ts[q + 1].start });
        }
      }
    } else if (relWord === 'onde') {
      if (LOCATIVE_NOUNS.indexOf(ts[1].value) >= 0 && endIdx - (q + 1) >= 2) {
        var innerLoc = probeLocative(innerText);
        if (innerLoc) {
          matches.push({ mode: 'explicativa', q: q, end: endIdx, kind: 'adjunto adverbial de lugar', relWord: 'onde', inner: innerLoc, outer: outer, prefixLength: prefix.length, innerShift: ts[q + 1].start });
        }
      }
    }
    return matches.length === 1 ? matches[0] : null;
  }

  /* 3. Contraste "que" conjunção integrante — substantiva objetiva direta (PTBR-ORA-005) */
  function integranteVerbReadings(word) {
    var out = [], L = E.syntaxLexicon, i, r;
    if (L && L.verbReadings) {
      var lv = L.verbReadings(word);
      for (i = 0; i < lv.length; i += 1) {
        if (has(INTEGRANTE_LEMMAS, lv[i][0]) && lv[i][1].indexOf('indicativo:') === 0) {
          out.push({ lemma: lv[i][0], person: lv[i][2], number: lv[i][3] });
        }
      }
    }
    if (!out.length && own.call(EXTRA_INTEGRANTE_FORMS, word)) {
      r = EXTRA_INTEGRANTE_FORMS[word];
      out.push({ lemma: r[0], person: r[1], number: r[2] });
    }
    if (!out.length && E.lookupMorphology) {
      var mr = E.lookupMorphology(word);
      for (i = 0; i < mr.length; i += 1) {
        if (mr[i].pos === 'VERB' && has(INTEGRANTE_LEMMAS, mr[i].lemma) && mr[i].features.indexOf('Mood=Ind') !== -1) {
          var pM = mr[i].features.match(/Person=([123])/);
          var nM = mr[i].features.match(/Number=(Sing|Plur)/);
          if (pM && nM) {
            out.push({ lemma: mr[i].lemma, person: Number(pM[1]), number: nM[1] === 'Plur' ? 'plural' : 'singular' });
          }
        }
      }
    }
    return out;
  }

  function subjectAgreementInfo(text, ts, start, end) {
    var L = E.syntaxLexicon;
    if (end <= start) { return null; }
    var len = end - start;
    if (len === 1) {
      var pr = E.maturationData && E.maturationData.subjects ? E.maturationData.subjects[ts[start].value] : null;
      if (pr) { return { person: pr[0], number: pr[1] }; }
      if (L && L.isProperName && L.isProperName(ts[start].value) && /^[A-ZÀ-ÖØ-Þ]/.test(text.charAt(ts[start].start))) {
        return { person: 3, number: 'singular' };
      }
      return null;
    }
    if (len === 2 || len === 3) {
      var art = L && L.articleReading ? L.articleReading(ts[start].value) : null;
      if (!art) { return null; }
      var nounWord = ts[start + 1].value;
      var nr = L && L.nounReadings ? L.nounReadings(nounWord) : [];
      var matchN = nr.some(function (r) { return r.gender === art[0] && r.number === art[1]; });
      if (!matchN && L && L.p01NounReading && L.p01NounReading(nounWord, art[0], art[1])) { matchN = true; }
      if (!matchN && E.lookupMorphology) {
        var mr = E.lookupMorphology(nounWord);
        var reqNum = art[1] === 'plural' ? 'Number=Plur' : 'Number=Sing';
        matchN = mr.some(function (r) { return r.pos === 'NOUN' && r.features.indexOf(reqNum) !== -1; });
      }
      if (!matchN) { return null; }
      if (len === 3) {
        var adjOk = (L && L.adjectiveReading && L.adjectiveReading(ts[start + 2].value)) ||
          (E.grammarData && has(E.grammarData.classes.adjetivo, ts[start + 2].value));
        if (!adjOk) { return null; }
      }
      return { person: 3, number: art[1] };
    }
    return null;
  }

  function matchIntegrante(text, ts) {
    var n = ts.length, i, q = -1;
    if (n > 24 || n < 5) { return null; }
    for (i = 0; i < n; i += 1) {
      if (ts[i].value === 'que') {
        if (q >= 0) { return null; }
        q = i;
      }
    }
    if (q < 2 || n - q < 3) { return null; }
    var verbIdx = q - 1;
    var verbTok = ts[verbIdx];
    /* Se a forma imediatamente antes de "que" tiver leitura nominal no léxico sintático, evitar ambiguidade com relativa. */
    if (E.syntaxLexicon && E.syntaxLexicon.nounReadings && E.syntaxLexicon.nounReadings(verbTok.value).length > 0) {
      return null;
    }
    var vReads = integranteVerbReadings(verbTok.value);
    if (!vReads.length) { return null; }

    /* Opcionalmente aceitar "não" imediatamente antes do verbo principal ("Eu não sei que..."). */
    var subjEnd = verbIdx;
    if (subjEnd >= 2 && ts[subjEnd - 1].value === 'não') { subjEnd -= 1; }
    var subjInfo = subjectAgreementInfo(text, ts, 0, subjEnd);
    if (!subjInfo) { return null; }
    var agreed = vReads.some(function (r) { return r.person === subjInfo.person && r.number === subjInfo.number; });
    if (!agreed) { return null; }

    /* Validar a oração subordinada substantiva inteira via M03 (sujeito + verbo finito). */
    var subText = text.slice(ts[q + 1].start, ts[n - 1].end);
    var subFindings = E.syntaxRelations.analyze(subText, 100);
    if (!subFindings || !subFindings.coverageInfo || subFindings.coverageInfo.constructions !== 1) { return null; }
    var subVerb = one(subFindings, 'Núcleo verbal') || one(subFindings, 'Verbo de ligação') || one(subFindings, 'Locução verbal') || one(subFindings, 'Locução passiva');
    if (!subVerb) { return null; }

    return {
      mode: 'integrante',
      q: q,
      verbIdx: verbIdx,
      subShift: ts[q + 1].start,
      subVerb: subVerb,
      lemma: vReads[0].lemma
    };
  }

  /* 4. Subordinada adverbial por conjunção/locução inequívoca (PTBR-ORA-006) */
  function findClauseFiniteVerb(clauseText, clauseTs, allowSubjunctive) {
    if (!clauseTs.length) { return null; }
    /* 1. Tentar leitura completa via M03 (indicativo) */
    var syn = E.syntaxRelations.analyze(clauseText, 100);
    if (syn && syn.coverageInfo && syn.coverageInfo.constructions === 1) {
      var sv = one(syn, 'Núcleo verbal') || one(syn, 'Verbo de ligação') || one(syn, 'Locução verbal') || one(syn, 'Locução passiva');
      if (sv) {
        return { start: clauseTs[0].start + sv.start, end: clauseTs[0].start + sv.end, snippet: sv.snippet };
      }
    }
    /* 2. Buscar verbo finito inequívoco na lista fechada (subjuntivo/indicativo) ou PortiLexicon/syntaxLexicon */
    var L = E.syntaxLexicon, hits = [], i, w, isVerb, hasNoun;
    for (i = 0; i < clauseTs.length; i += 1) {
      w = clauseTs[i].value;
      isVerb = false;
      hasNoun = !!(L && L.nounReadings && L.nounReadings(w).length > 0);
      if (allowSubjunctive && has(SUBJUNCTIVE_FINITE, w)) {
        isVerb = true;
      } else if (!hasNoun && L && L.verbReadings && L.verbReadings(w).length > 0) {
        isVerb = true;
      } else if (!hasNoun && own.call(EXTRA_INTEGRANTE_FORMS, w)) {
        isVerb = true;
      } else if (!hasNoun && E.lookupMorphology) {
        var mr = E.lookupMorphology(w), hasFin = false, hasOther = false;
        for (var j = 0; j < mr.length; j += 1) {
          if (mr[j].pos === 'NOUN' || mr[j].pos === 'ADJ' || mr[j].pos === 'ADP' || mr[j].pos === 'DET' || mr[j].pos === 'PRON') { hasOther = true; }
          if ((mr[j].pos === 'VERB' || mr[j].pos === 'AUX') && mr[j].features.indexOf('VerbForm=Fin') !== -1) {
            if (allowSubjunctive || mr[j].features.indexOf('Mood=Ind') !== -1) { hasFin = true; }
          }
        }
        if (hasFin && !hasOther) { isVerb = true; }
      }
      if (isVerb) {
        hits.push({ start: clauseTs[i].start, end: clauseTs[i].end, snippet: clauseText.slice(clauseTs[i].start - clauseTs[0].start, clauseTs[i].end - clauseTs[0].start) });
      }
    }
    return hits.length === 1 ? hits[0] : null;
  }

  function matchAdverbial(text, ts, commaGaps) {
    var n = ts.length, i, c, len, ok, found = [];
    if (n > 28 || n < 4 || commaGaps.length > 1) { return null; }

    /* Localizar todas as conjunções/locuções adverbiais inequívocas (longest match). */
    for (i = 0; i < n; i += 1) {
      for (c = 0; c < ADVERBIAL_CONJUNCTIONS.length; c += 1) {
        var spec = ADVERBIAL_CONJUNCTIONS[c];
        len = spec.tokens.length;
        if (i + len > n) { continue; }
        ok = true;
        for (var k = 0; k < len; k += 1) {
          if (ts[i + k].value !== spec.tokens[k]) { ok = false; break; }
          if (k > 0 && !isSpaceOnly(text.slice(ts[i + k - 1].end, ts[i + k].start))) { ok = false; break; }
        }
        if (!ok) { continue; }
        /* Bloquear "caso" substantivo precedido de determinante ("o caso", "esse caso"). */
        if (len === 1 && spec.tokens[0] === 'caso' && i > 0 && has(CASO_DETS, ts[i - 1].value)) { continue; }
        found.push({ startIdx: i, endIdx: i + len, kind: spec.kind, label: spec.tokens.join(' ') });
        i += len - 1;
        break;
      }
    }
    if (found.length !== 1) { return null; }
    var hit = found[0];

    /* Bloquear qualquer outro "que" fora da própria locução (evita encaixamento múltiplo). */
    for (i = 0; i < n; i += 1) {
      if ((i < hit.startIdx || i >= hit.endIdx) && ts[i].value === 'que') { return null; }
    }

    var subTs, mainTs, subStartTok, subEndTok, mainStartTok, mainEndTok, position;
    if (hit.startIdx === 0) {
      /* Anteposta: exige exatamente 1 vírgula separando a subordinada da principal. */
      if (commaGaps.length !== 1) { return null; }
      var split = commaGaps[0];
      if (split <= hit.endIdx || split >= n) { return null; }
      position = 'anteposta';
      subStartTok = hit.startIdx; subEndTok = split;
      mainStartTok = split; mainEndTok = n;
      subTs = ts.slice(hit.endIdx, split);
      mainTs = ts.slice(split, n);
    } else {
      /* Posposta: sem vírgula OU exatamente 1 vírgula imediatamente antes da conjunção. */
      if (commaGaps.length === 1 && commaGaps[0] !== hit.startIdx) { return null; }
      if (hit.startIdx < 2 || hit.endIdx >= n) { return null; }
      position = 'posposta';
      mainStartTok = 0; mainEndTok = hit.startIdx;
      subStartTok = hit.startIdx; subEndTok = n;
      mainTs = ts.slice(0, hit.startIdx);
      subTs = ts.slice(hit.endIdx, n);
    }

    if (!subTs.length || !mainTs.length) { return null; }
    var subBodyText = text.slice(subTs[0].start, subTs[subTs.length - 1].end);
    var mainBodyText = text.slice(mainTs[0].start, mainTs[mainTs.length - 1].end);
    var subVerb = findClauseFiniteVerb(subBodyText, subTs, true);
    var mainVerb = findClauseFiniteVerb(mainBodyText, mainTs, false);
    if (!subVerb || !mainVerb) { return null; }

    return {
      mode: 'adverbial',
      kind: hit.kind,
      label: hit.label,
      position: position,
      conjStart: ts[hit.startIdx].start,
      conjEnd: ts[hit.endIdx - 1].end,
      subStart: ts[subStartTok].start,
      subEnd: ts[subEndTok - 1].end,
      mainStart: ts[mainStartTok].start,
      mainEnd: ts[mainEndTok - 1].end,
      subVerb: subVerb,
      mainVerb: mainVerb
    };
  }

  function analyze(text, cap) {
    if (typeof text !== 'string') { throw new Error('A análise precisa receber texto.'); }
    cap = typeof cap === 'number' && cap > 0 ? Math.min(100, Math.floor(cap)) : 100;
    var cut = text.slice(0, 8000), tokens = E.reading.tokens(cut), partial = cut.length < text.length;
    if (tokens.length > 1600) { cut = cut.slice(0, tokens[1600].start); partial = true; }
    var clean = E.protectedText(cut), out = [], unsupported = 0, truncated = 0, capped = false;
    E.reading.sentences(cut).forEach(function (segment) {
      var raw = cut.slice(segment.start, segment.end), stop = segment.end, tail = cut.slice(segment.end);
      var complete = /[\r\n]/.test(tail) || /[.!?…;]$/.test(raw) && (segment.end < cut.length || /^[\s.!?…;]/.test(text.charAt(cut.length)));
      if (partial && /^\s*$/.test(tail) && !complete) { truncated++; return; }
      if (raw.length > 1000 || clean.slice(segment.start, segment.end) !== raw) { unsupported++; return; }
      /* Fora de diálogos com travessão ou interrogações diretas (para adverbiais/integrantes). */
      var isQuestion = /\?\s*$/.test(raw);
      var terminal = raw.match(/[.!?…;]+\s*$/); if (terminal) { stop = segment.start + terminal.index; }
      var ts = E.reading.tokens(cut.slice(segment.start, stop)); if (!ts.length) { return; }
      ts.forEach(function (t) { t.start += segment.start; t.end += segment.start; });
      if (!/^\s*$/.test(cut.slice(segment.start, ts[0].start)) || !/^\s*$/.test(cut.slice(ts[ts.length - 1].end, stop))) {
        unsupported++; return;
      }

      /* Inspecionar todos os separadores entre tokens: aceitar apenas espaços horizontais ou vírgulas ", ". */
      var commaGaps = [], spacesOnly = true, gapsValid = true;
      for (var j = 1; j < ts.length; j += 1) {
        var gap = cut.slice(ts[j - 1].end, ts[j].start);
        if (isSpaceOnly(gap)) { continue; }
        spacesOnly = false;
        if (isCommaGap(gap)) { commaGaps.push(j); }
        else { gapsValid = false; break; }
      }
      if (!gapsValid) { unsupported++; return; }

      var r = null;
      if (spacesOnly) {
        r = matchRestrictive(cut, ts);
        if (!r && !isQuestion) { r = matchIntegrante(cut, ts); }
        if (!r && !isQuestion) { r = matchAdverbial(cut, ts, commaGaps); }
      } else {
        if (commaGaps.length === 2) { r = matchExplicative(cut, ts, commaGaps); }
        if (!r && !isQuestion && commaGaps.length === 1) { r = matchAdverbial(cut, ts, commaGaps); }
      }

      if (!r) { unsupported++; return; }
      if (out.length >= cap) { capped = true; return; }

      var clauseSpan = span(text, ts[0].start, ts[ts.length - 1].end, 'Período examinado');

      /* Emissão 1: Relativas restritivas (001..003) e explicativas (004) */
      if (r.mode === 'restritiva' || r.mode === 'explicativa') {
        var rel = ts[r.q], ante = span(text, ts[0].start, ts[1].end, 'Antecedente'), head = span(text, ts[1].start, ts[1].end, 'Núcleo do antecedente');
        var outerShift = ts[r.end].start - r.prefixLength - 1;
        var iv = r.inner.verb, ov = r.outer.verb;
        var verb = span(text, iv.start + r.innerShift, iv.end + r.innerShift, 'Verbo da relativa');
        var mainVerb = span(text, ov.start + outerShift, ov.end + outerShift, 'Verbo da principal');
        var roleTag = r.kind === 'objeto direto' ? 'Relativo: objeto direto' : (r.kind === 'adjunto adverbial de lugar' ? 'Relativo: lugar' : 'Relativo: sujeito');
        var ruleId = r.mode === 'explicativa' ? 'PTBR-ORA-004'
          : (r.kind === 'objeto direto' ? 'PTBR-ORA-002' : (r.kind === 'adjunto adverbial de lugar' ? 'PTBR-ORA-003' : 'PTBR-ORA-001'));
        var pronoun = span(text, rel.start, rel.end, roleTag), end = ts[r.end - 1].end;
        var isExp = r.mode === 'explicativa';
        var verbAction = isExp ? 'explica ou amplia entre vírgulas o antecedente' : 'delimita o antecedente';
        var obs = r.kind === 'objeto direto'
          ? '“' + text.slice(rel.start, end) + '” ' + verbAction + ' “' + ante.snippet + '”. Nesta hipótese, “que” retoma “' + head.snippet + '” e atua como objeto direto de “' + verb.snippet + '”.'
          : r.kind === 'adjunto adverbial de lugar'
            ? '“' + text.slice(rel.start, end) + '” ' + verbAction + ' de lugar “' + ante.snippet + '”. Nesta hipótese, “onde” retoma “' + head.snippet + '” como adjunto adverbial de lugar junto a “' + verb.snippet + '”.'
            : '“' + text.slice(rel.start, end) + '” ' + verbAction + ' “' + ante.snippet + '”. Nesta hipótese, “que” retoma “' + head.snippet + '” e é sujeito de “' + verb.snippet + '”.';
        out.push(E.instruments.finding('relativas', ruleId, text, rel.start, end,
          isExp ? 'Oração adjetiva explicativa: uma leitura possível.' : 'Oração adjetiva restritiva: uma leitura possível.',
          obs,
          isExp
            ? 'As duas vírgulas isolam a oração explicativa após o antecedente “' + ante.snippet + '”, mantendo o vínculo com o verbo principal “' + mainVerb.snippet + '”.'
            : 'O antecedente integra o sujeito da principal, cujo verbo é “' + mainVerb.snippet + '”. A função do relativo foi verificada separadamente dentro da subordinada. Os dois predicados e uma única fronteira foram compatíveis com o recorte.',
          'A leitura considera o vínculo com o antecedente e a pontuação presente; não corrige vírgulas nem presume a intenção do autor. Outros contextos ou sentidos podem exigir outra análise.',
          limit, source, {
            feature: isExp ? 'Oração adjetiva explicativa' : 'Oração adjetiva restritiva',
            analysisStatus: 'contextual',
            subordCategory: isExp ? 'adjetiva-explicativa' : 'adjetiva-restritiva',
            relativeFunction: r.kind,
            relativeType: isExp ? 'explicativa' : 'restritiva',
            nodeId: 'rel-' + rel.start, parentId: 'periodo-' + ts[0].start,
            head: span(text, rel.start, rel.end, roleTag), clause: clauseSpan,
            components: [pronoun, span(text, verb.start, verb.end, verb.role)], context: [ante, head, verb, mainVerb]
          }));
        return;
      }

      /* Emissão 2: Subordinada substantiva objetiva direta — contraste "que" integrante (PTBR-ORA-005) */
      if (r.mode === 'integrante') {
        var conjTok = ts[r.q];
        var mainClauseSpan = span(text, ts[0].start, ts[r.verbIdx].end, 'Oração principal');
        var regentVerbSpan = span(text, ts[r.verbIdx].start, ts[r.verbIdx].end, 'Verbo da principal');
        var subVerbSpan = span(text, r.subVerb.start + r.subShift, r.subVerb.end + r.subShift, 'Verbo da subordinada');
        var conjSpan = span(text, conjTok.start, conjTok.end, 'Conjunção integrante');
        var subEnd = ts[ts.length - 1].end;
        out.push(E.instruments.finding('relativas', 'PTBR-ORA-005', text, conjTok.start, subEnd,
          'Oração subordinada substantiva (conjunção integrante “que”).',
          '“' + text.slice(conjTok.start, subEnd) + '” completa o verbo “' + regentVerbSpan.snippet + '” como objeto direto oracional. Aqui “que” é conjunção integrante — não é pronome relativo e não retoma antecedente nominal.',
          'Teste prático de contraste: toda a oração subordinada pode ser substituída por “isso” (“' + mainClauseSpan.snippet + ' isso”).',
          'A classificação segue a regência transitiva direta do verbo declarativo/cognitivo no indicativo; construções enfáticas ou estilísticas podem sustentar outras leituras.',
          limit, source, {
            feature: 'Oração subordinada substantiva objetiva direta',
            analysisStatus: 'contextual',
            subordCategory: 'integrante',
            relativeFunction: 'conjunção integrante',
            relativeType: 'substantiva-objetiva-direta',
            nodeId: 'int-' + conjTok.start, parentId: 'periodo-' + ts[0].start,
            head: conjSpan, clause: clauseSpan,
            components: [conjSpan, subVerbSpan],
            context: [mainClauseSpan, span(text, ts[r.verbIdx].start, ts[r.verbIdx].end, 'Verbo regente'), subVerbSpan, regentVerbSpan]
          }));
        return;
      }

      /* Emissão 3: Subordinada adverbial por conjunção/locução inequívoca (PTBR-ORA-006) */
      if (r.mode === 'adverbial') {
        var advConjSpan = span(text, r.conjStart, r.conjEnd, 'Conjunção adverbial (' + r.kind + ')');
        var advMainSpan = span(text, r.mainStart, r.mainEnd, 'Oração principal');
        var advSubVerbSpan = span(text, r.subVerb.start, r.subVerb.end, 'Verbo da subordinada');
        var advMainVerbSpan = span(text, r.mainVerb.start, r.mainVerb.end, 'Verbo da principal');
        out.push(E.instruments.finding('relativas', 'PTBR-ORA-006', text, r.subStart, r.subEnd,
          'Oração subordinada adverbial (' + r.kind + '): uma leitura possível.',
          '“' + text.slice(r.subStart, r.subEnd) + '” é introduzida por “' + advConjSpan.snippet + '” (' + r.kind + ', posição ' + r.position + '), subordinando-se à oração principal “' + advMainSpan.snippet + '”.',
          'Ambas as orações possuem núcleo verbal finito verificável (“' + advSubVerbSpan.snippet + '” e “' + advMainVerbSpan.snippet + '”), estabelecendo relação circunstancial de ' + r.kind + '.',
          'A classificação segue o valor gramatical padrão da conjunção; contextos argumentativos e literários podem acrescentar matizes.',
          limit, source, {
            feature: 'Oração subordinada adverbial (' + r.kind + ')',
            analysisStatus: 'contextual',
            subordCategory: 'adverbial',
            subordKind: r.kind,
            relativeFunction: 'subordinada adverbial ' + r.kind,
            relativeType: 'adverbial-' + r.kind,
            nodeId: 'adv-' + r.subStart, parentId: 'periodo-' + ts[0].start,
            head: advConjSpan, clause: clauseSpan,
            components: [advConjSpan, advSubVerbSpan],
            context: [advMainSpan, advConjSpan, advSubVerbSpan, advMainVerbSpan]
          }));
      }
    });
    out.coverageInfo = {
      version: version, scope: { start: 0, end: cut.length, total: text.length, partial: partial },
      work: { characters: cut.length, tokens: Math.min(tokens.length, 1600), maxCharacters: 8000, maxTokens: 1600 },
      relatives: out.length, unsupported: unsupported, truncated: truncated, outputLimited: capped,
      summary: 'Subordinação e relativas: ' + out.length + ' ocorrência(s) no recorte (restritivas, explicativas, integrantes e adverbiais); ' + unsupported + ' segmento(s) sem decisão; ' + truncated + ' segmento(s) cortado(s). Recorte 0–' + cut.length + ' de ' + text.length + ' unidades UTF-16.' + (partial ? ' Exame parcial: selecione outro trecho para continuar.' : '') + (capped ? ' Limite de apresentação atingido.' : '')
    };
    return out;
  }
  E.relativeClauses = { version: version, analyze: analyze };
  (E.extensions = E.extensions || []).push(function (register) { register({ id: 'relativas', analyze: analyze }); });
  E.lensCatalog.push({ id: 'relativas', group: 'Gramática', minimum: 4, scope: limit });
}(typeof window !== 'undefined' ? window : this));
