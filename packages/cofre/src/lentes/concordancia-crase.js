/* Crase proibitiva (PTBR-CRA-001..006) e concordância delimitada (PTBR-CON-001..005).
 * ES5 estrito, sem DOM/Storage/rede; apoia-se em listas curadas, PortiLexicon e ponte P01 quando aquecida. */
(function (root) {
  'use strict';
  var E = root.Escr, S = E.instruments, R = E.reading, D = E.maturationData;
  function has(a, v) { return !!(a && a.indexOf(v) !== -1); }
  function get(map, key) { return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null; }
  function contiguous(text, ts, a, b) {
    for (var i = a + 1; i < b; i += 1) { if (!/^[ \t\u00a0]+$/.test(text.slice(ts[i - 1].end, ts[i].start))) { return false; } }
    return true;
  }

  function isStrictlyInfinitive(word) {
    if (has(D.craseInfinitives, word)) { return true; }
    if (!E.lookupMorphology || !/[aei]r$/.test(word)) { return false; }
    var readings = E.lookupMorphology(word), i, hasInf = false;
    if (!readings.length) { return false; }
    for (i = 0; i < readings.length; i += 1) {
      if (readings[i].pos === 'NOUN' || readings[i].pos === 'ADJ') { return false; }
      if (readings[i].pos === 'VERB' && readings[i].features.indexOf('VerbForm=Inf') !== -1) { hasInf = true; }
    }
    return hasInf;
  }

  function isPluralNoun(word) {
    if (!word) { return false; }
    if (has(D.pluralNouns, word)) { return true; }
    if (E.lookupMorphology) {
      var readings = E.lookupMorphology(word), i, hasPlurNoun = false, hasSing = false;
      for (i = 0; i < readings.length; i += 1) {
        if (readings[i].features.indexOf('Number=Sing') !== -1) { hasSing = true; }
        if (readings[i].pos === 'NOUN' && readings[i].features.indexOf('Number=Plur') !== -1) { hasPlurNoun = true; }
      }
      if (hasPlurNoun && !hasSing) { return true; }
    }
    if (E.getLexicoP01) {
      var p01 = E.getLexicoP01().peekPos(word);
      if (p01 && p01.classes && p01.classes.indexOf('substantivo') !== -1 && /s$/.test(word) && word !== p01.lemma) {
        return true;
      }
    }
    return false;
  }

  function isPluralAdj(word) {
    if (!word) { return false; }
    if (has(D.pluralAdjectives, word)) { return true; }
    if (E.lookupMorphology) {
      var readings = E.lookupMorphology(word), i, hasPlur = false, hasSing = false;
      for (i = 0; i < readings.length; i += 1) {
        if (readings[i].features.indexOf('Number=Sing') !== -1) { hasSing = true; }
        if (readings[i].pos === 'ADJ' && readings[i].features.indexOf('Number=Plur') !== -1) { hasPlur = true; }
      }
      if (hasPlur && !hasSing) { return true; }
    }
    return false;
  }

  function isDialogueOrMeta(text, pos) {
    var lineStart = text.lastIndexOf('\n', pos) + 1;
    var before = text.slice(lineStart, pos);
    if (/^[ \t\u00a0]*(?:[—–]|-[ \t\u00a0]+)/.test(before)) { return true; }
    var boundary = Math.max(before.lastIndexOf('.'), before.lastIndexOf('!'), before.lastIndexOf('?'));
    before = before.slice(boundary + 1).toLowerCase();
    return /(^|\s)(expressão|termo|palavra|rótulo)(\s|$)/.test(before);
  }

  function crase(text, cap) {
    var clean = E.protectedText(text), ts = R.tokens(clean), out = [], i, t, prev, next, afterNext;
    var infinitive, masculine, pronoun, repeated, pluralAfterSing, forbiddenDet, start, end, ruleId, reason, refText;
    for (i = 0; i + 1 < ts.length && out.length < cap; i += 1) {
      t = ts[i]; next = ts[i + 1];
      if (!has(['à', 'às'], t.value) || !contiguous(text, ts, i, i + 2)) { continue; }
      if (isDialogueOrMeta(text, t.start)) { continue; }
      /* Nomes, títulos e rótulos maiúsculos exigem outra leitura. */
      if (text.slice(next.start, next.end) !== text.slice(next.start, next.end).toLowerCase()) { continue; }

      prev = i > 0 ? ts[i - 1] : null;
      afterNext = i + 2 < ts.length ? ts[i + 2] : null;

      /* 1. Palavras repetidas: "frente à frente", "dia à dia", "cara à cara" */
      repeated = t.value === 'à' && prev && prev.value === next.value &&
        has(D.craseRepeatedWords, next.value) && contiguous(text, ts, i - 1, i + 2) &&
        text.slice(prev.start, prev.end) === text.slice(prev.start, prev.end).toLowerCase();

      if (repeated) {
        start = prev.start; end = next.end;
        refText = text.slice(prev.start, prev.end) + ' a ' + text.slice(next.start, next.end);
        out.push(S.finding('crase', 'PTBR-CRA-005', text, start, end,
          'Um acento grave para conferir.', 'Há acento grave entre palavras repetidas (“' + text.slice(start, end) + '”).',
          'Na escrita convencional, locuções com palavras repetidas não levam crase: “' + refText + '”.',
          'Pode ser escolha estilística ou transcrição literal fora de aspas.',
          'Examina apenas a lista fechada de locuções repetidas contíguas; não avalia crase obrigatória geral.',
          D.craseSource, { severity: 'aviso', confidence: 'alta', reference: refText }));
        continue;
      }

      /* 2. Artigos indefinidos e pronomes que rejeitam crase (com guarda para "à uma hora / à uma da...") */
      forbiddenDet = has(D.craseForbiddenDeterminers, next.value);
      if (forbiddenDet && next.value === 'uma' && t.value === 'à' && afterNext &&
          contiguous(text, ts, i + 1, i + 3) && has(['hora', 'horas', 'da', 'em'], afterNext.value)) {
        forbiddenDet = false;
      }
      if (forbiddenDet) {
        refText = 'a ' + text.slice(next.start, next.end);
        out.push(S.finding('crase', 'PTBR-CRA-006', text, t.start, next.end,
          'Um acento grave para conferir.', 'Há acento grave antes de determinante ou pronome que rejeita crase (“' + text.slice(next.start, next.end) + '”).',
          'Na norma escrita convencional, a forma de referência é “' + refText + '”.',
          'Antes de “uma”, a crase pode ocorrer em indicação de horas (“à uma hora”); fora desse uso ou antes de pronomes indefinidos/demonstrativos como “esta/essa/ninguém/cada”, não se usa crase.',
          'Examina apenas os casos proibitivos da lista fechada; não identifica crase obrigatória ou facultativa.',
          D.craseSource, { severity: 'aviso', confidence: 'alta', reference: refText }));
        continue;
      }

      infinitive = t.value === 'à' && isStrictlyInfinitive(next.value);
      masculine = t.value === 'à' && has(D.craseMasculines, next.value);
      pronoun = has(D.crasePronouns, next.value);
      pluralAfterSing = t.value === 'à' && !infinitive && !masculine && !pronoun && (isPluralNoun(next.value) || isPluralAdj(next.value));

      if (!infinitive && !masculine && !pronoun && !pluralAfterSing) { continue; }

      start = t.start; end = next.end;
      if (infinitive) { ruleId = 'PTBR-CRA-001'; reason = 'um infinitivo registrado'; refText = 'a ' + text.slice(next.start, next.end); }
      else if (masculine) { ruleId = 'PTBR-CRA-003'; reason = 'um substantivo masculino registrado'; refText = 'a ' + text.slice(next.start, next.end); }
      else if (pronoun) { ruleId = 'PTBR-CRA-002'; reason = 'um pronome pessoal registrado'; refText = 'a ' + text.slice(next.start, next.end); }
      else { ruleId = 'PTBR-CRA-004'; reason = 'uma palavra no plural com “à” no singular'; refText = 'a ' + text.slice(next.start, next.end) + ' (ou às ' + text.slice(next.start, next.end) + ')'; }

      out.push(S.finding('crase', ruleId, text, start, end,
        'Um acento grave para conferir.', 'Há acento grave antes de ' + reason + '.',
        pluralAfterSing
          ? 'Quando “a” está no singular antes de palavra no plural, não há crase (“a ' + text.slice(next.start, next.end) + '”); se houver artigo plural definido, usa-se “às ' + text.slice(next.start, next.end) + '”.'
          : 'Na leitura convencional desse trecho, a referência é “' + refText + '”.',
        'Pode ser nome, fala, citação sem marcação, uso substantivado ou elipse (“à moda de”). A observação não determina sua intenção.',
        'Só examina encontros locais proibitivos (infinitivo, pronome, masculino, plural após “à”, repetidas e indefinidos). Não identifica crase obrigatória nem regência geral.',
        D.craseSource, { severity: 'aviso', confidence: 'moderada', reference: refText }));
    }
    return out;
  }

  /* Verifica sintagma nominal plural logo após o verbo (início de frase estrito ou núcleo plural em cláusula interna). */
  function nominalTail(ts, start, allowContinuation) {
    var i = start;
    if (i >= ts.length) { return false; }
    if (has(D.quantifiers, ts[i].value) || /^[0-9]+$/.test(ts[i].value || '')) { i += 1; }
    if (i >= ts.length || !isPluralNoun(ts[i].value)) { return false; }
    if (allowContinuation) { return true; }
    i += 1;
    if (i < ts.length && isPluralAdj(ts[i].value)) { i += 1; }
    var rest = [];
    for (var j = i; j < ts.length; j += 1) { rest.push(ts[j].value); }
    return i === ts.length || has(D.adjuncts, rest.join(' '));
  }

  function matchVerbAt(raw, ts, idx, allowContinuation) {
    var v = ts[idx].value, replacement = '', id = '', kind = '', startIdx = idx, endIdx = idx + 1;
    if (idx + 1 >= ts.length) { return null; }
    /* Exigir contiguidade sem vírgula entre o verbo e o termo seguinte. */
    if (!contiguous(raw, ts, idx, idx + 2)) { return null; }
    if (get(D.haver, v) && nominalTail(ts, idx + 1, allowContinuation)) {
      replacement = get(D.haver, v); id = '001'; kind = 'haver no sentido de existir';
    } else if (get(D.existir, v) && nominalTail(ts, idx + 1, allowContinuation)) {
      replacement = get(D.existir, v); id = '002'; kind = 'existir com sujeito plural';
    } else if (idx + 2 < ts.length && contiguous(raw, ts, idx, idx + 3) && get(D.haverAux, v) && ts[idx + 1].value === 'haver' && nominalTail(ts, idx + 2, allowContinuation)) {
      replacement = get(D.haverAux, v) + ' haver'; id = '003'; kind = 'auxiliar de haver existencial'; endIdx = idx + 2;
    } else if (idx + 2 < ts.length && contiguous(raw, ts, idx, idx + 3) && get(D.existirAux, v) && ts[idx + 1].value === 'existir' && nominalTail(ts, idx + 2, allowContinuation)) {
      replacement = get(D.existirAux, v) + ' existir'; id = '004'; kind = 'auxiliar de existir com sujeito plural'; endIdx = idx + 2;
    } else if (get(D.fazer, v) && idx + 2 < ts.length && contiguous(raw, ts, idx, idx + 3) &&
               (has(D.amounts, ts[idx + 1].value) || /^[0-9]+$/.test(ts[idx + 1].value)) &&
               has(D.timeUnits, ts[idx + 2].value) &&
               ((idx + 3 < ts.length && ts[idx + 3].value === 'que') || idx + 3 === ts.length)) {
      replacement = get(D.fazer, v); id = '005'; kind = 'fazer indicando tempo decorrido';
    }
    if (!id) { return null; }
    return { id: id, kind: kind, replacement: replacement, startIdx: startIdx, endIdx: endIdx };
  }

  function agreement(text, cap) {
    var clean = E.protectedText(text), slices = R.sentences(text), out = [], i, s, raw, ts, headIdx, hit, k, between;
    for (i = 0; i < slices.length && out.length < cap; i += 1) {
      s = slices[i]; raw = text.slice(s.start, s.end);
      if (raw.length > 1000 || raw !== clean.slice(s.start, s.end) || /^\s*[—–-]/.test(raw)) { continue; }
      ts = R.tokens(raw); if (ts.length < 2) { continue; }

      /* 1. Padrão clássico de início de frase (com advérbio/prefixo opcional) */
      hit = null;
      if (/^\s*$/.test(raw.slice(0, ts[0].start))) {
        headIdx = (ts.length >= 3 && has(D.agreementPrefixes, ts[0].value)) ? 1 : 0;
        if (headIdx === 0 || contiguous(raw, ts, 0, 2) || /^,[ \t\u00a0]+$/.test(raw.slice(ts[0].end, ts[1].start))) {
          hit = matchVerbAt(raw, ts, headIdx, true);
        }
      }
      var startSearch = 1;
      if (hit) {
        out.push(S.finding('concordancia', 'PTBR-CON-' + hit.id, text, s.start + ts[hit.startIdx].start, s.start + ts[hit.endIdx - 1].end,
          'Concordância para conferir: “' + hit.replacement + '”.',
          'O trecho cabe no padrão local de ' + hit.kind + '.',
          'Se esse é o sentido pretendido, a forma de referência é “' + hit.replacement + '”.',
          'Fala brasileira, elipse, personificação e usos pessoais de haver podem sustentar outra leitura. Não é uma ordem de correção.',
          'Recorte de haver existencial, existir pessoal e fazer temporal apoiado no inventário local, PortiLexicon e P01 aquecido. Não faz concordância geral nem condena ter existencial.',
          D.verbSource, { severity: 'aviso', confidence: 'moderada', reference: hit.replacement }));
        startSearch = hit.endIdx;
      }

      /* 2. Padrão interno após conjunção/relativo ("... que houveram problemas...", "..., pois existem...") */
      for (k = startSearch; k + 1 < ts.length && out.length < cap; k += 1) {
        between = raw.slice(ts[k - 1].end, ts[k].start);
        var afterClauseBoundary = has(D.agreementConnectors, ts[k - 1].value) && /^[ \t\u00a0]+$/.test(between);
        var afterPunct = /^[,;:][ \t\u00a0]+$/.test(between);
        if (!afterClauseBoundary && !afterPunct) { continue; }
        /* Se houver prefixo adverbial logo após a fronteira ("que ainda houveram..."), avançar 1 token. */
        var targetIdx = k;
        if (has(D.agreementPrefixes, ts[k].value) && k + 2 < ts.length && contiguous(raw, ts, k, k + 2)) {
          targetIdx = k + 1;
        }
        hit = matchVerbAt(raw, ts, targetIdx, true);
        if (!hit) { continue; }
        out.push(S.finding('concordancia', 'PTBR-CON-' + hit.id, text, s.start + ts[hit.startIdx].start, s.start + ts[hit.endIdx - 1].end,
          'Concordância para conferir: “' + hit.replacement + '”.',
          'O trecho cabe no padrão local de ' + hit.kind + '.',
          'Se esse é o sentido pretendido, a forma de referência é “' + hit.replacement + '”.',
          'Fala brasileira, elipse, personificação e usos pessoais de haver podem sustentar outra leitura. Não é uma ordem de correção.',
          'Recorte de haver existencial, existir pessoal e fazer temporal apoiado no inventário local, PortiLexicon e P01 aquecido. Não faz concordância geral nem condena ter existencial.',
          D.verbSource, { severity: 'aviso', confidence: 'moderada', reference: hit.replacement }));
        k = hit.endIdx;
      }
    }
    return out;
  }

  (E.extensions = E.extensions || []).push(function (register) {
    register({ id: 'crase', analyze: crase });
    register({ id: 'concordancia', analyze: agreement });
  });
}(typeof window !== 'undefined' ? window : this));
