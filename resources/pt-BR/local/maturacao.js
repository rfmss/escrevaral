(function (root) {
  'use strict';
  var E = root.Escr;
  E.maturationData = {
    version: '3.0.0',
    craseSource: { title: 'Senado Federal, Manual de Comunicação, Crase, itens 1 e 4 de Não ocorre crase; consultado em 10/09/2026', url: 'https://www12.senado.leg.br/manualdecomunicacao/estilos/crase' },
    verbSource: { title: 'Recorte local de concordância; corpus C2 e normativeVerbSupplement.ts de rfmss/escrevaral, main 816ca7e. Regra escolar de haver existencial, existir pessoal e fazer temporal; revisão bibliográfica individual pendente', url: null },
    styleSource: { title: 'Critério descritivo local v1, adaptado de analise-engine.js e voz-estilistica.js do legado. Limiares operacionais, sem validação como medida de qualidade literária', url: null },
    crasePronouns: ['ele', 'ela', 'eles', 'elas', 'você', 'vocês', 'mim', 'ti', 'si', 'nós', 'vós'],
    craseInfinitives: [
      'abrir', 'acabar', 'achar', 'acordar', 'acreditar', 'amar', 'analisar', 'andar', 'aprender', 'assegurar',
      'atingir', 'brilhar', 'cair', 'caminhar', 'cantar', 'chegar', 'chorar', 'combater', 'começar', 'comer',
      'compreender', 'conhecer', 'construir', 'contar', 'continuar', 'correr', 'cortar', 'criar', 'cuidar', 'dar',
      'defender', 'deixar', 'descansar', 'descobrir', 'desenvolver', 'discutir', 'dizer', 'dormir', 'encontrar',
      'enfrentar', 'ensinar', 'entender', 'entrar', 'entregar', 'enviar', 'escrever', 'escutar', 'esperar',
      'esquecer', 'estar', 'estudar', 'evitar', 'explicar', 'falar', 'fazer', 'fechar', 'ficar', 'fugir',
      'garantir', 'guardar', 'investir', 'ir', 'lembrar', 'ler', 'levar', 'manter', 'melhorar', 'morar', 'mostrar',
      'narrar', 'nascer', 'observar', 'oferecer', 'olhar', 'ouvir', 'parar', 'participar', 'partir', 'passar',
      'pensar', 'perceber', 'perder', 'permanecer', 'permitir', 'precisar', 'procurar', 'promover', 'propor',
      'publicar', 'realizar', 'receber', 'reconhecer', 'reduzir', 'refletir', 'respeitar', 'revelar', 'revisar',
      'saber', 'sair', 'seguir', 'sentir', 'ser', 'sonhar', 'sorrir', 'superar', 'ter', 'terminar', 'trabalhar',
      'trazer', 'valorizar', 'ver', 'viajar', 'vir', 'visitar', 'viver', 'voltar'
    ],
    /* Substantivos estritamente masculinos em expressões frequentes onde não ocorre crase. */
    craseMasculines: [
      'pé', 'prazo', 'cavalo', 'lápis', 'óleo', 'bordo', 'gosto', 'tempo', 'ponto', 'rigor', 'sério', 'passo',
      'lado', 'modo', 'fogo', 'vento', 'sol', 'mar', 'frio', 'calor', 'olho', 'braço', 'peito', 'corpo', 'chão',
      'céu', 'cabo', 'termo', 'cargo', 'papel', 'dinheiro', 'crédito', 'serviço', 'preço', 'custo', 'trabalho',
      'estudo', 'acesso', 'respeito', 'propósito', 'texto', 'livro', 'caderno', 'filme', 'jogo', 'som', 'ar',
      'gás', 'vapor', 'remo', 'pano', 'vácuo', 'zero', 'juros', 'público'
    ],
    /* Artigos indefinidos e pronomes que rejeitam crase (com guarda para "à uma hora / à uma da..."). */
    craseForbiddenDeterminers: [
      'um', 'uma', 'uns', 'umas',
      'este', 'esta', 'estes', 'estas', 'esse', 'essa', 'esses', 'essas', 'isto', 'isso',
      'quem', 'ninguém', 'alguém', 'tudo', 'nada', 'cada', 'qualquer', 'quaisquer',
      'cujo', 'cuja', 'cujos', 'cujas', 'nenhum', 'nenhuma',
      'vários', 'várias', 'muitos', 'muitas', 'poucos', 'poucas', 'todos', 'outros', 'outras'
    ],
    /* Palavras em locuções repetidas ("frente a frente", "dia a dia") que não levam crase. */
    craseRepeatedWords: [
      'cara', 'frente', 'dia', 'passo', 'lado', 'gota', 'pouco', 'mão', 'olho', 'porta',
      'casa', 'palmo', 'ponto', 'linha', 'folha', 'par', 'braço', 'peito', 'boca', 'corpo', 'pé'
    ],
    /* Substantivos plurais inequívocos (além de PortiLexicon e ponte P01); nunca deduzir plural só pelo sufixo s. */
    pluralNouns: [
      'problemas', 'livros', 'cartas', 'pessoas', 'autores', 'autoras', 'escritores', 'escritoras',
      'leitores', 'leitoras', 'meninos', 'meninas', 'crianças', 'casas', 'poemas', 'textos', 'palavras',
      'páginas', 'capítulos', 'exemplos', 'dúvidas', 'erros', 'motivos', 'razões', 'possibilidades',
      'diferenças', 'mudanças', 'reuniões', 'vagas', 'flores', 'notícias', 'perdas', 'livrarias', 'opções',
      'histórias', 'sonhos', 'sombras', 'estrelas', 'folhas', 'árvores', 'caminhos', 'segredos', 'memórias',
      'vozes', 'janelas', 'portas', 'ruas', 'chaves', 'nuvens', 'tempestades', 'lágrimas', 'soluções',
      'ideias', 'versos', 'cadernos', 'notas', 'rascunhos',
      'desafios', 'políticas', 'direitos', 'escolas', 'investimentos', 'recursos', 'fatores', 'aspectos',
      'medidas', 'ações', 'obstáculos', 'consequências', 'causas', 'efeitos', 'lacunas', 'desigualdades',
      'barreiras', 'projetos', 'programas', 'campanhas', 'oficinas', 'bibliotecas', 'professores', 'estudantes',
      'alunos', 'jovens', 'cidadãos', 'mulheres', 'homens', 'famílias', 'grupos', 'setores', 'meios', 'formas',
      'modos', 'casos', 'fatos', 'dados', 'números', 'índices', 'taxas', 'leis', 'regras', 'normas', 'valores',
      'princípios', 'sinais', 'marcas', 'traços', 'elementos', 'itens', 'pontos', 'temas', 'assuntos', 'questões',
      'vezes', 'dificuldades', 'oportunidades', 'condições', 'situações', 'relações', 'decisões', 'opiniões'
    ],
    agreementConnectors: ['que', 'porque', 'pois', 'mas', 'porém', 'contudo', 'todavia', 'entretanto', 'embora', 'onde', 'quando', 'se', 'e', 'portanto', 'logo'],
    quantifiers: ['os', 'as', 'uns', 'umas', 'muitos', 'muitas', 'vários', 'várias', 'alguns', 'algumas', 'poucos', 'poucas', 'outros', 'outras', 'dois', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'],
    pluralAdjectives: ['novos', 'novas', 'antigos', 'antigas', 'abertos', 'abertas', 'fechados', 'fechadas', 'importantes', 'diferentes', 'grandes', 'pequenos', 'pequenas', 'silenciosos', 'silenciosas', 'claros', 'claras', 'escuros', 'escuras'],
    adjuncts: ['hoje', 'ontem', 'amanhã', 'aqui', 'ali', 'lá', 'na mesa', 'sobre a mesa', 'no texto', 'no livro', 'no manuscrito', 'na sala', 'na cidade', 'na escola', 'na reunião', 'no jardim', 'na biblioteca', 'no caderno', 'na janela', 'na rua', 'na estrada', 'no quarto', 'na oficina', 'no poema', 'no romance'],
    agreementPrefixes: ['hoje', 'ontem', 'amanhã', 'agora', 'aqui', 'ali', 'lá', 'sempre', 'nunca', 'ainda', 'já', 'mas', 'porém', 'então', 'talvez'],
    haver: { houveram: 'houve', haviam: 'havia', 'haverão': 'haverá', haveriam: 'haveria' },
    existir: { existe: 'existem', existia: 'existiam', 'existirá': 'existirão', existiria: 'existiriam' },
    haverAux: { devem: 'deve', deveriam: 'deveria', podem: 'pode', poderiam: 'poderia' },
    existirAux: { deve: 'devem', deveria: 'deveriam', pode: 'podem', poderia: 'poderiam' },
    fazer: { fazem: 'faz', faziam: 'fazia', 'farão': 'fará', fariam: 'faria' },
    timeUnits: ['anos', 'meses', 'semanas', 'dias', 'horas', 'minutos', 'segundos'],
    amounts: ['dois', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'vinte', 'trinta', 'muitos', 'muitas', 'vários', 'várias'],
    repeatWindow: 40, repeatMinimum: 3,
    stopwords: ['a', 'o', 'as', 'os', 'um', 'uma', 'uns', 'umas', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas', 'por', 'para', 'com', 'sem', 'sob', 'sobre', 'entre', 'e', 'ou', 'mas', 'que', 'se', 'como', 'quando', 'onde', 'quem', 'qual', 'quais', 'cujo', 'cuja', 'seus', 'suas', 'seu', 'sua', 'meu', 'minha', 'meus', 'minhas', 'esse', 'essa', 'este', 'esta', 'isso', 'isto', 'aquele', 'aquela', 'porque', 'também', 'muito', 'muita', 'muitos', 'muitas', 'pouco', 'pouca', 'poucos', 'poucas', 'todos', 'todas', 'todo', 'toda', 'eles', 'elas', 'você', 'vocês'],
    abbreviations: ['sr', 'sra', 'dr', 'dra', 'prof', 'profa', 'etc', 'vs', 'vol', 'cap', 'fig', 'pág', 'art', 'av'],
    infinitiveLemmas: ['abrir', 'acabar', 'achar', 'ajudar', 'amar', 'analisar', 'andar', 'aprender', 'buscar', 'cantar', 'carregar', 'chamar', 'chegar', 'chover', 'começar', 'comer', 'concluir', 'conhecer', 'continuar', 'correr', 'cortar', 'criar', 'deixar', 'dever', 'dormir', 'escrever', 'esperar', 'estudar', 'evitar', 'falar', 'fechar', 'ficar', 'gostar', 'largar', 'ler', 'lembrar', 'morar', 'mover', 'nascer', 'olhar', 'ouvir', 'partir', 'passar', 'pensar', 'perceber', 'perder', 'permanecer', 'precisar', 'procurar', 'publicar', 'receber', 'resolver', 'responder', 'revisar', 'sair', 'seguir', 'sentir', 'tentar', 'terminar', 'trabalhar', 'usar', 'vender', 'viver', 'voltar', 'varrer'],
    infinitivePrepositions: ['para', 'sem', 'por', 'de', 'após', 'até'],
    infinitiveEndings: [['mos', 1, 'plural'], ['des', 2, 'plural'], ['es', 2, 'singular'], ['em', 3, 'plural']],
    subjects: { eu: [1, 'singular'], tu: [2, 'singular'], ele: [3, 'singular'], ela: [3, 'singular'], 'você': [3, 'singular'], 'nós': [1, 'plural'], 'vós': [2, 'plural'], eles: [3, 'plural'], elas: [3, 'plural'], 'vocês': [3, 'plural'] }
  };
  E.lensCatalog = [
    { id: 'ortografia', group: 'Convenções', minimum: 1, scope: '336 grafias inequívocas (inclui pré-AO 1990) validadas contra o P01; palavras desconhecidas ficam sem julgamento.' },
    { id: 'acentuacao', group: 'Convenções', minimum: 1, scope: '380 formas sem acento livres de homografia; pares mínimos ficam sem julgamento.' },
    { id: 'pontuacao', group: 'Convenções', minimum: 0, scope: 'Sinais duplos, espaçamento, parênteses/colchetes/aspas abertos e vírgula sujeito-predicado via M03.' },
    { id: 'crase', group: 'Convenções', minimum: 2, scope: 'Seis regras proibitivas (infinitivo, pronome, masculino, plural após “à”, repetidas e indefinidos); não procura crases ausentes.' },
    { id: 'concordancia', group: 'Convenções', minimum: 3, scope: 'Haver existencial, existir pessoal e fazer temporal (apoiado em PortiLexicon e P01 aquecido).' },
    { id: 'regencia', group: 'Convenções', minimum: 2, scope: 'Regência clássica, os quatro porquês em contextos inequívocos e espelho descritivo de registro formal (desativado em diálogos e citações).' },
    { id: 'morfologia', group: 'Gramática', minimum: 1, scope: 'Dez classes gramaticais em contexto e possibilidades do léxico; desconhecidos e ambiguidades são preservados.' },
    { id: 'sintaxe', group: 'Gramática', minimum: 2, scope: 'Funções e relações da oração (sujeito simples/composto/oculto, locuções verbais, passiva analítica, coordenação, vocativo, aposto e ponte P01).' },
    { id: 'coesao', group: 'Escolhas de escrita', minimum: 3, scope: 'Panorama de parágrafos e linhas, 143 conectivos em 9 famílias, elos interparágrafos, repetição e queísmo (sem nota artificial).' },
    { id: 'decolonial', group: 'Escolhas de escrita', minimum: 2, scope: '18 expressões para reflexão contextual; não atribui intenção nem etimologia.' },
    { id: 'expressoes', group: 'Escolhas de escrita', minimum: 1, scope: '1.448 expressões do catálogo; presença não implica clichê ou corte necessário.' },
    { id: 'repeticao', group: 'Escolhas de escrita', minimum: 3, scope: 'Três ocorrências da mesma grafia em até 40 palavras, dentro do mesmo parágrafo; pode ser um motivo intencional.' },
    { id: 'adverbios', group: 'Escolhas de escrita', minimum: 1, scope: 'Formas em -mente do catálogo local e concentração por parágrafo.' },
    { id: 'dialogo', group: 'Escolhas de escrita', minimum: 1, scope: 'Proporção de palavras e linhas iniciadas por travessão, meia-risca ou hífen.' },
    { id: 'ritmo', group: 'Escolhas de escrita', minimum: 3, sentences: 3, scope: 'Extensão e variação de pelo menos três frases delimitadas; não mede qualidade ou voz.' },
    { id: 'rima', group: 'Poesia', minimum: 2, lines: 2, scope: 'Terminações gráficas de duas ou mais linhas; a confirmação depende da leitura em voz alta.' },
    { id: 'metrica', group: 'Poesia', minimum: 1, scope: 'Escansão aproximada por linha; sinaliza alternativas de leitura.' }
  ];
}(typeof window !== 'undefined' ? window : this));
