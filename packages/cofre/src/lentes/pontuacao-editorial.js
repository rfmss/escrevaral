/* Pontuação editorial (PTBR-PON-003..007) e vírgula sujeito-predicado via M03 (PTBR-PON-008).
 * ES5 estrito, sem DOM, sem Storage, sem rede, manuscrito imutável, offsets UTF-16 exatos. */
(function (root) {
  'use strict';
  var E = root.Escr;
  if (!E || !E.instruments || !E.reading) { return; }
  var S = E.instruments, R = E.reading;

  var MECH_SOURCE = {
    title: 'Convenção tipográfica e editorial PT-BR local (Lote 2 / M05) — verificação mecânica, não juízo estético.',
    url: null
  };
  var SYNTAX_SOURCE = {
    title: 'Cunha e Cintra, Nova gramática do português contemporâneo, 7ª ed., 2ª imp., 2017, p. 658 (vírgula entre sujeito e predicado); Bechara, Lições de Português pela Análise Sintática. Critério computacional conservador apoiado em M03.',
    url: null
  };

  /* Somente pronomes retos estritamente sujeito que não funcionam como vocativo isolado. */
  var SAFE_SINGLE_SUBJECTS = ['eu', 'ele', 'ela', 'nós', 'eles', 'elas'];

  /* Inícios típicos de vocativo, adjunto deslocado, conectivo ou oração subordinada anteposta. */
  var NON_SUBJECT_STARTERS = [
    /* Preposições e contrações (exclui "a" isolado, que é artigo feminino de sujeitos) */
    'ao', 'aos', 'à', 'às', 'àquele', 'àquela', 'àqueles', 'àquelas', 'àquilo',
    'em', 'no', 'na', 'nos', 'nas', 'neste', 'nesta', 'nestes', 'nestas', 'nisto',
    'nesse', 'nessa', 'nesses', 'nessas', 'nisso', 'naquele', 'naquela', 'naqueles', 'naquelas', 'naquilo',
    'num', 'numa', 'nuns', 'numas',
    'de', 'do', 'da', 'dos', 'das', 'deste', 'desta', 'destes', 'destas', 'disto',
    'desse', 'dessa', 'desses', 'dessas', 'disso', 'daquele', 'daquela', 'daqueles', 'daquelas', 'daquilo',
    'dum', 'duma', 'duns', 'dumas',
    'por', 'pelo', 'pela', 'pelos', 'pelas', 'para', 'com', 'sem', 'sob', 'sobre', 'entre',
    'até', 'após', 'ante', 'perante', 'contra', 'desde', 'durante', 'mediante', 'segundo', 'conforme',
    /* Conjunções e operadores discursivos */
    'e', 'ou', 'nem', 'mas', 'porém', 'contudo', 'todavia', 'entretanto', 'portanto', 'logo',
    'assim', 'então', 'pois', 'porque', 'porquanto', 'embora', 'conquanto', 'caso', 'quando',
    'enquanto', 'como', 'se', 'que', 'onde', 'aonde', 'ademais', 'outrossim', 'aliás',
    'enfim', 'inclusive', 'sobretudo', 'todavia', 'senão', 'apesar', 'diante', 'através', 'acerca',
    /* Advérbios frequentes em posição deslocada inicial */
    'hoje', 'ontem', 'amanhã', 'agora', 'depois', 'antes', 'aqui', 'ali', 'lá', 'cá',
    'sempre', 'nunca', 'jamais', 'talvez', 'ainda', 'já', 'logo', 'cedo', 'tarde',
    'muito', 'pouco', 'mais', 'menos', 'bem', 'mal', 'depressa', 'devagar', 'também',
    /* Fórmulas de chamamento / vocativo */
    'meu', 'minha', 'meus', 'minhas', 'caro', 'cara', 'caros', 'caras',
    'querido', 'querida', 'queridos', 'queridas', 'prezado', 'prezada', 'prezados', 'prezadas',
    'senhor', 'senhora', 'senhores', 'senhoras', 'doutor', 'doutora', 'professor', 'professora',
    'amigo', 'amiga', 'amigos', 'amigas', 'gente', 'pessoal', 'olá', 'oi', 'ei'
  ];

  /* Tokens que, logo após a vírgula, indicam nova oração, coordenação ou sujeito — nunca início direto de predicado do sujeito anterior. */
  var RIGHT_BLOCKERS = [
    'e', 'ou', 'nem', 'mas', 'porém', 'contudo', 'todavia', 'entretanto', 'portanto', 'logo',
    'pois', 'porque', 'que', 'se', 'quando', 'enquanto', 'embora', 'onde', 'como', 'caso',
    'o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas',
    'eu', 'tu', 'ele', 'ela', 'nós', 'vós', 'eles', 'elas', 'você', 'vocês',
    'este', 'esta', 'estes', 'estas', 'esse', 'essa', 'esses', 'essas', 'aquele', 'aquela', 'aqueles', 'aquelas'
  ];

  /* Abreviações seguidas de ponto que podem ocorrer coladas a maiúscula (ex.: Dr.Silva, Sr.João). */
  var DOT_ABBREVS = [
    'sr', 'sra', 'sras', 'srs', 'dr', 'dra', 'dras', 'drs', 'prof', 'profa', 'art', 'cap',
    'vol', 'pág', 'pag', 'etc', 'tel', 'av', 'gov', 'org', 'com', 'edu', 'net', 'www',
    'http', 'https', 'inc', 'ltda', 'obs', 'fig', 'num', 'nº', 'ex', 'obs', 'st', 'sta'
  ];

  var SENTINEL = '\u0007';

  function has(list, value) { return list.indexOf(value) !== -1; }

  /* Substitui trechos por SENTINEL de igual comprimento UTF-16 preservando \n,
   * para evitar que citações/código virem espaços falsos em regras de espaçamento. */
  function maskWith(text, pattern) {
    return text.replace(pattern, function (s) {
      return s.replace(/[^\n\r]/g, SENTINEL);
    });
  }

  function maskAllProtected(text) {
    return maskWith(text, E.protectionPattern());
  }

  /* Para PTBR-PON-007 (aspas abertas), mascaramos código, URLs e e-mails, mantendo as aspas visíveis. */
  function maskCodeAndLinks(text) {
    return maskWith(text, /```[\s\S]*?(?:```|$)|`[^`\n]*(?:`|$)|https?:\/\/[^\s]+|www\.[^\s]+|[\w.+-]+@[\w.-]+/g);
  }

  /* 1. PTBR-PON-003: espaço horizontal antes de sinal de pontuação (, . ; : ? !) */
  function checkSpaceBeforePunct(text, masked, cap, out) {
    var re = /([^\s\r\n])([ \t\u00a0]+)([,.;:?!])/g, m, punct, nextCh, start, end;
    while ((m = re.exec(masked)) && out.length < cap) {
      punct = m[3];
      start = m.index + 1;
      end = m.index + m[0].length;
      nextCh = masked.charAt(end);
      /* Reticências (" ..." ou "..."), ponto decimal (".5") e emoticons/notação (":)", ":/") ficam de fora. */
      if (punct === '.' && (nextCh === '.' || m[1] === '.' || /[0-9]/.test(nextCh))) { continue; }
      if (punct === ':' && /[)(\/\-]/.test(nextCh)) { continue; }
      out.push(S.finding('pontuacao', 'PTBR-PON-003', text, start, end,
        'Espaço antes do sinal “' + punct + '”.',
        'Há espaço horizontal imediatamente antes de “' + punct + '”.',
        'Na convenção tipográfica do português, o sinal “' + punct + '” costuma vir colado à palavra ou ao fechamento anterior.',
        'Pode ser espaçamento proposital em layout, poesia visual ou notação técnica.',
        'Regra mecânica fora de citações, código e endereços; ignora reticências, decimais e início de linha.',
        MECH_SOURCE, { severity: 'informação', confidence: 'alta', reference: punct }));
    }
  }

  /* 2. PTBR-PON-004: sinal de pontuação colado à palavra seguinte sem espaço */
  function checkMissingSpaceAfterPunct(text, masked, cap, out) {
    var re = /([,;:?!.])([A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]*)/g, m, punct, word, prevCh, before, prevToken, start, end;
    while ((m = re.exec(masked)) && out.length < cap) {
      punct = m[1];
      word = m[2];
      start = m.index;
      end = m.index + m[0].length;
      prevCh = start > 0 ? masked.charAt(start - 1) : '';
      if (!prevCh || /[\s\r\n]/.test(prevCh)) { continue; }
      if (punct === '.') {
        /* Para ponto final, exigir: não ser reticências, >=2 letras antes, Maiúscula+minúsculas depois, e fora de abreviações. */
        if (prevCh === '.' || masked.charAt(end) === '.') { continue; }
        if (!/^[A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]{2,}$/.test(word)) { continue; }
        before = masked.slice(Math.max(0, start - 32), start);
        prevToken = before.match(/([A-Za-zÀ-ÖØ-öø-ÿ]+)$/);
        if (!prevToken || prevToken[1].length < 2) { continue; }
        if (has(DOT_ABBREVS, R.canonical(prevToken[1]))) { continue; }
      } else {
        /* Evitar notação numérica/técnica como "1,2a" ou sinais repetidos "??a" já tratados em outra camada. */
        if (/[0-9\\]/.test(prevCh)) { continue; }
        if (punct === ':' && /^[a-z0-9_]+$/i.test(word) && start >= 2 && /[A-Za-z0-9_]$/.test(prevCh) && masked.charAt(end) === ':') { continue; }
      }
      out.push(S.finding('pontuacao', 'PTBR-PON-004', text, start, end,
        'Sinal “' + punct + '” colado à palavra seguinte.',
        'Não há espaço entre “' + punct + '” e “' + word + '”.',
        'Na escrita corrente, costuma haver um espaço após “' + punct + '” antes da palavra seguinte.',
        'Pode ser abreviação, sigla, notação técnica, marca ou efeito gráfico deliberado.',
        'Ignora decimais (3,5), horários (14:30), domínios/extensões, reticências, código e endereços protegidos.',
        MECH_SOURCE, { severity: 'informação', confidence: 'moderada', reference: punct + ' ' + word }));
    }
  }

  /* 3. PTBR-PON-005: espaços múltiplos consecutivos no interior da frase */
  function checkDoubleSpaces(text, masked, cap, out) {
    var lineRe = /[^\r\n]+/g, lm, line, lineStart, spRe, sm;
    while ((lm = lineRe.exec(masked)) && out.length < cap) {
      line = lm[0];
      /* Linhas com tabulação ou barra vertical podem ser tabelas/alinhamento intencional. */
      if (line.indexOf('\t') !== -1 || line.indexOf('|') !== -1) { continue; }
      lineStart = lm.index;
      spRe = /([^\s])([ \u00a0]{2,})([^\s])/g;
      while ((sm = spRe.exec(line)) && out.length < cap) {
        var sStart = lineStart + sm.index + 1;
        var sEnd = sStart + sm[2].length;
        out.push(S.finding('pontuacao', 'PTBR-PON-005', text, sStart, sEnd,
          'Espaços consecutivos no meio da linha.',
          'Há ' + sm[2].length + ' espaços seguidos no interior da frase.',
          'Geralmente resulta de edição ou corte de palavras; um único espaço mantém o espaçamento uniforme.',
          'Pode ser alinhamento intencional ou recurso visual em poesia.',
          'Ignora indentação no início da linha, linhas com tabulação/colunas, citações e código.',
          MECH_SOURCE, { severity: 'informação', confidence: 'alta', reference: ' ' }));
      }
    }
  }

  function splitParagraphs(text) {
    var out = [], start = 0, re = /\r?\n[ \t]*\r?\n/g, m;
    while ((m = re.exec(text))) {
      out.push({ start: start, end: m.index });
      start = m.index + m[0].length;
    }
    out.push({ start: start, end: text.length });
    return out;
  }

  /* 4. PTBR-PON-006: parênteses (...) ou colchetes [...] desbalanceados no parágrafo */
  function checkUnbalancedBrackets(text, masked, cap, out) {
    var paras = splitParagraphs(masked), p, slice, offset, i, ch, pStack, bStack, prefix;
    for (p = 0; p < paras.length && out.length < cap; p += 1) {
      offset = paras[p].start;
      slice = masked.slice(offset, paras[p].end);
      pStack = []; bStack = [];
      for (i = 0; i < slice.length && out.length < cap; i += 1) {
        ch = slice.charAt(i);
        if (ch === '(') {
          prefix = slice.slice(Math.max(0, i - 3), i);
          if (/(?:^|[\r\n\s])[:;=]-?$/.test(prefix)) { continue; }
          pStack.push(offset + i);
        } else if (ch === ')') {
          if (pStack.length) {
            pStack.pop();
          } else {
            /* Ignorar marcador de lista ("1) item", "a) item") e emoticon (":)", ";)", ":-)"). */
            prefix = slice.slice(Math.max(0, i - 4), i);
            if (/(?:^|[\r\n\s])(?:[0-9]{1,2}|[a-zA-Z]|[:;=]-?)$/.test(prefix)) { continue; }
            out.push(S.finding('pontuacao', 'PTBR-PON-006', text, offset + i, offset + i + 1,
              'Parêntese fechado sem abertura correspondente.',
              'Há “)” sem um “(” aberto neste parágrafo.',
              'Confira se um parêntese de abertura foi removido durante a edição.',
              'Pode pertencer a enumeração, carinha tipográfica ou notação própria.',
              'Verifica o balanceamento dentro de cada parágrafo, fora de citações e código.',
              MECH_SOURCE, { severity: 'aviso', confidence: 'alta' }));
          }
        } else if (ch === '[') { bStack.push(offset + i); }
        else if (ch === ']') {
          if (bStack.length) {
            bStack.pop();
          } else {
            out.push(S.finding('pontuacao', 'PTBR-PON-006', text, offset + i, offset + i + 1,
              'Colchete fechado sem abertura correspondente.',
              'Há “]” sem um “[” aberto neste parágrafo.',
              'Confira se um colchete de abertura ficou faltando neste parágrafo.',
              'Pode ser marcação técnica ou editorial própria do manuscrito.',
              'Verifica o balanceamento dentro de cada parágrafo, fora de citações e código.',
              MECH_SOURCE, { severity: 'aviso', confidence: 'alta' }));
          }
        }
      }
      if (pStack.length && out.length < cap) {
        var openP = pStack[pStack.length - 1];
        out.push(S.finding('pontuacao', 'PTBR-PON-006', text, openP, openP + 1,
          'Parêntese aberto sem fechamento neste parágrafo.',
          'Há “(” sem correspondente “)” até o fim do parágrafo.',
          'Confira se o fechamento do parêntese ficou faltando ou seguiu para outro parágrafo.',
          'Em notas técnicas ou listas longas, um parêntese pode cruzar parágrafos por escolha.',
          'Verifica o balanceamento dentro de cada parágrafo, fora de citações e código.',
          MECH_SOURCE, { severity: 'aviso', confidence: 'alta' }));
      }
      if (bStack.length && out.length < cap) {
        var openB = bStack[bStack.length - 1];
        out.push(S.finding('pontuacao', 'PTBR-PON-006', text, openB, openB + 1,
          'Colchete aberto sem fechamento neste parágrafo.',
          'Há “[” sem correspondente “]” até o fim do parágrafo.',
          'Confira se o fechamento do colchete ficou faltando neste parágrafo.',
          'Pode ser marcação editorial, cifra ou anotação em rascunho.',
          'Verifica o balanceamento dentro de cada parágrafo, fora de citações e código.',
          MECH_SOURCE, { severity: 'aviso', confidence: 'alta' }));
      }
    }
  }

  /* 5. PTBR-PON-007: aspas (“...”, «...», "...") abertas sem fecho no parágrafo */
  function checkUnclosedQuotes(text, codeMasked, cap, out) {
    var paras = splitParagraphs(codeMasked), p, slice, nextSlice, offset, i, ch;
    for (p = 0; p < paras.length && out.length < cap; p += 1) {
      offset = paras[p].start;
      slice = codeMasked.slice(offset, paras[p].end);
      nextSlice = p + 1 < paras.length ? codeMasked.slice(paras[p + 1].start, paras[p + 1].end) : '';

      /* Aspas curvas “...” e angulares «...» */
      var curly = [], guil = [], straight = [];
      for (i = 0; i < slice.length && out.length < cap; i += 1) {
        ch = slice.charAt(i);
        if (ch === '“') { curly.push(offset + i); }
        else if (ch === '”') {
          if (curly.length) { curly.pop(); }
          else {
            out.push(S.finding('pontuacao', 'PTBR-PON-007', text, offset + i, offset + i + 1,
              'Aspas de fechamento sem abertura no parágrafo.',
              'Há “”” sem uma abertura ““” anterior neste parágrafo.',
              'Confira se as aspas de abertura ficaram no parágrafo anterior ou foram apagadas.',
              'Em citações longas de vários parágrafos, o fechamento aparece apenas no último parágrafo.',
              'Examina “...”, «...» e "..." por parágrafo, fora de código e endereços; ignora apóstrofos.',
              MECH_SOURCE, { severity: 'aviso', confidence: 'moderada' }));
          }
        } else if (ch === '«') { guil.push(offset + i); }
        else if (ch === '»') {
          if (guil.length) { guil.pop(); }
          else {
            out.push(S.finding('pontuacao', 'PTBR-PON-007', text, offset + i, offset + i + 1,
              'Aspas angulares fechadas sem abertura no parágrafo.',
              'Há “»” sem abertura “«” anterior neste parágrafo.',
              'Confira se o par de aspas angulares está completo.',
              'Pode fazer parte de citação longa ou notação editorial.',
              'Examina “...”, «...» e "..." por parágrafo, fora de código e endereços.',
              MECH_SOURCE, { severity: 'aviso', confidence: 'moderada' }));
          }
        } else if (ch === '"') {
          /* Ignorar notação de polegadas/segundos após dígito (ex.: 12" ou 45'30"). */
          if (i > 0 && /[0-9]/.test(slice.charAt(i - 1)) && (straight.length % 2 === 0)) { continue; }
          straight.push(offset + i);
        }
      }

      /* Respeitar convenção editorial de citação multiparágrafo quando o parágrafo seguinte reabre a mesma aspa. */
      if (curly.length && !/^[ \t\u00a0]*“/.test(nextSlice) && out.length < cap) {
        var cPos = curly[curly.length - 1];
        out.push(S.finding('pontuacao', 'PTBR-PON-007', text, cPos, cPos + 1,
          'Aspas abertas sem fechamento neste parágrafo.',
          'Há ““” sem fechamento “”” até o fim do parágrafo.',
          'Confira se o fechamento das aspas ficou faltando.',
          'Citações que continuam no parágrafo seguinte podem omitir o fechamento intermediário.',
          'Examina “...”, «...» e "..." por parágrafo, fora de código e endereços; ignora apóstrofos.',
          MECH_SOURCE, { severity: 'aviso', confidence: 'moderada' }));
      }
      if (guil.length && !/^[ \t\u00a0]*«/.test(nextSlice) && out.length < cap) {
        var gPos = guil[guil.length - 1];
        out.push(S.finding('pontuacao', 'PTBR-PON-007', text, gPos, gPos + 1,
          'Aspas angulares abertas sem fechamento neste parágrafo.',
          'Há “«” sem fechamento “»” até o fim do parágrafo.',
          'Confira se o fechamento das aspas angulares ficou faltando.',
          'Pode ser continuação de citação ou marcador editorial.',
          'Examina “...”, «...» e "..." por parágrafo, fora de código e endereços.',
          MECH_SOURCE, { severity: 'aviso', confidence: 'moderada' }));
      }
      if (straight.length % 2 === 1 && !/^[ \t\u00a0]*"/.test(nextSlice) && out.length < cap) {
        var sPos = straight[straight.length - 1];
        out.push(S.finding('pontuacao', 'PTBR-PON-007', text, sPos, sPos + 1,
          'Aspas sem par neste parágrafo.',
          'Há número ímpar de aspas retas (") neste parágrafo.',
          'Confira se uma abertura ou fechamento de aspas ficou faltando.',
          'Pode ser citação que continua em outro parágrafo ou marca de medida.',
          'Examina “...”, «...» e "..." por parágrafo, fora de código e endereços; ignora apóstrofos.',
          MECH_SOURCE, { severity: 'aviso', confidence: 'moderada' }));
      }
    }
  }

  /* 6. PTBR-PON-008: vírgula única separando sujeito simples e predicado (apoiada em M03) */
  function oneFinding(list, features) {
    var matched = [], i;
    for (i = 0; i < list.length; i += 1) {
      if (has(features, list[i].feature)) { matched.push(list[i]); }
    }
    return matched.length === 1 ? matched[0] : null;
  }

  function hasVerbLikeInSlice(ts) {
    var L = E.syntaxLexicon, i, w;
    if (!L) { return false; }
    for (i = 0; i < ts.length; i += 1) {
      w = ts[i].value;
      if (L.verbReadings && L.verbReadings(w).length > 0 && (!L.nounReadings || !L.nounReadings(w).length)) {
        return true;
      }
      if (/(?:ando|endo|indo)$/.test(w) && w.length >= 5) { return true; }
    }
    return false;
  }

  function checkSubjectVerbComma(text, cap, out) {
    if (!E.syntaxRelations || typeof E.syntaxRelations.analyze !== 'function') { return; }
    var cut = text.slice(0, 8000), allTokens = R.tokens(cut), clean;
    if (allTokens.length > 1600) { cut = cut.slice(0, allTokens[1600].start); }
    clean = E.protectedText(cut);

    var segs = R.sentences(cut), sIdx, seg, raw, commaIdx, leftRaw, rightRaw, leftTrim, rightTrim;
    var leftTs, rightTs, firstLeft, firstRight, orig, probe, probeFindings;
    var subj, pred, verb, expectedSubjEnd, expectedPredStart, absComma;

    for (sIdx = 0; sIdx < segs.length && out.length < cap; sIdx += 1) {
      seg = segs[sIdx];
      raw = cut.slice(seg.start, seg.end);
      if (raw.length > 500 || raw !== clean.slice(seg.start, seg.end)) { continue; }
      /* Fora de diálogos, perguntas, exclamações e construções com pontuação complexa interna. */
      if (/^\s*[—–-]/.test(raw) || /[;:?!()\[\]—–]/.test(raw)) { continue; }

      /* Exigir EXATAMENTE uma única vírgula na frase. */
      commaIdx = raw.indexOf(',');
      if (commaIdx <= 0 || raw.indexOf(',', commaIdx + 1) !== -1) { continue; }

      leftRaw = raw.slice(0, commaIdx);
      rightRaw = raw.slice(commaIdx + 1);
      leftTrim = leftRaw.replace(/[ \t\u00a0]+$/, '');
      rightTrim = rightRaw.replace(/^[ \t\u00a0]+/, '');
      if (!leftTrim || !rightTrim) { continue; }

      leftTs = R.tokens(leftTrim);
      rightTs = R.tokens(rightTrim);
      if (!leftTs.length || !rightTs.length) { continue; }

      firstLeft = leftTs[0].value;
      firstRight = rightTs[0].value;

      /* Bloqueios rigorosos contra vocativo, adjunto deslocado, predicativo anteposto e coordenação. */
      if (has(NON_SUBJECT_STARTERS, firstLeft) || /mente$/.test(firstLeft)) { continue; }
      if (has(RIGHT_BLOCKERS, firstRight)) { continue; }
      if (leftTs.length === 1 && !has(SAFE_SINGLE_SUBJECTS, firstLeft)) { continue; }
      if (hasVerbLikeInSlice(leftTs)) { continue; }

      /* Se a sentença original com vírgula já tem leitura sintática válida (vocativo, adjunto, reduzida, coordenação), abster-se. */
      orig = E.syntaxRelations.analyze(raw, 100);
      if (orig && orig.length > 0) { continue; }

      /* Cópia de trabalho sem a vírgula para prova positiva dupla via M03 (nunca retornada ao editor). */
      probe = leftTrim + ' ' + rightTrim;
      expectedSubjEnd = leftTrim.length;
      expectedPredStart = expectedSubjEnd + 1;
      probeFindings = E.syntaxRelations.analyze(probe, 100);
      if (!probeFindings || !probeFindings.coverageInfo || probeFindings.coverageInfo.constructions !== 1) { continue; }

      subj = oneFinding(probeFindings, ['Sujeito', 'Sujeito composto', 'Sujeito paciente', 'Sujeito paciente composto']);
      pred = oneFinding(probeFindings, ['Predicado']);
      verb = oneFinding(probeFindings, ['Núcleo verbal', 'Verbo de ligação', 'Locução verbal', 'Locução passiva']);
      if (!subj || !pred || !verb) { continue; }
      if (verb.implicitSubject || verb.reducedKind) { continue; }
      if (subj.start !== 0 || subj.end !== expectedSubjEnd) { continue; }
      if (pred.start !== expectedPredStart) { continue; }

      /* Confirmar que o núcleo verbal vem imediatamente (ou após negação "não" / clítico em próclise) no início do predicado. */
      if (verb.start !== expectedPredStart) {
        var leadBetween = R.tokens(probe.slice(expectedPredStart, verb.start));
        var okLead = leadBetween.length > 0 && leadBetween.length <= 2;
        for (var li = 0; okLead && li < leadBetween.length; li += 1) {
          if (!has(['não', 'me', 'te', 'nos', 'lhe', 'lhes'], leadBetween[li].value)) { okLead = false; }
        }
        if (!okLead) { continue; }
      }

      absComma = seg.start + commaIdx;
      out.push(S.finding('pontuacao', 'PTBR-PON-008', text, absComma, absComma + 1,
        'Possível vírgula separando o sujeito do predicado.',
        'Na leitura sintática local, “' + subj.snippet + '” atua como sujeito direto de “' + verb.snippet + '”, separado por uma única vírgula.',
        'Na escrita formal (incluindo redações de provas), não se separa o sujeito do seu verbo por uma vírgula solitária — salvo quando há termo intercalado entre duas vírgulas.',
        'Em pausas enfáticas deliberadas, chamamentos ou inversões poéticas, a vírgula pode responder a outra organização da frase.',
        'Atua apenas em frases declarativas com uma única vírgula, fora de diálogos e citações, quando o motor sintático local (M03) confirma sujeito e predicado contíguos sem vocativo, aposto ou adjunto deslocado.',
        SYNTAX_SOURCE, { severity: 'aviso', confidence: 'moderada', feature: 'vírgula sujeito-predicado' }));
    }
  }

  function analyze(text, cap) {
    if (typeof text !== 'string' || cap <= 0) { return []; }
    var out = [];
    var masked = maskAllProtected(text);
    var codeMasked = maskCodeAndLinks(text);
    checkSpaceBeforePunct(text, masked, cap, out);
    if (out.length < cap) { checkMissingSpaceAfterPunct(text, masked, cap, out); }
    if (out.length < cap) { checkDoubleSpaces(text, masked, cap, out); }
    if (out.length < cap) { checkUnbalancedBrackets(text, masked, cap, out); }
    if (out.length < cap) { checkUnclosedQuotes(text, codeMasked, cap, out); }
    if (out.length < cap) { checkSubjectVerbComma(text, cap, out); }
    return out;
  }

  E.editorialPunctuation = { version: 'pontuacao-editorial-1', analyze: analyze };
}(typeof window !== 'undefined' ? window : this));
