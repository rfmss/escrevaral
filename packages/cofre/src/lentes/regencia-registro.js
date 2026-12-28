/* Regência clássica (PTBR-REG-001..004), porquês inequívocos (PTBR-PRQ-001..003)
 * e espelho de registro/pronomes (PTBR-PRN-001..002). ES5 estrito, sem DOM/Storage/rede.
 * Observações de registro usam severidade "informação" e jamais disparam em diálogos ou citações. */
(function (root) {
  'use strict';
  var E = root.Escr;
  if (!E || !E.instruments || !E.reading) { return; }
  var S = E.instruments, R = E.reading;

  var REG_SOURCE = {
    title: 'Cunha e Cintra, Nova gramática do português contemporâneo, 7ª ed., 2ª imp., 2017 (regência verbal e emprego de porquês); Bechara, Moderna Gramática Portuguesa. Critério editorial local, sem imposição prescritiva.',
    url: null
  };
  var REGISTRO_SOURCE = {
    title: 'Adequação de registro escrito formal (ENEM C1 / PAEBES C1) em contraste com a oralidade brasileira legítima (Marcos Bagno; Cunha e Cintra). Observação descritiva, desativada em diálogos e citações.',
    url: null
  };

  var PREFERIR = ['prefiro', 'preferes', 'prefere', 'preferimos', 'preferem', 'preferia', 'preferias', 'preferíamos', 'preferiam', 'preferi', 'preferiu', 'preferiram', 'preferir', 'preferindo'];
  var IMPLICAR = ['implica', 'implicam', 'implicou', 'implicaram', 'implicava', 'implicavam', 'implicará', 'implicarão', 'implicaria', 'implicariam', 'implicar', 'implicando'];
  var EM_PREPS = ['em', 'no', 'na', 'nos', 'nas', 'num', 'numa'];
  var REFLEXIVES = ['se', 'me', 'te', 'nos'];
  var ASSISTIR = ['assisto', 'assistes', 'assiste', 'assistimos', 'assistem', 'assistia', 'assistiam', 'assisti', 'assistiu', 'assistiram', 'assistirá', 'assistirão', 'assistir', 'assistindo'];
  var MEDIA_OBJECTS = [
    'filme', 'filmes', 'série', 'séries', 'jogo', 'jogos', 'peça', 'peças', 'espetáculo', 'espetáculos',
    'concerto', 'concertos', 'aula', 'aulas', 'palestra', 'palestras', 'sessão', 'sessões', 'novela', 'novelas',
    'programa', 'programas', 'documentário', 'documentários', 'show', 'shows', 'vídeo', 'vídeos',
    'debate', 'debates', 'discurso', 'discursos', 'festival', 'festivais', 'apresentação', 'apresentações'
  ];
  var OBEDECER = [
    'obedeço', 'obedeces', 'obedece', 'obedecemos', 'obedecem', 'obedecia', 'obedeciam', 'obedeceu', 'obedeceram', 'obedecerá', 'obedecerão', 'obedecer', 'obedecendo',
    'desobedeço', 'desobedeces', 'desobedece', 'desobedecemos', 'desobedecem', 'desobedecia', 'desobedeciam', 'desobedeceu', 'desobedeceram', 'desobedecer', 'desobedecendo'
  ];
  var PORQUE_DETS = ['o', 'os', 'um', 'uns', 'este', 'esse', 'aquele', 'meu', 'teu', 'seu', 'nosso', 'nenhum', 'algum', 'outro', 'cada'];
  var OBLIQUE_INIT = ['me', 'te', 'lhe', 'lhes'];
  var COMMON_FINITE_VERBS = [
    'disse', 'diz', 'falou', 'fala', 'passa', 'empresta', 'ajuda', 'conta', 'contou', 'mostra', 'mostrou',
    'diga', 'dê', 'deu', 'manda', 'mandou', 'envia', 'enviou', 'responde', 'respondeu', 'parece', 'pareceu',
    'importa', 'lembra', 'lembrou', 'faz', 'fez', 'ama', 'amo', 'espera', 'ouve', 'escute', 'sinto', 'chamo',
    'pediu', 'pede', 'entregou', 'entrega', 'escreveu', 'escreve', 'leu', 'lê', 'viu', 'vê', 'deixa', 'deixou'
  ];
  var SE_INDICATIVE_VERBS = [
    'observa', 'percebe', 'nota', 'vê', 'diz', 'fala', 'trata', 'faz', 'busca', 'espera', 'acredita', 'sabe',
    'encontra', 'torna', 'apresenta', 'destaca', 'constata', 'verifica', 'conclui', 'perpetua', 'evidencia',
    'cria', 'mantém', 'discute', 'questiona', 'valoriza', 'precisa', 'necessita', 'recomenda', 'exige'
  ];
  var CHEGAR = ['chego', 'chega', 'chegam', 'chegamos', 'cheguei', 'chegou', 'chegaram', 'chegava', 'chegavam', 'chegará', 'chegarão', 'chegar', 'chegando'];
  var CHEGAR_PLACES = [
    'casa', 'escola', 'cidade', 'trabalho', 'sala', 'quarto', 'praça', 'rua', 'estação', 'porto', 'aeroporto',
    'brasil', 'país', 'lugar', 'ponto', 'fim', 'final', 'conclusão', 'consenso', 'acordo', 'resultado', 'solução',
    'universidade', 'faculdade', 'hospital', 'mercado', 'escritório', 'oficina', 'biblioteca', 'cinema', 'teatro',
    'igreja', 'parque', 'campo', 'praia'
  ];
  var NAMORAR = ['namoro', 'namora', 'namoram', 'namoramos', 'namorei', 'namorou', 'namoraram', 'namorava', 'namoravam', 'namorar', 'namorando'];
  var ORAL_WORDS = { 'pra': 'para a / para', 'pro': 'para o', 'pras': 'para as', 'pros': 'para os', 'tá': 'está', 'tô': 'estou', 'né': 'não é' };

  function has(list, value) { return list.indexOf(value) !== -1; }
  function own(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }
  function contiguous(text, ts, a, b) {
    for (var i = a + 1; i < b; i += 1) {
      if (!/^[ \t\u00a0]+$/.test(text.slice(ts[i - 1].end, ts[i].start))) { return false; }
    }
    return true;
  }
  function isDialogueLine(text, pos) {
    var lineStart = text.lastIndexOf('\n', pos) + 1;
    var prefix = text.slice(lineStart, Math.min(text.length, lineStart + 12));
    return /^[ \t\u00a0]*(?:[—–]|-[ \t\u00a0]+)/.test(prefix);
  }
  function isKnownFiniteVerb(word) {
    if (has(COMMON_FINITE_VERBS, word)) { return true; }
    if (E.verbData && E.verbData.forms && own(E.verbData.forms, '$' + word)) { return true; }
    if (E.syntaxLexicon && E.syntaxLexicon.verbReadings && E.syntaxLexicon.verbReadings(word).length > 0) { return true; }
    if (E.lookupMorphology) {
      var rs = E.lookupMorphology(word), i;
      for (i = 0; i < rs.length; i += 1) {
        if ((rs[i].pos === 'VERB' || rs[i].pos === 'AUX') && rs[i].features.indexOf('VerbForm=Fin') !== -1) { return true; }
      }
    }
    return false;
  }

  function analyze(text, cap) {
    if (typeof text !== 'string' || cap <= 0) { return []; }
    var clean = E.protectedText(text), ts = R.tokens(clean), out = [], i, t, next, third, gap, k, dlg;

    /* 1. Regência clássica, porquês e marcas coloquiais por token */
    for (i = 0; i < ts.length && out.length < cap; i += 1) {
      t = ts[i];
      next = i + 1 < ts.length ? ts[i + 1] : null;
      third = i + 2 < ts.length ? ts[i + 2] : null;
      dlg = isDialogueLine(text, t.start);

      /* PTBR-REG-001: preferir ... do que */
      if (has(PREFERIR, t.value) && next) {
        for (k = i + 1; k + 1 < ts.length && k <= i + 7; k += 1) {
          gap = clean.slice(ts[k - 1].end, ts[k].start);
          if (/[.!?;:\r\n]/.test(gap)) { break; }
          if (ts[k].value === 'do' && ts[k + 1].value === 'que' && contiguous(clean, ts, k, k + 2)) {
            if (!dlg) {
              out.push(S.finding('regencia', 'PTBR-REG-001', text, t.start, ts[k + 1].end,
                'Regência para conferir: “preferir ... a”.',
                'O verbo “' + text.slice(t.start, t.end) + '” aparece seguido da construção “do que”.',
                'Na norma escrita formal (especialmente em redações e provas), “preferir” rege a preposição “a” (ex.: “prefiro ler a assistir”), sem “do que” nem “mais”.',
                'Na fala cotidiana e em diálogos literários, “preferir ... do que” é amplamente usado.',
                'Observa apenas a sequência local de “preferir” seguido de “do que” na mesma frase, fora de citações e diálogos.',
                REG_SOURCE, { severity: 'aviso', confidence: 'moderada', feature: 'regência verbal' }));
            }
            break;
          }
        }
      }

      /* PTBR-REG-002: implicar em / no / na (excluindo uso reflexivo "se implicou em") */
      if (has(IMPLICAR, t.value) && next && has(EM_PREPS, next.value) && contiguous(clean, ts, i, i + 2)) {
        var prevTok = i > 0 ? ts[i - 1] : null;
        var reflexive = prevTok && has(REFLEXIVES, prevTok.value) && contiguous(clean, ts, i - 1, i + 1);
        if (!reflexive && !dlg) {
          out.push(S.finding('regencia', 'PTBR-REG-002', text, t.start, next.end,
            'Regência para conferir: “implicar” sem “em”.',
            'O trecho traz “' + text.slice(t.start, next.end) + '”.',
            'No sentido de “acarretar” ou “trazer como consequência”, a norma editorial recomenda “implicar” como transitivo direto (ex.: “isso implica mudanças”, sem “em”).',
            'Em contextos jurídicos ou pronominais (“implicar-se em”), a preposição “em” é cabível.',
            'Atua sobre formas não reflexivas de “implicar” seguidas de “em/no/na/nos/nas/num/numa”.',
            REG_SOURCE, { severity: 'aviso', confidence: 'moderada', feature: 'regência verbal' }));
        }
      }

      /* PTBR-REG-003: assistir o/os/a/as + objeto inequívoco de mídia/espetáculo */
      if (has(ASSISTIR, t.value) && next && third && has(['o', 'os', 'a', 'as'], next.value) &&
          has(MEDIA_OBJECTS, third.value) && contiguous(clean, ts, i, i + 3) && !dlg) {
        var refPrep = next.value === 'o' ? 'ao' : (next.value === 'os' ? 'aos' : (next.value === 'a' ? 'à' : 'às'));
        out.push(S.finding('regencia', 'PTBR-REG-003', text, t.start, third.end,
          'Regência para conferir: “' + text.slice(t.start, t.end) + ' ' + refPrep + ' ' + text.slice(third.start, third.end) + '”.',
          'O verbo “assistir” aparece sem preposição “a” diante de “' + text.slice(third.start, third.end) + '”.',
          'No sentido de “ver/presenciar”, a norma formal recomenda a preposição “a” (“' + text.slice(t.start, t.end) + ' ' + refPrep + ' ' + text.slice(third.start, third.end) + '”).',
          'No português brasileiro falado e literário, o uso direto (“assistir o filme”) é muito corrente; no sentido de “ajudar/prestar assistência”, o uso direto é inclusive a norma.',
          'Atua apenas diante de lista fechada de substantivos de mídia/espetáculo; abstém-se em “assistir o paciente/cliente”.',
          REG_SOURCE, { severity: 'aviso', confidence: 'moderada', feature: 'regência verbal', reference: text.slice(t.start, t.end) + ' ' + refPrep + ' ' + text.slice(third.start, third.end) }));
      }

      /* PTBR-REG-004: obedecer / desobedecer + o / os / as (artigo sem preposição "a") */
      if (has(OBEDECER, t.value) && next && third && has(['o', 'os', 'as'], next.value) &&
          contiguous(clean, ts, i, i + 3) && text.slice(third.start, third.end) === text.slice(third.start, third.end).toLowerCase() &&
          !dlg) {
        var obPrep = next.value === 'o' ? 'ao' : (next.value === 'os' ? 'aos' : 'às');
        out.push(S.finding('regencia', 'PTBR-REG-004', text, t.start, third.end,
          'Regência para conferir: “' + text.slice(t.start, t.end) + ' ' + obPrep + ' ' + text.slice(third.start, third.end) + '”.',
          '“' + text.slice(t.start, t.end) + '” aparece seguido de artigo sem a preposição “a”.',
          'Na norma escrita formal, “obedecer” e “desobedecer” regem preposição “a” (“' + text.slice(t.start, t.end) + ' ' + obPrep + ' ' + text.slice(third.start, third.end) + '”).',
          'No uso coloquial, a transitividade direta é frequente.',
          'Examina apenas “o/os/as” contíguos (abstém-se em “a” isolado para não confundir preposição correta como “obedecer a regras”).',
          REG_SOURCE, { severity: 'aviso', confidence: 'moderada', feature: 'regência verbal', reference: text.slice(t.start, t.end) + ' ' + obPrep + ' ' + text.slice(third.start, third.end) }));
      }

      /* PTBR-PRQ-001: "por que" imediatamente antes de pontuação final (. ? ! ; …) -> "por quê" */
      if (t.value === 'por' && next && next.value === 'que' && contiguous(clean, ts, i, i + 2)) {
        var afterChar = clean.charAt(next.end);
        if (/[.?!;…]/.test(afterChar)) {
          out.push(S.finding('regencia', 'PTBR-PRQ-001', text, t.start, next.end,
            'Uso de “por que” antes de pontuação: conferir “por quê”.',
            'A sequência “por que” aparece imediatamente antes de “' + afterChar + '”.',
            'Em fim de frase ou antes de pontuação final, o monossílabo “que” torna-se tônico e recebe acento circunflexo: “por quê”.',
            'Pode pertencer a frase interrompida ou transcrição estilística.',
            'Verifica apenas “por que” imediatamente seguido de ponto, interrogação, exclamação, ponto e vírgula ou reticências.',
            REG_SOURCE, { severity: 'aviso', confidence: 'alta', feature: 'emprego dos porquês', reference: 'por quê' }));
        }
      }

      /* PTBR-PRQ-002: determinante + "porque"/"porques" -> "porquê"/"porquês" */
      if (has(PORQUE_DETS, t.value) && next && (next.value === 'porque' || next.value === 'porques') &&
          contiguous(clean, ts, i, i + 2)) {
        var pqRef = next.value === 'porques' ? 'porquês' : 'porquê';
        out.push(S.finding('regencia', 'PTBR-PRQ-002', text, t.start, next.end,
          'Substantivo para conferir: “' + text.slice(t.start, t.end) + ' ' + pqRef + '”.',
          '“' + text.slice(next.start, next.end) + '” aparece precedido do determinante “' + text.slice(t.start, t.end) + '”.',
          'Quando substantivado (com o sentido de “motivo/razão” e precedido de artigo ou pronome), escreve-se junto e com acento: “' + pqRef + '”.',
          'Confira se o trecho realmente equivale a “o motivo / os motivos”.',
          'Atua apenas diante de determinantes nominais explícitos contíguos.',
          REG_SOURCE, { severity: 'aviso', confidence: 'alta', feature: 'emprego dos porquês', reference: text.slice(t.start, t.end) + ' ' + pqRef }));
      }

      /* PTBR-PRQ-003: "porquê" no início de frase ou logo após vírgula/ponto e vírgula (sem determinante) */
      if (t.value === 'porquê') {
        var beforeSlice = clean.slice(Math.max(0, t.start - 4), t.start);
        var atSentenceStart = t.start === 0 || /(?:^|[\r\n]|[.!?…][ \t\u00a0]+)$/.test(beforeSlice);
        var afterComma = /[,;][ \t\u00a0]+$/.test(beforeSlice);
        if (atSentenceStart || afterComma) {
          out.push(S.finding('regencia', 'PTBR-PRQ-003', text, t.start, t.end,
            'Conferir emprego de “porquê” sem determinante.',
            '“' + text.slice(t.start, t.end) + '” aparece sem artigo ou pronome anterior (em abertura de frase ou logo após pausa).',
            '“Porquê” (junto e acentuado) é substantivo (“o porquê”). Para explicação/causa usa-se “porque”; para pergunta ou “pelo qual”, usa-se “por que”.',
            'Em respostas elípticas ou títulos isolados, o substantivo pode aparecer sem artigo.',
            'Sinaliza apenas ocorrências em abertura de frase ou logo após vírgula/ponto e vírgula; abstém-se em “sem porquê” e com determinantes.',
            REG_SOURCE, { severity: 'aviso', confidence: 'moderada', feature: 'emprego dos porquês' }));
        }
      }

      /* === ESPELHO DE REGISTRO (desativado em diálogos e regiões protegidas) === */
      if (dlg) { continue; }

      /* PTBR-PRN-002a: "chegar em/no/na" + lugar delimitado */
      if (has(CHEGAR, t.value) && next && third && has(EM_PREPS, next.value) &&
          has(CHEGAR_PLACES, third.value) && contiguous(clean, ts, i, i + 3)) {
        var aRef = next.value === 'no' ? 'ao' : (next.value === 'na' ? 'à' : (next.value === 'nos' ? 'aos' : (next.value === 'nas' ? 'às' : 'a')));
        out.push(S.finding('regencia', 'PTBR-PRN-002', text, t.start, third.end,
          'Registro coloquial para situar: “' + text.slice(t.start, third.end) + '”.',
          '“' + text.slice(t.start, t.end) + '” aparece com a preposição “' + text.slice(next.start, next.end) + '” indicando destino.',
          'É natural e legítimo na fala brasileira e na literatura; em redações formais e provas (ENEM C1 / PAEBES C1), a norma de referência emprega “a” (“' + text.slice(t.start, t.end) + ' ' + aRef + ' ' + text.slice(third.start, third.end) + '”).',
          'Em crônicas, memórias ou narrador em primeira pessoa, manter a oralidade pode ser a melhor escolha estilística.',
          'Observação de registro desativada em diálogos com travessão e citações; cobre apenas lista fechada de destinos.',
          REGISTRO_SOURCE, { severity: 'informação', confidence: 'moderada', feature: 'registro formal' }));
      }

      /* PTBR-PRN-002b: "namorar com" */
      if (has(NAMORAR, t.value) && next && next.value === 'com' && contiguous(clean, ts, i, i + 2)) {
        out.push(S.finding('regencia', 'PTBR-PRN-002', text, t.start, next.end,
          'Registro coloquial para situar: “' + text.slice(t.start, next.end) + '”.',
          '“' + text.slice(t.start, t.end) + '” aparece seguido de “com”.',
          'Uso corrente no português brasileiro; na norma gramatical tradicional de provas, “namorar” costuma ser empregado sem a preposição “com”.',
          'Na ficção, em crônicas e na fala natural, “namorar com” é amplamente aceito e expressivo.',
          'Observação de registro desativada em diálogos com travessão e citações.',
          REGISTRO_SOURCE, { severity: 'informação', confidence: 'moderada', feature: 'registro formal' }));
      }

      /* PTBR-PRN-002c: formas estritamente orais ("pra", "pro", "tá", "tô", "né") fora de diálogos e citações */
      var rawTok = text.slice(t.start, t.end);
      if (own(ORAL_WORDS, t.value) && rawTok === rawTok.toLowerCase()) {
        out.push(S.finding('regencia', 'PTBR-PRN-002', text, t.start, t.end,
          'Marca de oralidade para situar: “' + rawTok + '”.',
          'A forma “' + rawTok + '” é própria da oralidade brasileira.',
          'Em textos literários, crônicas ou voz íntima, pode ser escolha deliberada; em redações formais e provas (ENEM C1 / PAEBES C1), recomenda-se “' + ORAL_WORDS[t.value] + '”.',
          'Não é um erro absoluto: depende inteiramente do gênero e da voz do seu texto.',
          'Desativada em linhas de diálogo, citações, código e siglas maiúsculas.',
          REGISTRO_SOURCE, { severity: 'informação', confidence: 'alta', feature: 'registro formal', reference: ORAL_WORDS[t.value] }));
      }

      /* PTBR-PRN-002d: "tipo assim" fora de diálogos e citações */
      if (t.value === 'tipo' && next && next.value === 'assim' && contiguous(clean, ts, i, i + 2)) {
        out.push(S.finding('regencia', 'PTBR-PRN-002', text, t.start, next.end,
          'Marca de oralidade para situar: “' + text.slice(t.start, next.end) + '”.',
          'A expressão “tipo assim” marca registro oral espontâneo.',
          'Em redações dissertativas e provas formais, costuma-se preferir conectores como “por exemplo” ou “isto é”.',
          'Em narrativas juvenis, crônicas ou fluxo de consciência, pode sustentar a voz pretendida.',
          'Desativada em linhas de diálogo e citações.',
          REGISTRO_SOURCE, { severity: 'informação', confidence: 'alta', feature: 'registro formal' }));
      }
    }

    /* 2. PTBR-PRN-001: pronome oblíquo átono em abertura de período (fora de diálogos e citações) */
    var segs = R.sentences(clean), sIdx, seg, raw, sTs;
    for (sIdx = 0; sIdx < segs.length && out.length < cap; sIdx += 1) {
      seg = segs[sIdx];
      raw = text.slice(seg.start, seg.end);
      if (raw.length > 600 || raw !== clean.slice(seg.start, seg.end)) { continue; }
      if (isDialogueLine(text, seg.start)) { continue; }
      sTs = R.tokens(raw);
      if (sTs.length < 2 || !contiguous(raw, sTs, 0, 2)) { continue; }
      var first = sTs[0], second = sTs[1];
      var isOblique = has(OBLIQUE_INIT, first.value) && isKnownFiniteVerb(second.value);
      var isSeIndicative = first.value === 'se' && has(SE_INDICATIVE_VERBS, second.value);
      if (!isOblique && !isSeIndicative) { continue; }
      out.push(S.finding('regencia', 'PTBR-PRN-001', text, seg.start + first.start, seg.start + second.end,
        'Colocação pronominal em início de período: “' + text.slice(seg.start + first.start, seg.start + second.end) + '”.',
        'O período abre com o pronome oblíquo átono “' + text.slice(seg.start + first.start, seg.start + first.end) + '” antes do verbo “' + text.slice(seg.start + second.start, seg.start + second.end) + '”.',
        'É construção plenamente natural no português brasileiro e na literatura; porém, em redações formais e provas (ENEM C1 / PAEBES C1), a norma de referência recomenda iniciar com ênclise (ex.: “Observa-se...”, “Disse-me...”) ou sujeito explícito.',
        'Em ficção, crônica ou voz coloquial, iniciar o período com próclise é uma escolha literária consagrada desde o Modernismo.',
        'Atua apenas em abertura de período fora de diálogos e citações; exclui “Nos” (contração) e “Se” condicional.',
        REGISTRO_SOURCE, { severity: 'informação', confidence: 'moderada', feature: 'colocação pronominal' }));
    }

    return out;
  }

  (E.extensions = E.extensions || []).push(function (register) {
    register({ id: 'regencia', analyze: analyze });
  });
}(typeof window !== 'undefined' ? window : this));
