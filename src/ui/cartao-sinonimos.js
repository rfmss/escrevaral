(function (root) {
  'use strict';
  root.Escr = root.Escr || {};

  function byId(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) { el.addEventListener(ev, fn, false); } }
  function canonical(word) {
    var w = String(word || '');
    if (w.normalize) { w = w.normalize('NFC'); }
    return w.toLowerCase().replace(/^\s+|\s+$/g, '');
  }

  function matchCasing(original, replacement) {
    if (!original || !replacement) { return replacement; }
    var first = original.charAt(0);
    if (first === first.toUpperCase() && first !== first.toLowerCase()) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }
    return replacement;
  }

  function trimWordSelection(raw, start) {
    if (!raw || raw.length > 64) { return null; }
    var leading = raw.match(/^\s*/)[0].length;
    var trailing = raw.match(/[\s.,;:!?()[\]"'«»—–-]*$/)[0].length;
    var end = raw.length - trailing;
    if (end <= leading) { return null; }
    var word = raw.slice(leading, end);
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[-'’][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/.test(word)) { return null; }
    return { word: word, start: start + leading, end: start + end };
  }

  function stressClassLabel(syllables, tonic) {
    if (!syllables || !syllables.length) { return ''; }
    var n = syllables.length;
    if (n === 1) { return 'monossílabo'; }
    var fromEnd = n - 1 - tonic;
    if (fromEnd <= 0) { return 'oxítona'; }
    if (fromEnd === 1) { return 'paroxítona'; }
    return 'proparoxítona';
  }

  function getProsody(word) {
    var poetry = root.Escr.poetry;
    var q = canonical(word);
    if (!poetry || typeof poetry.wordReading !== 'function' || !q || /\s/.test(q)) { return null; }
    try {
      var r = poetry.wordReading(q);
      if (!r || !r.syllables || !r.syllables.length) { return null; }
      return {
        syllables: r.syllables,
        tonic: r.tonic,
        stressClass: stressClassLabel(r.syllables, r.tonic),
        rhyme: r.rhyme || '',
        assonance: r.assonance || ''
      };
    } catch (ignore) { return null; }
  }

  function getMorphologyDetails(word, resultForms, resultEntries) {
    var out = [], seen = {}, q = canonical(word), i, rows, desc, item;
    if (q && root.Escr.lookupMorphology && typeof root.Escr.lookupMorphology === 'function') {
      try {
        rows = root.Escr.lookupMorphology(q) || [];
        for (i = 0; i < rows.length && i < 6; i += 1) {
          desc = root.Escr.describeMorphology ? root.Escr.describeMorphology(rows[i]) : (rows[i].pos || '');
          if (rows[i].lemma && rows[i].lemma !== q) { desc += ' (lema: ' + rows[i].lemma + ')'; }
          if (desc && !seen[desc]) { seen[desc] = true; out.push(desc); }
        }
      } catch (ignore) {}
    }
    if (!out.length && resultForms && resultForms.length) {
      for (i = 0; i < resultForms.length && i < 5; i += 1) {
        item = resultForms[i];
        desc = (item.posLabel || item.pos || 'forma') + (item.lemma && item.lemma !== q ? ' (lema: ' + item.lemma + ')' : '');
        if (desc && !seen[desc]) { seen[desc] = true; out.push(desc); }
      }
    }
    if (!out.length && resultEntries && resultEntries.length) {
      for (i = 0; i < resultEntries.length && i < 5; i += 1) {
        item = resultEntries[i];
        if (!item || !item.posLabel) { continue; }
        desc = item.posLabel + (item.lemma && canonical(item.lemma) !== q ? ' (lema: ' + item.lemma + ')' : '');
        if (desc && !seen[desc]) { seen[desc] = true; out.push(desc); }
      }
    }
    return out;
  }

  function getCohesionRole(word) {
    var data = root.Escr.cohesionData;
    var q = canonical(word);
    if (!data || !data.entries || !q) { return null; }
    var i, e, fam;
    for (i = 0; i < data.entries.length; i += 1) {
      e = data.entries[i];
      if (e && e.term === q) {
        fam = (data.families && data.families[e.family]) || null;
        return {
          family: fam ? fam.label : e.family,
          note: fam && fam.hint ? fam.hint : ''
        };
      }
    }
    return null;
  }

  function getOrthoNote(word) {
    var K = root.Escr.knowledge;
    var q = canonical(word);
    if (!K || !K.rules || !q) { return null; }
    var own = Object.prototype.hasOwnProperty, i, r;
    for (i = 0; i < K.rules.length; i += 1) {
      r = K.rules[i];
      if (!r || !r.forms || !own.call(r.forms, q)) { continue; }
      if (r.id === 'PTBR-ORT-002') {
        return { kind: 'Forma anterior ao Acordo de 1990', ref: r.forms[q] };
      }
      if (r.id === 'PTBR-ACE-001') {
        return { kind: 'Acentuação de referência', ref: r.forms[q] };
      }
      return { kind: 'Grafia de referência', ref: r.forms[q] };
    }
    return null;
  }

  root.Escr.mountWordCard = function (opts) {
    var service = opts.service || (root.Escr.getLexicoP01 ? root.Escr.getLexicoP01() : (root.Escr.createLexicoP01 ? root.Escr.createLexicoP01() : null));
    var manuscript = opts.manuscriptEl;
    var richEl = opts.richEl || null;
    var cardEl = null;
    var debounceTimer = null;
    var requestToken = 0;
    var currentState = null;
    var historyStack = [];
    var showSources = false;
    var showTechSheet = false;
    var showAllSenses = false;

    function buildCard() {
      if (cardEl) { return cardEl; }
      var el = document.createElement('aside');
      el.id = 'esc-word-card';
      el.className = 'esc-palavra';
      el.setAttribute('role', 'region');
      el.setAttribute('aria-label', 'Dicionário, sinônimos e ficha técnica');
      el.hidden = true;
      document.body.appendChild(el);
      cardEl = el;
      return cardEl;
    }

    function hide(restoreFocus, keepSelectionBar) {
      var wasSelection = !!(currentState && currentState.mode !== 'manual');
      requestToken += 1;
      window.clearTimeout(debounceTimer);
      currentState = null;
      historyStack = [];
      showAllSenses = false;
      if (cardEl) {
        cardEl.hidden = true;
        if (document.body) { document.body.removeAttribute('data-esc-consulta-open'); }
        cardEl.textContent = '';
      }
      if (wasSelection && !keepSelectionBar && opts.onDismissSelection) {
        try { opts.onDismissSelection(); } catch (ignore) {}
      }
      if (restoreFocus) {
        if (richEl && !richEl.hidden && richEl.focus) { richEl.focus(); }
        else if (manuscript && !manuscript.hidden && manuscript.focus) { manuscript.focus(); }
      }
    }

    function openManual(initialWord, pushHistory) {
      if (!service) { return; }
      buildCard();
      showSources = false;
      showAllSenses = false;
      var q = String(initialWord || '').replace(/^\s+|\s+$/g, '');
      if (pushHistory && currentState && currentState.originalWord && canonical(currentState.originalWord) !== canonical(q)) {
        historyStack.push(currentState.originalWord);
        if (historyStack.length > 16) { historyStack.shift(); }
      } else if (!pushHistory) {
        historyStack = [];
      }
      currentState = {
        mode: 'manual',
        textNode: null,
        originalWord: q,
        replaceStart: 0,
        replaceEnd: 0,
        canReplace: false,
        loading: !!q,
        replacedWith: null,
        index: 0,
        result: q ? null : { state: 'idle', entries: [] }
      };
      renderCard();
      if (q) {
        var token = ++requestToken;
        service.lookup(q, function (res) {
          if (token !== requestToken || !currentState) { return; }
          currentState.loading = false;
          currentState.result = res;
          renderCard();
        });
      }
    }

    function renderProsodyBar(parent, word) {
      var p = getProsody(word);
      if (!p) { return null; }
      var bar = document.createElement('p');
      bar.className = 'esc-palavra-prosody';
      var sylWrap = document.createElement('span');
      sylWrap.className = 'esc-palavra-syllables';
      for (var i = 0; i < p.syllables.length; i += 1) {
        if (i > 0) {
          var dot = document.createElement('span');
          dot.className = 'esc-palavra-syldot';
          dot.textContent = '·';
          sylWrap.appendChild(dot);
        }
        var part = document.createElement(i === p.tonic ? 'strong' : 'span');
        part.className = i === p.tonic ? 'esc-palavra-tonic' : 'esc-palavra-syl';
        part.textContent = p.syllables[i];
        sylWrap.appendChild(part);
      }
      bar.appendChild(sylWrap);
      var meta = document.createElement('span');
      meta.className = 'esc-palavra-stress';
      meta.textContent = p.stressClass + ' · ' + p.syllables.length + (p.syllables.length === 1 ? ' sílaba' : ' sílabas');
      bar.appendChild(meta);
      parent.appendChild(bar);
      return p;
    }

    function renderLabels(parent, entry) {
      if (!entry || !entry.labels || !entry.labels.length) { return; }
      var wrap = document.createElement('div');
      wrap.className = 'esc-palavra-labels';
      for (var i = 0; i < entry.labels.length && i < 4; i += 1) {
        var chip = document.createElement('span');
        chip.className = 'esc-palavra-label-chip' + (entry.technical ? ' is-tech' : '');
        chip.textContent = entry.labels[i];
        wrap.appendChild(chip);
      }
      parent.appendChild(wrap);
    }

    function renderCard() {
      buildCard();
      if (!currentState) { hide(false); return; }
      cardEl.textContent = '';
      cardEl.className = 'esc-palavra' + (currentState.mode === 'manual' ? ' is-manual' : '');

      var header = document.createElement('header');
      header.className = 'esc-palavra-header';
      var headLeft = document.createElement('div');
      headLeft.className = 'esc-palavra-head-left';
      if (historyStack.length) {
        var backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'esc-palavra-back';
        backBtn.textContent = '←';
        backBtn.title = 'Voltar para “' + historyStack[historyStack.length - 1] + '”';
        backBtn.setAttribute('aria-label', 'Voltar ao verbete anterior');
        on(backBtn, 'click', function () {
          var prevWord = historyStack.pop();
          if (prevWord) { openManual(prevWord, false); }
        });
        headLeft.appendChild(backBtn);
      }
      var title = document.createElement('strong');
      title.className = 'esc-palavra-title';
      title.textContent = currentState.originalWord || 'Dicionário da oficina';
      headLeft.appendChild(title);

      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'esc-palavra-icon';
      closeBtn.textContent = '×';
      closeBtn.setAttribute('aria-label', 'Fechar consulta');
      on(closeBtn, 'click', function () { hide(true); });
      header.appendChild(headLeft);
      header.appendChild(closeBtn);
      cardEl.appendChild(header);

      var content = document.createElement('div');
      content.className = 'esc-palavra-content';

      var prosody = currentState.originalWord ? renderProsodyBar(content, currentState.originalWord) : null;
      var orthoNote = currentState.originalWord ? getOrthoNote(currentState.originalWord) : null;
      var cohesionRole = currentState.originalWord ? getCohesionRole(currentState.originalWord) : null;

      if (orthoNote) {
        var oBox = document.createElement('p');
        oBox.className = 'esc-palavra-note-chip';
        oBox.textContent = orthoNote.kind + ': “' + orthoNote.ref + '”';
        content.appendChild(oBox);
      }
      if (cohesionRole) {
        var cBox = document.createElement('p');
        cBox.className = 'esc-palavra-note-chip is-coesao';
        cBox.textContent = 'Operador de coesão · ' + cohesionRole.family;
        content.appendChild(cBox);
      }

      if (currentState.loading) {
        var waitP = document.createElement('p');
        waitP.className = 'esc-palavra-status';
        waitP.textContent = 'Consultando dicionário local…';
        content.appendChild(waitP);
      } else if (currentState.result && currentState.result.state === 'idle') {
        var idleP = document.createElement('p');
        idleP.className = 'esc-palavra-status';
        idleP.textContent = 'Consulte significados, sinônimos, sílabas, morfologia e termos técnicos 100% offline.';
        content.appendChild(idleP);
      } else if (!currentState.result || currentState.result.state !== 'found' || !currentState.result.entries.length) {
        var msgP = document.createElement('p');
        msgP.className = 'esc-palavra-status';
        msgP.textContent = currentState.result && currentState.result.state === 'unavailable'
          ? 'Dicionário de sinônimos indisponível nesta cópia.'
          : 'Palavra fora do recorte de definições locais; isso não indica erro.';
        content.appendChild(msgP);
      } else {
        var entries = currentState.result.entries;
        var idx = Math.max(0, Math.min(entries.length - 1, currentState.index || 0));
        var entry = entries[idx];

        if (showAllSenses && entries.length > 1) {
          var list = document.createElement('ol');
          list.className = 'esc-palavra-all-senses';
          for (var si = 0; si < entries.length; si += 1) {
            var se = entries[si];
            var li = document.createElement('li');
            li.className = 'esc-palavra-sense-item';
            var metaLine = document.createElement('span');
            metaLine.className = 'esc-palavra-class';
            metaLine.textContent = (se.posLabel || '') + (se.labels && se.labels.length ? ' · ' + se.labels.join(', ') : '');
            li.appendChild(metaLine);
            if (se.definition) {
              var dp = document.createElement('p');
              dp.className = 'esc-palavra-definition';
              dp.textContent = se.definition;
              li.appendChild(dp);
            }
            list.appendChild(li);
          }
          content.appendChild(list);
        } else {
          if (entry.posLabel || entry.lemma) {
            var cls = document.createElement('p');
            cls.className = 'esc-palavra-class';
            cls.textContent = (entry.posLabel ? entry.posLabel : '') +
              (entry.lemma && canonical(entry.lemma) !== canonical(currentState.originalWord) ? ' · lema: ' + entry.lemma : '');
            content.appendChild(cls);
          }
          renderLabels(content, entry);
          if (entry.definition) {
            var def = document.createElement('p');
            def.className = 'esc-palavra-definition';
            def.textContent = entry.definition;
            content.appendChild(def);
          }
        }

        var allSyns = (entry.allSynonyms && entry.allSynonyms.length) ? entry.allSynonyms : (entry.synonyms || []);
        if (entry.synonyms && entry.synonyms.length && currentState.canReplace) {
          var wordsWrap = document.createElement('div');
          wordsWrap.className = 'esc-palavra-words';
          entry.synonyms.slice(0, 3).forEach(function (syn) {
            var applied = currentState.replacedWith === syn;
            var btn = document.createElement('button');
            btn.type = 'button';
            function applyText(nextWord, nextReplaced) {
              if (currentState.mode === 'rich' && currentState.textNode) {
                var val = currentState.textNode.nodeValue || '';
                currentState.textNode.nodeValue = val.slice(0, currentState.replaceStart) + nextWord + val.slice(currentState.replaceEnd);
                currentState.replaceEnd = currentState.replaceStart + nextWord.length;
                currentState.replacedWith = nextReplaced;
                if (opts.onRichSync) { opts.onRichSync(); }
                renderCard();
              } else if (opts.onReplace && manuscript) {
                opts.onReplace(currentState.replaceStart, currentState.replaceEnd, nextWord);
                currentState.replaceEnd = currentState.replaceStart + nextWord.length;
                currentState.replacedWith = nextReplaced;
                renderCard();
              }
            }
            if (applied) {
              btn.className = 'esc-palavra-undo';
              btn.textContent = 'Desfazer (' + matchCasing(currentState.originalWord, syn) + ')';
              on(btn, 'click', function () { applyText(currentState.originalWord, null); });
            } else {
              btn.className = 'esc-palavra-word';
              btn.textContent = matchCasing(currentState.originalWord, syn);
              on(btn, 'click', function () { applyText(matchCasing(currentState.originalWord, syn), syn); });
            }
            wordsWrap.appendChild(btn);
          });
          content.appendChild(wordsWrap);
        } else if (allSyns.length) {
          var synHead = document.createElement('p');
          synHead.className = 'esc-palavra-section-label';
          synHead.textContent = entry.technical ? 'Termos relacionados' : 'Sinônimos e aproximações';
          content.appendChild(synHead);
          var relWrap = document.createElement('div');
          relWrap.className = 'esc-palavra-words';
          allSyns.slice(0, 10).forEach(function (syn) {
            var rBtn = document.createElement('button');
            rBtn.type = 'button';
            rBtn.className = 'esc-palavra-rel-btn';
            rBtn.textContent = syn;
            rBtn.title = 'Abrir verbete de “' + syn + '”';
            on(rBtn, 'click', function () { openManual(syn, true); });
            relWrap.appendChild(rBtn);
          });
          content.appendChild(relWrap);
        }

        if (entries.length > 1) {
          var nav = document.createElement('div');
          nav.className = 'esc-palavra-nav';
          if (!showAllSenses) {
            var prev = document.createElement('button');
            prev.type = 'button';
            prev.textContent = '‹';
            prev.disabled = idx === 0;
            on(prev, 'click', function () { currentState.index = idx - 1; renderCard(); });
            var pos = document.createElement('span');
            pos.textContent = (idx + 1) + ' de ' + entries.length;
            var next = document.createElement('button');
            next.type = 'button';
            next.textContent = '›';
            next.disabled = idx >= entries.length - 1;
            on(next, 'click', function () { currentState.index = idx + 1; renderCard(); });
            nav.appendChild(prev);
            nav.appendChild(pos);
            nav.appendChild(next);
          }
          var toggleAll = document.createElement('button');
          toggleAll.type = 'button';
          toggleAll.className = 'esc-palavra-all-btn';
          toggleAll.textContent = showAllSenses ? 'Uma acepção' : ('Ver todas (' + entries.length + ')');
          on(toggleAll, 'click', function () { showAllSenses = !showAllSenses; renderCard(); });
          nav.appendChild(toggleAll);
          content.appendChild(nav);
        }
      }

      /* Ficha técnica recolhível (Morfologia, Prosódia/Rima, Coesão, Fonte) */
      if (!currentState.loading && currentState.originalWord) {
        var morphList = getMorphologyDetails(currentState.originalWord, currentState.result && currentState.result.forms, currentState.result && currentState.result.entries);
        if (prosody || morphList.length || cohesionRole) {
          var techBtn = document.createElement('button');
          techBtn.type = 'button';
          techBtn.className = 'esc-palavra-tech-toggle';
          techBtn.setAttribute('aria-expanded', showTechSheet ? 'true' : 'false');
          techBtn.textContent = showTechSheet ? 'Ocultar ficha técnica ▴' : 'Ficha técnica (morfologia e prosódia) ▾';
          on(techBtn, 'click', function () { showTechSheet = !showTechSheet; renderCard(); });
          content.appendChild(techBtn);

          if (showTechSheet) {
            var dl = document.createElement('dl');
            dl.className = 'esc-palavra-tech';
            function addRow(k, v) {
              var dt = document.createElement('dt'); dt.textContent = k;
              var dd = document.createElement('dd'); dd.textContent = v;
              dl.appendChild(dt); dl.appendChild(dd);
            }
            if (morphList.length) {
              addRow('Morfologia', morphList.join(' · '));
            }
            if (prosody) {
              addRow('Sílabas', prosody.syllables.join('-') + ' (' + prosody.stressClass + ')');
              if (prosody.rhyme) {
                addRow('Terminação de rima', '-' + prosody.rhyme + (prosody.assonance ? ' · toante: ' + prosody.assonance : ''));
              }
            }
            if (cohesionRole) {
              addRow('Função textual', 'Conector de ' + cohesionRole.family + (cohesionRole.note ? ' — ' + cohesionRole.note : ''));
            }
            if (currentState.result && currentState.result.entries && currentState.result.entries.length) {
              var activeEntry = currentState.result.entries[Math.max(0, Math.min(currentState.result.entries.length - 1, currentState.index || 0))];
              if (activeEntry && activeEntry.source) {
                addRow('Fonte do verbete', activeEntry.source);
              }
            }
            content.appendChild(dl);
          }
        }
      }

      if (!currentState.loading) {
        /* Quando aberto por seleção no texto, integra Copiar / Recortar / Analisar no mesmo menu único */
        if (currentState.mode !== 'manual') {
          var selActions = document.createElement('div');
          selActions.className = 'esc-palavra-sel-actions';
          var copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.textContent = 'Copiar';
          on(copyBtn, 'click', function () {
            var nativeCopy = byId('selection-copy');
            if (nativeCopy) { nativeCopy.click(); }
            copyBtn.textContent = 'Copiado';
            window.setTimeout(function () { if (copyBtn) { copyBtn.textContent = 'Copiar'; } }, 900);
          });
          selActions.appendChild(copyBtn);
          if (currentState.canReplace) {
            var cutBtn = document.createElement('button');
            cutBtn.type = 'button';
            cutBtn.textContent = 'Recortar';
            on(cutBtn, 'click', function () {
              var nativeCut = byId('selection-cut');
              if (nativeCut) { nativeCut.click(); }
              hide(true);
            });
            selActions.appendChild(cutBtn);
          }
          var exBtn = document.createElement('button');
          exBtn.type = 'button';
          exBtn.textContent = 'Analisar';
          on(exBtn, 'click', function () {
            var nativeEx = byId('selection-examine');
            hide(false);
            if (nativeEx) { nativeEx.click(); }
          });
          selActions.appendChild(exBtn);
          content.appendChild(selActions);
        }

        var toolsRow = document.createElement('div');
        toolsRow.className = 'esc-palavra-tools';
        var form = document.createElement('form');
        form.className = 'esc-palavra-search-form';
        var sInp = document.createElement('input');
        sInp.type = 'search';
        sInp.className = 'esc-palavra-search-input';
        sInp.placeholder = 'Consultar palavra ou termo';
        sInp.value = currentState.mode === 'manual' ? (currentState.originalWord || '') : '';
        var sBtn = document.createElement('button');
        sBtn.type = 'submit';
        sBtn.className = 'esc-palavra-search-btn';
        sBtn.textContent = 'Buscar';
        on(form, 'submit', function (ev) {
          ev.preventDefault();
          var w = String(sInp.value || '').replace(/^\s+|\s+$/g, '');
          if (w) { openManual(w, true); }
        });
        form.appendChild(sInp);
        form.appendChild(sBtn);
        toolsRow.appendChild(form);

        var infoBtn = document.createElement('button');
        infoBtn.type = 'button';
        infoBtn.className = 'esc-palavra-info-btn';
        infoBtn.title = 'Fontes da consulta lexical';
        infoBtn.setAttribute('aria-pressed', showSources ? 'true' : 'false');
        infoBtn.textContent = 'i';
        on(infoBtn, 'click', function () { showSources = !showSources; renderCard(); });
        toolsRow.appendChild(infoBtn);
        content.appendChild(toolsRow);

        if (showSources) {
          var srcBox = document.createElement('p');
          srcBox.className = 'esc-palavra-sources';
          var techCount = (root.Escr.glossarioTecnico && root.Escr.glossarioTecnico.count) || 0;
          srcBox.textContent = 'Dicionário local do Escrevaral (7.661 verbetes P01, 92.148 formas + ' + techCount + ' verbetes técnicos): Wikcionário em português (CC-BY-SA 4.0), OpenWordNet-PT (CC-BY-SA 4.0), PortiLexicon-UD (MIT) e Glossário Técnico curado. 100% offline.';
          content.appendChild(srcBox);
        }

        /* Ponte silenciosa com o Guia Usos da Língua (Dicionário de Dificuldades PT-BR) */
        if (currentState.originalWord && root.Escr.dificuldades && root.Escr.dificuldades.lookupWord && typeof root.Escr.openUsosLingua === 'function') {
          var usoHit = root.Escr.dificuldades.lookupWord(currentState.originalWord);
          if (usoHit) {
            var usoBtn = document.createElement('button');
            usoBtn.type = 'button';
            usoBtn.className = 'esc-palavra-uso-link';
            usoBtn.textContent = 'Usos da língua: ' + usoHit.titulo + ' →';
            on(usoBtn, 'click', function () {
              hide(false);
              root.Escr.openUsosLingua(usoHit.id);
            });
            content.appendChild(usoBtn);
          }
        }
      }

      cardEl.appendChild(content);
      cardEl.hidden = false;
      if (document.body) { document.body.setAttribute('data-esc-consulta-open', 'true'); }
      if (currentState.result && currentState.result.state === 'idle' && cardEl.querySelector) {
        var idleInput = cardEl.querySelector('.esc-palavra-search-input');
        if (idleInput && idleInput.focus) { try { idleInput.focus(); } catch (ignore) {} }
      }
    }

    function inspectSelection() {
      if (!service) { return; }
      var mode = 'plain', clean = null, textNode = null, canReplace = false;
      if (richEl && !richEl.hidden && document.activeElement && (document.activeElement === richEl || (richEl.contains && richEl.contains(document.activeElement))) && typeof window !== 'undefined' && window.getSelection) {
        var sel = window.getSelection();
        if (sel && sel.rangeCount && !sel.isCollapsed) {
          var range = sel.getRangeAt(0);
          if (range.startContainer === range.endContainer && range.startContainer.nodeType === 3 && richEl.contains(range.startContainer)) {
            clean = trimWordSelection((range.startContainer.nodeValue || '').slice(range.startOffset, range.endOffset), range.startOffset);
            textNode = range.startContainer;
            mode = 'rich';
            canReplace = richEl.getAttribute('contenteditable') === 'true';
          }
        }
      } else if (manuscript && !manuscript.hidden && document.activeElement === manuscript) {
        var start = manuscript.selectionStart, end = manuscript.selectionEnd;
        if (typeof start === 'number' && typeof end === 'number' && end > start) {
          clean = trimWordSelection(manuscript.value.slice(start, end), start);
          canReplace = !manuscript.readOnly && !manuscript.disabled;
        }
      } else {
        return;
      }
      if (!clean) {
        if (currentState) { hide(false, true); }
        return;
      }
      if (currentState && currentState.mode === mode && currentState.replaceStart === clean.start && currentState.originalWord === clean.word) {
        return;
      }
      showAllSenses = false;
      var token = ++requestToken;
      currentState = {
        mode: mode,
        textNode: textNode,
        originalWord: clean.word,
        replaceStart: clean.start,
        replaceEnd: clean.end,
        canReplace: canReplace,
        loading: true,
        replacedWith: null,
        index: 0,
        result: null
      };
      renderCard();
      service.lookup(clean.word, function (res) {
        if (token !== requestToken || !currentState) { return; }
        currentState.loading = false;
        currentState.result = res;
        renderCard();
      });
    }

    function scheduleInspect() {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(inspectSelection, 140);
    }

    function bindTarget(el) {
      if (!el) { return; }
      on(el, 'mouseup', scheduleInspect);
      on(el, 'touchend', scheduleInspect);
      on(el, 'keyup', function (ev) {
        if (ev.shiftKey && ev.keyCode >= 33 && ev.keyCode <= 40) { scheduleInspect(); }
      });
      on(el, 'input', function () {
        if (currentState) { hide(false); }
      });
    }
    bindTarget(manuscript);
    bindTarget(richEl);

    on(document, 'keydown', function (ev) {
      if (ev.keyCode === 27 && cardEl && !cardEl.hidden) {
        ev.preventDefault();
        ev.stopPropagation();
        hide(true);
      }
    });
    on(document, 'mousedown', function (ev) {
      if (!cardEl || cardEl.hidden) { return; }
      if (cardEl.contains(ev.target) || ev.target === manuscript || (richEl && (ev.target === richEl || (richEl.contains && richEl.contains(ev.target))))) { return; }
      hide(false);
    });

    return {
      hide: hide,
      inspectSelection: inspectSelection,
      trimWordSelection: trimWordSelection,
      openManual: openManual
    };
  };
}(typeof window !== 'undefined' ? window : this));
