/* Inventário curado de conectivos e operadores argumentativos PT-BR em 9 famílias (M06 v1 / P08).
 * Fontes: Ingedore Villaça Koch (A coesão textual); Cunha & Cintra (7ª ed., 2017). ES5 estrito. */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};

  var families = {
    adicao: { label: 'Adição e acréscimo', hint: 'soma ideias ou argumentos na mesma direção' },
    oposicao: { label: 'Oposição e concessão', hint: 'contrasta ideias, ressalva ou introduz contraponto' },
    conclusao: { label: 'Conclusão e síntese', hint: 'encerra raciocínio, sintetiza ou deriva consequência lógica' },
    causa: { label: 'Causa e explicação', hint: 'indica origem, razão ou justificativa de um fato' },
    consequencia: { label: 'Consequência', hint: 'apresenta resultado ou efeito decorrente do anterior' },
    finalidade: { label: 'Finalidade', hint: 'explicita objetivo, meta ou propósito' },
    condicao: { label: 'Condição e hipótese', hint: 'estabelece requisito, reserva ou cenário hipotético' },
    tempo_sequencia: { label: 'Tempo e progressão', hint: 'ordena etapas, marcos temporais ou encadeamento' },
    retomada_explicacao: { label: 'Retomada e perspectiva', hint: 'retoma, exemplifica, esclarece ou enquadra o ponto de vista' }
  };

  /* [termo normalizado em NFC minúsculas, família] */
  var raw = [
    /* 1. Adição e acréscimo (18) */
    ['além disso', 'adicao'],
    ['além do mais', 'adicao'],
    ['além do que', 'adicao'],
    ['ademais', 'adicao'],
    ['outrossim', 'adicao'],
    ['somado a isso', 'adicao'],
    ['somada a isso', 'adicao'],
    ['aliado a isso', 'adicao'],
    ['aliada a isso', 'adicao'],
    ['ainda mais', 'adicao'],
    ['igualmente', 'adicao'],
    ['bem como', 'adicao'],
    ['assim como', 'adicao'],
    ['não só', 'adicao'],
    ['mas também', 'adicao'],
    ['como também', 'adicao'],
    ['tampouco', 'adicao'],
    ['em acréscimo', 'adicao'],

    /* 2. Oposição e concessão (20) */
    ['porém', 'oposicao'],
    ['contudo', 'oposicao'],
    ['todavia', 'oposicao'],
    ['entretanto', 'oposicao'],
    ['no entanto', 'oposicao'],
    ['não obstante', 'oposicao'],
    ['em contrapartida', 'oposicao'],
    ['por outro lado', 'oposicao'],
    ['pelo contrário', 'oposicao'],
    ['ao contrário', 'oposicao'],
    ['apesar disso', 'oposicao'],
    ['apesar de', 'oposicao'],
    ['embora', 'oposicao'],
    ['conquanto', 'oposicao'],
    ['ainda que', 'oposicao'],
    ['mesmo que', 'oposicao'],
    ['posto que', 'oposicao'],
    ['se bem que', 'oposicao'],
    ['a despeito de', 'oposicao'],
    ['ao passo que', 'oposicao'],

    /* 3. Conclusão e síntese (20) */
    ['portanto', 'conclusao'],
    ['logo', 'conclusao'],
    ['assim', 'conclusao'],
    ['dessa forma', 'conclusao'],
    ['desse modo', 'conclusao'],
    ['dessa maneira', 'conclusao'],
    ['diante disso', 'conclusao'],
    ['diante desse cenário', 'conclusao'],
    ['diante do exposto', 'conclusao'],
    ['por conseguinte', 'conclusao'],
    ['por fim', 'conclusao'],
    ['em suma', 'conclusao'],
    ['em síntese', 'conclusao'],
    ['em conclusão', 'conclusao'],
    ['enfim', 'conclusao'],
    ['sendo assim', 'conclusao'],
    ['destarte', 'conclusao'],
    ['dessarte', 'conclusao'],
    ['em vista disso', 'conclusao'],
    ['somente assim', 'conclusao'],

    /* 4. Causa e explicação (16) */
    ['porque', 'causa'],
    ['visto que', 'causa'],
    ['uma vez que', 'causa'],
    ['já que', 'causa'],
    ['dado que', 'causa'],
    ['porquanto', 'causa'],
    ['haja vista', 'causa'],
    ['em virtude de', 'causa'],
    ['devido a', 'causa'],
    ['em razão de', 'causa'],
    ['por causa de', 'causa'],
    ['graças a', 'causa'],
    ['em decorrência de', 'causa'],
    ['pois', 'causa'],
    ['na medida em que', 'causa'],
    ['tendo em vista', 'causa'],

    /* 5. Consequência (11) */
    ['por isso', 'consequencia'],
    ['por essa razão', 'consequencia'],
    ['por esse motivo', 'consequencia'],
    ['consequentemente', 'consequencia'],
    ['em consequência', 'consequencia'],
    ['por consequência', 'consequencia'],
    ['de modo que', 'consequencia'],
    ['de forma que', 'consequencia'],
    ['de maneira que', 'consequencia'],
    ['de sorte que', 'consequencia'],
    ['tanto que', 'consequencia'],

    /* 6. Finalidade (9) */
    ['a fim de que', 'finalidade'],
    ['a fim de', 'finalidade'],
    ['para que', 'finalidade'],
    ['com o intuito de', 'finalidade'],
    ['com o objetivo de', 'finalidade'],
    ['com a finalidade de', 'finalidade'],
    ['com o propósito de', 'finalidade'],
    ['visando a', 'finalidade'],
    ['para tanto', 'finalidade'],

    /* 7. Condição e hipótese (9) */
    ['caso', 'condicao'],
    ['desde que', 'condicao'],
    ['contanto que', 'condicao'],
    ['a menos que', 'condicao'],
    ['a não ser que', 'condicao'],
    ['salvo se', 'condicao'],
    ['exceto se', 'condicao'],
    ['sem que', 'condicao'],
    ['na hipótese de', 'condicao'],

    /* 8. Tempo, ordem e progressão (21) */
    ['primeiramente', 'tempo_sequencia'],
    ['em primeiro lugar', 'tempo_sequencia'],
    ['em primeiro plano', 'tempo_sequencia'],
    ['em segundo lugar', 'tempo_sequencia'],
    ['em segundo plano', 'tempo_sequencia'],
    ['inicialmente', 'tempo_sequencia'],
    ['a princípio', 'tempo_sequencia'],
    ['antes de tudo', 'tempo_sequencia'],
    ['em seguida', 'tempo_sequencia'],
    ['posteriormente', 'tempo_sequencia'],
    ['após isso', 'tempo_sequencia'],
    ['depois disso', 'tempo_sequencia'],
    ['simultaneamente', 'tempo_sequencia'],
    ['enquanto isso', 'tempo_sequencia'],
    ['ao mesmo tempo', 'tempo_sequencia'],
    ['atualmente', 'tempo_sequencia'],
    ['hodiernamente', 'tempo_sequencia'],
    ['por último', 'tempo_sequencia'],
    ['finalmente', 'tempo_sequencia'],
    ['assim que', 'tempo_sequencia'],
    ['logo que', 'tempo_sequencia'],

    /* 9. Retomada, exemplificação e perspectiva (19) */
    ['isto é', 'retomada_explicacao'],
    ['ou seja', 'retomada_explicacao'],
    ['a saber', 'retomada_explicacao'],
    ['quer dizer', 'retomada_explicacao'],
    ['por exemplo', 'retomada_explicacao'],
    ['a título de exemplo', 'retomada_explicacao'],
    ['sob essa ótica', 'retomada_explicacao'],
    ['sob esse viés', 'retomada_explicacao'],
    ['sob essa perspectiva', 'retomada_explicacao'],
    ['nesse sentido', 'retomada_explicacao'],
    ['nesse contexto', 'retomada_explicacao'],
    ['nessa perspectiva', 'retomada_explicacao'],
    ['nesse cenário', 'retomada_explicacao'],
    ['nessa lógica', 'retomada_explicacao'],
    ['conforme', 'retomada_explicacao'],
    ['segundo', 'retomada_explicacao'],
    ['de acordo com', 'retomada_explicacao'],
    ['em outras palavras', 'retomada_explicacao'],
    ['do ponto de vista', 'retomada_explicacao']
  ];

  var entries = [], index = {}, i, j, parts, node;
  for (i = 0; i < raw.length; i += 1) {
    entries.push({ term: raw[i][0], family: raw[i][1] });
    parts = raw[i][0].split(' ');
    node = index;
    for (j = 0; j < parts.length; j += 1) {
      if (!Object.prototype.hasOwnProperty.call(node, '$' + parts[j])) {
        node['$' + parts[j]] = {};
      }
      node = node['$' + parts[j]];
    }
    node.entry = i;
  }

  root.Escr.cohesionData = {
    version: 'coesao-1.0.0',
    source: {
      title: 'Ingedore Villaça Koch, A coesão textual; Cunha & Cintra, Nova gramática do português contemporâneo (7ª ed., 2017). Inventário editorial local de operadores discursivos (M06 v1), sem juízo de nota.',
      url: null
    },
    families: families,
    entries: entries,
    index: index
  };
}(typeof window !== 'undefined' ? window : this));
