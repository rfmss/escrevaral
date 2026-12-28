/* Suplemento Técnico e Editorial Curado (PT-BR) — ES5 puro, 100% offline.
 * Complementa o acervo P01 (Wikcionário + OpenWordNet-PT + PortiLexicon) com
 * terminologia precisa de Linguística, Editorial, Retórica, Poética, Acadêmico e Jurídico.
 * Nunca substitui nem altera os 64 blocos SHA-256 do P01. */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};

  var RAW = [
    /* === LINGUÍSTICA & GRAMÁTICA === */
    ['anacoluto', 'NOUN', 'Linguística', 'Quebra proposital ou acidental da estrutura sintática esperada no meio da frase, deixando um termo solto.', ['ruptura sintática', 'desvio']],
    ['anáfora', 'NOUN', 'Linguística', 'Retomada de um termo já dito no texto por meio de pronome, sinônimo ou repetição no início de versos e frases.', ['retomada', 'referência', 'repetição']],
    ['aposto', 'NOUN', 'Linguística', 'Termo ou expressão, em geral entre vírgulas ou após dois-pontos, que explica, especifica ou resume um nome anterior.', ['explicação', 'especificação']],
    ['catáfora', 'NOUN', 'Linguística', 'Antecipação de um termo que ainda vai aparecer no texto (ex.: “isto é urgente: investir em leitura”).', ['antecipação', 'referência']],
    ['coerência', 'NOUN', 'Linguística', 'Unidade lógica e de sentido de um texto: as ideias não se contradizem e sustentam um fio condutor claro.', ['consistência', 'lógica', 'sentido', 'coesão']],
    ['coesão', 'NOUN', 'Linguística', 'Costura gramatical e lexical entre frases e parágrafos por conectivos, pronomes, elipses e sinônimos.', ['ligação', 'encadeamento', 'coerência']],
    ['colocação pronominal', 'NOUN', 'Linguística', 'Posição do pronome oblíquo átono em relação ao verbo: antes (próclise), no meio (mesóclise) ou depois (ênclise).', ['próclise', 'ênclise', 'mesóclise']],
    ['conotação', 'NOUN', 'Linguística', 'Sentido figurado, simbólico ou expressivo de uma palavra, dependente do contexto e do efeito estilístico.', ['sentido figurado', 'metáfora', 'denotação']],
    ['crase', 'NOUN', 'Linguística', 'Fusão da preposição “a” com o artigo feminino “a(s)” ou com o “a” inicial de pronomes demonstrativos, marcada pelo acento grave (`).', ['acento grave', 'contração', 'regência']],
    ['dêixis', 'NOUN', 'Linguística', 'Referência direta à situação de fala (quem fala, onde e quando) por meio de palavras como “eu”, “aqui”, “agora”, “este”.', ['referência', 'contexto', 'pragmática']],
    ['denotação', 'NOUN', 'Linguística', 'Sentido literal, direto e dicionarizado de uma palavra, sem deslocamento figurado.', ['sentido literal', 'precisão', 'conotação']],
    ['elipse', 'NOUN', 'Linguística', 'Omissão de um termo facilmente recuperável pelo contexto ou pela desinência verbal, evitando repetição desnecessária.', ['omissão', 'subentendido', 'zeugma']],
    ['ênclise', 'NOUN', 'Linguística', 'Colocação do pronome oblíquo átono depois do verbo, ligado por hífen (ex.: “disse-me”, “entregou-se”).', ['próclise', 'mesóclise']],
    ['estilística', 'NOUN', 'Linguística', 'Estudo das escolhas expressivas da língua — ritmo, sonoridade, sintaxe, metáfora e tom — para além da regra gramatical mínima.', ['estilo', 'retórica', 'poética']],
    ['filologia', 'NOUN', 'Linguística', 'Estudo histórico e crítico de textos escritos, manuscritos, variantes e evolução das línguas.', ['crítica textual', 'linguística']],
    ['fonema', 'NOUN', 'Linguística', 'Menor unidade sonora capaz de distinguir significados entre duas palavras de uma língua (ex.: /p/ e /b/ em “pato” e “bato”).', ['som', 'prosódia', 'sílaba']],
    ['grafema', 'NOUN', 'Linguística', 'Menor unidade gráfica de um sistema de escrita (letra ou dígrafo) que representa sons da língua.', ['letra', 'ortografia']],
    ['homógrafo', 'NOUN', 'Linguística', 'Palavra que tem a mesma grafia de outra, mas significado, classe ou pronúncia diferentes (ex.: “canto” verbo e “canto” substantivo).', ['homônimo', 'parônimo', 'polissemia']],
    ['homônimo', 'NOUN', 'Linguística', 'Palavra que coincide na grafia ou na pronúncia com outra de origem e sentido distintos (ex.: “manga” fruta e “manga” de camisa).', ['homógrafo', 'parônimo']],
    ['implicatura', 'NOUN', 'Linguística', 'Sentido sugerido ou subentendido pela fala no contexto, sem estar dito literalmente.', ['subentendido', 'pragmática', 'inferência']],
    ['intertextualidade', 'NOUN', 'Linguística', 'Diálogo explícito ou implícito de um texto com outros textos, obras, discursos ou referências culturais.', ['alusão', 'citação', 'paráfrase']],
    ['lema', 'NOUN', 'Linguística', 'Forma canônica de uma palavra usada como entrada de dicionário (infinitivo nos verbos; masculino singular nos nomes e adjetivos).', ['forma base', 'verbete', 'léxico']],
    ['léxico', 'NOUN', 'Linguística', 'Conjunto aberto de palavras e expressões de uma língua, de um autor ou de uma área técnica.', ['vocabulário', 'acervo', 'glossário']],
    ['mesóclise', 'NOUN', 'Linguística', 'Colocação do pronome oblíquo átono no interior do verbo no futuro do presente ou do pretérito (ex.: “dir-se-ia”).', ['ênclise', 'próclise']],
    ['morfema', 'NOUN', 'Linguística', 'Menor unidade significativa da estrutura interna de uma palavra (radical, prefixo, sufixo ou desinência).', ['radical', 'sufixo', 'morfologia']],
    ['morfologia', 'NOUN', 'Linguística', 'Ramo da gramática que estuda a formação, a estrutura interna, a flexão e as dez classes de palavras.', ['classes de palavras', 'flexão', 'sintaxe']],
    ['neologismo', 'NOUN', 'Linguística', 'Palavra nova ou novo sentido atribuído a uma palavra já existente para nomear fenômenos recentes ou criar efeito expressivo.', ['criação lexical', 'léxico']],
    ['oração', 'NOUN', 'Linguística', 'Enunciado organizado em torno de um verbo ou locução verbal.', ['frase', 'período', 'sintaxe']],
    ['parônimo', 'NOUN', 'Linguística', 'Palavra parecida na grafia e na pronúncia com outra, mas de sentido diferente (ex.: “ratificar” e “retificar”; “eminente” e “iminente”).', ['homônimo', 'homógrafo']],
    ['perífrase', 'NOUN', 'Linguística', 'Expressão de várias palavras usada no lugar de uma só — seja em locuções verbais (“vai estudar”) ou em rodeios estilísticos.', ['locução', 'circunlóquio']],
    ['polissemia', 'NOUN', 'Linguística', 'Propriedade de uma mesma palavra reunir vários sentidos relacionados entre si, definidos pelo contexto.', ['ambiguidade', 'semântica', 'homógrafo']],
    ['pragmática', 'NOUN', 'Linguística', 'Estudo do sentido da língua em uso concreto: intenção, contexto, atos de fala, pressupostos e adequação de registro.', ['contexto', 'semântica', 'implicatura']],
    ['próclise', 'NOUN', 'Linguística', 'Colocação do pronome oblíquo átono antes do verbo (ex.: “não me disse”, “quem se lembra”).', ['ênclise', 'mesóclise']],
    ['prosódia', 'NOUN', 'Linguística', 'Acentuação tônica, entonação, pausas e ritmo sonoro das palavras e frases na fala e na leitura em voz alta.', ['tonicidade', 'ritmo', 'métrica']],
    ['queísmo', 'NOUN', 'Linguística', 'Acúmulo excessivo da palavra “que” em um mesmo período, tornando a leitura pesada ou truncada.', ['repetição', 'coesão']],
    ['regência', 'NOUN', 'Linguística', 'Relação de dependência entre um verbo ou nome e os seus complementos, definindo se há preposição obrigatória e qual usar.', ['preposição', 'sintaxe', 'crase']],
    ['semântica', 'NOUN', 'Linguística', 'Estudo do significado das palavras, frases e textos, incluindo sinonímia, antonímia, polissemia e ambiguidade.', ['significado', 'sentido', 'pragmática']],
    ['sintaxe', 'NOUN', 'Linguística', 'Organização e função dos termos na oração e das orações no período (sujeito, predicado, complementos, coordenação e subordinação).', ['oração', 'período', 'morfologia']],
    ['sociolinguística', 'NOUN', 'Linguística', 'Estudo da relação entre língua e sociedade, observando variações regionais, históricas, sociais e de registro sem preconceito.', ['variação', 'registro']],
    ['vocativo', 'NOUN', 'Linguística', 'Termo isolado por pontuação usado para chamar, interpelar ou dirigir a palavra diretamente ao interlocutor.', ['chamamento', 'aposto']],

    /* === RETÓRICA & FIGURAS DE ESTILO === */
    ['antítese', 'NOUN', 'Retórica', 'Aproximação proposital de palavras ou ideias de sentidos opostos na mesma frase ou verso para criar contraste.', ['contraste', 'paradoxo', 'oxímoro']],
    ['eufemismo', 'NOUN', 'Retórica', 'Substituição de uma expressão dura, direta ou desagradável por outra mais suave ou polida.', ['atenuação', 'litote']],
    ['falácia', 'NOUN', 'Retórica', 'Raciocínio aparentemente convincente, mas logicamente inválido ou enganoso na argumentação.', ['sofisma', 'argumento', 'viés']],
    ['hipérbato', 'NOUN', 'Retórica', 'Inversão acentuada da ordem direta dos termos na frase para gerar ênfase, cadência ou efeito poético.', ['inversão', 'sintaxe']],
    ['hipérbole', 'NOUN', 'Retórica', 'Exagero intencional na expressão de uma ideia para reforçar impacto emocional ou imagético.', ['exagero', 'ênfase', 'litote']],
    ['ironia', 'NOUN', 'Retórica', 'Dizer o contrário do que se pensa ou criar contraste sutil entre aparência e realidade, confiando na leitura atenta do interlocutor.', ['sarcasmo', 'contraste']],
    ['laconismo', 'NOUN', 'Retórica', 'Qualidade de escrever ou falar com máxima concisão, usando pouquíssimas palavras sem perder força.', ['concisão', 'brevidade', 'síntese']],
    ['litote', 'NOUN', 'Retórica', 'Afirmação de algo pela negação do seu contrário para criar contenção expressiva (ex.: “não é pouco” em vez de “é muito”).', ['atenuação', 'eufemismo']],
    ['metáfora', 'NOUN', 'Retórica', 'Transferência de sentido por semelhança implícita, sem conector comparativo (“a leitura é uma ponte”).', ['imagem', 'metonímia', 'conotação']],
    ['metonímia', 'NOUN', 'Retórica', 'Substituição de um termo por outro com o qual mantém relação concreta de proximidade (autor pela obra: “ler Machado”; continente pelo conteúdo).', ['sinédoque', 'metáfora']],
    ['onomatopeia', 'NOUN', 'Retórica', 'Palavra ou expressão que imita ou sugere um som físico da natureza, de objetos ou de ações.', ['som', 'aliteração']],
    ['oxímoro', 'NOUN', 'Retórica', 'Fusão de dois termos diretamente contraditórios no mesmo grupo nominal (ex.: “silêncio ensurdecedor”, “doce amargura”).', ['paradoxo', 'antítese']],
    ['paradoxo', 'NOUN', 'Retórica', 'Afirmação que parece contraditória à primeira vista, mas revela uma verdade profunda ou tensão real.', ['contradição', 'oxímoro', 'antítese']],
    ['paráfrase', 'NOUN', 'Retórica', 'Reescrita de uma ideia ou trecho com palavras próprias, preservando o sentido original sem copiar literalmente.', ['reescrita', 'síntese', 'citação']],
    ['pleonasmo', 'NOUN', 'Retórica', 'Redundância de sentido: pode ser vicioso por descuido (“subir para cima”) ou estilístico para ênfase literária (“vi com estes olhos”).', ['redundância', 'ênfase']],
    ['prolepse', 'NOUN', 'Retórica', 'Antecipação narrativa de um evento futuro ou resposta prévia a uma objeção antes que o interlocutor a levante.', ['antecipação', 'retórica']],
    ['retórica', 'NOUN', 'Retórica', 'Arte e técnica de estruturar o discurso com clareza, ritmo e persuasão ética.', ['argumentação', 'oratória', 'estilística']],
    ['silogismo', 'NOUN', 'Retórica', 'Raciocínio dedutivo clássico formado por duas premissas das quais decorre necessariamente uma conclusão.', ['dedução', 'premissa', 'argumento']],
    ['sinédoque', 'NOUN', 'Retórica', 'Caso particular de metonímia em que se toma a parte pelo todo ou o todo pela parte (ex.: “teto” por casa).', ['metonímia']],
    ['sinestesia', 'NOUN', 'Retórica', 'Cruzamento de sentidos físicos diferentes na mesma imagem (ex.: “voz aveludada”, “cor quente”, “silêncio ácido”).', ['metáfora', 'imagem']],
    ['zeugma', 'NOUN', 'Retórica', 'Tipo de elipse em que se omite um verbo ou termo já expresso anteriormente na mesma frase (ex.: “Ela prefere prosa; eu, poesia”).', ['elipse', 'concisão']],

    /* === POÉTICA & NARRATIVA === */
    ['aliteração', 'NOUN', 'Poética', 'Repetição deliberada de sons consonantais próximos para criar textura sonora ou musicalidade no verso e na prosa.', ['assonância', 'ritmo', 'rima']],
    ['assonância', 'NOUN', 'Poética', 'Repetição expressiva de sons vocálicos ou rima formada pela coincidência apenas das vogais a partir da sílaba tônica (rima toante).', ['rima toante', 'aliteração']],
    ['clímax', 'NOUN', 'Narrativa', 'Ponto de maior tensão dramática ou virada emocional de uma narrativa, para o qual convergem os conflitos.', ['ápice', 'virada', 'conflito']],
    ['crônica', 'NOUN', 'Narrativa', 'Gênero brasileiro por excelência: texto curto, de olhar pessoal e ritmo ágil, que transforma cenas do cotidiano em literatura.', ['ensaio', 'conto', 'narrativa']],
    ['diegese', 'NOUN', 'Narrativa', 'O universo interno da história narrada — tempo, espaço, personagens e acontecimentos percebidos de dentro da ficção.', ['narrativa', 'enredo', 'verossimilhança']],
    ['escansão', 'NOUN', 'Poética', 'Contagem das sílabas poéticas de um verso até a última sílaba tônica, observando elisões vocálicas e ritmo.', ['métrica', 'sinalefa', 'prosódia']],
    ['métrica', 'NOUN', 'Poética', 'Medida silábica e cadência acentual dos versos de um poema (como redondilhas de 7 sílabas e decassílabos de 10).', ['escansão', 'ritmo', 'prosódia']],
    ['polifonia', 'NOUN', 'Narrativa', 'Presença articulada de várias vozes, perspectivas ou registros sociais distintos dentro de um mesmo texto ou romance.', ['vozes', 'diálogo', 'intertextualidade']],
    ['redondilha', 'NOUN', 'Poética', 'Verso tradicional de 5 sílabas poéticas (redondilha menor) ou 7 sílabas poéticas (redondilha maior), muito vivo na lírica e no cordel.', ['métrica', 'verso', 'decassílabo']],
    ['sinalefa', 'NOUN', 'Poética', 'Fusão, na escansão de um verso, da vogal final átona de uma palavra com a vogal inicial da seguinte numa única sílaba poética.', ['elisão', 'escansão', 'métrica']],
    ['soneto', 'NOUN', 'Poética', 'Poema de forma fixa com 14 versos — tradicionalmente dois quartetos e dois tercetos — em geral decassílabos ou alexandrinos.', ['poema', 'métrica', 'rima']],
    ['verossimilhança', 'NOUN', 'Narrativa', 'Coerência interna que faz o leitor aceitar como verdadeira e plausível uma cena, mesmo na ficção fantástica.', ['plausibilidade', 'coerência', 'diegese']],

    /* === EDITORIAL & LIVRO === */
    ['anexo', 'NOUN', 'Editorial', 'Documento ou material complementar de autoria de terceiros inserido ao final de uma obra ou trabalho para comprovar dados.', ['apêndice', 'suplemento']],
    ['apêndice', 'NOUN', 'Editorial', 'Texto, tabela ou material complementar elaborado pelo próprio autor para aprofundar pontos do trabalho sem pesar no corpo principal.', ['anexo', 'adendo']],
    ['colofão', 'NOUN', 'Editorial', 'Nota final de um livro onde constam dados técnicos da edição: tipografia, papel, tiragem, data e local de impressão.', ['expediente', 'ficha técnica']],
    ['copidesque', 'NOUN', 'Editorial', 'Preparação editorial aprofundada que aprimora clareza, fluidez, precisão e uniformidade de estilo sem apagar a voz do autor.', ['preparação', 'revisão', 'edição']],
    ['epígrafe', 'NOUN', 'Editorial', 'Citação breve colocada na abertura de um livro ou capítulo para sugerir o tom, o tema ou o diálogo da obra.', ['citação', 'abertura']],
    ['errata', 'NOUN', 'Editorial', 'Lista curta que registra e corrige equívocos descobertos em um texto depois de concluído ou impresso.', ['correção', 'revisão']],
    ['ficha catalográfica', 'NOUN', 'Editorial', 'Quadro padronizado no verso da folha de rosto que reúne dados bibliográficos e classificação do livro para bibliotecas.', ['isbn', 'colofão']],
    ['glossário', 'NOUN', 'Editorial', 'Lista alfabética de termos técnicos, regionais ou específicos de uma obra acompanhados de definições curtas.', ['vocabulário', 'dicionário', 'léxico']],
    ['lauda', 'NOUN', 'Editorial', 'Unidade editorial de medida de texto (tradicionalmente 1.800 a 2.100 caracteres com espaços, ou 30 linhas de 60 toques).', ['página', 'fólio', 'manuscrito']],
    ['manuscrito', 'NOUN', 'Editorial', 'Original de uma obra em elaboração ou entregue para preparação editorial, seja escrito à mão ou digitado.', ['original', 'rascunho', 'texto']],
    ['parágrafo', 'NOUN', 'Editorial', 'Unidade visual e lógica de composição formada por um ou mais períodos centrados em uma ideia núcleo.', ['bloco', 'período', 'coesão']],
    ['prefácio', 'NOUN', 'Editorial', 'Texto introdutório que apresenta a obra ao leitor, situa seu contexto ou comenta sua relevância, escrito pelo autor ou por um convidado.', ['apresentação', 'introdução', 'posfácio']],
    ['posfácio', 'NOUN', 'Editorial', 'Texto complementar colocado após o fim da obra para comentários finais, balanço histórico ou leitura crítica.', ['prefácio', 'colofão']],
    ['revisão', 'NOUN', 'Editorial', 'Leitura minuciosa voltada à correção gramatical, ortográfica, de pontuação, consistência e apresentação gráfica do texto.', ['copidesque', 'preparação']],
    ['tipografia', 'NOUN', 'Editorial', 'Arte e técnica de desenhar, escolher e compor tipos, entrelinhas, margens e hierarquia visual para tornar a leitura confortável.', ['diagramação', 'leiturabilidade']],

    /* === ACADÊMICO, ENEM & CIÊNCIA === */
    ['amostragem', 'NOUN', 'Acadêmico', 'Seleção criteriosa de uma parcela representativa de dados, textos ou pessoas para estudo quando não é viável examinar o universo inteiro.', ['recorte', 'corpus', 'metodologia']],
    ['argumento', 'NOUN', 'Acadêmico', 'Razão, dado, exemplo ou encadeamento lógico apresentado para sustentar uma tese ou ponto de vista.', ['razão', 'prova', 'tese', 'premissa']],
    ['citação', 'NOUN', 'Acadêmico', 'Menção explícita de texto ou ideia de outra fonte — direta (entre aspas) ou indireta (paráfrase) — com crédito ao autor.', ['referência', 'paráfrase', 'repertório']],
    ['corolário', 'NOUN', 'Acadêmico', 'Consequência lógica direta que decorre imediatamente de uma proposição ou tese já demonstrada.', ['consequência', 'dedução', 'desdobramento']],
    ['corpus', 'NOUN', 'Acadêmico', 'Conjunto delimitado e documentado de textos ou dados reunidos com critério explícito para análise linguística, literária ou científica.', ['acervo', 'amostragem', 'recorte']],
    ['dedução', 'NOUN', 'Acadêmico', 'Raciocínio que parte de princípios ou premissas gerais para chegar a uma conclusão particular logicamente necessária.', ['silogismo', 'indução', 'inferência']],
    ['dissertação', 'NOUN', 'Acadêmico', 'Texto expositivo ou argumentativo que analisa um problema com clareza, tese definida, fundamentação e conclusão — formato central do ENEM.', ['ensaio', 'redação', 'tese']],
    ['empírico', 'ADJ', 'Acadêmico', 'Baseado na observação direta, na experiência prática ou em dados verificáveis, e não apenas em especulação abstrata.', ['observável', 'factual', 'prático']],
    ['ensaio', 'NOUN', 'Acadêmico', 'Texto reflexivo de autoria marcada que explora um tema com rigor intelectual, liberdade formal e voz própria.', ['dissertação', 'crônica', 'tratado']],
    ['epistemologia', 'NOUN', 'Acadêmico', 'Estudo crítico sobre como o conhecimento é construído, justificado, testado e quais são seus limites.', ['metodologia', 'ciência']],
    ['exegese', 'NOUN', 'Acadêmico', 'Interpretação minuciosa e fundamentada de um texto histórico, literário, filosófico ou jurídico.', ['hermenêutica', 'interpretação']],
    ['fichamento', 'NOUN', 'Acadêmico', 'Registro organizado de citações, resumos e comentários críticos de uma obra lida, facilitando pesquisa e redação.', ['resumo', 'resenha', 'notas']],
    ['hermenêutica', 'NOUN', 'Acadêmico', 'Teoria e método de interpretação de textos, símbolos e sentidos em seu contexto histórico e linguístico.', ['interpretação', 'exegese']],
    ['heurística', 'NOUN', 'Acadêmico', 'Regra prática ou atalho de descoberta útil para resolver problemas aproximados, mas sem garantia matemática de acerto absoluto.', ['atalho', 'método', 'critério']],
    ['hipótese', 'NOUN', 'Acadêmico', 'Explicação provisória e testável formulada para investigar um problema, sujeita a confirmação ou refutação por evidências.', ['suposição', 'tese', 'premissa']],
    ['indução', 'NOUN', 'Acadêmico', 'Raciocínio que observa vários casos particulares para formular uma tendência ou generalização provável.', ['generalização', 'dedução']],
    ['invariante', 'NOUN', 'Acadêmico', 'Propriedade ou regra que permanece sempre verdadeira mesmo quando o sistema, os dados ou o formato sofrem transformações.', ['constante', 'garantia', 'critério']],
    ['metodologia', 'NOUN', 'Acadêmico', 'Conjunto explícito de procedimentos, critérios e instrumentos adotados para conduzir uma pesquisa ou análise de forma reproduzível.', ['método', 'protocolo', 'critério']],
    ['monografia', 'NOUN', 'Acadêmico', 'Estudo escrito aprofundado e sistemático sobre um tema único e bem delimitado.', ['dissertação', 'tese', 'tratado']],
    ['plágio', 'NOUN', 'Acadêmico', 'Apropriação indevida de texto, estrutura ou ideia alheia apresentando-a como própria, sem o devido crédito à fonte.', ['cópia indevida', 'autoria']],
    ['premissa', 'NOUN', 'Acadêmico', 'Proposição tomada como ponto de partida em um argumento para sustentar uma conclusão.', ['base', 'pressuposto', 'tese']],
    ['repertório', 'NOUN', 'Acadêmico', 'Conjunto de referências históricas, literárias, científicas, culturais ou jurídicas mobilizadas de forma produtiva para sustentar uma argumentação.', ['referência', 'acervo', 'citação']],
    ['resenha', 'NOUN', 'Acadêmico', 'Texto que combina síntese fiel de uma obra com análise crítica fundamentada sobre seus méritos e limites.', ['crítica', 'fichamento', 'resumo']],
    ['taxonomia', 'NOUN', 'Acadêmico', 'Sistema organizado de classificação de conceitos, fenômenos ou elementos em categorias e hierarquias claras.', ['classificação', 'nomenclatura']],
    ['tese', 'NOUN', 'Acadêmico', 'Ponto de vista central defendido ao longo de uma redação, dissertação ou trabalho acadêmico, sustentado por argumentos.', ['posição', 'argumento', 'hipótese']],
    ['viés', 'NOUN', 'Acadêmico', 'Tendência sistemática que inclina uma observação, amostra ou julgamento para um lado, distorcendo a análise.', ['parcialidade', 'tendência', 'falácia']],

    /* === JURÍDICO & NORMATIVO === */
    ['alínea', 'NOUN', 'Jurídico', 'Subdivisão de um inciso ou artigo de lei indicada por letras minúsculas seguidas de parêntese — a), b), c).', ['inciso', 'parágrafo', 'caput']],
    ['caput', 'NOUN', 'Jurídico', 'Enunciado principal (a “cabeça”) de um artigo de lei ou norma, antes de seus parágrafos, incisos e alíneas.', ['cabeça do artigo', 'artigo', 'alínea']],
    ['doutrina', 'NOUN', 'Jurídico', 'Conjunto de estudos, teorias e interpretações produzidos por juristas e especialistas sobre normas e institutos do direito.', ['jurisprudência', 'parecer']],
    ['edital', 'NOUN', 'Jurídico', 'Documento oficial público que divulga regras, prazos, critérios e condições de concursos, exames, licitações ou chamadas.', ['regulamento', 'norma', 'aviso']],
    ['ementa', 'NOUN', 'Jurídico', 'Resumo objetivo no topo de uma lei, acórdão ou disciplina que condensa seu tema central e os pontos decididos.', ['síntese', 'resumo', 'súmula']],
    ['jurisprudência', 'NOUN', 'Jurídico', 'Conjunto reiterado de decisões dos tribunais em determinado sentido sobre uma mesma questão jurídica.', ['precedente', 'súmula', 'doutrina']],
    ['parecer', 'NOUN', 'Jurídico', 'Texto técnico fundamentado em que um especialista analisa uma questão concreta e emite opinião motivada.', ['laudo', 'relatório', 'doutrina']],
    ['protocolo', 'NOUN', 'Jurídico', 'Registro oficial de entrega ou conjunto padronizado de etapas técnicas que asseguram rastreabilidade e rigor.', ['registro', 'procedimento', 'metodologia']],
    ['rubrica', 'NOUN', 'Jurídico', 'Assinatura abreviada em páginas de documento, ou critério explícito de avaliação usado para corrigir provas e redações.', ['critério', 'assinatura', 'matriz']],
    ['súmula', 'NOUN', 'Jurídico', 'Enunciado curto que cristaliza o entendimento consolidado de um tribunal sobre tema recorrente.', ['jurisprudência', 'ementa', 'precedente']]
  ];

  var ALIASES = {
    'anacolutos': 'anacoluto', 'anáforas': 'anáfora', 'apostos': 'aposto', 'catáforas': 'catáfora',
    'elipses': 'elipse', 'fonemas': 'fonema', 'grafemas': 'grafema', 'homógrafos': 'homógrafo',
    'homônimos': 'homônimo', 'implicaturas': 'implicatura', 'lemas': 'lema', 'morfemas': 'morfema',
    'neologismos': 'neologismo', 'orações': 'oração', 'parônimos': 'parônimo', 'perífrases': 'perífrase',
    'vocativos': 'vocativo', 'antíteses': 'antítese', 'eufemismos': 'eufemismo', 'falácias': 'falácia',
    'hipérboles': 'hipérbole', 'ironias': 'ironia', 'metáforas': 'metáfora', 'metonímias': 'metonímia',
    'onomatopeias': 'onomatopeia', 'oxímoros': 'oxímoro', 'paradoxos': 'paradoxo', 'paráfrases': 'paráfrase',
    'pleonasmos': 'pleonasmo', 'silogismos': 'silogismo', 'sinestesias': 'sinestesia',
    'crônicas': 'crônica', 'redondilhas': 'redondilha', 'sinalefas': 'sinalefa', 'sonetos': 'soneto',
    'anexos': 'anexo', 'apêndices': 'apêndice', 'colofões': 'colofão', 'epígrafes': 'epígrafe',
    'erratas': 'errata', 'glossários': 'glossário', 'laudas': 'lauda', 'manuscritos': 'manuscrito',
    'parágrafos': 'parágrafo', 'prefácios': 'prefácio', 'posfácios': 'posfácio', 'revisões': 'revisão',
    'argumentos': 'argumento', 'citações': 'citação', 'corolários': 'corolário', 'deduções': 'dedução',
    'dissertações': 'dissertação', 'empírica': 'empírico', 'empíricos': 'empírico', 'empíricas': 'empírico',
    'ensaios': 'ensaio', 'fichamentos': 'fichamento', 'heurísticas': 'heurística', 'hipóteses': 'hipótese',
    'invariantes': 'invariante', 'metodologias': 'metodologia', 'monografias': 'monografia',
    'premissas': 'premissa', 'repertórios': 'repertório', 'resenhas': 'resenha', 'taxonomias': 'taxonomia',
    'teses': 'tese', 'vieses': 'viés', 'alíneas': 'alínea', 'editais': 'edital', 'ementas': 'ementa',
    'pareceres': 'parecer', 'protocolos': 'protocolo', 'rubricas': 'rubrica', 'súmulas': 'súmula'
  };

  var POS_LABELS = { NOUN: 'substantivo', ADJ: 'adjetivo', VERB: 'verbo', ADV: 'advérbio' };
  var INDEX = {};
  var i, row;
  for (i = 0; i < RAW.length; i += 1) {
    row = RAW[i];
    INDEX[row[0]] = {
      lemma: row[0],
      pos: row[1],
      posLabel: POS_LABELS[row[1]] || row[1],
      area: row[2],
      definition: row[3],
      definitions: [row[3]],
      synonyms: row[4].slice(0, 3),
      allSynonyms: row[4].slice(),
      labels: [row[2]],
      technical: true,
      source: 'Glossário técnico do Escrevaral'
    };
  }

  function canonical(w) {
    var s = String(w || '');
    if (s.normalize) { s = s.normalize('NFC'); }
    return s.toLowerCase().replace(/^\s+|\s+$/g, '');
  }

  function lookup(word) {
    var q = canonical(word);
    if (!q) { return null; }
    var target = Object.prototype.hasOwnProperty.call(INDEX, q) ? q
      : (Object.prototype.hasOwnProperty.call(ALIASES, q) ? ALIASES[q] : '');
    if (!target) { return null; }
    var item = INDEX[target];
    return {
      lemma: item.lemma,
      pos: item.pos,
      posLabel: item.posLabel,
      area: item.area,
      definition: item.definition,
      definitions: item.definitions.slice(),
      synonyms: item.synonyms.slice(),
      allSynonyms: item.allSynonyms.slice(),
      labels: item.labels.slice(),
      technical: true,
      source: item.source
    };
  }

  root.Escr.glossarioTecnico = {
    count: RAW.length,
    lookup: lookup
  };
}(typeof window !== 'undefined' ? window : this));
