/* Lente Coesão e conectivos (M06 v1 / P08 — PTBR-COE-001..005).
 * Radiografia determinística de parágrafos, operadores inter/intraparágrafos,
 * repetição de conectivos e queísmo. ES5 estrito, sem DOM/Storage/rede, manuscrito imutável. */
(function (root) {
  'use strict';
  var E = root.Escr;
  if (!E || !E.instruments || !E.reading || !E.cohesionData) { return; }
  var S = E.instruments, R = E.reading, D = E.cohesionData;
  var own = Object.prototype.hasOwnProperty;

  function splitParagraphs(text) {
    var out = [], start = 0, re = /\r?\n[ \t]*\r?\n/g, m;
    while ((m = re.exec(text))) {
      out.push({ start: start, end: m.index });
      start = m.index + m[0].length;
    }
    out.push({ start: start, end: text.length });
    return out;
  }

  function isDialogueLine(line) {
    return /^[ \t\u00a0]*(?:[—–]|-[ \t\u00a0]+)/.test(line);
  }

  /* Longest-match sobre tokens já normalizados em NFC (preserva offsets UTF-16 exatos em text). */
  function findConnectors(clean, ts) {
    var out = [], i, j, node, best, entry;
    for (i = 0; i < ts.length; i += 1) {
      node = D.index;
      best = null;
      for (j = i; j < ts.length && j < i + 8; j += 1) {
        if (j > i && !/^[ \t\u00a0]+$/.test(clean.slice(ts[j - 1].end, ts[j].start))) { break; }
        node = own.call(node, '$' + ts[j].value) ? node['$' + ts[j].value] : null;
        if (!node) { break; }
        if (typeof node.entry === 'number') {
          best = { entry: D.entries[node.entry], start: ts[i].start, end: ts[j].end, tokenStart: i, tokenEnd: j };
        }
      }
      if (best) {
        /* Evitar falsos positivos para "segundo" seguido de número/substantivo ordinal ("segundo plano" já foi pego pela Trie;
         * "segundo" isolado como numeral "o segundo livro" não é conector de conformidade!). */
        entry = best.entry;
        if (entry.term === 'segundo' && i > 0 && /^(?:o|um|este|esse|aquele|meu|seu|nosso|no|do|ao|pelo)$/.test(ts[i - 1].value)) {
          continue;
        }
        /* Evitar "caso" precedido de artigo/determinante ("o caso", "esse caso", "um caso", "nesse caso") — aí é substantivo! */
        if (entry.term === 'caso' && i > 0 && /^(?:o|um|este|esse|aquele|meu|seu|nosso|no|do|ao|pelo|neste|nesse|naquele|deste|desse|cada|outro|todo|nenhum|algum)$/.test(ts[i - 1].value)) {
          continue;
        }
        /* Evitar "logo" após "até" ("até logo") ou "desde" ("desde logo") fora de conclusão, e "assim" dentro de "tipo assim". */
        if (entry.term === 'logo' && i > 0 && ts[i - 1].value === 'até') { continue; }
        if (entry.term === 'assim' && i > 0 && ts[i - 1].value === 'tipo') { continue; }
        out.push(best);
        i = best.tokenEnd;
      }
    }
    return out;
  }

  function analyze(text, cap) {
    if (typeof text !== 'string') { throw new Error('A lente precisa receber texto.'); }
    var limitCap = typeof cap === 'number' && cap > 0 ? Math.min(100, Math.floor(cap)) : 100;
    var clean = E.protectedText(text);
    var rawParas = splitParagraphs(text);
    var paras = [], i, j, p, pClean, pTokens, pRaw, lines, dLines = 0, totalLines = 0, shortVerseLines = 0;
    var totalWords = 0, estimatedLines = 0;

    for (i = 0; i < rawParas.length; i += 1) {
      p = rawParas[i];
      pRaw = text.slice(p.start, p.end);
      pClean = clean.slice(p.start, p.end);
      pTokens = R.tokens(pClean);
      if (!pTokens.length) { continue; }
      for (j = 0; j < pTokens.length; j += 1) {
        pTokens[j].start += p.start;
        pTokens[j].end += p.start;
      }
      lines = pRaw.split(/\r?\n/);
      for (j = 0; j < lines.length; j += 1) {
        if (!lines[j].replace(/\s/g, '')) { continue; }
        totalLines += 1;
        if (isDialogueLine(lines[j])) { dLines += 1; }
        if (lines[j].length <= 65 && lines.length >= 2) { shortVerseLines += 1; }
      }
      var pSentences = R.sentences(pRaw).filter(function (s) { return R.tokens(pClean.slice(s.start, s.end)).length > 0; });
      var pConns = findConnectors(clean, pTokens);
      var opener = null;
      for (j = 0; j < pConns.length; j += 1) {
        /* Operador interparágrafo: aparece nas 6 primeiras palavras do parágrafo */
        if (pConns[j].tokenStart <= 5) {
          opener = pConns[j];
          break;
        }
      }
      var trimmedLen = pRaw.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').length;
      estimatedLines += Math.max(1, Math.ceil(trimmedLen / 60));
      totalWords += pTokens.length;
      paras.push({
        index: paras.length,
        start: p.start,
        end: p.end,
        firstToken: pTokens[0],
        words: pTokens.length,
        sentences: pSentences.length,
        connectors: pConns,
        opener: opener,
        isDialogue: isDialogueLine(pRaw)
      });
    }

    if (!paras.length) { return []; }

    /* Contagens globais por família e frequência por operador */
    var byFamily = {}, allConns = [], familyCount = 0;
    for (i = 0; i < paras.length; i += 1) {
      for (j = 0; j < paras[i].connectors.length; j += 1) {
        var c = paras[i].connectors[j];
        c.paragraphIndex = i;
        c.interParagraph = (i > 0 && paras[i].opener === c);
        allConns.push(c);
        if (!own.call(byFamily, c.entry.family)) { byFamily[c.entry.family] = 0; familyCount += 1; }
        byFamily[c.entry.family] += 1;
      }
    }

    /* Sinais estruturais de parágrafos */
    var singleSentenceLong = [], interOpeners = [];
    for (i = 0; i < paras.length; i += 1) {
      if (paras[i].words >= 45 && paras[i].sentences <= 1 && !paras[i].isDialogue) {
        singleSentenceLong.push(i + 1);
      }
      if (i > 0) {
        interOpeners.push({
          paragraph: i + 1,
          term: paras[i].opener ? paras[i].opener.entry.term : null,
          family: paras[i].opener ? paras[i].opener.entry.family : null
        });
      }
    }
    var singleBlockWarning = paras.length === 1 && totalWords >= 180;

    /* Distinguir prosa dissertativa/contínua de ficção com diálogos ou poesia versificada */
    var isDialogueHeavy = totalLines > 0 && (dLines / totalLines) >= 0.25;
    var isVerseLike = totalLines >= 4 && (shortVerseLines / totalLines) >= 0.6;
    var substantialParas = 0;
    for (i = 0; i < paras.length; i += 1) {
      if (paras[i].words >= 25 && !paras[i].isDialogue) { substantialParas += 1; }
    }
    var isDiscursiveProse = !isDialogueHeavy && !isVerseLike && paras.length >= 3 && substantialParas >= 3;

    var out = [];

    /* === 1. PTBR-COE-001: Panorama estrutural de parágrafos, linhas e operadores === */
    var famSummary = [], fk;
    for (fk in byFamily) {
      if (own.call(byFamily, fk)) {
        famSummary.push(D.families[fk].label.toLowerCase() + ' (' + byFamily[fk] + ')');
      }
    }
    var structNotes = [];
    if (singleBlockWarning) {
      structNotes.push('Todo o texto está em um único bloco de ' + totalWords + ' palavras — dividir em parágrafos ajuda a organizar ideias.');
    }
    if (singleSentenceLong.length) {
      structNotes.push('Parágrafo(s) ' + singleSentenceLong.join(', ') + ' têm >= 45 palavras em um único período (vale revisar pausas e fôlego).');
    }
    var obs001 = paras.length + ' parágrafo(s), ' + totalWords + ' palavras disponíveis (~' + estimatedLines + ' linhas em folha de 60 caracteres/linha) e ' + allConns.length + ' operador(es)/conectivo(s) em ' + familyCount + ' família(s)' +
      (famSummary.length ? ': ' + famSummary.join('; ') + '.' : '.') +
      (structNotes.length ? ' ' + structNotes.join(' ') : '');

    out.push(S.finding('coesao', 'PTBR-COE-001', text, paras[0].firstToken.start, paras[0].firstToken.end,
      'Panorama de coesão: ' + paras.length + ' parágrafo(s), ~' + estimatedLines + ' linhas, ' + allConns.length + ' conectivo(s).',
      obs001,
      'Use este mapa para observar como as ideias se encadeiam entre e dentro dos parágrafos. Em redações dissertativas (ENEM C4 / PAEBES C4), variedade de operadores e equilíbrio de parágrafos fortalecem a progressão.',
      'A contagem não atribui nota nem substitui a leitura da coerência temática; textos literários e poéticos podem operar com justaposição sem conectivos explícitos.',
      'Baseada no inventário local de ' + D.entries.length + ' conectivos em 9 famílias e estimativa de 60 caracteres por linha. Não resolve anáforas pronominais nem coerência semântica profunda.',
      D.source, {
        severity: 'informação',
        confidence: 'alta',
        feature: 'Panorama de coesão',
        metrics: {
          paragraphs: paras.length,
          words: totalWords,
          estimatedLines: estimatedLines,
          connectorsTotal: allConns.length,
          familiesUsed: familyCount,
          byFamily: byFamily,
          interParagraphOpeners: interOpeners,
          singleSentenceLongParagraphs: singleSentenceLong,
          singleBlockWarning: singleBlockWarning
        }
      }));

    /* === 2. PTBR-COE-002: Parágrafo sem operador explícito na abertura (somente em prosa dissertativa/contínua) === */
    if (isDiscursiveProse) {
      for (i = 1; i < paras.length && out.length < limitCap; i += 1) {
        if (!paras[i].opener && !paras[i].isDialogue) {
          out.push(S.finding('coesao', 'PTBR-COE-002', text, paras[i].firstToken.start, paras[i].firstToken.end,
            'Parágrafo ' + (i + 1) + ' inicia sem operador interparágrafo explícito.',
            'Não foi identificado conectivo do inventário nas primeiras seis palavras do parágrafo ' + (i + 1) + '.',
            'Em redações dissertativas (como ENEM C4 e PAEBES C4), abrir parágrafos de desenvolvimento e conclusão com operadores de progressão, oposição ou síntese costuma tornar o encadeamento mais nítido.',
            'Na prosa literária, crônica ou ensaio livre, a transição implícita por retomada lexical ou contraste de imagem é perfeitamente legítima.',
            'Verifica apenas as seis primeiras palavras de cada parágrafo (a partir do 2º) em prosa contínua de >= 3 parágrafos.',
            D.source, {
              severity: 'informação',
              confidence: 'moderada',
              feature: 'Elo interparágrafo',
              metrics: { paragraph: i + 1 }
            }));
        }
      }
    }

    /* === 3. PTBR-COE-003: Repetição próxima do mesmo operador/conectivo === */
    var flaggedRepeat = {};
    for (i = 0; i < paras.length && out.length < limitCap; i += 1) {
      var perPara = {};
      for (j = 0; j < paras[i].connectors.length; j += 1) {
        var term = paras[i].connectors[j].entry.term;
        if (!own.call(perPara, term)) { perPara[term] = []; }
        perPara[term].push(paras[i].connectors[j]);
      }
      var tk;
      for (tk in perPara) {
        if (own.call(perPara, tk) && perPara[tk].length >= 2 && out.length < limitCap) {
          var secondHit = perPara[tk][1];
          flaggedRepeat[i + ':' + tk] = true;
          out.push(S.finding('coesao', 'PTBR-COE-003', text, secondHit.start, secondHit.end,
            'Conectivo repetido no mesmo parágrafo: “' + text.slice(secondHit.start, secondHit.end) + '”.',
            'O operador “' + tk + '” aparece ' + perPara[tk].length + ' vezes no parágrafo ' + (i + 1) + '.',
            'Variar operadores dentro da mesma família (' + D.families[secondHit.entry.family].label.toLowerCase() + ') pode dar mais fluidez — especialmente na Competência 4 do ENEM e do PAEBES.',
            'A repetição intencional (anáfora/paralelismo) é um recurso retórico legítimo; decida ao reler em voz alta.',
            'Sinaliza apenas repetição literal do mesmo conectivo no mesmo parágrafo ou em 3 parágrafos contíguos.',
            D.source, {
              severity: 'estilo',
              confidence: 'alta',
              feature: 'Repetição de conectivo',
              metrics: { term: tk, count: perPara[tk].length, paragraph: i + 1, family: secondHit.entry.family }
            }));
        }
      }
    }
    /* Repetição do mesmo operador em 3+ parágrafos consecutivos */
    for (i = 0; i + 2 < paras.length && out.length < limitCap; i += 1) {
      var termsA = {};
      for (j = 0; j < paras[i].connectors.length; j += 1) { termsA[paras[i].connectors[j].entry.term] = true; }
      for (var tName in termsA) {
        if (!own.call(termsA, tName)) { continue; }
        var inB = false, hitC = null;
        for (j = 0; j < paras[i + 1].connectors.length; j += 1) { if (paras[i + 1].connectors[j].entry.term === tName) { inB = true; break; } }
        for (j = 0; j < paras[i + 2].connectors.length; j += 1) { if (paras[i + 2].connectors[j].entry.term === tName) { hitC = paras[i + 2].connectors[j]; break; } }
        if (inB && hitC && !flaggedRepeat[(i + 2) + ':' + tName] && out.length < limitCap) {
          flaggedRepeat[(i + 2) + ':' + tName] = true;
          out.push(S.finding('coesao', 'PTBR-COE-003', text, hitC.start, hitC.end,
            'Conectivo repetido em 3 parágrafos seguidos: “' + text.slice(hitC.start, hitC.end) + '”.',
            'O operador “' + tName + '” reaparece nos parágrafos ' + (i + 1) + ', ' + (i + 2) + ' e ' + (i + 3) + '.',
            'Alternar operadores equivalentes amplia o repertório coesivo ao longo do texto.',
            'O paralelismo entre parágrafos pode ser escolha deliberada; observe o efeito na leitura em voz alta.',
            'Verifica recorrência exata do mesmo conector em três parágrafos consecutivos.',
            D.source, {
              severity: 'estilo',
              confidence: 'alta',
              feature: 'Repetição de conectivo',
              metrics: { term: tName, consecutiveParagraphs: 3, paragraph: i + 3, family: hitC.entry.family }
            }));
        }
      }
    }

    /* === 4. PTBR-COE-004: Queísmo (3+ ocorrências de "que" na mesma frase, fora de diálogos e citações) === */
    var sents = R.sentences(text), sIdx, seg, sRaw, sClean, sTs, ques;
    for (sIdx = 0; sIdx < sents.length && out.length < limitCap; sIdx += 1) {
      seg = sents[sIdx];
      sRaw = text.slice(seg.start, seg.end);
      sClean = clean.slice(seg.start, seg.end);
      if (isDialogueLine(sRaw)) { continue; }
      sTs = R.tokens(sClean);
      ques = [];
      for (j = 0; j < sTs.length; j += 1) {
        if (sTs[j].value === 'que') {
          ques.push({ start: seg.start + sTs[j].start, end: seg.start + sTs[j].end });
        }
      }
      if (ques.length >= 3) {
        out.push(S.finding('coesao', 'PTBR-COE-004', text, ques[0].start, ques[ques.length - 1].end,
          'Encadeamento com ' + ques.length + ' ocorrências de “que” na mesma frase.',
          'A palavra “que” aparece ' + ques.length + ' vezes dentro deste mesmo período.',
          'O acúmulo de “que” (queísmo) pode pesar o ritmo da frase; experimentar dividir o período, usar pronomes relativos variados (“o qual”, “onde”) ou orações reduzidas costuma aliviar a leitura.',
          'Em certos efeitos rítmicos, enumerações ou fluxos de consciência, a repetição de “que” pode ser intencional.',
          'Conta ocorrências literais de “que” por período fora de diálogos e regiões protegidas (limiar >= 3).',
          D.source, {
            severity: 'estilo',
            confidence: 'alta',
            feature: 'Queísmo',
            metrics: { count: ques.length }
          }));
      }
    }

    /* === 5. PTBR-COE-005: Mapa de conectivos/operadores identificados no texto === */
    for (i = 0; i < allConns.length && out.length < limitCap; i += 1) {
      var conn = allConns[i];
      var fam = D.families[conn.entry.family];
      out.push(S.finding('coesao', 'PTBR-COE-005', text, conn.start, conn.end,
        fam.label + ': “' + text.slice(conn.start, conn.end) + '”.',
        (conn.interParagraph ? 'Operador de abertura do parágrafo ' + (conn.paragraphIndex + 1) + ': ' : 'Operador no parágrafo ' + (conn.paragraphIndex + 1) + ': ') +
          '“' + conn.entry.term + '” (' + fam.hint + ').',
        'Ajuda a visualizar a arquitetura argumentativa e coesiva do trecho.',
        'Alguns conectores mudam de matiz conforme o contexto; a família indica o valor mais frequente na tradição gramatical.',
        'Mapeamento lexical determinístico sobre ' + D.entries.length + ' operadores curados, fora de citações e código.',
        D.source, {
          severity: 'informação',
          confidence: 'moderada',
          feature: 'Coesão: ' + fam.label.toLowerCase(),
          metrics: {
            family: conn.entry.family,
            canonical: conn.entry.term,
            paragraphIndex: conn.paragraphIndex,
            interParagraph: conn.interParagraph
          }
        }));
    }

    return out;
  }

  (E.extensions = E.extensions || []).push(function (register) {
    register({ id: 'coesao', analyze: analyze });
  });
}(typeof window !== 'undefined' ? window : this));
