/* Gerado por scripts/build.cjs. Editar fontes em build/modules.json. */
(function(host,factory){
  if(typeof module==='object'&&module.exports){module.exports=factory();}
  else{host.EscrCofre=factory();}
}(typeof self!=='undefined'?self:this,function(){
  'use strict';
  function createRuntime(){
    /* Namespace privado de cada instância; não é a janela do navegador. */
    var window={};
/* Fonte: resources/pt-BR/local/conhecimento.js */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};
  root.Escr.knowledge = {
    version: 'local-20261228-m05-lote1',
    sources: {
      lexical: { title: 'ABL — Vocabulário Ortográfico da Língua Portuguesa (VOLP, referência de conferência; base não incorporada)', url: 'https://www.academia.org.br/nossa-lingua/busca-no-vocabulario' },
      ao1990: { title: 'Acordo Ortográfico da Língua Portuguesa de 1990 (Decreto nº 6.583/2008 — Bases IX, X, XI, XIV e XV)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm' },
      accent: { title: 'Acordo Ortográfico de 1990 (Bases VIII–XI — acentuação gráfica) e validação anti-colisão sobre P01/PortiLexicon', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm' },
      mechanical: { title: 'Convenção mecânica editorial local, versão 1 — não é juízo gramatical', url: null }
    },
    rules: [
      { id: 'PTBR-ORT-001', lens: 'ortografia', confidence: 'moderada', severity: 'aviso', source: 'lexical',
        title: 'Uma grafia para conferir',
        forms: {
          /* Originais preservadas */
          'excessão': 'exceção', 'excessões': 'exceções', 'concerteza': 'com certeza',
          'derrepente': 'de repente', 'impecilho': 'empecilho', 'previlégio': 'privilégio',
          /* Aglutinações e formas inequívocas de alta incidência em redações e manuscritos */
          'comcerteza': 'com certeza', 'derepente': 'de repente', 'apartir': 'a partir',
          'porisso': 'por isso', 'porfavor': 'por favor', 'emfim': 'enfim',
          'impecilhos': 'empecilhos', 'previlégios': 'privilégios',
          'esceção': 'exceção', 'exessão': 'exceção', 'exeção': 'exceção',
          'beneficiente': 'beneficente', 'beneficientes': 'beneficentes',
          'paralizar': 'paralisar', 'paralização': 'paralisação', 'paralizado': 'paralisado', 'paralizada': 'paralisada',
          'analizar': 'analisar', 'analizado': 'analisado', 'analizada': 'analisada', 'analizando': 'analisando',
          'pesquizar': 'pesquisar', 'pesquiza': 'pesquisa', 'pesquizas': 'pesquisas', 'pesquizando': 'pesquisando',
          'realisar': 'realizar', 'realisação': 'realização', 'realisado': 'realizado', 'realisada': 'realizada',
          'organisar': 'organizar', 'organisação': 'organização',
          'utilisar': 'utilizar', 'utilisação': 'utilização',
          'atraz': 'atrás', 'atrazado': 'atrasado', 'atrazada': 'atrasada', 'atrazar': 'atrasar',
          'atravéz': 'através', 'atravez': 'através',
          'atraveçar': 'atravessar', 'atraveça': 'atravessa', 'atraveçando': 'atravessando',
          'reinvindicar': 'reivindicar', 'reinvindicação': 'reivindicação', 'reinvindicando': 'reivindicando',
          'advinhar': 'adivinhar', 'advinhando': 'adivinhando', 'advinhou': 'adivinhou',
          'sombrancelha': 'sobrancelha', 'sombrancelhas': 'sobrancelhas',
          'mortandela': 'mortadela',
          'asterístico': 'asterisco', 'asterísticos': 'asteriscos',
          'metereologia': 'meteorologia', 'metereológico': 'meteorológico', 'metereológica': 'meteorológica',
          'cabelereiro': 'cabeleireiro', 'cabelereira': 'cabeleireira',
          'largatixa': 'lagartixa', 'largatixas': 'lagartixas',
          'mecher': 'mexer', 'mechendo': 'mexendo', 'mecheu': 'mexeu', 'mechido': 'mexido',
          'enchergar': 'enxergar', 'encherga': 'enxerga', 'enchergou': 'enxergou', 'enchergando': 'enxergando',
          'geito': 'jeito', 'geitos': 'jeitos',
          'chícara': 'xícara', 'chícaras': 'xícaras',
          'encomodar': 'incomodar', 'encomoda': 'incomoda', 'encomodado': 'incomodado', 'encomodada': 'incomodada',
          'extender': 'estender', 'extendido': 'estendido', 'extendida': 'estendida', 'extendendo': 'estendendo',
          'expontâneo': 'espontâneo', 'expontânea': 'espontânea', 'expontaneamente': 'espontaneamente',
          'explêndido': 'esplêndido', 'explêndida': 'esplêndida',
          'compania': 'companhia', 'companias': 'companhias',
          'conciencia': 'consciência', 'conciência': 'consciência', 'conciente': 'consciente', 'concientes': 'conscientes',
          'licensa': 'licença', 'licensas': 'licenças',
          'ancioso': 'ansioso', 'anciosa': 'ansiosa', 'anciosos': 'ansiosos', 'anciosas': 'ansiosas', 'anciedade': 'ansiedade',
          'acensão': 'ascensão', 'assensão': 'ascensão',
          'obcessão': 'obsessão', 'obsseção': 'obsessão', 'obceção': 'obsessão',
          'mendingo': 'mendigo', 'mendingos': 'mendigos',
          'pobrema': 'problema', 'pobremas': 'problemas',
          'menas': 'menos', 'seje': 'seja', 'esteje': 'esteja',
          'trousse': 'trouxe', 'trouce': 'trouxe',
          'quizer': 'quiser', 'quizeram': 'quiseram', 'quizesse': 'quisesse',
          'enchoval': 'enxoval', 'enxarcado': 'encharcado', 'enxarcada': 'encharcada',
          'enchada': 'enxada', 'enchadas': 'enxadas',
          'fasso': 'faço', 'faser': 'fazer', 'pesso': 'peço',
          'prescisa': 'precisa', 'prescisar': 'precisar', 'presciso': 'preciso',
          'dicernimento': 'discernimento',
          'imprecindível': 'imprescindível', 'impresindível': 'imprescindível', 'imprescindivel': 'imprescindível',
          'concistência': 'consistência', 'concenso': 'consenso',
          'pretenção': 'pretensão', 'pretencioso': 'pretensioso', 'pretenciosa': 'pretensiosa',
          'compreenção': 'compreensão', 'expreção': 'expressão', 'impreção': 'impressão',
          'discução': 'discussão', 'discusão': 'discussão', 'permição': 'permissão', 'admição': 'admissão',
          'dimenção': 'dimensão', 'suspenção': 'suspensão', 'extenção': 'extensão', 'extenções': 'extensões',
          'distorsão': 'distorção', 'contensão': 'contenção',
          'inclução': 'inclusão', 'exclução': 'exclusão', 'conclução': 'conclusão',
          'decição': 'decisão', 'decizão': 'decisão', 'coezão': 'coesão',
          'entretando': 'entretanto', 'ezemplo': 'exemplo', 'eziste': 'existe', 'ezistir': 'existir',
          'frustado': 'frustrado', 'frustada': 'frustrada', 'frustação': 'frustração',
          'propio': 'próprio', 'propia': 'própria',
          'exelente': 'excelente', 'exelentes': 'excelentes', 'exelência': 'excelência',
          'descepcionar': 'decepcionar', 'descepção': 'decepção',
          'interece': 'interesse', 'intereçe': 'interesse', 'intereçado': 'interessado',
          'nescessário': 'necessário', 'nescessária': 'necessária',
          'nessessário': 'necessário', 'nessessária': 'necessária',
          'neceçário': 'necessário', 'neceçária': 'necessária',
          'cidadões': 'cidadãos', 'alemãos': 'alemães',
          'estinguir': 'extinguir', 'estinção': 'extinção',
          'espulsar': 'expulsar', 'espulso': 'expulso', 'espulsão': 'expulsão',
          'esplodir': 'explodir', 'esplosão': 'explosão',
          'espressão': 'expressão', 'esplicar': 'explicar', 'esplicação': 'explicação',
          'espectativa': 'expectativa', 'espectativas': 'expectativas',
          'extrangeiro': 'estrangeiro', 'extrangeira': 'estrangeira',
          'estraordinário': 'extraordinário',
          'burucracia': 'burocracia', 'piscicologia': 'psicologia', 'pisicologia': 'psicologia', 'piscicólogo': 'psicólogo',
          'brazileiro': 'brasileiro', 'brazileira': 'brasileira', 'adevogado': 'advogado',
          'dezigualdade': 'desigualdade', 'assecibilidade': 'acessibilidade'
        },
        observation: 'O trecho coincide exatamente com uma entrada da lista curada local de grafias para conferir.',
        interpretation: 'Na escrita convencional atual, a forma de referência é',
        ambiguity: 'Pode ser invenção literária, nome, citação sem aspas ou registro intencional de fala.',
        limit: 'Lista curada de grafias inequívocas validada contra o acervo local; não é um corretor ortográfico geral. Palavras desconhecidas ficam sem diagnóstico.' },
      { id: 'PTBR-ORT-002', lens: 'ortografia', confidence: 'moderada', severity: 'aviso', source: 'ao1990',
        title: 'Grafia anterior ao Acordo Ortográfico de 1990',
        forms: {
          /* Ditongos abertos éi/ói em paroxítonas */
          'idéia': 'ideia', 'idéias': 'ideias',
          'assembléia': 'assembleia', 'assembléias': 'assembleias',
          'platéia': 'plateia', 'platéias': 'plateias',
          'européia': 'europeia', 'européias': 'europeias',
          'heróico': 'heroico', 'heróica': 'heroica', 'heróicos': 'heroicos', 'heróicas': 'heroicas',
          'jóia': 'joia', 'jóias': 'joias', 'jibóia': 'jiboia', 'jibóias': 'jiboias',
          'bóia': 'boia', 'bóias': 'boias', 'paranóia': 'paranoia', 'paranóias': 'paranoias',
          'geléia': 'geleia', 'geléias': 'geleias', 'colméia': 'colmeia', 'colméias': 'colmeias',
          'estréia': 'estreia', 'estréias': 'estreias', 'odisséia': 'odisseia', 'epopéia': 'epopeia',
          'alcatéia': 'alcateia', 'centopéia': 'centopeia', 'diarréia': 'diarreia',
          'apóia': 'apoia', 'apóiam': 'apoiam', 'apóio': 'apoio', 'asteróide': 'asteroide', 'asteróides': 'asteroides',
          /* Hiatos oo e ee */
          'vôo': 'voo', 'vôos': 'voos', 'enjôo': 'enjoo', 'enjôos': 'enjoos', 'zôo': 'zoo',
          'abençôo': 'abençoo', 'perdôo': 'perdoo', 'magôo': 'magoo',
          'crêem': 'creem', 'lêem': 'leem', 'vêem': 'veem', 'dêem': 'deem',
          'descrêem': 'descreem', 'relêem': 'releem', 'revêem': 'reveem', 'prevêem': 'preveem',
          /* Trema abolido em português */
          'freqüente': 'frequente', 'freqüentes': 'frequentes', 'freqüência': 'frequência', 'freqüentar': 'frequentar',
          'cinqüenta': 'cinquenta',
          'tranqüilo': 'tranquilo', 'tranqüila': 'tranquila', 'tranqüilos': 'tranquilos', 'tranqüilas': 'tranquilas', 'tranqüilidade': 'tranquilidade',
          'lingüiça': 'linguiça', 'lingüística': 'linguística', 'lingüístico': 'linguístico',
          'seqüestro': 'sequestro', 'seqüência': 'sequência',
          'conseqüência': 'consequência', 'conseqüências': 'consequências', 'conseqüente': 'consequente', 'conseqüentemente': 'consequentemente',
          'aqüífero': 'aquífero', 'pingüim': 'pinguim', 'pingüins': 'pinguins',
          'bilíngüe': 'bilíngue', 'bilíngües': 'bilíngues', 'eqüino': 'equino',
          'delinqüente': 'delinquente', 'eloqüente': 'eloquente', 'eloqüência': 'eloquência',
          'agüentar': 'aguentar', 'agüenta': 'aguenta', 'ensangüentado': 'ensanguentado', 'enxagüei': 'enxaguei', 'averigüei': 'averiguei',
          /* Acentos diferenciais abolidos */
          'pára': 'para', 'péla': 'pela', 'pêlo': 'pelo', 'pêlos': 'pelos', 'pêra': 'pera',
          'pólo': 'polo', 'pólos': 'polos', 'côa': 'coa', 'côas': 'coas',
          /* Hífens abolidos pré-AO 1990 */
          'auto-escola': 'autoescola', 'auto-estrada': 'autoestrada', 'auto-estima': 'autoestima',
          'auto-retrato': 'autorretrato', 'auto-ajuda': 'autoajuda',
          'anti-social': 'antissocial', 'anti-semita': 'antissemita',
          'extra-oficial': 'extraoficial', 'extra-escolar': 'extraescolar',
          'infra-estrutura': 'infraestrutura', 'contra-regra': 'contrarregra', 'contra-senso': 'contrassenso', 'contra-tempo': 'contratempo',
          'mini-saia': 'minissaia', 'semi-novo': 'seminovo', 'semi-árido': 'semiárido',
          'ultra-som': 'ultrassom', 'super-mercado': 'supermercado',
          'co-autor': 'coautor', 'co-autora': 'coautora', 'co-autores': 'coautores', 'co-edição': 'coedição',
          'dia-a-dia': 'dia a dia', 'fim-de-semana': 'fim de semana', 'mão-de-obra': 'mão de obra',
          'pé-de-moleque': 'pé de moleque', 'ponto-e-vírgula': 'ponto e vírgula',
          'pára-quedas': 'paraquedas', 'pára-brisa': 'para-brisa', 'pára-choque': 'para-choque', 'pára-raios': 'para-raios', 'pára-lama': 'para-lama',
          'pré-estréia': 'pré-estreia'
        },
        observation: 'A grafia corresponde à convenção anterior ao Acordo Ortográfico de 1990.',
        interpretation: 'Pela norma ortográfica vigente no Brasil, a forma atual é',
        ambiguity: 'Pode ser transcrição fiel de edição antiga, citação sem aspas ou opção estilística de época.',
        limit: 'Cobre casos de alta frequência de ditongos paroxítonos, hiatos oo/ee, trema, acentos diferenciais e hífens abolidos; não esgota todas as regras de hífen.' },
      { id: 'PTBR-ACE-001', lens: 'acentuacao', confidence: 'moderada', severity: 'aviso', source: 'accent',
        title: 'Um acento para conferir',
        forms: {
          /* Originais preservadas */
          'voce': 'você', 'voces': 'vocês', 'tambem': 'também',
          'ninguem': 'ninguém', 'alguem': 'alguém', 'atraves': 'através',
          /* Conectivos, advérbios e palavras funcionais inequívocas */
          'nao': 'não', 'entao': 'então',
          'atras': 'atrás', 'apos': 'após', 'aquem': 'aquém', 'recem': 'recém',
          'parabens': 'parabéns', 'refem': 'refém', 'refens': 'reféns', 'armazem': 'armazém', 'armazens': 'armazéns',
          /* Substantivos em -ção/-são/-ão e plurais sem til (inequívocos) */
          'coracao': 'coração', 'solidao': 'solidão', 'atencao': 'atenção', 'relacao': 'relação',
          'situacao': 'situação', 'questao': 'questão', 'razao': 'razão', 'decisao': 'decisão',
          'opiniao': 'opinião', 'reuniao': 'reunião', 'cancao': 'canção', 'estacao': 'estação',
          'educacao': 'educação', 'populacao': 'população', 'informacao': 'informação', 'comunicacao': 'comunicação',
          'producao': 'produção', 'criacao': 'criação', 'traducao': 'tradução', 'solucao': 'solução',
          'direcao': 'direção', 'protecao': 'proteção', 'excecao': 'exceção', 'sensacao': 'sensação',
          'emocao': 'emoção', 'ilusao': 'ilusão', 'confusao': 'confusão', 'visao': 'visão',
          'versao': 'versão', 'expressao': 'expressão', 'impressao': 'impressão', 'reflexao': 'reflexão',
          'conexao': 'conexão', 'condicao': 'condição', 'posicao': 'posição', 'edicao': 'edição',
          'licao': 'lição', 'nocao': 'noção', 'acao': 'ação', 'constituicao': 'constituição',
          'intervencao': 'intervenção', 'argumentacao': 'argumentação', 'construcao': 'construção',
          'participacao': 'participação', 'formacao': 'formação', 'transformacao': 'transformação',
          'avaliacao': 'avaliação', 'redacao': 'redação', 'conclusao': 'conclusão', 'introducao': 'introdução',
          'discussao': 'discussão', 'compreensao': 'compreensão', 'dimensao': 'dimensão', 'extensao': 'extensão',
          'inclusao': 'inclusão', 'exclusao': 'exclusão', 'revisao': 'revisão', 'divisao': 'divisão',
          'precisao': 'precisão', 'televisao': 'televisão', 'irmao': 'irmão', 'cidadao': 'cidadão', 'cidadaos': 'cidadãos',
          'coracoes': 'corações', 'questoes': 'questões', 'relacoes': 'relações', 'situacoes': 'situações',
          'decisoes': 'decisões', 'opinioes': 'opiniões', 'emocoes': 'emoções',
          'solucoes': 'soluções', 'informacoes': 'informações', 'condicoes': 'condições', 'expressoes': 'expressões',
          'reflexoes': 'reflexões', 'tradicoes': 'tradições', 'geracoes': 'gerações', 'nacoes': 'nações',
          'razoes': 'razões', 'licoes': 'lições', 'cancoes': 'canções', 'funcoes': 'funções', 'opcoes': 'opções',
          /* Adjetivos/substantivos em -ável/-ível/-ácil/-ícil/-útil */
          'possivel': 'possível', 'impossivel': 'impossível', 'dificil': 'difícil', 'facil': 'fácil',
          'util': 'útil', 'inutil': 'inútil', 'fragil': 'frágil', 'agil': 'ágil', 'docil': 'dócil',
          'movel': 'móvel', 'imovel': 'imóvel', 'acessivel': 'acessível', 'invisivel': 'invisível',
          'visivel': 'visível', 'sensivel': 'sensível', 'compativel': 'compatível', 'indispensavel': 'indispensável',
          'responsavel': 'responsável', 'sustentavel': 'sustentável', 'saudavel': 'saudável', 'notavel': 'notável',
          'inevitavel': 'inevitável', 'aceitavel': 'aceitável', 'razoavel': 'razoável', 'favoravel': 'favorável',
          'provavel': 'provável', 'improvavel': 'improvável', 'admiravel': 'admirável', 'agradavel': 'agradável',
          'confortavel': 'confortável', 'vulneravel': 'vulnerável', 'estavel': 'estável', 'instavel': 'instável',
          'variavel': 'variável', 'invariavel': 'invariável', 'nivel': 'nível', 'niveis': 'níveis',
          'possiveis': 'possíveis', 'dificeis': 'difíceis', 'faceis': 'fáceis', 'uteis': 'úteis',
          /* Proparoxítonas e paroxítonas inequívocas */
          'passaro': 'pássaro', 'passaros': 'pássaros',
          'lampada': 'lâmpada', 'lampadas': 'lâmpadas', 'lagrima': 'lágrima', 'lagrimas': 'lágrimas',
          'epoca': 'época', 'epocas': 'épocas', 'familia': 'família', 'familias': 'famílias',
          'materia': 'matéria', 'materias': 'matérias', 'miseria': 'miséria',
          'memoria': 'memória', 'memorias': 'memórias', 'vitoria': 'vitória', 'vitorias': 'vitórias',
          'proprio': 'próprio', 'propria': 'própria', 'proprios': 'próprios', 'proprias': 'próprias',
          'proximo': 'próximo', 'proxima': 'próxima', 'proximos': 'próximos', 'proximas': 'próximas',
          'unico': 'único', 'unica': 'única', 'unicos': 'únicos', 'unicas': 'únicas',
          'otimo': 'ótimo', 'otima': 'ótima', 'otimos': 'ótimos', 'otimas': 'ótimas',
          'pessimo': 'péssimo', 'pessima': 'péssima', 'minimo': 'mínimo', 'minima': 'mínima',
          'maximo': 'máximo', 'maxima': 'máxima', 'basico': 'básico', 'basica': 'básica',
          'classico': 'clássico', 'classica': 'clássica', 'logico': 'lógico', 'logica': 'lógica',
          'tecnico': 'técnico', 'tecnica': 'técnica', 'tecnicos': 'técnicos', 'tecnicas': 'técnicas',
          'historico': 'histórico', 'historica': 'histórica', 'historicos': 'históricos', 'historicas': 'históricas',
          'economico': 'econômico', 'economica': 'econômica', 'economicos': 'econômicos', 'economicas': 'econômicas',
          'academico': 'acadêmico', 'academica': 'acadêmica', 'democratico': 'democrático', 'democratica': 'democrática',
          'simbolico': 'simbólico', 'simbolica': 'simbólica', 'gramatica': 'gramática', 'matematica': 'matemática',
          'estatistica': 'estatística', 'informatica': 'informática', 'metodo': 'método', 'metodos': 'métodos',
          'periodo': 'período', 'periodos': 'períodos', 'capitulo': 'capítulo', 'capitulos': 'capítulos',
          'paragrafo': 'parágrafo', 'paragrafos': 'parágrafos', 'codigo': 'código', 'codigos': 'códigos',
          'topico': 'tópico', 'topicos': 'tópicos', 'fenomeno': 'fenômeno', 'fenomenos': 'fenômenos',
          'proposito': 'propósito', 'propositos': 'propósitos', 'obstaculo': 'obstáculo', 'obstaculos': 'obstáculos',
          'espetaculo': 'espetáculo', 'seculo': 'século', 'seculos': 'séculos', 'veiculo': 'veículo', 'veiculos': 'veículos',
          'espirito': 'espírito', 'espiritos': 'espíritos', 'merito': 'mérito',
          'predio': 'prédio', 'predios': 'prédios', 'tedio': 'tédio',
          'genio': 'gênio', 'oleo': 'óleo', 'area': 'área', 'areas': 'áreas',
          'saida': 'saída', 'saidas': 'saídas', 'saude': 'saúde', 'raizes': 'raízes',
          'juizo': 'juízo', 'prejuizo': 'prejuízo', 'conteudo': 'conteúdo', 'conteudos': 'conteúdos',
          'individuo': 'indivíduo', 'individuos': 'indivíduos', 'residuo': 'resíduo', 'residuos': 'resíduos',
          'consequencia': 'consequência', 'consequencias': 'consequências', 'frequencia': 'frequência',
          'audiencia': 'audiência', 'ausencia': 'ausência', 'essencia': 'essência', 'existencia': 'existência',
          'experiencia': 'experiência', 'experiencias': 'experiências', 'ciencia': 'ciência', 'ciencias': 'ciências',
          'consciencia': 'consciência', 'paciencia': 'paciência', 'eficiencia': 'eficiência', 'deficiencia': 'deficiência',
          'violencia': 'violência', 'coerencia': 'coerência', 'independencia': 'independência', 'dependencia': 'dependência',
          'urgencia': 'urgência', 'exigencia': 'exigência', 'tendencia': 'tendência', 'importancia': 'importância',
          'infancia': 'infância', 'abundancia': 'abundância', 'ignorancia': 'ignorância', 'tolerancia': 'tolerância',
          'intolerancia': 'intolerância', 'relevancia': 'relevância', 'elegancia': 'elegância', 'vigilancia': 'vigilância',
          'cenario': 'cenário', 'cenarios': 'cenários', 'vocabulario': 'vocabulário',
          'necessario': 'necessário', 'necessaria': 'necessária', 'necessarios': 'necessários', 'necessarias': 'necessárias',
          'literario': 'literário', 'literaria': 'literária', 'extraordinario': 'extraordinário',
          'solidario': 'solidário', 'voluntario': 'voluntário', 'itinerario': 'itinerário',
          'horario': 'horário', 'horarios': 'horários', 'diario': 'diário', 'diaria': 'diária', 'diarios': 'diários', 'diarias': 'diárias',
          'usuario': 'usuário', 'usuarios': 'usuários',
          'primario': 'primário', 'secundario': 'secundário', 'terciario': 'terciário',
          'temporario': 'temporário', 'precario': 'precário', 'precaria': 'precária',
          'sabado': 'sábado', 'sabados': 'sábados', 'carater': 'caráter', 'cadaver': 'cadáver',
          'acucar': 'açúcar', 'lapis': 'lápis', 'onibus': 'ônibus', 'virus': 'vírus', 'bonus': 'bônus',
          'album': 'álbum', 'forum': 'fórum', 'hifen': 'hífen', 'polen': 'pólen',
          'orgao': 'órgão', 'orgaos': 'órgãos', 'bencao': 'bênção', 'orfao': 'órfão', 'sotao': 'sótão',
          'relogio': 'relógio', 'relogios': 'relógios', 'colegio': 'colégio', 'colegios': 'colégios',
          'privilegio': 'privilégio', 'privilegios': 'privilégios', 'vestigio': 'vestígio', 'vestigios': 'vestígios',
          'prodigio': 'prodígio', 'litigio': 'litígio', 'episodio': 'episódio', 'episodios': 'episódios',
          'odio': 'ódio', 'criterio': 'critério', 'criterios': 'critérios', 'misterio': 'mistério', 'misterios': 'mistérios',
          'ministerio': 'ministério', 'ministerios': 'ministérios', 'imperio': 'império', 'cemiterio': 'cemitério',
          'territorio': 'território', 'territorios': 'territórios', 'laboratorio': 'laboratório', 'laboratorios': 'laboratórios',
          'relatorio': 'relatório', 'relatorios': 'relatórios', 'escritorio': 'escritório', 'escritorios': 'escritórios',
          'auditorio': 'auditório', 'repertorio': 'repertório', 'repertorios': 'repertórios',
          'obrigatorio': 'obrigatório', 'obrigatoria': 'obrigatória', 'satisfatorio': 'satisfatório', 'satisfatoria': 'satisfatória',
          'contraditorio': 'contraditório', 'contraditoria': 'contraditória', 'transitorio': 'transitório', 'transitoria': 'transitória',
          'trajetoria': 'trajetória', 'cafe': 'café', 'cafes': 'cafés', 'sofas': 'sofás',
          'maracuja': 'maracujá', 'guarana': 'guaraná', 'vatapa': 'vatapá', 'acaraje': 'acarajé', 'xodo': 'xodó', 'robo': 'robô', 'robos': 'robôs'
        },
        observation: 'O trecho coincide com uma forma sem acento da lista curada local (validada contra homógrafos).',
        interpretation: 'Se esta é a palavra pretendida, a forma acentuada é',
        ambiguity: 'Pode ser outra língua, nome próprio em caixa baixa ou escolha gráfica intencional. A intenção não pode ser inferida.',
        limit: 'Não resolve pares mínimos homógrafos (como pode/pôde, por/pôr, esta/está, pais/país, pública/publica, dúvida/duvida, música/musica); não interpreta a sintaxe.' },
      { id: 'PTBR-PON-001', lens: 'pontuacao', confidence: 'alta', severity: 'informação', source: 'mechanical',
        title: 'Vírgulas consecutivas', pattern: ',{2,}',
        observation: 'Há duas ou mais vírgulas consecutivas.',
        interpretation: 'Pode haver uma tecla repetida.',
        ambiguity: 'A repetição também pode ser um recurso gráfico deliberado.',
        limit: 'A certeza é sobre a sequência de sinais, não sobre a intenção. Não determina onde cabe uma vírgula.' },
      { id: 'PTBR-PON-002', lens: 'pontuacao', confidence: 'alta', severity: 'informação', source: 'mechanical',
        title: 'Pontos e vírgulas consecutivos', pattern: ';{2,}',
        observation: 'Há duas ou mais pontos e vírgulas consecutivos.',
        interpretation: 'Pode haver uma tecla repetida.',
        ambiguity: 'A sequência pode ter intenção visual ou pertencer a uma notação.',
        limit: 'Não avalia estilo, reticências, exclamações ou interrogações repetidas.' }
    ]
  };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/registro.js */
(function (root) {
  'use strict';
  root.Escr = root.Escr || {};
  var own = Object.prototype.hasOwnProperty;
  function validate(f, text, lens) {
    if (!f || !/^PTBR-[A-Z]+-[0-9]+$/.test(f.id) || f.lens !== lens || typeof f.feature !== 'string' || !f.feature || typeof f.message !== 'string' || !f.message ||
        ['erro', 'aviso', 'estilo', 'informação'].indexOf(f.severity) < 0 ||
        ['alta', 'moderada', 'baixa', 'insuficiente'].indexOf(f.confidence) < 0 ||
        typeof f.start !== 'number' || typeof f.end !== 'number' || !isFinite(f.start) || !isFinite(f.end) || f.start % 1 || f.end % 1 || f.start < 0 || f.end <= f.start || f.end > text.length || text.slice(f.start, f.end) !== f.snippet ||
        !f.evidence || !f.evidence.observation || !f.evidence.interpretation || !f.evidence.ambiguity || !f.evidence.limit || !f.evidence.source) {
      throw new Error('A lente devolveu um diagnóstico fora do contrato.');
    }
  }
  function createVault(knowledge, options) {
    var registry = {}, busy = false, maxLength = 200000, maxFindings = 100;
    function register(lens) {
      if (!lens || !/^[a-z][a-z0-9-]*$/.test(lens.id) || typeof lens.analyze !== 'function' || own.call(registry, lens.id)) { throw new Error('Lente inválida ou já registrada.'); }
      registry[lens.id] = lens;
    }
    function analyze(lensId, text, target) {
      if (busy) { throw new Error('Já existe uma lente em uso.'); }
      if (typeof text !== 'string') { throw new Error('A lente precisa receber texto.'); }
      if (text.length > maxLength) { throw new Error('Examine até 200 mil caracteres por vez. O manuscrito continua inteiro na folha.'); }
      if (!own.call(registry, lensId)) { throw new Error('Esta lente não está disponível.'); }
      if (typeof target !== 'undefined') {
        if (!target || typeof target.start !== 'number' || typeof target.end !== 'number' || !isFinite(target.start) || !isFinite(target.end) || target.start % 1 || target.end % 1 || target.start < 0 || target.end <= target.start || target.end > text.length || text.slice(target.start,target.end) !== target.snippet) { throw new Error('Ocorrência inválida para análise.'); }
        if (!registry[lensId].targeted) { throw new Error('Esta lente não aceita uma ocorrência como alvo.'); }
      }
      busy = true;
      try {
        var policy = root.Escr.lensPolicies && root.Escr.lensPolicies[lensId];
        var assessment = policy ? policy(text) : { eligible: true, scope: 'Lente registrada sem política de recorte.' };
        if (!assessment.eligible) { return { lens: lensId, knowledgeVersion: knowledge.version, findings: [], limited: false, status: 'insuficiente', assessment: assessment, coverage: assessment.scope }; }
        var entry=registry[lensId], incremental=!target&&entry.incremental&&!(options&&options.incremental===false), result=(incremental?entry.incremental.analyze:entry.analyze)(text,target?maxFindings:maxFindings+1,target), i;
        if (Object.prototype.toString.call(result) !== '[object Array]') { throw new Error('Resposta inválida da lente.'); }
        for (i = 0; i < result.length; i += 1) { validate(result[i], text, lensId); }
        result.sort(function (a, b) { return a.start - b.start || a.end - b.end || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); });
        return { coverageInfo: result.coverageInfo || null, lens: lensId, knowledgeVersion: knowledge.version, findings: result.slice(0, maxFindings), limited: result.length > maxFindings || !!(result.coverageInfo && result.coverageInfo.outputLimited), status: 'examinado', assessment: assessment, processing:incremental?entry.incremental.stats():{mode:'integral'}, coverage: (result.coverageInfo ? result.coverageInfo.summary : assessment.scope) + ' Silêncio não certifica correção.' };
      } finally { busy = false; }
    }
    (root.Escr.extensions || []).forEach(function (install) { install(register, knowledge); });
    return { register: register, analyze: analyze, maxLength: maxLength };
  }
  root.Escr.createVault = createVault;
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/protecao-e-ortografia.js */
(function (root) {
  'use strict';
  var own = Object.prototype.hasOwnProperty;
  function protectionPattern() {
    return /```[\s\S]*?(?:```|$)|`[^`\n]*(?:`|$)|https?:\/\/[^\s]+|www\.[^\s]+|[\w.+-]+@[\w.-]+|"[^"\n]*(?:"|$)|“[^”]*(?:”|$)|‘[^’]*(?:’|$)|«[^»]*(?:»|$)/g;
  }
  function protectedText(text) {
    /* Substituição de igual comprimento: índices continuam sendo UTF-16 do original. */
    return text.replace(protectionPattern(), function (s) { return s.replace(/[^\n]/g, ' '); });
  }
  function makeFinding(rule, text, start, end, reference, sources) {
    var snippet = text.slice(start, end);
    return {
      id: rule.id, lens: rule.lens, feature: rule.lens,
      severity: rule.severity, confidence: rule.confidence,
      message: rule.title + (reference ? ': “' + snippet + '” → “' + reference + '”.' : '.'),
      start: start, end: end, snippet: snippet,
      evidence: { observation: rule.observation, interpretation: rule.interpretation + (reference ? ' “' + reference + '”.' : ''), ambiguity: rule.ambiguity, limit: rule.limit, source: sources[rule.source] },
      reference: reference || null
    };
  }
  root.Escr.protectedText = protectedText;
  root.Escr.protectionPattern = protectionPattern;
  (root.Escr.extensions = root.Escr.extensions || []).push(function (register, knowledge) {
    function builtin(id) {
      var full=function (text, cap) {
        var clean = protectedText(text), out = [], i, rule, match, regex, token, reference;
        for (i = 0; i < knowledge.rules.length; i += 1) {
          rule = knowledge.rules[i];
          if (rule.lens !== id) { continue; }
          regex = rule.forms ? /[A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]+(?:[-'][A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]+)*/g : new RegExp(rule.pattern, 'g');
          while ((match = regex.exec(clean))) {
            reference = null;
            if (rule.forms) {
              token = match[0];
              /* Maiúscula pode ser nome próprio; silêncio deliberado, inclusive no começo da frase. */
              if (token !== token.toLowerCase() || !own.call(rule.forms, token)) { continue; }
              reference = rule.forms[token];
            }
            out.push(makeFinding(rule, text, match.index, match.index + match[0].length, reference, knowledge.sources));
            if (out.length >= cap) { return out; }
          }
        }
        if (id === 'pontuacao' && root.Escr.editorialPunctuation && out.length < cap) {
          var extra = root.Escr.editorialPunctuation.analyze(text, cap - out.length);
          for (i = 0; i < extra.length && out.length < cap; i += 1) { out.push(extra[i]); }
        }
        return out;
      };
      register({id:id,analyze:full,incremental:root.Escr.createIncrementalLexical?root.Escr.createIncrementalLexical(id,full,knowledge):null});
    }
    builtin('ortografia'); builtin('acentuacao'); builtin('pontuacao');
  });
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/achados.js */
(function (root) {
  'use strict';
  var E = root.Escr;
  function tokens(text) {
    var regex = /[A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]+(?:[-'’][A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]+)*|[0-9]+/g, out = [], m;
    while ((m = regex.exec(text))) { out.push({ value: m[0].toLowerCase(), start: m.index, end: m.index + m[0].length }); }
    return out;
  }
  function finding(lens, id, text, start, end, message, observation, interpretation, ambiguity, limit, source, extra) {
    var f = { id: id, lens: lens, feature: lens, severity: 'informação', confidence: 'moderada', message: message,
      start: start, end: end, snippet: text.slice(start, end), reference: null,
      evidence: { observation: observation, interpretation: interpretation, ambiguity: ambiguity, limit: limit, source: source } };
    if (extra) { Object.keys(extra).forEach(function (key) { f[key] = extra[key]; }); }
    return f;
  }
  function contextSilence(text, start, end) {
    var before = text.slice(Math.max(0, text.lastIndexOf('\n', start) + 1), start);
    var boundary = Math.max(before.lastIndexOf('.'), before.lastIndexOf('!'), before.lastIndexOf('?'));
    before = before.slice(boundary + 1).toLowerCase();
    /* Não atribuir ao narrador o que pode ser fala, negação, discussão ou autodesignação. */
    return /^\s*[—–-]/.test(before) || /(^|\s)(não|nunca|jamais|sem|critica|criticam|criticou|rejeita|rejeitam|rejeitou|condena|condenam|condenou|combate|combatem|combateu|expressão|termo|palavra|rótulo|chamado|chamada|disse|diz|afirmou|sou|somos)(\s|$)/.test(before);
  }
  function matches(text, trie, entries, cap, guard) {
    var clean = E.protectedText(text), ts = tokens(clean), out = [], i, j, node, best, candidate;
    for (i = 0; i < ts.length; i += 1) {
      node = trie; best = null;
      for (j = i; j < ts.length && j < i + 16; j += 1) {
        if (j > i && !/^[ \t\u00a0]+$/.test(clean.slice(ts[j - 1].end, ts[j].start))) { break; }
        node = node['$' + ts[j].value]; if (!node) { break; }
        if (typeof node.entry === 'number') { best = { index: node.entry, start: ts[i].start, end: ts[j].end, last: j }; }
      }
      if (best) {
        candidate = entries[best.index];
        if (!guard || !guard(text, best.start, best.end)) { out.push({ entry: candidate, start: best.start, end: best.end }); }
        i = best.last;
        if (out.length >= cap) { break; }
      }
    }
    return out;
  }
  E.instruments = { tokens: tokens, finding: finding, matches: matches, contextSilence: contextSilence };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: resources/pt-BR/local/expressoes-contextuais.js */
(function (root) {
  "use strict";
  root.Escr.decolonialData = {"version":"2.0.0","entries":[{"term":"trabalho de preto","id":"PTBR-DEC-005","category":"relações","question":"A associação racial pertence ao narrador, à personagem ou à situação que o texto examina?"},{"term":"negro de alma branca","id":"PTBR-DEC-005","category":"relações","question":"A associação racial pertence ao narrador, à personagem ou à situação que o texto examina?"},{"term":"cabelo ruim","id":"PTBR-DEC-004","category":"estética","question":"Qual padrão de beleza ou de arte está falando aqui?"},{"term":"arte primitiva","id":"PTBR-DEC-004","category":"estética","question":"Qual padrão de beleza ou de arte está falando aqui?"},{"term":"portador de deficiência","id":"PTBR-DEC-007","category":"deficiência","question":"Como a pessoa se nomeia e qual experiência a expressão pretende descrever?"},{"term":"confinado à cadeira de rodas","id":"PTBR-DEC-007","category":"deficiência","question":"Como a pessoa se nomeia e qual experiência a expressão pretende descrever?"},{"term":"sexo frágil","id":"PTBR-DEC-008","category":"gênero","question":"A formulação atribui uma expectativa a todas as pessoas de um gênero?"},{"term":"povo sem cultura","id":"PTBR-DEC-009","category":"classe","question":"A condição social aparece como destino ou essência da pessoa?"},{"term":"terra de ninguém","id":"PTBR-DEC-001","category":"território","question":"Quem habita o lugar e de quem é a perspectiva sobre ele?"},{"term":"missão civilizatória","id":"PTBR-DEC-001","category":"território","question":"Quem habita o lugar e de quem é a perspectiva sobre ele?"},{"term":"raça inferior","id":"PTBR-DEC-006","category":"linguagem","question":"O texto apresenta uma hierarquia como fato ou a coloca em discussão?"},{"term":"medicina primitiva","id":"PTBR-DEC-003","category":"conhecimento","question":"Quem define o valor deste saber no manuscrito?"},{"term":"índio preguiçoso","id":"PTBR-DEC-002","category":"povos","question":"A descrição permite reconhecer pessoas e povos além do estereótipo?"},{"term":"evolução das raças","id":"PTBR-DEC-003","category":"conhecimento","question":"Quem define o valor deste saber no manuscrito?"},{"term":"povo sem história","id":"PTBR-DEC-002","category":"povos","question":"A descrição permite reconhecer pessoas e povos além do estereótipo?"},{"term":"bandido nato","id":"PTBR-DEC-009","category":"classe","question":"A condição social aparece como destino ou essência da pessoa?"},{"term":"homem não chora","id":"PTBR-DEC-008","category":"gênero","question":"A formulação atribui uma expectativa a todas as pessoas de um gênero?"},{"term":"brasileiro não sabe português","id":"PTBR-DEC-006","category":"linguagem","question":"O texto apresenta uma hierarquia como fato ou a coloca em discussão?"}],"index":{"$trabalho":{"$de":{"$preto":{"entry":0}}},"$negro":{"$de":{"$alma":{"$branca":{"entry":1}}}},"$cabelo":{"$ruim":{"entry":2}},"$arte":{"$primitiva":{"entry":3}},"$portador":{"$de":{"$deficiência":{"entry":4}}},"$confinado":{"$à":{"$cadeira":{"$de":{"$rodas":{"entry":5}}}}},"$sexo":{"$frágil":{"entry":6}},"$povo":{"$sem":{"$cultura":{"entry":7},"$história":{"entry":14}}},"$terra":{"$de":{"$ninguém":{"entry":8}}},"$missão":{"$civilizatória":{"entry":9}},"$raça":{"$inferior":{"entry":10}},"$medicina":{"$primitiva":{"entry":11}},"$índio":{"$preguiçoso":{"entry":12}},"$evolução":{"$das":{"$raças":{"entry":13}}},"$bandido":{"$nato":{"entry":15}},"$homem":{"$não":{"$chora":{"entry":16}}},"$brasileiro":{"$não":{"$sabe":{"$português":{"entry":17}}}}}};
}(typeof window !== "undefined" ? window : this));

;
/* Fonte: packages/cofre/src/lentes/contexto-cultural.js */
(function (root) {
  'use strict';
  var E = root.Escr, S = E.instruments;
  (E.extensions = E.extensions || []).push(function (register) {
    register({ id: 'decolonial', analyze: function (text, cap) {
      var data = E.decolonialData;
      return S.matches(text, data.index, data.entries, cap, S.contextSilence).map(function (match) {
        return S.finding('decolonial', match.entry.id, text, match.start, match.end,
          'Uma expressão para situar no contexto: “' + text.slice(match.start, match.end) + '”.',
          'Correspondência literal com o recorte do catálogo recebido, na categoria ' + match.entry.category + '.',
          match.entry.question,
          'Pode ser fala de personagem, citação não marcada, ironia, autodesignação ou crítica ao próprio estereótipo. A ocorrência não demonstra preconceito.',
          'Somente 18 expressões foram ativadas. Origens históricas e alternativas do catálogo não foram adotadas sem revisão. Nenhuma troca é prescrita.',
          { title: 'Catálogo autoral do cofre recebido em 23/08/2026; recorte editorial e perguntas locais de contexto.', url: null },
          { severity: 'informação', confidence: 'moderada', feature: match.entry.category });
      });
    } });
  });
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: resources/pt-BR/local/expressoes.js */
(function (root) {
  "use strict";
  root.Escr.styleData = {"version":"2.0.0","entries":[{"term":"no final das contas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em última análise","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao longo do tempo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nos dias de hoje","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em um mundo cada vez mais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a grosso modo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"de certa forma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em linhas gerais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no que diz respeito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tendo em vista","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"por outro lado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"dito isso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"à luz de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no tocante a","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sob essa perspectiva","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o fato de que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"dado que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"haja vista","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"conclui-se que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é de suma importância","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"vale ressaltar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"vale destacar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cabe destacar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cabe ressaltar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nesse contexto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sem sombra de dúvida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é importante ressaltar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é importante destacar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é importante salientar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é sabido que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é notório que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é consenso que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é fato que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"diante do exposto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"diante disso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sendo assim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"dessa forma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desse modo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"portanto fica evidente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fica evidente que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cada vez mais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao mesmo tempo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"de maneira geral","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como já dito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"conforme mencionado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como mencionado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"conforme dito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nada mais nada menos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"isso posto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em suma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em síntese","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em conclusão","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"por fim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"por último","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desta forma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"neste sentido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nesse sentido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"por conseguinte","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"assim sendo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é importante frisar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"mister se faz","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"faz-se necessário","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no sentido de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em termos de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no bojo de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tendo em conta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"levando em consideração","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em face de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a título de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no âmbito de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no que concerne","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em virtude de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"para todos os efeitos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a despeito de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em que pese","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"por sua vez","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"de fato","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a priori","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a posteriori","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"grosso modo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ipso facto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ab initio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sine qua non","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"stricto sensu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"lato sensu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"de plano","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em tese","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em tela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tem-se que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"impõe-se que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"depreende-se que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"infere-se que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao que tudo indica","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo leva a crer","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não é por acaso que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é mister","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é imperioso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é imprescindível frisar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como sabemos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como é sabido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"todos sabemos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não podemos negar que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos cor de mel","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos verdes como","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"coração acelerou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"coração disparou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu um frio na barriga","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu um nó na garganta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"engoliu em seco","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"mal conseguia respirar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"soltou uma lágrima","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma lágrima escorreu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"silêncio foi ensurdecedor","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no fundo do seu coração","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no fundo de seu coração","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era como os outros","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era diferente de todos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca havia sentido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca tinha sentido aquilo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo que nunca sentira","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo que jamais sentira","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo parou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo parecia ter parado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sem perceber o tempo passar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não havia palavras para descrever","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não havia como descrever","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu o coração apertar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração apertou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração se apertou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fez o coração acelerar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fez seu coração bater","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seu coração bateu mais forte","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma onda de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"oleada de calor","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"onda de calor percorreu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"arrepios percorreram","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"um arrepio percorreu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"teve arrepios","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela sorriu de canto de boca","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sorriu de canto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sorrio levemente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sua voz era suave como mel","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"voz suave como mel","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seus lábios macios","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"lábios carnudos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"lábios perfeitos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cabelos esvoaçantes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cabelos ao vento","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cabelos negros como a noite","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos que brilhavam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos que faiscavam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos que relampejavam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sangue gelou nas veias","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sangue gelou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"segurou a respiração","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"prendeu a respiração","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo estava se esgotando","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não sabia que era a última vez","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como se fosse a última vez","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"de repente um barulho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os olhos se encheram de lágrimas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos enchidos de lágrimas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"segurou as lágrimas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"conteve as lágrimas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"amor à primeira vista","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"almas gêmeas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"destinados a se encontrar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia tirar os olhos dela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia tirar os olhos dele","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia parar de pensar nela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia parar de pensar nele","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"noite estrelada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"noite de lua cheia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"vento uivava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"vento gelado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"correu para seus braços","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"jogou-se em seus braços","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu-se flutuar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"perdeu-se em seus olhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"mergulhou em seus olhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"afogou-se em seus olhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela era linda demais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele era lindo demais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o presente trabalho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao longo deste artigo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao longo desta pesquisa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no decorrer desta análise","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não obstante isso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no que tange a","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no que tange ao","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no que tange à","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"de forma significativa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"torna-se mister","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no contexto atual","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"imprescindível mencionar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desde tempos imemoriais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em pleno século xxi","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desde os primórdios","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tecido social","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"na esteira de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"à guisa de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em sede de","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era mais o mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca mais foi o mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo havia mudado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nada mais seria como antes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo jamais seria o mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu o peso do mundo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o peso dos anos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o peso do passado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi como se o chão sumisse","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o chão sumiu sob seus pés","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração partido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"coração em pedaços","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"coração aos cacos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma voz dentro dela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma voz dentro dele","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma voz interior","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fez de tudo para não chorar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"lutou para não chorar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos marejaram","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos marejados","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhos rasos d'água","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"respirou fundo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tomou um fôlego","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"coletou os pensamentos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"estava sendo observado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tinha a sensação de ser seguido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo estava errado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"alguma coisa estava errada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"presentiu o perigo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"na calada da noite","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sob o manto da noite","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"coberto pela escuridão","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém ouviria seu grito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém poderia ouvi-la","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"gritou mas ninguém ouviu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era tarde demais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"já era tarde demais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quando percebeu já era tarde","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o escolhido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a escolhida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela era a prometida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele era o prometido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"estava destinada a","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"estava destinado a","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seu destino era","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o bem contra o mal","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a luta entre o bem e o mal","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"forças do mal","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"magia antiga","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"poder ancestral","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"segredo antigo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"saber ancestral","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é necessário que a sociedade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"faz-se urgente que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é dever do estado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"para que isso seja possível","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"para que tal seja possível","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é fundamental que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é primordial que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é essencial que se","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhando pelo retrovisor da história","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao longo dos séculos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"disse com um sorriso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"disse ela com um sorriso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"disse ele sorrindo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"respondeu sem olhar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"respondeu sem olhá-la","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"respondeu virando o rosto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"encontrar a si mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"encontrar a si mesma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"se encontrar de verdade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a melhor versão de si","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a melhor versão dele","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a melhor versão dela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprender a se amar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprender a se aceitar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"se aceitar de verdade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"dar a volta por cima","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"levantar a cabeça","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"erguer a cabeça","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"recomeçar do zero","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"começar do zero","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"começar tudo de novo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo aconteceu muito rápido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aconteceu muito depressa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não havia tempo a perder","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não tinha tempo a perder","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era agora ou nunca","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era a última chance","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seria a última oportunidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi mais forte que ela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi mais forte que ele","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi mais forte do que ela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a vida é feita de escolhas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo acontece por uma razão","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino quis assim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo tem um motivo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as coisas acontecem quando devem acontecer","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo cura tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo é o melhor remédio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo dirá","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no final vai dar tudo certo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"vai ficar tudo bem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo vai passar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"mais fácil falar do que fazer","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é o que é","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"faz parte da vida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o silêncio que se seguiu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seguiu-se um silêncio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o silêncio pesou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"respirou aliviado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"soltou um suspiro de alívio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aliviado suspirou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era apenas o começo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seria apenas o início","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ainda havia muito pela frente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era de surpreender","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não foi surpresa para ninguém","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma longa jornada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma longa e difícil jornada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma jornada sem volta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"havia algo errado naquele sorriso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo nele não batia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo nela não batia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seus olhos diziam o contrário","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os olhos não mentem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os olhos nunca mentem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela sabia mais do que aparentava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele sabia mais do que parecia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não havia saída","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não havia como escapar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não havia para onde correr","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o passado sempre volta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém escapa do passado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o passado cobra seu preço","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela tinha um segredo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele guardava um segredo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"carregava um segredo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendi que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o que aprendi foi","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"essa experiência me ensinou que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"hoje sou uma pessoa diferente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"hoje sou outra pessoa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"mudei completamente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi a pior fase da minha vida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi o período mais difícil","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não reconhecia mais a pessoa que eu era","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não me reconhecia mais no espelho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"saí mais forte","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"saí mais forte dessa experiência","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"saí fortalecido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"lembro como se fosse hoje","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como se tivesse acontecido ontem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca esquecerei aquele dia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aquele dia ficou gravado na memória","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi naquele momento que tudo mudou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi aí que minha vida mudou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sair da zona de conforto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"se desafiar a cada dia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no final do dia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao final do dia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a jornada é o destino","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não desista dos seus sonhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"acredite no seu potencial","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"transforme seu sonho em realidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cada dia é uma nova oportunidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sucesso não vem por acaso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ir além dos limites","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o limite é a sua mente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quem planta colhe","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sonho grande","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sonhos não têm prazo de validade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"se não você quem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"batalhar todos os dias","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"conquistar o mundo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"de dentro para fora","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"trabalhe em silêncio e deixe o sucesso fazer barulho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cidadão de bem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"trabalhador honesto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"povo brasileiro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"país de contrastes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o brasileiro é resiliente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"na terra do carnaval","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"somos um povo caloroso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a realidade brasileira","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em um país de tantas desigualdades","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não é simples assim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é mais complexo do que parece","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como todos sabemos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não é novidade para ninguém","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o cotidiano do brasileiro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cerrou o maxilar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"apertou os punhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"bateu a porta com força","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não olhou para trás","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desapareceu na multidão","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"engoliu a dor em silêncio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"carregava o peso sozinho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era forte por fora mas por dentro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca mostrava fraqueza","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sol se punha no horizonte","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o horizonte se pintou de vermelho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as estrelas cintilavam no céu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a lua cheia iluminava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o vento sussurrava entre as folhas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as folhas tremiam ao vento","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o rio corria manso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o silêncio da floresta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a natureza parecia cúmplice","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o pôr do sol pintou o céu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era como as outras garotas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era como os outros garotos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"havia algo diferente nele","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"havia algo diferente nela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca havia conhecido alguém assim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca se sentira tão vivo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele a fez sentir especial","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela o fez se sentir especial","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia parar de sorrir","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração deu um salto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração disparou no peito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu borboletas no estômago","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era o tipo dele","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era o tipo dela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foram os dias mais felizes da sua vida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sabia que seria diferente dessa vez","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desta vez seria diferente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhava para o teto sem conseguir dormir","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"virou para o outro lado da cama","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"acordou sem saber onde estava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhou para o espelho e não se reconheceu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o apartamento estava em silêncio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o silêncio era ensurdecedor","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"pegou o celular e viu que não tinha mensagens","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"verificou o celular mais uma vez","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tentou lembrar como era feliz","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tentou lembrar quando tudo havia mudado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"havia lido aquela mensagem mil vezes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia apagar aquela imagem da cabeça","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"encontrou a si mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"encontrou a si mesma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a experiência a transformou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a experiência o transformou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"saiu uma pessoa diferente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era mais o mesmo após aquilo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendeu a amar a si mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendeu a amar a si mesma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"pela primeira vez na vida se sentiu inteira","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"se sentiu completo pela primeira vez","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"percebeu que merecia ser feliz","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"todos merecem ser felizes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"suores frios escorreram pela testa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu um arrepio percorrer a espinha","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo pareceu congelar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cada segundo contava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"correu como se a vida dependesse disso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"apertou os dentes e continuou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não é o que parece","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo que você precisa saber é que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"há coisas que é melhor não saber","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"confie em mim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não posso explicar agora","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não temos tempo para isso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"você não ia acreditar se eu contasse","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é uma longa história","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os olhos do velho brilharam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o ancião sorriu com sabedoria","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as rugas do rosto contavam histórias","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"havia tristeza nos olhos dele","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma luz estranha brilhava em seus olhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o silêncio foi sua resposta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a cidade que nunca dorme","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as luzes da cidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o asfalto molhado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sirenes ao longe","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o cheiro de chuva na cidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a humanidade nunca mais seria a mesma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma nova era havia começado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a tecnologia havia avançado além da imaginação","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os humanos haviam ido longe demais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"jogaram com forças que não podiam controlar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino havia sido traçado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a profecia se cumpriria","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"havia sido escolhido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tinha um dom especial","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mal despertou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a luz venceu as trevas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o equilíbrio foi restaurado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o inevitável havia chegado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino bateu à porta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o passado não morre","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a memória é uma arma de dois gumes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém escapa de si mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o homem é o lobo do homem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a natureza humana não muda","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a história se repete","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"precisamos conversar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"temos que falar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"você nunca me entende","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"eu sei como você se sente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"isso não é o fim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"deixa eu explicar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"me dê uma chance","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu o chão ceder sob seus pés","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo desabou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"lágrimas escorreram pelo rosto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"soluços abalaram o corpo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração se partiu em mil pedaços","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"deu um nó na garganta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"finalmente fazia sentido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as peças se encaixaram","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma luz no fim do túnel","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"encontrou a paz que procurava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era uma vez","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"há muito tempo atrás","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desde que o mundo é mundo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em um reino muito distante","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os anos passaram","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo foi passando","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino quis que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"e viveram felizes para sempre","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fim de uma era","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o círculo se fechou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a história chegava ao fim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a seca castigava a terra","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sertão chamava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o povo sofria em silêncio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a pobreza era o destino","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a terra era o único bem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o latifúndio oprimia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não se entregou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"levantou a cabeça","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi mais forte que tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a dor virou força","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"saiu com a cabeça erguida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca desistiu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o suspeito tinha coartada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"todas as pistas levavam a","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o crime perfeito não existe","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o detetive farejou a verdade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as peças do quebra-cabeça","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o culpado sempre comete um erro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o silêncio tinha som","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a dor tinha nome","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo parou naquele instante","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os anos se foram sem deixar rastro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a saudade tinha cheiro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o amor tinha sabor","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a cidade é cruel","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o trânsito mata a alma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém se olha mais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o celular virou parede","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a violência chegou perto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o condomínio afastou a rua","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as páginas da história","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os ventos da mudança sopravam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a época era de incerteza","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o peso da tradição","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as correntes do passado prendiam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino de uma nação","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o herói do seu tempo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a mulher à frente do seu tempo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os grandes homens fazem a história","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendi com a dor","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"me tornei quem sou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"essa experiência me transformou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"hoje sou grato por tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a vida me ensinou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"minha maior lição foi","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"encontrei meu propósito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"redescobri minha força","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a cura foi um processo longo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o futuro era cinzento","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a máquina não sentia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os humanos perderam a essência","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sistema controlava tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a resistência era pequena","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a liberdade era um conceito antigo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o governo sabia tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os dados não mentiam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a consciência artificial","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a aventura começou quando","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo adulto não entendia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"juntos eram mais fortes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a amizade vence tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o segredo que mudou tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"coragem de ser diferente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fontes ouvidas pela reportagem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o caso que chocou o país","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"segundo apurou a reportagem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o crime que virou símbolo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a história que o Brasil precisa conhecer","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"por dentro dos bastidores","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quem estava lá para contar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o dia que mudou tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a verdade que foi escondida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o povo nas ruas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a voz do povo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o país está em chamas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém escapou ileso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a luta continua","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o silêncio foi cumplice","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a história vai julgar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não podemos deixar esquecer","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"é preciso lembrar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"eu estava lá","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"vi com meus próprios olhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o cheiro ainda está na memória","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"carrego essa história comigo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém acreditou em mim no começo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"precisei contar antes de morrer","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a casa tinha vida própria","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo não estava certo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as sombras se moviam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o barulho vinha de baixo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não olhei para trás","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o espelho mostrou o que não devia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os olhos seguiam todos os movimentos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o universo conspirou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a energia estava diferente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"abriu um portal para mim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"eu me curei","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a espiritualidade me guiou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o universo me mandou um sinal","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi a vontade de Deus","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo tem um propósito maior","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"entrei em contato comigo mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"me libertei dos laços do passado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"minha cura interior","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"encontrei minha verdade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a startup que mudou o setor","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"construí do zero","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fracassei para aprender","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o empreendedor resiliente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"saí da zona de conforto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"reinventei o modelo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"pense fora da caixa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mindset do sucesso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"trabalhe enquanto eles dormem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele não era para ela","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela resistiu mas cedeu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"um amor proibido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a química entre eles era impossível de ignorar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seus olhos se encontraram","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela nunca tinha sentido isso antes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele era diferente de todos os outros","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a distância entre eles cresceu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela sabia que estava apaixonada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era uma princesa diferente das outras","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quebrou a maldição com um beijo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o vilão tinha uma razão para ser assim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o herói era o menos esperado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"e eles viveram para contar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a casa tinha história própria","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as paredes guardavam segredos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo estava errado mas ela não sabia o quê","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a escuridão parecia viva","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a sombra seguia seus passos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o espelho mostrou algo diferente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o pesadelo era real demais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela não deveria ter aberto aquela porta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era jovem demais para entender","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a vida ainda ia lhe ensinar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"crescer dói mas transforma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era mais a mesma pessoa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo era maior do que pensava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendeu da pior maneira possível","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"um erro que mudou tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a inocência não voltaria mais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a humanidade havia ido longe demais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a tecnologia os traiu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o último bastião da civilização","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sobreviver era o único objetivo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém sabia o que havia causado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo que conheciam tinha acabado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a inteligência artificial tomou conta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os robôs haviam assumido o controle","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a estrada era sua única certeza","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o horizonte chamava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cada cidade era um novo começo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"viajou para se encontrar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino reservava surpresas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a jornada o transformou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"entre uma cidade e outra perdeu a conta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"voltou diferente de quando partiu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era diferente dos outros da sua idade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca se encaixou em lugar nenhum","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"descobriu um poder que não sabia ter","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo era maior do que parecia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o amor mudou tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ficou mais forte depois do sofrimento","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendeu quem eram seus verdadeiros amigos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a família era onde o coração estava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"escolheu o caminho certo no final","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cresceu mais do que esperava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era uma época de grandes transformações","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo estava prestes a mudar para sempre","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"homens de honra não fugiam de seus deveres","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a guerra revelou quem eram de verdade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o passado nunca morreu completamente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a história se repetia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"eram tempos sombrios e incertos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quem sobrevivesse contaria a história","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a cidade escondia seus pecados","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as ruas contavam histórias","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a verdade sempre vem à tona","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"todo criminoso comete um erro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seguiu o dinheiro e encontrou a resposta","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era mais simples do que parecia no começo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os inocentes pagavam pelos crimes dos culpados","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"confiou em quem não devia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o inimigo estava dentro dela o tempo todo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a loucura era a única saída","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia distinguir o real do imaginário","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"perdera o contato com a realidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o passado a perseguia em cada canto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os gritos nunca paravam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a mente era um labirinto sem saída","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os pesadelos eram mais reais que a vida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"precisava se encontrar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"estava perdida em si mesma","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o amor próprio era a chave de tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"parou de se comparar com os outros","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aceitou suas imperfeições","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendeu a dizer não","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"priorizou a própria saúde mental","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fez as pazes com o passado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o amor era maior que tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração não mente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quando os olhares se cruzam tudo muda","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi amor à primeira vista","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentia que eram almas gêmeas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"eram feitos um para o outro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino os havia unido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o universo conspirava a favor deles","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o herói era o escolhido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sua hora havia chegado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"com grande poder vem grande responsabilidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"apenas ele poderia salvar o mundo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a profecia estava se cumprindo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foram testados além dos limites","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o bem sempre vence o mal","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a luz sempre supera as trevas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sertão é duro mas é belo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a seca matava tudo menos a esperança","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o nordestino era resistente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a terra rachada guardava segredos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o povo do interior era simples mas sábio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coronel mandava e o povo obedecia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a migração era a única saída","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as Minas sofridas formavam o caráter","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a favela tinha código próprio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quem foi criado lá dentro entendia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a violência era o único caminho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sistema nunca deu chance","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sobreviver era resistir","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o asfalto dividia dois mundos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nenhum jovem da quebrada sonhava com pouco","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a periferia produz arte que o centro consome","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"resistir é existir","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cada geração paga o preço","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não vai ser diferente desta vez","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o silêncio é cumplicidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quem cala consente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o passado não passou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"precisamos falar sobre isso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"me lembro como se fosse hoje","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo apaga mas não cura","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a memória é seletiva","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aquela cena nunca mais me deixou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"minha infância foi marcada por","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendi cedo que o mundo não era justo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"meu avô dizia que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quando olho para trás só consigo ver","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era um dia como outro qualquer","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo ia bem até que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca imaginei que um dia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi então que tudo mudou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"aprendi que a vida não é justa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"descobri quem eu realmente era","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a escola me ensinou mais do que qualquer livro","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tinha todo o futuro pela frente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em um futuro não muito distante","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"num mundo em que a tecnologia dominou tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ninguém poderia imaginar o que estava por vir","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele era o escolhido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o portal se abriu diante de nós","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não havia retorno possível","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"forças além da compreensão humana","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo o que faço agora pode ser usado contra mim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o assassino ainda está solto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nada é o que parece","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"confie em ninguém","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o relógio estava contando","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a verdade estava diante de seus olhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era mais fundo do que imaginava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma viagem que mudaria minha vida para sempre","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"eu me perdi para me encontrar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o caminho era mais importante que o destino","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cada lugar guardava um segredo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo é grande demais para ficar parado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"saí sem saber quando voltaria","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nossa família nunca foi perfeita","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sempre tivemos nossas diferenças","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"debaixo da mesma luz crescemos diferentes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sangue chama mas nem sempre une","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"pai e filho que nunca se entenderam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a mãe que deu tudo e não recebeu nada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"precisei ir embora para entender minha origem","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"só na perda percebemos o valor","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no momento menos esperado o amor aparece","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele não era o tipo de pessoa que eu imaginava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"apostamos que nos odiaríamos para sempre","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino conspirava para nos juntar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"uma virada na última página do destino","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era o momento certo mas o certo nunca chega","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a cidade nunca dorme e nem eu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"todos têm algo a esconder","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o crime não compensa mas compensa se não for pego","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"um deslize e tudo desmorona","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a evidência mais óbvia era a mais difícil de ver","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"quem parecia inocente era o culpado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a profecia dizia que um dia viria o escolhido","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nasceu para salvar o mundo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a batalha final entre o bem e o mal","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sacrifício do herói redime todos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o poder corrompe mas o poder absoluto corrompe absolutamente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a escuridão antes do amanhecer","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a pobreza não é destino mas parece","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nasce pobre morre pobre no Brasil","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sistema foi feito para esmagar quem está embaixo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"meritocracia é mentira","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"trabalhou a vida toda e não tem nada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sonho americano tem endereço de rico","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"foi então que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"de repente tudo mudou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"e assim foi que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"e foi assim que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"num piscar de olhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em fração de segundos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"em menos de um segundo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sem pensar duas vezes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"antes que fosse tarde demais","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seus olhos como estrelas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seu sorriso iluminava tudo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração disparou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"um frio na barriga","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ficou sem chão","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia tirar você da cabeça","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"acredite em si mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"você é capaz","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca desista dos seus sonhos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"os limites estão na mente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"mude sua mentalidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seja a mudança que quer ver","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao decorrer dos anos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desde os primórdios da humanidade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"desde os tempos mais remotos","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"na sociedade atual","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no mundo globalizado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"na era digital","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"havia algo errado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo estava fora do lugar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"um pressentimento ruim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não era coincidência","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o pior estava por vir","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"suas mãos tremiam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a garganta fechou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo parecia parar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"um silêncio sepulcral","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mundo girou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"perdeu a noção do tempo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a realidade veio à tona","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"acordou como se fosse um sonho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era uma noite escura e tempestuosa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o vento uivava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"seus pensamentos corriam a mil","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia pensar direito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a cabeça rodava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cabelos cor de ébano","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"pele de porcelana","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"voz aveludada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sorriso enigmático","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"riso cristalino","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"olhar penetrante","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era diferente das outras","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca tinha sentido isso antes","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"algo nele a atraía","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"vivemos em uma sociedade","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ao longo da história","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"vale destacar que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"cabe salientar que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"neste contexto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tendo em vista o exposto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"conforme mencionado anteriormente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como foi dito acima","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"retomando o que foi dito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"por tudo isso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"portanto conclui-se","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o sangue corria","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"corpos espalhados pelo chão","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o cheiro de pólvora","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a batalha estava perdida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"lutou até o fim","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"morreu como um herói","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o pôr do sol tingiu o céu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as estrelas brilhavam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a brisa suave","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o mar revolto","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ondas quebravam na praia","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o horizonte se abria","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a floresta densa","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"folhas sussurvavam ao vento","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"pássaros cantavam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"senti um frio na espinha","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o coração acelerou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o tempo congelou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia respirar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo ficou nebuloso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"meu mundo desabou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"era impossível não amar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"você não entende","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"eu te amo mas não posso","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"você mudou muito","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sabia desde o princípio","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nossos olhos se encontraram","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ela era diferente de todas","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"ele tinha algo especial","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"meu coração disparou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"as palavras não saíam","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"fiquei paralisado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a tensão era palpável","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o ar estava carregado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"pressentiu o perigo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"sentiu que não estava sozinha","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tinha tudo planejado","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"mas desta vez era diferente","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"pela primeira vez na vida","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"nunca imaginei que","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"não conseguia acreditar","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"como se fosse um sonho","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o destino os aproximou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"a vida deu uma virada","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"tudo mudou em um instante","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"no momento em que menos esperava","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o impossível aconteceu","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"e foi assim que tudo começou","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"e nunca mais foi o mesmo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"o fim era apenas o começo","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"mas isso é uma outra história","kind":"expressão recorrente","id":"PTBR-EST-001"},{"term":"completamente terminado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"subir para cima","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"descer para baixo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"entrar para dentro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sair para fora","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"voltar de volta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"juntamente com","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"há anos atrás","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"resultado final","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"planejamento futuro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"nova inovação","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"elo de ligação","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"colaborar juntos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"repetir de novo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"certeza absoluta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"monopólio exclusivo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"experiência vivida","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"acabamento final","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"surpresa inesperada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"encarar de frente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"interagir entre si","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ganho extra","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"detalhes minuciosos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"relato verbal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"outra alternativa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"hemorragia de sangue","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"criar novos empregos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"panorama geral","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"excesso de sobras","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cadáver morto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"conviver juntos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"premissa prévia","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"prever antecipadamente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"retornar de volta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"comparecer pessoalmente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"biografia de vida","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"a razão é porque","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"onde quer que seja","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"metade da metade","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"dois irmãos gêmeos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"primeira estreia","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"previsão futura","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"fato verídico","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"possível hipótese","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"avançar para frente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"recuar para trás","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"importar para dentro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"exportar para fora","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"breve síntese","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"consenso geral","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"opinião pessoal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"suicídio voluntário","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"regressar de volta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"perspectiva futura","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"somente apenas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"bom êxito","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sorriso nos lábios","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"período de tempo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"habitat natural","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"urgência imediata","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"totalmente grátis","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"prioridade prioritária","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"abortar o feto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"vereador municipal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"continuar persistindo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"acordo mútuo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"protagonista principal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"gritar em voz alta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"multidão de pessoas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ruído barulhento","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"recordar de memória","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"planejar antecipadamente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"pequenos detalhes","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"totalmente completo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"continuar ainda","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"subir acima","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"descer abaixo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"juntar junto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"unir juntos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"criar do zero","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"herança deixada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"legado deixado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"tumor maligno cancerígeno","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"enxergar com os olhos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ouvir com os ouvidos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"pensar mentalmente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"lembrar-se de memória","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"fato real","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"realidade factual","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"a nível de","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"em nível de","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"processo seletivo de seleção","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"plano de planejamento","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"atividade em atividade","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"futuro porvir","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"mero pretexto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"hábito costumeiro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"viúva do marido falecido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"falso pretexto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"questionar com perguntas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"novidade nova","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"acrescentar mais","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"antecipar antes","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"até hoje ainda","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"completamente vazio","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"engordar de peso","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"eliminar de vez","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"hipótese possível","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"livre e solto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"muito excessivo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"passado antigo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"primeiro início","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"recordação de memória","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"rever outra vez","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"retorno de volta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"separar individualmente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"unânime de todos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"juntos ao mesmo tempo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"reimprimir de novo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"meia metade","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"herança hereditária","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sequela posterior","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"viés tendencioso","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"presente atualmente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"emigrar para fora","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"imigrar para dentro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"adiantamento prévio","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"promessa futura","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"lamentar tristemente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"silêncio mudo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"relembrar de novo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"nunca jamais","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"rosto facial","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"memória do passado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"madrugada da noite","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"amanhecer do dia","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"breve resumo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"certamente com certeza","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"calar a boca","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"repetir mais uma vez","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"improvisar de repente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"elo de ligação entre","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"livre e espontânea vontade","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"estranho e incomum","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"simples e singelo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"trágico e fatal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"absurdo e ilógico","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"inesperado e surpreendente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"velho e antigo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"jovem e novo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"vivo e em vida","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"verdadeiro fato","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"falsa mentira","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"subir para o alto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"descer para o fundo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"criar do nada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"destruir completamente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"acabar de vez","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"terminar de uma vez","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"aparecer de repente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"desaparecer de repente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"entrar para dentro de","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sair de dentro de","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ver com os olhos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sorrir com os lábios","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"pensar com a mente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"trabalhar laboriosamente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"viver a vida","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"chorar com lágrimas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"caminhar com as pernas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cair para baixo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"assassinar e matar","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"erros e equívocos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"dor e sofrimento","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"regras e normas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"medo e receio","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"triste e abatido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"coragem e bravura","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"falar verbalmente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"escrever por escrito","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ver com os próprios olhos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"retroceder para trás","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"único e exclusivo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"proibido e vetado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"novamente de novo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"começo e início","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"fim e término","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"medo e temor","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"grande e enorme","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"pequeno e minúsculo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"escuro e sem luz","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"claro e luminoso","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"completamente perfeito","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"velho veterano","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"morrer de morte","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"certeza e convicção","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"alegria e felicidade","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"grave e sério","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"inovação nova","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ganho obtido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"decisão tomada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"herança legada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sobrevivente que sobreviveu","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"juntar em conjunto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"unir em união","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"vias de fato","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"na atual conjuntura","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"em termos percentuais","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"para efeitos práticos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"dentro do contexto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"em virtude de que","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"haja vista que","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"conforme descrito acima","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"o autor acima citado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"o texto em questão","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"mediante o pagamento de","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"único e singular","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"amplo e vasto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"fino e delicado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"rude e grosseiro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sombrio e escuro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"leve e suave","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"dois pares de irmãos gêmeos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cem por cento absoluto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"toda a totalidade","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"metade pela metade","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"dois duos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"três trios","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"novamente outra vez","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"futuramente no futuro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"atualmente nos dias de hoje","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"antigamente no passado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"entrar e adentrar","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sair e abandonar o local","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ir adiante em frente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ficar parado sem se mover","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"girar em torno de si mesmo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ocorrência de fato ocorrido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"vítima que foi vítima","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"morto que morreu","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ferido que ficou ferido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"detido que foi detido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"local do acontecimento do fato","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"soluçar em soluços","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"chorar em lágrimas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"rir às gargalhadas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sussurrar em voz baixa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"berrar em voz alta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"gritar em alto e bom som","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"trabalho em equipe colaborativo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"estratégia planejada com antecedência","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"meta a ser alcançada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"objetivo a ser atingido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"resultado esperado e almejado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"processo contínuo e permanente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"reunião de alinhamento conjunto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"feedback de retorno","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"follow-up de acompanhamento","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"hipótese a ser testada e verificada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"metodologia e método de pesquisa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"resultados e conclusões obtidas","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"referencial teórico bibliográfico","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"estudo de caso individual","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"lavrar o auto e ato","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"processo e procedimento legal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"notificar e comunicar formalmente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"decisão judicial proferida pelo juiz","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"crise aguda e intensa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"trauma psicológico emocional","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"comportamento padrão habitual","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sintoma indicativo de sinal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"rosto e face","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"mãos e dedos das mãos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"olhar nos olhos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"lágrimas nos olhos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"voz e som da voz","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"silêncio absoluto e total","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"pensamento e reflexão interna","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"passado remoto e distante","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"futuro incerto e desconhecido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sentiu na pele e no corpo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"amor e paixão ardente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ódio e raiva cega","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"alegria e contentamento","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"tristeza e melancolia profunda","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"angústia e tormento interior","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"euforia e exaltação","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"céu azul e claro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"noite escura e sombria","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sol brilhante e quente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"chuva fria e gelada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"vento suave e leve","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"mar azul e profundo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"história e narrativa contada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"personagem e figura fictícia","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"enredo e trama da história","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"capítulo e seção do livro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"prologo e introdução inicial","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"epílogo e conclusão final","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"flashback e cena do passado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"narrador e voz que conta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"início e começo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"final e desfecho","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"meio e parte central","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"antes e anteriormente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"depois e posteriormente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"durante e ao longo de","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"primeiro e inicialmente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"último e definitivo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"processo e procedimento de trabalho","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"método e metodologia adotada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"resultado e consequência obtida","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"impacto e efeito produzido","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"mudança e transformação realizada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"evolução e progresso alcançado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"motivo e causa do problema","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"razão e motivo principal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"consequência e efeito resultante","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"origem e raiz do problema","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"fator determinante e decisivo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"contexto e situação atual","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"alto e elevado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"baixo e pequeno","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"largo e amplo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"comprido e extenso","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"redondo e circular","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"quadrado e retangular","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"enorme e gigantesco","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"diminuto e microscópico","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"bom e positivo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ruim e negativo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"certo e correto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"errado e incorreto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"justo e equânime","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"injusto e parcial","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"forte e robusto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"fraco e débil","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"mudança e transformação social","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"povo e população brasileira","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"democracia e participação popular","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"direitos e garantias fundamentais","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"política e gestão pública","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"crise e instabilidade econômica","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"projetos e iniciativas de governo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"investigação e apuração dos fatos","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"saúde e bem-estar","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"doença e enfermidade","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"tratamento e terapia médica","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cura e recuperação","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"diagnóstico e identificação do quadro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sintoma e manifestação clínica","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"prevenção e profilaxia","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"medicamento e remédio","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ensino e aprendizagem","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"escola e instituição de ensino","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"aluno e estudante","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"professor e educador","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"conteúdo e matéria","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"avaliação e prova","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"metodologia e método pedagógico","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"currículo e grade curricular","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"tecnologia e inovação tecnológica","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sistema e plataforma digital","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"dados e informações","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"software e programa de computador","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"conexão e acesso à internet","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"dispositivo e aparelho eletrônico","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"local e lugar","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"espaço e área","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"região e zona","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"território e espaço territorial","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ambiente e contexto ambiental","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"paisagem e cenário visual","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"horizonte e linha do horizonte","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"primeiro de tudo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"antes de mais nada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"desde sempre","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"até o fim do fim","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"personagem principal protagonista","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"clímax culminante","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"desfecho final","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"epílogo conclusivo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"narrador que narra","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"diálogo falado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"conflito em confronto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"trama enredada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"metáfora figurativa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"símbolo que simboliza","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"argumento argumentativo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"tese que defendo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"conclusão final do raciocínio","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"premissa de base","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ponto de vista pessoal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"opinião que tenho","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"análise analítica","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"síntese resumida","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sentimento que sinto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"emoção emocionante","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"amor que amo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"medo que temo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"tristeza triste","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"alegria alegre","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"saudade de algo saudoso","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"raiva que me enraivece","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"pensar um pensamento","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sonhar um sonho","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"imaginar uma imagem","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"decidir uma decisão","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"escolher uma escolha","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"crer numa crença","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"duvidar de uma dúvida","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"perguntar uma pergunta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"futuro que ainda virá","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"passado que já foi","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"presente que é agora","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"história que aconteceu","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"evento que se deu","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"verdade verídica","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"mentira falsa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"fato real e verdadeiro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"certeza que é certa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"opinião pessoal do autor","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sorrir um sorriso","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"chorar o pranto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"gritar um grito","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"suspirar um suspiro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cair numa queda","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"correr numa corrida","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"laço de união","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"reiterar novamente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"unir em conjunto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"calar em silêncio","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"murmurar em voz baixa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sussurrar baixinho","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"começar de início","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"iniciar desde o começo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"terminar no final","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"encerrar ao final","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"assistir pessoalmente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"dor que dói","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"acidente imprevisto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"tragédia fatal","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"catástrofe catastrófica","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"vitória vencedora","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"derrota perdedora","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"enorme gigante","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"pequenino minúsculo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"floresta virgem intocada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"geleira de gelo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"panorama geral amplo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"futuro adiante","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"recordação passada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"antecipação prévia","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"promessa de cumprir","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"contrato firmado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"acordo consensual","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"decisão deliberada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"proposta de propor","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"convite de convidar","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"resposta de responder","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"pergunta de perguntar","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"narrativa narrada","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"descrição descritiva","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ficção fictícia","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"fato factual","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"realidade real","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"verdade verdadeira","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"ilusão ilusória","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"erro errado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"acerto correto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"visão futurista","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"obra de arte artística","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cor amarela","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cor vermelha","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cor azul","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"vício ruim","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"virtude boa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"protestar contra","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"opinar sua opinião","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"desde já antecipadamente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"afirmar com certeza","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"prever o futuro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"lembrar da memória","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"esquecer do passado","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"cortar fora","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"sorrir para fora","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"chorar para dentro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"absolutamente certeza","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"realmente verdadeiro","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"acabou definitivamente","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"absolutamente nulo","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"totalmente oposto","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"colaboração conjunta","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"consenso unânime","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"},{"term":"narrar uma narrativa","kind":"sobreposição de sentido possível","id":"PTBR-EST-002"}],"index":{"$no":{"$final":{"$das":{"$contas":{"entry":0}},"$vai":{"$dar":{"$tudo":{"$certo":{"entry":303}}}},"$do":{"$dia":{"entry":361}}},"$que":{"$diz":{"$respeito":{"entry":8}},"$concerne":{"entry":70},"$tange":{"$a":{"entry":188},"$ao":{"entry":189},"$à":{"entry":190}}},"$tocante":{"$a":{"entry":13}},"$sentido":{"$de":{"entry":62}},"$bojo":{"$de":{"entry":64}},"$âmbito":{"$de":{"entry":69}},"$fundo":{"$do":{"$seu":{"$coração":{"entry":113}}},"$de":{"$seu":{"$coração":{"entry":114}}}},"$decorrer":{"$desta":{"$análise":{"entry":186}}},"$contexto":{"$atual":{"entry":193}},"$momento":{"$menos":{"$esperado":{"$o":{"$amor":{"$aparece":{"entry":812}}}}},"$em":{"$que":{"$menos":{"$esperava":{"entry":946}}}}},"$mundo":{"$globalizado":{"entry":861}}},"$em":{"$última":{"$análise":{"entry":1}},"$um":{"$mundo":{"$cada":{"$vez":{"$mais":{"entry":4}}}},"$país":{"$de":{"$tantas":{"$desigualdades":{"entry":387}}}},"$reino":{"$muito":{"$distante":{"entry":518}}},"$futuro":{"$não":{"$muito":{"$distante":{"entry":784}}}}},"$linhas":{"$gerais":{"entry":7}},"$suma":{"entry":49},"$síntese":{"entry":50},"$conclusão":{"entry":51},"$termos":{"$de":{"entry":63},"$percentuais":{"entry":1159}},"$face":{"$de":{"entry":67}},"$virtude":{"$de":{"entry":71,"$que":{"entry":1162}}},"$que":{"$pese":{"entry":74}},"$tese":{"entry":86},"$tela":{"entry":87},"$pleno":{"$século":{"$xxi":{"entry":196}}},"$sede":{"$de":{"entry":201}},"$fração":{"$de":{"$segundos":{"entry":841}}},"$menos":{"$de":{"$um":{"$segundo":{"entry":842}}}},"$nível":{"$de":{"entry":1042}}},"$ao":{"$longo":{"$do":{"$tempo":{"entry":2}},"$deste":{"$artigo":{"entry":184}},"$desta":{"$pesquisa":{"entry":185}},"$dos":{"$séculos":{"entry":263}},"$da":{"$história":{"entry":891}}},"$mesmo":{"$tempo":{"entry":41}},"$que":{"$tudo":{"$indica":{"entry":92}}},"$final":{"$do":{"$dia":{"entry":362}}},"$decorrer":{"$dos":{"$anos":{"entry":857}}}},"$nos":{"$dias":{"$de":{"$hoje":{"entry":3}}}},"$a":{"$grosso":{"$modo":{"entry":5}},"$título":{"$de":{"entry":68}},"$despeito":{"$de":{"entry":73}},"$priori":{"entry":77},"$posteriori":{"entry":78},"$escolhida":{"entry":241},"$luta":{"$entre":{"$o":{"$bem":{"$e":{"$o":{"$mal":{"entry":248}}}}}},"$continua":{"entry":602}},"$melhor":{"$versão":{"$de":{"$si":{"entry":273}},"$dele":{"entry":274},"$dela":{"entry":275}}},"$vida":{"$é":{"$feita":{"$de":{"$escolhas":{"entry":295}}}},"$me":{"$ensinou":{"entry":569}},"$ainda":{"$ia":{"$lhe":{"$ensinar":{"entry":664}}}},"$deu":{"$uma":{"$virada":{"entry":944}}}},"$jornada":{"$é":{"$o":{"$destino":{"entry":363}}},"$o":{"$transformou":{"entry":684}}},"$realidade":{"$brasileira":{"entry":386},"$veio":{"$à":{"$tona":{"entry":874}}}},"$lua":{"$cheia":{"$iluminava":{"entry":405}}},"$natureza":{"$parecia":{"$cúmplice":{"entry":410}},"$humana":{"$não":{"$muda":{"entry":496}}}},"$experiência":{"$a":{"$transformou":{"entry":443}},"$o":{"$transformou":{"entry":444}}},"$cidade":{"$que":{"$nunca":{"$dorme":{"entry":473}}},"$é":{"$cruel":{"entry":550}},"$escondia":{"$seus":{"$pecados":{"entry":705}}},"$nunca":{"$dorme":{"$e":{"$nem":{"$eu":{"entry":818}}}}}},"$humanidade":{"$nunca":{"$mais":{"$seria":{"$a":{"$mesma":{"entry":478}}}}},"$havia":{"$ido":{"$longe":{"$demais":{"entry":671}}}}},"$tecnologia":{"$havia":{"$avançado":{"$além":{"$da":{"$imaginação":{"entry":480}}}}},"$os":{"$traiu":{"entry":672}}},"$profecia":{"$se":{"$cumpriria":{"entry":484}},"$estava":{"$se":{"$cumprindo":{"entry":741}}},"$dizia":{"$que":{"$um":{"$dia":{"$viria":{"$o":{"$escolhido":{"entry":824}}}}}}}},"$luz":{"$venceu":{"$as":{"$trevas":{"entry":488}}},"$sempre":{"$supera":{"$as":{"$trevas":{"entry":744}}}}},"$memória":{"$é":{"$uma":{"$arma":{"$de":{"$dois":{"$gumes":{"entry":493}}}}},"$seletiva":{"entry":770}}},"$história":{"$se":{"$repete":{"entry":497},"$repetia":{"entry":702}},"$chegava":{"$ao":{"$fim":{"entry":525}}},"$que":{"$o":{"$brasil":{"$precisa":{"$conhecer":{"entry":593}}}}},"$vai":{"$julgar":{"entry":604}}},"$seca":{"$castigava":{"$a":{"$terra":{"entry":526}}},"$matava":{"$tudo":{"$menos":{"$a":{"$esperança":{"entry":746}}}}}},"$pobreza":{"$era":{"$o":{"$destino":{"entry":529}}},"$não":{"$é":{"$destino":{"$mas":{"$parece":{"entry":830}}}}}},"$terra":{"$era":{"$o":{"$único":{"$bem":{"entry":530}}}},"$rachada":{"$guardava":{"$segredos":{"entry":748}}}},"$dor":{"$virou":{"$força":{"entry":535}},"$tinha":{"$nome":{"entry":545}}},"$saudade":{"$tinha":{"$cheiro":{"entry":548}}},"$violência":{"$chegou":{"$perto":{"entry":554}},"$era":{"$o":{"$único":{"$caminho":{"entry":755}}}}},"$época":{"$era":{"$de":{"$incerteza":{"entry":558}}}},"$mulher":{"$à":{"$frente":{"$do":{"$seu":{"$tempo":{"entry":563}}}}}},"$cura":{"$foi":{"$um":{"$processo":{"$longo":{"entry":573}}}}},"$máquina":{"$não":{"$sentia":{"entry":575}}},"$resistência":{"$era":{"$pequena":{"entry":578}}},"$liberdade":{"$era":{"$um":{"$conceito":{"$antigo":{"entry":579}}}}},"$consciência":{"$artificial":{"entry":582}},"$aventura":{"$começou":{"$quando":{"entry":583}}},"$amizade":{"$vence":{"$tudo":{"entry":586}}},"$verdade":{"$que":{"$foi":{"$escondida":{"entry":597}}},"$sempre":{"$vem":{"$à":{"$tona":{"entry":707}}}},"$estava":{"$diante":{"$de":{"$seus":{"$olhos":{"entry":796}}}}}},"$voz":{"$do":{"$povo":{"entry":599}}},"$casa":{"$tinha":{"$vida":{"$própria":{"entry":613}},"$história":{"$própria":{"entry":655}}}},"$energia":{"$estava":{"$diferente":{"entry":621}}},"$espiritualidade":{"$me":{"$guiou":{"entry":624}}},"$startup":{"$que":{"$mudou":{"$o":{"$setor":{"entry":632}}}}},"$química":{"$entre":{"$eles":{"$era":{"$impossível":{"$de":{"$ignorar":{"entry":644}}}}}}},"$distância":{"$entre":{"$eles":{"$cresceu":{"entry":648}}}},"$escuridão":{"$parecia":{"$viva":{"entry":658}},"$antes":{"$do":{"$amanhecer":{"entry":829}}}},"$sombra":{"$seguia":{"$seus":{"$passos":{"entry":659}}}},"$inocência":{"$não":{"$voltaria":{"$mais":{"entry":670}}}},"$inteligência":{"$artificial":{"$tomou":{"$conta":{"entry":677}}}},"$estrada":{"$era":{"$sua":{"$única":{"$certeza":{"entry":679}}}}},"$família":{"$era":{"$onde":{"$o":{"$coração":{"$estava":{"entry":694}}}}}},"$guerra":{"$revelou":{"$quem":{"$eram":{"$de":{"$verdade":{"entry":700}}}}}},"$loucura":{"$era":{"$a":{"$única":{"$saída":{"entry":714}}}}},"$mente":{"$era":{"$um":{"$labirinto":{"$sem":{"$saída":{"entry":719}}}}}},"$migração":{"$era":{"$a":{"$única":{"$saída":{"entry":751}}}}},"$favela":{"$tinha":{"$código":{"$próprio":{"entry":753}}}},"$periferia":{"$produz":{"$arte":{"$que":{"$o":{"$centro":{"$consome":{"entry":760}}}}}}},"$escola":{"$me":{"$ensinou":{"$mais":{"$do":{"$que":{"$qualquer":{"$livro":{"entry":782}}}}}}}},"$mãe":{"$que":{"$deu":{"$tudo":{"$e":{"$não":{"$recebeu":{"$nada":{"entry":809}}}}}}}},"$evidência":{"$mais":{"$óbvia":{"$era":{"$a":{"$mais":{"$difícil":{"$de":{"$ver":{"entry":822}}}}}}}}},"$batalha":{"$final":{"$entre":{"$o":{"$bem":{"$e":{"$o":{"$mal":{"entry":826}}}}}}},"$estava":{"$perdida":{"entry":904}}},"$garganta":{"$fechou":{"entry":869}},"$cabeça":{"$rodava":{"entry":880}},"$brisa":{"$suave":{"entry":909}},"$floresta":{"$densa":{"entry":913}},"$tensão":{"$era":{"$palpável":{"entry":933}}},"$razão":{"$é":{"$porque":{"entry":988}}},"$nível":{"$de":{"entry":1041}}},"$de":{"$certa":{"$forma":{"entry":6}},"$maneira":{"$geral":{"entry":42}},"$fato":{"entry":76},"$plano":{"entry":85},"$repente":{"$um":{"$barulho":{"entry":159}},"$tudo":{"$mudou":{"entry":837}}},"$forma":{"$significativa":{"entry":191}},"$dentro":{"$para":{"$fora":{"entry":377}}}},"$tendo":{"$em":{"$vista":{"entry":9,"$o":{"$exposto":{"entry":895}}},"$conta":{"entry":65}}},"$por":{"$outro":{"$lado":{"entry":10}},"$fim":{"entry":52},"$último":{"entry":53},"$conseguinte":{"entry":57},"$sua":{"$vez":{"entry":75}},"$dentro":{"$dos":{"$bastidores":{"entry":594}}},"$tudo":{"$isso":{"entry":899}}},"$dito":{"$isso":{"entry":11}},"$à":{"$luz":{"$de":{"entry":12}},"$guisa":{"$de":{"entry":200}}},"$sob":{"$essa":{"$perspectiva":{"entry":14}},"$o":{"$manto":{"$da":{"$noite":{"entry":232}}}}},"$o":{"$fato":{"$de":{"$que":{"entry":15}}},"$tempo":{"$parou":{"entry":121,"$naquele":{"$instante":{"entry":546}}},"$parecia":{"$ter":{"$parado":{"entry":122}},"$parar":{"entry":870}},"$estava":{"$se":{"$esgotando":{"entry":156}}},"$cura":{"$tudo":{"entry":300}},"$é":{"$o":{"$melhor":{"$remédio":{"entry":301}}}},"$dirá":{"entry":302},"$pareceu":{"$congelar":{"entry":455}},"$foi":{"$passando":{"entry":520}},"$apaga":{"$mas":{"$não":{"$cura":{"entry":769}}}},"$congelou":{"entry":918}},"$coração":{"$apertou":{"entry":127},"$se":{"$apertou":{"entry":128},"$partiu":{"$em":{"$mil":{"$pedaços":{"entry":509}}}}},"$partido":{"entry":212},"$deu":{"$um":{"$salto":{"entry":421}}},"$disparou":{"$no":{"$peito":{"entry":422}},"entry":847},"$não":{"$mente":{"entry":730}},"$acelerou":{"entry":917}},"$sangue":{"$gelou":{"entry":153},"$chama":{"$mas":{"$nem":{"$sempre":{"$une":{"entry":807}}}}},"$corria":{"entry":901}},"$presente":{"$trabalho":{"entry":183}},"$mundo":{"$jamais":{"$seria":{"$o":{"$mesmo":{"entry":206}}}},"$desabou":{"entry":506},"$adulto":{"$não":{"$entendia":{"entry":584}}},"$era":{"$maior":{"$do":{"$que":{"$pensava":{"entry":667},"$parecia":{"entry":690}}}}},"$que":{"$conheciam":{"$tinha":{"$acabado":{"entry":676}}}},"$estava":{"$prestes":{"$a":{"$mudar":{"$para":{"$sempre":{"entry":698}}}}}},"$é":{"$grande":{"$demais":{"$para":{"$ficar":{"$parado":{"entry":802}}}}}},"$girou":{"entry":872}},"$peso":{"$dos":{"$anos":{"entry":208}},"$do":{"$passado":{"entry":209}},"$da":{"$tradição":{"entry":559}}},"$chão":{"$sumiu":{"$sob":{"$seus":{"$pés":{"entry":211}}}}},"$escolhido":{"entry":240},"$bem":{"$contra":{"$o":{"$mal":{"entry":247}}},"$sempre":{"$vence":{"$o":{"$mal":{"entry":743}}}}},"$destino":{"$quis":{"$assim":{"entry":297},"$que":{"entry":521}},"$havia":{"$sido":{"$traçado":{"entry":483}}},"$bateu":{"$à":{"$porta":{"entry":491}}},"$de":{"$uma":{"$nação":{"entry":561}}},"$reservava":{"$surpresas":{"entry":683}},"$os":{"$havia":{"$unido":{"entry":735}},"$aproximou":{"entry":943}},"$conspirava":{"$para":{"$nos":{"$juntar":{"entry":815}}}}},"$silêncio":{"$que":{"$se":{"$seguiu":{"entry":309}}},"$pesou":{"entry":311},"$da":{"$floresta":{"entry":409}},"$era":{"$ensurdecedor":{"entry":434}},"$foi":{"$sua":{"$resposta":{"entry":472}},"$cumplice":{"entry":603}},"$tinha":{"$som":{"entry":544}},"$é":{"$cumplicidade":{"entry":764}}},"$passado":{"$sempre":{"$volta":{"entry":334}},"$cobra":{"$seu":{"$preço":{"entry":336}}},"$não":{"$morre":{"entry":492},"$passou":{"entry":766}},"$nunca":{"$morreu":{"$completamente":{"entry":701}}},"$a":{"$perseguia":{"$em":{"$cada":{"$canto":{"entry":717}}}}}},"$que":{"$aprendi":{"$foi":{"entry":341}}},"$limite":{"$é":{"$a":{"$sua":{"$mente":{"entry":370}}}}},"$brasileiro":{"$é":{"$resiliente":{"entry":383}}},"$cotidiano":{"$do":{"$brasileiro":{"entry":392}}},"$sol":{"$se":{"$punha":{"$no":{"$horizonte":{"entry":402}}}}},"$horizonte":{"$se":{"$pintou":{"$de":{"$vermelho":{"entry":403}}},"$abria":{"entry":912}},"$chamava":{"entry":680}},"$vento":{"$sussurrava":{"$entre":{"$as":{"$folhas":{"entry":406}}}},"$uivava":{"entry":877}},"$rio":{"$corria":{"$manso":{"entry":408}}},"$pôr":{"$do":{"$sol":{"$pintou":{"$o":{"$céu":{"entry":411}}},"$tingiu":{"$o":{"$céu":{"entry":907}}}}}},"$apartamento":{"$estava":{"$em":{"$silêncio":{"entry":433}}}},"$ancião":{"$sorriu":{"$com":{"$sabedoria":{"entry":468}}}},"$asfalto":{"$molhado":{"entry":475},"$dividia":{"$dois":{"$mundos":{"entry":758}}}},"$cheiro":{"$de":{"$chuva":{"$na":{"$cidade":{"entry":477}}},"$pólvora":{"entry":903}},"$ainda":{"$está":{"$na":{"$memória":{"entry":609}}}}},"$mal":{"$despertou":{"entry":487}},"$equilíbrio":{"$foi":{"$restaurado":{"entry":489}}},"$inevitável":{"$havia":{"$chegado":{"entry":490}}},"$homem":{"$é":{"$o":{"$lobo":{"$do":{"$homem":{"entry":495}}}}}},"$círculo":{"$se":{"$fechou":{"entry":524}}},"$sertão":{"$chamava":{"entry":527},"$é":{"$duro":{"$mas":{"$é":{"$belo":{"entry":745}}}}}},"$povo":{"$sofria":{"$em":{"$silêncio":{"entry":528}}},"$nas":{"$ruas":{"entry":598}},"$do":{"$interior":{"$era":{"$simples":{"$mas":{"$sábio":{"entry":749}}}}}}},"$latifúndio":{"$oprimia":{"entry":531}},"$suspeito":{"$tinha":{"$coartada":{"entry":538}}},"$crime":{"$perfeito":{"$não":{"$existe":{"entry":540}}},"$que":{"$virou":{"$símbolo":{"entry":592}}},"$não":{"$compensa":{"$mas":{"$compensa":{"$se":{"$não":{"$for":{"$pego":{"entry":820}}}}}}}}},"$detetive":{"$farejou":{"$a":{"$verdade":{"entry":541}}}},"$culpado":{"$sempre":{"$comete":{"$um":{"$erro":{"entry":543}}}}},"$amor":{"$tinha":{"$sabor":{"entry":549}},"$mudou":{"$tudo":{"entry":691}},"$próprio":{"$era":{"$a":{"$chave":{"$de":{"$tudo":{"entry":723}}}}}},"$era":{"$maior":{"$que":{"$tudo":{"entry":729}}}}},"$trânsito":{"$mata":{"$a":{"$alma":{"entry":551}}}},"$celular":{"$virou":{"$parede":{"entry":553}}},"$condomínio":{"$afastou":{"$a":{"$rua":{"entry":555}}}},"$herói":{"$do":{"$seu":{"$tempo":{"entry":562}}},"$era":{"$o":{"$menos":{"$esperado":{"entry":653}},"$escolhido":{"entry":737}}}},"$futuro":{"$era":{"$cinzento":{"entry":574}}},"$sistema":{"$controlava":{"$tudo":{"entry":577}},"$nunca":{"$deu":{"$chance":{"entry":756}}},"$foi":{"$feito":{"$para":{"$esmagar":{"$quem":{"$está":{"$embaixo":{"entry":832}}}}}}}},"$governo":{"$sabia":{"$tudo":{"entry":580}}},"$segredo":{"$que":{"$mudou":{"$tudo":{"entry":587}}}},"$caso":{"$que":{"$chocou":{"$o":{"$país":{"entry":590}}}}},"$dia":{"$que":{"$mudou":{"$tudo":{"entry":596}}}},"$país":{"$está":{"$em":{"$chamas":{"entry":600}}}},"$barulho":{"$vinha":{"$de":{"$baixo":{"entry":616}}}},"$espelho":{"$mostrou":{"$o":{"$que":{"$não":{"$devia":{"entry":618}}}},"$algo":{"$diferente":{"entry":660}}}},"$universo":{"$conspirou":{"entry":620},"$me":{"$mandou":{"$um":{"$sinal":{"entry":625}}}},"$conspirava":{"$a":{"$favor":{"$deles":{"entry":736}}}}},"$empreendedor":{"$resiliente":{"entry":635}},"$mindset":{"$do":{"$sucesso":{"entry":639}}},"$vilão":{"$tinha":{"$uma":{"$razão":{"$para":{"$ser":{"$assim":{"entry":652}}}}}}},"$pesadelo":{"$era":{"$real":{"$demais":{"entry":661}}}},"$último":{"$bastião":{"$da":{"$civilização":{"entry":673}}}},"$inimigo":{"$estava":{"$dentro":{"$dela":{"$o":{"$tempo":{"$todo":{"entry":713}}}}}}},"$nordestino":{"$era":{"$resistente":{"entry":747}}},"$coronel":{"$mandava":{"$e":{"$o":{"$povo":{"$obedecia":{"entry":750}}}}}},"$portal":{"$se":{"$abriu":{"$diante":{"$de":{"$nós":{"entry":788}}}}}},"$assassino":{"$ainda":{"$está":{"$solto":{"entry":792}}}},"$relógio":{"$estava":{"$contando":{"entry":795}}},"$caminho":{"$era":{"$mais":{"$importante":{"$que":{"$o":{"$destino":{"entry":800}}}}}}},"$sacrifício":{"$do":{"$herói":{"$redime":{"$todos":{"entry":827}}}}},"$poder":{"$corrompe":{"$mas":{"$o":{"$poder":{"$absoluto":{"$corrompe":{"$absolutamente":{"entry":828}}}}}}}},"$sonho":{"$americano":{"$tem":{"$endereço":{"$de":{"$rico":{"entry":835}}}}}},"$pior":{"$estava":{"$por":{"$vir":{"entry":867}}}},"$mar":{"$revolto":{"entry":910}},"$ar":{"$estava":{"$carregado":{"entry":934}}},"$impossível":{"$aconteceu":{"entry":947}},"$fim":{"$era":{"$apenas":{"$o":{"$começo":{"entry":950}}}}},"$autor":{"$acima":{"$citado":{"entry":1165}}},"$texto":{"$em":{"$questão":{"entry":1166}}}},"$dado":{"$que":{"entry":16}},"$haja":{"$vista":{"entry":17,"$que":{"entry":1163}}},"$conclui-se":{"$que":{"entry":18}},"$é":{"$de":{"$suma":{"$importância":{"entry":19}}},"$importante":{"$ressaltar":{"entry":26},"$destacar":{"entry":27},"$salientar":{"entry":28},"$frisar":{"entry":59}},"$sabido":{"$que":{"entry":29}},"$notório":{"$que":{"entry":30}},"$consenso":{"$que":{"entry":31}},"$fato":{"$que":{"entry":32}},"$mister":{"entry":95},"$imperioso":{"entry":96},"$imprescindível":{"$frisar":{"entry":97}},"$necessário":{"$que":{"$a":{"$sociedade":{"entry":254}}}},"$dever":{"$do":{"$estado":{"entry":256}}},"$fundamental":{"$que":{"entry":259}},"$primordial":{"$que":{"entry":260}},"$essencial":{"$que":{"$se":{"entry":261}}},"$o":{"$que":{"$é":{"entry":307}}},"$mais":{"$complexo":{"$do":{"$que":{"$parece":{"entry":389}}}}},"$uma":{"$longa":{"$história":{"entry":466}}},"$preciso":{"$lembrar":{"entry":606}}},"$vale":{"$ressaltar":{"entry":20},"$destacar":{"entry":21,"$que":{"entry":892}}},"$cabe":{"$destacar":{"entry":22},"$ressaltar":{"entry":23},"$salientar":{"$que":{"entry":893}}},"$nesse":{"$contexto":{"entry":24},"$sentido":{"entry":56}},"$sem":{"$sombra":{"$de":{"$dúvida":{"entry":25}}},"$perceber":{"$o":{"$tempo":{"$passar":{"entry":123}}}},"$pensar":{"$duas":{"$vezes":{"entry":843}}}},"$diante":{"$do":{"$exposto":{"entry":33}},"$disso":{"entry":34}},"$sendo":{"$assim":{"entry":35}},"$dessa":{"$forma":{"entry":36}},"$desse":{"$modo":{"entry":37}},"$portanto":{"$fica":{"$evidente":{"entry":38}},"$conclui-se":{"entry":900}},"$fica":{"$evidente":{"$que":{"entry":39}}},"$cada":{"$vez":{"$mais":{"entry":40}},"$dia":{"$é":{"$uma":{"$nova":{"$oportunidade":{"entry":367}}}}},"$segundo":{"$contava":{"entry":456}},"$cidade":{"$era":{"$um":{"$novo":{"$começo":{"entry":681}}}}},"$geração":{"$paga":{"$o":{"$preço":{"entry":762}}}},"$lugar":{"$guardava":{"$um":{"$segredo":{"entry":801}}}}},"$como":{"$já":{"$dito":{"entry":43}},"$mencionado":{"entry":45},"$sabemos":{"entry":98},"$é":{"$sabido":{"entry":99}},"$se":{"$fosse":{"$a":{"$última":{"$vez":{"entry":158}}},"$um":{"$sonho":{"entry":942}}},"$tivesse":{"$acontecido":{"$ontem":{"entry":354}}}},"$todos":{"$sabemos":{"entry":390}},"$foi":{"$dito":{"$acima":{"entry":897}}}},"$conforme":{"$mencionado":{"entry":44,"$anteriormente":{"entry":896}},"$dito":{"entry":46},"$descrito":{"$acima":{"entry":1164}}},"$nada":{"$mais":{"$nada":{"$menos":{"entry":47}},"$seria":{"$como":{"$antes":{"entry":205}}}},"$é":{"$o":{"$que":{"$parece":{"entry":793}}}}},"$isso":{"$posto":{"entry":48},"$não":{"$é":{"$o":{"$fim":{"entry":502}}}}},"$desta":{"$forma":{"entry":54},"$vez":{"$seria":{"$diferente":{"entry":428}}}},"$neste":{"$sentido":{"entry":55},"$contexto":{"entry":894}},"$assim":{"$sendo":{"entry":58}},"$mister":{"$se":{"$faz":{"entry":60}}},"$faz-se":{"$necessário":{"entry":61},"$urgente":{"$que":{"entry":255}}},"$levando":{"$em":{"$consideração":{"entry":66}}},"$para":{"$todos":{"$os":{"$efeitos":{"entry":72}}},"$que":{"$isso":{"$seja":{"$possível":{"entry":257}}},"$tal":{"$seja":{"$possível":{"entry":258}}}},"$efeitos":{"$práticos":{"entry":1160}}},"$grosso":{"$modo":{"entry":79}},"$ipso":{"$facto":{"entry":80}},"$ab":{"$initio":{"entry":81}},"$sine":{"$qua":{"$non":{"entry":82}}},"$stricto":{"$sensu":{"entry":83}},"$lato":{"$sensu":{"entry":84}},"$tem-se":{"$que":{"entry":88}},"$impõe-se":{"$que":{"entry":89}},"$depreende-se":{"$que":{"entry":90}},"$infere-se":{"$que":{"entry":91}},"$tudo":{"$leva":{"$a":{"$crer":{"entry":93}}},"$havia":{"$mudado":{"entry":204}},"$aconteceu":{"$muito":{"$rápido":{"entry":285}}},"$acontece":{"$por":{"$uma":{"$razão":{"entry":296}}}},"$tem":{"$um":{"$motivo":{"entry":298},"$propósito":{"$maior":{"entry":627}}}},"$vai":{"$passar":{"entry":305}},"$que":{"$você":{"$precisa":{"$saber":{"$é":{"$que":{"entry":460}}}}}},"$ia":{"$bem":{"$até":{"$que":{"entry":777}}}},"$o":{"$que":{"$faço":{"$agora":{"$pode":{"$ser":{"$usado":{"$contra":{"$mim":{"entry":791}}}}}}}}},"$ficou":{"$nebuloso":{"entry":920}},"$mudou":{"$em":{"$um":{"$instante":{"entry":945}}}}},"$não":{"$é":{"$por":{"$acaso":{"$que":{"entry":94}}},"$simples":{"$assim":{"entry":388}},"$novidade":{"$para":{"$ninguém":{"entry":391}}},"$o":{"$que":{"$parece":{"entry":459}}}},"$podemos":{"$negar":{"$que":{"entry":101}},"$deixar":{"$esquecer":{"entry":605}}},"$era":{"$como":{"$os":{"$outros":{"entry":115,"$garotos":{"entry":413}}},"$as":{"$outras":{"$garotas":{"entry":412}}}},"$mais":{"$o":{"$mesmo":{"entry":202,"$após":{"$aquilo":{"entry":446}}}},"$a":{"$mesma":{"$pessoa":{"entry":666}}}},"$de":{"$surpreender":{"entry":318}},"$o":{"$tipo":{"$dele":{"entry":424},"$dela":{"entry":425}},"$momento":{"$certo":{"$mas":{"$o":{"$certo":{"$nunca":{"$chega":{"entry":817}}}}}}}},"$coincidência":{"entry":866}},"$havia":{"$palavras":{"$para":{"$descrever":{"entry":124}}},"$como":{"$descrever":{"entry":125},"$escapar":{"entry":332}},"$tempo":{"$a":{"$perder":{"entry":287}}},"$saída":{"entry":331},"$para":{"$onde":{"$correr":{"entry":333}}},"$retorno":{"$possível":{"entry":789}}},"$sabia":{"$que":{"$era":{"$a":{"$última":{"$vez":{"entry":157}}}}}},"$conseguia":{"$tirar":{"$os":{"$olhos":{"$dela":{"entry":167},"$dele":{"entry":168}}},"$você":{"$da":{"$cabeça":{"entry":850}}}},"$parar":{"$de":{"$pensar":{"$nela":{"entry":169},"$nele":{"entry":170}},"$sorrir":{"entry":420}}},"$apagar":{"$aquela":{"$imagem":{"$da":{"$cabeça":{"entry":440}}}}},"$distinguir":{"$o":{"$real":{"$do":{"$imaginário":{"entry":715}}}}},"$pensar":{"$direito":{"entry":879}},"$respirar":{"entry":919},"$acreditar":{"entry":941}},"$obstante":{"$isso":{"entry":187}},"$tinha":{"$tempo":{"$a":{"$perder":{"entry":288}}}},"$foi":{"$surpresa":{"$para":{"$ninguém":{"entry":319}}}},"$reconhecia":{"$mais":{"$a":{"$pessoa":{"$que":{"$eu":{"$era":{"entry":348}}}}}}},"$me":{"$reconhecia":{"$mais":{"$no":{"$espelho":{"entry":349}}}}},"$desista":{"$dos":{"$seus":{"$sonhos":{"entry":364}}}},"$olhou":{"$para":{"$trás":{"entry":396}}},"$posso":{"$explicar":{"$agora":{"entry":463}}},"$temos":{"$tempo":{"$para":{"$isso":{"entry":464}}}},"$se":{"$entregou":{"entry":532}},"$olhei":{"$para":{"$trás":{"entry":617}}},"$vai":{"$ser":{"$diferente":{"$desta":{"$vez":{"entry":763}}}}}},"$todos":{"$sabemos":{"entry":100},"$merecem":{"$ser":{"$felizes":{"entry":452}}},"$têm":{"$algo":{"$a":{"$esconder":{"entry":819}}}}},"$olhos":{"$cor":{"$de":{"$mel":{"entry":102}}},"$verdes":{"$como":{"entry":103}},"$que":{"$brilhavam":{"entry":149},"$faiscavam":{"entry":150},"$relampejavam":{"entry":151}},"$enchidos":{"$de":{"$lágrimas":{"entry":161}}},"$marejaram":{"entry":220},"$marejados":{"entry":221},"$rasos":{"$d'água":{"entry":222}}},"$coração":{"$acelerou":{"entry":104},"$disparou":{"entry":105},"$em":{"$pedaços":{"entry":213}},"$aos":{"$cacos":{"entry":214}}},"$sentiu":{"$um":{"$frio":{"$na":{"$barriga":{"entry":106}}},"$nó":{"$na":{"$garganta":{"entry":107}}},"$arrepio":{"$percorrer":{"$a":{"$espinha":{"entry":454}}}}},"$o":{"$coração":{"$apertar":{"entry":126}},"$peso":{"$do":{"$mundo":{"entry":207}}},"$chão":{"$ceder":{"$sob":{"$seus":{"$pés":{"entry":505}}}}}},"$borboletas":{"$no":{"$estômago":{"entry":423}}},"$que":{"$não":{"$estava":{"$sozinha":{"entry":936}}}},"$na":{"$pele":{"$e":{"$no":{"$corpo":{"entry":1232}}}}}},"$engoliu":{"$em":{"$seco":{"entry":108}},"$a":{"$dor":{"$em":{"$silêncio":{"entry":398}}}}},"$mal":{"$conseguia":{"$respirar":{"entry":109}}},"$soltou":{"$uma":{"$lágrima":{"entry":110}},"$um":{"$suspiro":{"$de":{"$alívio":{"entry":313}}}}},"$uma":{"$lágrima":{"$escorreu":{"entry":111}},"$onda":{"$de":{"entry":132}},"$voz":{"$dentro":{"$dela":{"entry":215},"$dele":{"entry":216}},"$interior":{"entry":217}},"$longa":{"$jornada":{"entry":320},"$e":{"$difícil":{"$jornada":{"entry":321}}}},"$jornada":{"$sem":{"$volta":{"entry":322}}},"$luz":{"$estranha":{"$brilhava":{"$em":{"$seus":{"$olhos":{"entry":471}}}}},"$no":{"$fim":{"$do":{"$túnel":{"entry":513}}}}},"$nova":{"$era":{"$havia":{"$começado":{"entry":479}}}},"$viagem":{"$que":{"$mudaria":{"$minha":{"$vida":{"$para":{"$sempre":{"entry":798}}}}}}},"$virada":{"$na":{"$última":{"$página":{"$do":{"$destino":{"entry":816}}}}}}},"$silêncio":{"$foi":{"$ensurdecedor":{"entry":112}},"$mudo":{"entry":1081},"$absoluto":{"$e":{"$total":{"entry":1228}}}},"$era":{"$diferente":{"$de":{"$todos":{"entry":116}},"$dos":{"$outros":{"$da":{"$sua":{"$idade":{"entry":687}}}}},"$das":{"$outras":{"entry":887}}},"$tarde":{"$demais":{"entry":237}},"$agora":{"$ou":{"$nunca":{"entry":289}}},"$a":{"$última":{"$chance":{"entry":290}}},"$apenas":{"$o":{"$começo":{"entry":315}}},"$forte":{"$por":{"$fora":{"$mas":{"$por":{"$dentro":{"entry":400}}}}}},"$uma":{"$vez":{"entry":515},"$princesa":{"$diferente":{"$das":{"$outras":{"entry":650}}}},"$época":{"$de":{"$grandes":{"$transformações":{"entry":697}}}},"$noite":{"$escura":{"$e":{"$tempestuosa":{"entry":876}}}}},"$jovem":{"$demais":{"$para":{"$entender":{"entry":663}}}},"$mais":{"$simples":{"$do":{"$que":{"$parecia":{"$no":{"$começo":{"entry":710}}}}}},"$fundo":{"$do":{"$que":{"$imaginava":{"entry":797}}}}},"$um":{"$dia":{"$como":{"$outro":{"$qualquer":{"entry":776}}}}},"$impossível":{"$não":{"$amar":{"entry":922}}}},"$nunca":{"$havia":{"$sentido":{"entry":117},"$conhecido":{"$alguém":{"$assim":{"entry":416}}}},"$tinha":{"$sentido":{"$aquilo":{"entry":118},"$isso":{"$antes":{"entry":888}}}},"$mais":{"$foi":{"$o":{"$mesmo":{"entry":203}}}},"$esquecerei":{"$aquele":{"$dia":{"entry":355}}},"$mostrava":{"$fraqueza":{"entry":401}},"$se":{"$sentira":{"$tão":{"$vivo":{"entry":417}}},"$encaixou":{"$em":{"$lugar":{"$nenhum":{"entry":688}}}}},"$desistiu":{"entry":537},"$imaginei":{"$que":{"$um":{"$dia":{"entry":778}},"entry":940}},"$desista":{"$dos":{"$seus":{"$sonhos":{"entry":853}}}},"$jamais":{"entry":1083}},"$algo":{"$que":{"$nunca":{"$sentira":{"entry":119}},"$jamais":{"$sentira":{"entry":120}}},"$estava":{"$errado":{"entry":228,"$mas":{"$ela":{"$não":{"$sabia":{"$o":{"$quê":{"entry":657}}}}}}},"$fora":{"$do":{"$lugar":{"entry":864}}}},"$nele":{"$não":{"$batia":{"entry":324}},"$a":{"$atraía":{"entry":889}}},"$nela":{"$não":{"$batia":{"entry":325}}},"$não":{"$estava":{"$certo":{"entry":614}}}},"$fez":{"$o":{"$coração":{"$acelerar":{"entry":129}}},"$seu":{"$coração":{"$bater":{"entry":130}}},"$de":{"$tudo":{"$para":{"$não":{"$chorar":{"entry":218}}}}},"$as":{"$pazes":{"$com":{"$o":{"$passado":{"entry":728}}}}}},"$seu":{"$coração":{"$bateu":{"$mais":{"$forte":{"entry":131}}}},"$destino":{"$era":{"entry":246}},"$sorriso":{"$iluminava":{"$tudo":{"entry":846}}}},"$oleada":{"$de":{"$calor":{"entry":133}}},"$onda":{"$de":{"$calor":{"$percorreu":{"entry":134}}}},"$arrepios":{"$percorreram":{"entry":135}},"$um":{"$arrepio":{"$percorreu":{"entry":136}},"$amor":{"$proibido":{"entry":643}},"$erro":{"$que":{"$mudou":{"$tudo":{"entry":669}}}},"$deslize":{"$e":{"$tudo":{"$desmorona":{"entry":821}}}},"$frio":{"$na":{"$barriga":{"entry":848}}},"$pressentimento":{"$ruim":{"entry":865}},"$silêncio":{"$sepulcral":{"entry":871}}},"$teve":{"$arrepios":{"entry":137}},"$ela":{"$sorriu":{"$de":{"$canto":{"$de":{"$boca":{"entry":138}}}}},"$era":{"$linda":{"$demais":{"entry":181}},"$a":{"$prometida":{"entry":242}},"$diferente":{"$de":{"$todas":{"entry":928}}}},"$sabia":{"$mais":{"$do":{"$que":{"$aparentava":{"entry":329}}}},"$que":{"$estava":{"$apaixonada":{"entry":649}}}},"$tinha":{"$um":{"$segredo":{"entry":337}}},"$o":{"$fez":{"$se":{"$sentir":{"$especial":{"entry":419}}}}},"$resistiu":{"$mas":{"$cedeu":{"entry":642}}},"$nunca":{"$tinha":{"$sentido":{"$isso":{"$antes":{"entry":646}}}}},"$não":{"$deveria":{"$ter":{"$aberto":{"$aquela":{"$porta":{"entry":662}}}}}}},"$sorriu":{"$de":{"$canto":{"entry":139}}},"$sorrio":{"$levemente":{"entry":140}},"$sua":{"$voz":{"$era":{"$suave":{"$como":{"$mel":{"entry":141}}}}},"$hora":{"$havia":{"$chegado":{"entry":738}}}},"$voz":{"$suave":{"$como":{"$mel":{"entry":142}}},"$aveludada":{"entry":883},"$e":{"$som":{"$da":{"$voz":{"entry":1227}}}}},"$seus":{"$lábios":{"$macios":{"entry":143}},"$olhos":{"$diziam":{"$o":{"$contrário":{"entry":326}}},"$se":{"$encontraram":{"entry":645}},"$como":{"$estrelas":{"entry":845}}},"$pensamentos":{"$corriam":{"$a":{"$mil":{"entry":878}}}}},"$lábios":{"$carnudos":{"entry":144},"$perfeitos":{"entry":145}},"$cabelos":{"$esvoaçantes":{"entry":146},"$ao":{"$vento":{"entry":147}},"$negros":{"$como":{"$a":{"$noite":{"entry":148}}}},"$cor":{"$de":{"$ébano":{"entry":881}}}},"$sangue":{"$gelou":{"$nas":{"$veias":{"entry":152}}}},"$segurou":{"$a":{"$respiração":{"entry":154}},"$as":{"$lágrimas":{"entry":162}}},"$prendeu":{"$a":{"$respiração":{"entry":155}}},"$os":{"$olhos":{"$se":{"$encheram":{"$de":{"$lágrimas":{"entry":160}}}},"$não":{"$mentem":{"entry":327}},"$nunca":{"$mentem":{"entry":328}},"$do":{"$velho":{"$brilharam":{"entry":467}}},"$seguiam":{"$todos":{"$os":{"$movimentos":{"entry":619}}}}},"$humanos":{"$haviam":{"$ido":{"$longe":{"$demais":{"entry":481}}}},"$perderam":{"$a":{"$essência":{"entry":576}}}},"$anos":{"$passaram":{"entry":519},"$se":{"$foram":{"$sem":{"$deixar":{"$rastro":{"entry":547}}}}}},"$ventos":{"$da":{"$mudança":{"$sopravam":{"entry":557}}}},"$grandes":{"$homens":{"$fazem":{"$a":{"$história":{"entry":564}}}}},"$dados":{"$não":{"$mentiam":{"entry":581}}},"$robôs":{"$haviam":{"$assumido":{"$o":{"$controle":{"entry":678}}}}},"$inocentes":{"$pagavam":{"$pelos":{"$crimes":{"$dos":{"$culpados":{"entry":711}}}}}},"$gritos":{"$nunca":{"$paravam":{"entry":718}}},"$pesadelos":{"$eram":{"$mais":{"$reais":{"$que":{"$a":{"$vida":{"entry":720}}}}}}},"$limites":{"$estão":{"$na":{"$mente":{"entry":854}}}}},"$conteve":{"$as":{"$lágrimas":{"entry":163}}},"$amor":{"$à":{"$primeira":{"$vista":{"entry":164}}},"$e":{"$paixão":{"$ardente":{"entry":1233}}},"$que":{"$amo":{"entry":1350}}},"$almas":{"$gêmeas":{"entry":165}},"$destinados":{"$a":{"$se":{"$encontrar":{"entry":166}}}},"$noite":{"$estrelada":{"entry":171},"$de":{"$lua":{"$cheia":{"entry":172}}},"$escura":{"$e":{"$sombria":{"entry":1240}}}},"$vento":{"$uivava":{"entry":173},"$gelado":{"entry":174},"$suave":{"$e":{"$leve":{"entry":1243}}}},"$correu":{"$para":{"$seus":{"$braços":{"entry":175}}},"$como":{"$se":{"$a":{"$vida":{"$dependesse":{"$disso":{"entry":457}}}}}}},"$jogou-se":{"$em":{"$seus":{"$braços":{"entry":176}}}},"$sentiu-se":{"$flutuar":{"entry":177}},"$perdeu-se":{"$em":{"$seus":{"$olhos":{"entry":178}}}},"$mergulhou":{"$em":{"$seus":{"$olhos":{"entry":179}}}},"$afogou-se":{"$em":{"$seus":{"$olhos":{"entry":180}}}},"$ele":{"$era":{"$lindo":{"$demais":{"entry":182}},"$o":{"$prometido":{"entry":243},"$escolhido":{"entry":787}},"$diferente":{"$de":{"$todos":{"$os":{"$outros":{"entry":647}}}}}},"$sabia":{"$mais":{"$do":{"$que":{"$parecia":{"entry":330}}}}},"$guardava":{"$um":{"$segredo":{"entry":338}}},"$a":{"$fez":{"$sentir":{"$especial":{"entry":418}}}},"$não":{"$era":{"$para":{"$ela":{"entry":641}},"$o":{"$tipo":{"$de":{"$pessoa":{"$que":{"$eu":{"$imaginava":{"entry":813}}}}}}}}},"$tinha":{"$algo":{"$especial":{"entry":929}}}},"$torna-se":{"$mister":{"entry":192}},"$imprescindível":{"$mencionar":{"entry":194}},"$desde":{"$tempos":{"$imemoriais":{"entry":195}},"$os":{"$primórdios":{"entry":197,"$da":{"$humanidade":{"entry":858}}},"$tempos":{"$mais":{"$remotos":{"entry":859}}}},"$que":{"$o":{"$mundo":{"$é":{"$mundo":{"entry":517}}}}},"$sempre":{"entry":1328},"$já":{"$antecipadamente":{"entry":1431}}},"$tecido":{"$social":{"entry":198}},"$na":{"$esteira":{"$de":{"entry":199}},"$calada":{"$da":{"$noite":{"entry":231}}},"$terra":{"$do":{"$carnaval":{"entry":384}}},"$sociedade":{"$atual":{"entry":860}},"$era":{"$digital":{"entry":862}},"$atual":{"$conjuntura":{"entry":1158}}},"$foi":{"$como":{"$se":{"$o":{"$chão":{"$sumisse":{"entry":210}}}}},"$mais":{"$forte":{"$que":{"$ela":{"entry":292},"$ele":{"entry":293},"$tudo":{"entry":534}},"$do":{"$que":{"$ela":{"entry":294}}}}},"$a":{"$pior":{"$fase":{"$da":{"$minha":{"$vida":{"entry":346}}}}},"$vontade":{"$de":{"$deus":{"entry":626}}}},"$o":{"$período":{"$mais":{"$difícil":{"entry":347}}}},"$naquele":{"$momento":{"$que":{"$tudo":{"$mudou":{"entry":357}}}}},"$aí":{"$que":{"$minha":{"$vida":{"$mudou":{"entry":358}}}}},"$amor":{"$à":{"$primeira":{"$vista":{"entry":732}}}},"$então":{"$que":{"$tudo":{"$mudou":{"entry":779}},"entry":836}}},"$lutou":{"$para":{"$não":{"$chorar":{"entry":219}}},"$até":{"$o":{"$fim":{"entry":905}}}},"$respirou":{"$fundo":{"entry":223},"$aliviado":{"entry":312}},"$tomou":{"$um":{"$fôlego":{"entry":224}}},"$coletou":{"$os":{"$pensamentos":{"entry":225}}},"$estava":{"$sendo":{"$observado":{"entry":226}},"$destinada":{"$a":{"entry":244}},"$destinado":{"$a":{"entry":245}},"$perdida":{"$em":{"$si":{"$mesma":{"entry":722}}}}},"$tinha":{"$a":{"$sensação":{"$de":{"$ser":{"$seguido":{"entry":227}}}}},"$um":{"$dom":{"$especial":{"entry":486}}},"$todo":{"$o":{"$futuro":{"$pela":{"$frente":{"entry":783}}}}},"$tudo":{"$planejado":{"entry":937}}},"$alguma":{"$coisa":{"$estava":{"$errada":{"entry":229}}}},"$presentiu":{"$o":{"$perigo":{"entry":230}}},"$coberto":{"$pela":{"$escuridão":{"entry":233}}},"$ninguém":{"$ouviria":{"$seu":{"$grito":{"entry":234}}},"$poderia":{"$ouvi-la":{"entry":235},"$imaginar":{"$o":{"$que":{"$estava":{"$por":{"$vir":{"entry":786}}}}}}},"$escapa":{"$do":{"$passado":{"entry":335}},"$de":{"$si":{"$mesmo":{"entry":494}}}},"$se":{"$olha":{"$mais":{"entry":552}}},"$escapou":{"$ileso":{"entry":601}},"$acreditou":{"$em":{"$mim":{"$no":{"$começo":{"entry":611}}}}},"$sabia":{"$o":{"$que":{"$havia":{"$causado":{"entry":675}}}}}},"$gritou":{"$mas":{"$ninguém":{"$ouviu":{"entry":236}}}},"$já":{"$era":{"$tarde":{"$demais":{"entry":238}}}},"$quando":{"$percebeu":{"$já":{"$era":{"$tarde":{"entry":239}}}},"$os":{"$olhares":{"$se":{"$cruzam":{"$tudo":{"$muda":{"entry":731}}}}}},"$olho":{"$para":{"$trás":{"$só":{"$consigo":{"$ver":{"entry":775}}}}}}},"$forças":{"$do":{"$mal":{"entry":249}},"$além":{"$da":{"$compreensão":{"$humana":{"entry":790}}}}},"$magia":{"$antiga":{"entry":250}},"$poder":{"$ancestral":{"entry":251}},"$segredo":{"$antigo":{"entry":252}},"$saber":{"$ancestral":{"entry":253}},"$olhando":{"$pelo":{"$retrovisor":{"$da":{"$história":{"entry":262}}}}},"$disse":{"$com":{"$um":{"$sorriso":{"entry":264}}},"$ela":{"$com":{"$um":{"$sorriso":{"entry":265}}}},"$ele":{"$sorrindo":{"entry":266}}},"$respondeu":{"$sem":{"$olhar":{"entry":267},"$olhá-la":{"entry":268}},"$virando":{"$o":{"$rosto":{"entry":269}}}},"$encontrar":{"$a":{"$si":{"$mesmo":{"entry":270},"$mesma":{"entry":271}}}},"$se":{"$encontrar":{"$de":{"$verdade":{"entry":272}}},"$aceitar":{"$de":{"$verdade":{"entry":278}}},"$desafiar":{"$a":{"$cada":{"$dia":{"entry":360}}}},"$não":{"$você":{"$quem":{"entry":374}}},"$sentiu":{"$completo":{"$pela":{"$primeira":{"$vez":{"entry":450}}}}}},"$aprender":{"$a":{"$se":{"$amar":{"entry":276},"$aceitar":{"entry":277}}}},"$dar":{"$a":{"$volta":{"$por":{"$cima":{"entry":279}}}}},"$levantar":{"$a":{"$cabeça":{"entry":280}}},"$erguer":{"$a":{"$cabeça":{"entry":281}}},"$recomeçar":{"$do":{"$zero":{"entry":282}}},"$começar":{"$do":{"$zero":{"entry":283}},"$tudo":{"$de":{"$novo":{"entry":284}}},"$de":{"$início":{"entry":1386}}},"$aconteceu":{"$muito":{"$depressa":{"entry":286}}},"$seria":{"$a":{"$última":{"$oportunidade":{"entry":291}}},"$apenas":{"$o":{"$início":{"entry":316}}}},"$as":{"$coisas":{"$acontecem":{"$quando":{"$devem":{"$acontecer":{"entry":299}}}}},"$estrelas":{"$cintilavam":{"$no":{"$céu":{"entry":404}}},"$brilhavam":{"entry":908}},"$folhas":{"$tremiam":{"$ao":{"$vento":{"entry":407}}}},"$rugas":{"$do":{"$rosto":{"$contavam":{"$histórias":{"entry":469}}}}},"$luzes":{"$da":{"$cidade":{"entry":474}}},"$peças":{"$se":{"$encaixaram":{"entry":512}},"$do":{"$quebra-cabeça":{"entry":542}}},"$páginas":{"$da":{"$história":{"entry":556}}},"$correntes":{"$do":{"$passado":{"$prendiam":{"entry":560}}}},"$sombras":{"$se":{"$moviam":{"entry":615}}},"$paredes":{"$guardavam":{"$segredos":{"entry":656}}},"$ruas":{"$contavam":{"$histórias":{"entry":706}}},"$minas":{"$sofridas":{"$formavam":{"$o":{"$caráter":{"entry":752}}}}},"$palavras":{"$não":{"$saíam":{"entry":931}}}},"$vai":{"$ficar":{"$tudo":{"$bem":{"entry":304}}}},"$mais":{"$fácil":{"$falar":{"$do":{"$que":{"$fazer":{"entry":306}}}}}},"$faz":{"$parte":{"$da":{"$vida":{"entry":308}}}},"$seguiu-se":{"$um":{"$silêncio":{"entry":310}}},"$aliviado":{"$suspirou":{"entry":314}},"$ainda":{"$havia":{"$muito":{"$pela":{"$frente":{"entry":317}}}}},"$havia":{"$algo":{"$errado":{"$naquele":{"$sorriso":{"entry":323}},"entry":863},"$diferente":{"$nele":{"entry":414},"$nela":{"entry":415}}},"$lido":{"$aquela":{"$mensagem":{"$mil":{"$vezes":{"entry":439}}}}},"$tristeza":{"$nos":{"$olhos":{"$dele":{"entry":470}}}},"$sido":{"$escolhido":{"entry":485}}},"$carregava":{"$um":{"$segredo":{"entry":339}},"$o":{"$peso":{"$sozinho":{"entry":399}}}},"$aprendi":{"$que":{"entry":340,"$a":{"$vida":{"$não":{"$é":{"$justa":{"entry":780}}}}}},"$com":{"$a":{"$dor":{"entry":565}}},"$cedo":{"$que":{"$o":{"$mundo":{"$não":{"$era":{"$justo":{"entry":773}}}}}}}},"$essa":{"$experiência":{"$me":{"$ensinou":{"$que":{"entry":342}},"$transformou":{"entry":567}}}},"$hoje":{"$sou":{"$uma":{"$pessoa":{"$diferente":{"entry":343}}},"$outra":{"$pessoa":{"entry":344}},"$grato":{"$por":{"$tudo":{"entry":568}}}}},"$mudei":{"$completamente":{"entry":345}},"$saí":{"$mais":{"$forte":{"entry":350,"$dessa":{"$experiência":{"entry":351}}}},"$fortalecido":{"entry":352},"$da":{"$zona":{"$de":{"$conforto":{"entry":636}}}},"$sem":{"$saber":{"$quando":{"$voltaria":{"entry":803}}}}},"$lembro":{"$como":{"$se":{"$fosse":{"$hoje":{"entry":353}}}}},"$aquele":{"$dia":{"$ficou":{"$gravado":{"$na":{"$memória":{"entry":356}}}}}},"$sair":{"$da":{"$zona":{"$de":{"$conforto":{"entry":359}}}},"$para":{"$fora":{"entry":956}},"$de":{"$dentro":{"$de":{"entry":1114}}},"$e":{"$abandonar":{"$o":{"$local":{"entry":1185}}}}},"$acredite":{"$no":{"$seu":{"$potencial":{"entry":365}}},"$em":{"$si":{"$mesmo":{"entry":851}}}},"$transforme":{"$seu":{"$sonho":{"$em":{"$realidade":{"entry":366}}}}},"$sucesso":{"$não":{"$vem":{"$por":{"$acaso":{"entry":368}}}}},"$ir":{"$além":{"$dos":{"$limites":{"entry":369}}},"$adiante":{"$em":{"$frente":{"entry":1186}}}},"$quem":{"$planta":{"$colhe":{"entry":371}},"$estava":{"$lá":{"$para":{"$contar":{"entry":595}}}},"$sobrevivesse":{"$contaria":{"$a":{"$história":{"entry":704}}}},"$foi":{"$criado":{"$lá":{"$dentro":{"$entendia":{"entry":754}}}}},"$cala":{"$consente":{"entry":765}},"$parecia":{"$inocente":{"$era":{"$o":{"$culpado":{"entry":823}}}}}},"$sonho":{"$grande":{"entry":372}},"$sonhos":{"$não":{"$têm":{"$prazo":{"$de":{"$validade":{"entry":373}}}}}},"$batalhar":{"$todos":{"$os":{"$dias":{"entry":375}}}},"$conquistar":{"$o":{"$mundo":{"entry":376}}},"$trabalhe":{"$em":{"$silêncio":{"$e":{"$deixe":{"$o":{"$sucesso":{"$fazer":{"$barulho":{"entry":378}}}}}}}},"$enquanto":{"$eles":{"$dormem":{"entry":640}}}},"$cidadão":{"$de":{"$bem":{"entry":379}}},"$trabalhador":{"$honesto":{"entry":380}},"$povo":{"$brasileiro":{"entry":381},"$e":{"$população":{"$brasileira":{"entry":1290}}}},"$país":{"$de":{"$contrastes":{"entry":382}}},"$somos":{"$um":{"$povo":{"$caloroso":{"entry":385}}}},"$cerrou":{"$o":{"$maxilar":{"entry":393}}},"$apertou":{"$os":{"$punhos":{"entry":394},"$dentes":{"$e":{"$continuou":{"entry":458}}}}},"$bateu":{"$a":{"$porta":{"$com":{"$força":{"entry":395}}}}},"$desapareceu":{"$na":{"$multidão":{"entry":397}}},"$foram":{"$os":{"$dias":{"$mais":{"$felizes":{"$da":{"$sua":{"$vida":{"entry":426}}}}}}},"$testados":{"$além":{"$dos":{"$limites":{"entry":742}}}}},"$sabia":{"$que":{"$seria":{"$diferente":{"$dessa":{"$vez":{"entry":427}}}}},"$desde":{"$o":{"$princípio":{"entry":926}}}},"$olhava":{"$para":{"$o":{"$teto":{"$sem":{"$conseguir":{"$dormir":{"entry":429}}}}}}},"$virou":{"$para":{"$o":{"$outro":{"$lado":{"$da":{"$cama":{"entry":430}}}}}}},"$acordou":{"$sem":{"$saber":{"$onde":{"$estava":{"entry":431}}}},"$como":{"$se":{"$fosse":{"$um":{"$sonho":{"entry":875}}}}}},"$olhou":{"$para":{"$o":{"$espelho":{"$e":{"$não":{"$se":{"$reconheceu":{"entry":432}}}}}}}},"$pegou":{"$o":{"$celular":{"$e":{"$viu":{"$que":{"$não":{"$tinha":{"$mensagens":{"entry":435}}}}}}}}},"$verificou":{"$o":{"$celular":{"$mais":{"$uma":{"$vez":{"entry":436}}}}}},"$tentou":{"$lembrar":{"$como":{"$era":{"$feliz":{"entry":437}}},"$quando":{"$tudo":{"$havia":{"$mudado":{"entry":438}}}}}},"$encontrou":{"$a":{"$si":{"$mesmo":{"entry":441},"$mesma":{"entry":442}},"$paz":{"$que":{"$procurava":{"entry":514}}}}},"$saiu":{"$uma":{"$pessoa":{"$diferente":{"entry":445}}},"$com":{"$a":{"$cabeça":{"$erguida":{"entry":536}}}}},"$aprendeu":{"$a":{"$amar":{"$a":{"$si":{"$mesmo":{"entry":447},"$mesma":{"entry":448}}}},"$dizer":{"$não":{"entry":726}}},"$da":{"$pior":{"$maneira":{"$possível":{"entry":668}}}},"$quem":{"$eram":{"$seus":{"$verdadeiros":{"$amigos":{"entry":693}}}}}},"$pela":{"$primeira":{"$vez":{"$na":{"$vida":{"$se":{"$sentiu":{"$inteira":{"entry":449}}},"entry":939}}}}},"$percebeu":{"$que":{"$merecia":{"$ser":{"$feliz":{"entry":451}}}}},"$suores":{"$frios":{"$escorreram":{"$pela":{"$testa":{"entry":453}}}}},"$há":{"$coisas":{"$que":{"$é":{"$melhor":{"$não":{"$saber":{"entry":461}}}}}},"$muito":{"$tempo":{"$atrás":{"entry":516}}},"$anos":{"$atrás":{"entry":959}}},"$confie":{"$em":{"$mim":{"entry":462},"$ninguém":{"entry":794}}},"$você":{"$não":{"$ia":{"$acreditar":{"$se":{"$eu":{"$contasse":{"entry":465}}}}},"$entende":{"entry":923}},"$nunca":{"$me":{"$entende":{"entry":500}}},"$é":{"$capaz":{"entry":852}},"$mudou":{"$muito":{"entry":925}}},"$sirenes":{"$ao":{"$longe":{"entry":476}}},"$jogaram":{"$com":{"$forças":{"$que":{"$não":{"$podiam":{"$controlar":{"entry":482}}}}}}},"$precisamos":{"$conversar":{"entry":498},"$falar":{"$sobre":{"$isso":{"entry":767}}}},"$temos":{"$que":{"$falar":{"entry":499}}},"$eu":{"$sei":{"$como":{"$você":{"$se":{"$sente":{"entry":501}}}}},"$estava":{"$lá":{"entry":607}},"$me":{"$curei":{"entry":623},"$perdi":{"$para":{"$me":{"$encontrar":{"entry":799}}}}},"$te":{"$amo":{"$mas":{"$não":{"$posso":{"entry":924}}}}}},"$deixa":{"$eu":{"$explicar":{"entry":503}}},"$me":{"$dê":{"$uma":{"$chance":{"entry":504}}},"$tornei":{"$quem":{"$sou":{"entry":566}}},"$libertei":{"$dos":{"$laços":{"$do":{"$passado":{"entry":629}}}}},"$lembro":{"$como":{"$se":{"$fosse":{"$hoje":{"entry":768}}}}}},"$lágrimas":{"$escorreram":{"$pelo":{"$rosto":{"entry":507}}},"$nos":{"$olhos":{"entry":1226}}},"$soluços":{"$abalaram":{"$o":{"$corpo":{"entry":508}}}},"$deu":{"$um":{"$nó":{"$na":{"$garganta":{"entry":510}}}}},"$finalmente":{"$fazia":{"$sentido":{"entry":511}}},"$e":{"$viveram":{"$felizes":{"$para":{"$sempre":{"entry":522}}}},"$eles":{"$viveram":{"$para":{"$contar":{"entry":654}}}},"$assim":{"$foi":{"$que":{"entry":838}}},"$foi":{"$assim":{"$que":{"entry":839,"$tudo":{"$começou":{"entry":948}}}}},"$nunca":{"$mais":{"$foi":{"$o":{"$mesmo":{"entry":949}}}}}},"$fim":{"$de":{"$uma":{"$era":{"entry":523}}},"$e":{"$término":{"entry":1138}}},"$levantou":{"$a":{"$cabeça":{"entry":533}}},"$todas":{"$as":{"$pistas":{"$levavam":{"$a":{"entry":539}}}}},"$minha":{"$maior":{"$lição":{"$foi":{"entry":570}}},"$cura":{"$interior":{"entry":630}},"$infância":{"$foi":{"$marcada":{"$por":{"entry":772}}}}},"$encontrei":{"$meu":{"$propósito":{"entry":571}},"$minha":{"$verdade":{"entry":631}}},"$redescobri":{"$minha":{"$força":{"entry":572}}},"$juntos":{"$eram":{"$mais":{"$fortes":{"entry":585}}},"$ao":{"$mesmo":{"$tempo":{"entry":1069}}}},"$coragem":{"$de":{"$ser":{"$diferente":{"entry":588}}},"$e":{"$bravura":{"entry":1129}}},"$fontes":{"$ouvidas":{"$pela":{"$reportagem":{"entry":589}}}},"$segundo":{"$apurou":{"$a":{"$reportagem":{"entry":591}}}},"$vi":{"$com":{"$meus":{"$próprios":{"$olhos":{"entry":608}}}}},"$carrego":{"$essa":{"$história":{"$comigo":{"entry":610}}}},"$precisei":{"$contar":{"$antes":{"$de":{"$morrer":{"entry":612}}}},"$ir":{"$embora":{"$para":{"$entender":{"$minha":{"$origem":{"entry":810}}}}}}},"$abriu":{"$um":{"$portal":{"$para":{"$mim":{"entry":622}}}}},"$entrei":{"$em":{"$contato":{"$comigo":{"$mesmo":{"entry":628}}}}},"$construí":{"$do":{"$zero":{"entry":633}}},"$fracassei":{"$para":{"$aprender":{"entry":634}}},"$reinventei":{"$o":{"$modelo":{"entry":637}}},"$pense":{"$fora":{"$da":{"$caixa":{"entry":638}}}},"$quebrou":{"$a":{"$maldição":{"$com":{"$um":{"$beijo":{"entry":651}}}}}},"$crescer":{"$dói":{"$mas":{"$transforma":{"entry":665}}}},"$sobreviver":{"$era":{"$o":{"$único":{"$objetivo":{"entry":674}}},"$resistir":{"entry":757}}},"$viajou":{"$para":{"$se":{"$encontrar":{"entry":682}}}},"$entre":{"$uma":{"$cidade":{"$e":{"$outra":{"$perdeu":{"$a":{"$conta":{"entry":685}}}}}}}},"$voltou":{"$diferente":{"$de":{"$quando":{"$partiu":{"entry":686}}}}},"$descobriu":{"$um":{"$poder":{"$que":{"$não":{"$sabia":{"$ter":{"entry":689}}}}}}},"$ficou":{"$mais":{"$forte":{"$depois":{"$do":{"$sofrimento":{"entry":692}}}}},"$sem":{"$chão":{"entry":849}}},"$escolheu":{"$o":{"$caminho":{"$certo":{"$no":{"$final":{"entry":695}}}}}},"$cresceu":{"$mais":{"$do":{"$que":{"$esperava":{"entry":696}}}}},"$homens":{"$de":{"$honra":{"$não":{"$fugiam":{"$de":{"$seus":{"$deveres":{"entry":699}}}}}}}},"$eram":{"$tempos":{"$sombrios":{"$e":{"$incertos":{"entry":703}}}},"$feitos":{"$um":{"$para":{"$o":{"$outro":{"entry":734}}}}}},"$todo":{"$criminoso":{"$comete":{"$um":{"$erro":{"entry":708}}}}},"$seguiu":{"$o":{"$dinheiro":{"$e":{"$encontrou":{"$a":{"$resposta":{"entry":709}}}}}}},"$confiou":{"$em":{"$quem":{"$não":{"$devia":{"entry":712}}}}},"$perdera":{"$o":{"$contato":{"$com":{"$a":{"$realidade":{"entry":716}}}}}},"$precisava":{"$se":{"$encontrar":{"entry":721}}},"$parou":{"$de":{"$se":{"$comparar":{"$com":{"$os":{"$outros":{"entry":724}}}}}}},"$aceitou":{"$suas":{"$imperfeições":{"entry":725}}},"$priorizou":{"$a":{"$própria":{"$saúde":{"$mental":{"entry":727}}}}},"$sentia":{"$que":{"$eram":{"$almas":{"$gêmeas":{"entry":733}}}}},"$com":{"$grande":{"$poder":{"$vem":{"$grande":{"$responsabilidade":{"entry":739}}}}}},"$apenas":{"$ele":{"$poderia":{"$salvar":{"$o":{"$mundo":{"entry":740}}}}}},"$nenhum":{"$jovem":{"$da":{"$quebrada":{"$sonhava":{"$com":{"$pouco":{"entry":759}}}}}}},"$resistir":{"$é":{"$existir":{"entry":761}}},"$aquela":{"$cena":{"$nunca":{"$mais":{"$me":{"$deixou":{"entry":771}}}}}},"$meu":{"$avô":{"$dizia":{"$que":{"entry":774}}},"$mundo":{"$desabou":{"entry":921}},"$coração":{"$disparou":{"entry":930}}},"$descobri":{"$quem":{"$eu":{"$realmente":{"$era":{"entry":781}}}}},"$num":{"$mundo":{"$em":{"$que":{"$a":{"$tecnologia":{"$dominou":{"$tudo":{"entry":785}}}}}}},"$piscar":{"$de":{"$olhos":{"entry":840}}}},"$nossa":{"$família":{"$nunca":{"$foi":{"$perfeita":{"entry":804}}}}},"$sempre":{"$tivemos":{"$nossas":{"$diferenças":{"entry":805}}}},"$debaixo":{"$da":{"$mesma":{"$luz":{"$crescemos":{"$diferentes":{"entry":806}}}}}},"$pai":{"$e":{"$filho":{"$que":{"$nunca":{"$se":{"$entenderam":{"entry":808}}}}}}},"$só":{"$na":{"$perda":{"$percebemos":{"$o":{"$valor":{"entry":811}}}}}},"$apostamos":{"$que":{"$nos":{"$odiaríamos":{"$para":{"$sempre":{"entry":814}}}}}},"$nasceu":{"$para":{"$salvar":{"$o":{"$mundo":{"entry":825}}}}},"$nasce":{"$pobre":{"$morre":{"$pobre":{"$no":{"$brasil":{"entry":831}}}}}},"$meritocracia":{"$é":{"$mentira":{"entry":833}}},"$trabalhou":{"$a":{"$vida":{"$toda":{"$e":{"$não":{"$tem":{"$nada":{"entry":834}}}}}}}},"$antes":{"$que":{"$fosse":{"$tarde":{"$demais":{"entry":844}}}},"$e":{"$anteriormente":{"entry":1256}},"$de":{"$mais":{"$nada":{"entry":1327}}}},"$mude":{"$sua":{"$mentalidade":{"entry":855}}},"$seja":{"$a":{"$mudança":{"$que":{"$quer":{"$ver":{"entry":856}}}}}},"$suas":{"$mãos":{"$tremiam":{"entry":868}}},"$perdeu":{"$a":{"$noção":{"$do":{"$tempo":{"entry":873}}}}},"$pele":{"$de":{"$porcelana":{"entry":882}}},"$sorriso":{"$enigmático":{"entry":884},"$nos":{"$lábios":{"entry":1008}}},"$riso":{"$cristalino":{"entry":885}},"$olhar":{"$penetrante":{"entry":886},"$nos":{"$olhos":{"entry":1225}}},"$vivemos":{"$em":{"$uma":{"$sociedade":{"entry":890}}}},"$retomando":{"$o":{"$que":{"$foi":{"$dito":{"entry":898}}}}},"$corpos":{"$espalhados":{"$pelo":{"$chão":{"entry":902}}}},"$morreu":{"$como":{"$um":{"$herói":{"entry":906}}}},"$ondas":{"$quebravam":{"$na":{"$praia":{"entry":911}}}},"$folhas":{"$sussurvavam":{"$ao":{"$vento":{"entry":914}}}},"$pássaros":{"$cantavam":{"entry":915}},"$senti":{"$um":{"$frio":{"$na":{"$espinha":{"entry":916}}}}},"$nossos":{"$olhos":{"$se":{"$encontraram":{"entry":927}}}},"$fiquei":{"$paralisado":{"entry":932}},"$pressentiu":{"$o":{"$perigo":{"entry":935}}},"$mas":{"$desta":{"$vez":{"$era":{"$diferente":{"entry":938}}}},"$isso":{"$é":{"$uma":{"$outra":{"$história":{"entry":951}}}}}},"$completamente":{"$terminado":{"entry":952},"$vazio":{"entry":1056},"$perfeito":{"entry":1144}},"$subir":{"$para":{"$cima":{"entry":953},"$o":{"$alto":{"entry":1105}}},"$acima":{"entry":1027}},"$descer":{"$para":{"$baixo":{"entry":954},"$o":{"$fundo":{"entry":1106}}},"$abaixo":{"entry":1028}},"$entrar":{"$para":{"$dentro":{"entry":955,"$de":{"entry":1113}}},"$e":{"$adentrar":{"entry":1184}}},"$voltar":{"$de":{"$volta":{"entry":957}}},"$juntamente":{"$com":{"entry":958}},"$resultado":{"$final":{"entry":960},"$esperado":{"$e":{"$almejado":{"entry":1205}}},"$e":{"$consequência":{"$obtida":{"entry":1263}}}},"$planejamento":{"$futuro":{"entry":961}},"$nova":{"$inovação":{"entry":962}},"$elo":{"$de":{"$ligação":{"entry":963,"$entre":{"entry":1093}}}},"$colaborar":{"$juntos":{"entry":964}},"$repetir":{"$de":{"$novo":{"entry":965}},"$mais":{"$uma":{"$vez":{"entry":1091}}}},"$certeza":{"$absoluta":{"entry":966},"$e":{"$convicção":{"entry":1147}},"$que":{"$é":{"$certa":{"entry":1372}}}},"$monopólio":{"$exclusivo":{"entry":967}},"$experiência":{"$vivida":{"entry":968}},"$acabamento":{"$final":{"entry":969}},"$surpresa":{"$inesperada":{"entry":970}},"$encarar":{"$de":{"$frente":{"entry":971}}},"$interagir":{"$entre":{"$si":{"entry":972}}},"$ganho":{"$extra":{"entry":973},"$obtido":{"entry":1151}},"$detalhes":{"$minuciosos":{"entry":974}},"$relato":{"$verbal":{"entry":975}},"$outra":{"$alternativa":{"entry":976}},"$hemorragia":{"$de":{"$sangue":{"entry":977}}},"$criar":{"$novos":{"$empregos":{"entry":978}},"$do":{"$zero":{"entry":1031},"$nada":{"entry":1107}}},"$panorama":{"$geral":{"entry":979,"$amplo":{"entry":1401}}},"$excesso":{"$de":{"$sobras":{"entry":980}}},"$cadáver":{"$morto":{"entry":981}},"$conviver":{"$juntos":{"entry":982}},"$premissa":{"$prévia":{"entry":983},"$de":{"$base":{"entry":1343}}},"$prever":{"$antecipadamente":{"entry":984},"$o":{"$futuro":{"entry":1433}}},"$retornar":{"$de":{"$volta":{"entry":985}}},"$comparecer":{"$pessoalmente":{"entry":986}},"$biografia":{"$de":{"$vida":{"entry":987}}},"$onde":{"$quer":{"$que":{"$seja":{"entry":989}}}},"$metade":{"$da":{"$metade":{"entry":990}},"$pela":{"$metade":{"entry":1177}}},"$dois":{"$irmãos":{"$gêmeos":{"entry":991}},"$pares":{"$de":{"$irmãos":{"$gêmeos":{"entry":1174}}}},"$duos":{"entry":1178}},"$primeira":{"$estreia":{"entry":992}},"$previsão":{"$futura":{"entry":993}},"$fato":{"$verídico":{"entry":994},"$real":{"entry":1039,"$e":{"$verdadeiro":{"entry":1371}}},"$factual":{"entry":1416}},"$possível":{"$hipótese":{"entry":995}},"$avançar":{"$para":{"$frente":{"entry":996}}},"$recuar":{"$para":{"$trás":{"entry":997}}},"$importar":{"$para":{"$dentro":{"entry":998}}},"$exportar":{"$para":{"$fora":{"entry":999}}},"$breve":{"$síntese":{"entry":1000},"$resumo":{"entry":1088}},"$consenso":{"$geral":{"entry":1001},"$unânime":{"entry":1445}},"$opinião":{"$pessoal":{"entry":1002,"$do":{"$autor":{"entry":1373}}},"$que":{"$tenho":{"entry":1345}}},"$suicídio":{"$voluntário":{"entry":1003}},"$regressar":{"$de":{"$volta":{"entry":1004}}},"$perspectiva":{"$futura":{"entry":1005}},"$somente":{"$apenas":{"entry":1006}},"$bom":{"$êxito":{"entry":1007},"$e":{"$positivo":{"entry":1281}}},"$período":{"$de":{"$tempo":{"entry":1009}}},"$habitat":{"$natural":{"entry":1010}},"$urgência":{"$imediata":{"entry":1011}},"$totalmente":{"$grátis":{"entry":1012},"$completo":{"entry":1025},"$oposto":{"entry":1443}},"$prioridade":{"$prioritária":{"entry":1013}},"$abortar":{"$o":{"$feto":{"entry":1014}}},"$vereador":{"$municipal":{"entry":1015}},"$continuar":{"$persistindo":{"entry":1016},"$ainda":{"entry":1026}},"$acordo":{"$mútuo":{"entry":1017},"$consensual":{"entry":1407}},"$protagonista":{"$principal":{"entry":1018}},"$gritar":{"$em":{"$voz":{"$alta":{"entry":1019}},"$alto":{"$e":{"$bom":{"$som":{"entry":1200}}}}},"$um":{"$grito":{"entry":1376}}},"$multidão":{"$de":{"$pessoas":{"entry":1020}}},"$ruído":{"$barulhento":{"entry":1021}},"$recordar":{"$de":{"$memória":{"entry":1022}}},"$planejar":{"$antecipadamente":{"entry":1023}},"$pequenos":{"$detalhes":{"entry":1024}},"$juntar":{"$junto":{"entry":1029},"$em":{"$conjunto":{"entry":1155}}},"$unir":{"$juntos":{"entry":1030},"$em":{"$união":{"entry":1156},"$conjunto":{"entry":1382}}},"$herança":{"$deixada":{"entry":1032},"$hereditária":{"entry":1072},"$legada":{"entry":1153}},"$legado":{"$deixado":{"entry":1033}},"$tumor":{"$maligno":{"$cancerígeno":{"entry":1034}}},"$enxergar":{"$com":{"$os":{"$olhos":{"entry":1035}}}},"$ouvir":{"$com":{"$os":{"$ouvidos":{"entry":1036}}}},"$pensar":{"$mentalmente":{"entry":1037},"$com":{"$a":{"$mente":{"entry":1117}}},"$um":{"$pensamento":{"entry":1356}}},"$lembrar-se":{"$de":{"$memória":{"entry":1038}}},"$realidade":{"$factual":{"entry":1040},"$real":{"entry":1417}},"$processo":{"$seletivo":{"$de":{"$seleção":{"entry":1043}}},"$contínuo":{"$e":{"$permanente":{"entry":1206}}},"$e":{"$procedimento":{"$legal":{"entry":1216},"$de":{"$trabalho":{"entry":1261}}}}},"$plano":{"$de":{"$planejamento":{"entry":1044}}},"$atividade":{"$em":{"$atividade":{"entry":1045}}},"$futuro":{"$porvir":{"entry":1046},"$incerto":{"$e":{"$desconhecido":{"entry":1231}}},"$que":{"$ainda":{"$virá":{"entry":1364}}},"$adiante":{"entry":1402}},"$mero":{"$pretexto":{"entry":1047}},"$hábito":{"$costumeiro":{"entry":1048}},"$viúva":{"$do":{"$marido":{"$falecido":{"entry":1049}}}},"$falso":{"$pretexto":{"entry":1050}},"$questionar":{"$com":{"$perguntas":{"entry":1051}}},"$novidade":{"$nova":{"entry":1052}},"$acrescentar":{"$mais":{"entry":1053}},"$antecipar":{"$antes":{"entry":1054}},"$até":{"$hoje":{"$ainda":{"entry":1055}},"$o":{"$fim":{"$do":{"$fim":{"entry":1329}}}}},"$engordar":{"$de":{"$peso":{"entry":1057}}},"$eliminar":{"$de":{"$vez":{"entry":1058}}},"$hipótese":{"$possível":{"entry":1059},"$a":{"$ser":{"$testada":{"$e":{"$verificada":{"entry":1210}}}}}},"$livre":{"$e":{"$solto":{"entry":1060},"$espontânea":{"$vontade":{"entry":1094}}}},"$muito":{"$excessivo":{"entry":1061}},"$passado":{"$antigo":{"entry":1062},"$remoto":{"$e":{"$distante":{"entry":1230}}},"$que":{"$já":{"$foi":{"entry":1365}}}},"$primeiro":{"$início":{"entry":1063},"$e":{"$inicialmente":{"entry":1259}},"$de":{"$tudo":{"entry":1326}}},"$recordação":{"$de":{"$memória":{"entry":1064}},"$passada":{"entry":1403}},"$rever":{"$outra":{"$vez":{"entry":1065}}},"$retorno":{"$de":{"$volta":{"entry":1066}}},"$separar":{"$individualmente":{"entry":1067}},"$unânime":{"$de":{"$todos":{"entry":1068}}},"$reimprimir":{"$de":{"$novo":{"entry":1070}}},"$meia":{"$metade":{"entry":1071}},"$sequela":{"$posterior":{"entry":1073}},"$viés":{"$tendencioso":{"entry":1074}},"$presente":{"$atualmente":{"entry":1075},"$que":{"$é":{"$agora":{"entry":1366}}}},"$emigrar":{"$para":{"$fora":{"entry":1076}}},"$imigrar":{"$para":{"$dentro":{"entry":1077}}},"$adiantamento":{"$prévio":{"entry":1078}},"$promessa":{"$futura":{"entry":1079},"$de":{"$cumprir":{"entry":1405}}},"$lamentar":{"$tristemente":{"entry":1080}},"$relembrar":{"$de":{"$novo":{"entry":1082}}},"$rosto":{"$facial":{"entry":1084},"$e":{"$face":{"entry":1223}}},"$memória":{"$do":{"$passado":{"entry":1085}}},"$madrugada":{"$da":{"$noite":{"entry":1086}}},"$amanhecer":{"$do":{"$dia":{"entry":1087}}},"$certamente":{"$com":{"$certeza":{"entry":1089}}},"$calar":{"$a":{"$boca":{"entry":1090}},"$em":{"$silêncio":{"entry":1383}}},"$improvisar":{"$de":{"$repente":{"entry":1092}}},"$estranho":{"$e":{"$incomum":{"entry":1095}}},"$simples":{"$e":{"$singelo":{"entry":1096}}},"$trágico":{"$e":{"$fatal":{"entry":1097}}},"$absurdo":{"$e":{"$ilógico":{"entry":1098}}},"$inesperado":{"$e":{"$surpreendente":{"entry":1099}}},"$velho":{"$e":{"$antigo":{"entry":1100}},"$veterano":{"entry":1145}},"$jovem":{"$e":{"$novo":{"entry":1101}}},"$vivo":{"$e":{"$em":{"$vida":{"entry":1102}}}},"$verdadeiro":{"$fato":{"entry":1103}},"$falsa":{"$mentira":{"entry":1104}},"$destruir":{"$completamente":{"entry":1108}},"$acabar":{"$de":{"$vez":{"entry":1109}}},"$terminar":{"$de":{"$uma":{"$vez":{"entry":1110}}},"$no":{"$final":{"entry":1388}}},"$aparecer":{"$de":{"$repente":{"entry":1111}}},"$desaparecer":{"$de":{"$repente":{"entry":1112}}},"$ver":{"$com":{"$os":{"$olhos":{"entry":1115},"$próprios":{"$olhos":{"entry":1132}}}}},"$sorrir":{"$com":{"$os":{"$lábios":{"entry":1116}}},"$um":{"$sorriso":{"entry":1374}},"$para":{"$fora":{"entry":1437}}},"$trabalhar":{"$laboriosamente":{"entry":1118}},"$viver":{"$a":{"$vida":{"entry":1119}}},"$chorar":{"$com":{"$lágrimas":{"entry":1120}},"$em":{"$lágrimas":{"entry":1196}},"$o":{"$pranto":{"entry":1375}},"$para":{"$dentro":{"entry":1438}}},"$caminhar":{"$com":{"$as":{"$pernas":{"entry":1121}}}},"$cair":{"$para":{"$baixo":{"entry":1122}},"$numa":{"$queda":{"entry":1378}}},"$assassinar":{"$e":{"$matar":{"entry":1123}}},"$erros":{"$e":{"$equívocos":{"entry":1124}}},"$dor":{"$e":{"$sofrimento":{"entry":1125}},"$que":{"$dói":{"entry":1391}}},"$regras":{"$e":{"$normas":{"entry":1126}}},"$medo":{"$e":{"$receio":{"entry":1127},"$temor":{"entry":1139}},"$que":{"$temo":{"entry":1351}}},"$triste":{"$e":{"$abatido":{"entry":1128}}},"$falar":{"$verbalmente":{"entry":1130}},"$escrever":{"$por":{"$escrito":{"entry":1131}}},"$retroceder":{"$para":{"$trás":{"entry":1133}}},"$único":{"$e":{"$exclusivo":{"entry":1134},"$singular":{"entry":1168}}},"$proibido":{"$e":{"$vetado":{"entry":1135}}},"$novamente":{"$de":{"$novo":{"entry":1136}},"$outra":{"$vez":{"entry":1180}}},"$começo":{"$e":{"$início":{"entry":1137}}},"$grande":{"$e":{"$enorme":{"entry":1140}}},"$pequeno":{"$e":{"$minúsculo":{"entry":1141}}},"$escuro":{"$e":{"$sem":{"$luz":{"entry":1142}}}},"$claro":{"$e":{"$luminoso":{"entry":1143}}},"$morrer":{"$de":{"$morte":{"entry":1146}}},"$alegria":{"$e":{"$felicidade":{"entry":1148},"$contentamento":{"entry":1235}},"$alegre":{"entry":1353}},"$grave":{"$e":{"$sério":{"entry":1149}}},"$inovação":{"$nova":{"entry":1150}},"$decisão":{"$tomada":{"entry":1152},"$judicial":{"$proferida":{"$pelo":{"$juiz":{"entry":1218}}}},"$deliberada":{"entry":1408}},"$sobrevivente":{"$que":{"$sobreviveu":{"entry":1154}}},"$vias":{"$de":{"$fato":{"entry":1157}}},"$dentro":{"$do":{"$contexto":{"entry":1161}}},"$mediante":{"$o":{"$pagamento":{"$de":{"entry":1167}}}},"$amplo":{"$e":{"$vasto":{"entry":1169}}},"$fino":{"$e":{"$delicado":{"entry":1170}}},"$rude":{"$e":{"$grosseiro":{"entry":1171}}},"$sombrio":{"$e":{"$escuro":{"entry":1172}}},"$leve":{"$e":{"$suave":{"entry":1173}}},"$cem":{"$por":{"$cento":{"$absoluto":{"entry":1175}}}},"$toda":{"$a":{"$totalidade":{"entry":1176}}},"$três":{"$trios":{"entry":1179}},"$futuramente":{"$no":{"$futuro":{"entry":1181}}},"$atualmente":{"$nos":{"$dias":{"$de":{"$hoje":{"entry":1182}}}}},"$antigamente":{"$no":{"$passado":{"entry":1183}}},"$ficar":{"$parado":{"$sem":{"$se":{"$mover":{"entry":1187}}}}},"$girar":{"$em":{"$torno":{"$de":{"$si":{"$mesmo":{"entry":1188}}}}}},"$ocorrência":{"$de":{"$fato":{"$ocorrido":{"entry":1189}}}},"$vítima":{"$que":{"$foi":{"$vítima":{"entry":1190}}}},"$morto":{"$que":{"$morreu":{"entry":1191}}},"$ferido":{"$que":{"$ficou":{"$ferido":{"entry":1192}}}},"$detido":{"$que":{"$foi":{"$detido":{"entry":1193}}}},"$local":{"$do":{"$acontecimento":{"$do":{"$fato":{"entry":1194}}}},"$e":{"$lugar":{"entry":1319}}},"$soluçar":{"$em":{"$soluços":{"entry":1195}}},"$rir":{"$às":{"$gargalhadas":{"entry":1197}}},"$sussurrar":{"$em":{"$voz":{"$baixa":{"entry":1198}}},"$baixinho":{"entry":1385}},"$berrar":{"$em":{"$voz":{"$alta":{"entry":1199}}}},"$trabalho":{"$em":{"$equipe":{"$colaborativo":{"entry":1201}}}},"$estratégia":{"$planejada":{"$com":{"$antecedência":{"entry":1202}}}},"$meta":{"$a":{"$ser":{"$alcançada":{"entry":1203}}}},"$objetivo":{"$a":{"$ser":{"$atingido":{"entry":1204}}}},"$reunião":{"$de":{"$alinhamento":{"$conjunto":{"entry":1207}}}},"$feedback":{"$de":{"$retorno":{"entry":1208}}},"$follow-up":{"$de":{"$acompanhamento":{"entry":1209}}},"$metodologia":{"$e":{"$método":{"$de":{"$pesquisa":{"entry":1211}},"$pedagógico":{"entry":1311}}}},"$resultados":{"$e":{"$conclusões":{"$obtidas":{"entry":1212}}}},"$referencial":{"$teórico":{"$bibliográfico":{"entry":1213}}},"$estudo":{"$de":{"$caso":{"$individual":{"entry":1214}}}},"$lavrar":{"$o":{"$auto":{"$e":{"$ato":{"entry":1215}}}}},"$notificar":{"$e":{"$comunicar":{"$formalmente":{"entry":1217}}}},"$crise":{"$aguda":{"$e":{"$intensa":{"entry":1219}}},"$e":{"$instabilidade":{"$econômica":{"entry":1294}}}},"$trauma":{"$psicológico":{"$emocional":{"entry":1220}}},"$comportamento":{"$padrão":{"$habitual":{"entry":1221}}},"$sintoma":{"$indicativo":{"$de":{"$sinal":{"entry":1222}}},"$e":{"$manifestação":{"$clínica":{"entry":1302}}}},"$mãos":{"$e":{"$dedos":{"$das":{"$mãos":{"entry":1224}}}}},"$pensamento":{"$e":{"$reflexão":{"$interna":{"entry":1229}}}},"$ódio":{"$e":{"$raiva":{"$cega":{"entry":1234}}}},"$tristeza":{"$e":{"$melancolia":{"$profunda":{"entry":1236}}},"$triste":{"entry":1352}},"$angústia":{"$e":{"$tormento":{"$interior":{"entry":1237}}}},"$euforia":{"$e":{"$exaltação":{"entry":1238}}},"$céu":{"$azul":{"$e":{"$claro":{"entry":1239}}}},"$sol":{"$brilhante":{"$e":{"$quente":{"entry":1241}}}},"$chuva":{"$fria":{"$e":{"$gelada":{"entry":1242}}}},"$mar":{"$azul":{"$e":{"$profundo":{"entry":1244}}}},"$história":{"$e":{"$narrativa":{"$contada":{"entry":1245}}},"$que":{"$aconteceu":{"entry":1367}}},"$personagem":{"$e":{"$figura":{"$fictícia":{"entry":1246}}},"$principal":{"$protagonista":{"entry":1330}}},"$enredo":{"$e":{"$trama":{"$da":{"$história":{"entry":1247}}}}},"$capítulo":{"$e":{"$seção":{"$do":{"$livro":{"entry":1248}}}}},"$prologo":{"$e":{"$introdução":{"$inicial":{"entry":1249}}}},"$epílogo":{"$e":{"$conclusão":{"$final":{"entry":1250}}},"$conclusivo":{"entry":1333}},"$flashback":{"$e":{"$cena":{"$do":{"$passado":{"entry":1251}}}}},"$narrador":{"$e":{"$voz":{"$que":{"$conta":{"entry":1252}}}},"$que":{"$narra":{"entry":1334}}},"$início":{"$e":{"$começo":{"entry":1253}}},"$final":{"$e":{"$desfecho":{"entry":1254}}},"$meio":{"$e":{"$parte":{"$central":{"entry":1255}}}},"$depois":{"$e":{"$posteriormente":{"entry":1257}}},"$durante":{"$e":{"$ao":{"$longo":{"$de":{"entry":1258}}}}},"$último":{"$e":{"$definitivo":{"entry":1260}}},"$método":{"$e":{"$metodologia":{"$adotada":{"entry":1262}}}},"$impacto":{"$e":{"$efeito":{"$produzido":{"entry":1264}}}},"$mudança":{"$e":{"$transformação":{"$realizada":{"entry":1265},"$social":{"entry":1289}}}},"$evolução":{"$e":{"$progresso":{"$alcançado":{"entry":1266}}}},"$motivo":{"$e":{"$causa":{"$do":{"$problema":{"entry":1267}}}}},"$razão":{"$e":{"$motivo":{"$principal":{"entry":1268}}}},"$consequência":{"$e":{"$efeito":{"$resultante":{"entry":1269}}}},"$origem":{"$e":{"$raiz":{"$do":{"$problema":{"entry":1270}}}}},"$fator":{"$determinante":{"$e":{"$decisivo":{"entry":1271}}}},"$contexto":{"$e":{"$situação":{"$atual":{"entry":1272}}}},"$alto":{"$e":{"$elevado":{"entry":1273}}},"$baixo":{"$e":{"$pequeno":{"entry":1274}}},"$largo":{"$e":{"$amplo":{"entry":1275}}},"$comprido":{"$e":{"$extenso":{"entry":1276}}},"$redondo":{"$e":{"$circular":{"entry":1277}}},"$quadrado":{"$e":{"$retangular":{"entry":1278}}},"$enorme":{"$e":{"$gigantesco":{"entry":1279}},"$gigante":{"entry":1397}},"$diminuto":{"$e":{"$microscópico":{"entry":1280}}},"$ruim":{"$e":{"$negativo":{"entry":1282}}},"$certo":{"$e":{"$correto":{"entry":1283}}},"$errado":{"$e":{"$incorreto":{"entry":1284}}},"$justo":{"$e":{"$equânime":{"entry":1285}}},"$injusto":{"$e":{"$parcial":{"entry":1286}}},"$forte":{"$e":{"$robusto":{"entry":1287}}},"$fraco":{"$e":{"$débil":{"entry":1288}}},"$democracia":{"$e":{"$participação":{"$popular":{"entry":1291}}}},"$direitos":{"$e":{"$garantias":{"$fundamentais":{"entry":1292}}}},"$política":{"$e":{"$gestão":{"$pública":{"entry":1293}}}},"$projetos":{"$e":{"$iniciativas":{"$de":{"$governo":{"entry":1295}}}}},"$investigação":{"$e":{"$apuração":{"$dos":{"$fatos":{"entry":1296}}}}},"$saúde":{"$e":{"$bem-estar":{"entry":1297}}},"$doença":{"$e":{"$enfermidade":{"entry":1298}}},"$tratamento":{"$e":{"$terapia":{"$médica":{"entry":1299}}}},"$cura":{"$e":{"$recuperação":{"entry":1300}}},"$diagnóstico":{"$e":{"$identificação":{"$do":{"$quadro":{"entry":1301}}}}},"$prevenção":{"$e":{"$profilaxia":{"entry":1303}}},"$medicamento":{"$e":{"$remédio":{"entry":1304}}},"$ensino":{"$e":{"$aprendizagem":{"entry":1305}}},"$escola":{"$e":{"$instituição":{"$de":{"$ensino":{"entry":1306}}}}},"$aluno":{"$e":{"$estudante":{"entry":1307}}},"$professor":{"$e":{"$educador":{"entry":1308}}},"$conteúdo":{"$e":{"$matéria":{"entry":1309}}},"$avaliação":{"$e":{"$prova":{"entry":1310}}},"$currículo":{"$e":{"$grade":{"$curricular":{"entry":1312}}}},"$tecnologia":{"$e":{"$inovação":{"$tecnológica":{"entry":1313}}}},"$sistema":{"$e":{"$plataforma":{"$digital":{"entry":1314}}}},"$dados":{"$e":{"$informações":{"entry":1315}}},"$software":{"$e":{"$programa":{"$de":{"$computador":{"entry":1316}}}}},"$conexão":{"$e":{"$acesso":{"$à":{"$internet":{"entry":1317}}}}},"$dispositivo":{"$e":{"$aparelho":{"$eletrônico":{"entry":1318}}}},"$espaço":{"$e":{"$área":{"entry":1320}}},"$região":{"$e":{"$zona":{"entry":1321}}},"$território":{"$e":{"$espaço":{"$territorial":{"entry":1322}}}},"$ambiente":{"$e":{"$contexto":{"$ambiental":{"entry":1323}}}},"$paisagem":{"$e":{"$cenário":{"$visual":{"entry":1324}}}},"$horizonte":{"$e":{"$linha":{"$do":{"$horizonte":{"entry":1325}}}}},"$clímax":{"$culminante":{"entry":1331}},"$desfecho":{"$final":{"entry":1332}},"$diálogo":{"$falado":{"entry":1335}},"$conflito":{"$em":{"$confronto":{"entry":1336}}},"$trama":{"$enredada":{"entry":1337}},"$metáfora":{"$figurativa":{"entry":1338}},"$símbolo":{"$que":{"$simboliza":{"entry":1339}}},"$argumento":{"$argumentativo":{"entry":1340}},"$tese":{"$que":{"$defendo":{"entry":1341}}},"$conclusão":{"$final":{"$do":{"$raciocínio":{"entry":1342}}}},"$ponto":{"$de":{"$vista":{"$pessoal":{"entry":1344}}}},"$análise":{"$analítica":{"entry":1346}},"$síntese":{"$resumida":{"entry":1347}},"$sentimento":{"$que":{"$sinto":{"entry":1348}}},"$emoção":{"$emocionante":{"entry":1349}},"$saudade":{"$de":{"$algo":{"$saudoso":{"entry":1354}}}},"$raiva":{"$que":{"$me":{"$enraivece":{"entry":1355}}}},"$sonhar":{"$um":{"$sonho":{"entry":1357}}},"$imaginar":{"$uma":{"$imagem":{"entry":1358}}},"$decidir":{"$uma":{"$decisão":{"entry":1359}}},"$escolher":{"$uma":{"$escolha":{"entry":1360}}},"$crer":{"$numa":{"$crença":{"entry":1361}}},"$duvidar":{"$de":{"$uma":{"$dúvida":{"entry":1362}}}},"$perguntar":{"$uma":{"$pergunta":{"entry":1363}}},"$evento":{"$que":{"$se":{"$deu":{"entry":1368}}}},"$verdade":{"$verídica":{"entry":1369},"$verdadeira":{"entry":1418}},"$mentira":{"$falsa":{"entry":1370}},"$suspirar":{"$um":{"$suspiro":{"entry":1377}}},"$correr":{"$numa":{"$corrida":{"entry":1379}}},"$laço":{"$de":{"$união":{"entry":1380}}},"$reiterar":{"$novamente":{"entry":1381}},"$murmurar":{"$em":{"$voz":{"$baixa":{"entry":1384}}}},"$iniciar":{"$desde":{"$o":{"$começo":{"entry":1387}}}},"$encerrar":{"$ao":{"$final":{"entry":1389}}},"$assistir":{"$pessoalmente":{"entry":1390}},"$acidente":{"$imprevisto":{"entry":1392}},"$tragédia":{"$fatal":{"entry":1393}},"$catástrofe":{"$catastrófica":{"entry":1394}},"$vitória":{"$vencedora":{"entry":1395}},"$derrota":{"$perdedora":{"entry":1396}},"$pequenino":{"$minúsculo":{"entry":1398}},"$floresta":{"$virgem":{"$intocada":{"entry":1399}}},"$geleira":{"$de":{"$gelo":{"entry":1400}}},"$antecipação":{"$prévia":{"entry":1404}},"$contrato":{"$firmado":{"entry":1406}},"$proposta":{"$de":{"$propor":{"entry":1409}}},"$convite":{"$de":{"$convidar":{"entry":1410}}},"$resposta":{"$de":{"$responder":{"entry":1411}}},"$pergunta":{"$de":{"$perguntar":{"entry":1412}}},"$narrativa":{"$narrada":{"entry":1413}},"$descrição":{"$descritiva":{"entry":1414}},"$ficção":{"$fictícia":{"entry":1415}},"$ilusão":{"$ilusória":{"entry":1419}},"$erro":{"$errado":{"entry":1420}},"$acerto":{"$correto":{"entry":1421}},"$visão":{"$futurista":{"entry":1422}},"$obra":{"$de":{"$arte":{"$artística":{"entry":1423}}}},"$cor":{"$amarela":{"entry":1424},"$vermelha":{"entry":1425},"$azul":{"entry":1426}},"$vício":{"$ruim":{"entry":1427}},"$virtude":{"$boa":{"entry":1428}},"$protestar":{"$contra":{"entry":1429}},"$opinar":{"$sua":{"$opinião":{"entry":1430}}},"$afirmar":{"$com":{"$certeza":{"entry":1432}}},"$lembrar":{"$da":{"$memória":{"entry":1434}}},"$esquecer":{"$do":{"$passado":{"entry":1435}}},"$cortar":{"$fora":{"entry":1436}},"$absolutamente":{"$certeza":{"entry":1439},"$nulo":{"entry":1442}},"$realmente":{"$verdadeiro":{"entry":1440}},"$acabou":{"$definitivamente":{"entry":1441}},"$colaboração":{"$conjunta":{"entry":1444}},"$narrar":{"$uma":{"$narrativa":{"entry":1446}}}}};
}(typeof window !== "undefined" ? window : this));

;
/* Fonte: ptbr/expressoes.js */
/* Lente existente: correspondência literal, acentos preservados, offsets originais. */
(function(root){
  'use strict';var E=root.Escr,S=E.instruments;
  (E.extensions=E.extensions||[]).push(function(register){
    register({id:'expressoes',analyze:function(text,cap){
      var clean=E.protectedText(text),ts=E.reading.tokens(clean),out=[],i,match,entry,recurring,local;
      for(i=0;i<ts.length&&out.length<cap;i++){
        match=E.localLanguageRules.expressionAt(clean,ts,i,E.styleData.index);if(!match)continue;
        entry=E.styleData.entries[match.index];local=entry.id==='PTBR-EST-003';recurring=entry.id==='PTBR-EST-001'||local;
        out.push(S.finding('expressoes',entry.id,text,match.start,match.end,
          recurring?'Uma expressão do repertório compartilhado.':'Uma aproximação de sentidos para observar.',
          'A sequência corresponde à entrada “'+entry.term+'” do catálogo, preservando sua posição na folha.',
          recurring?'A expressão pode dar familiaridade, marcar frequência ou servir como contraste no texto.':'A aproximação pode funcionar como ênfase, contraste, precisão contextual ou ritmo.',
          'A ocorrência não demonstra clichê nem redundância. Sua função depende da passagem.',
          'Correspondência de palavras contíguas separadas por espaços ou tabulação. Ignora caixa, compõe acentos equivalentes e preserva diacríticos. Aspas, código, endereços, pontuação e quebras de linha interrompem a expressão.',
          {title:local?'Inclusão editorial local de 25/09/2026, solicitada no briefing: de vez em quando.':'Catálogo de expressões já presente na main 9d16740; classificação herdada usada como observação.',url:null},
          {severity:'informação',confidence:'alta',feature:entry.kind}));i=match.last;
      }
      return out;
    }});
  });
}(typeof window!=='undefined'?window:this));

;
/* Fonte: resources/pt-BR/local/poesia.js */
(function (root) {
  'use strict';
  root.Escr.poetryData = {
    version: '2.1.0',
    source: { title: 'RimaLab recebido: contagem até a última tônica. Divisão gráfica: Acordo Ortográfico, Base XX. A escansão é uma hipótese local de leitura.', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/decreto/d6583.htm' },
    sourceFileSha256: 'abda0addc23fb4baf44f01e8b3e9a179c24b684879d0dfd3723559e7899ff373',
    inseparable: ['br', 'cr', 'dr', 'fr', 'gr', 'pr', 'tr', 'vr', 'bl', 'cl', 'fl', 'gl', 'pl', 'tl', 'ch', 'lh', 'nh', 'qu', 'gu'],
    diphthongs: ['ai', 'ei', 'oi', 'ui', 'au', 'eu', 'ou', 'ãe', 'ão', 'õe'],
    readings: {
      'água': ['á', 'gua'], 'águas': ['á', 'guas'], 'mágoa': ['má', 'goa'],
      'pátria': ['pá', 'tria'], 'glória': ['gló', 'ria'], 'série': ['sé', 'rie'],
      'história': ['his', 'tó', 'ria'], 'vitória': ['vi', 'tó', 'ria'], 'memória': ['me', 'mó', 'ria'],
      'silêncio': ['si', 'lên', 'cio'], 'mistério': ['mis', 'té', 'rio'], 'diário': ['di', 'á', 'rio'],
      'solitário': ['so', 'li', 'tá', 'rio'], 'solitária': ['so', 'li', 'tá', 'ria'],
      'poesia': ['po', 'e', 'si', 'a'], 'poeta': ['po', 'e', 'ta'], 'poema': ['po', 'e', 'ma'],
      'lua': ['lu', 'a'], 'luas': ['lu', 'as'], 'rua': ['ru', 'a'], 'ruas': ['ru', 'as'],
      'rio': ['ri', 'o'], 'rios': ['ri', 'os'], 'frio': ['fri', 'o'], 'fria': ['fri', 'a'],
      'país': ['pa', 'ís'], 'países': ['pa', 'í', 'ses'], 'raiz': ['ra', 'iz'], 'raízes': ['ra', 'í', 'zes'],
      'saída': ['sa', 'í', 'da'], 'caída': ['ca', 'í', 'da'], 'voar': ['vo', 'ar'],
      'suave': ['su', 'a', 've'], 'viagem': ['vi', 'a', 'gem'], 'ciúme': ['ci', 'ú', 'me'],
      'mãe': ['mãe'], 'mães': ['mães'], 'pão': ['pão'], 'pães': ['pães'],
      'coração': ['co', 'ra', 'ção'], 'solidão': ['so', 'li', 'dão'], 'canção': ['can', 'ção'],
      'noite': ['noi', 'te'], 'noites': ['noi', 'tes'],
      'caiu': ['ca', 'iu'], 'saiu': ['sa', 'iu'], 'ruim': ['ru', 'im'],
      'gratuito': ['gra', 'tui', 'to'], 'saudade': ['sau', 'da', 'de'],
      'muito': ['mui', 'to'], 'muita': ['mui', 'ta'], 'herói': ['he', 'rói'],
      'heróis': ['he', 'róis'], 'ideia': ['i', 'dei', 'a'], 'assembleia': ['as', 'sem', 'blei', 'a'],
      'quaisquer': ['quais', 'quer'], 'quieto': ['qui', 'e', 'to'], 'linguiça': ['lin', 'gui', 'ça']
    },
    names: {
      '1': 'monossílabo', '2': 'dissílabo', '3': 'trissílabo', '4': 'tetrassílabo',
      '5': 'redondilha menor', '6': 'hexassílabo', '7': 'redondilha maior',
      '8': 'octossílabo', '9': 'eneassílabo', '10': 'decassílabo',
      '11': 'hendecassílabo', '12': 'alexandrino'
    },
    limit: 'A fala pode reunir ou separar vogais de outra maneira. Diérese, sinérese, dialeto e intenção podem levar a medidas fora deste intervalo. Não há reconhecimento fonético.'
  };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/lentes/poesia.js */
(function (root) {
  'use strict';
  var E = root.Escr, S = E.instruments, D = E.poetryData;
  var vowels = 'aeiouáàâãéêíóôõúü', own = Object.prototype.hasOwnProperty;
  function isV(c) { return c && vowels.indexOf(c) >= 0; }
  function compose(word) {
    var bases = { 'a': { '\u0301': 'á', '\u0300': 'à', '\u0302': 'â', '\u0303': 'ã' }, 'e': { '\u0301': 'é', '\u0302': 'ê' }, 'i': { '\u0301': 'í' }, 'o': { '\u0301': 'ó', '\u0302': 'ô', '\u0303': 'õ' }, 'u': { '\u0301': 'ú', '\u0308': 'ü' }, 'c': { '\u0327': 'ç' } };
    return word.toLowerCase().replace(/([aeiouc])([\u0300-\u036f])/g, function (m, b, a) { return bases[b][a] || m; });
  }
  function vowelSkeleton(tail) {
    var map = { 'á': 'a', 'à': 'a', 'â': 'a', 'ã': 'ã', 'é': 'e', 'ê': 'e', 'í': 'i', 'ó': 'o', 'ô': 'o', 'õ': 'õ', 'ú': 'u', 'ü': 'u' };
    var out = '', i, ch;
    for (i = 0; i < tail.length; i += 1) {
      ch = tail.charAt(i);
      if (isV(ch)) { out += map[ch] || ch; }
    }
    return out;
  }
  function syllables(input) {
    var w = compose(input), nuclei = [], cuts = [], i, last, start, gap;
    if (!/^[a-záàâãéêíóôõúüç]+$/.test(w) || w.length > 60) { return null; }
    if (own.call(D.readings, w)) { return D.readings[w].slice(); }
    for (i = 0; i < w.length; i += 1) {
      if (!isV(w.charAt(i))) { continue; }
      if (w.charAt(i) === 'u' && i > 0 && ((w.charAt(i - 1) === 'q' && isV(w.charAt(i + 1))) || (w.charAt(i - 1) === 'g' && 'eiéêí'.indexOf(w.charAt(i + 1)) >= 0 && w.charAt(i + 1)))) { continue; }
      last = nuclei[nuclei.length - 1];
      if (last && last.end === i && last.end - last.start === 1 && D.diphthongs.indexOf(w.slice(i - 1, i + 1)) >= 0) { last.end += 1; }
      else { nuclei.push({ start: i, end: i + 1 }); }
    }
    if (!nuclei.length) { return null; }
    for (i = 1; i < nuclei.length; i += 1) {
      gap = w.slice(nuclei[i - 1].end, nuclei[i].start);
      start = nuclei[i].start;
      if (gap.length) { start -= gap.length >= 2 && D.inseparable.indexOf(gap.slice(-2)) >= 0 ? 2 : 1; }
      cuts.push(start);
    }
    var result = []; start = 0;
    cuts.forEach(function (cut) { result.push(w.slice(start, cut)); start = cut; }); result.push(w.slice(start));
    return result;
  }
  function wordReading(input) {
    var w = compose(input), parts = syllables(w), tonic = -1, i;
    if (!parts) { return null; }
    for (i = 0; i < parts.length; i += 1) { if (/[áéíóúâêô]/.test(parts[i])) { tonic = i; break; } }
    if (tonic < 0) { tonic = parts.length > 1 && !/(?:ão|ãos|ãe|ães|õe|ões|ã|ãs)$/.test(w) && /(?:[aeo]s?|am|em|ens)$/.test(w) ? parts.length - 2 : parts.length - 1; }
    var suffix = parts.slice(tonic).join(''), vowel = suffix.search(/[aeiouáàâãéêíóôõúü]/);
    var rhyme = suffix.slice(vowel);
    return { word: w, syllables: parts, tonic: tonic, rhyme: rhyme, assonance: vowelSkeleton(rhyme) };
  }
  function scan(line) {
    var ts = S.tokens(line), readings = [], raw = 0, fusions = 0, i, r, last;
    if (!ts.length || line.length > 2000) { return null; }
    for (i = 0; i < ts.length; i += 1) {
      r = wordReading(ts[i].value); if (!r) { return null; }
      readings.push(r); raw += r.syllables.length;
      if (i > 0 && /^[ \t]+$/.test(line.slice(ts[i - 1].end, ts[i].start)) && isV(readings[i - 1].word.slice(-1)) && (isV(r.word.charAt(0)) || (r.word.charAt(0) === 'h' && isV(r.word.charAt(1))))) { fusions += 1; }
    }
    last = readings[readings.length - 1];
    var max = raw - (last.syllables.length - last.tonic - 1);
    var min = Math.max(1, max - fusions);
    var meterName = (min === max && D.names && own.call(D.names, String(max))) ? D.names[String(max)] : null;
    return { min: min, max: max, raw: raw, possibleFusions: fusions, meterName: meterName, words: readings, lastStart: ts[ts.length - 1].start, lastEnd: ts[ts.length - 1].end, rhyme: last.rhyme, assonance: last.assonance };
  }
  function lines(text, visitor) {
    var clean = E.protectedText(text), regex = /[^\r\n]+/g, m, proceed;
    while ((m = regex.exec(clean))) {
      if (!/\S/.test(m[0])) { continue; }
      proceed = visitor(m[0], m.index); if (proceed === false) { break; }
    }
  }
  E.poetry = { syllables: syllables, wordReading: wordReading, scan: scan };
  (E.extensions = E.extensions || []).push(function (register) {
    register({ id: 'metrica', analyze: function (text, cap) {
      var out = [];
      lines(text, function (line, start) {
        var r = scan(line), f;
        if (!r) {
          f = S.finding('metrica', 'PTBR-MET-002', text, start, start + line.length, 'Esta linha precisa de uma leitura em voz alta.', 'A linha contém forma fora do recorte ou ultrapassa 2 mil caracteres.', 'A medida não foi estimada.', 'Nomes, grafias inventadas, abreviações e palavras com hífen podem exigir uma leitura específica.', D.limit, D.source, { confidence: 'insuficiente' });
        } else {
          var measure = r.min === r.max ? String(r.max) : r.min + ' a ' + r.max;
          var label = r.meterName ? (' (' + r.meterName + ')') : '';
          f = S.finding('metrica', 'PTBR-MET-001', text, start, start + line.length, measure + ' sílabas poéticas' + label + ' nesta hipótese de leitura.',
            r.raw + ' sílabas gráficas estimadas; ' + r.possibleFusions + ' encontros vocálicos entre palavras. Divisão: ' + r.words.map(function (w) { return w.syllables.join('·'); }).join(' / '),
            'A contagem termina na tônica da última palavra. O intervalo contempla fusões vocálicas possíveis, sem impor nenhuma delas.',
            'Escansão muda com a voz, as pausas e a intenção. A medida não classifica a qualidade do verso.', D.limit, D.source,
            { confidence: 'baixa', measurements: r });
        }
        out.push(f); return out.length < cap;
      }); return out;
    } });
    register({ id: 'rima', analyze: function (text, cap) {
      var out = [], endings = {}, assonants = {};
      lines(text, function (line, start) {
        var r = scan(line); if (!r) { return; }
        var key = '$' + r.rhyme, prior = endings[key], a = start + r.lastStart, b = start + r.lastEnd;
        var aKey = r.assonance && r.assonance.length >= 2 ? ('$' + r.assonance) : null;
        if (prior) {
          out.push(S.finding('rima', 'PTBR-RIM-001', text, a, b, 'Um final aproxima este verso de “' + prior.word + '”.',
            'Rima consoante aproximada: as terminações coincidem a partir da vogal tônica estimada (“' + r.rhyme + '”).',
            'É uma candidata a rima para experimentar em voz alta.',
            'Vogais abertas e fechadas sem acento, s/z, nasalização, dialeto e desempenho oral podem produzir sons diferentes. Repetição da mesma palavra pode ser intencional.',
            'Comparação gráfica aproximada, sem transcrição fonética. Ausência de pares não significa ausência de rima. A primeira ocorrência correspondente é a referência.', D.source,
            { confidence: 'baixa', rhymeKind: 'consoante', related: { start: prior.start, end: prior.end, snippet: text.slice(prior.start, prior.end) } }));
        } else {
          endings[key] = { word: text.slice(a, b), start: a, end: b };
          if (aKey && assonants[aKey] && assonants[aKey].word.toLowerCase() !== text.slice(a, b).toLowerCase()) {
            var aPrior = assonants[aKey];
            out.push(S.finding('rima', 'PTBR-RIM-002', text, a, b, 'Aproximação vocálica (toante) com “' + aPrior.word + '”.',
              'As vogais coincidem a partir da tônica estimada (“' + r.assonance + '”), com consoantes diferentes.',
              'Rimas toantes (assonantes) são recurso recorrente na poesia brasileira e na canção; experimente em voz alta.',
              'Sem transcrição fonética, timbre aberto/fechado e pronúncia regional podem aproximar ou afastar os sons.',
              'Comparação vocálica aproximada em terminações com duas ou mais vogais a partir da tônica.', D.source,
              { confidence: 'baixa', rhymeKind: 'toante', related: { start: aPrior.start, end: aPrior.end, snippet: text.slice(aPrior.start, aPrior.end) } }));
          } else if (aKey && !assonants[aKey]) {
            assonants[aKey] = { word: text.slice(a, b), start: a, end: b };
          }
        }
        return out.length < cap;
      }); return out;
    } });
  });
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: resources/pt-BR/local/verbos.js */
(function (root) {
  "use strict";
  root.Escr.verbData = {"version":"2.0.0","forms":{"$sou":[["ser","indicativo:presente",1,"singular"]],"$és":[["ser","indicativo:presente",2,"singular"]],"$é":[["ser","indicativo:presente",3,"singular"]],"$somos":[["ser","indicativo:presente",1,"plural"]],"$sois":[["ser","indicativo:presente",2,"plural"]],"$são":[["ser","indicativo:presente",3,"plural"]],"$fui":[["ser","indicativo:pretérito perfeito",1,"singular"],["ir","indicativo:pretérito perfeito",1,"singular"]],"$foste":[["ser","indicativo:pretérito perfeito",2,"singular"],["ir","indicativo:pretérito perfeito",2,"singular"]],"$foi":[["ser","indicativo:pretérito perfeito",3,"singular"],["ir","indicativo:pretérito perfeito",3,"singular"]],"$fomos":[["ser","indicativo:pretérito perfeito",1,"plural"],["ir","indicativo:pretérito perfeito",1,"plural"]],"$fostes":[["ser","indicativo:pretérito perfeito",2,"plural"],["ir","indicativo:pretérito perfeito",2,"plural"]],"$foram":[["ser","indicativo:pretérito perfeito",3,"plural"],["ir","indicativo:pretérito perfeito",3,"plural"]],"$era":[["ser","indicativo:pretérito imperfeito",1,"singular"],["ser","indicativo:pretérito imperfeito",3,"singular"]],"$eras":[["ser","indicativo:pretérito imperfeito",2,"singular"]],"$éramos":[["ser","indicativo:pretérito imperfeito",1,"plural"]],"$éreis":[["ser","indicativo:pretérito imperfeito",2,"plural"]],"$eram":[["ser","indicativo:pretérito imperfeito",3,"plural"]],"$serei":[["ser","indicativo:futuro do presente",1,"singular"]],"$serás":[["ser","indicativo:futuro do presente",2,"singular"]],"$será":[["ser","indicativo:futuro do presente",3,"singular"]],"$seremos":[["ser","indicativo:futuro do presente",1,"plural"]],"$sereis":[["ser","indicativo:futuro do presente",2,"plural"]],"$serão":[["ser","indicativo:futuro do presente",3,"plural"]],"$seria":[["ser","indicativo:futuro do pretérito",1,"singular"],["ser","indicativo:futuro do pretérito",3,"singular"]],"$serias":[["ser","indicativo:futuro do pretérito",2,"singular"]],"$seríamos":[["ser","indicativo:futuro do pretérito",1,"plural"]],"$seríeis":[["ser","indicativo:futuro do pretérito",2,"plural"]],"$seriam":[["ser","indicativo:futuro do pretérito",3,"plural"]],"$seja":[["ser","subjuntivo:presente do subjuntivo",1,"singular"],["ser","subjuntivo:presente do subjuntivo",3,"singular"]],"$sejas":[["ser","subjuntivo:presente do subjuntivo",2,"singular"]],"$sejamos":[["ser","subjuntivo:presente do subjuntivo",1,"plural"]],"$sejais":[["ser","subjuntivo:presente do subjuntivo",2,"plural"]],"$sejam":[["ser","subjuntivo:presente do subjuntivo",3,"plural"]],"$fosse":[["ser","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["ser","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"],["ir","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["ir","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$fosses":[["ser","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"],["ir","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$fôssemos":[["ser","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"],["ir","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$fôsseis":[["ser","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"],["ir","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$fossem":[["ser","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"],["ir","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$for":[["ser","subjuntivo:futuro do subjuntivo",1,"singular"],["ser","subjuntivo:futuro do subjuntivo",3,"singular"],["ir","subjuntivo:futuro do subjuntivo",1,"singular"],["ir","subjuntivo:futuro do subjuntivo",3,"singular"]],"$fores":[["ser","subjuntivo:futuro do subjuntivo",2,"singular"],["ir","subjuntivo:futuro do subjuntivo",2,"singular"]],"$formos":[["ser","subjuntivo:futuro do subjuntivo",1,"plural"],["ir","subjuntivo:futuro do subjuntivo",1,"plural"]],"$fordes":[["ser","subjuntivo:futuro do subjuntivo",2,"plural"],["ir","subjuntivo:futuro do subjuntivo",2,"plural"]],"$forem":[["ser","subjuntivo:futuro do subjuntivo",3,"plural"],["ir","subjuntivo:futuro do subjuntivo",3,"plural"]],"$estou":[["estar","indicativo:presente",1,"singular"]],"$estás":[["estar","indicativo:presente",2,"singular"]],"$está":[["estar","indicativo:presente",3,"singular"]],"$estamos":[["estar","indicativo:presente",1,"plural"]],"$estais":[["estar","indicativo:presente",2,"plural"]],"$estão":[["estar","indicativo:presente",3,"plural"]],"$estive":[["estar","indicativo:pretérito perfeito",1,"singular"]],"$estiveste":[["estar","indicativo:pretérito perfeito",2,"singular"]],"$esteve":[["estar","indicativo:pretérito perfeito",3,"singular"]],"$estivemos":[["estar","indicativo:pretérito perfeito",1,"plural"]],"$estivestes":[["estar","indicativo:pretérito perfeito",2,"plural"]],"$estiveram":[["estar","indicativo:pretérito perfeito",3,"plural"]],"$estava":[["estar","indicativo:pretérito imperfeito",1,"singular"],["estar","indicativo:pretérito imperfeito",3,"singular"]],"$estavas":[["estar","indicativo:pretérito imperfeito",2,"singular"]],"$estávamos":[["estar","indicativo:pretérito imperfeito",1,"plural"]],"$estáveis":[["estar","indicativo:pretérito imperfeito",2,"plural"]],"$estavam":[["estar","indicativo:pretérito imperfeito",3,"plural"]],"$estarei":[["estar","indicativo:futuro do presente",1,"singular"]],"$estarás":[["estar","indicativo:futuro do presente",2,"singular"]],"$estará":[["estar","indicativo:futuro do presente",3,"singular"]],"$estaremos":[["estar","indicativo:futuro do presente",1,"plural"]],"$estareis":[["estar","indicativo:futuro do presente",2,"plural"]],"$estarão":[["estar","indicativo:futuro do presente",3,"plural"]],"$estaria":[["estar","indicativo:futuro do pretérito",1,"singular"],["estar","indicativo:futuro do pretérito",3,"singular"]],"$estarias":[["estar","indicativo:futuro do pretérito",2,"singular"]],"$estaríamos":[["estar","indicativo:futuro do pretérito",1,"plural"]],"$estaríeis":[["estar","indicativo:futuro do pretérito",2,"plural"]],"$estariam":[["estar","indicativo:futuro do pretérito",3,"plural"]],"$esteja":[["estar","subjuntivo:presente do subjuntivo",1,"singular"],["estar","subjuntivo:presente do subjuntivo",3,"singular"]],"$estejas":[["estar","subjuntivo:presente do subjuntivo",2,"singular"]],"$estejamos":[["estar","subjuntivo:presente do subjuntivo",1,"plural"]],"$estejais":[["estar","subjuntivo:presente do subjuntivo",2,"plural"]],"$estejam":[["estar","subjuntivo:presente do subjuntivo",3,"plural"]],"$estivesse":[["estar","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["estar","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$estivesses":[["estar","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$estivéssemos":[["estar","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$estivésseis":[["estar","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$estivessem":[["estar","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$estiver":[["estar","subjuntivo:futuro do subjuntivo",1,"singular"],["estar","subjuntivo:futuro do subjuntivo",3,"singular"]],"$estiveres":[["estar","subjuntivo:futuro do subjuntivo",2,"singular"]],"$estivermos":[["estar","subjuntivo:futuro do subjuntivo",1,"plural"]],"$estiverdes":[["estar","subjuntivo:futuro do subjuntivo",2,"plural"]],"$estiverem":[["estar","subjuntivo:futuro do subjuntivo",3,"plural"]],"$tenho":[["ter","indicativo:presente",1,"singular"]],"$tens":[["ter","indicativo:presente",2,"singular"]],"$tem":[["ter","indicativo:presente",3,"singular"]],"$temos":[["ter","indicativo:presente",1,"plural"]],"$tendes":[["ter","indicativo:presente",2,"plural"]],"$têm":[["ter","indicativo:presente",3,"plural"]],"$tive":[["ter","indicativo:pretérito perfeito",1,"singular"]],"$tiveste":[["ter","indicativo:pretérito perfeito",2,"singular"]],"$teve":[["ter","indicativo:pretérito perfeito",3,"singular"]],"$tivemos":[["ter","indicativo:pretérito perfeito",1,"plural"]],"$tivestes":[["ter","indicativo:pretérito perfeito",2,"plural"]],"$tiveram":[["ter","indicativo:pretérito perfeito",3,"plural"]],"$tinha":[["ter","indicativo:pretérito imperfeito",1,"singular"],["ter","indicativo:pretérito imperfeito",3,"singular"]],"$tinhas":[["ter","indicativo:pretérito imperfeito",2,"singular"]],"$tínhamos":[["ter","indicativo:pretérito imperfeito",1,"plural"]],"$tínheis":[["ter","indicativo:pretérito imperfeito",2,"plural"]],"$tinham":[["ter","indicativo:pretérito imperfeito",3,"plural"]],"$terei":[["ter","indicativo:futuro do presente",1,"singular"]],"$terás":[["ter","indicativo:futuro do presente",2,"singular"]],"$terá":[["ter","indicativo:futuro do presente",3,"singular"]],"$teremos":[["ter","indicativo:futuro do presente",1,"plural"]],"$tereis":[["ter","indicativo:futuro do presente",2,"plural"]],"$terão":[["ter","indicativo:futuro do presente",3,"plural"]],"$teria":[["ter","indicativo:futuro do pretérito",1,"singular"],["ter","indicativo:futuro do pretérito",3,"singular"]],"$terias":[["ter","indicativo:futuro do pretérito",2,"singular"]],"$teríamos":[["ter","indicativo:futuro do pretérito",1,"plural"]],"$teríeis":[["ter","indicativo:futuro do pretérito",2,"plural"]],"$teriam":[["ter","indicativo:futuro do pretérito",3,"plural"]],"$tenha":[["ter","subjuntivo:presente do subjuntivo",1,"singular"],["ter","subjuntivo:presente do subjuntivo",3,"singular"]],"$tenhas":[["ter","subjuntivo:presente do subjuntivo",2,"singular"]],"$tenhamos":[["ter","subjuntivo:presente do subjuntivo",1,"plural"]],"$tenhais":[["ter","subjuntivo:presente do subjuntivo",2,"plural"]],"$tenham":[["ter","subjuntivo:presente do subjuntivo",3,"plural"]],"$tivesse":[["ter","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["ter","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$tivesses":[["ter","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$tivéssemos":[["ter","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$tivésseis":[["ter","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$tivessem":[["ter","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$tiver":[["ter","subjuntivo:futuro do subjuntivo",1,"singular"],["ter","subjuntivo:futuro do subjuntivo",3,"singular"]],"$tiveres":[["ter","subjuntivo:futuro do subjuntivo",2,"singular"]],"$tivermos":[["ter","subjuntivo:futuro do subjuntivo",1,"plural"]],"$tiverdes":[["ter","subjuntivo:futuro do subjuntivo",2,"plural"]],"$tiverem":[["ter","subjuntivo:futuro do subjuntivo",3,"plural"]],"$hei":[["haver","indicativo:presente",1,"singular"]],"$hás":[["haver","indicativo:presente",2,"singular"]],"$há":[["haver","indicativo:presente",3,"singular"]],"$havemos":[["haver","indicativo:presente",1,"plural"]],"$haveis":[["haver","indicativo:presente",2,"plural"]],"$hão":[["haver","indicativo:presente",3,"plural"]],"$houve":[["haver","indicativo:pretérito perfeito",1,"singular"],["haver","indicativo:pretérito perfeito",3,"singular"]],"$houveste":[["haver","indicativo:pretérito perfeito",2,"singular"]],"$houvemos":[["haver","indicativo:pretérito perfeito",1,"plural"]],"$houvestes":[["haver","indicativo:pretérito perfeito",2,"plural"]],"$houveram":[["haver","indicativo:pretérito perfeito",3,"plural"]],"$havia":[["haver","indicativo:pretérito imperfeito",1,"singular"],["haver","indicativo:pretérito imperfeito",3,"singular"]],"$havias":[["haver","indicativo:pretérito imperfeito",2,"singular"]],"$havíamos":[["haver","indicativo:pretérito imperfeito",1,"plural"]],"$havíeis":[["haver","indicativo:pretérito imperfeito",2,"plural"]],"$haviam":[["haver","indicativo:pretérito imperfeito",3,"plural"]],"$haverei":[["haver","indicativo:futuro do presente",1,"singular"]],"$haverás":[["haver","indicativo:futuro do presente",2,"singular"]],"$haverá":[["haver","indicativo:futuro do presente",3,"singular"]],"$haveremos":[["haver","indicativo:futuro do presente",1,"plural"]],"$havereis":[["haver","indicativo:futuro do presente",2,"plural"]],"$haverão":[["haver","indicativo:futuro do presente",3,"plural"]],"$haveria":[["haver","indicativo:futuro do pretérito",1,"singular"],["haver","indicativo:futuro do pretérito",3,"singular"]],"$haverias":[["haver","indicativo:futuro do pretérito",2,"singular"]],"$haveríamos":[["haver","indicativo:futuro do pretérito",1,"plural"]],"$haveríeis":[["haver","indicativo:futuro do pretérito",2,"plural"]],"$haveriam":[["haver","indicativo:futuro do pretérito",3,"plural"]],"$haja":[["haver","subjuntivo:presente do subjuntivo",1,"singular"],["haver","subjuntivo:presente do subjuntivo",3,"singular"]],"$hajas":[["haver","subjuntivo:presente do subjuntivo",2,"singular"]],"$hajamos":[["haver","subjuntivo:presente do subjuntivo",1,"plural"]],"$hajais":[["haver","subjuntivo:presente do subjuntivo",2,"plural"]],"$hajam":[["haver","subjuntivo:presente do subjuntivo",3,"plural"]],"$houvesse":[["haver","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["haver","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$houvesses":[["haver","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$houvéssemos":[["haver","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$houvésseis":[["haver","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$houvessem":[["haver","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$houver":[["haver","subjuntivo:futuro do subjuntivo",1,"singular"],["haver","subjuntivo:futuro do subjuntivo",3,"singular"]],"$houveres":[["haver","subjuntivo:futuro do subjuntivo",2,"singular"]],"$houvermos":[["haver","subjuntivo:futuro do subjuntivo",1,"plural"]],"$houverdes":[["haver","subjuntivo:futuro do subjuntivo",2,"plural"]],"$houverem":[["haver","subjuntivo:futuro do subjuntivo",3,"plural"]],"$vou":[["ir","indicativo:presente",1,"singular"]],"$vais":[["ir","indicativo:presente",2,"singular"]],"$vai":[["ir","indicativo:presente",3,"singular"]],"$vamos":[["ir","indicativo:presente",1,"plural"],["ir","subjuntivo:presente do subjuntivo",1,"plural"]],"$ides":[["ir","indicativo:presente",2,"plural"]],"$vão":[["ir","indicativo:presente",3,"plural"],["ir","subjuntivo:presente do subjuntivo",3,"plural"]],"$ia":[["ir","indicativo:pretérito imperfeito",1,"singular"],["ir","indicativo:pretérito imperfeito",3,"singular"]],"$ias":[["ir","indicativo:pretérito imperfeito",2,"singular"]],"$íamos":[["ir","indicativo:pretérito imperfeito",1,"plural"]],"$íeis":[["ir","indicativo:pretérito imperfeito",2,"plural"]],"$iam":[["ir","indicativo:pretérito imperfeito",3,"plural"]],"$irei":[["ir","indicativo:futuro do presente",1,"singular"]],"$irás":[["ir","indicativo:futuro do presente",2,"singular"]],"$irá":[["ir","indicativo:futuro do presente",3,"singular"]],"$iremos":[["ir","indicativo:futuro do presente",1,"plural"]],"$ireis":[["ir","indicativo:futuro do presente",2,"plural"]],"$irão":[["ir","indicativo:futuro do presente",3,"plural"]],"$iria":[["ir","indicativo:futuro do pretérito",1,"singular"],["ir","indicativo:futuro do pretérito",3,"singular"]],"$irias":[["ir","indicativo:futuro do pretérito",2,"singular"]],"$iríamos":[["ir","indicativo:futuro do pretérito",1,"plural"]],"$iríeis":[["ir","indicativo:futuro do pretérito",2,"plural"]],"$iriam":[["ir","indicativo:futuro do pretérito",3,"plural"]],"$vá":[["ir","subjuntivo:presente do subjuntivo",1,"singular"],["ir","subjuntivo:presente do subjuntivo",3,"singular"]],"$vás":[["ir","subjuntivo:presente do subjuntivo",2,"singular"]],"$vades":[["ir","subjuntivo:presente do subjuntivo",2,"plural"]],"$venho":[["vir","indicativo:presente",1,"singular"]],"$vens":[["vir","indicativo:presente",2,"singular"]],"$vem":[["vir","indicativo:presente",3,"singular"]],"$vimos":[["vir","indicativo:presente",1,"plural"],["ver","indicativo:pretérito perfeito",1,"plural"]],"$vindes":[["vir","indicativo:presente",2,"plural"]],"$vêm":[["vir","indicativo:presente",3,"plural"]],"$vim":[["vir","indicativo:pretérito perfeito",1,"singular"]],"$vieste":[["vir","indicativo:pretérito perfeito",2,"singular"]],"$veio":[["vir","indicativo:pretérito perfeito",3,"singular"]],"$viemos":[["vir","indicativo:pretérito perfeito",1,"plural"]],"$viestes":[["vir","indicativo:pretérito perfeito",2,"plural"]],"$vieram":[["vir","indicativo:pretérito perfeito",3,"plural"]],"$vinha":[["vir","indicativo:pretérito imperfeito",1,"singular"],["vir","indicativo:pretérito imperfeito",3,"singular"]],"$vinhas":[["vir","indicativo:pretérito imperfeito",2,"singular"]],"$vínhamos":[["vir","indicativo:pretérito imperfeito",1,"plural"]],"$vínheis":[["vir","indicativo:pretérito imperfeito",2,"plural"]],"$vinham":[["vir","indicativo:pretérito imperfeito",3,"plural"]],"$virei":[["vir","indicativo:futuro do presente",1,"singular"]],"$virás":[["vir","indicativo:futuro do presente",2,"singular"]],"$virá":[["vir","indicativo:futuro do presente",3,"singular"]],"$viremos":[["vir","indicativo:futuro do presente",1,"plural"]],"$vireis":[["vir","indicativo:futuro do presente",2,"plural"]],"$virão":[["vir","indicativo:futuro do presente",3,"plural"]],"$viria":[["vir","indicativo:futuro do pretérito",1,"singular"],["vir","indicativo:futuro do pretérito",3,"singular"]],"$virias":[["vir","indicativo:futuro do pretérito",2,"singular"]],"$viríamos":[["vir","indicativo:futuro do pretérito",1,"plural"]],"$viríeis":[["vir","indicativo:futuro do pretérito",2,"plural"]],"$viriam":[["vir","indicativo:futuro do pretérito",3,"plural"]],"$venha":[["vir","subjuntivo:presente do subjuntivo",1,"singular"],["vir","subjuntivo:presente do subjuntivo",3,"singular"]],"$venhas":[["vir","subjuntivo:presente do subjuntivo",2,"singular"]],"$venhamos":[["vir","subjuntivo:presente do subjuntivo",1,"plural"]],"$venhais":[["vir","subjuntivo:presente do subjuntivo",2,"plural"]],"$venham":[["vir","subjuntivo:presente do subjuntivo",3,"plural"]],"$viesse":[["vir","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["vir","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$viesses":[["vir","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$viéssemos":[["vir","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$viésseis":[["vir","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$viessem":[["vir","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$vier":[["vir","subjuntivo:futuro do subjuntivo",1,"singular"],["vir","subjuntivo:futuro do subjuntivo",3,"singular"]],"$vieres":[["vir","subjuntivo:futuro do subjuntivo",2,"singular"]],"$viermos":[["vir","subjuntivo:futuro do subjuntivo",1,"plural"]],"$vierdes":[["vir","subjuntivo:futuro do subjuntivo",2,"plural"]],"$vierem":[["vir","subjuntivo:futuro do subjuntivo",3,"plural"]],"$ponho":[["pôr","indicativo:presente",1,"singular"]],"$pões":[["pôr","indicativo:presente",2,"singular"]],"$põe":[["pôr","indicativo:presente",3,"singular"]],"$pomos":[["pôr","indicativo:presente",1,"plural"]],"$pondes":[["pôr","indicativo:presente",2,"plural"]],"$põem":[["pôr","indicativo:presente",3,"plural"]],"$pus":[["pôr","indicativo:pretérito perfeito",1,"singular"]],"$puseste":[["pôr","indicativo:pretérito perfeito",2,"singular"]],"$pôs":[["pôr","indicativo:pretérito perfeito",3,"singular"]],"$pusemos":[["pôr","indicativo:pretérito perfeito",1,"plural"]],"$pusestes":[["pôr","indicativo:pretérito perfeito",2,"plural"]],"$puseram":[["pôr","indicativo:pretérito perfeito",3,"plural"]],"$punha":[["pôr","indicativo:pretérito imperfeito",1,"singular"],["pôr","indicativo:pretérito imperfeito",3,"singular"]],"$punhas":[["pôr","indicativo:pretérito imperfeito",2,"singular"]],"$púnhamos":[["pôr","indicativo:pretérito imperfeito",1,"plural"]],"$púnheis":[["pôr","indicativo:pretérito imperfeito",2,"plural"]],"$punham":[["pôr","indicativo:pretérito imperfeito",3,"plural"]],"$porei":[["pôr","indicativo:futuro do presente",1,"singular"]],"$porás":[["pôr","indicativo:futuro do presente",2,"singular"]],"$porá":[["pôr","indicativo:futuro do presente",3,"singular"]],"$poremos":[["pôr","indicativo:futuro do presente",1,"plural"]],"$poreis":[["pôr","indicativo:futuro do presente",2,"plural"]],"$porão":[["pôr","indicativo:futuro do presente",3,"plural"]],"$poria":[["pôr","indicativo:futuro do pretérito",1,"singular"],["pôr","indicativo:futuro do pretérito",3,"singular"]],"$porias":[["pôr","indicativo:futuro do pretérito",2,"singular"]],"$poríamos":[["pôr","indicativo:futuro do pretérito",1,"plural"]],"$poríeis":[["pôr","indicativo:futuro do pretérito",2,"plural"]],"$poriam":[["pôr","indicativo:futuro do pretérito",3,"plural"]],"$ponha":[["pôr","subjuntivo:presente do subjuntivo",1,"singular"],["pôr","subjuntivo:presente do subjuntivo",3,"singular"]],"$ponhas":[["pôr","subjuntivo:presente do subjuntivo",2,"singular"]],"$ponhamos":[["pôr","subjuntivo:presente do subjuntivo",1,"plural"]],"$ponhais":[["pôr","subjuntivo:presente do subjuntivo",2,"plural"]],"$ponham":[["pôr","subjuntivo:presente do subjuntivo",3,"plural"]],"$pusesse":[["pôr","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["pôr","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$pusesses":[["pôr","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$puséssemos":[["pôr","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$pusésseis":[["pôr","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$pusessem":[["pôr","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$puser":[["pôr","subjuntivo:futuro do subjuntivo",1,"singular"],["pôr","subjuntivo:futuro do subjuntivo",3,"singular"]],"$puseres":[["pôr","subjuntivo:futuro do subjuntivo",2,"singular"]],"$pusermos":[["pôr","subjuntivo:futuro do subjuntivo",1,"plural"]],"$puserdes":[["pôr","subjuntivo:futuro do subjuntivo",2,"plural"]],"$puserem":[["pôr","subjuntivo:futuro do subjuntivo",3,"plural"]],"$faço":[["fazer","indicativo:presente",1,"singular"]],"$fazes":[["fazer","indicativo:presente",2,"singular"]],"$faz":[["fazer","indicativo:presente",3,"singular"]],"$fazemos":[["fazer","indicativo:presente",1,"plural"]],"$fazeis":[["fazer","indicativo:presente",2,"plural"]],"$fazem":[["fazer","indicativo:presente",3,"plural"]],"$fiz":[["fazer","indicativo:pretérito perfeito",1,"singular"]],"$fizeste":[["fazer","indicativo:pretérito perfeito",2,"singular"]],"$fez":[["fazer","indicativo:pretérito perfeito",3,"singular"]],"$fizemos":[["fazer","indicativo:pretérito perfeito",1,"plural"]],"$fizestes":[["fazer","indicativo:pretérito perfeito",2,"plural"]],"$fizeram":[["fazer","indicativo:pretérito perfeito",3,"plural"]],"$fazia":[["fazer","indicativo:pretérito imperfeito",1,"singular"],["fazer","indicativo:pretérito imperfeito",3,"singular"]],"$fazias":[["fazer","indicativo:pretérito imperfeito",2,"singular"]],"$fazíamos":[["fazer","indicativo:pretérito imperfeito",1,"plural"]],"$fazíeis":[["fazer","indicativo:pretérito imperfeito",2,"plural"]],"$faziam":[["fazer","indicativo:pretérito imperfeito",3,"plural"]],"$farei":[["fazer","indicativo:futuro do presente",1,"singular"]],"$farás":[["fazer","indicativo:futuro do presente",2,"singular"]],"$fará":[["fazer","indicativo:futuro do presente",3,"singular"]],"$faremos":[["fazer","indicativo:futuro do presente",1,"plural"]],"$fareis":[["fazer","indicativo:futuro do presente",2,"plural"]],"$farão":[["fazer","indicativo:futuro do presente",3,"plural"]],"$faria":[["fazer","indicativo:futuro do pretérito",1,"singular"],["fazer","indicativo:futuro do pretérito",3,"singular"]],"$farias":[["fazer","indicativo:futuro do pretérito",2,"singular"]],"$faríamos":[["fazer","indicativo:futuro do pretérito",1,"plural"]],"$faríeis":[["fazer","indicativo:futuro do pretérito",2,"plural"]],"$fariam":[["fazer","indicativo:futuro do pretérito",3,"plural"]],"$faça":[["fazer","subjuntivo:presente do subjuntivo",1,"singular"],["fazer","subjuntivo:presente do subjuntivo",3,"singular"]],"$faças":[["fazer","subjuntivo:presente do subjuntivo",2,"singular"]],"$façamos":[["fazer","subjuntivo:presente do subjuntivo",1,"plural"]],"$façais":[["fazer","subjuntivo:presente do subjuntivo",2,"plural"]],"$façam":[["fazer","subjuntivo:presente do subjuntivo",3,"plural"]],"$fizesse":[["fazer","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["fazer","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$fizesses":[["fazer","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$fizéssemos":[["fazer","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$fizésseis":[["fazer","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$fizessem":[["fazer","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$fizer":[["fazer","subjuntivo:futuro do subjuntivo",1,"singular"],["fazer","subjuntivo:futuro do subjuntivo",3,"singular"]],"$fizeres":[["fazer","subjuntivo:futuro do subjuntivo",2,"singular"]],"$fizermos":[["fazer","subjuntivo:futuro do subjuntivo",1,"plural"]],"$fizerdes":[["fazer","subjuntivo:futuro do subjuntivo",2,"plural"]],"$fizerem":[["fazer","subjuntivo:futuro do subjuntivo",3,"plural"]],"$digo":[["dizer","indicativo:presente",1,"singular"]],"$dizes":[["dizer","indicativo:presente",2,"singular"]],"$diz":[["dizer","indicativo:presente",3,"singular"]],"$dizemos":[["dizer","indicativo:presente",1,"plural"]],"$dizeis":[["dizer","indicativo:presente",2,"plural"]],"$dizem":[["dizer","indicativo:presente",3,"plural"]],"$disse":[["dizer","indicativo:pretérito perfeito",1,"singular"],["dizer","indicativo:pretérito perfeito",3,"singular"]],"$disseste":[["dizer","indicativo:pretérito perfeito",2,"singular"]],"$dissemos":[["dizer","indicativo:pretérito perfeito",1,"plural"]],"$dissestes":[["dizer","indicativo:pretérito perfeito",2,"plural"]],"$disseram":[["dizer","indicativo:pretérito perfeito",3,"plural"]],"$dizia":[["dizer","indicativo:pretérito imperfeito",1,"singular"],["dizer","indicativo:pretérito imperfeito",3,"singular"]],"$dizias":[["dizer","indicativo:pretérito imperfeito",2,"singular"]],"$dizíamos":[["dizer","indicativo:pretérito imperfeito",1,"plural"]],"$dizíeis":[["dizer","indicativo:pretérito imperfeito",2,"plural"]],"$diziam":[["dizer","indicativo:pretérito imperfeito",3,"plural"]],"$direi":[["dizer","indicativo:futuro do presente",1,"singular"]],"$dirás":[["dizer","indicativo:futuro do presente",2,"singular"]],"$dirá":[["dizer","indicativo:futuro do presente",3,"singular"]],"$diremos":[["dizer","indicativo:futuro do presente",1,"plural"]],"$direis":[["dizer","indicativo:futuro do presente",2,"plural"]],"$dirão":[["dizer","indicativo:futuro do presente",3,"plural"]],"$diria":[["dizer","indicativo:futuro do pretérito",1,"singular"],["dizer","indicativo:futuro do pretérito",3,"singular"]],"$dirias":[["dizer","indicativo:futuro do pretérito",2,"singular"]],"$diríamos":[["dizer","indicativo:futuro do pretérito",1,"plural"]],"$diríeis":[["dizer","indicativo:futuro do pretérito",2,"plural"]],"$diriam":[["dizer","indicativo:futuro do pretérito",3,"plural"]],"$diga":[["dizer","subjuntivo:presente do subjuntivo",1,"singular"],["dizer","subjuntivo:presente do subjuntivo",3,"singular"]],"$digas":[["dizer","subjuntivo:presente do subjuntivo",2,"singular"]],"$digamos":[["dizer","subjuntivo:presente do subjuntivo",1,"plural"]],"$digais":[["dizer","subjuntivo:presente do subjuntivo",2,"plural"]],"$digam":[["dizer","subjuntivo:presente do subjuntivo",3,"plural"]],"$dissesse":[["dizer","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["dizer","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$dissesses":[["dizer","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$disséssemos":[["dizer","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$dissésseis":[["dizer","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$dissessem":[["dizer","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$disser":[["dizer","subjuntivo:futuro do subjuntivo",1,"singular"],["dizer","subjuntivo:futuro do subjuntivo",3,"singular"]],"$disseres":[["dizer","subjuntivo:futuro do subjuntivo",2,"singular"]],"$dissermos":[["dizer","subjuntivo:futuro do subjuntivo",1,"plural"]],"$disserdes":[["dizer","subjuntivo:futuro do subjuntivo",2,"plural"]],"$disserem":[["dizer","subjuntivo:futuro do subjuntivo",3,"plural"]],"$trago":[["trazer","indicativo:presente",1,"singular"]],"$trazes":[["trazer","indicativo:presente",2,"singular"]],"$traz":[["trazer","indicativo:presente",3,"singular"]],"$trazemos":[["trazer","indicativo:presente",1,"plural"]],"$trazeis":[["trazer","indicativo:presente",2,"plural"]],"$trazem":[["trazer","indicativo:presente",3,"plural"]],"$trouxe":[["trazer","indicativo:pretérito perfeito",1,"singular"],["trazer","indicativo:pretérito perfeito",3,"singular"]],"$trouxeste":[["trazer","indicativo:pretérito perfeito",2,"singular"]],"$trouxemos":[["trazer","indicativo:pretérito perfeito",1,"plural"]],"$trouxestes":[["trazer","indicativo:pretérito perfeito",2,"plural"]],"$trouxeram":[["trazer","indicativo:pretérito perfeito",3,"plural"]],"$trazia":[["trazer","indicativo:pretérito imperfeito",1,"singular"],["trazer","indicativo:pretérito imperfeito",3,"singular"]],"$trazias":[["trazer","indicativo:pretérito imperfeito",2,"singular"]],"$trazíamos":[["trazer","indicativo:pretérito imperfeito",1,"plural"]],"$trazíeis":[["trazer","indicativo:pretérito imperfeito",2,"plural"]],"$traziam":[["trazer","indicativo:pretérito imperfeito",3,"plural"]],"$trarei":[["trazer","indicativo:futuro do presente",1,"singular"]],"$trarás":[["trazer","indicativo:futuro do presente",2,"singular"]],"$trará":[["trazer","indicativo:futuro do presente",3,"singular"]],"$traremos":[["trazer","indicativo:futuro do presente",1,"plural"]],"$trareis":[["trazer","indicativo:futuro do presente",2,"plural"]],"$trarão":[["trazer","indicativo:futuro do presente",3,"plural"]],"$traria":[["trazer","indicativo:futuro do pretérito",1,"singular"],["trazer","indicativo:futuro do pretérito",3,"singular"]],"$trarias":[["trazer","indicativo:futuro do pretérito",2,"singular"]],"$traríamos":[["trazer","indicativo:futuro do pretérito",1,"plural"]],"$traríeis":[["trazer","indicativo:futuro do pretérito",2,"plural"]],"$trariam":[["trazer","indicativo:futuro do pretérito",3,"plural"]],"$traga":[["trazer","subjuntivo:presente do subjuntivo",1,"singular"],["trazer","subjuntivo:presente do subjuntivo",3,"singular"]],"$tragas":[["trazer","subjuntivo:presente do subjuntivo",2,"singular"]],"$tragamos":[["trazer","subjuntivo:presente do subjuntivo",1,"plural"]],"$tragais":[["trazer","subjuntivo:presente do subjuntivo",2,"plural"]],"$tragam":[["trazer","subjuntivo:presente do subjuntivo",3,"plural"]],"$trouxesse":[["trazer","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["trazer","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$trouxesses":[["trazer","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$trouxéssemos":[["trazer","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$trouxésseis":[["trazer","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$trouxessem":[["trazer","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$trouxer":[["trazer","subjuntivo:futuro do subjuntivo",1,"singular"],["trazer","subjuntivo:futuro do subjuntivo",3,"singular"]],"$trouxeres":[["trazer","subjuntivo:futuro do subjuntivo",2,"singular"]],"$trouxermos":[["trazer","subjuntivo:futuro do subjuntivo",1,"plural"]],"$trouxerdes":[["trazer","subjuntivo:futuro do subjuntivo",2,"plural"]],"$trouxerem":[["trazer","subjuntivo:futuro do subjuntivo",3,"plural"]],"$posso":[["poder","indicativo:presente",1,"singular"]],"$podes":[["poder","indicativo:presente",2,"singular"]],"$pode":[["poder","indicativo:presente",3,"singular"]],"$podemos":[["poder","indicativo:presente",1,"plural"]],"$podeis":[["poder","indicativo:presente",2,"plural"]],"$podem":[["poder","indicativo:presente",3,"plural"]],"$pude":[["poder","indicativo:pretérito perfeito",1,"singular"]],"$pudeste":[["poder","indicativo:pretérito perfeito",2,"singular"]],"$pôde":[["poder","indicativo:pretérito perfeito",3,"singular"]],"$pudemos":[["poder","indicativo:pretérito perfeito",1,"plural"]],"$pudestes":[["poder","indicativo:pretérito perfeito",2,"plural"]],"$puderam":[["poder","indicativo:pretérito perfeito",3,"plural"]],"$podia":[["poder","indicativo:pretérito imperfeito",1,"singular"],["poder","indicativo:pretérito imperfeito",3,"singular"]],"$podias":[["poder","indicativo:pretérito imperfeito",2,"singular"]],"$podíamos":[["poder","indicativo:pretérito imperfeito",1,"plural"]],"$podíeis":[["poder","indicativo:pretérito imperfeito",2,"plural"]],"$podiam":[["poder","indicativo:pretérito imperfeito",3,"plural"]],"$poderei":[["poder","indicativo:futuro do presente",1,"singular"]],"$poderás":[["poder","indicativo:futuro do presente",2,"singular"]],"$poderá":[["poder","indicativo:futuro do presente",3,"singular"]],"$poderemos":[["poder","indicativo:futuro do presente",1,"plural"]],"$podereis":[["poder","indicativo:futuro do presente",2,"plural"]],"$poderão":[["poder","indicativo:futuro do presente",3,"plural"]],"$poderia":[["poder","indicativo:futuro do pretérito",1,"singular"],["poder","indicativo:futuro do pretérito",3,"singular"]],"$poderias":[["poder","indicativo:futuro do pretérito",2,"singular"]],"$poderíamos":[["poder","indicativo:futuro do pretérito",1,"plural"]],"$poderíeis":[["poder","indicativo:futuro do pretérito",2,"plural"]],"$poderiam":[["poder","indicativo:futuro do pretérito",3,"plural"]],"$possa":[["poder","subjuntivo:presente do subjuntivo",1,"singular"],["poder","subjuntivo:presente do subjuntivo",3,"singular"]],"$possas":[["poder","subjuntivo:presente do subjuntivo",2,"singular"]],"$possamos":[["poder","subjuntivo:presente do subjuntivo",1,"plural"]],"$possais":[["poder","subjuntivo:presente do subjuntivo",2,"plural"]],"$possam":[["poder","subjuntivo:presente do subjuntivo",3,"plural"]],"$pudesse":[["poder","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["poder","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$pudesses":[["poder","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$pudéssemos":[["poder","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$pudésseis":[["poder","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$pudessem":[["poder","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$puder":[["poder","subjuntivo:futuro do subjuntivo",1,"singular"],["poder","subjuntivo:futuro do subjuntivo",3,"singular"]],"$puderes":[["poder","subjuntivo:futuro do subjuntivo",2,"singular"]],"$pudermos":[["poder","subjuntivo:futuro do subjuntivo",1,"plural"]],"$puderdes":[["poder","subjuntivo:futuro do subjuntivo",2,"plural"]],"$puderem":[["poder","subjuntivo:futuro do subjuntivo",3,"plural"]],"$quero":[["querer","indicativo:presente",1,"singular"]],"$queres":[["querer","indicativo:presente",2,"singular"]],"$quer":[["querer","indicativo:presente",3,"singular"]],"$queremos":[["querer","indicativo:presente",1,"plural"]],"$quereis":[["querer","indicativo:presente",2,"plural"]],"$querem":[["querer","indicativo:presente",3,"plural"]],"$quis":[["querer","indicativo:pretérito perfeito",1,"singular"],["querer","indicativo:pretérito perfeito",3,"singular"]],"$quiseste":[["querer","indicativo:pretérito perfeito",2,"singular"]],"$quisemos":[["querer","indicativo:pretérito perfeito",1,"plural"]],"$quisestes":[["querer","indicativo:pretérito perfeito",2,"plural"]],"$quiseram":[["querer","indicativo:pretérito perfeito",3,"plural"]],"$queria":[["querer","indicativo:pretérito imperfeito",1,"singular"],["querer","indicativo:pretérito imperfeito",3,"singular"]],"$querias":[["querer","indicativo:pretérito imperfeito",2,"singular"]],"$queríamos":[["querer","indicativo:pretérito imperfeito",1,"plural"]],"$queríeis":[["querer","indicativo:pretérito imperfeito",2,"plural"]],"$queriam":[["querer","indicativo:pretérito imperfeito",3,"plural"]],"$quererei":[["querer","indicativo:futuro do presente",1,"singular"]],"$quererás":[["querer","indicativo:futuro do presente",2,"singular"]],"$quererá":[["querer","indicativo:futuro do presente",3,"singular"]],"$quereremos":[["querer","indicativo:futuro do presente",1,"plural"]],"$querereis":[["querer","indicativo:futuro do presente",2,"plural"]],"$quererão":[["querer","indicativo:futuro do presente",3,"plural"]],"$quereria":[["querer","indicativo:futuro do pretérito",1,"singular"],["querer","indicativo:futuro do pretérito",3,"singular"]],"$quererias":[["querer","indicativo:futuro do pretérito",2,"singular"]],"$quereríamos":[["querer","indicativo:futuro do pretérito",1,"plural"]],"$quereríeis":[["querer","indicativo:futuro do pretérito",2,"plural"]],"$quereriam":[["querer","indicativo:futuro do pretérito",3,"plural"]],"$queira":[["querer","subjuntivo:presente do subjuntivo",1,"singular"],["querer","subjuntivo:presente do subjuntivo",3,"singular"]],"$queiras":[["querer","subjuntivo:presente do subjuntivo",2,"singular"]],"$queiramos":[["querer","subjuntivo:presente do subjuntivo",1,"plural"]],"$queirais":[["querer","subjuntivo:presente do subjuntivo",2,"plural"]],"$queiram":[["querer","subjuntivo:presente do subjuntivo",3,"plural"]],"$quisesse":[["querer","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["querer","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$quisesses":[["querer","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$quiséssemos":[["querer","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$quisésseis":[["querer","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$quisessem":[["querer","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$quiser":[["querer","subjuntivo:futuro do subjuntivo",1,"singular"],["querer","subjuntivo:futuro do subjuntivo",3,"singular"]],"$quiseres":[["querer","subjuntivo:futuro do subjuntivo",2,"singular"]],"$quisermos":[["querer","subjuntivo:futuro do subjuntivo",1,"plural"]],"$quiserdes":[["querer","subjuntivo:futuro do subjuntivo",2,"plural"]],"$quiserem":[["querer","subjuntivo:futuro do subjuntivo",3,"plural"]],"$sei":[["saber","indicativo:presente",1,"singular"]],"$sabes":[["saber","indicativo:presente",2,"singular"]],"$sabe":[["saber","indicativo:presente",3,"singular"]],"$sabemos":[["saber","indicativo:presente",1,"plural"]],"$sabeis":[["saber","indicativo:presente",2,"plural"]],"$sabem":[["saber","indicativo:presente",3,"plural"]],"$soube":[["saber","indicativo:pretérito perfeito",1,"singular"],["saber","indicativo:pretérito perfeito",3,"singular"]],"$soubeste":[["saber","indicativo:pretérito perfeito",2,"singular"]],"$soubemos":[["saber","indicativo:pretérito perfeito",1,"plural"]],"$soubestes":[["saber","indicativo:pretérito perfeito",2,"plural"]],"$souberam":[["saber","indicativo:pretérito perfeito",3,"plural"]],"$sabia":[["saber","indicativo:pretérito imperfeito",1,"singular"],["saber","indicativo:pretérito imperfeito",3,"singular"]],"$sabias":[["saber","indicativo:pretérito imperfeito",2,"singular"]],"$sabíamos":[["saber","indicativo:pretérito imperfeito",1,"plural"]],"$sabíeis":[["saber","indicativo:pretérito imperfeito",2,"plural"]],"$sabiam":[["saber","indicativo:pretérito imperfeito",3,"plural"]],"$saberei":[["saber","indicativo:futuro do presente",1,"singular"]],"$saberás":[["saber","indicativo:futuro do presente",2,"singular"]],"$saberá":[["saber","indicativo:futuro do presente",3,"singular"]],"$saberemos":[["saber","indicativo:futuro do presente",1,"plural"]],"$sabereis":[["saber","indicativo:futuro do presente",2,"plural"]],"$saberão":[["saber","indicativo:futuro do presente",3,"plural"]],"$saberia":[["saber","indicativo:futuro do pretérito",1,"singular"],["saber","indicativo:futuro do pretérito",3,"singular"]],"$saberias":[["saber","indicativo:futuro do pretérito",2,"singular"]],"$saberíamos":[["saber","indicativo:futuro do pretérito",1,"plural"]],"$saberíeis":[["saber","indicativo:futuro do pretérito",2,"plural"]],"$saberiam":[["saber","indicativo:futuro do pretérito",3,"plural"]],"$saiba":[["saber","subjuntivo:presente do subjuntivo",1,"singular"],["saber","subjuntivo:presente do subjuntivo",3,"singular"]],"$saibas":[["saber","subjuntivo:presente do subjuntivo",2,"singular"]],"$saibamos":[["saber","subjuntivo:presente do subjuntivo",1,"plural"]],"$saibais":[["saber","subjuntivo:presente do subjuntivo",2,"plural"]],"$saibam":[["saber","subjuntivo:presente do subjuntivo",3,"plural"]],"$soubesse":[["saber","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["saber","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$soubesses":[["saber","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$soubéssemos":[["saber","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$soubésseis":[["saber","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$soubessem":[["saber","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$souber":[["saber","subjuntivo:futuro do subjuntivo",1,"singular"],["saber","subjuntivo:futuro do subjuntivo",3,"singular"]],"$souberes":[["saber","subjuntivo:futuro do subjuntivo",2,"singular"]],"$soubermos":[["saber","subjuntivo:futuro do subjuntivo",1,"plural"]],"$souberdes":[["saber","subjuntivo:futuro do subjuntivo",2,"plural"]],"$souberem":[["saber","subjuntivo:futuro do subjuntivo",3,"plural"]],"$dou":[["dar","indicativo:presente",1,"singular"]],"$dás":[["dar","indicativo:presente",2,"singular"]],"$dá":[["dar","indicativo:presente",3,"singular"]],"$damos":[["dar","indicativo:presente",1,"plural"]],"$dais":[["dar","indicativo:presente",2,"plural"]],"$dão":[["dar","indicativo:presente",3,"plural"]],"$dei":[["dar","indicativo:pretérito perfeito",1,"singular"]],"$deste":[["dar","indicativo:pretérito perfeito",2,"singular"]],"$deu":[["dar","indicativo:pretérito perfeito",3,"singular"]],"$demos":[["dar","indicativo:pretérito perfeito",1,"plural"],["dar","subjuntivo:presente do subjuntivo",1,"plural"]],"$destes":[["dar","indicativo:pretérito perfeito",2,"plural"]],"$deram":[["dar","indicativo:pretérito perfeito",3,"plural"]],"$dava":[["dar","indicativo:pretérito imperfeito",1,"singular"],["dar","indicativo:pretérito imperfeito",3,"singular"]],"$davas":[["dar","indicativo:pretérito imperfeito",2,"singular"]],"$dávamos":[["dar","indicativo:pretérito imperfeito",1,"plural"]],"$dáveis":[["dar","indicativo:pretérito imperfeito",2,"plural"]],"$davam":[["dar","indicativo:pretérito imperfeito",3,"plural"]],"$darei":[["dar","indicativo:futuro do presente",1,"singular"]],"$darás":[["dar","indicativo:futuro do presente",2,"singular"]],"$dará":[["dar","indicativo:futuro do presente",3,"singular"]],"$daremos":[["dar","indicativo:futuro do presente",1,"plural"]],"$dareis":[["dar","indicativo:futuro do presente",2,"plural"]],"$darão":[["dar","indicativo:futuro do presente",3,"plural"]],"$daria":[["dar","indicativo:futuro do pretérito",1,"singular"],["dar","indicativo:futuro do pretérito",3,"singular"]],"$darias":[["dar","indicativo:futuro do pretérito",2,"singular"]],"$daríamos":[["dar","indicativo:futuro do pretérito",1,"plural"]],"$daríeis":[["dar","indicativo:futuro do pretérito",2,"plural"]],"$dariam":[["dar","indicativo:futuro do pretérito",3,"plural"]],"$dê":[["dar","subjuntivo:presente do subjuntivo",1,"singular"],["dar","subjuntivo:presente do subjuntivo",3,"singular"]],"$dês":[["dar","subjuntivo:presente do subjuntivo",2,"singular"]],"$deis":[["dar","subjuntivo:presente do subjuntivo",2,"plural"]],"$deem":[["dar","subjuntivo:presente do subjuntivo",3,"plural"]],"$desse":[["dar","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["dar","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$desses":[["dar","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$déssemos":[["dar","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$désseis":[["dar","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$dessem":[["dar","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$der":[["dar","subjuntivo:futuro do subjuntivo",1,"singular"],["dar","subjuntivo:futuro do subjuntivo",3,"singular"]],"$deres":[["dar","subjuntivo:futuro do subjuntivo",2,"singular"]],"$dermos":[["dar","subjuntivo:futuro do subjuntivo",1,"plural"]],"$derdes":[["dar","subjuntivo:futuro do subjuntivo",2,"plural"]],"$derem":[["dar","subjuntivo:futuro do subjuntivo",3,"plural"]],"$vejo":[["ver","indicativo:presente",1,"singular"]],"$vês":[["ver","indicativo:presente",2,"singular"]],"$vê":[["ver","indicativo:presente",3,"singular"]],"$vemos":[["ver","indicativo:presente",1,"plural"]],"$vedes":[["ver","indicativo:presente",2,"plural"]],"$veem":[["ver","indicativo:presente",3,"plural"]],"$vi":[["ver","indicativo:pretérito perfeito",1,"singular"]],"$viste":[["ver","indicativo:pretérito perfeito",2,"singular"]],"$viu":[["ver","indicativo:pretérito perfeito",3,"singular"]],"$vistes":[["ver","indicativo:pretérito perfeito",2,"plural"]],"$viram":[["ver","indicativo:pretérito perfeito",3,"plural"]],"$via":[["ver","indicativo:pretérito imperfeito",1,"singular"],["ver","indicativo:pretérito imperfeito",3,"singular"]],"$vias":[["ver","indicativo:pretérito imperfeito",2,"singular"]],"$víamos":[["ver","indicativo:pretérito imperfeito",1,"plural"]],"$víeis":[["ver","indicativo:pretérito imperfeito",2,"plural"]],"$viam":[["ver","indicativo:pretérito imperfeito",3,"plural"]],"$verei":[["ver","indicativo:futuro do presente",1,"singular"]],"$verás":[["ver","indicativo:futuro do presente",2,"singular"]],"$verá":[["ver","indicativo:futuro do presente",3,"singular"]],"$veremos":[["ver","indicativo:futuro do presente",1,"plural"]],"$vereis":[["ver","indicativo:futuro do presente",2,"plural"]],"$verão":[["ver","indicativo:futuro do presente",3,"plural"]],"$veria":[["ver","indicativo:futuro do pretérito",1,"singular"],["ver","indicativo:futuro do pretérito",3,"singular"]],"$verias":[["ver","indicativo:futuro do pretérito",2,"singular"]],"$veríamos":[["ver","indicativo:futuro do pretérito",1,"plural"]],"$veríeis":[["ver","indicativo:futuro do pretérito",2,"plural"]],"$veriam":[["ver","indicativo:futuro do pretérito",3,"plural"]],"$veja":[["ver","subjuntivo:presente do subjuntivo",1,"singular"],["ver","subjuntivo:presente do subjuntivo",3,"singular"]],"$vejas":[["ver","subjuntivo:presente do subjuntivo",2,"singular"]],"$vejamos":[["ver","subjuntivo:presente do subjuntivo",1,"plural"]],"$vejais":[["ver","subjuntivo:presente do subjuntivo",2,"plural"]],"$vejam":[["ver","subjuntivo:presente do subjuntivo",3,"plural"]],"$visse":[["ver","subjuntivo:pretérito imperfeito do subjuntivo",1,"singular"],["ver","subjuntivo:pretérito imperfeito do subjuntivo",3,"singular"]],"$visses":[["ver","subjuntivo:pretérito imperfeito do subjuntivo",2,"singular"]],"$víssemos":[["ver","subjuntivo:pretérito imperfeito do subjuntivo",1,"plural"]],"$vísseis":[["ver","subjuntivo:pretérito imperfeito do subjuntivo",2,"plural"]],"$vissem":[["ver","subjuntivo:pretérito imperfeito do subjuntivo",3,"plural"]],"$vir":[["ver","subjuntivo:futuro do subjuntivo",1,"singular"],["ver","subjuntivo:futuro do subjuntivo",3,"singular"]],"$vires":[["ver","subjuntivo:futuro do subjuntivo",2,"singular"]],"$virmos":[["ver","subjuntivo:futuro do subjuntivo",1,"plural"]],"$virdes":[["ver","subjuntivo:futuro do subjuntivo",2,"plural"]],"$virem":[["ver","subjuntivo:futuro do subjuntivo",3,"plural"]],"$amo":[["amar","indicativo:presente",1,"singular"]],"$amas":[["amar","indicativo:presente",2,"singular"]],"$ama":[["amar","indicativo:presente",3,"singular"]],"$amamos":[["amar","indicativo:presente",1,"plural"],["amar","indicativo:pretérito perfeito",1,"plural"]],"$amais":[["amar","indicativo:presente",2,"plural"]],"$amam":[["amar","indicativo:presente",3,"plural"]],"$amei":[["amar","indicativo:pretérito perfeito",1,"singular"]],"$amaste":[["amar","indicativo:pretérito perfeito",2,"singular"]],"$amou":[["amar","indicativo:pretérito perfeito",3,"singular"]],"$amastes":[["amar","indicativo:pretérito perfeito",2,"plural"]],"$amaram":[["amar","indicativo:pretérito perfeito",3,"plural"]],"$ando":[["andar","indicativo:presente",1,"singular"]],"$andas":[["andar","indicativo:presente",2,"singular"]],"$anda":[["andar","indicativo:presente",3,"singular"]],"$andamos":[["andar","indicativo:presente",1,"plural"],["andar","indicativo:pretérito perfeito",1,"plural"]],"$andais":[["andar","indicativo:presente",2,"plural"]],"$andam":[["andar","indicativo:presente",3,"plural"]],"$andei":[["andar","indicativo:pretérito perfeito",1,"singular"]],"$andaste":[["andar","indicativo:pretérito perfeito",2,"singular"]],"$andou":[["andar","indicativo:pretérito perfeito",3,"singular"]],"$andastes":[["andar","indicativo:pretérito perfeito",2,"plural"]],"$andaram":[["andar","indicativo:pretérito perfeito",3,"plural"]],"$canto":[["cantar","indicativo:presente",1,"singular"]],"$cantas":[["cantar","indicativo:presente",2,"singular"]],"$canta":[["cantar","indicativo:presente",3,"singular"]],"$cantamos":[["cantar","indicativo:presente",1,"plural"],["cantar","indicativo:pretérito perfeito",1,"plural"]],"$cantais":[["cantar","indicativo:presente",2,"plural"]],"$cantam":[["cantar","indicativo:presente",3,"plural"]],"$cantei":[["cantar","indicativo:pretérito perfeito",1,"singular"]],"$cantaste":[["cantar","indicativo:pretérito perfeito",2,"singular"]],"$cantou":[["cantar","indicativo:pretérito perfeito",3,"singular"]],"$cantastes":[["cantar","indicativo:pretérito perfeito",2,"plural"]],"$cantaram":[["cantar","indicativo:pretérito perfeito",3,"plural"]],"$falo":[["falar","indicativo:presente",1,"singular"]],"$falas":[["falar","indicativo:presente",2,"singular"]],"$fala":[["falar","indicativo:presente",3,"singular"]],"$falamos":[["falar","indicativo:presente",1,"plural"],["falar","indicativo:pretérito perfeito",1,"plural"]],"$falais":[["falar","indicativo:presente",2,"plural"]],"$falam":[["falar","indicativo:presente",3,"plural"]],"$falei":[["falar","indicativo:pretérito perfeito",1,"singular"]],"$falaste":[["falar","indicativo:pretérito perfeito",2,"singular"]],"$falou":[["falar","indicativo:pretérito perfeito",3,"singular"]],"$falastes":[["falar","indicativo:pretérito perfeito",2,"plural"]],"$falaram":[["falar","indicativo:pretérito perfeito",3,"plural"]],"$moro":[["morar","indicativo:presente",1,"singular"]],"$moras":[["morar","indicativo:presente",2,"singular"]],"$mora":[["morar","indicativo:presente",3,"singular"]],"$moramos":[["morar","indicativo:presente",1,"plural"],["morar","indicativo:pretérito perfeito",1,"plural"]],"$morais":[["morar","indicativo:presente",2,"plural"]],"$moram":[["morar","indicativo:presente",3,"plural"]],"$morei":[["morar","indicativo:pretérito perfeito",1,"singular"]],"$moraste":[["morar","indicativo:pretérito perfeito",2,"singular"]],"$morou":[["morar","indicativo:pretérito perfeito",3,"singular"]],"$morastes":[["morar","indicativo:pretérito perfeito",2,"plural"]],"$moraram":[["morar","indicativo:pretérito perfeito",3,"plural"]],"$olho":[["olhar","indicativo:presente",1,"singular"]],"$olhas":[["olhar","indicativo:presente",2,"singular"]],"$olha":[["olhar","indicativo:presente",3,"singular"]],"$olhamos":[["olhar","indicativo:presente",1,"plural"],["olhar","indicativo:pretérito perfeito",1,"plural"]],"$olhais":[["olhar","indicativo:presente",2,"plural"]],"$olham":[["olhar","indicativo:presente",3,"plural"]],"$olhei":[["olhar","indicativo:pretérito perfeito",1,"singular"]],"$olhaste":[["olhar","indicativo:pretérito perfeito",2,"singular"]],"$olhou":[["olhar","indicativo:pretérito perfeito",3,"singular"]],"$olhastes":[["olhar","indicativo:pretérito perfeito",2,"plural"]],"$olharam":[["olhar","indicativo:pretérito perfeito",3,"plural"]],"$compro":[["comprar","indicativo:presente",1,"singular"]],"$compras":[["comprar","indicativo:presente",2,"singular"]],"$compra":[["comprar","indicativo:presente",3,"singular"]],"$compramos":[["comprar","indicativo:presente",1,"plural"],["comprar","indicativo:pretérito perfeito",1,"plural"]],"$comprais":[["comprar","indicativo:presente",2,"plural"]],"$compram":[["comprar","indicativo:presente",3,"plural"]],"$comprei":[["comprar","indicativo:pretérito perfeito",1,"singular"]],"$compraste":[["comprar","indicativo:pretérito perfeito",2,"singular"]],"$comprou":[["comprar","indicativo:pretérito perfeito",3,"singular"]],"$comprastes":[["comprar","indicativo:pretérito perfeito",2,"plural"]],"$compraram":[["comprar","indicativo:pretérito perfeito",3,"plural"]],"$estudo":[["estudar","indicativo:presente",1,"singular"]],"$estudas":[["estudar","indicativo:presente",2,"singular"]],"$estuda":[["estudar","indicativo:presente",3,"singular"]],"$estudamos":[["estudar","indicativo:presente",1,"plural"],["estudar","indicativo:pretérito perfeito",1,"plural"]],"$estudais":[["estudar","indicativo:presente",2,"plural"]],"$estudam":[["estudar","indicativo:presente",3,"plural"]],"$estudei":[["estudar","indicativo:pretérito perfeito",1,"singular"]],"$estudaste":[["estudar","indicativo:pretérito perfeito",2,"singular"]],"$estudou":[["estudar","indicativo:pretérito perfeito",3,"singular"]],"$estudastes":[["estudar","indicativo:pretérito perfeito",2,"plural"]],"$estudaram":[["estudar","indicativo:pretérito perfeito",3,"plural"]],"$trabalho":[["trabalhar","indicativo:presente",1,"singular"]],"$trabalhas":[["trabalhar","indicativo:presente",2,"singular"]],"$trabalha":[["trabalhar","indicativo:presente",3,"singular"]],"$trabalhamos":[["trabalhar","indicativo:presente",1,"plural"],["trabalhar","indicativo:pretérito perfeito",1,"plural"]],"$trabalhais":[["trabalhar","indicativo:presente",2,"plural"]],"$trabalham":[["trabalhar","indicativo:presente",3,"plural"]],"$trabalhei":[["trabalhar","indicativo:pretérito perfeito",1,"singular"]],"$trabalhaste":[["trabalhar","indicativo:pretérito perfeito",2,"singular"]],"$trabalhou":[["trabalhar","indicativo:pretérito perfeito",3,"singular"]],"$trabalhastes":[["trabalhar","indicativo:pretérito perfeito",2,"plural"]],"$trabalharam":[["trabalhar","indicativo:pretérito perfeito",3,"plural"]],"$penso":[["pensar","indicativo:presente",1,"singular"]],"$pensas":[["pensar","indicativo:presente",2,"singular"]],"$pensa":[["pensar","indicativo:presente",3,"singular"]],"$pensamos":[["pensar","indicativo:presente",1,"plural"],["pensar","indicativo:pretérito perfeito",1,"plural"]],"$pensais":[["pensar","indicativo:presente",2,"plural"]],"$pensam":[["pensar","indicativo:presente",3,"plural"]],"$pensei":[["pensar","indicativo:pretérito perfeito",1,"singular"]],"$pensaste":[["pensar","indicativo:pretérito perfeito",2,"singular"]],"$pensou":[["pensar","indicativo:pretérito perfeito",3,"singular"]],"$pensastes":[["pensar","indicativo:pretérito perfeito",2,"plural"]],"$pensaram":[["pensar","indicativo:pretérito perfeito",3,"plural"]],"$deixo":[["deixar","indicativo:presente",1,"singular"]],"$deixas":[["deixar","indicativo:presente",2,"singular"]],"$deixa":[["deixar","indicativo:presente",3,"singular"]],"$deixamos":[["deixar","indicativo:presente",1,"plural"],["deixar","indicativo:pretérito perfeito",1,"plural"]],"$deixais":[["deixar","indicativo:presente",2,"plural"]],"$deixam":[["deixar","indicativo:presente",3,"plural"]],"$deixei":[["deixar","indicativo:pretérito perfeito",1,"singular"]],"$deixaste":[["deixar","indicativo:pretérito perfeito",2,"singular"]],"$deixou":[["deixar","indicativo:pretérito perfeito",3,"singular"]],"$deixastes":[["deixar","indicativo:pretérito perfeito",2,"plural"]],"$deixaram":[["deixar","indicativo:pretérito perfeito",3,"plural"]],"$corto":[["cortar","indicativo:presente",1,"singular"]],"$cortas":[["cortar","indicativo:presente",2,"singular"]],"$corta":[["cortar","indicativo:presente",3,"singular"]],"$cortamos":[["cortar","indicativo:presente",1,"plural"],["cortar","indicativo:pretérito perfeito",1,"plural"]],"$cortais":[["cortar","indicativo:presente",2,"plural"]],"$cortam":[["cortar","indicativo:presente",3,"plural"]],"$cortei":[["cortar","indicativo:pretérito perfeito",1,"singular"]],"$cortaste":[["cortar","indicativo:pretérito perfeito",2,"singular"]],"$cortou":[["cortar","indicativo:pretérito perfeito",3,"singular"]],"$cortastes":[["cortar","indicativo:pretérito perfeito",2,"plural"]],"$cortaram":[["cortar","indicativo:pretérito perfeito",3,"plural"]],"$encontro":[["encontrar","indicativo:presente",1,"singular"]],"$encontras":[["encontrar","indicativo:presente",2,"singular"]],"$encontra":[["encontrar","indicativo:presente",3,"singular"]],"$encontramos":[["encontrar","indicativo:presente",1,"plural"],["encontrar","indicativo:pretérito perfeito",1,"plural"]],"$encontrais":[["encontrar","indicativo:presente",2,"plural"]],"$encontram":[["encontrar","indicativo:presente",3,"plural"]],"$encontrei":[["encontrar","indicativo:pretérito perfeito",1,"singular"]],"$encontraste":[["encontrar","indicativo:pretérito perfeito",2,"singular"]],"$encontrou":[["encontrar","indicativo:pretérito perfeito",3,"singular"]],"$encontrastes":[["encontrar","indicativo:pretérito perfeito",2,"plural"]],"$encontraram":[["encontrar","indicativo:pretérito perfeito",3,"plural"]],"$espero":[["esperar","indicativo:presente",1,"singular"]],"$esperas":[["esperar","indicativo:presente",2,"singular"]],"$espera":[["esperar","indicativo:presente",3,"singular"]],"$esperamos":[["esperar","indicativo:presente",1,"plural"],["esperar","indicativo:pretérito perfeito",1,"plural"]],"$esperais":[["esperar","indicativo:presente",2,"plural"]],"$esperam":[["esperar","indicativo:presente",3,"plural"]],"$esperei":[["esperar","indicativo:pretérito perfeito",1,"singular"]],"$esperaste":[["esperar","indicativo:pretérito perfeito",2,"singular"]],"$esperou":[["esperar","indicativo:pretérito perfeito",3,"singular"]],"$esperastes":[["esperar","indicativo:pretérito perfeito",2,"plural"]],"$esperaram":[["esperar","indicativo:pretérito perfeito",3,"plural"]],"$corro":[["correr","indicativo:presente",1,"singular"]],"$corres":[["correr","indicativo:presente",2,"singular"]],"$corre":[["correr","indicativo:presente",3,"singular"]],"$corremos":[["correr","indicativo:presente",1,"plural"],["correr","indicativo:pretérito perfeito",1,"plural"]],"$correis":[["correr","indicativo:presente",2,"plural"]],"$correm":[["correr","indicativo:presente",3,"plural"]],"$corri":[["correr","indicativo:pretérito perfeito",1,"singular"]],"$correste":[["correr","indicativo:pretérito perfeito",2,"singular"]],"$correu":[["correr","indicativo:pretérito perfeito",3,"singular"]],"$correstes":[["correr","indicativo:pretérito perfeito",2,"plural"]],"$correram":[["correr","indicativo:pretérito perfeito",3,"plural"]],"$como":[["comer","indicativo:presente",1,"singular"]],"$comes":[["comer","indicativo:presente",2,"singular"]],"$come":[["comer","indicativo:presente",3,"singular"]],"$comemos":[["comer","indicativo:presente",1,"plural"],["comer","indicativo:pretérito perfeito",1,"plural"]],"$comeis":[["comer","indicativo:presente",2,"plural"]],"$comem":[["comer","indicativo:presente",3,"plural"]],"$comi":[["comer","indicativo:pretérito perfeito",1,"singular"]],"$comeste":[["comer","indicativo:pretérito perfeito",2,"singular"]],"$comeu":[["comer","indicativo:pretérito perfeito",3,"singular"]],"$comestes":[["comer","indicativo:pretérito perfeito",2,"plural"]],"$comeram":[["comer","indicativo:pretérito perfeito",3,"plural"]],"$vendo":[["vender","indicativo:presente",1,"singular"]],"$vendes":[["vender","indicativo:presente",2,"singular"]],"$vende":[["vender","indicativo:presente",3,"singular"]],"$vendemos":[["vender","indicativo:presente",1,"plural"],["vender","indicativo:pretérito perfeito",1,"plural"]],"$vendeis":[["vender","indicativo:presente",2,"plural"]],"$vendem":[["vender","indicativo:presente",3,"plural"]],"$vendi":[["vender","indicativo:pretérito perfeito",1,"singular"]],"$vendeste":[["vender","indicativo:pretérito perfeito",2,"singular"]],"$vendeu":[["vender","indicativo:pretérito perfeito",3,"singular"]],"$vendestes":[["vender","indicativo:pretérito perfeito",2,"plural"]],"$venderam":[["vender","indicativo:pretérito perfeito",3,"plural"]],"$bebo":[["beber","indicativo:presente",1,"singular"]],"$bebes":[["beber","indicativo:presente",2,"singular"]],"$bebe":[["beber","indicativo:presente",3,"singular"]],"$bebemos":[["beber","indicativo:presente",1,"plural"],["beber","indicativo:pretérito perfeito",1,"plural"]],"$bebeis":[["beber","indicativo:presente",2,"plural"]],"$bebem":[["beber","indicativo:presente",3,"plural"]],"$bebi":[["beber","indicativo:pretérito perfeito",1,"singular"]],"$bebeste":[["beber","indicativo:pretérito perfeito",2,"singular"]],"$bebeu":[["beber","indicativo:pretérito perfeito",3,"singular"]],"$bebestes":[["beber","indicativo:pretérito perfeito",2,"plural"]],"$beberam":[["beber","indicativo:pretérito perfeito",3,"plural"]],"$escrevo":[["escrever","indicativo:presente",1,"singular"]],"$escreves":[["escrever","indicativo:presente",2,"singular"]],"$escreve":[["escrever","indicativo:presente",3,"singular"]],"$escrevemos":[["escrever","indicativo:presente",1,"plural"],["escrever","indicativo:pretérito perfeito",1,"plural"]],"$escreveis":[["escrever","indicativo:presente",2,"plural"]],"$escrevem":[["escrever","indicativo:presente",3,"plural"]],"$escrevi":[["escrever","indicativo:pretérito perfeito",1,"singular"]],"$escreveste":[["escrever","indicativo:pretérito perfeito",2,"singular"]],"$escreveu":[["escrever","indicativo:pretérito perfeito",3,"singular"]],"$escrevestes":[["escrever","indicativo:pretérito perfeito",2,"plural"]],"$escreveram":[["escrever","indicativo:pretérito perfeito",3,"plural"]],"$parto":[["partir","indicativo:presente",1,"singular"]],"$partes":[["partir","indicativo:presente",2,"singular"]],"$parte":[["partir","indicativo:presente",3,"singular"]],"$partimos":[["partir","indicativo:presente",1,"plural"],["partir","indicativo:pretérito perfeito",1,"plural"]],"$partis":[["partir","indicativo:presente",2,"plural"]],"$partem":[["partir","indicativo:presente",3,"plural"]],"$parti":[["partir","indicativo:pretérito perfeito",1,"singular"]],"$partiste":[["partir","indicativo:pretérito perfeito",2,"singular"]],"$partiu":[["partir","indicativo:pretérito perfeito",3,"singular"]],"$partistes":[["partir","indicativo:pretérito perfeito",2,"plural"]],"$partiram":[["partir","indicativo:pretérito perfeito",3,"plural"]],"$abro":[["abrir","indicativo:presente",1,"singular"]],"$abres":[["abrir","indicativo:presente",2,"singular"]],"$abre":[["abrir","indicativo:presente",3,"singular"]],"$abrimos":[["abrir","indicativo:presente",1,"plural"],["abrir","indicativo:pretérito perfeito",1,"plural"]],"$abris":[["abrir","indicativo:presente",2,"plural"]],"$abrem":[["abrir","indicativo:presente",3,"plural"]],"$abri":[["abrir","indicativo:pretérito perfeito",1,"singular"]],"$abriste":[["abrir","indicativo:pretérito perfeito",2,"singular"]],"$abriu":[["abrir","indicativo:pretérito perfeito",3,"singular"]],"$abristes":[["abrir","indicativo:pretérito perfeito",2,"plural"]],"$abriram":[["abrir","indicativo:pretérito perfeito",3,"plural"]],"$publico":[["publicar","indicativo:presente",1,"singular"]],"$publicas":[["publicar","indicativo:presente",2,"singular"]],"$publica":[["publicar","indicativo:presente",3,"singular"]],"$publicamos":[["publicar","indicativo:presente",1,"plural"],["publicar","indicativo:pretérito perfeito",1,"plural"]],"$publicais":[["publicar","indicativo:presente",2,"plural"]],"$publicam":[["publicar","indicativo:presente",3,"plural"]],"$publiquei":[["publicar","indicativo:pretérito perfeito",1,"singular"]],"$publicaste":[["publicar","indicativo:pretérito perfeito",2,"singular"]],"$publicou":[["publicar","indicativo:pretérito perfeito",3,"singular"]],"$publicastes":[["publicar","indicativo:pretérito perfeito",2,"plural"]],"$publicaram":[["publicar","indicativo:pretérito perfeito",3,"plural"]],"$leio":[["ler","indicativo:presente",1,"singular"]],"$lês":[["ler","indicativo:presente",2,"singular"]],"$lê":[["ler","indicativo:presente",3,"singular"]],"$lemos":[["ler","indicativo:presente",1,"plural"],["ler","indicativo:pretérito perfeito",1,"plural"]],"$ledes":[["ler","indicativo:presente",2,"plural"]],"$leem":[["ler","indicativo:presente",3,"plural"]],"$li":[["ler","indicativo:pretérito perfeito",1,"singular"]],"$leste":[["ler","indicativo:pretérito perfeito",2,"singular"]],"$leu":[["ler","indicativo:pretérito perfeito",3,"singular"]],"$lestes":[["ler","indicativo:pretérito perfeito",2,"plural"]],"$leram":[["ler","indicativo:pretérito perfeito",3,"plural"]],"$saio":[["sair","indicativo:presente",1,"singular"]],"$sais":[["sair","indicativo:presente",2,"singular"]],"$sai":[["sair","indicativo:presente",3,"singular"]],"$saímos":[["sair","indicativo:presente",1,"plural"],["sair","indicativo:pretérito perfeito",1,"plural"]],"$saís":[["sair","indicativo:presente",2,"plural"]],"$saem":[["sair","indicativo:presente",3,"plural"]],"$saí":[["sair","indicativo:pretérito perfeito",1,"singular"]],"$saíste":[["sair","indicativo:pretérito perfeito",2,"singular"]],"$saiu":[["sair","indicativo:pretérito perfeito",3,"singular"]],"$saístes":[["sair","indicativo:pretérito perfeito",2,"plural"]],"$saíram":[["sair","indicativo:pretérito perfeito",3,"plural"]]},"irregularLemmas":["ser","estar","ter","haver","ir","vir","pôr","fazer","dizer","trazer","poder","querer","saber","dar","ver"],"regularLemmas":["amar","andar","cantar","falar","morar","olhar","comprar","estudar","trabalhar","pensar","deixar","cortar","encontrar","esperar","correr","comer","vender","beber","escrever","partir","abrir","publicar"],"localLemmas":["ler","sair"],"source":"Tabelas literais do cofre recebido; reconhecimento exato, sem remoção de acentos e sem invenção de lemas por sufixo. Ler e sair: complemento local, teste obrigatório."};
}(typeof window !== "undefined" ? window : this));

;
/* Fonte: resources/pt-BR/local/gramatica.js */
(function (root) {
  'use strict';
  root.Escr.grammarData = {
    version: '2.0.0',
    classes: {
      substantivo: ['casa', 'casas', 'livro', 'livros', 'menina', 'meninas', 'menino', 'meninos', 'mulher', 'mulheres', 'homem', 'homens', 'escritora', 'escritoras', 'escritor', 'escritores', 'poema', 'poemas', 'carta', 'cartas', 'porta', 'portas', 'revista', 'revistas', 'opinião', 'opiniões', 'canto', 'cantos', 'rosa', 'rosas', 'flor', 'flores', 'água', 'águas', 'mar', 'mesa', 'mesas', 'pão', 'pães', 'ana', 'maria', 'joão', 'pedro', 'silêncio', 'silêncios', 'tempo', 'tempos', 'fogo', 'vida', 'vidas', 'música', 'notícia', 'família', 'dia', 'noite', 'vento'],
      artigo: ['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas'],
      adjetivo: ['bonito', 'bonita', 'bonitos', 'bonitas', 'velho', 'velha', 'velhos', 'velhas', 'novo', 'nova', 'novos', 'novas', 'largo', 'larga', 'largos', 'largas', 'público', 'pública', 'públicos', 'públicas', 'aberto', 'aberta', 'abertos', 'abertas', 'feliz', 'felizes', 'triste', 'tristes', 'seco', 'seca', 'secos', 'secas', 'claro', 'clara', 'claros', 'claras', 'são', 'leve', 'leves'],
      pronome: ['eu', 'tu', 'ele', 'ela', 'nós', 'vós', 'eles', 'elas', 'você', 'vocês', 'me', 'te', 'se', 'nos', 'vos', 'lhe', 'lhes', 'mim', 'ti', 'si', 'o', 'a', 'os', 'as', 'que', 'quem', 'qual', 'quais', 'este', 'esta', 'esse', 'essa', 'aquele', 'aquela', 'isto', 'isso', 'aquilo', 'meu', 'minha', 'seu', 'sua', 'nosso', 'nossa'],
      advérbio: ['hoje', 'ontem', 'amanhã', 'aqui', 'ali', 'lá', 'cedo', 'tarde', 'não', 'nunca', 'jamais', 'sempre', 'talvez', 'lentamente', 'rapidamente', 'muito', 'pouco', 'bem', 'mal', 'como'],
      preposição: ['a', 'de', 'em', 'por', 'para', 'com', 'sem', 'sobre', 'sob', 'entre', 'até', 'após', 'ante', 'contra', 'desde', 'perante'],
      conjunção: ['e', 'mas', 'ou', 'nem', 'porque', 'embora', 'quando', 'enquanto', 'se', 'que', 'como', 'pois'],
      interjeição: ['ah', 'oh', 'oba', 'ufa', 'ai', 'ei', 'uai', 'oxente', 'nossa'],
      numeral: ['um', 'uma', 'dois', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'cem', 'mil', 'primeiro', 'primeira', 'segundo', 'segunda', 'terceiro', 'terceira']
    },
    ambiguousVerbs: { 'canto': 'cantar', 'seca': 'secar', 'larga': 'largar', 'leve': 'levar', 'revista': 'revistar' },
    nonFinite: ['cantar', 'amar', 'escrever', 'ler', 'publicar', 'andar', 'correr', 'partir', 'sair', 'ser', 'estar', 'ter', 'pôr', 'cantando', 'amando', 'escrevendo', 'lendo', 'sendo', 'cantado', 'amado', 'escrito', 'lido'],
    subjectPronouns: ['eu', 'tu', 'ele', 'ela', 'nós', 'vós', 'eles', 'elas', 'você', 'vocês'],
    directVerbs: ['amar', 'comprar', 'ler', 'escrever', 'publicar', 'ver', 'abrir', 'cortar', 'encontrar', 'trazer'],
    intransitiveVerbs: ['cantar', 'andar', 'correr', 'sair', 'partir', 'trabalhar'],
    linkingVerbs: ['ser', 'estar'],
    finalAdverbs: ['hoje', 'ontem', 'amanhã', 'aqui', 'ali', 'lá', 'cedo', 'tarde', 'lentamente', 'rapidamente'],
    source: { title: 'Recorte escolar de classes e construção simples. Paradigmas do cofre recebido e léxico local testado; calibração bibliográfica individual ainda pendente.', url: null },
    bibliography: [
      { author: 'Evanildo Bechara', title: 'Lições de Português pela Análise Sintática', editionClaimedByArchive: '20ª ed., 2018', status: 'Referência declarada em syntax-data.json; páginas e correspondência regra a regra não verificadas.' },
      { author: 'Celso Cunha e Lindley Cintra', title: 'Nova Gramática do Português Contemporâneo', editionClaimedByArchive: '7ª ed., 2017', status: 'Referência declarada em syntax-data.json; páginas e correspondência regra a regra não verificadas.' },
      { author: 'Antenor Nascentes', title: null, status: 'Obra e edição a definir. Nenhuma regra é atribuída ao autor nesta entrega.' }
    ]
  };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: resources/pt-BR/local/maturacao.js */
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

;
/* Fonte: resources/pt-BR/local/estudio.js */
(function (root) {
  'use strict';
  var E = root.Escr;
  E.studioData = {
    version: '2.0.0',
    source: { title: 'Protocolo descritivo SCRVRL 2.0: catálogo explícito de formas em -mente e contagem por linhas de diálogo; revisão linguística independente pendente.', url: null },
    adverbs: [
      'abertamente', 'absolutamente', 'abruptamente', 'acaso', 'acidentalmente', 'actualmente', 'atualmente',
      'admiravelmente', 'afetuosamente', 'alegremente', 'alternadamente', 'amargamente', 'amavelmente', 'amplamente',
      'angustiosamente', 'ansiosamente', 'antigamente', 'aparentemente', 'apenas', 'apressadamente', 'ardentemente',
      'atentamente', 'automaticamente', 'baixinho', 'basicamente', 'brevemente', 'bruscamente', 'caladamente',
      'calmamente', 'carinhosamente', 'certamente', 'claramente', 'completamente', 'constantemente', 'continuamente',
      'corajosamente', 'corretamente', 'cuidadosamente', 'curiosamente', 'decididamente', 'definitivamente',
      'delicadamente', 'demasiadamente', 'densamente', 'devidamente', 'diariamente', 'dificilmente', 'diretamente',
      'discretamente', 'distraidamente', 'docemente', 'dolorosamente', 'efetivamente', 'emocionalmente',
      'enormemente', 'especialmente', 'espontaneamente', 'essencialmente', 'eternamente', 'eventualmente',
      'evidentemente', 'exatamente', 'excessivamente', 'exclusivamente', 'expressamente', 'extremamente',
      'facilmente', 'felizmente', 'fielmente', 'finalmente', 'firmemente', 'fisicamente', 'fortemente', 'francamente',
      'frequentemente', 'friamente', 'furiosamente', 'generalizadamente', 'generosamente', 'gentilmente',
      'gradualmente', 'gravemente', 'habitualmente', 'honestamente', 'imediatamente', 'impacientemente',
      'incessantemente', 'inesperadamente', 'infelizmente', 'infinitamente', 'inicialmente', 'instantaneamente',
      'inteiramente', 'intensamente', 'intencionalmente', 'internamente', 'intimamente', 'invariavelmente',
      'involuntariamente', 'justamente', 'lentamente', 'levemente', 'livremente', 'literalmente', 'longamente',
      'melancolicamente', 'mentalmente', 'meramente', 'misteriosamente', 'modestamente', 'momentaneamente',
      'mutuamente', 'naturalmente', 'necessariamente', 'nervosamente', 'nitidamente', 'normalmente', 'notavelmente',
      'novamente', 'obviamente', 'ocasionalmente', 'oficialmente', 'originalmente', 'pacientemente', 'parcialmente',
      'particularmente', 'pausadamente', 'perfeitamente', 'permanentemente', 'pessoalmente', 'plenamente',
      'poeticamente', 'possivelmente', 'praticamente', 'precisamente', 'preferencialmente', 'prematuramente',
      'primeiramente', 'principalmente', 'profundamente', 'prontamente', 'provavelmente', 'puramente', 'rapidamente',
      'raramente', 'realmente', 'recentemente', 'repentinamente', 'respectivamente', 'rigorosamente', 'secretamente',
      'seguramente', 'semanalmente', 'sensivelmente', 'separadamente', 'serenamente', 'seriamente', 'severamente',
      'silenciosamente', 'simplesmente', 'simultaneamente', 'sinceramente', 'sobriamente', 'solenemente',
      'solitariamente', 'somente', 'suavemente', 'subitamente', 'sucessivamente', 'suficientemente', 'supostamente',
      'surpreendentemente', 'sutilmente', 'tacitamente', 'tardiamente', 'temporariamente', 'ternamente', 'timidamente',
      'tipicamente', 'totalmente', 'tranquilamente', 'tristemente', 'ultimamente', 'unicamente', 'urgentemente',
      'vagamente', 'verdadeiramente', 'visivelmente', 'vivamente', 'voluntariamente'
    ].filter(function (w) { return /mente$/.test(w); }),
    families: [
      { id: 'fonetica', lenses: ['rima', 'metrica'] },
      { id: 'estilo', lenses: ['expressoes', 'repeticao', 'adverbios'] },
      { id: 'ritmo', lenses: ['ritmo', 'dialogo'] },
      { id: 'lexico', lenses: [] },
      { id: 'convencoes', lenses: ['ortografia', 'acentuacao', 'pontuacao'] },
      { id: 'morfossintaxe', lenses: ['morfologia', 'sintaxe', 'crase', 'concordancia'] },
      { id: 'contextos', lenses: ['decolonial'] }
    ]
  };
  E.lensCatalog.push(
    { id: 'adverbios', group: 'Escolhas de escrita', minimum: 1, scope: 'Formas em -mente de uma lista explícita (~180 advérbios reais) e concentração por parágrafo. Presença não implica excesso; desconhecidas não são classificadas.' },
    { id: 'dialogo', group: 'Escolhas de escrita', minimum: 1, scope: 'Proporção de palavras em linhas iniciadas por travessão (—), meia-risca (–) ou hífen seguido de espaço (- ). É uma aproximação gráfica, não separação semântica entre fala e narração.' }
  );
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/leitura.js */
(function (root) {
  'use strict';
  var E = root.Escr, S = E.instruments, D = E.maturationData;
  /* Mantém posições no original; a composição é feita apenas sobre o token. */
  function canonical(value) {
    var pairs = { 'a\u0300': 'à', 'a\u0301': 'á', 'a\u0302': 'â', 'a\u0303': 'ã', 'e\u0301': 'é', 'e\u0302': 'ê', 'i\u0301': 'í', 'o\u0301': 'ó', 'o\u0302': 'ô', 'o\u0303': 'õ', 'u\u0301': 'ú', 'u\u0308': 'ü', 'c\u0327': 'ç' };
    return value.toLowerCase().replace(/[aeiouc][\u0300-\u0303\u0308\u0327]/g, function (s) { return pairs[s] || s; });
  }
  function tokens(text) {
    var ts = S.tokens(text);
    ts.forEach(function (t) { t.value = canonical(t.value); });
    return ts;
  }
  function sentences(text) {
    var out = [], start = 0, i = 0, ch, left, last, end;
    function add(stop, closed) {
      var a = start, b = stop;
      while (a < b && /\s/.test(text.charAt(a))) { a += 1; }
      while (b > a && /\s/.test(text.charAt(b - 1))) { b -= 1; }
      if (b > a) { out.push({ start: a, end: b, closed: closed }); }
    }
    while (i < text.length) {
      ch = text.charAt(i);
      if (ch === '\n' || ch === '\r') { add(i, false); start = i + 1; i += 1; continue; }
      if (/[.!?…;]/.test(ch)) {
        left = text.slice(Math.max(start, i - 25), i); last = left.match(/([A-Za-zÀ-ÖØ-öø-ÿ]+)$/);
        if (ch === '.' && ((last && (D.abbreviations.indexOf(canonical(last[1])) !== -1 || last[1].length === 1)) || /[0-9]/.test(text.charAt(i - 1)) && /[0-9]/.test(text.charAt(i + 1)))) { i += 1; continue; }
        end = i + 1; while (end < text.length && /[.!?…;]/.test(text.charAt(end))) { end += 1; }
        if (end === text.length || /\s/.test(text.charAt(end))) { add(end, ch !== ';'); start = end; }
        i = end; continue;
      }
      i += 1;
    }
    add(text.length, false); return out;
  }
  function assess(policy, text) {
    var clean = E.protectedText(text), count = 0, tokenPattern = /[A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]+(?:[-'’][A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]+)*|[0-9]+/g, reason = '', lines, slices;
    /* A triagem para ao atingir o mínimo; não duplica a tokenização do livro. */
    while (count < policy.minimum && tokenPattern.exec(clean)) { count += 1; }
    if (!clean.replace(/\s/g, '')) { reason = 'Não há trecho disponível fora de citações, código e endereços.'; }
    else if (count < policy.minimum) { reason = 'Esta lente precisa de pelo menos ' + policy.minimum + ' palavras disponíveis.'; }
    else if (policy.lines) {
      lines = clean.split(/\r\n|\n|\r/).filter(function (line) { return tokens(line).length > 0; });
      if (lines.length < policy.lines) { reason = 'Separe pelo menos duas linhas para comparar terminações. Uma linha não permite procurar pares de rima.'; }
    } else if (policy.sentences) {
      slices = sentences(text).filter(function (s) { return s.closed && clean.slice(s.start, s.end) === text.slice(s.start, s.end) && tokens(text.slice(s.start, s.end)).length > 0; });
      if (slices.length < policy.sentences) { reason = 'O ritmo precisa de pelo menos três frases delimitadas fora das regiões protegidas. O trecho ainda é insuficiente para comparação.'; }
    }
    return { eligible: !reason, reason: reason, scope: policy.scope, group: policy.group, minimumTokensChecked: count };
  }
  E.reading = { tokens: tokens, canonical: canonical, sentences: sentences };
  E.lensPolicies = {};
  E.lensCatalog.forEach(function (policy) { E.lensPolicies[policy.id] = function (text) { return assess(policy, text); }; });
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: resources/pt-BR/own-pt/lexico.js */
/* Dados derivados de OpenWordNet-PT, CC BY 4.0. Autores, hashes e alterações em resources/pt-BR/own-pt/ORIGEM.json. Gerado por ferramentas/importar-own-pt.py. */
(function(root){
  "use strict";
  root.Escr.ownPtLexicon = {"version":"264016d5899e-recorte-1","source":"OpenWordNet-PT","license":"CC-BY-4.0","headwords":179,"entries":{"amor":"[{\"id\":\"04627000-n\",\"pos\":\"n\",\"terms\":[\"afeição\",\"amor\",\"apego\"],\"definitions\":[]},{\"id\":\"04627241-n\",\"pos\":\"n\",\"terms\":[\"afeição\",\"amor\",\"dolorimento\",\"finura\",\"maciez\"],\"definitions\":[]},{\"id\":\"05813229-n\",\"pos\":\"n\",\"terms\":[\"Paixão\",\"afeição\",\"amor\",\"paixão\"],\"definitions\":[]},{\"id\":\"07488340-n\",\"pos\":\"n\",\"terms\":[\"amor\"],\"definitions\":[]},{\"id\":\"07543288-n\",\"pos\":\"n\",\"terms\":[\"afeição\",\"amor\"],\"definitions\":[]},{\"id\":\"07544647-n\",\"pos\":\"n\",\"terms\":[\"afecção\",\"afeição\",\"afetividade\",\"afeto\",\"amor\",\"apego\",\"carinho\"],\"definitions\":[]},{\"id\":\"09560061-n\",\"pos\":\"n\",\"terms\":[\"Amor\",\"Cupido\"],\"definitions\":[]},{\"id\":\"09849598-n\",\"pos\":\"n\",\"terms\":[\"amante\",\"amor\"],\"definitions\":[]},{\"id\":\"09991867-n\",\"pos\":\"n\",\"terms\":[\"amor\",\"bem\",\"querido\"],\"definitions\":[]},{\"id\":\"10243384-n\",\"pos\":\"n\",\"terms\":[\"amor\"],\"definitions\":[]},{\"id\":\"10682850-n\",\"pos\":\"n\",\"terms\":[\"amor\",\"doçura\",\"querido\"],\"definitions\":[]},{\"id\":\"10682953-n\",\"pos\":\"n\",\"terms\":[\"amor\"],\"definitions\":[]}]","ar":"[{\"id\":\"08499057-n\",\"pos\":\"n\",\"terms\":[\"ar\",\"atmosfera\"],\"definitions\":[]},{\"id\":\"08653314-n\",\"pos\":\"n\",\"terms\":[\"ar\"],\"definitions\":[]},{\"id\":\"09210604-n\",\"pos\":\"n\",\"terms\":[\"ar\",\"atmosfera\"],\"definitions\":[]},{\"id\":\"14524849-n\",\"pos\":\"n\",\"terms\":[\"ambiência\",\"ar\",\"atmosfera\"],\"definitions\":[]},{\"id\":\"14841267-n\",\"pos\":\"n\",\"terms\":[\"ar\"],\"definitions\":[]},{\"id\":\"14842703-n\",\"pos\":\"n\",\"terms\":[\"ar\"],\"definitions\":[]}]","areia":"[{\"id\":\"15019030-n\",\"pos\":\"n\",\"terms\":[\"areia\"],\"definitions\":[]}]","azul":"[{\"id\":\"04968895-n\",\"pos\":\"n\",\"terms\":[\"azul\"],\"definitions\":[]},{\"id\":\"04969242-n\",\"pos\":\"n\",\"terms\":[\"azul\",\"azul celeste\",\"cerúleo\"],\"definitions\":[]},{\"id\":\"14986593-n\",\"pos\":\"n\",\"terms\":[\"azul\"],\"definitions\":[]}]","banco":"[{\"id\":\"02787772-n\",\"pos\":\"n\",\"terms\":[\"banco\"],\"definitions\":[]},{\"id\":\"02828884-n\",\"pos\":\"n\",\"terms\":[\"banco\"],\"definitions\":[\"um assento longo para mais de uma pessoa\"]},{\"id\":\"02835915-n\",\"pos\":\"n\",\"terms\":[\"banco\",\"selim\"],\"definitions\":[]},{\"id\":\"04326896-n\",\"pos\":\"n\",\"terms\":[\"banco\",\"banqueta\",\"banquinho\",\"cadeira\",\"tamborete\"],\"definitions\":[]},{\"id\":\"04432043-n\",\"pos\":\"n\",\"terms\":[\"banco\"],\"definitions\":[]},{\"id\":\"08420278-n\",\"pos\":\"n\",\"terms\":[\"banco\"],\"definitions\":[\"uma instituição financeira que aceita depósitos e canaliza o dinheiro em atividades de empréstimo\"]},{\"id\":\"09214060-n\",\"pos\":\"n\",\"terms\":[\"banco\"],\"definitions\":[]}]","barco":"[{\"id\":\"02858304-n\",\"pos\":\"n\",\"terms\":[\"barco\",\"batel\",\"bote\",\"escaler\"],\"definitions\":[]},{\"id\":\"04194289-n\",\"pos\":\"n\",\"terms\":[\"barco\",\"embarcação\",\"navio\"],\"definitions\":[]},{\"id\":\"04244997-n\",\"pos\":\"n\",\"terms\":[\"barco\"],\"definitions\":[]},{\"id\":\"04530566-n\",\"pos\":\"n\",\"terms\":[\"Embarcações\",\"barco\",\"embarcação\",\"navio\",\"navios\"],\"definitions\":[]}]","beber":"[{\"id\":\"00737005-v\",\"pos\":\"v\",\"terms\":[\"absorver\",\"beber\"],\"definitions\":[\"ser fascinado por; prestar muita atenção a\"]},{\"id\":\"01170052-v\",\"pos\":\"v\",\"terms\":[\"beber\",\"tomar\"],\"definitions\":[\"beber liquidos\",\"ingerir líquidos\",\"tomar líquidos; \\\"O paciente deve beber vários litros por dia\\\"; \\\"As crianças gostam de beber soda\\\"\"]},{\"id\":\"01171183-v\",\"pos\":\"v\",\"terms\":[\"beber\",\"tomar\"],\"definitions\":[\"consumir álcool;\",\"consumir álcool; \\\"Estávamos bebendo a noite toda\\\"\"]},{\"id\":\"01172275-v\",\"pos\":\"v\",\"terms\":[\"beber\",\"tomar\"],\"definitions\":[]},{\"id\":\"01202068-v\",\"pos\":\"v\",\"terms\":[\"beber\",\"entornar\",\"libar\",\"tomar\"],\"definitions\":[]}]","belo":"[{\"id\":\"00217728-a\",\"pos\":\"a\",\"terms\":[\"belo\",\"bonito\",\"formoso\",\"lindo\"],\"definitions\":[]}]","boca":"[{\"id\":\"01758510-n\",\"pos\":\"n\",\"terms\":[\"bico\",\"boca\"],\"definitions\":[]},{\"id\":\"03290771-n\",\"pos\":\"n\",\"terms\":[\"boca\",\"entrada\"],\"definitions\":[]},{\"id\":\"05301908-n\",\"pos\":\"n\",\"terms\":[\"boca\"],\"definitions\":[]},{\"id\":\"05302307-n\",\"pos\":\"n\",\"terms\":[\"boca\",\"goela\"],\"definitions\":[]},{\"id\":\"05302499-n\",\"pos\":\"n\",\"terms\":[\"boca\"],\"definitions\":[]},{\"id\":\"09362469-n\",\"pos\":\"n\",\"terms\":[\"boca\"],\"definitions\":[]},{\"id\":\"10335679-n\",\"pos\":\"n\",\"terms\":[\"boca\"],\"definitions\":[]}]","bom":"[{\"id\":\"00633410-a\",\"pos\":\"a\",\"terms\":[\"bom\"],\"definitions\":[]},{\"id\":\"01123148-a\",\"pos\":\"a\",\"terms\":[\"bom\"],\"definitions\":[]},{\"id\":\"01129977-a\",\"pos\":\"a\",\"terms\":[\"boa\",\"bom\"],\"definitions\":[]},{\"id\":\"02540578-a\",\"pos\":\"a\",\"terms\":[\"bem\",\"bom\"],\"definitions\":[\"em boa saúde, especialmente depois de ter sofrido de doença ou lesão\"]}]","branco":"[{\"id\":\"00243180-a\",\"pos\":\"a\",\"terms\":[\"branco\",\"caucasiano\",\"caucasóide\"],\"definitions\":[]},{\"id\":\"00393105-a\",\"pos\":\"a\",\"terms\":[\"alvo\",\"branco\",\"cândido\"],\"definitions\":[\"sendo da cor acromática de máxima leveza; tendo pouco ou nenhum matiz devido à quase total reflexão da luz incidente\"]},{\"id\":\"04579986-n\",\"pos\":\"n\",\"terms\":[\"branco\"],\"definitions\":[\"(jogos de tabuleiro) as peças mais claras\"]},{\"id\":\"04960729-n\",\"pos\":\"n\",\"terms\":[\"alvo\",\"branco\",\"brancura\",\"cândido\"],\"definitions\":[]},{\"id\":\"09638875-n\",\"pos\":\"n\",\"terms\":[\"branco\",\"caucasiano\"],\"definitions\":[]},{\"id\":\"09639237-n\",\"pos\":\"n\",\"terms\":[\"Branco\",\"brancos\"],\"definitions\":[]},{\"id\":\"09641002-n\",\"pos\":\"n\",\"terms\":[\"branco\",\"homem branco\"],\"definitions\":[\"um homem que é branco\"]}]","braço":"[{\"id\":\"02737660-n\",\"pos\":\"n\",\"terms\":[\"braço\"],\"definitions\":[]},{\"id\":\"02737833-n\",\"pos\":\"n\",\"terms\":[\"braço\"],\"definitions\":[]},{\"id\":\"05563770-n\",\"pos\":\"n\",\"terms\":[\"braço\"],\"definitions\":[\"um membro do ser humano. Tecnicamente, a parte entre o ombro e o cotovelo do membro superior, mas comumente usado para se referir ao membro superior inteiro\"]}]","cabelo":"[{\"id\":\"05254795-n\",\"pos\":\"n\",\"terms\":[\"cabelo\"],\"definitions\":[\"Uma cobertura para o corpo (ou partes dele) que consiste em um crescimento denso de estruturas ciliares (como as da cabeça humana); ajuda a evitar perda de calor\",\"Uma cobertura para o corpo (ou partes dele) que consiste em um crescimento denso de estruturas ciliares (como na cabeça humana); ajuda a evitar perda de calor\"]},{\"id\":\"05256085-n\",\"pos\":\"n\",\"terms\":[\"cabelo\",\"pêlo\"],\"definitions\":[]},{\"id\":\"13761603-n\",\"pos\":\"n\",\"terms\":[\"cabelo\",\"triz\"],\"definitions\":[]}]","cabeça":"[{\"id\":\"05538625-n\",\"pos\":\"n\",\"terms\":[\"cabeça\"],\"definitions\":[]},{\"id\":\"05611302-n\",\"pos\":\"n\",\"terms\":[\"cabeça\",\"mente\",\"psique\"],\"definitions\":[]},{\"id\":\"10007809-n\",\"pos\":\"n\",\"terms\":[\"cabeça\"],\"definitions\":[]},{\"id\":\"10162991-n\",\"pos\":\"n\",\"terms\":[\"cabeça\",\"chefe\",\"liderança\",\"líder\",\"responsável\"],\"definitions\":[]},{\"id\":\"14312481-n\",\"pos\":\"n\",\"terms\":[\"cabeça\"],\"definitions\":[]}]","café":"[{\"id\":\"02935658-n\",\"pos\":\"n\",\"terms\":[\"Cafés\",\"cafeteria\",\"café\",\"lanchonete\",\"restaurante\"],\"definitions\":[]},{\"id\":\"07577918-n\",\"pos\":\"n\",\"terms\":[\"café\"],\"definitions\":[]},{\"id\":\"07920052-n\",\"pos\":\"n\",\"terms\":[\"Café Expresso\",\"café\",\"café expresso\"],\"definitions\":[]},{\"id\":\"07929351-n\",\"pos\":\"n\",\"terms\":[\"café\"],\"definitions\":[]},{\"id\":\"07929519-n\",\"pos\":\"n\",\"terms\":[\"café\"],\"definitions\":[]},{\"id\":\"12662772-n\",\"pos\":\"n\",\"terms\":[\"café\",\"árvore de café\"],\"definitions\":[]}]","caminho":"[{\"id\":\"00038262-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"conduta\",\"corrente\",\"curso\",\"curso de ação\",\"trâmite\"],\"definitions\":[\"curso de ação; \\\"se você persistir nesse caminho, irá certamente falhar\\\"; \\\"uma vez que uma nação embarca em uma conduta torna-se extremamente difícil que alguma retração aconteça\\\"\"]},{\"id\":\"00172710-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"ferramenta\",\"jeito\",\"maneira\",\"meio\",\"modo\"],\"definitions\":[\"como um resultado é obtido ou um fim é alcançado; \\\"um meio de controle\\\"; \\\"um exemplo é o melhor instrumento de instrução\\\"\"]},{\"id\":\"00174003-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\"],\"definitions\":[]},{\"id\":\"00312691-n\",\"pos\":\"n\",\"terms\":[\"caminho\"],\"definitions\":[]},{\"id\":\"00415676-n\",\"pos\":\"n\",\"terms\":[\"caminho\"],\"definitions\":[\"um meio de conduta\",\"uma linha de conduta\"]},{\"id\":\"02671062-n\",\"pos\":\"n\",\"terms\":[\"abordagens\",\"acesso\",\"caminho\",\"estrada\"],\"definitions\":[]},{\"id\":\"03244388-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"entrada\",\"entrada de carros\"],\"definitions\":[\"Uma entrada de carros de uma residência particular.\"]},{\"id\":\"03640589-n\",\"pos\":\"n\",\"terms\":[\"alameda\",\"caminho\"],\"definitions\":[]},{\"id\":\"03640660-n\",\"pos\":\"n\",\"terms\":[\"beco\",\"caminho\",\"faixa\",\"pista\"],\"definitions\":[]},{\"id\":\"03899328-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\",\"trilha\"],\"definitions\":[]},{\"id\":\"03899533-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"caminhos\",\"senda\",\"trilho\",\"trilhos\"],\"definitions\":[]},{\"id\":\"04096066-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\",\"rodovia\",\"via\"],\"definitions\":[\"Um caminho aberto (geralmente público) para viagens ou transporte\"]},{\"id\":\"04463510-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\"],\"definitions\":[]},{\"id\":\"04466613-n\",\"pos\":\"n\",\"terms\":[\"Trilha\",\"caminho\"],\"definitions\":[]},{\"id\":\"04564698-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\",\"via\"],\"definitions\":[]},{\"id\":\"08616311-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\",\"itinerário\",\"itinerários\",\"linha\",\"percurso\",\"rota\"],\"definitions\":[]},{\"id\":\"09387222-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"curso\"],\"definitions\":[]}]","campo":"[{\"id\":\"03119790-n\",\"pos\":\"n\",\"terms\":[\"campo\",\"pista\"],\"definitions\":[\"Instalação que consiste em uma área circunscrita de terra ou água preparada para um esporte.\"]},{\"id\":\"05996646-n\",\"pos\":\"n\",\"terms\":[\"campo\",\"disciplina\",\"domínio\"],\"definitions\":[]},{\"id\":\"08513718-n\",\"pos\":\"n\",\"terms\":[\"campo\",\"terreno\"],\"definitions\":[]},{\"id\":\"08551628-n\",\"pos\":\"n\",\"terms\":[\"campo\",\"teatro\",\"teatro de operações\"],\"definitions\":[]},{\"id\":\"08569777-n\",\"pos\":\"n\",\"terms\":[\"campo\"],\"definitions\":[\"Em algum lugar (fora de um estúdio ou escritório ou biblioteca ou laboratório) onde o trabalho prático é feito e dados são coletados\"]},{\"id\":\"08569998-n\",\"pos\":\"n\",\"terms\":[\"campo\",\"terreno\"],\"definitions\":[]},{\"id\":\"08570758-n\",\"pos\":\"n\",\"terms\":[\"campo\",\"gramado\"],\"definitions\":[]},{\"id\":\"08629199-n\",\"pos\":\"n\",\"terms\":[\"campo\"],\"definitions\":[]},{\"id\":\"08644722-n\",\"pos\":\"n\",\"terms\":[\"campo\",\"zona rural\",\"área rural\"],\"definitions\":[]},{\"id\":\"08659446-n\",\"pos\":\"n\",\"terms\":[\"campo\"],\"definitions\":[]},{\"id\":\"11456760-n\",\"pos\":\"n\",\"terms\":[\"campo\",\"campo de força\"],\"definitions\":[]}]","cantar":"[{\"id\":\"00781903-v\",\"pos\":\"v\",\"terms\":[\"cantar\",\"paquerar\"],\"definitions\":[\"prestar atenção sexual não solicitada e, geralmente, não desejada\"]},{\"id\":\"00857653-v\",\"pos\":\"v\",\"terms\":[\"cantar\",\"corvejar\",\"crocitar\",\"grasnar\"],\"definitions\":[\"fazer barulho de corvo\"]},{\"id\":\"00875951-v\",\"pos\":\"v\",\"terms\":[\"cantar\"],\"definitions\":[\"Ela foi cantada por um estranho na festa.\",\"sugerir sexo a alguem\"]},{\"id\":\"00950936-v\",\"pos\":\"v\",\"terms\":[\"cantar\"],\"definitions\":[]},{\"id\":\"01049737-v\",\"pos\":\"v\",\"terms\":[\"cantar\",\"entoar\"],\"definitions\":[]},{\"id\":\"01067816-v\",\"pos\":\"v\",\"terms\":[\"cantar\"],\"definitions\":[\"fazer sons melodiosos\"]},{\"id\":\"01729431-v\",\"pos\":\"v\",\"terms\":[\"cantar\"],\"definitions\":[]},{\"id\":\"01731031-v\",\"pos\":\"v\",\"terms\":[\"cantar\"],\"definitions\":[\"expressar por canto\"]}]","canto":"[{\"id\":\"00545501-n\",\"pos\":\"n\",\"terms\":[\"canto\",\"canção\"],\"definitions\":[]},{\"id\":\"03109881-n\",\"pos\":\"n\",\"terms\":[\"canto\",\"quina\",\"recanto\",\"rincão\"],\"definitions\":[]},{\"id\":\"06796642-n\",\"pos\":\"n\",\"terms\":[\"canto\"],\"definitions\":[]},{\"id\":\"07034634-n\",\"pos\":\"n\",\"terms\":[\"canto\"],\"definitions\":[]},{\"id\":\"08544419-n\",\"pos\":\"n\",\"terms\":[\"canto\",\"quina\"],\"definitions\":[]},{\"id\":\"08643648-n\",\"pos\":\"n\",\"terms\":[\"canto\"],\"definitions\":[]},{\"id\":\"08659993-n\",\"pos\":\"n\",\"terms\":[\"canto\",\"vértice\"],\"definitions\":[\"O ponto onde três áreas ou superfícies se cruzam ou intersectam\"]},{\"id\":\"09257011-n\",\"pos\":\"n\",\"terms\":[\"canto\"],\"definitions\":[]}]","carro":"[{\"id\":\"02814533-n\",\"pos\":\"n\",\"terms\":[\"carro\"],\"definitions\":[]},{\"id\":\"02958343-n\",\"pos\":\"n\",\"terms\":[\"auto\",\"automóvel\",\"carro\",\"veículo\",\"viatura\"],\"definitions\":[]},{\"id\":\"02959942-n\",\"pos\":\"n\",\"terms\":[\"automotora\",\"automóvel\",\"carro\",\"comboio\",\"trem\",\"vagão\",\"vagões\"],\"definitions\":[]},{\"id\":\"02970849-n\",\"pos\":\"n\",\"terms\":[\"carro\",\"carroça\"],\"definitions\":[]}]","carta":"[{\"id\":\"02962545-n\",\"pos\":\"n\",\"terms\":[\"carta\",\"cartas geográficas\",\"cartão\"],\"definitions\":[]},{\"id\":\"03963982-n\",\"pos\":\"n\",\"terms\":[\"baralho\",\"carta\",\"carta de baralho\"],\"definitions\":[\"uma de um pacote de cartas de baralho\"]},{\"id\":\"04004210-n\",\"pos\":\"n\",\"terms\":[\"carta\",\"placa\"],\"definitions\":[]},{\"id\":\"06624161-n\",\"pos\":\"n\",\"terms\":[\"carta\",\"missiva\"],\"definitions\":[]},{\"id\":\"06626183-n\",\"pos\":\"n\",\"terms\":[\"carta\",\"epístola\"],\"definitions\":[]}]","casa":"[{\"id\":\"03132438-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"ilhó\"],\"definitions\":[]},{\"id\":\"03180865-n\",\"pos\":\"n\",\"terms\":[\"casa\"],\"definitions\":[]},{\"id\":\"03259505-n\",\"pos\":\"n\",\"terms\":[\"aposento\",\"casa\",\"domicílio\",\"habitação\",\"lar\",\"morada\",\"moradia\",\"residência\"],\"definitions\":[]},{\"id\":\"03544360-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"edifício residencial\",\"habitação\",\"vivenda\"],\"definitions\":[]},{\"id\":\"03545150-n\",\"pos\":\"n\",\"terms\":[\"casa\"],\"definitions\":[]},{\"id\":\"03546340-n\",\"pos\":\"n\",\"terms\":[\"abrigo\",\"alojamento\",\"casa\"],\"definitions\":[]},{\"id\":\"04417809-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"teatro\"],\"definitions\":[]},{\"id\":\"07971449-n\",\"pos\":\"n\",\"terms\":[\"casa\"],\"definitions\":[\"linha de família aristocrática\"]},{\"id\":\"08078020-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"família\",\"lar\"],\"definitions\":[]},{\"id\":\"08222966-n\",\"pos\":\"n\",\"terms\":[\"casa\"],\"definitions\":[\"O público reunido em um teatro ou cinema\"]},{\"id\":\"08381296-n\",\"pos\":\"n\",\"terms\":[\"casa\"],\"definitions\":[]},{\"id\":\"08490199-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"lar\"],\"definitions\":[]},{\"id\":\"08558963-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"domicílio\",\"residência\"],\"definitions\":[]},{\"id\":\"08559155-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"domicílio\"],\"definitions\":[]},{\"id\":\"08559508-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"lar\"],\"definitions\":[]},{\"id\":\"08585158-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"lar\"],\"definitions\":[]},{\"id\":\"14513694-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"lar\"],\"definitions\":[]}]","cheiro":"[{\"id\":\"00882961-n\",\"pos\":\"n\",\"terms\":[\"cheiro\",\"odor\"],\"definitions\":[\"o ato de perceber o odor de algo\"]},{\"id\":\"04980008-n\",\"pos\":\"n\",\"terms\":[\"cheiro\",\"odor\"],\"definitions\":[]},{\"id\":\"05713737-n\",\"pos\":\"n\",\"terms\":[\"cheiro\",\"hálito\",\"odor\",\"odores\"],\"definitions\":[]},{\"id\":\"05714161-n\",\"pos\":\"n\",\"terms\":[\"cheiro\"],\"definitions\":[]},{\"id\":\"05714466-n\",\"pos\":\"n\",\"terms\":[\"cheiro\",\"fragrância\",\"odor\",\"perfume\"],\"definitions\":[]},{\"id\":\"14526182-n\",\"pos\":\"n\",\"terms\":[\"atmosfera\",\"cara\",\"cheiro\",\"tom\"],\"definitions\":[]}]","chuva":"[{\"id\":\"05045208-n\",\"pos\":\"n\",\"terms\":[\"chuva\",\"rajada\"],\"definitions\":[\"algo que aconteça rapidamente ou em rápida sucessão\"]},{\"id\":\"09300905-n\",\"pos\":\"n\",\"terms\":[\"chuva\",\"saraiva\",\"saraivada\"],\"definitions\":[]},{\"id\":\"11501381-n\",\"pos\":\"n\",\"terms\":[\"chuva\"],\"definitions\":[]},{\"id\":\"15008607-n\",\"pos\":\"n\",\"terms\":[\"chuva\",\"água pluvial\"],\"definitions\":[]}]","chão":"[{\"id\":\"03365592-n\",\"pos\":\"n\",\"terms\":[\"assoalho\",\"chão\",\"pavimento\",\"piso\"],\"definitions\":[]},{\"id\":\"09282208-n\",\"pos\":\"n\",\"terms\":[\"chão\",\"terra\"],\"definitions\":[\"O chão em que pessoas e animais se movem\"]},{\"id\":\"09334396-n\",\"pos\":\"n\",\"terms\":[\"chão\",\"relevo\",\"relevo (geografia)\",\"solo\",\"terra\",\"terra firme\"],\"definitions\":[]}]","cidade":"[{\"id\":\"08226335-n\",\"pos\":\"n\",\"terms\":[\"cidade\",\"metrópole\",\"metrópoles\"],\"definitions\":[]},{\"id\":\"08524735-n\",\"pos\":\"n\",\"terms\":[\"centro urbano\",\"cidade\",\"metrópole\",\"urbe\"],\"definitions\":[\"uma grande e populosa área urbana; pode incluir vários distritos administrativos independentes\"]},{\"id\":\"08540903-n\",\"pos\":\"n\",\"terms\":[\"cidade\"],\"definitions\":[]}]","claro":"[{\"id\":\"00038625-r\",\"pos\":\"r\",\"terms\":[\"claro\",\"compreensivelmente\",\"de acordo\",\"decerto\",\"naturalmente\"],\"definitions\":[]},{\"id\":\"00181901-r\",\"pos\":\"r\",\"terms\":[\"claramente\",\"claro\",\"distintamente\"],\"definitions\":[]},{\"id\":\"00278551-a\",\"pos\":\"a\",\"terms\":[\"brilhante\",\"claro\",\"luminoso\",\"radiante\",\"vivído\"],\"definitions\":[]},{\"id\":\"00408660-a\",\"pos\":\"a\",\"terms\":[\"claro\"],\"definitions\":[\"(usado de cor) com uma quantidade relativamente pequena de agentes de coloração\"]},{\"id\":\"00697923-a\",\"pos\":\"a\",\"terms\":[\"bem definido\",\"claro\"],\"definitions\":[]}]","coisa":"[{\"id\":\"00002452-n\",\"pos\":\"n\",\"terms\":[\"coisa\"],\"definitions\":[]},{\"id\":\"00034479-n\",\"pos\":\"n\",\"terms\":[\"coisa\"],\"definitions\":[\"uma ação; \\\"como voce pode fazer tal coisa?\\\"\"]},{\"id\":\"03218545-n\",\"pos\":\"n\",\"terms\":[\"coisa\",\"coisas\",\"negócio\",\"troço\"],\"definitions\":[]},{\"id\":\"04355684-n\",\"pos\":\"n\",\"terms\":[\"coisa\",\"coisas\",\"tralha\"],\"definitions\":[\"diversos objetos muito numerosos ou muito pequenos para serem especificados\"]},{\"id\":\"04424418-n\",\"pos\":\"n\",\"terms\":[\"coisa\"],\"definitions\":[]},{\"id\":\"05855004-n\",\"pos\":\"n\",\"terms\":[\"coisa\"],\"definitions\":[]},{\"id\":\"07289831-n\",\"pos\":\"n\",\"terms\":[\"coisa\"],\"definitions\":[]}]","comer":"[{\"id\":\"00274283-v\",\"pos\":\"v\",\"terms\":[\"comer\",\"corroer\"],\"definitions\":[]},{\"id\":\"00615615-v\",\"pos\":\"v\",\"terms\":[\"comer\"],\"definitions\":[]},{\"id\":\"01166351-v\",\"pos\":\"v\",\"terms\":[\"comer\"],\"definitions\":[\"comer uma refeição; ter uma refeição; \\\"Nós não comemos até dez horas porque haviam tantos telefonemas\\\"; \\\"Eu não comi ainda, então eu aceito seu convite de bom grado \\\"\",\"comer uma refeição; tomar uma refeição\"]},{\"id\":\"01168468-v\",\"pos\":\"v\",\"terms\":[\"alimentar se\",\"comer\",\"papar\"],\"definitions\":[\"ingerir comida sólida; \\\"ela estava comendo uma banana\\\"; \\\"oque você comeu de jantar noite passada\\\"\"]},{\"id\":\"01179865-v\",\"pos\":\"v\",\"terms\":[\"comer\"],\"definitions\":[\"ingerir comida; usado só para animais\",\"ingerir comida; usado só por animais; \\\"esse cachorro não se alimenta com certos tipos de carne\\\"; \\\"oque as baleias comem?\\\"\"]},{\"id\":\"01185304-v\",\"pos\":\"v\",\"terms\":[\"almoçar\",\"comer\"],\"definitions\":[]},{\"id\":\"01197014-v\",\"pos\":\"v\",\"terms\":[\"comer\",\"consumir\",\"devorar\"],\"definitions\":[]},{\"id\":\"01426397-v\",\"pos\":\"v\",\"terms\":[\"comer\",\"copular\",\"foder\",\"meter\",\"montar\",\"pinar\",\"transar\",\"trepar\"],\"definitions\":[\"ter relações sexuais com\",\"ter relações sexuais com alguém; \\\"Esta aluna transa todos em seu dormitório\\\"; \\\"Adão copulou Eva\\\"; \\\"Você já foi foder com este homem? \\\"\"]},{\"id\":\"01766273-v\",\"pos\":\"v\",\"terms\":[\"comer\",\"consumir\"],\"definitions\":[\"preocupar ou causar ansiedade de uma forma persistente\"]}]","conto":"[{\"id\":\"06369829-n\",\"pos\":\"n\",\"terms\":[\"conto\",\"estória\",\"história\"],\"definitions\":[]},{\"id\":\"06371999-n\",\"pos\":\"n\",\"terms\":[\"conto\",\"novela\"],\"definitions\":[]},{\"id\":\"06757057-n\",\"pos\":\"n\",\"terms\":[\"conto\",\"história\",\"mentira\",\"mentirinha\"],\"definitions\":[]},{\"id\":\"07220773-n\",\"pos\":\"n\",\"terms\":[\"conto\",\"história\",\"narração\"],\"definitions\":[]}]","coração":"[{\"id\":\"05388805-n\",\"pos\":\"n\",\"terms\":[\"coração\"],\"definitions\":[\"o órgão muscular oco localizado atrás do esterno e entre os pulmões; suas contrações rítmicas movem o sangue através do corpo\"]},{\"id\":\"05919263-n\",\"pos\":\"n\",\"terms\":[\"coração\"],\"definitions\":[]},{\"id\":\"05921123-n\",\"pos\":\"n\",\"terms\":[\"cerne\",\"coração\",\"essência\",\"substância\"],\"definitions\":[\"a parte mais seleta ou mais essencial ou mais vital de alguma idéia ou experiência\"]},{\"id\":\"08524262-n\",\"pos\":\"n\",\"terms\":[\"centro\",\"coração\"],\"definitions\":[]},{\"id\":\"08581897-n\",\"pos\":\"n\",\"terms\":[\"coração\",\"área central\"],\"definitions\":[]},{\"id\":\"13865904-n\",\"pos\":\"n\",\"terms\":[\"coração\"],\"definitions\":[]}]","corpo":"[{\"id\":\"05216365-n\",\"pos\":\"n\",\"terms\":[\"corpo\",\"corpo humano\",\"estrutura organica\"],\"definitions\":[\"A estrutura inteira de um organismo (animal, vegetal ou ser humano)\"]},{\"id\":\"05217168-n\",\"pos\":\"n\",\"terms\":[\"anatomia\",\"carne\",\"corpo\",\"corpo humano\"],\"definitions\":[]},{\"id\":\"05217859-n\",\"pos\":\"n\",\"terms\":[\"cadáver\",\"corpo\",\"defunto\",\"morto\",\"restos mortais\"],\"definitions\":[]},{\"id\":\"05218119-n\",\"pos\":\"n\",\"terms\":[\"cadáver\",\"corpo\",\"defunto\",\"restos mortais\"],\"definitions\":[]},{\"id\":\"05221526-n\",\"pos\":\"n\",\"terms\":[\"corpo\"],\"definitions\":[]},{\"id\":\"05549830-n\",\"pos\":\"n\",\"terms\":[\"corpo\",\"torso\",\"tronco\"],\"definitions\":[]},{\"id\":\"08005260-n\",\"pos\":\"n\",\"terms\":[\"corpo\"],\"definitions\":[]},{\"id\":\"08190754-n\",\"pos\":\"n\",\"terms\":[\"corpo\"],\"definitions\":[]},{\"id\":\"08212527-n\",\"pos\":\"n\",\"terms\":[\"corpo\"],\"definitions\":[]},{\"id\":\"08213079-n\",\"pos\":\"n\",\"terms\":[\"corpo\"],\"definitions\":[]},{\"id\":\"08436288-n\",\"pos\":\"n\",\"terms\":[\"corpo\"],\"definitions\":[]},{\"id\":\"09224911-n\",\"pos\":\"n\",\"terms\":[\"corpo\"],\"definitions\":[]}]","correr":"[{\"id\":\"00459498-v\",\"pos\":\"v\",\"terms\":[\"acelerar\",\"apressar\",\"correr\"],\"definitions\":[\"agir ou se mover em alta velocidade\",\"ação ou movimento em alta velocidade\"]},{\"id\":\"01086103-v\",\"pos\":\"v\",\"terms\":[\"correr\"],\"definitions\":[]},{\"id\":\"01212230-v\",\"pos\":\"v\",\"terms\":[\"correr\",\"passar\"],\"definitions\":[\"passar por cima, do lado ou através de algo\"]},{\"id\":\"01842068-v\",\"pos\":\"v\",\"terms\":[\"correr\",\"voar\"],\"definitions\":[]},{\"id\":\"01914947-v\",\"pos\":\"v\",\"terms\":[\"correr\"],\"definitions\":[\"cobrir correndo; correr uma certa distância\"]},{\"id\":\"01926311-v\",\"pos\":\"v\",\"terms\":[\"correr\"],\"definitions\":[\"mover rápido usando os pés, com um pé fora do chão a qualquer momento\"]},{\"id\":\"01927447-v\",\"pos\":\"v\",\"terms\":[\"correr\"],\"definitions\":[]},{\"id\":\"01928390-v\",\"pos\":\"v\",\"terms\":[\"correr\"],\"definitions\":[\"Correr como exercício\"]},{\"id\":\"02058994-v\",\"pos\":\"v\",\"terms\":[\"apressar\",\"correr\"],\"definitions\":[\"mover-se rapidamente\"]},{\"id\":\"02059770-v\",\"pos\":\"v\",\"terms\":[\"arremeter\",\"correr\"],\"definitions\":[\"correr com a bola, em futebol\"]},{\"id\":\"02061495-v\",\"pos\":\"v\",\"terms\":[\"acelerar\",\"correr\",\"correr de forma repentina\"],\"definitions\":[]},{\"id\":\"02066939-v\",\"pos\":\"v\",\"terms\":[\"correr\",\"fluir\",\"manar\"],\"definitions\":[]},{\"id\":\"02069248-v\",\"pos\":\"v\",\"terms\":[\"correr\",\"fluir\"],\"definitions\":[]},{\"id\":\"02070874-v\",\"pos\":\"v\",\"terms\":[\"correr\"],\"definitions\":[]},{\"id\":\"02369948-v\",\"pos\":\"v\",\"terms\":[\"correr\"],\"definitions\":[\"Trabalhar o mais rápido possível para um objetivo, às vezes em concorrência com outros\"]}]","criança":"[{\"id\":\"09833441-n\",\"pos\":\"n\",\"terms\":[\"criança\"],\"definitions\":[]},{\"id\":\"09917593-n\",\"pos\":\"n\",\"terms\":[\"criança\",\"jovem\",\"menino\"],\"definitions\":[\"uma pessoa jovem de ambos os sexos\"]},{\"id\":\"09918248-n\",\"pos\":\"n\",\"terms\":[\"criança\",\"filho\",\"menino\"],\"definitions\":[\"um filho ou filha de qualquer idade\"]},{\"id\":\"09918554-n\",\"pos\":\"n\",\"terms\":[\"bebê\",\"criança\",\"menino\"],\"definitions\":[]},{\"id\":\"09976429-n\",\"pos\":\"n\",\"terms\":[\"criança\",\"criatura\",\"ser\"],\"definitions\":[]}]","cão":"[{\"id\":\"02083346-n\",\"pos\":\"n\",\"terms\":[\"canídeo\",\"cão\"],\"definitions\":[]},{\"id\":\"02084071-n\",\"pos\":\"n\",\"terms\":[\"cachorro\",\"cão\"],\"definitions\":[\"um membro do gênero Canis (provavelmente descendente do lobo comum) que foi domesticada pelo homem desde os tempos pré-históricos; ocorre em muitas raças\"]},{\"id\":\"09542339-n\",\"pos\":\"n\",\"terms\":[\"capeta\",\"cão\",\"demo\",\"demónio\",\"demônio\",\"diabo\"],\"definitions\":[]}]","céu":"[{\"id\":\"05627785-n\",\"pos\":\"n\",\"terms\":[\"Céu\",\"céu\"],\"definitions\":[]},{\"id\":\"08521267-n\",\"pos\":\"n\",\"terms\":[\"céu\",\"esfera celeste\",\"firmamento\"],\"definitions\":[]},{\"id\":\"08565506-n\",\"pos\":\"n\",\"terms\":[\"Paraíso\",\"alturas\",\"céu\",\"olimpo\",\"paraíso\"],\"definitions\":[]},{\"id\":\"09436708-n\",\"pos\":\"n\",\"terms\":[\"céu\"],\"definitions\":[]}]","dedo":"[{\"id\":\"05566097-n\",\"pos\":\"n\",\"terms\":[\"dedo\",\"dedo da mão\",\"dígito\"],\"definitions\":[]},{\"id\":\"05566504-n\",\"pos\":\"n\",\"terms\":[\"dedo\",\"dedo da mão\"],\"definitions\":[\"qualquer dos membros finais da mão (às vezes, excetuando o polegar)\"]},{\"id\":\"05567217-n\",\"pos\":\"n\",\"terms\":[\"dedo\",\"dedo polegar\",\"polegar\"],\"definitions\":[]},{\"id\":\"05577410-n\",\"pos\":\"n\",\"terms\":[\"artelho\",\"dedo\",\"dedo do pé\"],\"definitions\":[]},{\"id\":\"05577654-n\",\"pos\":\"n\",\"terms\":[\"dedo\",\"dedo da mão\",\"dedo do pé\"],\"definitions\":[]},{\"id\":\"13653461-n\",\"pos\":\"n\",\"terms\":[\"dedo\"],\"definitions\":[]}]","dente":"[{\"id\":\"02155872-n\",\"pos\":\"n\",\"terms\":[\"dente\"],\"definitions\":[]},{\"id\":\"04439585-n\",\"pos\":\"n\",\"terms\":[\"dente\"],\"definitions\":[]},{\"id\":\"04452848-n\",\"pos\":\"n\",\"terms\":[\"dente\"],\"definitions\":[]},{\"id\":\"04453037-n\",\"pos\":\"n\",\"terms\":[\"dente\"],\"definitions\":[]},{\"id\":\"05282746-n\",\"pos\":\"n\",\"terms\":[\"Dentes\",\"dente\"],\"definitions\":[]},{\"id\":\"05307773-n\",\"pos\":\"n\",\"terms\":[\"dente\",\"molar\"],\"definitions\":[]}]","dia":"[{\"id\":\"14484516-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]},{\"id\":\"15123115-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]},{\"id\":\"15136453-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]},{\"id\":\"15136723-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]},{\"id\":\"15155220-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]},{\"id\":\"15157041-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]},{\"id\":\"15157225-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]},{\"id\":\"15159583-n\",\"pos\":\"n\",\"terms\":[\"data\",\"dia\"],\"definitions\":[]},{\"id\":\"15164957-n\",\"pos\":\"n\",\"terms\":[\"dia\",\"jornada\"],\"definitions\":[]},{\"id\":\"15208333-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]},{\"id\":\"15208540-n\",\"pos\":\"n\",\"terms\":[\"dia\"],\"definitions\":[]}]","dizer":"[{\"id\":\"00720961-v\",\"pos\":\"v\",\"terms\":[\"compreender\",\"dizer\",\"saber\"],\"definitions\":[]},{\"id\":\"00820976-v\",\"pos\":\"v\",\"terms\":[\"certificar\",\"demonstrar\",\"dizer\",\"manifestar\",\"provar\"],\"definitions\":[]},{\"id\":\"00878136-v\",\"pos\":\"v\",\"terms\":[\"atestar\",\"declarar\",\"dizer\",\"propor\",\"submeter\"],\"definitions\":[\"apresentar um caso ou proposicao\"]},{\"id\":\"00917300-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"supor\"],\"definitions\":[]},{\"id\":\"00923197-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"indicar\"],\"definitions\":[]},{\"id\":\"00928959-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"expressar\",\"falar\"],\"definitions\":[\"comunicar ou expressar de forma não verbal\"]},{\"id\":\"00941990-v\",\"pos\":\"v\",\"terms\":[\"conversar\",\"dizer\",\"falar\",\"proferir\",\"verbalizar\"],\"definitions\":[\"expressar com a fala;\",\"expressar com a fala; \\\"Ela diz um monte de besteiras \\\"; \\\" Este paciente deprimido não quer falar \\\"\"]},{\"id\":\"00945499-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"recitar\"],\"definitions\":[\"Recitar ou repetir um texto fixo\",\"recitar ou repetir um texto fixo\"]},{\"id\":\"00955472-v\",\"pos\":\"v\",\"terms\":[\"apontar\",\"dizer\",\"indicar\"],\"definitions\":[\"direcionar (uma observação) em direção a um objetivo pretendido;\",\"direcionar (uma observação) em direção a um objetivo pretendido; \\\"Ela queria apontar um trocadilho\\\"\"]},{\"id\":\"00963570-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"falar\",\"usar a lingua\"],\"definitions\":[\"uso da linguagem; \\\"o bebê já fala\\\"; \\\"o prisioneiro não quer dizer\\\"; \\\"eles falam um dialeto estranho\\\"\"]},{\"id\":\"00978369-v\",\"pos\":\"v\",\"terms\":[\"articular\",\"dizer\",\"enunciar\",\"vocalizar\"],\"definitions\":[]},{\"id\":\"00978549-v\",\"pos\":\"v\",\"terms\":[\"articular\",\"dizer\",\"enunciar\",\"falar\",\"pronunciar\"],\"definitions\":[\"falar, pronunciar, ou proferiri de uma certa maneira; \\\"Ela pronuncia palavras em francês de forma engraçada\\\"; \\\"Eu não posso dizer -zip wire- '\\\"; \\\" A criança consegue falar esta palavra complicada? \\\"\"]},{\"id\":\"00979870-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"falar\"],\"definitions\":[\"expressar em voz alta\"]},{\"id\":\"00980453-v\",\"pos\":\"v\",\"terms\":[\"articular\",\"dizer\",\"expressar\",\"formular\"],\"definitions\":[]},{\"id\":\"01009240-v\",\"pos\":\"v\",\"terms\":[\"contar\",\"dizer\",\"falar\"],\"definitions\":[\"expressar em palavras: \\\"Ele disse que queria se casar com ela\\\"; \\\"me diga o que está incomodando\\\"; \\\"fale de sua opinião\\\"; \\\"diga seu nome \\\"\"]},{\"id\":\"01009821-v\",\"pos\":\"v\",\"terms\":[\"afirmar\",\"declarar\",\"dizer\"],\"definitions\":[\"Afirmar como sua opinião ou julgamento\",\"declarar\"]},{\"id\":\"02730813-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"ler\"],\"definitions\":[\"ter ou conter um determinado texto ou forma\"]},{\"id\":\"07151380-n\",\"pos\":\"n\",\"terms\":[\"ditado\",\"dizer\",\"expressão\",\"idioma\",\"locução\",\"provérbio\"],\"definitions\":[]},{\"id\":\"07152259-n\",\"pos\":\"n\",\"terms\":[\"Lemas\",\"cambial\",\"dizer\",\"lema\",\"mote\"],\"definitions\":[]}]","doce":"[{\"id\":\"00472323-r\",\"pos\":\"r\",\"terms\":[\"doce\",\"docemente\"],\"definitions\":[\"De forma carinhosa ou amorosa ('doce' é às vezes uma variante poética ou informal de 'carinho')\"]},{\"id\":\"02367604-a\",\"pos\":\"a\",\"terms\":[\"açucarado\",\"doce\"],\"definitions\":[\"(usado para vinhos) com um teor de açúcar residual elevado\"]},{\"id\":\"02368336-a\",\"pos\":\"a\",\"terms\":[\"doce\"],\"definitions\":[]},{\"id\":\"04994413-n\",\"pos\":\"n\",\"terms\":[\"Doce\"],\"definitions\":[]},{\"id\":\"07596684-n\",\"pos\":\"n\",\"terms\":[\"bala\",\"doce\"],\"definitions\":[]},{\"id\":\"07609840-n\",\"pos\":\"n\",\"terms\":[\"doce\",\"sobremesa\"],\"definitions\":[]}]","dor":"[{\"id\":\"05724694-n\",\"pos\":\"n\",\"terms\":[\"dor\"],\"definitions\":[]},{\"id\":\"05833683-n\",\"pos\":\"n\",\"terms\":[\"aflição\",\"dor\",\"mágoa\",\"pesar\",\"tristeza\"],\"definitions\":[]},{\"id\":\"07494363-n\",\"pos\":\"n\",\"terms\":[\"Dor\",\"angústia\",\"dor\"],\"definitions\":[]},{\"id\":\"07495327-n\",\"pos\":\"n\",\"terms\":[\"agonia\",\"dor\",\"martírio\",\"tormento\",\"tortura\"],\"definitions\":[]},{\"id\":\"07496463-n\",\"pos\":\"n\",\"terms\":[\"dor\",\"sofrimento\"],\"definitions\":[]},{\"id\":\"07521674-n\",\"pos\":\"n\",\"terms\":[\"consternação\",\"dor\",\"medo\",\"pavor\",\"temor\"],\"definitions\":[]},{\"id\":\"07534430-n\",\"pos\":\"n\",\"terms\":[\"desgosto\",\"dor\",\"mágoa\",\"pesar\",\"tristeza\"],\"definitions\":[]},{\"id\":\"07535010-n\",\"pos\":\"n\",\"terms\":[\"amargura\",\"coração partido\",\"desgosto\",\"dor\",\"pesar\",\"tristeza\"],\"definitions\":[]},{\"id\":\"07535532-n\",\"pos\":\"n\",\"terms\":[\"dor\"],\"definitions\":[]},{\"id\":\"14322699-n\",\"pos\":\"n\",\"terms\":[\"cefaleia\",\"dor\",\"dor de cabeça\"],\"definitions\":[]},{\"id\":\"14323683-n\",\"pos\":\"n\",\"terms\":[\"dor\"],\"definitions\":[]},{\"id\":\"14332617-n\",\"pos\":\"n\",\"terms\":[\"dor\"],\"definitions\":[]}]","dormir":"[{\"id\":\"00014405-v\",\"pos\":\"v\",\"terms\":[\"cochilar\",\"descansar\",\"dormir\",\"repousar\"],\"definitions\":[\"estar repousando\"]},{\"id\":\"00014742-v\",\"pos\":\"v\",\"terms\":[\"capotar\",\"cochilar\",\"dormir\",\"dormitar\",\"sonecar\"],\"definitions\":[\"estar dormindo\"]},{\"id\":\"00017282-v\",\"pos\":\"v\",\"terms\":[\"adormecer\",\"cair no sono\",\"cochilar\",\"dar dormida\",\"dormir\",\"dormitar\"],\"definitions\":[\"mudar de um estado alerto para um estado de sono\"]}]","escrever":"[{\"id\":\"00993014-v\",\"pos\":\"v\",\"terms\":[\"escrever\",\"redigir\"],\"definitions\":[\"comunicar ou expressar através da escrita; \\\"Por favor me escreva todo dia\\\"\"]},{\"id\":\"01007027-v\",\"pos\":\"v\",\"terms\":[\"escrever\"],\"definitions\":[]},{\"id\":\"01031966-v\",\"pos\":\"v\",\"terms\":[\"escrever\"],\"definitions\":[]},{\"id\":\"01691057-v\",\"pos\":\"v\",\"terms\":[\"escrever\"],\"definitions\":[\"marcra ou traçar sobre uma superfície\"]},{\"id\":\"01698271-v\",\"pos\":\"v\",\"terms\":[\"compor\",\"escrever\"],\"definitions\":[\"produzir uma obra literária\"]},{\"id\":\"01699896-v\",\"pos\":\"v\",\"terms\":[\"escrever\",\"grafar\",\"soletrar\"],\"definitions\":[]},{\"id\":\"01704452-v\",\"pos\":\"v\",\"terms\":[\"escrever\"],\"definitions\":[\"ser autor de\"]},{\"id\":\"01705494-v\",\"pos\":\"v\",\"terms\":[\"compor\",\"escrever\"],\"definitions\":[]},{\"id\":\"01744611-v\",\"pos\":\"v\",\"terms\":[\"escrever\",\"publicar\"],\"definitions\":[\"ter (um do seus trabalhos escritos) mandado para publicação\"]}]","escritor":"[{\"id\":\"10363573-n\",\"pos\":\"n\",\"terms\":[\"escritor\",\"novelista\"],\"definitions\":[]},{\"id\":\"10794014-n\",\"pos\":\"n\",\"terms\":[\"autor\",\"escritor\"],\"definitions\":[\"escrever (livros ou histórias ou artigos ou coisas semelhantes) profissionalmente (por dinheiro)\"]},{\"id\":\"10801291-n\",\"pos\":\"n\",\"terms\":[\"escritor\"],\"definitions\":[]}]","escuro":"[{\"id\":\"00273082-a\",\"pos\":\"a\",\"terms\":[\"escuro\"],\"definitions\":[]},{\"id\":\"00409440-a\",\"pos\":\"a\",\"terms\":[\"escuro\"],\"definitions\":[]}]","escutar":"[{\"id\":\"02169702-v\",\"pos\":\"v\",\"terms\":[\"escutar\",\"ouvir\",\"ouvir dizer\",\"sentir\"],\"definitions\":[]},{\"id\":\"02169891-v\",\"pos\":\"v\",\"terms\":[\"dar atenção a\",\"escutar\",\"ouvir\"],\"definitions\":[]},{\"id\":\"02170427-v\",\"pos\":\"v\",\"terms\":[\"assistir\",\"atender\",\"escutar\",\"fixar a atenção em\",\"prestar a atenção\"],\"definitions\":[]},{\"id\":\"02171039-v\",\"pos\":\"v\",\"terms\":[\"escutar\"],\"definitions\":[]},{\"id\":\"02571901-v\",\"pos\":\"v\",\"terms\":[\"escutar\",\"obedecer\"],\"definitions\":[\"Prestar atenção; dar atenção a\"]}]","espaço":"[{\"id\":\"00028651-n\",\"pos\":\"n\",\"terms\":[\"espaço\",\"infinito\"],\"definitions\":[]},{\"id\":\"00029007-n\",\"pos\":\"n\",\"terms\":[\"espaço\"],\"definitions\":[]},{\"id\":\"04030655-n\",\"pos\":\"n\",\"terms\":[\"espaço\"],\"definitions\":[]},{\"id\":\"06839190-n\",\"pos\":\"n\",\"terms\":[\"espaço\"],\"definitions\":[\"um caracter em branco usado para separar palavras sucessivas na escrita ou impressão\"]},{\"id\":\"06862202-n\",\"pos\":\"n\",\"terms\":[\"espaço\"],\"definitions\":[]},{\"id\":\"13777764-n\",\"pos\":\"n\",\"terms\":[\"espaço\"],\"definitions\":[]},{\"id\":\"13910384-n\",\"pos\":\"n\",\"terms\":[\"espaço\"],\"definitions\":[]}]","espera":"[{\"id\":\"01063939-n\",\"pos\":\"n\",\"terms\":[\"espera\"],\"definitions\":[]}]","espírito":"[{\"id\":\"09545324-n\",\"pos\":\"n\",\"terms\":[\"alma\",\"espírito\",\"fantasma\"],\"definitions\":[]},{\"id\":\"10636598-n\",\"pos\":\"n\",\"terms\":[\"alma\",\"espírito\"],\"definitions\":[]},{\"id\":\"13985818-n\",\"pos\":\"n\",\"terms\":[\"espírito\",\"estado emocional\",\"humor\"],\"definitions\":[\"o estado das emoções de uma pessoa (especialmente em matéria de prazer ou desânimo)\"]}]","estrada":"[{\"id\":\"00174003-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\"],\"definitions\":[]},{\"id\":\"02671062-n\",\"pos\":\"n\",\"terms\":[\"abordagens\",\"acesso\",\"caminho\",\"estrada\"],\"definitions\":[]},{\"id\":\"02758863-n\",\"pos\":\"n\",\"terms\":[\"Autobahn\",\"estrada\",\"vias rápidas\"],\"definitions\":[]},{\"id\":\"03519578-n\",\"pos\":\"n\",\"terms\":[\"estrada\",\"estradas principais\"],\"definitions\":[]},{\"id\":\"03519981-n\",\"pos\":\"n\",\"terms\":[\"auto-estrada\",\"autoestradas\",\"estrada\",\"rodovia\"],\"definitions\":[]},{\"id\":\"03899328-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\",\"trilha\"],\"definitions\":[]},{\"id\":\"04096066-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\",\"rodovia\",\"via\"],\"definitions\":[\"Um caminho aberto (geralmente público) para viagens ou transporte\"]},{\"id\":\"04097622-n\",\"pos\":\"n\",\"terms\":[\"estrada\",\"rua\"],\"definitions\":[\"uma estrada (especialmente a parte da estrada) sobre o qual os veículos viajam\"]},{\"id\":\"04335209-n\",\"pos\":\"n\",\"terms\":[\"estrada\",\"rua\"],\"definitions\":[\"a parte de uma passagem entre as calçadas; a parte da rua na qual viajam os veículos\"]},{\"id\":\"04426618-n\",\"pos\":\"n\",\"terms\":[\"estrada\",\"rua\"],\"definitions\":[]},{\"id\":\"04463510-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\"],\"definitions\":[]},{\"id\":\"04564698-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\",\"via\"],\"definitions\":[]},{\"id\":\"08616311-n\",\"pos\":\"n\",\"terms\":[\"caminho\",\"estrada\",\"itinerário\",\"itinerários\",\"linha\",\"percurso\",\"rota\"],\"definitions\":[]}]","estrela":"[{\"id\":\"00434657-n\",\"pos\":\"n\",\"terms\":[\"estrela\",\"estrelinha\"],\"definitions\":[]},{\"id\":\"09239740-n\",\"pos\":\"n\",\"terms\":[\"astro\",\"corpo celeste\",\"estrela\"],\"definitions\":[]},{\"id\":\"09444100-n\",\"pos\":\"n\",\"terms\":[\"estrela\"],\"definitions\":[]},{\"id\":\"09444783-n\",\"pos\":\"n\",\"terms\":[\"estrela\"],\"definitions\":[]},{\"id\":\"10536416-n\",\"pos\":\"n\",\"terms\":[\"estrela\",\"estrela do rock\"],\"definitions\":[]},{\"id\":\"10648696-n\",\"pos\":\"n\",\"terms\":[\"ator principal\",\"estrela\"],\"definitions\":[]},{\"id\":\"13881644-n\",\"pos\":\"n\",\"terms\":[\"estrela\"],\"definitions\":[]}]","falar":"[{\"id\":\"00830761-v\",\"pos\":\"v\",\"terms\":[\"falar\",\"palestrar\"],\"definitions\":[\"proporcionar uma palestra ou fala; \\\"Ela vai falar na Universidade Rutgers, na próxima semana\\\"; \\\"Alguma vez você palestrou em Harvard?\\\"\"]},{\"id\":\"00928959-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"expressar\",\"falar\"],\"definitions\":[\"comunicar ou expressar de forma não verbal\"]},{\"id\":\"00937208-v\",\"pos\":\"v\",\"terms\":[\"falar\",\"falar demais\",\"tagarelar\"],\"definitions\":[]},{\"id\":\"00941346-v\",\"pos\":\"v\",\"terms\":[\"emitir\",\"falar\"],\"definitions\":[]},{\"id\":\"00941990-v\",\"pos\":\"v\",\"terms\":[\"conversar\",\"dizer\",\"falar\",\"proferir\",\"verbalizar\"],\"definitions\":[\"expressar com a fala;\",\"expressar com a fala; \\\"Ela diz um monte de besteiras \\\"; \\\" Este paciente deprimido não quer falar \\\"\"]},{\"id\":\"00943563-v\",\"pos\":\"v\",\"terms\":[\"conversar\",\"discutir\",\"falar\"],\"definitions\":[\"discutir ou mencionar; \\\"Eles falaram de muitas coisas\\\"\"]},{\"id\":\"00944788-v\",\"pos\":\"v\",\"terms\":[\"falar\"],\"definitions\":[]},{\"id\":\"00962447-v\",\"pos\":\"v\",\"terms\":[\"dialogar\",\"falar\"],\"definitions\":[\"trocar idéia; falar com; \\\"muitas vezes nós falamos de negócios\\\"; \\\"Ações falam mais alto que palavras\\\"\"]},{\"id\":\"00963570-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"falar\",\"usar a lingua\"],\"definitions\":[\"uso da linguagem; \\\"o bebê já fala\\\"; \\\"o prisioneiro não quer dizer\\\"; \\\"eles falam um dialeto estranho\\\"\"]},{\"id\":\"00978549-v\",\"pos\":\"v\",\"terms\":[\"articular\",\"dizer\",\"enunciar\",\"falar\",\"pronunciar\"],\"definitions\":[\"falar, pronunciar, ou proferiri de uma certa maneira; \\\"Ela pronuncia palavras em francês de forma engraçada\\\"; \\\"Eu não posso dizer -zip wire- '\\\"; \\\" A criança consegue falar esta palavra complicada? \\\"\"]},{\"id\":\"00979870-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"falar\"],\"definitions\":[\"expressar em voz alta\"]},{\"id\":\"00989201-v\",\"pos\":\"v\",\"terms\":[\"discursar\",\"falar\"],\"definitions\":[\"fazer um discurso para alguem\"]},{\"id\":\"01009240-v\",\"pos\":\"v\",\"terms\":[\"contar\",\"dizer\",\"falar\"],\"definitions\":[\"expressar em palavras: \\\"Ele disse que queria se casar com ela\\\"; \\\"me diga o que está incomodando\\\"; \\\"fale de sua opinião\\\"; \\\"diga seu nome \\\"\"]},{\"id\":\"01033527-v\",\"pos\":\"v\",\"terms\":[\"cobrir\",\"endereçar\",\"falar\",\"lidar\",\"tratar\"],\"definitions\":[\"agir verbalmente ou em alguma forma de expressão artística; \\\"Este livro trata de incesto\\\"; \\\"O curso fala de todas as civilizações ocidentais\\\"; \\\"O novo livro trata da história da China\\\"\",\"lidar com verbalmente ou em alguma forma de expressão artística\"]},{\"id\":\"01034312-v\",\"pos\":\"v\",\"terms\":[\"discorrer\",\"discursar\",\"discutir\",\"falar\"],\"definitions\":[]},{\"id\":\"02135607-v\",\"pos\":\"v\",\"terms\":[\"falar\",\"soar\"],\"definitions\":[]}]","família":"[{\"id\":\"05838765-n\",\"pos\":\"n\",\"terms\":[\"categoria\",\"classe\",\"família\"],\"definitions\":[]},{\"id\":\"07969695-n\",\"pos\":\"n\",\"terms\":[\"clã\",\"familia\",\"família\",\"tribo\"],\"definitions\":[]},{\"id\":\"07970406-n\",\"pos\":\"n\",\"terms\":[\"família\"],\"definitions\":[]},{\"id\":\"07970721-n\",\"pos\":\"n\",\"terms\":[\"família\"],\"definitions\":[]},{\"id\":\"07971141-n\",\"pos\":\"n\",\"terms\":[\"família\",\"povo\"],\"definitions\":[]},{\"id\":\"07997703-n\",\"pos\":\"n\",\"terms\":[\"categoria\",\"classe\",\"família\",\"grupo\"],\"definitions\":[]},{\"id\":\"08078020-n\",\"pos\":\"n\",\"terms\":[\"casa\",\"família\",\"lar\"],\"definitions\":[]},{\"id\":\"08101937-n\",\"pos\":\"n\",\"terms\":[\"descendência\",\"família\",\"linhagem\",\"sangue\"],\"definitions\":[]},{\"id\":\"08107499-n\",\"pos\":\"n\",\"terms\":[\"classe\",\"família\"],\"definitions\":[]},{\"id\":\"10236304-n\",\"pos\":\"n\",\"terms\":[\"família\",\"parente\"],\"definitions\":[]}]","feliz":"[{\"id\":\"01148283-a\",\"pos\":\"a\",\"terms\":[\"contente\",\"feliz\"],\"definitions\":[]},{\"id\":\"01361414-a\",\"pos\":\"a\",\"terms\":[\"alegre\",\"contente\",\"feliz\",\"grato\"],\"definitions\":[]}]","festa":"[{\"id\":\"00428000-n\",\"pos\":\"n\",\"terms\":[\"celebração\",\"festa\",\"festividade\"],\"definitions\":[\"qualquer diversão alegre\"]},{\"id\":\"07447261-n\",\"pos\":\"n\",\"terms\":[\"acontecimento\",\"festa\"],\"definitions\":[]},{\"id\":\"07447641-n\",\"pos\":\"n\",\"terms\":[\"balada\",\"festa\"],\"definitions\":[]},{\"id\":\"07448038-n\",\"pos\":\"n\",\"terms\":[\"festa\"],\"definitions\":[]},{\"id\":\"07449862-n\",\"pos\":\"n\",\"terms\":[\"banquete\",\"festa\"],\"definitions\":[]},{\"id\":\"07450651-n\",\"pos\":\"n\",\"terms\":[\"celebração\",\"festa\",\"rotulagem\"],\"definitions\":[]},{\"id\":\"07450842-n\",\"pos\":\"n\",\"terms\":[\"cerimónia\",\"cerimônia\",\"festa\"],\"definitions\":[]},{\"id\":\"08252602-n\",\"pos\":\"n\",\"terms\":[\"festa\"],\"definitions\":[]},{\"id\":\"08253045-n\",\"pos\":\"n\",\"terms\":[\"festa\"],\"definitions\":[]},{\"id\":\"08253640-n\",\"pos\":\"n\",\"terms\":[\"banquete\",\"festa\"],\"definitions\":[]}]","filho":"[{\"id\":\"09871229-n\",\"pos\":\"n\",\"terms\":[\"filho\",\"garoto\",\"menino\",\"moço\",\"rapaz\"],\"definitions\":[]},{\"id\":\"09918248-n\",\"pos\":\"n\",\"terms\":[\"criança\",\"filho\",\"menino\"],\"definitions\":[\"um filho ou filha de qualquer idade\"]},{\"id\":\"09918762-n\",\"pos\":\"n\",\"terms\":[\"filho\"],\"definitions\":[]},{\"id\":\"10373998-n\",\"pos\":\"n\",\"terms\":[\"descendente\",\"descendência\",\"filho\"],\"definitions\":[]},{\"id\":\"10624074-n\",\"pos\":\"n\",\"terms\":[\"filho\",\"garoto\",\"menino\"],\"definitions\":[\"Um descendente humano masculino\"]}]","fim":"[{\"id\":\"05981230-n\",\"pos\":\"n\",\"terms\":[\"fim\",\"intenção\",\"objetivo\",\"ponto de mira\"],\"definitions\":[]},{\"id\":\"07291312-n\",\"pos\":\"n\",\"terms\":[\"chegada\",\"conclusão\",\"fim\",\"final\",\"resultado\"],\"definitions\":[]},{\"id\":\"07291794-n\",\"pos\":\"n\",\"terms\":[\"fim\",\"final\"],\"definitions\":[]},{\"id\":\"07333162-n\",\"pos\":\"n\",\"terms\":[\"fim\"],\"definitions\":[]},{\"id\":\"08566028-n\",\"pos\":\"n\",\"terms\":[\"fim\",\"final\"],\"definitions\":[]},{\"id\":\"11410625-n\",\"pos\":\"n\",\"terms\":[\"consequência\",\"conseqüência\",\"efeito\",\"fim\",\"resultado\"],\"definitions\":[]},{\"id\":\"15143477-n\",\"pos\":\"n\",\"terms\":[\"fim\",\"morte\",\"queda\"],\"definitions\":[]},{\"id\":\"15266911-n\",\"pos\":\"n\",\"terms\":[\"cabo\",\"conclusão\",\"fim\",\"final\",\"término\",\"ultimação\"],\"definitions\":[\"o momento em que algo termina\"]},{\"id\":\"15267536-n\",\"pos\":\"n\",\"terms\":[\"acabamento\",\"conclusão\",\"fim\",\"final\"],\"definitions\":[]}]","flor":"[{\"id\":\"11669335-n\",\"pos\":\"n\",\"terms\":[\"flor\",\"florada\",\"floração\"],\"definitions\":[\"órgão reprodutivo das plantas angiospermas, especialmente um com partes vistosas ou coloridas\"]},{\"id\":\"11669921-n\",\"pos\":\"n\",\"terms\":[\"flor\"],\"definitions\":[]},{\"id\":\"15295045-n\",\"pos\":\"n\",\"terms\":[\"auge\",\"flor\",\"floração\"],\"definitions\":[]}]","fogo":"[{\"id\":\"03343560-n\",\"pos\":\"n\",\"terms\":[\"chaminé\",\"fogo\"],\"definitions\":[]},{\"id\":\"06711159-n\",\"pos\":\"n\",\"terms\":[\"ataque\",\"fogo\"],\"definitions\":[]},{\"id\":\"07302836-n\",\"pos\":\"n\",\"terms\":[\"fogo\",\"incêndio\"],\"definitions\":[]},{\"id\":\"07303697-n\",\"pos\":\"n\",\"terms\":[\"conflagração\",\"fogo\",\"incêndio\"],\"definitions\":[]},{\"id\":\"13480848-n\",\"pos\":\"n\",\"terms\":[\"chama\",\"flama\",\"fogo\",\"labareda\"],\"definitions\":[]},{\"id\":\"14842847-n\",\"pos\":\"n\",\"terms\":[\"fogo\"],\"definitions\":[]}]","folha":"[{\"id\":\"04189482-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"folhadelata\",\"lata\",\"placa\"],\"definitions\":[]},{\"id\":\"04240327-n\",\"pos\":\"n\",\"terms\":[\"folha\"],\"definitions\":[]},{\"id\":\"04439840-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"folha de lata\",\"lata\",\"lámina de metal\"],\"definitions\":[]},{\"id\":\"06255777-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"folha de papel\",\"folhas\",\"papel\"],\"definitions\":[]},{\"id\":\"06256229-n\",\"pos\":\"n\",\"terms\":[\"folha\"],\"definitions\":[]},{\"id\":\"06259487-n\",\"pos\":\"n\",\"terms\":[\"folha\"],\"definitions\":[]},{\"id\":\"06267145-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"jornal\",\"periódico\"],\"definitions\":[]},{\"id\":\"06267655-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"gazeta\",\"jornal\"],\"definitions\":[]},{\"id\":\"13131883-n\",\"pos\":\"n\",\"terms\":[\"folha\"],\"definitions\":[]},{\"id\":\"13152742-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"folhagem\"],\"definitions\":[]},{\"id\":\"14961722-n\",\"pos\":\"n\",\"terms\":[\"folha\"],\"definitions\":[]},{\"id\":\"15074962-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"papel\"],\"definitions\":[\"um papel macio e fino (geralmente translúcido)\"]}]","forte":"[{\"id\":\"00091332-r\",\"pos\":\"r\",\"terms\":[\"duro\",\"forte\"],\"definitions\":[]},{\"id\":\"00343799-r\",\"pos\":\"r\",\"terms\":[\"forte\"],\"definitions\":[\"usado como uma direção musical; para ser tocado bastante alto\"]},{\"id\":\"01190683-a\",\"pos\":\"a\",\"terms\":[\"forte\",\"pesado\"],\"definitions\":[\"incomumente grande em grau, quantidade ou número; \\\"pesados ​​impostos\\\"; \\\"multa pesada\\\"; \\\"baixas pesadas\\\"; \\\" perdas pesadas\\\"; \\\"chuva forte\\\"; \\\"tráfego pesado\\\"\"]},{\"id\":\"02321009-a\",\"pos\":\"a\",\"terms\":[\"forte\"],\"definitions\":[]},{\"id\":\"03386011-n\",\"pos\":\"n\",\"terms\":[\"fortaleza\",\"forte\"],\"definitions\":[]}]","frase":"[{\"id\":\"06285090-n\",\"pos\":\"n\",\"terms\":[\"frase\",\"oração\",\"sentença\"],\"definitions\":[]},{\"id\":\"06613056-n\",\"pos\":\"n\",\"terms\":[\"citação\",\"frase\"],\"definitions\":[]},{\"id\":\"07045353-n\",\"pos\":\"n\",\"terms\":[\"frase\"],\"definitions\":[]}]","frio":"[{\"id\":\"01251128-a\",\"pos\":\"a\",\"terms\":[\"frio\"],\"definitions\":[]},{\"id\":\"01257612-a\",\"pos\":\"a\",\"terms\":[\"frio\"],\"definitions\":[]},{\"id\":\"02529945-a\",\"pos\":\"a\",\"terms\":[\"fresco\",\"frio\"],\"definitions\":[]},{\"id\":\"02531422-a\",\"pos\":\"a\",\"terms\":[\"frio\",\"frígido\"],\"definitions\":[]},{\"id\":\"04629604-n\",\"pos\":\"n\",\"terms\":[\"frialdade\",\"frieza\",\"frio\"],\"definitions\":[]},{\"id\":\"05015117-n\",\"pos\":\"n\",\"terms\":[\"frio\"],\"definitions\":[]},{\"id\":\"05015463-n\",\"pos\":\"n\",\"terms\":[\"frio\"],\"definitions\":[]},{\"id\":\"05015678-n\",\"pos\":\"n\",\"terms\":[\"frialdade\",\"frieza\",\"frio\"],\"definitions\":[]},{\"id\":\"05016001-n\",\"pos\":\"n\",\"terms\":[\"frio\"],\"definitions\":[]},{\"id\":\"05725676-n\",\"pos\":\"n\",\"terms\":[\"frieza\",\"frio\"],\"definitions\":[]},{\"id\":\"11440521-n\",\"pos\":\"n\",\"terms\":[\"frio\",\"geada\"],\"definitions\":[]}]","fruta":"[{\"id\":\"07705931-n\",\"pos\":\"n\",\"terms\":[\"fruta\"],\"definitions\":[\"parte comestível de uma planta com sementes, especialmente doce\"]},{\"id\":\"07742704-n\",\"pos\":\"n\",\"terms\":[\"baga\",\"fruta\",\"fruto\"],\"definitions\":[]},{\"id\":\"11683989-n\",\"pos\":\"n\",\"terms\":[\"fruta\",\"semente\"],\"definitions\":[\"um óvulo fertilizado e maduro de uma planta que consiste de um embrião e sua fonte de alimento e que tem um revestimento protetor ou testa\"]},{\"id\":\"13134947-n\",\"pos\":\"n\",\"terms\":[\"fruta\",\"fruto\"],\"definitions\":[]},{\"id\":\"13135832-n\",\"pos\":\"n\",\"terms\":[\"fruta\",\"semente\"],\"definitions\":[]},{\"id\":\"13136556-n\",\"pos\":\"n\",\"terms\":[\"Noz\",\"fruta\",\"noz\"],\"definitions\":[]}]","gato":"[{\"id\":\"02121620-n\",\"pos\":\"n\",\"terms\":[\"gato\"],\"definitions\":[\"mamífero felino, geralmente tendo pêlo macio e espesso, sem capacidade de rugir: gatos domésticos; gatos selvagens\"]},{\"id\":\"02121808-n\",\"pos\":\"n\",\"terms\":[\"gato\",\"gato doméstico\"],\"definitions\":[]},{\"id\":\"02122298-n\",\"pos\":\"n\",\"terms\":[\"gatinho\",\"gato\"],\"definitions\":[]},{\"id\":\"02122725-n\",\"pos\":\"n\",\"terms\":[\"gato\"],\"definitions\":[]},{\"id\":\"02122878-n\",\"pos\":\"n\",\"terms\":[\"gato\"],\"definitions\":[]},{\"id\":\"02127808-n\",\"pos\":\"n\",\"terms\":[\"gato\",\"grande felino\"],\"definitions\":[]}]","gente":"[{\"id\":\"07942152-n\",\"pos\":\"n\",\"terms\":[\"gente\",\"pessoal\",\"população\",\"povo\"],\"definitions\":[\"(Plural) qualquer grupo de seres humanos (homens ou mulheres ou crianças) coletivamente\"]},{\"id\":\"07947255-n\",\"pos\":\"n\",\"terms\":[\"galera\",\"gente\",\"nação\",\"pessoal\",\"povo\",\"vulgo\"],\"definitions\":[]},{\"id\":\"08160276-n\",\"pos\":\"n\",\"terms\":[\"gente\",\"população\",\"povo\"],\"definitions\":[]},{\"id\":\"08166552-n\",\"pos\":\"n\",\"terms\":[\"gente\",\"nação\",\"povo\"],\"definitions\":[]},{\"id\":\"08179689-n\",\"pos\":\"n\",\"terms\":[\"gente\",\"mundo\",\"povo\"],\"definitions\":[]},{\"id\":\"08180190-n\",\"pos\":\"n\",\"terms\":[\"gente\",\"massa\",\"povo\"],\"definitions\":[]},{\"id\":\"08372411-n\",\"pos\":\"n\",\"terms\":[\"gente\",\"tribo\"],\"definitions\":[]}]","gosto":"[{\"id\":\"05658226-n\",\"pos\":\"n\",\"terms\":[\"gosto\"],\"definitions\":[]},{\"id\":\"05715283-n\",\"pos\":\"n\",\"terms\":[\"gosto\",\"sabor\"],\"definitions\":[]},{\"id\":\"05715864-n\",\"pos\":\"n\",\"terms\":[\"Sabor\",\"gosto\",\"sabor\"],\"definitions\":[]},{\"id\":\"07497473-n\",\"pos\":\"n\",\"terms\":[\"afeição\",\"gosto\"],\"definitions\":[]}]","grande":"[{\"id\":\"00225892-r\",\"pos\":\"r\",\"terms\":[\"grande\"],\"definitions\":[]},{\"id\":\"01382086-a\",\"pos\":\"a\",\"terms\":[\"grande\"],\"definitions\":[\"acima da média em tamanho, número, quantidade, magnitude ou extensão; \\\"uma grande cidade\\\"; \\\"partiu para a cidade grande\\\"; \\\"uma grande soma\\\"; \\\"um grande celeiro \\\";\\\" uma grande família \\\";\\\" grandes empresas \\\";\\\" uma grande despesa \\\";\\\" um grande número de jornais \\\";\\\" um grande grupo de cientistas \\\";\\\" grande áreas do mundo \\\"\",\"novo\"]}]","grito":"[{\"id\":\"07120524-n\",\"pos\":\"n\",\"terms\":[\"brado\",\"chamada\",\"grito\"],\"definitions\":[]},{\"id\":\"07121157-n\",\"pos\":\"n\",\"terms\":[\"berro\",\"grito\"],\"definitions\":[]},{\"id\":\"07123012-n\",\"pos\":\"n\",\"terms\":[\"gritar\",\"grito\"],\"definitions\":[]}]","história":"[{\"id\":\"06155567-n\",\"pos\":\"n\",\"terms\":[\"História\",\"história\"],\"definitions\":[]},{\"id\":\"06156752-n\",\"pos\":\"n\",\"terms\":[\"história\",\"histórico\"],\"definitions\":[]},{\"id\":\"06369829-n\",\"pos\":\"n\",\"terms\":[\"conto\",\"estória\",\"história\"],\"definitions\":[]},{\"id\":\"06515662-n\",\"pos\":\"n\",\"terms\":[\"anais\",\"história\",\"reporte cronológico\"],\"definitions\":[]},{\"id\":\"06756831-n\",\"pos\":\"n\",\"terms\":[\"falsidade\",\"história\",\"mentira\"],\"definitions\":[]},{\"id\":\"06757057-n\",\"pos\":\"n\",\"terms\":[\"conto\",\"história\",\"mentira\",\"mentirinha\"],\"definitions\":[]},{\"id\":\"07220773-n\",\"pos\":\"n\",\"terms\":[\"conto\",\"história\",\"narração\"],\"definitions\":[]},{\"id\":\"07221094-n\",\"pos\":\"n\",\"terms\":[\"Modo narrativo\",\"Narração\",\"história\",\"narrativa\"],\"definitions\":[]},{\"id\":\"15121406-n\",\"pos\":\"n\",\"terms\":[\"história\",\"histórico\"],\"definitions\":[]},{\"id\":\"15123996-n\",\"pos\":\"n\",\"terms\":[\"história\"],\"definitions\":[\"continuum de eventos que ocorrem em sucessão levando do passado para o presente e até mesmo para o futuro\"]}]","homem":"[{\"id\":\"02472987-n\",\"pos\":\"n\",\"terms\":[\"espécie humana\",\"homem\",\"humanidade\",\"mundo\",\"povo\"],\"definitions\":[\"Todos os habitantes humanos vivos da Terra\"]},{\"id\":\"09624168-n\",\"pos\":\"n\",\"terms\":[\"homem\",\"macho\",\"varão\"],\"definitions\":[]},{\"id\":\"09871364-n\",\"pos\":\"n\",\"terms\":[\"homem\",\"namorado\",\"noivo\"],\"definitions\":[]},{\"id\":\"09908025-n\",\"pos\":\"n\",\"terms\":[\"cara\",\"garoto\",\"homem\",\"menino\",\"moço\",\"rapaz\",\"sujeito\"],\"definitions\":[\"um menino ou homem\"]},{\"id\":\"10083358-n\",\"pos\":\"n\",\"terms\":[\"cara\",\"gajo\",\"homem\",\"sujeito\"],\"definitions\":[\"uma forma informal de se dirigir a um homem\"]},{\"id\":\"10193967-n\",\"pos\":\"n\",\"terms\":[\"cônjuge\",\"esposo\",\"homem\",\"marido\",\"varão\"],\"definitions\":[]},{\"id\":\"10287213-n\",\"pos\":\"n\",\"terms\":[\"homem\"],\"definitions\":[]},{\"id\":\"10288516-n\",\"pos\":\"n\",\"terms\":[\"homem\"],\"definitions\":[\"um indivíduo do sexo masculino que tem um papel importante (marido ou amante ou namorado) na vida de uma mulher em particular\"]},{\"id\":\"10288763-n\",\"pos\":\"n\",\"terms\":[\"homem\",\"macho\",\"varão\"],\"definitions\":[]},{\"id\":\"10289039-n\",\"pos\":\"n\",\"terms\":[\"homem\",\"pessoa\"],\"definitions\":[]},{\"id\":\"10289176-n\",\"pos\":\"n\",\"terms\":[\"homem\"],\"definitions\":[\"um subordinado masculino\"]}]","hora":"[{\"id\":\"05131023-n\",\"pos\":\"n\",\"terms\":[\"hora\",\"minuto\"],\"definitions\":[]},{\"id\":\"15116910-n\",\"pos\":\"n\",\"terms\":[\"Horário padrão\",\"hora\"],\"definitions\":[]},{\"id\":\"15129927-n\",\"pos\":\"n\",\"terms\":[\"hora\"],\"definitions\":[]},{\"id\":\"15227846-n\",\"pos\":\"n\",\"terms\":[\"hora\"],\"definitions\":[]},{\"id\":\"15228378-n\",\"pos\":\"n\",\"terms\":[\"hora\"],\"definitions\":[]},{\"id\":\"15228910-n\",\"pos\":\"n\",\"terms\":[\"hora\",\"momento\"],\"definitions\":[]},{\"id\":\"15245515-n\",\"pos\":\"n\",\"terms\":[\"hora\"],\"definitions\":[]},{\"id\":\"15270431-n\",\"pos\":\"n\",\"terms\":[\"hora\",\"tempo\"],\"definitions\":[]}]","ideia":"[{\"id\":\"05770926-n\",\"pos\":\"n\",\"terms\":[\"ideia\"],\"definitions\":[\"o processo de usar sua mente para considerar algo cuidadosamente\"]},{\"id\":\"05803379-n\",\"pos\":\"n\",\"terms\":[\"aproximação\",\"estimativa\",\"ideia\"],\"definitions\":[\"um cálculo aproximado da quantidade ou grau ou valor\"]},{\"id\":\"05835747-n\",\"pos\":\"n\",\"terms\":[\"conceito\",\"concepção\",\"ideia\",\"idéia\"],\"definitions\":[]},{\"id\":\"05836598-n\",\"pos\":\"n\",\"terms\":[\"ideia\",\"idéia\",\"noção\"],\"definitions\":[]},{\"id\":\"05837957-n\",\"pos\":\"n\",\"terms\":[\"ideia\",\"juízo\",\"opinião\"],\"definitions\":[]},{\"id\":\"05916739-n\",\"pos\":\"n\",\"terms\":[\"crença\",\"ideia\",\"idéia\",\"impressão\",\"opinião\"],\"definitions\":[]},{\"id\":\"05919549-n\",\"pos\":\"n\",\"terms\":[\"caprichoso\",\"ideia\",\"idéia\",\"noção\"],\"definitions\":[]},{\"id\":\"05920272-n\",\"pos\":\"n\",\"terms\":[\"ideia\",\"motivo\",\"tema\"],\"definitions\":[]},{\"id\":\"05954481-n\",\"pos\":\"n\",\"terms\":[\"ideia\",\"pensamento\"],\"definitions\":[]},{\"id\":\"05982915-n\",\"pos\":\"n\",\"terms\":[\"ideia\",\"intento\",\"intenção\",\"mente\",\"objectivo\",\"objetivo\",\"plano\"],\"definitions\":[\"sua intenção; o que você pretende fazer\"]}]","ilha":"[{\"id\":\"03587318-n\",\"pos\":\"n\",\"terms\":[\"ilha\",\"separador central\"],\"definitions\":[]},{\"id\":\"09316454-n\",\"pos\":\"n\",\"terms\":[\"ilha\"],\"definitions\":[]},{\"id\":\"09319456-n\",\"pos\":\"n\",\"terms\":[\"ilha\",\"ilhota\",\"ilhotas\"],\"definitions\":[]}]","janela":"[{\"id\":\"04587648-n\",\"pos\":\"n\",\"terms\":[\"fenestra\",\"janela\"],\"definitions\":[]},{\"id\":\"04588365-n\",\"pos\":\"n\",\"terms\":[\"fenestra\",\"janela\"],\"definitions\":[]},{\"id\":\"04588739-n\",\"pos\":\"n\",\"terms\":[\"janela\"],\"definitions\":[]},{\"id\":\"04588986-n\",\"pos\":\"n\",\"terms\":[\"janela\"],\"definitions\":[]},{\"id\":\"04589745-n\",\"pos\":\"n\",\"terms\":[\"janela\",\"vidraça\"],\"definitions\":[]}]","jardim":"[{\"id\":\"03417345-n\",\"pos\":\"n\",\"terms\":[\"horto\",\"jardim\"],\"definitions\":[]},{\"id\":\"03417749-n\",\"pos\":\"n\",\"terms\":[\"jardim\"],\"definitions\":[]},{\"id\":\"04610879-n\",\"pos\":\"n\",\"terms\":[\"cercado\",\"jardim\",\"pátio\",\"quintal\"],\"definitions\":[\"terreno fechado em torno de uma casa ou outra construção\"]},{\"id\":\"08439808-n\",\"pos\":\"n\",\"terms\":[\"jardim\"],\"definitions\":[]}]","jogo":"[{\"id\":\"00430606-n\",\"pos\":\"n\",\"terms\":[\"hobby\",\"jogo\",\"passatempo\"],\"definitions\":[\"uma diversão ou passatempo\"]},{\"id\":\"00431552-n\",\"pos\":\"n\",\"terms\":[\"entreterimento\",\"jogo\",\"passatempo\"],\"definitions\":[\"uma diversão que ocupa o seu tempo e pensamentos (geralmente agradável)\"]},{\"id\":\"00431893-n\",\"pos\":\"n\",\"terms\":[\"jogo\"],\"definitions\":[]},{\"id\":\"00455599-n\",\"pos\":\"n\",\"terms\":[\"jogo\"],\"definitions\":[\"uma competição com regras para determinar um vencedor\"]},{\"id\":\"00456199-n\",\"pos\":\"n\",\"terms\":[\"jogo\"],\"definitions\":[]},{\"id\":\"00457382-n\",\"pos\":\"n\",\"terms\":[\"jogo\",\"vez\"],\"definitions\":[]},{\"id\":\"07456188-n\",\"pos\":\"n\",\"terms\":[\"certame\",\"competição\",\"concurso\",\"jogo\",\"partida\",\"torneio\"],\"definitions\":[]},{\"id\":\"07470671-n\",\"pos\":\"n\",\"terms\":[\"combate\",\"jogo\",\"luta\",\"partida\"],\"definitions\":[\"uma sessão de jogo ou um torneio no qual duas ou mais pessoas ou times competem\"]},{\"id\":\"07996689-n\",\"pos\":\"n\",\"terms\":[\"grupo\",\"jogo\"],\"definitions\":[]},{\"id\":\"14009763-n\",\"pos\":\"n\",\"terms\":[\"jogo\",\"jogos\"],\"definitions\":[]},{\"id\":\"15256714-n\",\"pos\":\"n\",\"terms\":[\"jogo\"],\"definitions\":[]},{\"id\":\"15256915-n\",\"pos\":\"n\",\"terms\":[\"jogo\",\"rodada\",\"tempo\",\"turno\"],\"definitions\":[\"(em jogos ou partidas) o tempo durante o qual o jogo continua\"]}]","lado":"[{\"id\":\"05551318-n\",\"pos\":\"n\",\"terms\":[\"lado\"],\"definitions\":[]},{\"id\":\"05852553-n\",\"pos\":\"n\",\"terms\":[\"lado\"],\"definitions\":[]},{\"id\":\"06783265-n\",\"pos\":\"n\",\"terms\":[\"lado\",\"posição\"],\"definitions\":[]},{\"id\":\"08510666-n\",\"pos\":\"n\",\"terms\":[\"face\",\"lado\"],\"definitions\":[]},{\"id\":\"08566707-n\",\"pos\":\"n\",\"terms\":[\"lado\"],\"definitions\":[]},{\"id\":\"08649167-n\",\"pos\":\"n\",\"terms\":[\"lado\"],\"definitions\":[]},{\"id\":\"08649345-n\",\"pos\":\"n\",\"terms\":[\"lado\"],\"definitions\":[\"Um lugar em uma região identificado em relação a um local central ou de referência\"]}]","lago":"[{\"id\":\"04078747-n\",\"pos\":\"n\",\"terms\":[\"albufeira\",\"lago\",\"reservatório\"],\"definitions\":[]},{\"id\":\"09328904-n\",\"pos\":\"n\",\"terms\":[\"lago\"],\"definitions\":[]},{\"id\":\"09397391-n\",\"pos\":\"n\",\"terms\":[\"lago\",\"lagoa\",\"tanque\"],\"definitions\":[]}]","lembrança":"[{\"id\":\"05813822-n\",\"pos\":\"n\",\"terms\":[\"lembrancinha\",\"lembrança\"],\"definitions\":[]}]","ler":"[{\"id\":\"00624476-v\",\"pos\":\"v\",\"terms\":[\"ler\"],\"definitions\":[]},{\"id\":\"00625119-v\",\"pos\":\"v\",\"terms\":[\"ler\"],\"definitions\":[\"interpretar algo que é escrito ou impresso\"]},{\"id\":\"00627091-v\",\"pos\":\"v\",\"terms\":[\"ler\"],\"definitions\":[]},{\"id\":\"00627520-v\",\"pos\":\"v\",\"terms\":[\"escanear\",\"ler\"],\"definitions\":[\"obter dados de fitas magnéticas\"]},{\"id\":\"00922867-v\",\"pos\":\"v\",\"terms\":[\"cadastrar\",\"ler\",\"mostrar\",\"registrar\"],\"definitions\":[\"indicar uma certa leitura; de medidores e instrumentos;\",\"indicar uma certa leitura; de medidores e instrumentos; \\\"O termômetro mostrou treze graus abaixo de zero\\\"\"]},{\"id\":\"02730813-v\",\"pos\":\"v\",\"terms\":[\"dizer\",\"ler\"],\"definitions\":[\"ter ou conter um determinado texto ou forma\"]}]","letra":"[{\"id\":\"06818970-n\",\"pos\":\"n\",\"terms\":[\"grafema\",\"letra\"],\"definitions\":[]},{\"id\":\"06828818-n\",\"pos\":\"n\",\"terms\":[\"caracter\",\"caractér\",\"carácter\",\"letra\"],\"definitions\":[]},{\"id\":\"07051975-n\",\"pos\":\"n\",\"terms\":[\"Letra\",\"letra\",\"teor\",\"texto\"],\"definitions\":[]}]","leve":"[{\"id\":\"01186408-a\",\"pos\":\"a\",\"terms\":[\"leve\"],\"definitions\":[]},{\"id\":\"01187777-a\",\"pos\":\"a\",\"terms\":[\"leve\"],\"definitions\":[]},{\"id\":\"01191876-a\",\"pos\":\"a\",\"terms\":[\"leve\"],\"definitions\":[\"de fraca intensidade ou poder ou força\"]}]","livro":"[{\"id\":\"02870092-n\",\"pos\":\"n\",\"terms\":[\"livro\",\"livros\"],\"definitions\":[]},{\"id\":\"02870526-n\",\"pos\":\"n\",\"terms\":[\"livro\",\"álbum\"],\"definitions\":[]},{\"id\":\"06394865-n\",\"pos\":\"n\",\"terms\":[\"livro\"],\"definitions\":[]},{\"id\":\"06410904-n\",\"pos\":\"n\",\"terms\":[\"livro\"],\"definitions\":[]},{\"id\":\"06413579-n\",\"pos\":\"n\",\"terms\":[\"livro\",\"volume\"],\"definitions\":[]},{\"id\":\"06413666-n\",\"pos\":\"n\",\"terms\":[\"livro\"],\"definitions\":[]},{\"id\":\"06416452-n\",\"pos\":\"n\",\"terms\":[\"livro\",\"livro de frases\",\"manual idiomático\"],\"definitions\":[]},{\"id\":\"07954211-n\",\"pos\":\"n\",\"terms\":[\"livro\",\"livro de regras\"],\"definitions\":[]}]","longe":"[{\"id\":\"00100883-r\",\"pos\":\"r\",\"terms\":[\"de longe\",\"longe\"],\"definitions\":[]},{\"id\":\"00101051-r\",\"pos\":\"r\",\"terms\":[\"longe\",\"para longe\"],\"definitions\":[]},{\"id\":\"00442361-a\",\"pos\":\"a\",\"terms\":[\"distante\",\"longe\",\"longínquo\"],\"definitions\":[]}]","lugar":"[{\"id\":\"00027167-n\",\"pos\":\"n\",\"terms\":[\"localização\",\"locação\",\"lugar\",\"ponto\"],\"definitions\":[\"um ponto ou extensão no espaço\",\"um ponto ou lugar no espaço\"]},{\"id\":\"00582388-n\",\"pos\":\"n\",\"terms\":[\"emprego\",\"função\",\"lugar\",\"ocupação\",\"ofício\",\"profissão\",\"serviço\",\"trabalho\"],\"definitions\":[]},{\"id\":\"00721431-n\",\"pos\":\"n\",\"terms\":[\"lugar\",\"posição\"],\"definitions\":[\"o cargo ou função propriamente ou habitualmente ocupada ou atendida por outro\"]},{\"id\":\"06483454-n\",\"pos\":\"n\",\"terms\":[\"lugar\",\"posição\"],\"definitions\":[]},{\"id\":\"08490039-n\",\"pos\":\"n\",\"terms\":[\"lugar\"],\"definitions\":[]},{\"id\":\"08500433-n\",\"pos\":\"n\",\"terms\":[\"espaço extra-atmosférico\",\"lugar\"],\"definitions\":[]},{\"id\":\"08620061-n\",\"pos\":\"n\",\"terms\":[\"lugar\"],\"definitions\":[]},{\"id\":\"08621598-n\",\"pos\":\"n\",\"terms\":[\"local\",\"lugar\",\"posição\"],\"definitions\":[]},{\"id\":\"08622950-n\",\"pos\":\"n\",\"terms\":[\"local\",\"lugar\",\"situação\"],\"definitions\":[]},{\"id\":\"08624385-n\",\"pos\":\"n\",\"terms\":[\"lugar\"],\"definitions\":[]},{\"id\":\"08647616-n\",\"pos\":\"n\",\"terms\":[\"assento\",\"cadeira\",\"lugar\"],\"definitions\":[]},{\"id\":\"08651247-n\",\"pos\":\"n\",\"terms\":[\"locação\",\"lugar\",\"sítio\"],\"definitions\":[]},{\"id\":\"08653706-n\",\"pos\":\"n\",\"terms\":[\"lugar\",\"posição\",\"posto\"],\"definitions\":[\"a posição onde uma coisa ou uma pessoa se ergue\"]},{\"id\":\"08683383-n\",\"pos\":\"n\",\"terms\":[\"lugar\",\"paradeiro\"],\"definitions\":[]},{\"id\":\"13926786-n\",\"pos\":\"n\",\"terms\":[\"lugar\"],\"definitions\":[]},{\"id\":\"13947415-n\",\"pos\":\"n\",\"terms\":[\"condições sociais\",\"lugar\",\"posto\",\"status social\"],\"definitions\":[]}]","luz":"[{\"id\":\"03665366-n\",\"pos\":\"n\",\"terms\":[\"luz\"],\"definitions\":[]},{\"id\":\"04263760-n\",\"pos\":\"n\",\"terms\":[\"luz\",\"lâmpada\"],\"definitions\":[]},{\"id\":\"04335886-n\",\"pos\":\"n\",\"terms\":[\"iluminação pública\",\"luz\"],\"definitions\":[]},{\"id\":\"11473954-n\",\"pos\":\"n\",\"terms\":[\"luz\"],\"definitions\":[]},{\"id\":\"13640716-n\",\"pos\":\"n\",\"terms\":[\"Lux\",\"luz\"],\"definitions\":[]},{\"id\":\"13983304-n\",\"pos\":\"n\",\"terms\":[\"iluminação\",\"luz\"],\"definitions\":[]}]","madeira":"[{\"id\":\"08985559-n\",\"pos\":\"n\",\"terms\":[\"Madeira\"],\"definitions\":[]},{\"id\":\"09345127-n\",\"pos\":\"n\",\"terms\":[\"Madeira\",\"Rio Madeira\"],\"definitions\":[]},{\"id\":\"14943580-n\",\"pos\":\"n\",\"terms\":[\"madeira\"],\"definitions\":[]},{\"id\":\"15098161-n\",\"pos\":\"n\",\"terms\":[\"madeira\"],\"definitions\":[\"a substância lignificada fibrosa e dura sob a casca das árvores\"]},{\"id\":\"15100112-n\",\"pos\":\"n\",\"terms\":[\"madeira\",\"madeira de lei\"],\"definitions\":[]}]","mar":"[{\"id\":\"09426788-n\",\"pos\":\"n\",\"terms\":[\"mar\"],\"definitions\":[]},{\"id\":\"13776971-n\",\"pos\":\"n\",\"terms\":[\"infinidade\",\"mar\",\"oceano\"],\"definitions\":[]},{\"id\":\"15210870-n\",\"pos\":\"n\",\"terms\":[\"Março\",\"mar\",\"março\"],\"definitions\":[\"mês seguinte a fevereiro e anterior a abril\"]}]","medo":"[{\"id\":\"07519253-n\",\"pos\":\"n\",\"terms\":[\"consternação\",\"medo\",\"temor\",\"terror\"],\"definitions\":[\"uma emoção vivida em antecipação de alguma dor ou perigo específico (geralmente acompanhada por um desejo de fugir ou lutar)\"]},{\"id\":\"07519773-n\",\"pos\":\"n\",\"terms\":[\"consternação\",\"estupefação\",\"medo\"],\"definitions\":[]},{\"id\":\"07520411-n\",\"pos\":\"n\",\"terms\":[\"medo\",\"terror\"],\"definitions\":[]},{\"id\":\"07520612-n\",\"pos\":\"n\",\"terms\":[\"medo\",\"pânico\",\"terror\"],\"definitions\":[]},{\"id\":\"07521674-n\",\"pos\":\"n\",\"terms\":[\"consternação\",\"dor\",\"medo\",\"pavor\",\"temor\"],\"definitions\":[]},{\"id\":\"07524529-n\",\"pos\":\"n\",\"terms\":[\"medo\",\"preocupação\",\"temor\"],\"definitions\":[]}]","memória":"[{\"id\":\"03744276-n\",\"pos\":\"n\",\"terms\":[\"memória\",\"placa de memória\"],\"definitions\":[]},{\"id\":\"05651399-n\",\"pos\":\"n\",\"terms\":[\"memória\"],\"definitions\":[]},{\"id\":\"05760202-n\",\"pos\":\"n\",\"terms\":[\"memória\"],\"definitions\":[]},{\"id\":\"05761559-n\",\"pos\":\"n\",\"terms\":[\"memória\",\"reminiscência\"],\"definitions\":[]},{\"id\":\"05761918-n\",\"pos\":\"n\",\"terms\":[\"memória\"],\"definitions\":[]},{\"id\":\"05762149-n\",\"pos\":\"n\",\"terms\":[\"memória\"],\"definitions\":[]},{\"id\":\"05935060-n\",\"pos\":\"n\",\"terms\":[\"memória\"],\"definitions\":[]},{\"id\":\"05935292-n\",\"pos\":\"n\",\"terms\":[\"memória\"],\"definitions\":[]},{\"id\":\"06140268-n\",\"pos\":\"n\",\"terms\":[\"memória\"],\"definitions\":[]}]","menino":"[{\"id\":\"09871229-n\",\"pos\":\"n\",\"terms\":[\"filho\",\"garoto\",\"menino\",\"moço\",\"rapaz\"],\"definitions\":[]},{\"id\":\"09908025-n\",\"pos\":\"n\",\"terms\":[\"cara\",\"garoto\",\"homem\",\"menino\",\"moço\",\"rapaz\",\"sujeito\"],\"definitions\":[\"um menino ou homem\"]},{\"id\":\"09917593-n\",\"pos\":\"n\",\"terms\":[\"criança\",\"jovem\",\"menino\"],\"definitions\":[\"uma pessoa jovem de ambos os sexos\"]},{\"id\":\"09918248-n\",\"pos\":\"n\",\"terms\":[\"criança\",\"filho\",\"menino\"],\"definitions\":[\"um filho ou filha de qualquer idade\"]},{\"id\":\"09918554-n\",\"pos\":\"n\",\"terms\":[\"bebê\",\"criança\",\"menino\"],\"definitions\":[]},{\"id\":\"10285313-n\",\"pos\":\"n\",\"terms\":[\"garoto\",\"menino\",\"moço\",\"rapaz\"],\"definitions\":[]},{\"id\":\"10285938-n\",\"pos\":\"n\",\"terms\":[\"menino\",\"rapaz\"],\"definitions\":[]},{\"id\":\"10624074-n\",\"pos\":\"n\",\"terms\":[\"filho\",\"garoto\",\"menino\"],\"definitions\":[\"Um descendente humano masculino\"]}]","mesa":"[{\"id\":\"03179701-n\",\"pos\":\"n\",\"terms\":[\"escrivaninha\",\"mesa\",\"secretária\"],\"definitions\":[]},{\"id\":\"03201208-n\",\"pos\":\"n\",\"terms\":[\"mesa\"],\"definitions\":[\"uma mesa em que refeições são servidas\"]},{\"id\":\"04379243-n\",\"pos\":\"n\",\"terms\":[\"mesa\"],\"definitions\":[]},{\"id\":\"04379964-n\",\"pos\":\"n\",\"terms\":[\"mesa\"],\"definitions\":[]},{\"id\":\"07565259-n\",\"pos\":\"n\",\"terms\":[\"mesa\"],\"definitions\":[]},{\"id\":\"09351905-n\",\"pos\":\"n\",\"terms\":[\"Mesa\"],\"definitions\":[]}]","montanha":"[{\"id\":\"09303008-n\",\"pos\":\"n\",\"terms\":[\"barranco\",\"colina\",\"ladeira\",\"montanha\",\"monte\",\"morro\"],\"definitions\":[]},{\"id\":\"09359803-n\",\"pos\":\"n\",\"terms\":[\"montanha\",\"monte\"],\"definitions\":[\"Uma massa de terra que se projeta bem acima de seu ambiente; maior que uma colina\"]},{\"id\":\"13774404-n\",\"pos\":\"n\",\"terms\":[\"bocado\",\"massa\",\"montanha\",\"montão\",\"multidão\",\"quantidade\"],\"definitions\":[]}]","morrer":"[{\"id\":\"00354845-v\",\"pos\":\"v\",\"terms\":[\"falecer\",\"morrer\"],\"definitions\":[]},{\"id\":\"00358431-v\",\"pos\":\"v\",\"terms\":[\"bater as botas\",\"comer capim pela raiz\",\"expirar\",\"falecer\",\"morrer\",\"perecer\"],\"definitions\":[\"passar da vida física, perder todos os atributos corporais e funções necessárias para sustentar a vida\"]},{\"id\":\"00434374-v\",\"pos\":\"v\",\"terms\":[\"acabar\",\"falhar\",\"morrer\"],\"definitions\":[\"parar de operar ou funcionar\"]},{\"id\":\"01784953-v\",\"pos\":\"v\",\"terms\":[\"morrer\"],\"definitions\":[]},{\"id\":\"01785242-v\",\"pos\":\"v\",\"terms\":[\"morrer\",\"morrer de vontade\"],\"definitions\":[\"querer muito algo\"]},{\"id\":\"01829475-v\",\"pos\":\"v\",\"terms\":[\"morrer\"],\"definitions\":[\"sentir se indiferente\"]},{\"id\":\"01862496-v\",\"pos\":\"v\",\"terms\":[\"morrer\",\"parar\"],\"definitions\":[\"fazer um motor parar\"]},{\"id\":\"02109818-v\",\"pos\":\"v\",\"terms\":[\"morrer\"],\"definitions\":[\"sofrer ou enfrentar a dor da morte;\"]},{\"id\":\"02620466-v\",\"pos\":\"v\",\"terms\":[\"morrer\",\"sucumbir\"],\"definitions\":[\"ser fatalmente atingido\"]}]","morte":"[{\"id\":\"00219012-n\",\"pos\":\"n\",\"terms\":[\"assassinato\",\"homicídio\",\"morte\"],\"definitions\":[\"o ato de terminar uma vida\"]},{\"id\":\"00219575-n\",\"pos\":\"n\",\"terms\":[\"matar\",\"morte\"],\"definitions\":[]},{\"id\":\"07332956-n\",\"pos\":\"n\",\"terms\":[\"fatalidade\",\"morte\"],\"definitions\":[]},{\"id\":\"07333649-n\",\"pos\":\"n\",\"terms\":[\"expiração\",\"morte\"],\"definitions\":[]},{\"id\":\"07355491-n\",\"pos\":\"n\",\"terms\":[\"falecimento\",\"morte\"],\"definitions\":[]},{\"id\":\"09488259-n\",\"pos\":\"n\",\"terms\":[\"Morte\"],\"definitions\":[]},{\"id\":\"09488584-n\",\"pos\":\"n\",\"terms\":[\"A Morte\",\"Ceifador Sinistro\",\"Morte\"],\"definitions\":[]},{\"id\":\"09994943-n\",\"pos\":\"n\",\"terms\":[\"falecido\",\"morte\"],\"definitions\":[]},{\"id\":\"11444117-n\",\"pos\":\"n\",\"terms\":[\"morte\"],\"definitions\":[]},{\"id\":\"13962498-n\",\"pos\":\"n\",\"terms\":[\"morte\"],\"definitions\":[]},{\"id\":\"14562960-n\",\"pos\":\"n\",\"terms\":[\"destruição\",\"morte\"],\"definitions\":[]},{\"id\":\"15143276-n\",\"pos\":\"n\",\"terms\":[\"morte\"],\"definitions\":[]},{\"id\":\"15143477-n\",\"pos\":\"n\",\"terms\":[\"fim\",\"morte\",\"queda\"],\"definitions\":[]}]","mulher":"[{\"id\":\"08477634-n\",\"pos\":\"n\",\"terms\":[\"mulher\",\"mulherio\"],\"definitions\":[]},{\"id\":\"09875663-n\",\"pos\":\"n\",\"terms\":[\"mulher\"],\"definitions\":[]},{\"id\":\"09989045-n\",\"pos\":\"n\",\"terms\":[\"garota\",\"gata\",\"menina\",\"moça\",\"mulher\",\"rapariga\"],\"definitions\":[\"termos informais para uma (jovem) mulher\"]},{\"id\":\"10129825-n\",\"pos\":\"n\",\"terms\":[\"garota\",\"moça\",\"mulher\",\"rapariga\",\"senhorita\"],\"definitions\":[]},{\"id\":\"10130447-n\",\"pos\":\"n\",\"terms\":[\"garota\",\"moça\",\"mulher\",\"rapariga\"],\"definitions\":[]},{\"id\":\"10130686-n\",\"pos\":\"n\",\"terms\":[\"amante\",\"garota\",\"menina\",\"mulher\",\"namorada\",\"rapariga\"],\"definitions\":[]},{\"id\":\"10243137-n\",\"pos\":\"n\",\"terms\":[\"dama\",\"dona\",\"mulher\",\"senhora\"],\"definitions\":[]},{\"id\":\"10780632-n\",\"pos\":\"n\",\"terms\":[\"esposa\",\"mulher\"],\"definitions\":[\"uma mulher casada; parceira de um homem em casamento\"]},{\"id\":\"10787470-n\",\"pos\":\"n\",\"terms\":[\"mulher\"],\"definitions\":[]},{\"id\":\"10788852-n\",\"pos\":\"n\",\"terms\":[\"mulher\"],\"definitions\":[]}]","mundo":"[{\"id\":\"02472987-n\",\"pos\":\"n\",\"terms\":[\"espécie humana\",\"homem\",\"humanidade\",\"mundo\",\"povo\"],\"definitions\":[\"Todos os habitantes humanos vivos da Terra\"]},{\"id\":\"05809878-n\",\"pos\":\"n\",\"terms\":[\"mundo\",\"realidade\"],\"definitions\":[]},{\"id\":\"08179689-n\",\"pos\":\"n\",\"terms\":[\"gente\",\"mundo\",\"povo\"],\"definitions\":[]},{\"id\":\"09270894-n\",\"pos\":\"n\",\"terms\":[\"Terra\",\"globo terrestre\",\"mundo\"],\"definitions\":[]},{\"id\":\"09466280-n\",\"pos\":\"n\",\"terms\":[\"cosmo\",\"criação\",\"mundo\",\"universo\"],\"definitions\":[]},{\"id\":\"09480809-n\",\"pos\":\"n\",\"terms\":[\"mundo\"],\"definitions\":[]}]","mãe":"[{\"id\":\"05835292-n\",\"pos\":\"n\",\"terms\":[\"mãe\"],\"definitions\":[]},{\"id\":\"10108018-n\",\"pos\":\"n\",\"terms\":[\"fundadora\",\"mãe\"],\"definitions\":[\"Uma mulher que fundou uma organizacao\"]},{\"id\":\"10278128-n\",\"pos\":\"n\",\"terms\":[\"mamã\",\"mamãe\",\"mãe\",\"mãezinha\"],\"definitions\":[]},{\"id\":\"10332385-n\",\"pos\":\"n\",\"terms\":[\"mãe\",\"progenitora\"],\"definitions\":[]},{\"id\":\"10332861-n\",\"pos\":\"n\",\"terms\":[\"mãe\"],\"definitions\":[]},{\"id\":\"10332953-n\",\"pos\":\"n\",\"terms\":[\"mãe\"],\"definitions\":[]},{\"id\":\"10399491-n\",\"pos\":\"n\",\"terms\":[\"genitor\",\"mãe\",\"pai\",\"progenitor\"],\"definitions\":[]}]","mão":"[{\"id\":\"01208460-n\",\"pos\":\"n\",\"terms\":[\"ajuda\",\"mão\"],\"definitions\":[\"assistência física; \\\"me dê uma mão com as tarefas\\\"\"]},{\"id\":\"05564590-n\",\"pos\":\"n\",\"terms\":[\"mão\",\"pata\"],\"definitions\":[]},{\"id\":\"07956887-n\",\"pos\":\"n\",\"terms\":[\"mão\"],\"definitions\":[]}]","música":"[{\"id\":\"00543233-n\",\"pos\":\"n\",\"terms\":[\"música\"],\"definitions\":[\"atividade musical (cantando ou assobiando, etc)\"]},{\"id\":\"05718556-n\",\"pos\":\"n\",\"terms\":[\"eufonia\",\"música\"],\"definitions\":[]},{\"id\":\"05718935-n\",\"pos\":\"n\",\"terms\":[\"música\"],\"definitions\":[]},{\"id\":\"07020895-n\",\"pos\":\"n\",\"terms\":[\"música\"],\"definitions\":[]}]","nascer":"[{\"id\":\"00360932-v\",\"pos\":\"v\",\"terms\":[\"nascer\",\"vir ao mundo\"],\"definitions\":[\"vir a existir através do nascimento\"]}]","negro":"[{\"id\":\"00241952-a\",\"pos\":\"a\",\"terms\":[\"negro\"],\"definitions\":[]},{\"id\":\"00392812-a\",\"pos\":\"a\",\"terms\":[\"negro\",\"preto\"],\"definitions\":[\"sendo da cor acromática de máxima escuridão; tendo pouco ou nenhum matiz devido à absorção quase total da luz incidente\"]},{\"id\":\"02846260-n\",\"pos\":\"n\",\"terms\":[\"negro\"],\"definitions\":[]},{\"id\":\"09636339-n\",\"pos\":\"n\",\"terms\":[\"negra\",\"negro\"],\"definitions\":[]}]","noite":"[{\"id\":\"13983717-n\",\"pos\":\"n\",\"terms\":[\"noite\"],\"definitions\":[]},{\"id\":\"15155747-n\",\"pos\":\"n\",\"terms\":[\"noite\"],\"definitions\":[]},{\"id\":\"15166462-n\",\"pos\":\"n\",\"terms\":[\"anoitecer\",\"fim de tarde\",\"noite\",\"tarde\",\"véspera\"],\"definitions\":[]},{\"id\":\"15167027-n\",\"pos\":\"n\",\"terms\":[\"fim de tarde\",\"noitada\",\"noite\",\"tarde\"],\"definitions\":[]},{\"id\":\"15167349-n\",\"pos\":\"n\",\"terms\":[\"noitada\",\"noite\"],\"definitions\":[]},{\"id\":\"15167474-n\",\"pos\":\"n\",\"terms\":[\"noite\"],\"definitions\":[]},{\"id\":\"15167577-n\",\"pos\":\"n\",\"terms\":[\"noite\"],\"definitions\":[]},{\"id\":\"15167906-n\",\"pos\":\"n\",\"terms\":[\"noite\"],\"definitions\":[\"A parte inicial da noite (do jantar até dormir) gasto em uma maneira especial\"]},{\"id\":\"15169759-n\",\"pos\":\"n\",\"terms\":[\"noite\"],\"definitions\":[]},{\"id\":\"15268094-n\",\"pos\":\"n\",\"terms\":[\"crepusculo\",\"noite\",\"tarde\"],\"definitions\":[]}]","nome":"[{\"id\":\"06319293-n\",\"pos\":\"n\",\"terms\":[\"nome\",\"substantivo\"],\"definitions\":[]},{\"id\":\"06320004-n\",\"pos\":\"n\",\"terms\":[\"nome\",\"nome próprio\",\"substantivo próprio\"],\"definitions\":[]},{\"id\":\"06333653-n\",\"pos\":\"n\",\"terms\":[\"antenome\",\"nome\",\"nome de batismo\",\"nome próprio\",\"prenome\",\"primeiro nome\"],\"definitions\":[]},{\"id\":\"06337307-n\",\"pos\":\"n\",\"terms\":[\"Nome\",\"antenome\",\"apelido\",\"nome\",\"nome de batismo\",\"nome próprio\",\"prenome\",\"primeiro nome\"],\"definitions\":[]},{\"id\":\"06338908-n\",\"pos\":\"n\",\"terms\":[\"antenome\",\"denominação\",\"nome\",\"nome de batismo\",\"nome próprio\",\"prenome\",\"primeiro nome\",\"título\"],\"definitions\":[]},{\"id\":\"09056055-n\",\"pos\":\"n\",\"terms\":[\"Nome\"],\"definitions\":[\"uma cidade no oeste do Alasca, na costa sul da Península Seward; um importante centro da corrida do ouro do Alasca no início do século 20\"]},{\"id\":\"10344443-n\",\"pos\":\"n\",\"terms\":[\"figura publica\",\"nome\",\"pessoa\"],\"definitions\":[]},{\"id\":\"14438788-n\",\"pos\":\"n\",\"terms\":[\"nome\"],\"definitions\":[\"A reputação de uma pessoa\"]}]","novo":"[{\"id\":\"01640850-a\",\"pos\":\"a\",\"terms\":[\"novo\"],\"definitions\":[]},{\"id\":\"01646941-a\",\"pos\":\"a\",\"terms\":[\"jovem\",\"nao-maduro\",\"novo\"],\"definitions\":[\"(usado das coisas vivas, especialmente pessoas) em um período inicial de vida, desenvolvimento ou crescimento\"]},{\"id\":\"02584699-a\",\"pos\":\"a\",\"terms\":[\"novo\"],\"definitions\":[]}]","nuvem":"[{\"id\":\"07996149-n\",\"pos\":\"n\",\"terms\":[\"enxame\",\"nuvem\"],\"definitions\":[]},{\"id\":\"09247410-n\",\"pos\":\"n\",\"terms\":[\"nuvem\"],\"definitions\":[]},{\"id\":\"11439690-n\",\"pos\":\"n\",\"terms\":[\"nuvem\"],\"definitions\":[]}]","olhar":"[{\"id\":\"00033406-v\",\"pos\":\"v\",\"terms\":[\"olhar\"],\"definitions\":[]},{\"id\":\"00877127-n\",\"pos\":\"n\",\"terms\":[\"olhada\",\"olhar\"],\"definitions\":[\"o ato de dirigir os olhos para algo e perceber visualmente; \\\"ele saiu para dar uma olhada\\\"; \\\"seu olhar estava fixado nos olhos dela\\\"; \\\"ele deu-lhe uma boa olhada \\\"; \\\"a câmera faz seu olhar para ele\\\"\"]},{\"id\":\"00878648-n\",\"pos\":\"n\",\"terms\":[\"olhar\"],\"definitions\":[\"um olhar longo e fixo\"]},{\"id\":\"02129289-v\",\"pos\":\"v\",\"terms\":[\"enxergar\",\"olhar\",\"ver\"],\"definitions\":[]},{\"id\":\"02130524-v\",\"pos\":\"v\",\"terms\":[\"mirar\",\"observar\",\"olhar\",\"ver\"],\"definitions\":[]},{\"id\":\"02133185-v\",\"pos\":\"v\",\"terms\":[\"considerar\",\"mirar\",\"olhar\",\"ver\"],\"definitions\":[\"Olhar atentamente\"]},{\"id\":\"02165304-v\",\"pos\":\"v\",\"terms\":[\"espiar\",\"olhar\",\"ver\",\"vislumbrar\"],\"definitions\":[\"lançar um olhar; dar uma breve olhada\"]},{\"id\":\"02167052-v\",\"pos\":\"v\",\"terms\":[\"mirar\",\"olhar\",\"ver\"],\"definitions\":[]},{\"id\":\"02283716-v\",\"pos\":\"v\",\"terms\":[\"guardar\",\"olhar\",\"tomar conta\"],\"definitions\":[]},{\"id\":\"02455407-v\",\"pos\":\"v\",\"terms\":[\"espionar\",\"guardar\",\"mirar\",\"observar\",\"olhar\",\"ver\"],\"definitions\":[\"Seguir com os olhos ou a mente\"]},{\"id\":\"05703307-n\",\"pos\":\"n\",\"terms\":[\"olhar\"],\"definitions\":[]}]","olho":"[{\"id\":\"05311054-n\",\"pos\":\"n\",\"terms\":[\"olho\",\"óculo\"],\"definitions\":[]},{\"id\":\"05614476-n\",\"pos\":\"n\",\"terms\":[\"olho\"],\"definitions\":[]}]","onda":"[{\"id\":\"00346095-n\",\"pos\":\"n\",\"terms\":[\"onda\"],\"definitions\":[]},{\"id\":\"07345593-n\",\"pos\":\"n\",\"terms\":[\"onda\"],\"definitions\":[]},{\"id\":\"07348545-n\",\"pos\":\"n\",\"terms\":[\"onda\",\"vaga\",\"vagalhão\"],\"definitions\":[]},{\"id\":\"07352190-n\",\"pos\":\"n\",\"terms\":[\"onda\",\"vaga\"],\"definitions\":[]},{\"id\":\"07352835-n\",\"pos\":\"n\",\"terms\":[\"onda\"],\"definitions\":[]}]","ouvir":"[{\"id\":\"02169702-v\",\"pos\":\"v\",\"terms\":[\"escutar\",\"ouvir\",\"ouvir dizer\",\"sentir\"],\"definitions\":[]},{\"id\":\"02169891-v\",\"pos\":\"v\",\"terms\":[\"dar atenção a\",\"escutar\",\"ouvir\"],\"definitions\":[]}]","pai":"[{\"id\":\"09536973-n\",\"pos\":\"n\",\"terms\":[\"Pai\"],\"definitions\":[]},{\"id\":\"09988063-n\",\"pos\":\"n\",\"terms\":[\"pai\",\"painho\",\"papai\",\"papá\"],\"definitions\":[]},{\"id\":\"10080869-n\",\"pos\":\"n\",\"terms\":[\"pai\",\"painho\",\"papai\",\"papá\"],\"definitions\":[]},{\"id\":\"10107303-n\",\"pos\":\"n\",\"terms\":[\"fundador\",\"idealizador\",\"iniciador\",\"pai\"],\"definitions\":[\"uma pessoa que funda ou estabelece alguma instituição\"]},{\"id\":\"10399491-n\",\"pos\":\"n\",\"terms\":[\"genitor\",\"mãe\",\"pai\",\"progenitor\"],\"definitions\":[]}]","palavra":"[{\"id\":\"06286395-n\",\"pos\":\"n\",\"terms\":[\"palavra\",\"termo\",\"verbo\",\"vocábulo\"],\"definitions\":[\"uma unidade de linguagem que falantes nativos podem identificar\"]},{\"id\":\"06303888-n\",\"pos\":\"n\",\"terms\":[\"palavra\",\"termo\",\"vocábulo\"],\"definitions\":[]},{\"id\":\"06738162-n\",\"pos\":\"n\",\"terms\":[\"palavra\",\"vocábulo\"],\"definitions\":[]},{\"id\":\"07169242-n\",\"pos\":\"n\",\"terms\":[\"ordem\",\"palavra\"],\"definitions\":[]},{\"id\":\"07227301-n\",\"pos\":\"n\",\"terms\":[\"palavra\",\"palavra de honra\"],\"definitions\":[]},{\"id\":\"09537144-n\",\"pos\":\"n\",\"terms\":[\"Espírito Santo\",\"Palavra\",\"Palavra Divina\",\"o Filho\"],\"definitions\":[]},{\"id\":\"13627327-n\",\"pos\":\"n\",\"terms\":[\"palavra\"],\"definitions\":[\"uma palavra é uma seqüência de bits armazenados na memória do computador\"]}]","papel":"[{\"id\":\"00720565-n\",\"pos\":\"n\",\"terms\":[\"função\",\"papel\"],\"definitions\":[\"ações e atividades atribuídas ou necessárias ou esperadas de uma pessoa ou grupo\"]},{\"id\":\"00722061-n\",\"pos\":\"n\",\"terms\":[\"Papel social\",\"função\",\"papel\"],\"definitions\":[\"atividade normal ou habitual de uma pessoa em uma determinada configuração social\"]},{\"id\":\"05929008-n\",\"pos\":\"n\",\"terms\":[\"papel\",\"personagem\"],\"definitions\":[]},{\"id\":\"06255613-n\",\"pos\":\"n\",\"terms\":[\"papel\"],\"definitions\":[]},{\"id\":\"06255777-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"folha de papel\",\"folhas\",\"papel\"],\"definitions\":[]},{\"id\":\"14974264-n\",\"pos\":\"n\",\"terms\":[\"papel\"],\"definitions\":[]},{\"id\":\"15074962-n\",\"pos\":\"n\",\"terms\":[\"folha\",\"papel\"],\"definitions\":[\"um papel macio e fino (geralmente translúcido)\"]},{\"id\":\"15093938-n\",\"pos\":\"n\",\"terms\":[\"papel\",\"papel de parede\"],\"definitions\":[]}]","parede":"[{\"id\":\"03894379-n\",\"pos\":\"n\",\"terms\":[\"divisória\",\"parede\",\"paredes\"],\"definitions\":[]},{\"id\":\"04546855-n\",\"pos\":\"n\",\"terms\":[\"muro\",\"parede\"],\"definitions\":[]},{\"id\":\"09474162-n\",\"pos\":\"n\",\"terms\":[\"parede\",\"paredes\"],\"definitions\":[]}]","passado":"[{\"id\":\"01727926-a\",\"pos\":\"a\",\"terms\":[\"passado\"],\"definitions\":[\"mais cedo do que o tempo presente; já não actual\"]},{\"id\":\"03148724-a\",\"pos\":\"a\",\"terms\":[\"passado\"],\"definitions\":[]},{\"id\":\"06330262-n\",\"pos\":\"n\",\"terms\":[\"passado\",\"pretérito\",\"tempo passado\"],\"definitions\":[]},{\"id\":\"15120823-n\",\"pos\":\"n\",\"terms\":[\"passado\",\"tempos passados\"],\"definitions\":[]},{\"id\":\"15141693-n\",\"pos\":\"n\",\"terms\":[\"passado\"],\"definitions\":[]},{\"id\":\"15263138-n\",\"pos\":\"n\",\"terms\":[\"ontem\",\"passado\"],\"definitions\":[]}]","passar":"[{\"id\":\"00189669-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[\"inserir inconspicuously ou rapidamente ou em silêncio\"]},{\"id\":\"00339934-v\",\"pos\":\"v\",\"terms\":[\"acontecer\",\"ocorrer\",\"passar\",\"suceder\"],\"definitions\":[\"chegar a acorrer\",\"chegar a ocorrer\"]},{\"id\":\"00341285-v\",\"pos\":\"v\",\"terms\":[\"acontecer\",\"passar\"],\"definitions\":[\"acontecer\"]},{\"id\":\"00928630-v\",\"pos\":\"v\",\"terms\":[\"passar\",\"transmitir\"],\"definitions\":[\"levar a conhecer; passar informações; \\\"Ela transmitiu a mensagem para mim\\\"\"]},{\"id\":\"01062253-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[]},{\"id\":\"01101571-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[]},{\"id\":\"01212230-v\",\"pos\":\"v\",\"terms\":[\"correr\",\"passar\"],\"definitions\":[\"passar por cima, do lado ou através de algo\"]},{\"id\":\"01313249-v\",\"pos\":\"v\",\"terms\":[\"aplicar\",\"passar\"],\"definitions\":[\"aplicar a uma superfície\"]},{\"id\":\"01458464-v\",\"pos\":\"v\",\"terms\":[\"passar\",\"percolar\"],\"definitions\":[]},{\"id\":\"01611746-v\",\"pos\":\"v\",\"terms\":[\"espalhar\",\"passar\"],\"definitions\":[]},{\"id\":\"01716882-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[\"ser apresentado para exibição pública\"]},{\"id\":\"01887020-v\",\"pos\":\"v\",\"terms\":[\"passar\",\"rodar\"],\"definitions\":[\"mover ao longo de ou como se sobre rodas ou um veículo com rodas\"]},{\"id\":\"02050132-v\",\"pos\":\"v\",\"terms\":[\"atravessar\",\"passar\"],\"definitions\":[]},{\"id\":\"02052476-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[\"fazer passar\"]},{\"id\":\"02055649-v\",\"pos\":\"v\",\"terms\":[\"acelerar\",\"apressar\",\"apressar-se\",\"despachar-se\",\"passar\"],\"definitions\":[\"mover muito rápido\"]},{\"id\":\"02072849-v\",\"pos\":\"v\",\"terms\":[\"ir\",\"passar\"],\"definitions\":[]},{\"id\":\"02221635-v\",\"pos\":\"v\",\"terms\":[\"passar\",\"transferir\"],\"definitions\":[\"diz-se de direitos ou propriedade\",\"transferir para outro\"]},{\"id\":\"02229055-v\",\"pos\":\"v\",\"terms\":[\"dar\",\"deixar\",\"entregar\",\"legar\",\"passar\"],\"definitions\":[]},{\"id\":\"02230772-v\",\"pos\":\"v\",\"terms\":[\"ceder\",\"dar\",\"entregar\",\"passar\"],\"definitions\":[]},{\"id\":\"02231328-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[\"passar furtivamente\"]},{\"id\":\"02231473-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[]},{\"id\":\"02392385-v\",\"pos\":\"v\",\"terms\":[\"delegar\",\"passar\"],\"definitions\":[\"passar ou delegar para outro\"]},{\"id\":\"02423650-v\",\"pos\":\"v\",\"terms\":[\"deixar\",\"passar\",\"permitir\"],\"definitions\":[\"permitir que o outro time em beisebol marque pontos\"]},{\"id\":\"02523953-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[]},{\"id\":\"02525044-v\",\"pos\":\"v\",\"terms\":[\"passar\",\"suceder\"],\"definitions\":[\"conseguir passar um teste ou um processo de seleção\"]},{\"id\":\"02589013-v\",\"pos\":\"v\",\"terms\":[\"delegar\",\"passar\"],\"definitions\":[\"passar para outra pessoa a decisão ou julgamento\"]},{\"id\":\"02708420-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[]},{\"id\":\"02709277-v\",\"pos\":\"v\",\"terms\":[\"passar\"],\"definitions\":[\"passar tempo, seja com tédio ou de um modo agradável\"]}]","pedra":"[{\"id\":\"04326084-n\",\"pos\":\"n\",\"terms\":[\"pedra\"],\"definitions\":[]},{\"id\":\"09227839-n\",\"pos\":\"n\",\"terms\":[\"matacão\",\"pedra\",\"pedregulho\",\"rocha\",\"rochedo\"],\"definitions\":[]},{\"id\":\"09230768-n\",\"pos\":\"n\",\"terms\":[\"Litíase\",\"pedra\"],\"definitions\":[]},{\"id\":\"09388023-n\",\"pos\":\"n\",\"terms\":[\"pedra\",\"pedregulho\",\"pedrinha\",\"seixo\"],\"definitions\":[]},{\"id\":\"09416076-n\",\"pos\":\"n\",\"terms\":[\"pedra\",\"rocha\"],\"definitions\":[\"uma massa de matéria mineral consolidada e dura\"]},{\"id\":\"14696793-n\",\"pos\":\"n\",\"terms\":[\"pedra\",\"rocha\"],\"definitions\":[\"material constituído por agregado de minerais como os que compõem a crosta da Terra\"]},{\"id\":\"14699752-n\",\"pos\":\"n\",\"terms\":[\"gema\",\"pedra\",\"pedra preciosa\"],\"definitions\":[\"uma pedra cristalina que pode ser cortada e polida para fazer jóias\"]}]","peixe":"[{\"id\":\"02512053-n\",\"pos\":\"n\",\"terms\":[\"peixe\"],\"definitions\":[\"qualquer um de vários vertebrados aquáticos normalmente de sangue frio geralmente com escalas e que respiram através de brânquias\",\"qualquer um dos vários vertebrados aquáticos principalmente de sangue frio geralmente contendo escamas e respirando através de brânquias\"]},{\"id\":\"02512938-n\",\"pos\":\"n\",\"terms\":[\"peixe\"],\"definitions\":[]},{\"id\":\"07775375-n\",\"pos\":\"n\",\"terms\":[\"carne de peixe\",\"peixe\"],\"definitions\":[\"a carne de peixes utilizada como alimento\"]}]","pele":"[{\"id\":\"01895735-n\",\"pos\":\"n\",\"terms\":[\"pele\"],\"definitions\":[]},{\"id\":\"05238282-n\",\"pos\":\"n\",\"terms\":[\"Pele\",\"pele\"],\"definitions\":[]},{\"id\":\"07738353-n\",\"pos\":\"n\",\"terms\":[\"casca\",\"pele\"],\"definitions\":[]},{\"id\":\"14759275-n\",\"pos\":\"n\",\"terms\":[\"pele\"],\"definitions\":[]},{\"id\":\"14759722-n\",\"pos\":\"n\",\"terms\":[\"Couros\",\"couro\",\"pele\"],\"definitions\":[]},{\"id\":\"14764061-n\",\"pos\":\"n\",\"terms\":[\"pele\",\"peles\"],\"definitions\":[]}]","pensar":"[{\"id\":\"00609683-v\",\"pos\":\"v\",\"terms\":[\"lembrar\",\"pensar\"],\"definitions\":[\"manter algo em mente, por atenção ou consideração\"]},{\"id\":\"00628491-v\",\"pos\":\"v\",\"terms\":[\"cogitar\",\"pensar\",\"raciocinar\",\"refletir\"],\"definitions\":[\"usar ou exercitar a mente ou o poder do raciocínio, a fim de fazer inferência, tomar decisões ou chegar a soluções ou julgamentos\",\"usar ou exercitar a mente ou poder da raciocínio, a fim de fazer inferências, decisões ou chegar a uma solução ou julgamentos\"]},{\"id\":\"00629738-v\",\"pos\":\"v\",\"terms\":[\"pensar\"],\"definitions\":[]},{\"id\":\"00631737-v\",\"pos\":\"v\",\"terms\":[\"achar\",\"esperar\",\"pensar\",\"supor\"],\"definitions\":[\"imaginar, acreditar, ou supor\"]},{\"id\":\"00689344-v\",\"pos\":\"v\",\"terms\":[\"achar\",\"pensar\"],\"definitions\":[\"julgar ou reparar; considerar\"]},{\"id\":\"00723056-v\",\"pos\":\"v\",\"terms\":[\"pensar\"],\"definitions\":[]},{\"id\":\"00734348-v\",\"pos\":\"v\",\"terms\":[\"achar\",\"pensar\"],\"definitions\":[\"Ter em mente\"]},{\"id\":\"00739082-v\",\"pos\":\"v\",\"terms\":[\"pensar\"],\"definitions\":[\"ponderar; refletir sobre, ou raciocinar sobre\"]},{\"id\":\"00739340-v\",\"pos\":\"v\",\"terms\":[\"achar\",\"pensar\"],\"definitions\":[\"decidir ponderando, raciocinando ou refletindo\",\"decidir por ponderacão, raciocínio ou reflexão\"]},{\"id\":\"01634142-v\",\"pos\":\"v\",\"terms\":[\"inventar\",\"pensar\"],\"definitions\":[]},{\"id\":\"01636397-v\",\"pos\":\"v\",\"terms\":[\"conjecturar\",\"conjeturar\",\"imaginar\",\"pensar\"],\"definitions\":[\"formar uma imagem mental de algo que não está presente ou não é o caso\"]},{\"id\":\"02166460-v\",\"pos\":\"v\",\"terms\":[\"considerar\",\"julgar\",\"pensar\"],\"definitions\":[]}]","pequeno":"[{\"id\":\"01391351-a\",\"pos\":\"a\",\"terms\":[\"pequeno\"],\"definitions\":[\"limitada ou abaixo da média em número, quantidade, magnitude ou extensão; \\\"uma pequena sala de jantar\\\"; \\\"uma casa pequena\\\"; \\\"um carro pequeno\\\"; \\\"um pequeno grupo\\\"\"]}]","perto":"[{\"id\":\"00071321-r\",\"pos\":\"r\",\"terms\":[\"perto\",\"por perto\"],\"definitions\":[\"Não muito longe, em termos relativos\"]},{\"id\":\"00160440-r\",\"pos\":\"r\",\"terms\":[\"de perto\",\"perto\",\"proximamente\",\"próximo\"],\"definitions\":[\"em uma relação próxima ou posição próxima, no tempo ou no espaço\"]},{\"id\":\"00160659-r\",\"pos\":\"r\",\"terms\":[\"com intimidade\",\"intimamente\",\"perto\"],\"definitions\":[]},{\"id\":\"00409709-r\",\"pos\":\"r\",\"terms\":[\"perto\"],\"definitions\":[]},{\"id\":\"00444519-a\",\"pos\":\"a\",\"terms\":[\"perto\",\"próximo\",\"vizinho\"],\"definitions\":[]}]","pessoa":"[{\"id\":\"00007846-n\",\"pos\":\"n\",\"terms\":[\"alguém\",\"alma\",\"indivíduo\",\"pessoa\",\"ser humano\"],\"definitions\":[\"ser humano\",\"ser humano; \\\"haviam coisas demais para só uma pessoa fazer\\\"\"]},{\"id\":\"04617562-n\",\"pos\":\"n\",\"terms\":[\"personalidade\",\"pessoa\",\"temperamento\"],\"definitions\":[]},{\"id\":\"05217688-n\",\"pos\":\"n\",\"terms\":[\"pessoa\"],\"definitions\":[]},{\"id\":\"06326797-n\",\"pos\":\"n\",\"terms\":[\"pessoa\"],\"definitions\":[\"uma categoria gramatical utilizada na classificação dos pronomes, dos determinantes possessivos, e das formas verbais, de acordo com se eles indicam o falante, o destinatário ou uma terceira pessoa\"]},{\"id\":\"10203839-n\",\"pos\":\"n\",\"terms\":[\"indivíduo\",\"pessoa\"],\"definitions\":[]},{\"id\":\"10289039-n\",\"pos\":\"n\",\"terms\":[\"homem\",\"pessoa\"],\"definitions\":[]},{\"id\":\"10344443-n\",\"pos\":\"n\",\"terms\":[\"figura publica\",\"nome\",\"pessoa\"],\"definitions\":[]}]","poema":"[{\"id\":\"06377442-n\",\"pos\":\"n\",\"terms\":[\"poema\",\"poesia\"],\"definitions\":[]},{\"id\":\"07092592-n\",\"pos\":\"n\",\"terms\":[\"poema\",\"poesia\",\"verso\"],\"definitions\":[]}]","poesia":"[{\"id\":\"06377442-n\",\"pos\":\"n\",\"terms\":[\"poema\",\"poesia\"],\"definitions\":[]},{\"id\":\"07092592-n\",\"pos\":\"n\",\"terms\":[\"poema\",\"poesia\",\"verso\"],\"definitions\":[]},{\"id\":\"07093273-n\",\"pos\":\"n\",\"terms\":[\"poesia\"],\"definitions\":[]}]","ponto":"[{\"id\":\"00027167-n\",\"pos\":\"n\",\"terms\":[\"localização\",\"locação\",\"lugar\",\"ponto\"],\"definitions\":[\"um ponto ou extensão no espaço\",\"um ponto ou lugar no espaço\"]},{\"id\":\"04180314-n\",\"pos\":\"n\",\"terms\":[\"ponto\",\"ponto de bordado\"],\"definitions\":[]},{\"id\":\"05542893-n\",\"pos\":\"n\",\"terms\":[\"ponto\",\"sutura\"],\"definitions\":[]},{\"id\":\"05865998-n\",\"pos\":\"n\",\"terms\":[\"ponto\"],\"definitions\":[]},{\"id\":\"06805826-n\",\"pos\":\"n\",\"terms\":[\"ponto\"],\"definitions\":[]},{\"id\":\"06812289-n\",\"pos\":\"n\",\"terms\":[\"ponto\",\"ponto decimal\",\"ponto percentual\"],\"definitions\":[]},{\"id\":\"06817782-n\",\"pos\":\"n\",\"terms\":[\"marco\",\"ponto\"],\"definitions\":[]},{\"id\":\"06843520-n\",\"pos\":\"n\",\"terms\":[\"ponto\",\"ponto final\",\"ponto-final\"],\"definitions\":[]},{\"id\":\"07416714-n\",\"pos\":\"n\",\"terms\":[\"conjuntura\",\"ocasião\",\"ponto\"],\"definitions\":[]},{\"id\":\"08656893-n\",\"pos\":\"n\",\"terms\":[\"parada\",\"paragem\",\"ponto\"],\"definitions\":[]},{\"id\":\"09568776-n\",\"pos\":\"n\",\"terms\":[\"Ponto\"],\"definitions\":[]},{\"id\":\"10482414-n\",\"pos\":\"n\",\"terms\":[\"mais alerta\",\"ponto\"],\"definitions\":[\"Alguém que auxilia um artista fornecendo as próximas palavras de uma fala esquecida\"]},{\"id\":\"13911872-n\",\"pos\":\"n\",\"terms\":[\"ponto\"],\"definitions\":[]}]","porta":"[{\"id\":\"02963821-n\",\"pos\":\"n\",\"terms\":[\"porta\"],\"definitions\":[]},{\"id\":\"03221720-n\",\"pos\":\"n\",\"terms\":[\"Portas\",\"porta\",\"portão\"],\"definitions\":[]},{\"id\":\"03222176-n\",\"pos\":\"n\",\"terms\":[\"porta\",\"portão\"],\"definitions\":[]},{\"id\":\"03224032-n\",\"pos\":\"n\",\"terms\":[\"acesso\",\"entrada\",\"porta\",\"portão\",\"pórtico\"],\"definitions\":[]},{\"id\":\"03303965-n\",\"pos\":\"n\",\"terms\":[\"escapatória\",\"porta\",\"saída\"],\"definitions\":[]},{\"id\":\"03427296-n\",\"pos\":\"n\",\"terms\":[\"porta\",\"portão\"],\"definitions\":[]},{\"id\":\"03578656-n\",\"pos\":\"n\",\"terms\":[\"porta\"],\"definitions\":[]}]","praia":"[{\"id\":\"00432881-n\",\"pos\":\"n\",\"terms\":[\"praia\"],\"definitions\":[]},{\"id\":\"08718094-n\",\"pos\":\"n\",\"terms\":[\"Cidade da Praia\",\"Praia\"],\"definitions\":[\"a capital de Cabo Verde na ilha de São Tiago\"]},{\"id\":\"09217230-n\",\"pos\":\"n\",\"terms\":[\"praia\"],\"definitions\":[]}]","preto":"[{\"id\":\"00392812-a\",\"pos\":\"a\",\"terms\":[\"negro\",\"preto\"],\"definitions\":[\"sendo da cor acromática de máxima escuridão; tendo pouco ou nenhum matiz devido à absorção quase total da luz incidente\"]},{\"id\":\"04960277-n\",\"pos\":\"n\",\"terms\":[\"preto\"],\"definitions\":[]},{\"id\":\"09638009-n\",\"pos\":\"n\",\"terms\":[\"crioulo\",\"mano\",\"preto\"],\"definitions\":[]}]","primeiro":"[{\"id\":\"00102736-r\",\"pos\":\"r\",\"terms\":[\"antes de tudo\",\"ao princípio\",\"em primeiro lugar\",\"primeiro\"],\"definitions\":[]},{\"id\":\"01010862-a\",\"pos\":\"a\",\"terms\":[\"primeiro\"],\"definitions\":[]},{\"id\":\"13597444-n\",\"pos\":\"n\",\"terms\":[\"numero 1\",\"numero um\",\"primeiro\"],\"definitions\":[\"o primeiro elemento em uma série contável\"]},{\"id\":\"13846199-n\",\"pos\":\"n\",\"terms\":[\"primeiro\"],\"definitions\":[]},{\"id\":\"13846356-n\",\"pos\":\"n\",\"terms\":[\"primeiro\"],\"definitions\":[]}]","profundo":"[{\"id\":\"00690058-a\",\"pos\":\"a\",\"terms\":[\"fundo\",\"profundo\"],\"definitions\":[]},{\"id\":\"01872745-a\",\"pos\":\"a\",\"terms\":[\"entranhado\",\"profundo\"],\"definitions\":[]}]","pássaro":"[{\"id\":\"01503061-n\",\"pos\":\"n\",\"terms\":[\"ave\",\"pássaro\"],\"definitions\":[\"animal vertebrado de sangue quente, ovípadro caracterizado por ter o corpo coberto de penas e os membros dianteiros modificados como asas\",\"vertebrados ovíparos de sangue quente, caracterizados por penas e membros anteriores modificados como asas\"]},{\"id\":\"01527347-n\",\"pos\":\"n\",\"terms\":[\"pássaro\"],\"definitions\":[]}]","pé":"[{\"id\":\"02439568-n\",\"pos\":\"n\",\"terms\":[\"pé\"],\"definitions\":[]},{\"id\":\"02439929-n\",\"pos\":\"n\",\"terms\":[\"pata\",\"pé\"],\"definitions\":[]},{\"id\":\"02464327-n\",\"pos\":\"n\",\"terms\":[\"pé\"],\"definitions\":[]},{\"id\":\"02797692-n\",\"pos\":\"n\",\"terms\":[\"base\",\"pedestal\",\"pé\"],\"definitions\":[\"Um suporte ou fundação\"]},{\"id\":\"03378442-n\",\"pos\":\"n\",\"terms\":[\"perna\",\"pé\"],\"definitions\":[]},{\"id\":\"03387016-n\",\"pos\":\"n\",\"terms\":[\"alicerce\",\"base\",\"pé\"],\"definitions\":[]},{\"id\":\"03654826-n\",\"pos\":\"n\",\"terms\":[\"pé\"],\"definitions\":[]},{\"id\":\"05563266-n\",\"pos\":\"n\",\"terms\":[\"pé\"],\"definitions\":[]},{\"id\":\"07094843-n\",\"pos\":\"n\",\"terms\":[\"pé\"],\"definitions\":[]},{\"id\":\"08511570-n\",\"pos\":\"n\",\"terms\":[\"pé\"],\"definitions\":[]},{\"id\":\"13650045-n\",\"pos\":\"n\",\"terms\":[\"pé\"],\"definitions\":[]},{\"id\":\"13650225-n\",\"pos\":\"n\",\"terms\":[\"pé\",\"rodapé\",\"texto de rodapé\"],\"definitions\":[]}]","quente":"[{\"id\":\"01247240-a\",\"pos\":\"a\",\"terms\":[\"forgoso\",\"quente\"],\"definitions\":[]},{\"id\":\"01256332-a\",\"pos\":\"a\",\"terms\":[\"esquentado\",\"quente\"],\"definitions\":[\"Significados estendidos; especialmente de calor psicológico; marcado por intensidade ou veemência especialmente de paixão ou entusiasmo\"]}]","querer":"[{\"id\":\"00709205-v\",\"pos\":\"v\",\"terms\":[\"desejar\",\"querer\"],\"definitions\":[]},{\"id\":\"01188485-v\",\"pos\":\"v\",\"terms\":[\"desejar\",\"querer\",\"ter sede\"],\"definitions\":[\"ter um desejo, apetite ou muito vontade\"]},{\"id\":\"01776468-v\",\"pos\":\"v\",\"terms\":[\"querer\"],\"definitions\":[]},{\"id\":\"01824339-v\",\"pos\":\"v\",\"terms\":[\"desejar\",\"querer\"],\"definitions\":[\"esperar por; ter um desejo\"]},{\"id\":\"01824532-v\",\"pos\":\"v\",\"terms\":[\"desejar\",\"querer\"],\"definitions\":[]},{\"id\":\"01824736-v\",\"pos\":\"v\",\"terms\":[\"desejar\",\"esperar\",\"querer\"],\"definitions\":[]},{\"id\":\"01825237-v\",\"pos\":\"v\",\"terms\":[\"ansiar\",\"desejar\",\"querer\"],\"definitions\":[\"sentir ou ter desejo por; querer fortemente;\",\"sentir ou ter desejo por; querer fortemente; \\\"Eu quero ir para cada agora\\\"; \\\"Eu quero meu próprio quarto\\\"\"]},{\"id\":\"01825761-v\",\"pos\":\"v\",\"terms\":[\"querer\"],\"definitions\":[]},{\"id\":\"01825962-v\",\"pos\":\"v\",\"terms\":[\"querer\"],\"definitions\":[]},{\"id\":\"01826184-v\",\"pos\":\"v\",\"terms\":[\"desejar\",\"esperar\",\"querer\"],\"definitions\":[]},{\"id\":\"01826723-v\",\"pos\":\"v\",\"terms\":[\"desejar\",\"esperançar\",\"esperar\",\"pretender\",\"querer\"],\"definitions\":[]}]","rato":"[{\"id\":\"02330245-n\",\"pos\":\"n\",\"terms\":[\"Mus\",\"camundongo\",\"mouse\",\"ratazana\",\"rato\",\"rato do computador\"],\"definitions\":[]},{\"id\":\"02331046-n\",\"pos\":\"n\",\"terms\":[\"Rattus\",\"ratazana\",\"rato\"],\"definitions\":[]},{\"id\":\"03793489-n\",\"pos\":\"n\",\"terms\":[\"mouse\",\"rato\",\"rato do computador\"],\"definitions\":[]}]","rio":"[{\"id\":\"08856266-n\",\"pos\":\"n\",\"terms\":[\"Rio\",\"Rio de Janeiro\"],\"definitions\":[]},{\"id\":\"09411430-n\",\"pos\":\"n\",\"terms\":[\"rio\"],\"definitions\":[]}]","rir":"[{\"id\":\"00031820-v\",\"pos\":\"v\",\"terms\":[\"gargalhar\",\"rir\"],\"definitions\":[\"produzir riso\"]},{\"id\":\"00851933-v\",\"pos\":\"v\",\"terms\":[\"mangar\",\"pagodear\",\"ridicularizar\",\"rir\",\"sacanear\",\"zoar\",\"zombar\"],\"definitions\":[\"sujeitar ao riso ou escárnio\",\"sujeitar ao riso ou escárnio; \\\"O satíricos ridicularizaram os planos para uma nova casa de ópera\\\"; \\\"Os alunos zombaram do professor inexperiente \\\"; \\\" os ex-aluno o sacanearam seu professor em seu aniversário de 60 anos\\\"\"]}]","rosto":"[{\"id\":\"04674715-n\",\"pos\":\"n\",\"terms\":[\"aparência\",\"aspecto\",\"rosto\"],\"definitions\":[]},{\"id\":\"04677716-n\",\"pos\":\"n\",\"terms\":[\"rosto\"],\"definitions\":[]},{\"id\":\"04679419-n\",\"pos\":\"n\",\"terms\":[\"aparência\",\"face\",\"rosto\"],\"definitions\":[]},{\"id\":\"04679549-n\",\"pos\":\"n\",\"terms\":[\"aparência\",\"rosto\",\"semblante\"],\"definitions\":[]},{\"id\":\"04679738-n\",\"pos\":\"n\",\"terms\":[\"aparência\",\"expressão\",\"rosto\"],\"definitions\":[]},{\"id\":\"05600637-n\",\"pos\":\"n\",\"terms\":[\"cara\",\"face\",\"rosto\"],\"definitions\":[\"a frente da cabeça humana, da testa ao queixo e de orelha à orelha\"]},{\"id\":\"05601198-n\",\"pos\":\"n\",\"terms\":[\"cara\",\"face\",\"rosto\"],\"definitions\":[]},{\"id\":\"05601357-n\",\"pos\":\"n\",\"terms\":[\"Fisiognomia\",\"face\",\"fisionomia\",\"rosto\"],\"definitions\":[]},{\"id\":\"09618957-n\",\"pos\":\"n\",\"terms\":[\"cara\",\"face\",\"rosto\"],\"definitions\":[\"uma parte de uma pessoa que é usada para se referir a uma pessoa\"]}]","rua":"[{\"id\":\"04097622-n\",\"pos\":\"n\",\"terms\":[\"estrada\",\"rua\"],\"definitions\":[\"uma estrada (especialmente a parte da estrada) sobre o qual os veículos viajam\"]},{\"id\":\"04334599-n\",\"pos\":\"n\",\"terms\":[\"avenida\",\"rua\"],\"definitions\":[\"uma via publica (geralmente incluindo calçadas) que é ladeada por edifícios\"]},{\"id\":\"04335209-n\",\"pos\":\"n\",\"terms\":[\"estrada\",\"rua\"],\"definitions\":[\"a parte de uma passagem entre as calçadas; a parte da rua na qual viajam os veículos\"]},{\"id\":\"04426618-n\",\"pos\":\"n\",\"terms\":[\"estrada\",\"rua\"],\"definitions\":[]},{\"id\":\"08225426-n\",\"pos\":\"n\",\"terms\":[\"rua\"],\"definitions\":[]}]","ruído":"[{\"id\":\"04981474-n\",\"pos\":\"n\",\"terms\":[\"ruído\"],\"definitions\":[]},{\"id\":\"07371293-n\",\"pos\":\"n\",\"terms\":[\"ruído\",\"som\"],\"definitions\":[]},{\"id\":\"07377473-n\",\"pos\":\"n\",\"terms\":[\"ruído\"],\"definitions\":[]},{\"id\":\"07387509-n\",\"pos\":\"n\",\"terms\":[\"ruído\"],\"definitions\":[]},{\"id\":\"07390945-n\",\"pos\":\"n\",\"terms\":[\"ruído\"],\"definitions\":[]},{\"id\":\"07430211-n\",\"pos\":\"n\",\"terms\":[\"estrondo\",\"ruído\"],\"definitions\":[]}]","saber":"[{\"id\":\"00594621-v\",\"pos\":\"v\",\"terms\":[\"conhecer\",\"entender\",\"saber\"],\"definitions\":[\"estar cientes ou conhecer um fato ou uma parte específica de informação\"]},{\"id\":\"00595630-v\",\"pos\":\"v\",\"terms\":[\"saber\"],\"definitions\":[]},{\"id\":\"00595935-v\",\"pos\":\"v\",\"terms\":[\"saber\"],\"definitions\":[\"saber como fazer alguma coisa\"]},{\"id\":\"00596132-v\",\"pos\":\"v\",\"terms\":[\"conhecer\",\"saber\"],\"definitions\":[\"ter guardado na mente\"]},{\"id\":\"00596644-v\",\"pos\":\"v\",\"terms\":[\"conhecer\",\"experimentar\",\"saber\",\"sentir\",\"viver\"],\"definitions\":[]},{\"id\":\"00608502-v\",\"pos\":\"v\",\"terms\":[\"saber\"],\"definitions\":[\"ser capaz de distinguir, reconhecer como sendo diferente\"]},{\"id\":\"00720961-v\",\"pos\":\"v\",\"terms\":[\"compreender\",\"dizer\",\"saber\"],\"definitions\":[]},{\"id\":\"02191546-v\",\"pos\":\"v\",\"terms\":[\"saber\",\"saborear\"],\"definitions\":[\"perceber pelo sentido do gosto\"]},{\"id\":\"05675905-n\",\"pos\":\"n\",\"terms\":[\"conhecimento\",\"consciência\",\"saber\",\"sentimento de si\"],\"definitions\":[]},{\"id\":\"05999266-n\",\"pos\":\"n\",\"terms\":[\"base de conhecimento\",\"conhecimento\",\"saber\"],\"definitions\":[]}]","sabor":"[{\"id\":\"05715283-n\",\"pos\":\"n\",\"terms\":[\"gosto\",\"sabor\"],\"definitions\":[]},{\"id\":\"05715864-n\",\"pos\":\"n\",\"terms\":[\"Sabor\",\"gosto\",\"sabor\"],\"definitions\":[]},{\"id\":\"05749619-n\",\"pos\":\"n\",\"terms\":[\"sabor\"],\"definitions\":[]},{\"id\":\"05844282-n\",\"pos\":\"n\",\"terms\":[\"sabor\"],\"definitions\":[]}]","sair":"[{\"id\":\"00423971-v\",\"pos\":\"v\",\"terms\":[\"destacar-se\",\"emergir\",\"sair\"],\"definitions\":[]},{\"id\":\"00425967-v\",\"pos\":\"v\",\"terms\":[\"sair\"],\"definitions\":[]},{\"id\":\"00528990-v\",\"pos\":\"v\",\"terms\":[\"aflorar\",\"aparecer\",\"emergir\",\"sair\"],\"definitions\":[]},{\"id\":\"01842204-v\",\"pos\":\"v\",\"terms\":[\"partir\",\"sair\"],\"definitions\":[]},{\"id\":\"02008396-v\",\"pos\":\"v\",\"terms\":[\"deixar\",\"departir\",\"partir\",\"sair\"],\"definitions\":[\"ir embora ou partir\"]},{\"id\":\"02009433-v\",\"pos\":\"v\",\"terms\":[\"ir\",\"partir\",\"sair\"],\"definitions\":[\"sair de algum lugar\"]},{\"id\":\"02010572-v\",\"pos\":\"v\",\"terms\":[\"sair\"],\"definitions\":[]},{\"id\":\"02014165-v\",\"pos\":\"v\",\"terms\":[\"departir\",\"partir\",\"sair\"],\"definitions\":[]},{\"id\":\"02015598-v\",\"pos\":\"v\",\"terms\":[\"deixar\",\"partir\",\"sair\"],\"definitions\":[\"mover-se de, ou afastar-se do\"]},{\"id\":\"02016062-v\",\"pos\":\"v\",\"terms\":[\"partir\",\"sair\"],\"definitions\":[]},{\"id\":\"02249293-v\",\"pos\":\"v\",\"terms\":[\"desconectar\",\"sair\"],\"definitions\":[\"sair de um computador\"]},{\"id\":\"02383440-v\",\"pos\":\"v\",\"terms\":[\"abandonar\",\"deixar\",\"largar\",\"partir\",\"sair\"],\"definitions\":[]},{\"id\":\"02743921-v\",\"pos\":\"v\",\"terms\":[\"sair\",\"vir\"],\"definitions\":[]}]","sal":"[{\"id\":\"07813107-n\",\"pos\":\"n\",\"terms\":[\"sal\",\"sal de cozinha\"],\"definitions\":[]},{\"id\":\"15010703-n\",\"pos\":\"n\",\"terms\":[\"sais\",\"sal\"],\"definitions\":[]}]","sangue":"[{\"id\":\"05399847-n\",\"pos\":\"n\",\"terms\":[\"Sangue\",\"sangue\"],\"definitions\":[]},{\"id\":\"08101937-n\",\"pos\":\"n\",\"terms\":[\"descendência\",\"família\",\"linhagem\",\"sangue\"],\"definitions\":[]}]","saudade":"[{\"id\":\"07486628-n\",\"pos\":\"n\",\"terms\":[\"anelo\",\"anseio\",\"desejo\",\"saudade\"],\"definitions\":[\"desejo (ou necessidade) não realizado e prolongado\"]},{\"id\":\"07487375-n\",\"pos\":\"n\",\"terms\":[\"anelo\",\"nostalgia\",\"saudade\"],\"definitions\":[\"anseio por algo passado\"]}]","seco":"[{\"id\":\"02551380-a\",\"pos\":\"a\",\"terms\":[\"seco\"],\"definitions\":[]}]","sentir":"[{\"id\":\"00589309-v\",\"pos\":\"v\",\"terms\":[\"entender\",\"sentir\"],\"definitions\":[]},{\"id\":\"00589469-v\",\"pos\":\"v\",\"terms\":[\"sentir\"],\"definitions\":[]},{\"id\":\"00596644-v\",\"pos\":\"v\",\"terms\":[\"conhecer\",\"experimentar\",\"saber\",\"sentir\",\"viver\"],\"definitions\":[]},{\"id\":\"01771535-v\",\"pos\":\"v\",\"terms\":[\"experimentar\",\"sentir\"],\"definitions\":[]},{\"id\":\"01780568-v\",\"pos\":\"v\",\"terms\":[\"sentir\"],\"definitions\":[]},{\"id\":\"02106006-v\",\"pos\":\"v\",\"terms\":[\"sentir\"],\"definitions\":[\"perceber por uma sensação física, por exemplo, vinda da pele ou músculoss\"]},{\"id\":\"02155248-v\",\"pos\":\"v\",\"terms\":[\"sentir\"],\"definitions\":[\"detectar alguma circunstância ou entidade automaticamente\"]},{\"id\":\"02169702-v\",\"pos\":\"v\",\"terms\":[\"escutar\",\"ouvir\",\"ouvir dizer\",\"sentir\"],\"definitions\":[]},{\"id\":\"02286027-v\",\"pos\":\"v\",\"terms\":[\"sentir\"],\"definitions\":[]}]","silêncio":"[{\"id\":\"04651974-n\",\"pos\":\"n\",\"terms\":[\"silêncio\"],\"definitions\":[]},{\"id\":\"04652177-n\",\"pos\":\"n\",\"terms\":[\"secretividade\",\"silêncio\"],\"definitions\":[\"a característica de manter as coisas secretas\"]},{\"id\":\"04982207-n\",\"pos\":\"n\",\"terms\":[\"calada\",\"silêncio\",\"sossego\"],\"definitions\":[]},{\"id\":\"07515560-n\",\"pos\":\"n\",\"terms\":[\"paz\",\"quietude\",\"silêncio\"],\"definitions\":[]}]","sol":"[{\"id\":\"09280995-n\",\"pos\":\"n\",\"terms\":[\"Estrela fixa\",\"sol\"],\"definitions\":[]},{\"id\":\"09450163-n\",\"pos\":\"n\",\"terms\":[\"Sol\",\"sol\"],\"definitions\":[]},{\"id\":\"09450454-n\",\"pos\":\"n\",\"terms\":[\"sol\"],\"definitions\":[]},{\"id\":\"10674896-n\",\"pos\":\"n\",\"terms\":[\"sol\"],\"definitions\":[]},{\"id\":\"11485367-n\",\"pos\":\"n\",\"terms\":[\"luz do sol\",\"luz solar\",\"sol\"],\"definitions\":[]}]","som":"[{\"id\":\"04981139-n\",\"pos\":\"n\",\"terms\":[\"som\"],\"definitions\":[]},{\"id\":\"04981658-n\",\"pos\":\"n\",\"terms\":[\"som\",\"toque\"],\"definitions\":[]},{\"id\":\"04987620-n\",\"pos\":\"n\",\"terms\":[\"som\",\"timbre\"],\"definitions\":[]},{\"id\":\"05718254-n\",\"pos\":\"n\",\"terms\":[\"som\"],\"definitions\":[]},{\"id\":\"06278136-n\",\"pos\":\"n\",\"terms\":[\"som\"],\"definitions\":[]},{\"id\":\"07371293-n\",\"pos\":\"n\",\"terms\":[\"ruído\",\"som\"],\"definitions\":[]},{\"id\":\"11480930-n\",\"pos\":\"n\",\"terms\":[\"som\"],\"definitions\":[]}]","sombra":"[{\"id\":\"03309687-n\",\"pos\":\"n\",\"terms\":[\"sombra\"],\"definitions\":[]},{\"id\":\"05898171-n\",\"pos\":\"n\",\"terms\":[\"assombração\",\"espectro\",\"fantasma\",\"sombra\"],\"definitions\":[]},{\"id\":\"08646306-n\",\"pos\":\"n\",\"terms\":[\"escuridão\",\"sombra\"],\"definitions\":[]},{\"id\":\"10585359-n\",\"pos\":\"n\",\"terms\":[\"Sombra\",\"sombra\"],\"definitions\":[]},{\"id\":\"13773361-n\",\"pos\":\"n\",\"terms\":[\"sinal\",\"sombra\",\"traço\",\"vestígio\"],\"definitions\":[]},{\"id\":\"13959642-n\",\"pos\":\"n\",\"terms\":[\"sombra\"],\"definitions\":[]},{\"id\":\"13984613-n\",\"pos\":\"n\",\"terms\":[\"sombra\"],\"definitions\":[]},{\"id\":\"13984944-n\",\"pos\":\"n\",\"terms\":[\"sombra\"],\"definitions\":[]}]","sonho":"[{\"id\":\"05632732-n\",\"pos\":\"n\",\"terms\":[\"sonho\"],\"definitions\":[]},{\"id\":\"05768553-n\",\"pos\":\"n\",\"terms\":[\"sonho\"],\"definitions\":[]},{\"id\":\"05768806-n\",\"pos\":\"n\",\"terms\":[\"sonho\"],\"definitions\":[]},{\"id\":\"05769471-n\",\"pos\":\"n\",\"terms\":[\"devaneio\",\"sonho\",\"viagem\"],\"definitions\":[]},{\"id\":\"07639069-n\",\"pos\":\"n\",\"terms\":[\"rosca\",\"rosquinha\",\"sonho\"],\"definitions\":[]},{\"id\":\"07639716-n\",\"pos\":\"n\",\"terms\":[\"sonho\"],\"definitions\":[\"um bolinho doce, com um buraco no meio, frito e polvilhado com açúcar de confeiteiro\"]},{\"id\":\"14459715-n\",\"pos\":\"n\",\"terms\":[\"sonho\"],\"definitions\":[]}]","sorriso":"[{\"id\":\"06878071-n\",\"pos\":\"n\",\"terms\":[\"riso\",\"sorriso\",\"sorriso aberto\"],\"definitions\":[]}]","tarde":"[{\"id\":\"00305935-r\",\"pos\":\"r\",\"terms\":[\"tarde\"],\"definitions\":[\"Numa idade ou estágio avançado\"]},{\"id\":\"15166191-n\",\"pos\":\"n\",\"terms\":[\"tarde\"],\"definitions\":[]},{\"id\":\"15166462-n\",\"pos\":\"n\",\"terms\":[\"anoitecer\",\"fim de tarde\",\"noite\",\"tarde\",\"véspera\"],\"definitions\":[]},{\"id\":\"15167027-n\",\"pos\":\"n\",\"terms\":[\"fim de tarde\",\"noitada\",\"noite\",\"tarde\"],\"definitions\":[]},{\"id\":\"15268094-n\",\"pos\":\"n\",\"terms\":[\"crepusculo\",\"noite\",\"tarde\"],\"definitions\":[]}]","tempo":"[{\"id\":\"00028270-n\",\"pos\":\"n\",\"terms\":[\"tempo\"],\"definitions\":[\"a experiência continua em que os eventos passam do futuro através do presente para o passado\"]},{\"id\":\"06329506-n\",\"pos\":\"n\",\"terms\":[\"tempo\"],\"definitions\":[\"Uma categoria gramatical de verbos utilizada para expressar distinções de tempo\"]},{\"id\":\"07086518-n\",\"pos\":\"n\",\"terms\":[\"ritmo\",\"tempo\"],\"definitions\":[]},{\"id\":\"11456462-n\",\"pos\":\"n\",\"terms\":[\"clima\",\"tempo\"],\"definitions\":[]},{\"id\":\"11524662-n\",\"pos\":\"n\",\"terms\":[\"clima\",\"condições meteorológicas\",\"fenômeno meteorológico\",\"tempo\"],\"definitions\":[]},{\"id\":\"15113229-n\",\"pos\":\"n\",\"terms\":[\"etapa\",\"período\",\"tempo\"],\"definitions\":[]},{\"id\":\"15122231-n\",\"pos\":\"n\",\"terms\":[\"era\",\"momento\",\"período\",\"tempo\",\"época\"],\"definitions\":[]},{\"id\":\"15236475-n\",\"pos\":\"n\",\"terms\":[\"estação\",\"estação do ano\",\"período\",\"sazão\",\"tempo\"],\"definitions\":[]},{\"id\":\"15239292-n\",\"pos\":\"n\",\"terms\":[\"estação\",\"tempo\",\"temporada\"],\"definitions\":[]},{\"id\":\"15239579-n\",\"pos\":\"n\",\"terms\":[\"estação\",\"tempo\",\"temporada\"],\"definitions\":[]},{\"id\":\"15246353-n\",\"pos\":\"n\",\"terms\":[\"bocado\",\"período\",\"pouco\",\"quando\",\"tempo\"],\"definitions\":[\"Um período de duração indeterminada (geralmente curto) marcado por alguma ação ou condição\"]},{\"id\":\"15248564-n\",\"pos\":\"n\",\"terms\":[\"Escala de tempo geológico\",\"era\",\"idade\",\"período\",\"século\",\"tempo\",\"época\"],\"definitions\":[]},{\"id\":\"15256915-n\",\"pos\":\"n\",\"terms\":[\"jogo\",\"rodada\",\"tempo\",\"turno\"],\"definitions\":[\"(em jogos ou partidas) o tempo durante o qual o jogo continua\"]},{\"id\":\"15269513-n\",\"pos\":\"n\",\"terms\":[\"intervalo\",\"intervalo de tempo\",\"tempo\"],\"definitions\":[]},{\"id\":\"15270431-n\",\"pos\":\"n\",\"terms\":[\"hora\",\"tempo\"],\"definitions\":[]}]","terra":"[{\"id\":\"03462747-n\",\"pos\":\"n\",\"terms\":[\"terra\"],\"definitions\":[]},{\"id\":\"08544813-n\",\"pos\":\"n\",\"terms\":[\"nação\",\"país\",\"terra\"],\"definitions\":[]},{\"id\":\"08562067-n\",\"pos\":\"n\",\"terms\":[\"Terra\"],\"definitions\":[]},{\"id\":\"09260907-n\",\"pos\":\"n\",\"terms\":[\"terra\"],\"definitions\":[]},{\"id\":\"09270894-n\",\"pos\":\"n\",\"terms\":[\"Terra\",\"globo terrestre\",\"mundo\"],\"definitions\":[]},{\"id\":\"09282208-n\",\"pos\":\"n\",\"terms\":[\"chão\",\"terra\"],\"definitions\":[\"O chão em que pessoas e animais se movem\"]},{\"id\":\"09334396-n\",\"pos\":\"n\",\"terms\":[\"chão\",\"relevo\",\"relevo (geografia)\",\"solo\",\"terra\",\"terra firme\"],\"definitions\":[]},{\"id\":\"09335240-n\",\"pos\":\"n\",\"terms\":[\"solo\",\"solos\",\"terra\"],\"definitions\":[]},{\"id\":\"14844414-n\",\"pos\":\"n\",\"terms\":[\"terra\"],\"definitions\":[\"o que se pensava ser um dos quatro elementos que compõem o universo (Empédocles)\"]},{\"id\":\"14844693-n\",\"pos\":\"n\",\"terms\":[\"solo\",\"terra\"],\"definitions\":[\"a parte da superfície da terra que consiste de húmus e rocha desintegrada\"]}]","texto":"[{\"id\":\"06365467-n\",\"pos\":\"n\",\"terms\":[\"texto\"],\"definitions\":[]},{\"id\":\"06387980-n\",\"pos\":\"n\",\"terms\":[\"texto\"],\"definitions\":[]},{\"id\":\"06388579-n\",\"pos\":\"n\",\"terms\":[\"texto\"],\"definitions\":[]},{\"id\":\"06414372-n\",\"pos\":\"n\",\"terms\":[\"Livro didático\",\"apostila\",\"compêndio\",\"livro de texto\",\"livro didático\",\"livro texto\",\"sebenta\",\"texto\"],\"definitions\":[]},{\"id\":\"07051975-n\",\"pos\":\"n\",\"terms\":[\"Letra\",\"letra\",\"teor\",\"texto\"],\"definitions\":[]}]","tocar":"[{\"id\":\"01026728-v\",\"pos\":\"v\",\"terms\":[\"aludir\",\"referir se\",\"referir-se\",\"tocar\"],\"definitions\":[]},{\"id\":\"01172701-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[]},{\"id\":\"01205696-v\",\"pos\":\"v\",\"terms\":[\"encostar\",\"tocar\"],\"definitions\":[\"ter contato físico direto com algo; fazer contato (físico); \\\"os dois prédios se tocaram\\\"; \\\"suas mãos se tocaram\\\"; \\\"O fio não deve encostar o tampa de metal \\\"; \\\" As superfícies se encostaram neste momento \\\"\"]},{\"id\":\"01206218-v\",\"pos\":\"v\",\"terms\":[\"bater\",\"tocar\"],\"definitions\":[]},{\"id\":\"01206849-v\",\"pos\":\"v\",\"terms\":[\"encostar\",\"esbarrar\",\"tocar\"],\"definitions\":[]},{\"id\":\"01207527-v\",\"pos\":\"v\",\"terms\":[\"mexer\",\"tocar\"],\"definitions\":[]},{\"id\":\"01209426-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[]},{\"id\":\"01210737-v\",\"pos\":\"v\",\"terms\":[\"manusear\",\"tocar\"],\"definitions\":[\"tocar, erguer ou segurar com as mãos; \\\"Não manuseie a mercadoria\\\"\"]},{\"id\":\"01290255-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[]},{\"id\":\"01431723-v\",\"pos\":\"v\",\"terms\":[\"beijar\",\"tocar\"],\"definitions\":[\"tocar levemente ou suavemente\"]},{\"id\":\"01511706-v\",\"pos\":\"v\",\"terms\":[\"impulsionar\",\"propulsar\",\"propulsionar\",\"tocar\"],\"definitions\":[]},{\"id\":\"01650425-v\",\"pos\":\"v\",\"terms\":[\"impelir\",\"impulsionar\",\"incitar\",\"tocar\"],\"definitions\":[]},{\"id\":\"01717169-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[]},{\"id\":\"01717436-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[\"emitir som gravado\"]},{\"id\":\"01724459-v\",\"pos\":\"v\",\"terms\":[\"executar\",\"repetir\",\"tocar\"],\"definitions\":[\"tocar de novo uma melodia\"]},{\"id\":\"01725051-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[\"Tocar um instrumento\"]},{\"id\":\"01726172-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[]},{\"id\":\"01759926-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[\"evocar uma reação, resposta, ou emoção\"]},{\"id\":\"01770802-v\",\"pos\":\"v\",\"terms\":[\"tocar\"],\"definitions\":[]},{\"id\":\"01771039-v\",\"pos\":\"v\",\"terms\":[\"pegar\",\"tocar\"],\"definitions\":[\"evocar uma resposta emocional\"]},{\"id\":\"02002720-v\",\"pos\":\"v\",\"terms\":[\"afastar\",\"afugentar\",\"desvanecer\",\"rechaçar\",\"tocar\"],\"definitions\":[]},{\"id\":\"02180898-v\",\"pos\":\"v\",\"terms\":[\"soar\",\"tocar\"],\"definitions\":[]},{\"id\":\"02676054-v\",\"pos\":\"v\",\"terms\":[\"concernir\",\"referir\",\"relacionar\",\"tocar\"],\"definitions\":[\"ser relevante para\"]},{\"id\":\"07409592-n\",\"pos\":\"n\",\"terms\":[\"tocar\",\"toque\"],\"definitions\":[]}]","trabalho":"[{\"id\":\"00575741-n\",\"pos\":\"n\",\"terms\":[\"tarefa\",\"trabalho\"],\"definitions\":[\"atividade voltada para fazer ou executar algo\"]},{\"id\":\"00576717-n\",\"pos\":\"n\",\"terms\":[\"trabalho\"],\"definitions\":[]},{\"id\":\"00576877-n\",\"pos\":\"n\",\"terms\":[\"tarefa\",\"trabalho\"],\"definitions\":[]},{\"id\":\"00581241-n\",\"pos\":\"n\",\"terms\":[\"Workload\",\"trabalho\"],\"definitions\":[]},{\"id\":\"00582388-n\",\"pos\":\"n\",\"terms\":[\"emprego\",\"função\",\"lugar\",\"ocupação\",\"ofício\",\"profissão\",\"serviço\",\"trabalho\"],\"definitions\":[]},{\"id\":\"00584367-n\",\"pos\":\"n\",\"terms\":[\"biscate\",\"emprego\",\"ocupação\",\"trabalho\"],\"definitions\":[]},{\"id\":\"00620752-n\",\"pos\":\"n\",\"terms\":[\"mão-de-obra\",\"trabalho\"],\"definitions\":[\"trabalho produtivo (especialmente esforço físico feito por um salário)\"]},{\"id\":\"00621476-n\",\"pos\":\"n\",\"terms\":[\"trabalho\"],\"definitions\":[]},{\"id\":\"00796886-n\",\"pos\":\"n\",\"terms\":[\"esforço\",\"tarefa\",\"tentativa\",\"trabalho\"],\"definitions\":[]},{\"id\":\"03599628-n\",\"pos\":\"n\",\"terms\":[\"trabalho\"],\"definitions\":[\"um local de trabalho\"]},{\"id\":\"04599396-n\",\"pos\":\"n\",\"terms\":[\"obra\",\"trabalho\"],\"definitions\":[]},{\"id\":\"04602044-n\",\"pos\":\"n\",\"terms\":[\"emprego\",\"laboratório\",\"locais de trabalho\",\"oficina\",\"trabalho\"],\"definitions\":[]},{\"id\":\"05755883-n\",\"pos\":\"n\",\"terms\":[\"estudo\",\"trabalho\"],\"definitions\":[]}]","triste":"[{\"id\":\"00364479-a\",\"pos\":\"a\",\"terms\":[\"triste\"],\"definitions\":[]},{\"id\":\"00909363-a\",\"pos\":\"a\",\"terms\":[\"triste\"],\"definitions\":[]},{\"id\":\"01149494-a\",\"pos\":\"a\",\"terms\":[\"infeliz\",\"triste\"],\"definitions\":[]},{\"id\":\"01361863-a\",\"pos\":\"a\",\"terms\":[\"destestável\",\"triste\"],\"definitions\":[]}]","vazio":"[{\"id\":\"01086545-a\",\"pos\":\"a\",\"terms\":[\"vazio\"],\"definitions\":[]},{\"id\":\"02263982-a\",\"pos\":\"a\",\"terms\":[\"oco\",\"vazio\"],\"definitions\":[]},{\"id\":\"13910116-n\",\"pos\":\"n\",\"terms\":[\"vacância\",\"vaga\",\"vazio\",\"vácuo\"],\"definitions\":[]}]","velho":"[{\"id\":\"01638438-a\",\"pos\":\"a\",\"terms\":[\"antigo\",\"dinheiro tradicional\",\"velho\"],\"definitions\":[]},{\"id\":\"01643620-a\",\"pos\":\"a\",\"terms\":[\"velho\"],\"definitions\":[]},{\"id\":\"07943870-n\",\"pos\":\"n\",\"terms\":[\"velho\"],\"definitions\":[]},{\"id\":\"10375506-n\",\"pos\":\"n\",\"terms\":[\"Matusalem\",\"avô\",\"velho\"],\"definitions\":[]},{\"id\":\"10376523-n\",\"pos\":\"n\",\"terms\":[\"idoso\",\"velho\"],\"definitions\":[\"Uma pessoa idosa\"]},{\"id\":\"10376890-n\",\"pos\":\"n\",\"terms\":[\"velho\"],\"definitions\":[]}]","vento":"[{\"id\":\"11431754-n\",\"pos\":\"n\",\"terms\":[\"aragem\",\"brisa\",\"maresia\",\"vento\",\"vento brando\",\"zefir\",\"zéfiro\"],\"definitions\":[]},{\"id\":\"11525955-n\",\"pos\":\"n\",\"terms\":[\"vento\"],\"definitions\":[]}]","ver":"[{\"id\":\"00690614-v\",\"pos\":\"v\",\"terms\":[\"achar\",\"considerar\",\"ver\"],\"definitions\":[\"julgar ser\",\"julgar ser o caso\"]},{\"id\":\"00703708-v\",\"pos\":\"v\",\"terms\":[\"decidir\",\"ver\"],\"definitions\":[\"deliberar ou decidir\"]},{\"id\":\"00920336-v\",\"pos\":\"v\",\"terms\":[\"aprender\",\"averiguar\",\"constatar\",\"descobrir\",\"ver\",\"verificar\"],\"definitions\":[\"Descobrir, aprender, ou determinar com certeza, geralmente, depois de fazer um inquérito ou outro esforço\"]},{\"id\":\"01635432-v\",\"pos\":\"v\",\"terms\":[\"afigurar\",\"envisionar\",\"figurar\",\"ver\",\"visualizar\"],\"definitions\":[\"imaginar; conceber; ver na imaginacao\"]},{\"id\":\"02023107-v\",\"pos\":\"v\",\"terms\":[\"encontrar\",\"ver\"],\"definitions\":[]},{\"id\":\"02107097-v\",\"pos\":\"v\",\"terms\":[\"ver\"],\"definitions\":[]},{\"id\":\"02118476-v\",\"pos\":\"v\",\"terms\":[\"notar\",\"observar\",\"perceber\",\"ver\"],\"definitions\":[]},{\"id\":\"02128873-v\",\"pos\":\"v\",\"terms\":[\"encontrar\",\"ver\"],\"definitions\":[]},{\"id\":\"02129289-v\",\"pos\":\"v\",\"terms\":[\"enxergar\",\"olhar\",\"ver\"],\"definitions\":[]},{\"id\":\"02129709-v\",\"pos\":\"v\",\"terms\":[\"compreender\",\"ver\"],\"definitions\":[]},{\"id\":\"02130160-v\",\"pos\":\"v\",\"terms\":[\"observar\",\"ver\"],\"definitions\":[]},{\"id\":\"02130300-v\",\"pos\":\"v\",\"terms\":[\"considerar\",\"ver\"],\"definitions\":[\"estudar mentalmente\",\"olhar com cuidado; estudar mentalmente\"]},{\"id\":\"02130524-v\",\"pos\":\"v\",\"terms\":[\"mirar\",\"observar\",\"olhar\",\"ver\"],\"definitions\":[]},{\"id\":\"02131279-v\",\"pos\":\"v\",\"terms\":[\"examinar\",\"inspecionar\",\"ver\"],\"definitions\":[]},{\"id\":\"02131777-v\",\"pos\":\"v\",\"terms\":[\"dar uma olhada\",\"mirar\",\"ver\"],\"definitions\":[]},{\"id\":\"02133185-v\",\"pos\":\"v\",\"terms\":[\"considerar\",\"mirar\",\"olhar\",\"ver\"],\"definitions\":[\"Olhar atentamente\"]},{\"id\":\"02150510-v\",\"pos\":\"v\",\"terms\":[\"assistir\",\"ver\"],\"definitions\":[]},{\"id\":\"02150948-v\",\"pos\":\"v\",\"terms\":[\"assistir\",\"ver\"],\"definitions\":[\"ver ou assistir\"]},{\"id\":\"02154312-v\",\"pos\":\"v\",\"terms\":[\"ver\"],\"definitions\":[]},{\"id\":\"02163746-v\",\"pos\":\"v\",\"terms\":[\"avistar\",\"dar atenção\",\"divisar\",\"prestar atenção\",\"ver\"],\"definitions\":[]},{\"id\":\"02164531-v\",\"pos\":\"v\",\"terms\":[\"embasbacar\",\"embasbacar-se\",\"ver\"],\"definitions\":[]},{\"id\":\"02165304-v\",\"pos\":\"v\",\"terms\":[\"espiar\",\"olhar\",\"ver\",\"vislumbrar\"],\"definitions\":[\"lançar um olhar; dar uma breve olhada\"]},{\"id\":\"02167052-v\",\"pos\":\"v\",\"terms\":[\"mirar\",\"olhar\",\"ver\"],\"definitions\":[]},{\"id\":\"02455407-v\",\"pos\":\"v\",\"terms\":[\"espionar\",\"guardar\",\"mirar\",\"observar\",\"olhar\",\"ver\"],\"definitions\":[\"Seguir com os olhos ou a mente\"]},{\"id\":\"02488304-v\",\"pos\":\"v\",\"terms\":[\"consultar\",\"ver\",\"visitar\"],\"definitions\":[\"Ver por razões profissionais ou de negócios\"]}]","verdade":"[{\"id\":\"04867440-n\",\"pos\":\"n\",\"terms\":[\"verdade\"],\"definitions\":[]},{\"id\":\"05817396-n\",\"pos\":\"n\",\"terms\":[\"facto\",\"verdade\"],\"definitions\":[]},{\"id\":\"05819453-n\",\"pos\":\"n\",\"terms\":[\"fato\",\"verdade\",\"verdades\"],\"definitions\":[]},{\"id\":\"06724066-n\",\"pos\":\"n\",\"terms\":[\"verdade\"],\"definitions\":[]},{\"id\":\"13955461-n\",\"pos\":\"n\",\"terms\":[\"realidade\",\"realismo\",\"verdade\"],\"definitions\":[]},{\"id\":\"13956097-n\",\"pos\":\"n\",\"terms\":[\"realidade\",\"verdade\"],\"definitions\":[]},{\"id\":\"13956488-n\",\"pos\":\"n\",\"terms\":[\"verdade\"],\"definitions\":[]}]","verde":"[{\"id\":\"01493897-a\",\"pos\":\"a\",\"terms\":[\"imaturo\",\"verde\"],\"definitions\":[]},{\"id\":\"04967191-n\",\"pos\":\"n\",\"terms\":[\"Verde\",\"verde\"],\"definitions\":[]},{\"id\":\"10060904-n\",\"pos\":\"n\",\"terms\":[\"Verde\",\"militante do Partido Verde\"],\"definitions\":[\"um ambientalista que pertence ao partido verde\"]}]","vermelho":"[{\"id\":\"04962784-n\",\"pos\":\"n\",\"terms\":[\"encarnado\",\"escarlate\",\"rubra\",\"rubro\",\"vermelhidão\",\"vermelho\"],\"definitions\":[\"cor ou pigmento vermelho; a cor cromática que lembra a tonalidade do sangue\"]},{\"id\":\"04964977-n\",\"pos\":\"n\",\"terms\":[\"Escarlate\",\"escarlate\",\"vermelho\"],\"definitions\":[]},{\"id\":\"13327231-n\",\"pos\":\"n\",\"terms\":[\"perda\",\"prejuízo\",\"vermelho\"],\"definitions\":[\"o montante pelo qual o custo de uma empresa excede sua receita\"]}]","vida":"[{\"id\":\"00006269-n\",\"pos\":\"n\",\"terms\":[\"vida\"],\"definitions\":[\"coisas vivas, tomadas coletivamente; \\\"os oceanos estão repletos de vida\\\"\"]},{\"id\":\"04632157-n\",\"pos\":\"n\",\"terms\":[\"alma\",\"vida\"],\"definitions\":[]},{\"id\":\"04632963-n\",\"pos\":\"n\",\"terms\":[\"alacridade\",\"furor\",\"vida\"],\"definitions\":[]},{\"id\":\"05810561-n\",\"pos\":\"n\",\"terms\":[\"vida\"],\"definitions\":[]},{\"id\":\"09178727-n\",\"pos\":\"n\",\"terms\":[\"vida\"],\"definitions\":[]},{\"id\":\"10260706-n\",\"pos\":\"n\",\"terms\":[\"vida\"],\"definitions\":[]},{\"id\":\"11473291-n\",\"pos\":\"n\",\"terms\":[\"Vida\",\"vida\"],\"definitions\":[]},{\"id\":\"13961399-n\",\"pos\":\"n\",\"terms\":[\"existência\",\"vida\"],\"definitions\":[]},{\"id\":\"13961642-n\",\"pos\":\"n\",\"terms\":[\"animação\",\"vida\"],\"definitions\":[]},{\"id\":\"13963192-n\",\"pos\":\"n\",\"terms\":[\"vida\"],\"definitions\":[]},{\"id\":\"15140405-n\",\"pos\":\"n\",\"terms\":[\"duração de uma vida\",\"vida\"],\"definitions\":[]},{\"id\":\"15140744-n\",\"pos\":\"n\",\"terms\":[\"vida\"],\"definitions\":[]},{\"id\":\"15140892-n\",\"pos\":\"n\",\"terms\":[\"vida\"],\"definitions\":[]},{\"id\":\"15141059-n\",\"pos\":\"n\",\"terms\":[\"dia-a-dia\",\"dias\",\"vida\"],\"definitions\":[]}]","vidro":"[{\"id\":\"03439064-n\",\"pos\":\"n\",\"terms\":[\"vidro\"],\"definitions\":[]},{\"id\":\"14881303-n\",\"pos\":\"n\",\"terms\":[\"vidro\"],\"definitions\":[]}]","viver":"[{\"id\":\"00596644-v\",\"pos\":\"v\",\"terms\":[\"conhecer\",\"experimentar\",\"saber\",\"sentir\",\"viver\"],\"definitions\":[]},{\"id\":\"02614181-v\",\"pos\":\"v\",\"terms\":[\"estar vivo\",\"viver\"],\"definitions\":[]},{\"id\":\"02614387-v\",\"pos\":\"v\",\"terms\":[\"viver\"],\"definitions\":[]},{\"id\":\"02616713-v\",\"pos\":\"v\",\"terms\":[\"existir\",\"sobreviver\",\"subsistir\",\"viver\"],\"definitions\":[\"se sustentar\"]},{\"id\":\"02648639-v\",\"pos\":\"v\",\"terms\":[\"morar\",\"ocupar\",\"residir\",\"viver\"],\"definitions\":[]},{\"id\":\"02649830-v\",\"pos\":\"v\",\"terms\":[\"habitar\",\"morar\",\"povoar\",\"viver\"],\"definitions\":[]}]","voltar":"[{\"id\":\"00075269-r\",\"pos\":\"r\",\"terms\":[\"voltar\"],\"definitions\":[]},{\"id\":\"00548153-v\",\"pos\":\"v\",\"terms\":[\"retornar\",\"voltar\"],\"definitions\":[]},{\"id\":\"00959714-v\",\"pos\":\"v\",\"terms\":[\"recorrer\",\"regressar\",\"voltar\"],\"definitions\":[\"voltar em pensamento ou fala para algo\"]},{\"id\":\"02078294-v\",\"pos\":\"v\",\"terms\":[\"devolver\",\"retornar\",\"voltar\"],\"definitions\":[]}]","voz":"[{\"id\":\"04981941-n\",\"pos\":\"n\",\"terms\":[\"voz\"],\"definitions\":[]},{\"id\":\"05202284-n\",\"pos\":\"n\",\"terms\":[\"voz\"],\"definitions\":[]},{\"id\":\"06872122-n\",\"pos\":\"n\",\"terms\":[\"voz\"],\"definitions\":[]},{\"id\":\"07110615-n\",\"pos\":\"n\",\"terms\":[\"voz\",\"voz humana\"],\"definitions\":[\"o som feito pela vibração das cordas vocais modificado pela ressonância do trato vocal\"]},{\"id\":\"10758713-n\",\"pos\":\"n\",\"terms\":[\"voz\"],\"definitions\":[]}]","água":"[{\"id\":\"04562658-n\",\"pos\":\"n\",\"terms\":[\"fornecimento de água\",\"redes de distribuição de água\",\"água\"],\"definitions\":[]},{\"id\":\"07935504-n\",\"pos\":\"n\",\"terms\":[\"água\",\"água (substância)\"],\"definitions\":[]},{\"id\":\"09225146-n\",\"pos\":\"n\",\"terms\":[\"corpo de água\",\"massa de água\",\"água\"],\"definitions\":[]},{\"id\":\"14845743-n\",\"pos\":\"n\",\"terms\":[\"água\"],\"definitions\":[]},{\"id\":\"14847357-n\",\"pos\":\"n\",\"terms\":[\"água\"],\"definitions\":[]}]","árvore":"[{\"id\":\"13104059-n\",\"pos\":\"n\",\"terms\":[\"árvore\"],\"definitions\":[]},{\"id\":\"13912260-n\",\"pos\":\"n\",\"terms\":[\"diagrama de árvore\",\"árvore\"],\"definitions\":[\"Uma figura que ramifica de uma raiz única\"]}]","último":"[{\"id\":\"00065963-r\",\"pos\":\"r\",\"terms\":[\"mas não menos importante\",\"último\"],\"definitions\":[]},{\"id\":\"01013279-a\",\"pos\":\"a\",\"terms\":[\"último\"],\"definitions\":[\"que vem depois de todos os outros em tempo ou espaço ou grau ou ser o único remanescente\"]},{\"id\":\"01016035-a\",\"pos\":\"a\",\"terms\":[\"terminal\",\"último\"],\"definitions\":[]},{\"id\":\"01047561-a\",\"pos\":\"a\",\"terms\":[\"último\"],\"definitions\":[]},{\"id\":\"01264667-n\",\"pos\":\"n\",\"terms\":[\"final\",\"último\"],\"definitions\":[\"o último ato de uma pessoa que esta morrendo\"]},{\"id\":\"01578312-a\",\"pos\":\"a\",\"terms\":[\"definitivo\",\"último\"],\"definitions\":[]},{\"id\":\"13850148-n\",\"pos\":\"n\",\"terms\":[\"último\"],\"definitions\":[]}]"}};
}(typeof window!=="undefined"?window:this));

;
/* Fonte: resources/pt-BR/portilexicon/flexoes.js */
/* PortiLexicon-UD — dados de Lopes, Duran, Fernandes e Pardo (2022).
Recorte/compactação Escrevaral; origem e hashes em ORIGEM.json.
MIT License

Copyright (c) 2023 Lucelene Lopes

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(function(root){"use strict";root.Escr.portiLexicon={"version":"315e063da1f8-recorte-12","source":"PortiLexicon-UD","forms":3220,"lemmas":["abertamente","aberto","abril","abrir","aguar","ah","amado","amar","amarar","amaro","amassar","amo","amor","amorar","amável","andado","andar","andável","apartamento","aquelar","aquele","ar","arar","are","arear","areia","assim","azul","bancar","banco","barco","beber","beberar","bebida","bebido","belamente","belas","belo","boca","bocar","bom","bonito","branco","braço","cabelo","cabeça","café","cai","caiar","cair","cais","cal","caminhar","caminho","campar","campir","campo","cantado","cantar","cantaria","canto","cantável","carrar","carro","carta","cartar","casa","casar","caído","chega","chegada","chegado","chegar","cheirar","cheiro","chuva","chão","cidade","clara","claramente","claro","coisa","coisar","coma","comer","comes","comida","comido","como","compra","comprado","comprar","comprável","contar","conto","coração","corpo","corra","correr","correria","corrida","corrido","corta","cortado","cortar","corte","cortesmente","criança","cão","céu","dado","dar","dardar","de","dedo","deixa","deixado","deixar","demo","dentar","dente","dessar","dia","ditar","dito","dizer","doce","docemente","dois","dor","dormido","dormir","doçar","dê","em","encontrado","encontrar","encontro","encontrável","era","escrever","escrita","escrito","escritor","escurar","escuro","escuta","escutado","escutar","espaçar","espaço","espera","esperado","esperar","esperável","espírito","esse","estado","estar","este","estivar","estrada","estradar","estrado","estrar","estrela","estrelar","estudado","estudar","estudo","estável","fala","falado","falar","falir","falo","família","farar","fazer","feitar","feito","feliz","felizmente","festa","festar","filhar","filho","fim","flor","florar","florir","fogo","folha","folhar","fomo","fora","forte","fortemente","frase","friamente","frio","fruta","frutar","gatar","gato","gente","gostar","gosto","grande","grandemente","gritar","grito","haver","havido","história","homem","hora","ida","idear","ideia","ido","idos","ilha","ilhar","indo","ir","janela","janelar","jardim","jogar","jogo","lado","lago","lembrança","ler","lerdar","leste","letra","leu","levar","leve","levemente","li","lia","liar","lidar","lido","livrar","livro","longe","lugar","luz","luzir","madeira","madeirar","mar","marar","matar","medo","memória","menino","mesa","meu","montanha","mor","mora","morada","morado","moral","morar","morrer","morrido","morro","morte","morto","morável","mulher","mundo","mãe","mão","música","músico","nascer","nascido","negar","negramente","negro","noite","nome","nossa","nosso","novamente","novar","novo","nuvem","não","oh","olhada","olhado","olhal","olhar","olho","onda","ondar","ouvido","ouvir","pai","palavra","palavrar","papel","parede","parta","parte","partida","partido","partir","parto","passa","passada","passado","passal","passar","passe","passo","passável","pedra","peixar","peixe","pelar","pele","pensado","pensar","penso","pensável","pequeno","perto","pessoa","podar","poder","podido","poema","poesia","pomo","ponhar","pontar","ponto","porta","portar","porão","possar","posta","postar","posto","praia","preto","primeiramente","primeiro","profundamente","profundar","profundo","publicado","publicamente","publicar","publicável","pus","pássaro","pé","pôr","quando","que","queiro","quentar","quente","quer","querer","querido","ratar","rato","rer","rever","revestir","revista","revistar","revisto","ria","rido","rio","rir","riste","rostir","rosto","rua","ruidar","ruir","ruído","saber","sabiamente","sabidamente","sabido","sabor","saia","saio","sair","sal","sangue","saudade","saída","saído","se","secamente","secar","seco","sedar","sede","seja","sentar","sentido","sentir","ser","seriamente","serão","seu","sido","silêncio","soer","sol","som","sombra","sombrar","sonhar","sonho","sorriso","suar","são","tardar","tarde","tava","tempo","tender","ter","terminado","terminal","terminar","termo","terra","teu","texto","tido","toca","tocado","tocar","toco","tocável","toque","trabalhado","trabalhar","trabalho","trabalhável","tragar","trago","trazer","trazido","triste","tristemente","três","tão","vaziar","vazio","vedar","veiar","veio","velho","venda","vendar","vender","vendido","ventar","vento","ver","verdade","verde","vermelhar","vermelho","verão","vestir","vez","vezar","via","vida","vidar","vidrar","vidro","vinda","vindo","vinha","vir","vira","virar","vista","visto","vivamente","vivar","viver","vivi","vividamente","vivido","vivo","volta","voltado","voltar","vosso","voz","vão","vê","água","árvore","último"],"tags":["ADJ","ADP","ADV","AUX","CCONJ","DET","INTJ","NOUN","NUM","PRON","SCONJ","VERB"],"features":["Abbr=Yes","Abbr=Yes|Abbr=Yes|Mood=Ind|Number=Plur|Person=3|Tense=Pres|VerbForm=Fin","Abbr=Yes|Mood=Imp|Number=Plur|Person=1|VerbForm=Fin","Abbr=Yes|Mood=Ind|Number=Plur|Person=1|Tense=Pres|VerbForm=Fin","Abbr=Yes|Mood=Ind|Number=Plur|Person=3|Tense=Imp|VerbForm=Fin","Abbr=Yes|Mood=Ind|Number=Sing|Person=1|Tense=Pres|VerbForm=Fin","Abbr=Yes|Mood=Ind|Number=Sing|Person=3|Tense=Imp|VerbForm=Fin","Abbr=Yes|Mood=Ind|Number=Sing|Person=3|Tense=Pres|VerbForm=Fin","Abbr=Yes|Mood=Sub|Number=Plur|Person=1|Tense=Pres|VerbForm=Fin","Case=Acc|Person=3|PronType=Prs","Case=Dat|Person=3|PronType=Prs","Case=Nom|Person=3|PronType=Prs","Gender=Fem|NumType=Card","Gender=Fem|Number=Plur","Gender=Fem|Number=Plur|NumType=Ord","Gender=Fem|Number=Plur|Person=1|Poss=Yes|PronType=Prs","Gender=Fem|Number=Plur|Person=2|Poss=Yes|PronType=Prs","Gender=Fem|Number=Plur|Person=3|Poss=Yes|PronType=Prs","Gender=Fem|Number=Plur|PronType=Dem","Gender=Fem|Number=Plur|VerbForm=Part","Gender=Fem|Number=Sing","Gender=Fem|Number=Sing|NumType=Ord","Gender=Fem|Number=Sing|Person=1|Poss=Yes|PronType=Prs","Gender=Fem|Number=Sing|Person=2|Poss=Yes|PronType=Prs","Gender=Fem|Number=Sing|Person=3|Poss=Yes|PronType=Prs","Gender=Fem|Number=Sing|PronType=Dem","Gender=Fem|Number=Sing|PronType=Ind","Gender=Fem|Number=Sing|VerbForm=Part","Gender=Masc","Gender=Masc|NumType=Card","Gender=Masc|Number=Plur","Gender=Masc|Number=Plur|NumType=Ord","Gender=Masc|Number=Plur|Person=1|Poss=Yes|PronType=Prs","Gender=Masc|Number=Plur|Person=2|Poss=Yes|PronType=Prs","Gender=Masc|Number=Plur|Person=3|Poss=Yes|PronType=Prs","Gender=Masc|Number=Plur|PronType=Dem","Gender=Masc|Number=Plur|VerbForm=Part","Gender=Masc|Number=Sing","Gender=Masc|Number=Sing|NumType=Ord","Gender=Masc|Number=Sing|Person=1|Poss=Yes|PronType=Prs","Gender=Masc|Number=Sing|Person=2|Poss=Yes|PronType=Prs","Gender=Masc|Number=Sing|Person=3|Poss=Yes|PronType=Prs","Gender=Masc|Number=Sing|PronType=Dem","Gender=Masc|Number=Sing|PronType=Ind","Gender=Masc|Number=Sing|VerbForm=Part","Mood=Cnd|Number=Plur|Person=1|VerbForm=Fin","Mood=Cnd|Number=Plur|Person=2|VerbForm=Fin","Mood=Cnd|Number=Plur|Person=3|VerbForm=Fin","Mood=Cnd|Number=Sing|Person=1|VerbForm=Fin","Mood=Cnd|Number=Sing|Person=2|VerbForm=Fin","Mood=Cnd|Number=Sing|Person=3|VerbForm=Fin","Mood=Imp|Number=Plur|Person=1|VerbForm=Fin","Mood=Imp|Number=Plur|Person=2|VerbForm=Fin","Mood=Imp|Number=Plur|Person=3|VerbForm=Fin","Mood=Imp|Number=Sing|Person=2|VerbForm=Fin","Mood=Imp|Number=Sing|Person=3|VerbForm=Fin","Mood=Ind|Number=Plur|Person=1|Tense=Fut|VerbForm=Fin","Mood=Ind|Number=Plur|Person=1|Tense=Imp|VerbForm=Fin","Mood=Ind|Number=Plur|Person=1|Tense=Past|VerbForm=Fin","Mood=Ind|Number=Plur|Person=1|Tense=Pqp|VerbForm=Fin","Mood=Ind|Number=Plur|Person=1|Tense=Pres|VerbForm=Fin","Mood=Ind|Number=Plur|Person=2|Tense=Fut|VerbForm=Fin","Mood=Ind|Number=Plur|Person=2|Tense=Imp|VerbForm=Fin","Mood=Ind|Number=Plur|Person=2|Tense=Past|VerbForm=Fin","Mood=Ind|Number=Plur|Person=2|Tense=Pqp|VerbForm=Fin","Mood=Ind|Number=Plur|Person=2|Tense=Pres|VerbForm=Fin","Mood=Ind|Number=Plur|Person=3|Tense=Fut|VerbForm=Fin","Mood=Ind|Number=Plur|Person=3|Tense=Imp|VerbForm=Fin","Mood=Ind|Number=Plur|Person=3|Tense=Past|VerbForm=Fin","Mood=Ind|Number=Plur|Person=3|Tense=Pqp|VerbForm=Fin","Mood=Ind|Number=Plur|Person=3|Tense=Pres|VerbForm=Fin","Mood=Ind|Number=Sing|Person=1|Tense=Fut|VerbForm=Fin","Mood=Ind|Number=Sing|Person=1|Tense=Imp|VerbForm=Fin","Mood=Ind|Number=Sing|Person=1|Tense=Past|VerbForm=Fin","Mood=Ind|Number=Sing|Person=1|Tense=Pqp|VerbForm=Fin","Mood=Ind|Number=Sing|Person=1|Tense=Pres|VerbForm=Fin","Mood=Ind|Number=Sing|Person=2|Tense=Fut|VerbForm=Fin","Mood=Ind|Number=Sing|Person=2|Tense=Imp|VerbForm=Fin","Mood=Ind|Number=Sing|Person=2|Tense=Past|VerbForm=Fin","Mood=Ind|Number=Sing|Person=2|Tense=Pqp|VerbForm=Fin","Mood=Ind|Number=Sing|Person=2|Tense=Pres|VerbForm=Fin","Mood=Ind|Number=Sing|Person=3|Tense=Fut|VerbForm=Fin","Mood=Ind|Number=Sing|Person=3|Tense=Imp|VerbForm=Fin","Mood=Ind|Number=Sing|Person=3|Tense=Past|VerbForm=Fin","Mood=Ind|Number=Sing|Person=3|Tense=Pqp|VerbForm=Fin","Mood=Ind|Number=Sing|Person=3|Tense=Pres|VerbForm=Fin","Mood=Sub|Number=Plur|Person=1|Tense=Fut|VerbForm=Fin","Mood=Sub|Number=Plur|Person=1|Tense=Past|VerbForm=Fin","Mood=Sub|Number=Plur|Person=1|Tense=Pres|VerbForm=Fin","Mood=Sub|Number=Plur|Person=2|Tense=Fut|VerbForm=Fin","Mood=Sub|Number=Plur|Person=2|Tense=Past|VerbForm=Fin","Mood=Sub|Number=Plur|Person=2|Tense=Pres|VerbForm=Fin","Mood=Sub|Number=Plur|Person=3|Tense=Fut|VerbForm=Fin","Mood=Sub|Number=Plur|Person=3|Tense=Past|VerbForm=Fin","Mood=Sub|Number=Plur|Person=3|Tense=Pres|VerbForm=Fin","Mood=Sub|Number=Sing|Person=1|Tense=Fut|VerbForm=Fin","Mood=Sub|Number=Sing|Person=1|Tense=Past|VerbForm=Fin","Mood=Sub|Number=Sing|Person=1|Tense=Pres|VerbForm=Fin","Mood=Sub|Number=Sing|Person=2|Tense=Fut|VerbForm=Fin","Mood=Sub|Number=Sing|Person=2|Tense=Past|VerbForm=Fin","Mood=Sub|Number=Sing|Person=2|Tense=Pres|VerbForm=Fin","Mood=Sub|Number=Sing|Person=3|Tense=Fut|VerbForm=Fin","Mood=Sub|Number=Sing|Person=3|Tense=Past|VerbForm=Fin","Mood=Sub|Number=Sing|Person=3|Tense=Pres|VerbForm=Fin","NumType=Card","Number=Plur","Number=Plur|Person=1|VerbForm=Inf","Number=Plur|Person=2|VerbForm=Inf","Number=Plur|Person=3|VerbForm=Inf","Number=Plur|VerbForm=Part","Number=Sing","Number=Sing|Person=1|VerbForm=Inf","Number=Sing|Person=2|VerbForm=Inf","Number=Sing|Person=3|VerbForm=Inf","Number=Sing|VerbForm=Part","PronType=Ind","PronType=Int","PronType=Rel","VerbForm=Ger","VerbForm=Inf","_"],"entries":{"aberta":"[[0,2,0],[1,0,27],[1,7,20],[3,11,27]]","abertas":"[[1,0,19],[1,7,13],[3,11,19]]","aberto":"[[1,0,44],[1,7,37],[3,11,44]]","abertos":"[[1,0,36],[1,7,30],[3,11,36]]","abra":"[[3,11,55],[3,11,97],[3,11,103]]","abrais":"[[3,11,91]]","abram":"[[3,11,53],[3,11,94]]","abramos":"[[3,11,51],[3,11,88]]","abras":"[[3,11,100]]","abre":"[[3,11,54],[3,11,85]]","abrem":"[[3,11,70]]","abres":"[[3,11,80]]","abri":"[[3,11,52],[3,11,73]]","abria":"[[3,11,72],[3,11,82]]","abriam":"[[3,11,67]]","abrias":"[[3,11,77]]","abrimos":"[[3,11,58],[3,11,60]]","abrindo":"[[3,11,118]]","abrir":"[[3,7,37],[3,11,95],[3,11,101],[3,11,111],[3,11,113],[3,11,119]]","abrira":"[[3,11,74],[3,11,84]]","abriram":"[[3,11,68],[3,11,69]]","abriras":"[[3,11,79]]","abrirdes":"[[3,11,89],[3,11,107]]","abrirei":"[[3,11,71]]","abrireis":"[[3,11,61]]","abrirem":"[[3,11,92],[3,11,108]]","abriremos":"[[3,11,56]]","abrires":"[[3,11,98],[3,11,112]]","abriria":"[[3,11,48],[3,11,50]]","abririam":"[[3,11,47]]","abririas":"[[3,11,49]]","abrirmos":"[[3,11,86],[3,11,106]]","abrirá":"[[3,11,81]]","abrirás":"[[3,11,76]]","abrirão":"[[3,11,66]]","abriríamos":"[[3,11,45]]","abriríeis":"[[3,11,46]]","abris":"[[2,7,30],[3,11,65]]","abrisse":"[[3,11,96],[3,11,102]]","abrissem":"[[3,11,93]]","abrisses":"[[3,11,99]]","abriste":"[[3,11,78]]","abristes":"[[3,11,63]]","abriu":"[[3,11,83]]","abro":"[[3,11,75]]","abríamos":"[[3,11,57]]","abríeis":"[[3,11,62]]","abríramos":"[[3,11,59]]","abríreis":"[[3,11,64]]","abrísseis":"[[3,11,90]]","abríssemos":"[[3,11,87]]","ah":"[[5,6,120]]","ama":"[[7,11,54],[7,11,85],[11,7,20]]","amada":"[[6,0,27],[6,7,20],[7,11,27]]","amadas":"[[6,0,19],[6,7,13],[7,11,19]]","amado":"[[6,0,44],[6,7,37],[7,11,44]]","amados":"[[6,0,36],[6,7,30],[7,11,36]]","amai":"[[7,11,52]]","amais":"[[7,11,65]]","amam":"[[7,11,70]]","amamos":"[[7,11,58],[7,11,60]]","amando":"[[7,11,118]]","amar":"[[7,11,95],[7,11,101],[7,11,111],[7,11,113],[7,11,119]]","amara":"[[7,11,74],[7,11,84],[8,11,54],[8,11,85],[9,0,20]]","amaram":"[[7,11,68],[7,11,69],[8,11,70]]","amaras":"[[7,11,79],[8,11,80],[9,0,13]]","amardes":"[[7,11,89],[7,11,107]]","amarei":"[[7,11,71],[8,11,73]]","amareis":"[[7,11,61],[8,11,91]]","amarem":"[[7,11,92],[7,11,108],[8,11,53],[8,11,94]]","amaremos":"[[7,11,56],[8,11,51],[8,11,88]]","amares":"[[7,11,98],[7,11,112],[8,11,100]]","amaria":"[[7,11,48],[7,11,50]]","amariam":"[[7,11,47]]","amarias":"[[7,11,49]]","amarmos":"[[7,11,86],[7,11,106]]","amará":"[[7,11,81]]","amarás":"[[7,11,76]]","amarão":"[[7,11,66]]","amaríamos":"[[7,11,45]]","amaríeis":"[[7,11,46]]","amas":"[[7,11,80],[11,7,13]]","amasse":"[[7,11,96],[7,11,102],[10,11,55],[10,11,97],[10,11,103]]","amassem":"[[7,11,93],[10,11,53],[10,11,94]]","amasses":"[[7,11,99],[10,11,100]]","amaste":"[[7,11,78]]","amastes":"[[7,11,63]]","amava":"[[7,11,72],[7,11,82]]","amavam":"[[7,11,67]]","amavas":"[[7,11,77]]","ame":"[[7,11,55],[7,11,97],[7,11,103]]","amei":"[[7,11,73]]","ameis":"[[7,11,91]]","amem":"[[7,11,53],[7,11,94]]","amemos":"[[7,11,51],[7,11,88]]","ames":"[[7,11,100]]","amo":"[[7,11,75],[11,7,37]]","amor":"[[12,7,37]]","amores":"[[12,7,30],[13,11,100]]","amou":"[[7,11,83]]","amáramos":"[[7,11,59]]","amáreis":"[[7,11,64]]","amásseis":"[[7,11,90]]","amássemos":"[[7,11,87]]","amávamos":"[[7,11,57]]","amáveis":"[[7,11,62],[14,0,105]]","anda":"[[16,11,54],[16,11,85]]","andada":"[[15,0,27],[16,11,27]]","andadas":"[[15,0,19],[16,11,19]]","andado":"[[15,0,44],[16,11,44]]","andados":"[[15,0,36],[16,11,36]]","andai":"[[16,11,52]]","andais":"[[16,11,65]]","andam":"[[16,11,70]]","andamos":"[[16,11,58],[16,11,60]]","andando":"[[16,11,118]]","andar":"[[16,7,37],[16,11,95],[16,11,101],[16,11,111],[16,11,113],[16,11,119]]","andara":"[[16,11,74],[16,11,84]]","andaram":"[[16,11,68],[16,11,69]]","andaras":"[[16,11,79]]","andardes":"[[16,11,89],[16,11,107]]","andarei":"[[16,11,71]]","andareis":"[[16,11,61]]","andarem":"[[16,11,92],[16,11,108]]","andaremos":"[[16,11,56]]","andares":"[[16,7,30],[16,11,98],[16,11,112]]","andaria":"[[16,11,48],[16,11,50]]","andariam":"[[16,11,47]]","andarias":"[[16,11,49]]","andarmos":"[[16,11,86],[16,11,106]]","andará":"[[16,11,81]]","andarás":"[[16,11,76]]","andarão":"[[16,11,66]]","andaríamos":"[[16,11,45]]","andaríeis":"[[16,11,46]]","andas":"[[16,11,80]]","andasse":"[[16,11,96],[16,11,102]]","andassem":"[[16,11,93]]","andasses":"[[16,11,99]]","andaste":"[[16,11,78]]","andastes":"[[16,11,63]]","andava":"[[16,11,72],[16,11,82]]","andavam":"[[16,11,67]]","andavas":"[[16,11,77]]","ande":"[[16,11,55],[16,11,97],[16,11,103]]","andei":"[[16,11,73]]","andeis":"[[16,11,91]]","andem":"[[16,11,53],[16,11,94]]","andemos":"[[16,11,51],[16,11,88]]","andes":"[[16,11,100]]","ando":"[[16,11,75]]","andou":"[[16,11,83]]","andáramos":"[[16,11,59]]","andáreis":"[[16,11,64]]","andásseis":"[[16,11,90]]","andássemos":"[[16,11,87]]","andávamos":"[[16,11,57]]","andáveis":"[[16,11,62],[17,0,105]]","apartamento":"[[18,7,37]]","apartamentos":"[[18,7,30]]","aquela":"[[19,11,54],[19,11,85],[20,5,25],[20,7,20],[20,9,25]]","aquelas":"[[19,11,80],[20,5,18],[20,7,13],[20,9,18]]","aquele":"[[19,11,55],[19,11,97],[19,11,103],[20,5,42],[20,7,37],[20,9,42]]","aqueles":"[[19,11,100],[20,5,35],[20,7,30],[20,9,35]]","ar":"[[21,7,37]]","areia":"[[24,11,85],[25,0,120],[25,7,110]]","areias":"[[24,11,80],[25,7,105]]","ares":"[[21,7,30],[22,11,100],[23,7,30]]","assim":"[[26,2,120]]","azuis":"[[27,0,105],[27,7,105]]","azul":"[[27,0,110],[27,7,110]]","banco":"[[28,11,75],[29,7,37]]","bancos":"[[29,7,30]]","barco":"[[30,7,37]]","barcos":"[[30,7,30]]","beba":"[[31,11,55],[31,11,97],[31,11,103]]","bebais":"[[31,11,91]]","bebam":"[[31,11,53],[31,11,94]]","bebamos":"[[31,11,51],[31,11,88]]","bebas":"[[31,11,100]]","bebe":"[[31,11,54],[31,11,85]]","bebei":"[[31,11,52]]","bebeis":"[[31,11,65]]","bebem":"[[31,11,70]]","bebemos":"[[31,11,58],[31,11,60]]","bebendo":"[[31,11,118]]","beber":"[[31,11,95],[31,11,101],[31,11,111],[31,11,113],[31,11,119]]","bebera":"[[31,11,74],[31,11,84],[32,11,54],[32,11,85]]","beberam":"[[31,11,68],[31,11,69],[32,11,70]]","beberas":"[[31,11,79],[32,11,80]]","beberdes":"[[31,11,89],[31,11,107]]","beberei":"[[31,11,71],[32,11,73]]","bebereis":"[[31,11,61],[32,11,91]]","beberem":"[[31,11,92],[31,11,108],[32,11,53],[32,11,94]]","beberemos":"[[31,11,56],[32,11,51],[32,11,88]]","beberes":"[[31,11,98],[31,11,112],[32,11,100]]","beberia":"[[31,11,48],[31,11,50]]","beberiam":"[[31,11,47]]","beberias":"[[31,11,49]]","bebermos":"[[31,11,86],[31,11,106]]","beberá":"[[31,11,81]]","beberás":"[[31,11,76]]","beberão":"[[31,11,66]]","beberíamos":"[[31,11,45]]","beberíeis":"[[31,11,46]]","bebes":"[[31,11,80]]","bebesse":"[[31,11,96],[31,11,102]]","bebessem":"[[31,11,93]]","bebesses":"[[31,11,99]]","bebeste":"[[31,11,78]]","bebestes":"[[31,11,63]]","bebeu":"[[31,11,83]]","bebi":"[[31,11,73]]","bebia":"[[31,11,72],[31,11,82]]","bebiam":"[[31,11,67]]","bebias":"[[31,11,77]]","bebida":"[[31,11,27],[33,7,20],[34,0,27]]","bebidas":"[[31,11,19],[33,7,13],[34,0,19]]","bebido":"[[31,11,44],[34,0,44]]","bebidos":"[[31,11,36],[34,0,36]]","bebo":"[[31,11,75]]","bebêramos":"[[31,11,59]]","bebêreis":"[[31,11,64]]","bebêsseis":"[[31,11,90]]","bebêssemos":"[[31,11,87]]","bebíamos":"[[31,11,57]]","bebíeis":"[[31,11,62]]","bela":"[[35,2,0],[37,0,20],[37,7,20]]","belas":"[[36,7,13],[37,0,13],[37,7,13]]","belo":"[[37,0,37],[37,7,37]]","belos":"[[37,0,30],[37,7,30]]","boa":"[[40,0,20],[40,7,20]]","boas":"[[40,0,13],[40,7,13]]","boca":"[[38,7,20],[39,11,54],[39,11,85]]","bocas":"[[38,7,13],[39,11,80]]","bom":"[[40,0,37],[40,7,37]]","bonita":"[[41,0,20],[41,7,20]]","bonitas":"[[41,0,13],[41,7,13]]","bonito":"[[41,0,37],[41,7,37]]","bonitos":"[[41,0,30],[41,7,30]]","bons":"[[40,0,30],[40,7,30]]","branca":"[[42,0,20],[42,7,20]]","brancas":"[[42,0,13],[42,7,13]]","branco":"[[42,0,37],[42,7,37]]","brancos":"[[42,0,30],[42,7,30]]","braço":"[[43,7,37]]","braços":"[[43,7,30]]","bão":"[[40,0,37],[40,7,37]]","cabelo":"[[44,7,37]]","cabelos":"[[44,7,30]]","cabeça":"[[45,7,20]]","cabeças":"[[45,7,13]]","caem":"[[49,11,70]]","café":"[[46,7,37]]","cafés":"[[46,7,30]]","cai":"[[47,7,37],[49,11,54],[49,11,85]]","caia":"[[48,11,54],[48,11,85],[49,11,55],[49,11,97],[49,11,103]]","caiais":"[[48,11,65],[49,11,91]]","caiam":"[[48,11,70],[49,11,53],[49,11,94]]","caiamos":"[[48,11,58],[48,11,60],[49,11,51],[49,11,88]]","caias":"[[48,11,80],[49,11,100]]","caindo":"[[49,11,118]]","caio":"[[48,11,75],[49,11,75]]","cair":"[[49,7,37],[49,11,95],[49,11,101],[49,11,111],[49,11,113],[49,11,119]]","cairdes":"[[49,11,89],[49,11,107]]","cairei":"[[49,11,71]]","caireis":"[[49,11,61]]","cairemos":"[[49,11,56]]","caires":"[[49,7,30]]","cairia":"[[49,11,48],[49,11,50]]","cairiam":"[[49,11,47]]","cairias":"[[49,11,49]]","cairmos":"[[49,11,86],[49,11,106]]","cairá":"[[49,11,81]]","cairás":"[[49,11,76]]","cairão":"[[49,11,66]]","cairíamos":"[[49,11,45]]","cairíeis":"[[49,11,46]]","cais":"[[47,7,30],[49,11,80],[50,7,120],[51,7,120]]","caiu":"[[49,11,83]]","caminha":"[[52,11,54],[52,11,85],[53,7,20]]","caminhas":"[[52,11,80],[53,7,13]]","caminho":"[[52,11,75],[53,7,37]]","caminhos":"[[53,7,30]]","campo":"[[54,11,75],[55,11,75],[56,7,37]]","campos":"[[56,7,30]]","canta":"[[58,11,54],[58,11,85]]","cantada":"[[57,0,27],[58,11,27]]","cantadas":"[[57,0,19],[58,11,19]]","cantado":"[[57,0,44],[58,11,44]]","cantados":"[[57,0,36],[58,11,36]]","cantai":"[[58,11,52]]","cantais":"[[58,11,65]]","cantam":"[[58,11,70]]","cantamos":"[[58,11,58],[58,11,60]]","cantando":"[[58,11,118]]","cantar":"[[58,11,95],[58,11,101],[58,11,111],[58,11,113],[58,11,119]]","cantara":"[[58,11,74],[58,11,84]]","cantaram":"[[58,11,68],[58,11,69]]","cantaras":"[[58,11,79]]","cantardes":"[[58,11,89],[58,11,107]]","cantarei":"[[58,11,71]]","cantareis":"[[58,11,61]]","cantarem":"[[58,11,92],[58,11,108]]","cantaremos":"[[58,11,56]]","cantares":"[[58,11,98],[58,11,112]]","cantaria":"[[58,11,48],[58,11,50],[59,7,20]]","cantariam":"[[58,11,47]]","cantarias":"[[58,11,49],[59,7,13]]","cantarmos":"[[58,11,86],[58,11,106]]","cantará":"[[58,11,81]]","cantarás":"[[58,11,76]]","cantarão":"[[58,11,66]]","cantaríamos":"[[58,11,45]]","cantaríeis":"[[58,11,46]]","cantas":"[[58,11,80]]","cantasse":"[[58,11,96],[58,11,102]]","cantassem":"[[58,11,93]]","cantasses":"[[58,11,99]]","cantaste":"[[58,11,78]]","cantastes":"[[58,11,63]]","cantava":"[[58,11,72],[58,11,82]]","cantavam":"[[58,11,67]]","cantavas":"[[58,11,77]]","cante":"[[58,11,55],[58,11,97],[58,11,103]]","cantei":"[[58,11,73]]","canteis":"[[58,11,91]]","cantem":"[[58,11,53],[58,11,94]]","cantemos":"[[58,11,51],[58,11,88]]","cantes":"[[58,11,100]]","canto":"[[58,11,75],[60,7,37]]","cantos":"[[60,7,30]]","cantou":"[[58,11,83]]","cantáramos":"[[58,11,59]]","cantáreis":"[[58,11,64]]","cantásseis":"[[58,11,90]]","cantássemos":"[[58,11,87]]","cantávamos":"[[58,11,57]]","cantáveis":"[[58,11,62],[61,0,105]]","carro":"[[62,11,75],[63,7,37]]","carros":"[[63,7,30]]","carta":"[[64,7,20],[65,11,54],[65,11,85]]","cartas":"[[64,7,13],[65,11,80]]","casa":"[[66,7,20],[67,11,54],[67,11,85]]","casas":"[[66,7,13],[67,11,80]]","caí":"[[49,11,52],[49,11,73]]","caía":"[[49,11,72],[49,11,82]]","caíam":"[[49,11,67]]","caíamos":"[[49,11,57]]","caías":"[[49,11,77]]","caída":"[[49,11,27],[68,0,27],[68,7,20]]","caídas":"[[49,11,19],[68,0,19],[68,7,13]]","caído":"[[49,11,44],[68,0,44],[68,7,37]]","caídos":"[[49,11,36],[68,0,36],[68,7,30]]","caíeis":"[[49,11,62]]","caímos":"[[49,11,58],[49,11,60]]","caíra":"[[49,11,74],[49,11,84]]","caíram":"[[49,11,68],[49,11,69]]","caíramos":"[[49,11,59]]","caíras":"[[49,11,79]]","caíreis":"[[49,11,64]]","caírem":"[[49,11,92],[49,11,108]]","caíres":"[[49,11,98],[49,11,112]]","caís":"[[49,11,65]]","caísse":"[[49,11,96],[49,11,102]]","caísseis":"[[49,11,90]]","caíssem":"[[49,11,93]]","caíssemos":"[[49,11,87]]","caísses":"[[49,11,99]]","caíste":"[[49,11,78]]","caístes":"[[49,11,63]]","chega":"[[69,7,110],[72,11,54],[72,11,85]]","chegada":"[[70,7,20],[71,0,27],[72,11,27]]","chegadas":"[[70,7,13],[71,0,19],[72,11,19]]","chegado":"[[71,0,44],[72,11,44]]","chegados":"[[71,0,36],[72,11,36]]","chegai":"[[72,11,52]]","chegais":"[[72,11,65]]","chegam":"[[72,11,70]]","chegamos":"[[72,11,58],[72,11,60]]","chegando":"[[72,11,118]]","chegar":"[[72,11,95],[72,11,101],[72,11,111],[72,11,113],[72,11,119]]","chegara":"[[72,11,74],[72,11,84]]","chegaram":"[[72,11,68],[72,11,69]]","chegaras":"[[72,11,79]]","chegardes":"[[72,11,89],[72,11,107]]","chegarei":"[[72,11,71]]","chegareis":"[[72,11,61]]","chegarem":"[[72,11,92],[72,11,108]]","chegaremos":"[[72,11,56]]","chegares":"[[72,11,98],[72,11,112]]","chegaria":"[[72,11,48],[72,11,50]]","chegariam":"[[72,11,47]]","chegarias":"[[72,11,49]]","chegarmos":"[[72,11,86],[72,11,106]]","chegará":"[[72,11,81]]","chegarás":"[[72,11,76]]","chegarão":"[[72,11,66]]","chegaríamos":"[[72,11,45]]","chegaríeis":"[[72,11,46]]","chegas":"[[72,11,80]]","chegasse":"[[72,11,96],[72,11,102]]","chegassem":"[[72,11,93]]","chegasses":"[[72,11,99]]","chegaste":"[[72,11,78]]","chegastes":"[[72,11,63]]","chegava":"[[72,11,72],[72,11,82]]","chegavam":"[[72,11,67]]","chegavas":"[[72,11,77]]","chego":"[[72,11,75]]","chegou":"[[72,11,83]]","chegue":"[[72,11,55],[72,11,97],[72,11,103]]","cheguei":"[[72,11,73]]","chegueis":"[[72,11,91]]","cheguem":"[[72,11,53],[72,11,94]]","cheguemos":"[[72,11,51],[72,11,88]]","chegues":"[[72,11,100]]","chegáramos":"[[72,11,59]]","chegáreis":"[[72,11,64]]","chegásseis":"[[72,11,90]]","chegássemos":"[[72,11,87]]","chegávamos":"[[72,11,57]]","chegáveis":"[[72,11,62]]","cheiro":"[[73,11,75],[74,7,37]]","cheiros":"[[74,7,30]]","chuva":"[[75,7,20]]","chuvas":"[[75,7,13]]","chã":"[[76,0,20],[76,7,20]]","chão":"[[76,0,37],[76,7,37]]","chãos":"[[76,0,30],[76,7,30]]","chãs":"[[76,0,13],[76,7,13]]","cidade":"[[77,7,20]]","cidades":"[[77,7,13]]","clara":"[[78,7,20],[79,2,0],[80,0,20],[80,7,20]]","claras":"[[78,7,13],[80,0,13],[80,7,13]]","claro":"[[80,0,37],[80,2,120],[80,7,37]]","claros":"[[80,0,30],[80,7,30]]","coisa":"[[81,7,20],[82,11,54],[82,11,85]]","coisas":"[[81,7,13],[82,11,80]]","coma":"[[83,7,110],[84,11,55],[84,11,97],[84,11,103]]","comais":"[[84,11,91]]","comam":"[[84,11,53],[84,11,94]]","comamos":"[[84,11,51],[84,11,88]]","comas":"[[83,7,105],[84,11,100]]","come":"[[84,11,54],[84,11,85]]","comei":"[[84,11,52]]","comeis":"[[84,11,65]]","comem":"[[84,11,70]]","comemos":"[[84,11,58],[84,11,60]]","comendo":"[[84,11,118]]","comer":"[[84,11,95],[84,11,101],[84,11,111],[84,11,113],[84,11,119]]","comera":"[[84,11,74],[84,11,84]]","comeram":"[[84,11,68],[84,11,69]]","comeras":"[[84,11,79]]","comerdes":"[[84,11,89],[84,11,107]]","comerei":"[[84,11,71]]","comereis":"[[84,11,61]]","comerem":"[[84,11,92],[84,11,108]]","comeremos":"[[84,11,56]]","comeres":"[[84,11,98],[84,11,112]]","comeria":"[[84,11,48],[84,11,50]]","comeriam":"[[84,11,47]]","comerias":"[[84,11,49]]","comermos":"[[84,11,86],[84,11,106]]","comerá":"[[84,11,81]]","comerás":"[[84,11,76]]","comerão":"[[84,11,66]]","comeríamos":"[[84,11,45]]","comeríeis":"[[84,11,46]]","comes":"[[84,11,80],[85,7,30]]","comesse":"[[84,11,96],[84,11,102]]","comessem":"[[84,11,93]]","comesses":"[[84,11,99]]","comeste":"[[84,11,78]]","comestes":"[[84,11,63]]","comeu":"[[84,11,83]]","comi":"[[84,11,73]]","comia":"[[84,11,72],[84,11,82]]","comiam":"[[84,11,67]]","comias":"[[84,11,77]]","comida":"[[84,11,27],[86,7,20],[87,0,27]]","comidas":"[[84,11,19],[86,7,13],[87,0,19]]","comido":"[[84,11,44],[87,0,44]]","comidos":"[[84,11,36],[87,0,36]]","como":"[[84,11,75],[88,1,120],[88,2,120],[88,4,120],[88,10,120]]","compra":"[[89,7,20],[91,11,54],[91,11,85]]","comprada":"[[90,0,27],[91,11,27]]","compradas":"[[90,0,19],[91,11,19]]","comprado":"[[90,0,44],[91,11,44]]","comprados":"[[90,0,36],[91,11,36]]","comprai":"[[91,11,52]]","comprais":"[[91,11,65]]","compram":"[[91,11,70]]","compramos":"[[91,11,58],[91,11,60]]","comprando":"[[91,11,118]]","comprar":"[[91,11,95],[91,11,101],[91,11,111],[91,11,113],[91,11,119]]","comprara":"[[91,11,74],[91,11,84]]","compraram":"[[91,11,68],[91,11,69]]","compraras":"[[91,11,79]]","comprardes":"[[91,11,89],[91,11,107]]","comprarei":"[[91,11,71]]","comprareis":"[[91,11,61]]","comprarem":"[[91,11,92],[91,11,108]]","compraremos":"[[91,11,56]]","comprares":"[[91,11,98],[91,11,112]]","compraria":"[[91,11,48],[91,11,50]]","comprariam":"[[91,11,47]]","comprarias":"[[91,11,49]]","comprarmos":"[[91,11,86],[91,11,106]]","comprará":"[[91,11,81]]","comprarás":"[[91,11,76]]","comprarão":"[[91,11,66]]","compraríamos":"[[91,11,45]]","compraríeis":"[[91,11,46]]","compras":"[[89,7,13],[91,11,80]]","comprasse":"[[91,11,96],[91,11,102]]","comprassem":"[[91,11,93]]","comprasses":"[[91,11,99]]","compraste":"[[91,11,78]]","comprastes":"[[91,11,63]]","comprava":"[[91,11,72],[91,11,82]]","compravam":"[[91,11,67]]","compravas":"[[91,11,77]]","compre":"[[91,11,55],[91,11,97],[91,11,103]]","comprei":"[[91,11,73]]","compreis":"[[91,11,91]]","comprem":"[[91,11,53],[91,11,94]]","compremos":"[[91,11,51],[91,11,88]]","compres":"[[91,11,100]]","compro":"[[91,11,75]]","comprou":"[[91,11,83]]","compráramos":"[[91,11,59]]","compráreis":"[[91,11,64]]","comprásseis":"[[91,11,90]]","comprássemos":"[[91,11,87]]","comprávamos":"[[91,11,57]]","compráveis":"[[91,11,62],[92,0,105]]","comêramos":"[[84,11,59]]","comêreis":"[[84,11,64]]","comêsseis":"[[84,11,90]]","comêssemos":"[[84,11,87]]","comíamos":"[[84,11,57]]","comíeis":"[[84,11,62]]","conto":"[[93,11,75],[94,7,37]]","contos":"[[94,7,30]]","coração":"[[95,7,110]]","corações":"[[95,7,105]]","corpo":"[[96,7,37]]","corpos":"[[96,7,30]]","corra":"[[97,7,20],[98,11,55],[98,11,97],[98,11,103]]","corrais":"[[98,11,91]]","corram":"[[98,11,53],[98,11,94]]","corramos":"[[98,11,51],[98,11,88]]","corras":"[[97,7,13],[98,11,100]]","corre":"[[98,11,54],[98,11,85]]","correi":"[[98,11,52]]","correis":"[[98,11,65]]","correm":"[[98,11,70]]","corremos":"[[98,11,58],[98,11,60]]","correndo":"[[98,11,118]]","correr":"[[98,11,95],[98,11,101],[98,11,111],[98,11,113],[98,11,119]]","correra":"[[98,11,74],[98,11,84]]","correram":"[[98,11,68],[98,11,69]]","correras":"[[98,11,79]]","correrdes":"[[98,11,89],[98,11,107]]","correrei":"[[98,11,71]]","correreis":"[[98,11,61]]","correrem":"[[98,11,92],[98,11,108]]","correremos":"[[98,11,56]]","correres":"[[98,11,98],[98,11,112]]","correria":"[[98,11,48],[98,11,50],[99,7,20]]","correriam":"[[98,11,47]]","correrias":"[[98,11,49],[99,7,13]]","corrermos":"[[98,11,86],[98,11,106]]","correrá":"[[98,11,81]]","correrás":"[[98,11,76]]","correrão":"[[98,11,66]]","correríamos":"[[98,11,45]]","correríeis":"[[98,11,46]]","corres":"[[98,11,80]]","corresse":"[[98,11,96],[98,11,102]]","corressem":"[[98,11,93]]","corresses":"[[98,11,99]]","correste":"[[98,11,78]]","correstes":"[[98,11,63]]","correu":"[[98,11,83]]","corri":"[[98,11,73]]","corria":"[[98,11,72],[98,11,82]]","corriam":"[[98,11,67]]","corrias":"[[98,11,77]]","corrida":"[[98,11,27],[100,7,20],[101,0,27]]","corridas":"[[98,11,19],[100,7,13],[101,0,19]]","corrido":"[[98,11,44],[101,0,44]]","corridos":"[[98,11,36],[101,0,36]]","corro":"[[98,11,75]]","corrêramos":"[[98,11,59]]","corrêreis":"[[98,11,64]]","corrêsseis":"[[98,11,90]]","corrêssemos":"[[98,11,87]]","corríamos":"[[98,11,57]]","corríeis":"[[98,11,62]]","corta":"[[102,7,20],[104,11,54],[104,11,85]]","cortada":"[[103,0,27],[103,7,20],[104,11,27]]","cortadas":"[[103,0,19],[103,7,13],[104,11,19]]","cortado":"[[103,0,44],[103,7,37],[104,11,44]]","cortados":"[[103,0,36],[103,7,30],[104,11,36]]","cortai":"[[104,11,52]]","cortais":"[[104,11,65]]","cortam":"[[104,11,70]]","cortamos":"[[104,11,58],[104,11,60]]","cortando":"[[104,11,118]]","cortar":"[[104,11,95],[104,11,101],[104,11,111],[104,11,113],[104,11,119]]","cortara":"[[104,11,74],[104,11,84]]","cortaram":"[[104,11,68],[104,11,69]]","cortaras":"[[104,11,79]]","cortardes":"[[104,11,89],[104,11,107]]","cortarei":"[[104,11,71]]","cortareis":"[[104,11,61]]","cortarem":"[[104,11,92],[104,11,108]]","cortaremos":"[[104,11,56]]","cortares":"[[104,11,98],[104,11,112]]","cortaria":"[[104,11,48],[104,11,50]]","cortariam":"[[104,11,47]]","cortarias":"[[104,11,49]]","cortarmos":"[[104,11,86],[104,11,106]]","cortará":"[[104,11,81]]","cortarás":"[[104,11,76]]","cortarão":"[[104,11,66]]","cortaríamos":"[[104,11,45]]","cortaríeis":"[[104,11,46]]","cortas":"[[102,7,13],[104,11,80]]","cortasse":"[[104,11,96],[104,11,102]]","cortassem":"[[104,11,93]]","cortasses":"[[104,11,99]]","cortaste":"[[104,11,78]]","cortastes":"[[104,11,63]]","cortava":"[[104,11,72],[104,11,82]]","cortavam":"[[104,11,67]]","cortavas":"[[104,11,77]]","corte":"[[104,11,55],[104,11,97],[104,11,103],[105,7,20],[105,7,37]]","cortei":"[[104,11,73]]","corteis":"[[104,11,91]]","cortem":"[[104,11,53],[104,11,94]]","cortemos":"[[104,11,51],[104,11,88]]","cortes":"[[104,11,100],[105,7,13],[105,7,30],[106,2,0]]","corto":"[[104,11,75]]","cortou":"[[104,11,83]]","cortáramos":"[[104,11,59]]","cortáreis":"[[104,11,64]]","cortásseis":"[[104,11,90]]","cortássemos":"[[104,11,87]]","cortávamos":"[[104,11,57]]","cortáveis":"[[104,11,62]]","criança":"[[107,7,20]]","crianças":"[[107,7,13]]","cães":"[[108,0,30],[108,7,30]]","cão":"[[108,0,37],[108,7,37]]","céu":"[[109,7,37]]","céus":"[[109,7,30]]","dada":"[[110,0,27],[110,5,26],[110,7,20],[111,11,27]]","dadas":"[[110,0,19],[110,7,13],[111,11,19]]","dado":"[[110,0,44],[110,1,120],[110,5,43],[110,7,37],[111,11,44]]","dados":"[[110,0,36],[110,7,30],[111,11,36]]","dai":"[[111,11,52]]","dais":"[[111,11,65]]","damos":"[[111,11,60]]","dando":"[[111,11,118]]","dar":"[[111,11,111],[111,11,113],[111,11,119]]","dardes":"[[111,11,107],[112,11,100]]","darei":"[[111,11,71]]","dareis":"[[111,11,61]]","darem":"[[111,11,108]]","daremos":"[[111,11,56]]","dares":"[[111,11,112]]","daria":"[[111,11,48],[111,11,50]]","dariam":"[[111,11,47]]","darias":"[[111,11,49]]","darmos":"[[111,11,106]]","dará":"[[111,11,81]]","darás":"[[111,11,76]]","darão":"[[111,11,66]]","daríamos":"[[111,11,45]]","daríeis":"[[111,11,46]]","dava":"[[111,11,72],[111,11,82]]","davam":"[[111,11,67]]","davas":"[[111,11,77]]","de":"[[113,1,120]]","dedo":"[[114,7,37]]","dedos":"[[114,7,30]]","deem":"[[111,11,53],[111,11,94]]","dei":"[[111,11,73]]","deis":"[[111,11,52],[111,11,91]]","deixa":"[[115,7,20],[117,11,54],[117,11,85]]","deixada":"[[116,0,27],[117,11,27]]","deixadas":"[[116,0,19],[117,11,19]]","deixado":"[[116,0,44],[117,11,44]]","deixados":"[[116,0,36],[117,11,36]]","deixai":"[[117,11,52]]","deixais":"[[117,11,65]]","deixam":"[[117,11,70]]","deixamos":"[[117,11,58],[117,11,60]]","deixando":"[[117,11,118]]","deixar":"[[117,11,95],[117,11,101],[117,11,111],[117,11,113],[117,11,119]]","deixara":"[[117,11,74],[117,11,84]]","deixaram":"[[117,11,68],[117,11,69]]","deixaras":"[[117,11,79]]","deixardes":"[[117,11,89],[117,11,107]]","deixarei":"[[117,11,71]]","deixareis":"[[117,11,61]]","deixarem":"[[117,11,92],[117,11,108]]","deixaremos":"[[117,11,56]]","deixares":"[[117,11,98],[117,11,112]]","deixaria":"[[117,11,48],[117,11,50]]","deixariam":"[[117,11,47]]","deixarias":"[[117,11,49]]","deixarmos":"[[117,11,86],[117,11,106]]","deixará":"[[117,11,81]]","deixarás":"[[117,11,76]]","deixarão":"[[117,11,66]]","deixaríamos":"[[117,11,45]]","deixaríeis":"[[117,11,46]]","deixas":"[[115,7,13],[117,11,80]]","deixasse":"[[117,11,96],[117,11,102]]","deixassem":"[[117,11,93]]","deixasses":"[[117,11,99]]","deixaste":"[[117,11,78]]","deixastes":"[[117,11,63]]","deixava":"[[117,11,72],[117,11,82]]","deixavam":"[[117,11,67]]","deixavas":"[[117,11,77]]","deixe":"[[117,11,55],[117,11,97],[117,11,103]]","deixei":"[[117,11,73]]","deixeis":"[[117,11,91]]","deixem":"[[117,11,53],[117,11,94]]","deixemos":"[[117,11,51],[117,11,88]]","deixes":"[[117,11,100]]","deixo":"[[117,11,75]]","deixou":"[[117,11,83]]","deixáramos":"[[117,11,59]]","deixáreis":"[[117,11,64]]","deixásseis":"[[117,11,90]]","deixássemos":"[[117,11,87]]","deixávamos":"[[117,11,57]]","deixáveis":"[[117,11,62]]","demos":"[[111,11,51],[111,11,58],[111,11,88],[118,7,30]]","dente":"[[119,11,55],[119,11,97],[119,11,103],[120,7,37]]","dentes":"[[119,11,100],[120,7,30]]","der":"[[111,11,95],[111,11,101]]","dera":"[[111,11,74],[111,11,84]]","deram":"[[111,11,68],[111,11,69]]","deras":"[[111,11,79]]","derdes":"[[111,11,89]]","derem":"[[111,11,92]]","deres":"[[111,11,98]]","dermos":"[[111,11,86]]","desse":"[[111,11,96],[111,11,102],[121,11,55],[121,11,97],[121,11,103]]","dessem":"[[111,11,93],[121,11,53],[121,11,94]]","desses":"[[111,11,99],[121,11,100]]","deste":"[[111,11,78]]","destes":"[[111,11,63]]","deu":"[[111,11,83]]","dia":"[[122,7,37]]","dias":"[[122,7,30]]","diga":"[[125,11,55],[125,11,97],[125,11,103]]","digais":"[[125,11,52],[125,11,91]]","digam":"[[125,11,53],[125,11,94]]","digamos":"[[125,11,51],[125,11,88]]","digas":"[[125,11,54],[125,11,100]]","digo":"[[125,11,75]]","direi":"[[125,11,71]]","direis":"[[125,11,61]]","diremos":"[[125,11,56]]","diria":"[[125,11,48],[125,11,50]]","diriam":"[[125,11,47]]","dirias":"[[125,11,49]]","dirá":"[[125,11,81]]","dirás":"[[125,11,76]]","dirão":"[[125,11,66]]","diríamos":"[[125,11,45]]","diríeis":"[[125,11,46]]","disse":"[[125,11,73],[125,11,83]]","dissemos":"[[125,11,58]]","disser":"[[125,11,95],[125,11,101]]","dissera":"[[125,11,74],[125,11,84]]","disseram":"[[125,11,68],[125,11,69]]","disseras":"[[125,11,79]]","disserdes":"[[125,11,89]]","disserem":"[[125,11,92]]","disseres":"[[125,11,98]]","dissermos":"[[125,11,86]]","dissesse":"[[125,11,96],[125,11,102]]","dissessem":"[[125,11,93]]","dissesses":"[[125,11,99]]","disseste":"[[125,11,78]]","dissestes":"[[125,11,63]]","disséramos":"[[125,11,59]]","disséreis":"[[125,11,64]]","dissésseis":"[[125,11,90]]","disséssemos":"[[125,11,87]]","dita":"[[123,11,54],[123,11,85],[124,0,27],[124,7,20],[125,11,27]]","ditas":"[[123,11,80],[124,0,19],[124,7,13],[125,11,19]]","dito":"[[123,11,75],[124,0,44],[124,7,37],[125,11,44]]","ditos":"[[124,0,36],[124,7,30],[125,11,36]]","diz":"[[125,11,54],[125,11,85]]","dize":"[[125,11,54]]","dizei":"[[125,11,52]]","dizeis":"[[125,11,65]]","dizem":"[[125,11,70]]","dizemos":"[[125,11,60]]","dizendo":"[[125,11,118]]","dizer":"[[125,7,37],[125,11,111],[125,11,113],[125,11,119]]","dizerdes":"[[125,11,107]]","dizerem":"[[125,11,108]]","dizeres":"[[125,7,30],[125,11,112]]","dizermos":"[[125,11,106]]","dizes":"[[125,11,80]]","dizia":"[[125,11,72],[125,11,82]]","diziam":"[[125,11,67]]","dizias":"[[125,11,77]]","dizíamos":"[[125,11,57]]","dizíeis":"[[125,11,62]]","doce":"[[126,0,110],[126,7,37],[127,2,0],[132,11,55],[132,11,97],[132,11,103]]","doces":"[[126,0,105],[126,7,30],[132,11,100]]","dois":"[[128,7,28],[128,8,29]]","dor":"[[129,7,37]]","dores":"[[129,7,30]]","dorme":"[[131,11,54],[131,11,85]]","dormem":"[[131,11,70]]","dormes":"[[131,11,80]]","dormi":"[[131,11,52],[131,11,73]]","dormia":"[[131,11,72],[131,11,82]]","dormiam":"[[131,11,67]]","dormias":"[[131,11,77]]","dormida":"[[130,0,27],[131,11,27]]","dormidas":"[[130,0,19],[131,11,19]]","dormido":"[[130,0,44],[131,11,44]]","dormidos":"[[130,0,36],[131,11,36]]","dormimos":"[[131,11,58],[131,11,60]]","dormindo":"[[131,11,118]]","dormir":"[[131,11,95],[131,11,101],[131,11,111],[131,11,113],[131,11,119]]","dormira":"[[131,11,74],[131,11,84]]","dormiram":"[[131,11,68],[131,11,69]]","dormiras":"[[131,11,79]]","dormirdes":"[[131,11,89],[131,11,107]]","dormirei":"[[131,11,71]]","dormireis":"[[131,11,61]]","dormirem":"[[131,11,92],[131,11,108]]","dormiremos":"[[131,11,56]]","dormires":"[[131,11,98],[131,11,112]]","dormiria":"[[131,11,48],[131,11,50]]","dormiriam":"[[131,11,47]]","dormirias":"[[131,11,49]]","dormirmos":"[[131,11,86],[131,11,106]]","dormirá":"[[131,11,81]]","dormirás":"[[131,11,76]]","dormirão":"[[131,11,66]]","dormiríamos":"[[131,11,45]]","dormiríeis":"[[131,11,46]]","dormis":"[[131,11,65]]","dormisse":"[[131,11,96],[131,11,102]]","dormissem":"[[131,11,93]]","dormisses":"[[131,11,99]]","dormiste":"[[131,11,78]]","dormistes":"[[131,11,63]]","dormiu":"[[131,11,83]]","dormíamos":"[[131,11,57]]","dormíeis":"[[131,11,62]]","dormíramos":"[[131,11,59]]","dormíreis":"[[131,11,64]]","dormísseis":"[[131,11,90]]","dormíssemos":"[[131,11,87]]","dou":"[[111,11,75]]","duas":"[[128,8,12]]","durma":"[[131,11,55],[131,11,97],[131,11,103]]","durmais":"[[131,11,91]]","durmam":"[[131,11,53],[131,11,94]]","durmamos":"[[131,11,51],[131,11,88]]","durmas":"[[131,11,100]]","durmo":"[[131,11,75]]","dá":"[[111,11,54],[111,11,85]]","dás":"[[111,11,80]]","dávamos":"[[111,11,57]]","dáveis":"[[111,11,62]]","dão":"[[111,11,70]]","déramos":"[[111,11,59]]","déreis":"[[111,11,64]]","désseis":"[[111,11,90]]","déssemos":"[[111,11,87]]","dê":"[[111,11,55],[111,11,97],[111,11,103],[133,7,37]]","dês":"[[111,11,54],[111,11,100],[133,7,30]]","em":"[[134,1,120]]","encontra":"[[136,11,54],[136,11,85]]","encontrada":"[[135,0,27],[136,11,27]]","encontradas":"[[135,0,19],[136,11,19]]","encontrado":"[[135,0,44],[136,11,44]]","encontrados":"[[135,0,36],[136,11,36]]","encontrai":"[[136,11,52]]","encontrais":"[[136,11,65]]","encontram":"[[136,11,70]]","encontramos":"[[136,11,58],[136,11,60]]","encontrando":"[[136,11,118]]","encontrar":"[[136,11,95],[136,11,101],[136,11,111],[136,11,113],[136,11,119]]","encontrara":"[[136,11,74],[136,11,84]]","encontraram":"[[136,11,68],[136,11,69]]","encontraras":"[[136,11,79]]","encontrardes":"[[136,11,89],[136,11,107]]","encontrarei":"[[136,11,71]]","encontrareis":"[[136,11,61]]","encontrarem":"[[136,11,92],[136,11,108]]","encontraremos":"[[136,11,56]]","encontrares":"[[136,11,98],[136,11,112]]","encontraria":"[[136,11,48],[136,11,50]]","encontrariam":"[[136,11,47]]","encontrarias":"[[136,11,49]]","encontrarmos":"[[136,11,86],[136,11,106]]","encontrará":"[[136,11,81]]","encontrarás":"[[136,11,76]]","encontrarão":"[[136,11,66]]","encontraríamos":"[[136,11,45]]","encontraríeis":"[[136,11,46]]","encontras":"[[136,11,80]]","encontrasse":"[[136,11,96],[136,11,102]]","encontrassem":"[[136,11,93]]","encontrasses":"[[136,11,99]]","encontraste":"[[136,11,78]]","encontrastes":"[[136,11,63]]","encontrava":"[[136,11,72],[136,11,82]]","encontravam":"[[136,11,67]]","encontravas":"[[136,11,77]]","encontre":"[[136,11,55],[136,11,97],[136,11,103]]","encontrei":"[[136,11,73]]","encontreis":"[[136,11,91]]","encontrem":"[[136,11,53],[136,11,94]]","encontremos":"[[136,11,51],[136,11,88]]","encontres":"[[136,11,100]]","encontro":"[[136,11,75],[137,7,37]]","encontrou":"[[136,11,83]]","encontráramos":"[[136,11,59]]","encontráreis":"[[136,11,64]]","encontrásseis":"[[136,11,90]]","encontrássemos":"[[136,11,87]]","encontrávamos":"[[136,11,57]]","encontráveis":"[[136,11,62],[138,0,105]]","era":"[[139,7,20],[418,3,72],[418,3,82],[418,11,72],[418,11,82]]","eram":"[[418,3,67],[418,11,67]]","eras":"[[139,7,13],[418,3,77],[418,11,77]]","escreva":"[[140,11,55],[140,11,97],[140,11,103]]","escrevais":"[[140,11,91]]","escrevam":"[[140,11,53],[140,11,94]]","escrevamos":"[[140,11,51],[140,11,88]]","escrevas":"[[140,11,100]]","escreve":"[[140,11,54],[140,11,85]]","escrevei":"[[140,11,52]]","escreveis":"[[140,11,65]]","escrevem":"[[140,11,70]]","escrevemos":"[[140,11,58],[140,11,60]]","escrevendo":"[[140,11,118]]","escrever":"[[140,11,95],[140,11,101],[140,11,111],[140,11,113],[140,11,119]]","escrevera":"[[140,11,74],[140,11,84]]","escreveram":"[[140,11,68],[140,11,69]]","escreveras":"[[140,11,79]]","escreverdes":"[[140,11,89],[140,11,107]]","escreverei":"[[140,11,71]]","escrevereis":"[[140,11,61]]","escreverem":"[[140,11,92],[140,11,108]]","escreveremos":"[[140,11,56]]","escreveres":"[[140,11,98],[140,11,112]]","escreveria":"[[140,11,48],[140,11,50]]","escreveriam":"[[140,11,47]]","escreverias":"[[140,11,49]]","escrevermos":"[[140,11,86],[140,11,106]]","escreverá":"[[140,11,81]]","escreverás":"[[140,11,76]]","escreverão":"[[140,11,66]]","escreveríamos":"[[140,11,45]]","escreveríeis":"[[140,11,46]]","escreves":"[[140,11,80]]","escrevesse":"[[140,11,96],[140,11,102]]","escrevessem":"[[140,11,93]]","escrevesses":"[[140,11,99]]","escreveste":"[[140,11,78]]","escrevestes":"[[140,11,63]]","escreveu":"[[140,11,83]]","escrevi":"[[140,11,73]]","escrevia":"[[140,11,72],[140,11,82]]","escreviam":"[[140,11,67]]","escrevias":"[[140,11,77]]","escrevo":"[[140,11,75]]","escrevêramos":"[[140,11,59]]","escrevêreis":"[[140,11,64]]","escrevêsseis":"[[140,11,90]]","escrevêssemos":"[[140,11,87]]","escrevíamos":"[[140,11,57]]","escrevíeis":"[[140,11,62]]","escrita":"[[140,11,27],[141,7,20],[142,0,27]]","escritas":"[[140,11,19],[141,7,13],[142,0,19]]","escrito":"[[140,11,44],[142,0,44],[142,7,37]]","escritor":"[[143,7,37]]","escritora":"[[143,7,20]]","escritoras":"[[143,7,13]]","escritores":"[[143,7,30]]","escritos":"[[140,11,36],[142,0,36],[142,7,30]]","escura":"[[144,11,54],[144,11,85],[145,0,20],[145,7,20]]","escuras":"[[144,11,80],[145,0,13],[145,7,13]]","escuro":"[[144,11,75],[145,0,37],[145,7,37]]","escuros":"[[145,0,30],[145,7,30]]","escuta":"[[146,7,110],[148,11,54],[148,11,85]]","escutada":"[[147,0,27],[148,11,27]]","escutadas":"[[147,0,19],[148,11,19]]","escutado":"[[147,0,44],[148,11,44]]","escutados":"[[147,0,36],[148,11,36]]","escutai":"[[148,11,52]]","escutais":"[[148,11,65]]","escutam":"[[148,11,70]]","escutamos":"[[148,11,58],[148,11,60]]","escutando":"[[148,11,118]]","escutar":"[[148,11,95],[148,11,101],[148,11,111],[148,11,113],[148,11,119]]","escutara":"[[148,11,74],[148,11,84]]","escutaram":"[[148,11,68],[148,11,69]]","escutaras":"[[148,11,79]]","escutardes":"[[148,11,89],[148,11,107]]","escutarei":"[[148,11,71]]","escutareis":"[[148,11,61]]","escutarem":"[[148,11,92],[148,11,108]]","escutaremos":"[[148,11,56]]","escutares":"[[148,11,98],[148,11,112]]","escutaria":"[[148,11,48],[148,11,50]]","escutariam":"[[148,11,47]]","escutarias":"[[148,11,49]]","escutarmos":"[[148,11,86],[148,11,106]]","escutará":"[[148,11,81]]","escutarás":"[[148,11,76]]","escutarão":"[[148,11,66]]","escutaríamos":"[[148,11,45]]","escutaríeis":"[[148,11,46]]","escutas":"[[146,7,13],[148,11,80]]","escutasse":"[[148,11,96],[148,11,102]]","escutassem":"[[148,11,93]]","escutasses":"[[148,11,99]]","escutaste":"[[148,11,78]]","escutastes":"[[148,11,63]]","escutava":"[[148,11,72],[148,11,82]]","escutavam":"[[148,11,67]]","escutavas":"[[148,11,77]]","escute":"[[148,11,55],[148,11,97],[148,11,103]]","escutei":"[[148,11,73]]","escuteis":"[[148,11,91]]","escutem":"[[148,11,53],[148,11,94]]","escutemos":"[[148,11,51],[148,11,88]]","escutes":"[[148,11,100]]","escuto":"[[148,11,75]]","escutou":"[[148,11,83]]","escutáramos":"[[148,11,59]]","escutáreis":"[[148,11,64]]","escutásseis":"[[148,11,90]]","escutássemos":"[[148,11,87]]","escutávamos":"[[148,11,57]]","escutáveis":"[[148,11,62]]","espaço":"[[149,11,75],[150,7,37]]","espaços":"[[150,7,30]]","espera":"[[151,7,20],[153,11,54],[153,11,85]]","esperada":"[[152,0,27],[153,11,27]]","esperadas":"[[152,0,19],[153,11,19]]","esperado":"[[152,0,44],[153,11,44]]","esperados":"[[152,0,36],[153,11,36]]","esperai":"[[153,11,52]]","esperais":"[[153,11,65]]","esperam":"[[153,11,70]]","esperamos":"[[153,11,58],[153,11,60]]","esperando":"[[153,11,118]]","esperar":"[[153,11,95],[153,11,101],[153,11,111],[153,11,113],[153,11,119]]","esperara":"[[153,11,74],[153,11,84]]","esperaram":"[[153,11,68],[153,11,69]]","esperaras":"[[153,11,79]]","esperardes":"[[153,11,89],[153,11,107]]","esperarei":"[[153,11,71]]","esperareis":"[[153,11,61]]","esperarem":"[[153,11,92],[153,11,108]]","esperaremos":"[[153,11,56]]","esperares":"[[153,11,98],[153,11,112]]","esperaria":"[[153,11,48],[153,11,50]]","esperariam":"[[153,11,47]]","esperarias":"[[153,11,49]]","esperarmos":"[[153,11,86],[153,11,106]]","esperará":"[[153,11,81]]","esperarás":"[[153,11,76]]","esperarão":"[[153,11,66]]","esperaríamos":"[[153,11,45]]","esperaríeis":"[[153,11,46]]","esperas":"[[151,7,13],[153,11,80]]","esperasse":"[[153,11,96],[153,11,102]]","esperassem":"[[153,11,93]]","esperasses":"[[153,11,99]]","esperaste":"[[153,11,78]]","esperastes":"[[153,11,63]]","esperava":"[[153,11,72],[153,11,82]]","esperavam":"[[153,11,67]]","esperavas":"[[153,11,77]]","espere":"[[153,11,55],[153,11,97],[153,11,103]]","esperei":"[[153,11,73]]","espereis":"[[153,11,91]]","esperem":"[[153,11,53],[153,11,94]]","esperemos":"[[153,11,51],[153,11,88]]","esperes":"[[153,11,100]]","espero":"[[153,11,75]]","esperou":"[[153,11,83]]","esperáramos":"[[153,11,59]]","esperáreis":"[[153,11,64]]","esperásseis":"[[153,11,90]]","esperássemos":"[[153,11,87]]","esperávamos":"[[153,11,57]]","esperáveis":"[[153,11,62],[154,0,105]]","espírito":"[[155,7,37]]","espíritos":"[[155,7,30]]","essa":"[[156,5,25],[156,9,25]]","essas":"[[156,5,18],[156,9,18]]","esse":"[[156,5,42],[156,7,37],[156,9,42]]","esses":"[[156,5,35],[156,7,30],[156,9,35]]","esta":"[[159,5,25],[159,9,25]]","estada":"[[157,0,27],[158,3,27]]","estadas":"[[157,0,19],[158,3,19]]","estado":"[[157,0,44],[157,7,37],[158,3,44]]","estados":"[[157,0,36],[157,7,30],[158,3,36]]","estai":"[[158,3,52]]","estais":"[[158,3,65]]","estamos":"[[158,3,60]]","estando":"[[158,3,118]]","estar":"[[158,3,111],[158,3,113],[158,3,119]]","estardes":"[[158,3,107]]","estarei":"[[158,3,71]]","estareis":"[[158,3,61]]","estarem":"[[158,3,108]]","estaremos":"[[158,3,56]]","estares":"[[158,3,112]]","estaria":"[[158,3,48],[158,3,50]]","estariam":"[[158,3,47]]","estarias":"[[158,3,49]]","estarmos":"[[158,3,106]]","estará":"[[158,3,81]]","estarás":"[[158,3,76]]","estarão":"[[158,3,66]]","estaríamos":"[[158,3,45]]","estaríeis":"[[158,3,46]]","estas":"[[159,5,18],[159,9,18]]","estava":"[[158,3,72],[158,3,82]]","estavam":"[[158,3,67]]","estavas":"[[158,3,77]]","este":"[[159,0,110],[159,5,42],[159,7,110],[159,9,42]]","esteja":"[[158,3,55],[158,3,97],[158,3,103]]","estejais":"[[158,3,91]]","estejam":"[[158,3,53],[158,3,94]]","estejamos":"[[158,3,51],[158,3,88]]","estejas":"[[158,3,100]]","estes":"[[159,0,105],[159,5,35],[159,7,105],[159,9,35]]","esteve":"[[158,3,83]]","estive":"[[158,3,73],[160,11,55],[160,11,97],[160,11,103]]","estivemos":"[[158,3,58],[160,11,51],[160,11,88]]","estiver":"[[158,3,95],[158,3,101]]","estivera":"[[158,3,74],[158,3,84]]","estiveram":"[[158,3,68],[158,3,69]]","estiveras":"[[158,3,79]]","estiverdes":"[[158,3,89]]","estiverem":"[[158,3,92]]","estiveres":"[[158,3,98]]","estivermos":"[[158,3,86]]","estivesse":"[[158,3,96],[158,3,102]]","estivessem":"[[158,3,93]]","estivesses":"[[158,3,99]]","estiveste":"[[158,3,78]]","estivestes":"[[158,3,63]]","estivéramos":"[[158,3,59]]","estivéreis":"[[158,3,64]]","estivésseis":"[[158,3,90]]","estivéssemos":"[[158,3,87]]","estou":"[[158,3,75]]","estrada":"[[161,7,20],[162,11,54],[162,11,85],[163,0,27],[164,11,27]]","estradas":"[[161,7,13],[162,11,80],[163,0,19],[164,11,19]]","estrela":"[[165,0,20],[165,7,20],[166,11,54],[166,11,85]]","estrelas":"[[165,0,13],[165,7,13],[166,11,80]]","estuda":"[[168,11,54],[168,11,85]]","estudada":"[[167,0,27],[168,11,27]]","estudadas":"[[167,0,19],[168,11,19]]","estudado":"[[167,0,44],[168,11,44]]","estudados":"[[167,0,36],[168,11,36]]","estudai":"[[168,11,52]]","estudais":"[[168,11,65]]","estudam":"[[168,11,70]]","estudamos":"[[168,11,58],[168,11,60]]","estudando":"[[168,11,118]]","estudar":"[[168,11,95],[168,11,101],[168,11,111],[168,11,113],[168,11,119]]","estudara":"[[168,11,74],[168,11,84]]","estudaram":"[[168,11,68],[168,11,69]]","estudaras":"[[168,11,79]]","estudardes":"[[168,11,89],[168,11,107]]","estudarei":"[[168,11,71]]","estudareis":"[[168,11,61]]","estudarem":"[[168,11,92],[168,11,108]]","estudaremos":"[[168,11,56]]","estudares":"[[168,11,98],[168,11,112]]","estudaria":"[[168,11,48],[168,11,50]]","estudariam":"[[168,11,47]]","estudarias":"[[168,11,49]]","estudarmos":"[[168,11,86],[168,11,106]]","estudará":"[[168,11,81]]","estudarás":"[[168,11,76]]","estudarão":"[[168,11,66]]","estudaríamos":"[[168,11,45]]","estudaríeis":"[[168,11,46]]","estudas":"[[168,11,80]]","estudasse":"[[168,11,96],[168,11,102]]","estudassem":"[[168,11,93]]","estudasses":"[[168,11,99]]","estudaste":"[[168,11,78]]","estudastes":"[[168,11,63]]","estudava":"[[168,11,72],[168,11,82]]","estudavam":"[[168,11,67]]","estudavas":"[[168,11,77]]","estude":"[[168,11,55],[168,11,97],[168,11,103]]","estudei":"[[168,11,73]]","estudeis":"[[168,11,91]]","estudem":"[[168,11,53],[168,11,94]]","estudemos":"[[168,11,51],[168,11,88]]","estudes":"[[168,11,100]]","estudo":"[[168,11,75],[169,7,37]]","estudou":"[[168,11,83]]","estudáramos":"[[168,11,59]]","estudáreis":"[[168,11,64]]","estudásseis":"[[168,11,90]]","estudássemos":"[[168,11,87]]","estudávamos":"[[168,11,57]]","estudáveis":"[[168,11,62]]","está":"[[158,3,54],[158,3,85]]","estás":"[[158,3,80]]","estávamos":"[[158,3,57]]","estáveis":"[[158,3,62],[170,0,105]]","estão":"[[158,3,70]]","fala":"[[171,7,20],[173,11,54],[173,11,85],[174,11,55],[174,11,97],[174,11,103]]","falada":"[[172,0,27],[172,7,20],[173,11,27]]","faladas":"[[172,0,19],[172,7,13],[173,11,19]]","falado":"[[172,0,44],[172,7,37],[173,11,44]]","falados":"[[172,0,36],[172,7,30],[173,11,36]]","falai":"[[173,11,52]]","falais":"[[173,11,65],[174,11,91]]","falam":"[[173,11,70],[174,11,53],[174,11,94]]","falamos":"[[173,11,58],[173,11,60],[174,11,51],[174,11,88]]","falando":"[[173,11,118]]","falar":"[[173,7,37],[173,11,95],[173,11,101],[173,11,111],[173,11,113],[173,11,119]]","falara":"[[173,11,74],[173,11,84]]","falaram":"[[173,11,68],[173,11,69]]","falaras":"[[173,11,79]]","falardes":"[[173,11,89],[173,11,107]]","falarei":"[[173,11,71]]","falareis":"[[173,11,61]]","falarem":"[[173,11,92],[173,11,108]]","falaremos":"[[173,11,56]]","falares":"[[173,11,98],[173,11,112]]","falaria":"[[173,11,48],[173,11,50]]","falariam":"[[173,11,47]]","falarias":"[[173,11,49]]","falarmos":"[[173,11,86],[173,11,106]]","falará":"[[173,11,81]]","falarás":"[[173,11,76]]","falarão":"[[173,11,66]]","falaríamos":"[[173,11,45]]","falaríeis":"[[173,11,46]]","falas":"[[171,7,13],[173,11,80],[174,11,100]]","falasse":"[[173,11,96],[173,11,102]]","falassem":"[[173,11,93]]","falasses":"[[173,11,99]]","falaste":"[[173,11,78]]","falastes":"[[173,11,63]]","falava":"[[173,11,72],[173,11,82]]","falavam":"[[173,11,67]]","falavas":"[[173,11,77]]","fale":"[[173,11,55],[173,11,97],[173,11,103],[174,11,54],[174,11,85]]","falei":"[[173,11,73]]","faleis":"[[173,11,91]]","falem":"[[173,11,53],[173,11,94],[174,11,70]]","falemos":"[[173,11,51],[173,11,88]]","fales":"[[173,11,100],[174,11,80]]","falo":"[[173,11,75],[174,11,75],[175,7,37]]","falou":"[[173,11,83]]","faláramos":"[[173,11,59]]","faláreis":"[[173,11,64]]","falásseis":"[[173,11,90]]","falássemos":"[[173,11,87]]","falávamos":"[[173,11,57]]","faláveis":"[[173,11,62]]","família":"[[176,7,20]]","famílias":"[[176,7,13]]","farei":"[[177,11,73],[178,11,71]]","fareis":"[[177,11,91],[178,11,61]]","faremos":"[[177,11,51],[177,11,88],[178,11,56]]","faria":"[[178,11,48],[178,11,50]]","fariam":"[[178,11,47]]","farias":"[[178,11,49]]","fará":"[[178,11,81]]","farás":"[[178,11,76]]","farão":"[[178,11,66]]","faríamos":"[[178,11,45]]","faríeis":"[[178,11,46]]","faz":"[[178,11,54],[178,11,85]]","faze":"[[178,11,54]]","fazei":"[[178,11,52]]","fazeis":"[[178,11,65]]","fazem":"[[178,11,70]]","fazemos":"[[178,11,60]]","fazendo":"[[178,11,118]]","fazer":"[[178,11,111],[178,11,113],[178,11,119]]","fazerdes":"[[178,11,107]]","fazerem":"[[178,11,108]]","fazeres":"[[178,11,112]]","fazermos":"[[178,11,106]]","fazes":"[[178,11,80]]","fazia":"[[178,11,72],[178,11,82]]","faziam":"[[178,11,67]]","fazias":"[[178,11,77]]","fazíamos":"[[178,11,57]]","fazíeis":"[[178,11,62]]","faça":"[[178,11,55],[178,11,97],[178,11,103]]","façais":"[[178,11,52],[178,11,91]]","façam":"[[178,11,53],[178,11,94]]","façamos":"[[178,11,51],[178,11,88]]","faças":"[[178,11,54],[178,11,100]]","faço":"[[178,11,75]]","feita":"[[178,11,27],[179,11,54],[179,11,85],[180,0,27],[180,7,20]]","feitas":"[[178,11,19],[179,11,80],[180,0,19],[180,7,13]]","feito":"[[178,11,44],[179,11,75],[180,0,44],[180,7,37]]","feitos":"[[178,11,36],[180,0,36],[180,7,30]]","feliz":"[[181,0,110],[182,2,0]]","felizes":"[[181,0,105]]","festa":"[[183,7,20],[184,11,54],[184,11,85]]","festas":"[[183,7,13],[184,11,80]]","fez":"[[178,11,83]]","filha":"[[185,11,54],[185,11,85],[186,0,20],[186,7,20]]","filhas":"[[185,11,80],[186,0,13],[186,7,13]]","filho":"[[185,11,75],[186,0,37],[186,7,37]]","filhos":"[[186,0,30],[186,7,30]]","fim":"[[187,7,37]]","fins":"[[187,7,30]]","fiz":"[[178,11,73]]","fizemos":"[[178,11,58]]","fizer":"[[178,11,95],[178,11,101]]","fizera":"[[178,11,74],[178,11,84]]","fizeram":"[[178,11,68],[178,11,69]]","fizeras":"[[178,11,79]]","fizerdes":"[[178,11,89]]","fizerem":"[[178,11,92]]","fizeres":"[[178,11,98]]","fizermos":"[[178,11,86]]","fizesse":"[[178,11,96],[178,11,102]]","fizessem":"[[178,11,93]]","fizesses":"[[178,11,99]]","fizeste":"[[178,11,78]]","fizestes":"[[178,11,63]]","fizéramos":"[[178,11,59]]","fizéreis":"[[178,11,64]]","fizésseis":"[[178,11,90]]","fizéssemos":"[[178,11,87]]","flor":"[[188,7,20]]","flores":"[[188,7,13],[189,11,100],[190,11,80]]","fogo":"[[191,7,37]]","fogos":"[[191,7,30]]","foi":"[[225,3,83],[225,11,83],[418,3,83],[418,11,83]]","folha":"[[192,7,20],[193,11,54],[193,11,85]]","folhas":"[[192,7,13],[193,11,80]]","fomos":"[[194,7,30],[225,3,58],[225,11,58],[418,3,58],[418,11,58]]","for":"[[225,3,95],[225,3,101],[225,11,95],[225,11,101],[418,3,95],[418,3,101],[418,11,95],[418,11,101]]","fora":"[[195,1,120],[195,2,120],[195,7,37],[225,3,74],[225,3,84],[225,11,74],[225,11,84],[418,3,74],[418,3,84],[418,11,74],[418,11,84]]","foram":"[[225,3,68],[225,3,69],[225,11,68],[225,11,69],[418,3,68],[418,3,69],[418,11,68],[418,11,69]]","foras":"[[195,7,30],[225,3,79],[225,11,79],[418,3,79],[418,11,79]]","fordes":"[[225,3,89],[225,11,89],[418,3,89],[418,11,89]]","forem":"[[225,3,92],[225,11,92],[418,3,92],[418,11,92]]","fores":"[[225,3,98],[225,11,98],[418,3,98],[418,11,98]]","formos":"[[225,3,86],[225,11,86],[418,3,86],[418,11,86]]","forte":"[[196,0,110],[196,2,120],[196,7,110],[197,2,0]]","fortes":"[[196,0,105],[196,7,105]]","fosse":"[[225,3,96],[225,3,102],[225,11,96],[225,11,102],[418,3,96],[418,3,102],[418,11,96],[418,11,102]]","fossem":"[[225,3,93],[225,11,93],[418,3,93],[418,11,93]]","fosses":"[[225,3,99],[225,11,99],[418,3,99],[418,11,99]]","foste":"[[225,3,78],[225,11,78],[418,3,78],[418,11,78]]","fostes":"[[225,3,63],[225,11,63],[418,3,63],[418,11,63]]","frase":"[[198,7,20]]","frases":"[[198,7,13]]","fria":"[[199,2,0],[200,0,20]]","frias":"[[200,0,13]]","frio":"[[200,0,37],[200,7,37]]","frios":"[[200,0,30],[200,7,30]]","fruta":"[[201,7,20],[202,11,54],[202,11,85]]","frutas":"[[201,7,13],[202,11,80]]","fui":"[[225,3,73],[225,11,73],[418,3,73],[418,11,73]]","fôramos":"[[225,3,59],[225,11,59],[418,3,59],[418,11,59]]","fôreis":"[[225,3,64],[225,11,64],[418,3,64],[418,11,64]]","fôsseis":"[[225,3,90],[225,11,90],[418,3,90],[418,11,90]]","fôssemos":"[[225,3,87],[225,11,87],[418,3,87],[418,11,87]]","gata":"[[203,11,54],[203,11,85],[204,7,20]]","gatas":"[[203,11,80],[204,7,13]]","gato":"[[203,11,75],[204,7,37]]","gatos":"[[204,7,30]]","gente":"[[205,7,20]]","gentes":"[[205,7,13]]","gosto":"[[206,11,75],[207,7,37]]","gostos":"[[207,7,30]]","grande":"[[208,0,110],[208,7,110],[209,2,0]]","grandes":"[[208,0,105],[208,7,105]]","grito":"[[210,11,75],[211,7,37]]","gritos":"[[211,7,30]]","haja":"[[212,3,55],[212,3,97],[212,3,103],[212,11,55],[212,11,97],[212,11,103]]","hajais":"[[212,3,91],[212,11,91]]","hajam":"[[212,3,53],[212,3,94],[212,11,53],[212,11,94]]","hajamos":"[[212,3,51],[212,3,88],[212,11,51],[212,11,88]]","hajas":"[[212,3,100],[212,11,100]]","havei":"[[212,3,52],[212,11,52]]","haveis":"[[212,3,65],[212,11,65]]","havemos":"[[212,3,60],[212,11,60]]","havendo":"[[212,3,118],[212,11,118]]","haver":"[[212,3,111],[212,3,113],[212,3,119],[212,7,37],[212,11,111],[212,11,113],[212,11,119]]","haverdes":"[[212,3,107],[212,11,107]]","haverei":"[[212,3,71],[212,11,71]]","havereis":"[[212,3,61],[212,11,61]]","haverem":"[[212,3,108],[212,11,108]]","haveremos":"[[212,3,56],[212,11,56]]","haveres":"[[212,3,112],[212,7,30],[212,11,112]]","haveria":"[[212,3,48],[212,3,50],[212,11,48],[212,11,50]]","haveriam":"[[212,3,47],[212,11,47]]","haverias":"[[212,3,49],[212,11,49]]","havermos":"[[212,3,106],[212,11,106]]","haverá":"[[212,3,81],[212,11,81]]","haverás":"[[212,3,76],[212,11,76]]","haverão":"[[212,3,66],[212,11,66]]","haveríamos":"[[212,3,45],[212,11,45]]","haveríeis":"[[212,3,46],[212,11,46]]","havia":"[[212,3,72],[212,3,82],[212,11,72],[212,11,82]]","haviam":"[[212,3,67],[212,11,67]]","havias":"[[212,3,77],[212,11,77]]","havida":"[[212,3,27],[212,11,27],[213,0,27]]","havidas":"[[212,3,19],[212,11,19],[213,0,19]]","havido":"[[212,3,44],[212,11,44],[213,0,44]]","havidos":"[[212,3,36],[212,11,36],[213,0,36]]","havíamos":"[[212,3,57],[212,11,57]]","havíeis":"[[212,3,62],[212,11,62]]","hei":"[[212,3,75],[212,11,75]]","história":"[[214,7,20]]","histórias":"[[214,7,13]]","homem":"[[215,7,37]]","homens":"[[215,7,30]]","hora":"[[216,7,20]]","horas":"[[216,7,13]]","houve":"[[212,3,73],[212,3,83],[212,11,73],[212,11,83]]","houvemos":"[[212,3,58],[212,11,58]]","houver":"[[212,3,95],[212,3,101],[212,11,95],[212,11,101]]","houvera":"[[212,3,74],[212,3,84],[212,11,74],[212,11,84]]","houveram":"[[212,3,68],[212,3,69],[212,11,68],[212,11,69]]","houveras":"[[212,3,79],[212,11,79]]","houverdes":"[[212,3,89],[212,11,89]]","houverem":"[[212,3,92],[212,11,92]]","houveres":"[[212,3,98],[212,11,98]]","houvermos":"[[212,3,86],[212,11,86]]","houvesse":"[[212,3,96],[212,3,102],[212,11,96],[212,11,102]]","houvessem":"[[212,3,93],[212,11,93]]","houvesses":"[[212,3,99],[212,11,99]]","houveste":"[[212,3,78],[212,11,78]]","houvestes":"[[212,3,63],[212,11,63]]","houvéramos":"[[212,3,59],[212,11,59]]","houvéreis":"[[212,3,64],[212,11,64]]","houvésseis":"[[212,3,90],[212,11,90]]","houvéssemos":"[[212,3,87],[212,11,87]]","há":"[[212,3,54],[212,3,85],[212,11,54],[212,11,85]]","hás":"[[212,3,80],[212,11,80]]","hão":"[[212,3,70],[212,11,70]]","ia":"[[225,3,72],[225,3,82],[225,11,72],[225,11,82]]","iam":"[[225,3,67],[225,11,67]]","ias":"[[225,3,77],[225,11,77]]","ida":"[[217,7,20],[220,0,114],[225,3,27],[225,11,27]]","idas":"[[217,7,13],[220,0,109],[225,3,19],[225,11,19]]","ide":"[[225,3,52],[225,11,52]]","ideia":"[[218,11,85],[219,7,20]]","ideias":"[[218,11,80],[219,7,13]]","ides":"[[225,3,65],[225,11,65]]","ido":"[[220,0,44],[225,3,44],[225,11,44]]","idos":"[[220,0,36],[221,7,30],[225,3,36],[225,11,36]]","ilha":"[[222,0,20],[222,7,20],[223,11,54],[223,11,85]]","ilhas":"[[222,0,13],[222,7,13],[223,11,80]]","indo":"[[224,7,37],[225,3,118],[225,11,118]]","ir":"[[225,3,111],[225,3,113],[225,3,119],[225,11,111],[225,11,113],[225,11,119]]","irdes":"[[225,3,107],[225,11,107]]","irei":"[[225,3,71],[225,11,71]]","ireis":"[[225,3,61],[225,11,61]]","irem":"[[225,3,108],[225,11,108]]","iremos":"[[225,3,56],[225,11,56]]","ires":"[[225,3,112],[225,11,112]]","iria":"[[225,3,48],[225,3,50],[225,11,48],[225,11,50]]","iriam":"[[225,3,47],[225,11,47]]","irias":"[[225,3,49],[225,11,49]]","irmos":"[[225,3,106],[225,11,106]]","irá":"[[225,3,81],[225,11,81]]","irás":"[[225,3,76],[225,11,76]]","irão":"[[225,3,66],[225,11,66]]","iríamos":"[[225,3,45],[225,11,45]]","iríeis":"[[225,3,46],[225,11,46]]","janela":"[[226,7,20],[227,11,54],[227,11,85]]","janelas":"[[226,7,13],[227,11,80]]","jardim":"[[228,7,37]]","jardins":"[[228,7,30]]","jogo":"[[229,11,75],[230,7,37]]","jogos":"[[230,7,30]]","lado":"[[231,7,37]]","lados":"[[231,7,30]]","lago":"[[232,7,37]]","lagos":"[[232,7,30]]","lede":"[[234,11,52]]","ledes":"[[234,11,65]]","leem":"[[234,11,70]]","leia":"[[234,11,55],[234,11,97],[234,11,103]]","leiais":"[[234,11,91]]","leiam":"[[234,11,53],[234,11,94]]","leiamos":"[[234,11,51],[234,11,88]]","leias":"[[234,11,100]]","leio":"[[234,11,75]]","lembrança":"[[233,7,20]]","lembranças":"[[233,7,13]]","lemos":"[[234,11,58],[234,11,60]]","lendo":"[[234,11,118]]","ler":"[[234,11,95],[234,11,101],[234,11,111],[234,11,113],[234,11,119]]","lera":"[[234,11,74],[234,11,84]]","leram":"[[234,11,68],[234,11,69]]","leras":"[[234,11,79]]","lerdes":"[[234,11,89],[234,11,107],[235,11,100]]","lerei":"[[234,11,71]]","lereis":"[[234,11,61]]","lerem":"[[234,11,92],[234,11,108]]","leremos":"[[234,11,56]]","leres":"[[234,11,98],[234,11,112]]","leria":"[[234,11,48],[234,11,50]]","leriam":"[[234,11,47]]","lerias":"[[234,11,49]]","lermos":"[[234,11,86],[234,11,106]]","lerá":"[[234,11,81]]","lerás":"[[234,11,76]]","lerão":"[[234,11,66]]","leríamos":"[[234,11,45]]","leríeis":"[[234,11,46]]","lesse":"[[234,11,96],[234,11,102]]","lessem":"[[234,11,93]]","lesses":"[[234,11,99]]","leste":"[[234,11,78],[236,0,110],[236,7,37]]","lestes":"[[234,11,63],[236,0,105],[236,7,30]]","letra":"[[237,7,20]]","letras":"[[237,7,13]]","leu":"[[234,11,83],[238,7,37]]","leve":"[[239,11,55],[239,11,97],[239,11,103],[240,0,110],[240,2,120],[240,7,110],[241,2,0]]","leves":"[[239,11,100],[240,0,105],[240,7,30]]","li":"[[234,11,73],[242,7,37]]","lia":"[[234,11,72],[234,11,82],[243,7,20],[244,11,54],[244,11,85]]","liam":"[[234,11,67],[244,11,70]]","lias":"[[234,11,77],[243,7,13],[244,11,80]]","lida":"[[234,11,27],[245,11,54],[245,11,85],[246,0,27],[246,7,20]]","lidas":"[[234,11,19],[245,11,80],[246,0,19],[246,7,13]]","lido":"[[234,11,44],[245,11,75],[246,0,44],[246,7,37]]","lidos":"[[234,11,36],[246,0,36],[246,7,30]]","livro":"[[247,11,75],[248,7,37]]","livros":"[[248,7,30]]","longe":"[[249,0,110],[249,2,120],[249,7,110]]","longes":"[[249,0,105],[249,7,105]]","lugar":"[[250,7,37]]","lugares":"[[250,7,30]]","luz":"[[251,7,20],[252,11,54],[252,11,85]]","luzes":"[[251,7,13],[252,11,80]]","lê":"[[234,11,54],[234,11,85]]","lêramos":"[[234,11,59]]","lêreis":"[[234,11,64]]","lês":"[[234,11,80]]","lêsseis":"[[234,11,90]]","lêssemos":"[[234,11,87]]","líamos":"[[234,11,57]]","líeis":"[[234,11,62]]","madeira":"[[253,7,110],[254,11,54],[254,11,85]]","madeiras":"[[253,7,105],[254,11,80]]","mar":"[[255,7,37]]","mares":"[[255,7,30],[256,11,100]]","medo":"[[258,0,37],[258,7,37]]","medos":"[[258,0,30],[258,7,30]]","memória":"[[259,7,20]]","memórias":"[[259,7,13]]","menina":"[[260,0,20],[260,7,20]]","meninas":"[[260,0,13],[260,7,13]]","menino":"[[260,0,37],[260,7,37]]","meninos":"[[260,0,30],[260,7,30]]","mesa":"[[261,7,20]]","mesas":"[[261,7,13]]","meu":"[[262,5,39],[262,7,37],[262,9,39]]","meus":"[[262,5,32],[262,7,30],[262,9,32]]","minha":"[[262,5,22],[262,9,22]]","minhas":"[[262,5,15],[262,9,15]]","montanha":"[[263,7,20]]","montanhas":"[[263,7,13]]","mora":"[[265,7,20],[269,11,54],[269,11,85]]","morada":"[[266,7,20],[267,0,27],[269,11,27]]","moradas":"[[266,7,13],[267,0,19],[269,11,19]]","morado":"[[266,7,37],[267,0,44],[269,11,44]]","morados":"[[266,7,30],[267,0,36],[269,11,36]]","morai":"[[269,11,52]]","morais":"[[268,0,105],[268,7,105],[269,11,65]]","moram":"[[269,11,70]]","moramos":"[[269,11,58],[269,11,60]]","morando":"[[269,11,118]]","morar":"[[269,11,95],[269,11,101],[269,11,111],[269,11,113],[269,11,119]]","morara":"[[269,11,74],[269,11,84]]","moraram":"[[269,11,68],[269,11,69]]","moraras":"[[269,11,79]]","morardes":"[[269,11,89],[269,11,107]]","morarei":"[[269,11,71]]","morareis":"[[269,11,61]]","morarem":"[[269,11,92],[269,11,108]]","moraremos":"[[269,11,56]]","morares":"[[269,11,98],[269,11,112]]","moraria":"[[269,11,48],[269,11,50]]","morariam":"[[269,11,47]]","morarias":"[[269,11,49]]","morarmos":"[[269,11,86],[269,11,106]]","morará":"[[269,11,81]]","morarás":"[[269,11,76]]","morarão":"[[269,11,66]]","moraríamos":"[[269,11,45]]","moraríeis":"[[269,11,46]]","moras":"[[265,7,13],[269,11,80]]","morasse":"[[269,11,96],[269,11,102]]","morassem":"[[269,11,93]]","morasses":"[[269,11,99]]","moraste":"[[269,11,78]]","morastes":"[[269,11,63]]","morava":"[[269,11,72],[269,11,82]]","moravam":"[[269,11,67]]","moravas":"[[269,11,77]]","more":"[[269,11,55],[269,11,97],[269,11,103]]","morei":"[[269,11,73]]","moreis":"[[269,11,91]]","morem":"[[269,11,53],[269,11,94]]","moremos":"[[269,11,51],[269,11,88]]","mores":"[[264,0,105],[264,7,105],[269,11,100]]","moro":"[[269,11,75]]","morou":"[[269,11,83]]","morra":"[[270,11,55],[270,11,97],[270,11,103]]","morrais":"[[270,11,91]]","morram":"[[270,11,53],[270,11,94]]","morramos":"[[270,11,51],[270,11,88]]","morras":"[[270,11,100]]","morre":"[[270,11,54],[270,11,85]]","morrei":"[[270,11,52]]","morreis":"[[270,11,65]]","morrem":"[[270,11,70]]","morremos":"[[270,11,58],[270,11,60]]","morrendo":"[[270,11,118]]","morrer":"[[270,11,95],[270,11,101],[270,11,111],[270,11,113],[270,11,119]]","morrera":"[[270,11,74],[270,11,84]]","morreram":"[[270,11,68],[270,11,69]]","morreras":"[[270,11,79]]","morrerdes":"[[270,11,89],[270,11,107]]","morrerei":"[[270,11,71]]","morrereis":"[[270,11,61]]","morrerem":"[[270,11,92],[270,11,108]]","morreremos":"[[270,11,56]]","morreres":"[[270,11,98],[270,11,112]]","morreria":"[[270,11,48],[270,11,50]]","morreriam":"[[270,11,47]]","morrerias":"[[270,11,49]]","morrermos":"[[270,11,86],[270,11,106]]","morrerá":"[[270,11,81]]","morrerás":"[[270,11,76]]","morrerão":"[[270,11,66]]","morreríamos":"[[270,11,45]]","morreríeis":"[[270,11,46]]","morres":"[[270,11,80]]","morresse":"[[270,11,96],[270,11,102]]","morressem":"[[270,11,93]]","morresses":"[[270,11,99]]","morreste":"[[270,11,78]]","morrestes":"[[270,11,63]]","morreu":"[[270,11,83]]","morri":"[[270,11,73]]","morria":"[[270,11,72],[270,11,82]]","morriam":"[[270,11,67]]","morrias":"[[270,11,77]]","morrida":"[[270,11,27],[271,0,27]]","morridas":"[[270,11,19],[271,0,19]]","morrido":"[[270,11,44],[271,0,44]]","morridos":"[[270,11,36],[271,0,36]]","morro":"[[270,11,75],[272,7,37]]","morrêramos":"[[270,11,59]]","morrêreis":"[[270,11,64]]","morrêsseis":"[[270,11,90]]","morrêssemos":"[[270,11,87]]","morríamos":"[[270,11,57]]","morríeis":"[[270,11,62]]","morta":"[[257,11,27],[270,11,27],[274,0,27],[274,7,20]]","mortas":"[[257,11,19],[270,11,19],[274,0,19],[274,7,13]]","morte":"[[273,7,20]]","mortes":"[[273,7,13]]","morto":"[[257,11,44],[270,11,44],[274,0,44],[274,7,37]]","mortos":"[[257,11,36],[270,11,36],[274,0,36],[274,7,30]]","moráramos":"[[269,11,59]]","moráreis":"[[269,11,64]]","morásseis":"[[269,11,90]]","morássemos":"[[269,11,87]]","morávamos":"[[269,11,57]]","moráveis":"[[269,11,62],[275,0,105]]","mulher":"[[276,7,20]]","mulheres":"[[276,7,13]]","mundo":"[[277,7,37]]","mundos":"[[277,7,30]]","mãe":"[[278,7,20]]","mães":"[[278,7,13]]","mão":"[[279,7,20]]","mãos":"[[279,7,13]]","música":"[[280,7,20],[281,0,20]]","músicas":"[[280,7,13],[281,0,13]]","nasce":"[[282,11,54],[282,11,85]]","nascei":"[[282,11,52]]","nasceis":"[[282,11,65]]","nascem":"[[282,11,70]]","nascemos":"[[282,11,58],[282,11,60]]","nascendo":"[[282,11,118]]","nascer":"[[282,7,37],[282,11,95],[282,11,101],[282,11,111],[282,11,113],[282,11,119]]","nascera":"[[282,11,74],[282,11,84]]","nasceram":"[[282,11,68],[282,11,69]]","nasceras":"[[282,11,79]]","nascerdes":"[[282,11,89],[282,11,107]]","nascerei":"[[282,11,71]]","nascereis":"[[282,11,61]]","nascerem":"[[282,11,92],[282,11,108]]","nasceremos":"[[282,11,56]]","nasceres":"[[282,7,30],[282,11,98],[282,11,112]]","nasceria":"[[282,11,48],[282,11,50]]","nasceriam":"[[282,11,47]]","nascerias":"[[282,11,49]]","nascermos":"[[282,11,86],[282,11,106]]","nascerá":"[[282,11,81]]","nascerás":"[[282,11,76]]","nascerão":"[[282,11,66]]","nasceríamos":"[[282,11,45]]","nasceríeis":"[[282,11,46]]","nasces":"[[282,11,80]]","nascesse":"[[282,11,96],[282,11,102]]","nascessem":"[[282,11,93]]","nascesses":"[[282,11,99]]","nasceste":"[[282,11,78]]","nascestes":"[[282,11,63]]","nasceu":"[[282,11,83]]","nasci":"[[282,11,73]]","nascia":"[[282,11,72],[282,11,82]]","nasciam":"[[282,11,67]]","nascias":"[[282,11,77]]","nascida":"[[282,11,27],[283,0,27],[283,7,20]]","nascidas":"[[282,11,19],[283,0,19],[283,7,13]]","nascido":"[[282,11,44],[283,0,44],[283,7,37]]","nascidos":"[[282,11,36],[283,0,36],[283,7,30]]","nascêramos":"[[282,11,59]]","nascêreis":"[[282,11,64]]","nascêsseis":"[[282,11,90]]","nascêssemos":"[[282,11,87]]","nascíamos":"[[282,11,57]]","nascíeis":"[[282,11,62]]","nasça":"[[282,11,55],[282,11,97],[282,11,103]]","nasçais":"[[282,11,91]]","nasçam":"[[282,11,53],[282,11,94]]","nasçamos":"[[282,11,51],[282,11,88]]","nasças":"[[282,11,100]]","nasço":"[[282,11,75]]","nega":"[[284,11,54],[284,11,85],[286,0,20],[286,7,20]]","negas":"[[284,11,80],[286,0,13],[286,7,13]]","nego":"[[284,11,75],[286,0,37],[286,7,37]]","negos":"[[286,0,30],[286,7,30]]","negra":"[[285,2,0],[286,0,20],[286,7,20]]","negras":"[[286,0,13],[286,7,13]]","negro":"[[286,0,37],[286,7,37]]","negros":"[[286,0,30],[286,7,30]]","noite":"[[287,7,20]]","noites":"[[287,7,13]]","nome":"[[288,7,37]]","nomes":"[[288,7,30]]","nossa":"[[289,6,120],[290,5,22],[290,9,22]]","nossas":"[[290,5,15],[290,9,15]]","nosso":"[[290,5,39],[290,7,37],[290,9,39]]","nossos":"[[290,5,32],[290,7,30],[290,9,32]]","nova":"[[291,2,0],[292,11,54],[292,11,85],[293,0,20],[293,7,20]]","novas":"[[292,11,80],[293,0,13],[293,7,13]]","novo":"[[292,11,75],[293,0,37],[293,7,37]]","novos":"[[293,0,30],[293,7,30]]","nuvem":"[[294,7,20]]","nuvens":"[[294,7,13]]","não":"[[295,2,120],[295,7,37]]","nãos":"[[295,7,30]]","oh":"[[296,6,120]]","olha":"[[300,11,54],[300,11,85]]","olhada":"[[297,7,20],[298,0,27],[300,11,27]]","olhadas":"[[297,7,13],[298,0,19],[300,11,19]]","olhado":"[[298,0,44],[298,7,37],[300,11,44]]","olhados":"[[298,0,36],[298,7,30],[300,11,36]]","olhai":"[[300,11,52]]","olhais":"[[299,7,30],[300,11,65]]","olham":"[[300,11,70]]","olhamos":"[[300,11,58],[300,11,60]]","olhando":"[[300,11,118]]","olhar":"[[300,7,37],[300,11,95],[300,11,101],[300,11,111],[300,11,113],[300,11,119]]","olhara":"[[300,11,74],[300,11,84]]","olharam":"[[300,11,68],[300,11,69]]","olharas":"[[300,11,79]]","olhardes":"[[300,11,89],[300,11,107]]","olharei":"[[300,11,71]]","olhareis":"[[300,11,61]]","olharem":"[[300,11,92],[300,11,108]]","olharemos":"[[300,11,56]]","olhares":"[[300,7,30],[300,11,98],[300,11,112]]","olharia":"[[300,11,48],[300,11,50]]","olhariam":"[[300,11,47]]","olharias":"[[300,11,49]]","olharmos":"[[300,11,86],[300,11,106]]","olhará":"[[300,11,81]]","olharás":"[[300,11,76]]","olharão":"[[300,11,66]]","olharíamos":"[[300,11,45]]","olharíeis":"[[300,11,46]]","olhas":"[[300,11,80]]","olhasse":"[[300,11,96],[300,11,102]]","olhassem":"[[300,11,93]]","olhasses":"[[300,11,99]]","olhaste":"[[300,11,78]]","olhastes":"[[300,11,63]]","olhava":"[[300,11,72],[300,11,82]]","olhavam":"[[300,11,67]]","olhavas":"[[300,11,77]]","olhe":"[[300,11,55],[300,11,97],[300,11,103]]","olhei":"[[300,11,73]]","olheis":"[[300,11,91]]","olhem":"[[300,11,53],[300,11,94]]","olhemos":"[[300,11,51],[300,11,88]]","olhes":"[[300,11,100]]","olho":"[[300,11,75],[301,7,37]]","olhos":"[[301,7,30]]","olhou":"[[300,11,83]]","olháramos":"[[300,11,59]]","olháreis":"[[300,11,64]]","olhásseis":"[[300,11,90]]","olhássemos":"[[300,11,87]]","olhávamos":"[[300,11,57]]","olháveis":"[[300,11,62]]","onda":"[[302,7,20],[303,11,54],[303,11,85]]","ondas":"[[302,7,13],[303,11,80]]","ouve":"[[305,11,54],[305,11,85]]","ouvem":"[[305,11,70]]","ouves":"[[305,11,80]]","ouvi":"[[305,11,52],[305,11,73]]","ouvia":"[[305,11,72],[305,11,82]]","ouviam":"[[305,11,67]]","ouvias":"[[305,11,77]]","ouvida":"[[304,0,27],[305,11,27]]","ouvidas":"[[304,0,19],[305,11,19]]","ouvido":"[[304,0,44],[304,7,37],[305,11,44]]","ouvidos":"[[304,0,36],[304,7,30],[305,11,36]]","ouvimos":"[[305,11,58],[305,11,60]]","ouvindo":"[[305,11,118]]","ouvir":"[[305,11,95],[305,11,101],[305,11,111],[305,11,113],[305,11,119]]","ouvira":"[[305,11,74],[305,11,84]]","ouviram":"[[305,11,68],[305,11,69]]","ouviras":"[[305,11,79]]","ouvirdes":"[[305,11,89],[305,11,107]]","ouvirei":"[[305,11,71]]","ouvireis":"[[305,11,61]]","ouvirem":"[[305,11,92],[305,11,108]]","ouviremos":"[[305,11,56]]","ouvires":"[[305,11,98],[305,11,112]]","ouviria":"[[305,11,48],[305,11,50]]","ouviriam":"[[305,11,47]]","ouvirias":"[[305,11,49]]","ouvirmos":"[[305,11,86],[305,11,106]]","ouvirá":"[[305,11,81]]","ouvirás":"[[305,11,76]]","ouvirão":"[[305,11,66]]","ouviríamos":"[[305,11,45]]","ouviríeis":"[[305,11,46]]","ouvis":"[[305,11,65]]","ouvisse":"[[305,11,96],[305,11,102]]","ouvissem":"[[305,11,93]]","ouvisses":"[[305,11,99]]","ouviste":"[[305,11,78]]","ouvistes":"[[305,11,63]]","ouviu":"[[305,11,83]]","ouvíamos":"[[305,11,57]]","ouvíeis":"[[305,11,62]]","ouvíramos":"[[305,11,59]]","ouvíreis":"[[305,11,64]]","ouvísseis":"[[305,11,90]]","ouvíssemos":"[[305,11,87]]","ouça":"[[305,11,55],[305,11,97],[305,11,103]]","ouçais":"[[305,11,52],[305,11,91]]","ouçam":"[[305,11,53],[305,11,94]]","ouçamos":"[[305,11,51],[305,11,88]]","ouças":"[[305,11,54],[305,11,100]]","ouço":"[[305,11,75]]","pai":"[[306,7,37]]","pais":"[[306,7,30]]","palavra":"[[307,7,20],[308,11,54],[308,11,85]]","palavras":"[[307,7,13],[308,11,80]]","papel":"[[309,7,37]]","papéis":"[[309,7,30]]","parede":"[[310,7,20]]","paredes":"[[310,7,13]]","parta":"[[311,0,110],[315,11,55],[315,11,97],[315,11,103],[316,0,110],[316,7,20]]","partais":"[[315,11,91]]","partam":"[[315,11,53],[315,11,94]]","partamos":"[[315,11,51],[315,11,88]]","partas":"[[311,0,105],[315,11,100],[316,0,105],[316,7,13]]","parte":"[[312,7,20],[315,11,54],[315,11,85]]","partem":"[[315,11,70]]","partes":"[[312,7,13],[315,11,80]]","parti":"[[315,11,52],[315,11,73]]","partia":"[[315,11,72],[315,11,82]]","partiam":"[[315,11,67]]","partias":"[[315,11,77]]","partida":"[[313,7,20],[314,0,27],[315,11,27]]","partidas":"[[313,7,13],[314,0,19],[315,11,19]]","partido":"[[314,0,44],[314,7,37],[315,11,44]]","partidos":"[[314,0,36],[314,7,30],[315,11,36]]","partimos":"[[315,11,58],[315,11,60]]","partindo":"[[315,11,118]]","partir":"[[315,11,95],[315,11,101],[315,11,111],[315,11,113],[315,11,119]]","partira":"[[315,11,74],[315,11,84]]","partiram":"[[315,11,68],[315,11,69]]","partiras":"[[315,11,79]]","partirdes":"[[315,11,89],[315,11,107]]","partirei":"[[315,11,71]]","partireis":"[[315,11,61]]","partirem":"[[315,11,92],[315,11,108]]","partiremos":"[[315,11,56]]","partires":"[[315,11,98],[315,11,112]]","partiria":"[[315,11,48],[315,11,50]]","partiriam":"[[315,11,47]]","partirias":"[[315,11,49]]","partirmos":"[[315,11,86],[315,11,106]]","partirá":"[[315,11,81]]","partirás":"[[315,11,76]]","partirão":"[[315,11,66]]","partiríamos":"[[315,11,45]]","partiríeis":"[[315,11,46]]","partis":"[[315,11,65]]","partisse":"[[315,11,96],[315,11,102]]","partissem":"[[315,11,93]]","partisses":"[[315,11,99]]","partiste":"[[315,11,78]]","partistes":"[[315,11,63]]","partiu":"[[315,11,83]]","parto":"[[315,11,75],[316,0,37],[316,7,37]]","partíamos":"[[315,11,57]]","partíeis":"[[315,11,62]]","partíramos":"[[315,11,59]]","partíreis":"[[315,11,64]]","partísseis":"[[315,11,90]]","partíssemos":"[[315,11,87]]","passa":"[[317,7,20],[321,11,54],[321,11,85]]","passada":"[[318,7,20],[319,0,27],[319,7,20],[321,11,27]]","passadas":"[[318,7,13],[319,0,19],[319,7,13],[321,11,19]]","passado":"[[319,0,44],[319,7,37],[321,11,44]]","passados":"[[319,0,36],[319,7,30],[321,11,36]]","passai":"[[321,11,52]]","passais":"[[320,7,30],[321,11,65]]","passam":"[[321,11,70]]","passamos":"[[321,11,58],[321,11,60]]","passando":"[[321,11,118]]","passar":"[[321,7,37],[321,11,95],[321,11,101],[321,11,111],[321,11,113],[321,11,119]]","passara":"[[321,11,74],[321,11,84]]","passaram":"[[321,11,68],[321,11,69]]","passaras":"[[321,11,79]]","passardes":"[[321,11,89],[321,11,107]]","passarei":"[[321,11,71]]","passareis":"[[321,11,61]]","passarem":"[[321,11,92],[321,11,108]]","passaremos":"[[321,11,56]]","passares":"[[321,7,30],[321,11,98],[321,11,112]]","passaria":"[[321,11,48],[321,11,50]]","passariam":"[[321,11,47]]","passarias":"[[321,11,49]]","passarmos":"[[321,11,86],[321,11,106]]","passará":"[[321,11,81]]","passarás":"[[321,11,76]]","passarão":"[[321,11,66]]","passaríamos":"[[321,11,45]]","passaríeis":"[[321,11,46]]","passas":"[[317,7,13],[321,11,80]]","passasse":"[[321,11,96],[321,11,102]]","passassem":"[[321,11,93]]","passasses":"[[321,11,99]]","passaste":"[[321,11,78]]","passastes":"[[321,11,63]]","passava":"[[321,11,72],[321,11,82]]","passavam":"[[321,11,67]]","passavas":"[[321,11,77]]","passe":"[[321,11,55],[321,11,97],[321,11,103],[322,7,37]]","passei":"[[321,11,73]]","passeis":"[[321,11,91]]","passem":"[[321,11,53],[321,11,94]]","passemos":"[[321,11,51],[321,11,88]]","passes":"[[321,11,100],[322,7,30]]","passo":"[[321,11,75],[323,7,37]]","passou":"[[321,11,83]]","passáramos":"[[321,11,59]]","passáreis":"[[321,11,64]]","passásseis":"[[321,11,90]]","passássemos":"[[321,11,87]]","passávamos":"[[321,11,57]]","passáveis":"[[321,11,62],[324,0,105]]","pedra":"[[325,7,20]]","pedras":"[[325,7,13]]","peixe":"[[326,11,55],[326,11,97],[326,11,103],[327,7,37]]","peixes":"[[326,11,100],[327,7,30]]","pele":"[[328,11,55],[328,11,97],[328,11,103],[329,7,20]]","peles":"[[328,11,100],[329,7,13]]","pensa":"[[331,11,54],[331,11,85],[332,0,20],[332,7,20]]","pensada":"[[330,0,27],[331,11,27]]","pensadas":"[[330,0,19],[331,11,19]]","pensado":"[[330,0,44],[331,11,44]]","pensados":"[[330,0,36],[331,11,36]]","pensai":"[[331,11,52]]","pensais":"[[331,11,65]]","pensam":"[[331,11,70]]","pensamos":"[[331,11,58],[331,11,60]]","pensando":"[[331,11,118]]","pensar":"[[331,7,37],[331,11,95],[331,11,101],[331,11,111],[331,11,113],[331,11,119]]","pensara":"[[331,11,74],[331,11,84]]","pensaram":"[[331,11,68],[331,11,69]]","pensaras":"[[331,11,79]]","pensardes":"[[331,11,89],[331,11,107]]","pensarei":"[[331,11,71]]","pensareis":"[[331,11,61]]","pensarem":"[[331,11,92],[331,11,108]]","pensaremos":"[[331,11,56]]","pensares":"[[331,11,98],[331,11,112]]","pensaria":"[[331,11,48],[331,11,50]]","pensariam":"[[331,11,47]]","pensarias":"[[331,11,49]]","pensarmos":"[[331,11,86],[331,11,106]]","pensará":"[[331,11,81]]","pensarás":"[[331,11,76]]","pensarão":"[[331,11,66]]","pensaríamos":"[[331,11,45]]","pensaríeis":"[[331,11,46]]","pensas":"[[331,11,80],[332,0,13],[332,7,13]]","pensasse":"[[331,11,96],[331,11,102]]","pensassem":"[[331,11,93]]","pensasses":"[[331,11,99]]","pensaste":"[[331,11,78]]","pensastes":"[[331,11,63]]","pensava":"[[331,11,72],[331,11,82]]","pensavam":"[[331,11,67]]","pensavas":"[[331,11,77]]","pense":"[[331,11,55],[331,11,97],[331,11,103]]","pensei":"[[331,11,73]]","penseis":"[[331,11,91]]","pensem":"[[331,11,53],[331,11,94]]","pensemos":"[[331,11,51],[331,11,88]]","penses":"[[331,11,100]]","penso":"[[331,11,75],[332,0,37],[332,7,37]]","pensou":"[[331,11,83]]","pensáramos":"[[331,11,59]]","pensáreis":"[[331,11,64]]","pensásseis":"[[331,11,90]]","pensássemos":"[[331,11,87]]","pensávamos":"[[331,11,57]]","pensáveis":"[[331,11,62],[333,0,105]]","pequena":"[[334,0,20],[334,7,20]]","pequenas":"[[334,0,13],[334,7,13]]","pequeno":"[[334,0,37],[334,7,37]]","pequenos":"[[334,0,30],[334,7,30]]","perto":"[[335,0,110],[335,2,120],[335,7,110]]","pertos":"[[335,0,105],[335,7,105]]","pessoa":"[[336,7,20]]","pessoas":"[[336,7,13]]","pode":"[[337,11,55],[337,11,97],[337,11,103],[338,11,54],[338,11,85]]","podei":"[[337,11,73],[338,11,52]]","podeis":"[[337,11,91],[338,11,65]]","podem":"[[337,11,53],[337,11,94],[338,11,70]]","podemos":"[[337,11,51],[337,11,88],[338,11,60]]","podendo":"[[338,11,118]]","poder":"[[338,7,37],[338,11,111],[338,11,113],[338,11,119]]","poderdes":"[[338,11,107]]","poderei":"[[338,11,71]]","podereis":"[[338,11,61]]","poderem":"[[338,11,108]]","poderemos":"[[338,11,56]]","poderes":"[[338,7,30],[338,11,112]]","poderia":"[[338,11,48],[338,11,50]]","poderiam":"[[338,11,47]]","poderias":"[[338,11,49]]","podermos":"[[338,11,106]]","poderá":"[[338,11,81]]","poderás":"[[338,11,76]]","poderão":"[[338,11,66]]","poderíamos":"[[338,11,45]]","poderíeis":"[[338,11,46]]","podes":"[[337,11,100],[338,11,80]]","podia":"[[338,11,72],[338,11,82]]","podiam":"[[338,11,67]]","podias":"[[338,11,77]]","podida":"[[338,11,27],[339,0,27]]","podidas":"[[338,11,19],[339,0,19]]","podido":"[[338,11,44],[339,0,44]]","podidos":"[[338,11,36],[339,0,36]]","podíamos":"[[338,11,57]]","podíeis":"[[338,11,62]]","poema":"[[340,7,37]]","poemas":"[[340,7,30]]","poesia":"[[341,7,20]]","poesias":"[[341,7,13]]","pomos":"[[342,7,30],[367,11,60]]","ponde":"[[367,11,52]]","pondes":"[[367,11,65]]","pondo":"[[367,11,118]]","ponha":"[[343,11,54],[343,11,85],[367,11,55],[367,11,97],[367,11,103]]","ponhais":"[[343,11,65],[367,11,91]]","ponham":"[[343,11,70],[367,11,53],[367,11,94]]","ponhamos":"[[343,11,58],[343,11,60],[367,11,51],[367,11,88]]","ponhas":"[[343,11,80],[367,11,100]]","ponho":"[[343,11,75],[367,11,75]]","ponto":"[[344,11,75],[345,7,37]]","pontos":"[[345,7,30]]","pordes":"[[367,11,107]]","porei":"[[367,11,71]]","poreis":"[[367,11,61]]","porem":"[[367,11,108]]","poremos":"[[367,11,56]]","pores":"[[367,11,112]]","poria":"[[367,11,48],[367,11,50]]","poriam":"[[367,11,47]]","porias":"[[367,11,49]]","pormos":"[[367,11,106]]","porta":"[[346,7,20],[347,11,54],[347,11,85]]","portas":"[[346,7,13],[347,11,80]]","porá":"[[367,11,81]]","porás":"[[367,11,76]]","porão":"[[348,7,37],[367,11,66]]","poríamos":"[[367,11,45]]","poríeis":"[[367,11,46]]","possa":"[[338,11,55],[338,11,97],[338,11,103],[349,11,54],[349,11,85]]","possais":"[[338,11,91],[349,11,65]]","possam":"[[338,11,53],[338,11,94],[349,11,70]]","possamos":"[[338,11,51],[338,11,88],[349,11,58],[349,11,60]]","possas":"[[338,11,100],[349,11,80]]","posso":"[[338,11,75],[349,11,75]]","posta":"[[350,7,20],[351,11,54],[351,11,85],[352,0,27],[367,11,27]]","postas":"[[350,7,13],[351,11,80],[352,0,19],[367,11,19]]","posto":"[[351,11,75],[352,0,44],[352,7,37],[367,11,44]]","postos":"[[352,0,36],[352,7,30],[367,11,36]]","praia":"[[353,7,20]]","praias":"[[353,7,13]]","preta":"[[354,0,20],[354,7,20]]","pretas":"[[354,0,13],[354,7,13]]","preto":"[[354,0,37],[354,7,37]]","pretos":"[[354,0,30],[354,7,30]]","primeira":"[[355,2,0],[356,0,21],[356,7,20]]","primeiras":"[[356,0,14],[356,7,13]]","primeiro":"[[356,0,38],[356,7,37]]","primeiros":"[[356,0,31],[356,7,30]]","profunda":"[[357,2,0],[358,11,54],[358,11,85],[359,0,20],[359,7,20]]","profundas":"[[358,11,80],[359,0,13],[359,7,13]]","profundo":"[[358,11,75],[359,0,37],[359,7,37]]","profundos":"[[359,0,30],[359,7,30]]","publica":"[[361,2,0],[362,11,54],[362,11,85]]","publicada":"[[360,0,27],[362,11,27]]","publicadas":"[[360,0,19],[362,11,19]]","publicado":"[[360,0,44],[362,11,44]]","publicados":"[[360,0,36],[362,11,36]]","publicai":"[[362,11,52]]","publicais":"[[362,11,65]]","publicam":"[[362,11,70]]","publicamos":"[[362,11,58],[362,11,60]]","publicando":"[[362,11,118]]","publicar":"[[362,11,95],[362,11,101],[362,11,111],[362,11,113],[362,11,119]]","publicara":"[[362,11,74],[362,11,84]]","publicaram":"[[362,11,68],[362,11,69]]","publicaras":"[[362,11,79]]","publicardes":"[[362,11,89],[362,11,107]]","publicarei":"[[362,11,71]]","publicareis":"[[362,11,61]]","publicarem":"[[362,11,92],[362,11,108]]","publicaremos":"[[362,11,56]]","publicares":"[[362,11,98],[362,11,112]]","publicaria":"[[362,11,48],[362,11,50]]","publicariam":"[[362,11,47]]","publicarias":"[[362,11,49]]","publicarmos":"[[362,11,86],[362,11,106]]","publicará":"[[362,11,81]]","publicarás":"[[362,11,76]]","publicarão":"[[362,11,66]]","publicaríamos":"[[362,11,45]]","publicaríeis":"[[362,11,46]]","publicas":"[[362,11,80]]","publicasse":"[[362,11,96],[362,11,102]]","publicassem":"[[362,11,93]]","publicasses":"[[362,11,99]]","publicaste":"[[362,11,78]]","publicastes":"[[362,11,63]]","publicava":"[[362,11,72],[362,11,82]]","publicavam":"[[362,11,67]]","publicavas":"[[362,11,77]]","publico":"[[362,11,75]]","publicou":"[[362,11,83]]","publicáramos":"[[362,11,59]]","publicáreis":"[[362,11,64]]","publicásseis":"[[362,11,90]]","publicássemos":"[[362,11,87]]","publicávamos":"[[362,11,57]]","publicáveis":"[[362,11,62],[363,0,105]]","publique":"[[362,11,55],[362,11,97],[362,11,103]]","publiquei":"[[362,11,73]]","publiqueis":"[[362,11,91]]","publiquem":"[[362,11,53],[362,11,94]]","publiquemos":"[[362,11,51],[362,11,88]]","publiques":"[[362,11,100]]","pude":"[[338,11,73]]","pudemos":"[[338,11,58]]","puder":"[[338,11,95],[338,11,101]]","pudera":"[[338,11,74],[338,11,84]]","puderam":"[[338,11,68],[338,11,69]]","puderas":"[[338,11,79]]","puderdes":"[[338,11,89]]","puderem":"[[338,11,92]]","puderes":"[[338,11,98]]","pudermos":"[[338,11,86]]","pudesse":"[[338,11,96],[338,11,102]]","pudessem":"[[338,11,93]]","pudesses":"[[338,11,99]]","pudeste":"[[338,11,78]]","pudestes":"[[338,11,63]]","pudéramos":"[[338,11,59]]","pudéreis":"[[338,11,64]]","pudésseis":"[[338,11,90]]","pudéssemos":"[[338,11,87]]","punha":"[[367,11,72],[367,11,82]]","punham":"[[367,11,67]]","punhas":"[[367,11,77]]","pus":"[[364,7,37],[367,11,73]]","pusemos":"[[367,11,58]]","puser":"[[367,11,95],[367,11,101]]","pusera":"[[367,11,74],[367,11,84]]","puseram":"[[367,11,68],[367,11,69]]","puseras":"[[367,11,79]]","puserdes":"[[367,11,89]]","puserem":"[[367,11,92]]","puseres":"[[367,11,98]]","pusermos":"[[367,11,86]]","pusesse":"[[367,11,96],[367,11,102]]","pusessem":"[[367,11,93]]","pusesses":"[[367,11,99]]","puseste":"[[367,11,78]]","pusestes":"[[367,11,63]]","puséramos":"[[367,11,59]]","puséreis":"[[367,11,64]]","pusésseis":"[[367,11,90]]","puséssemos":"[[367,11,87]]","pássaro":"[[365,7,37]]","pássaros":"[[365,7,30]]","pé":"[[366,7,37]]","pés":"[[366,7,30]]","pôde":"[[338,11,83]]","pôr":"[[367,7,37],[367,11,111],[367,11,113],[367,11,119]]","pôs":"[[367,11,83]]","põe":"[[367,11,54],[367,11,85]]","põem":"[[367,11,70]]","pões":"[[367,11,80]]","púnhamos":"[[367,11,57]]","púnheis":"[[367,11,62]]","quando":"[[368,2,120],[368,4,120],[368,10,120]]","que":"[[369,1,120],[369,2,120],[369,4,120],[369,5,115],[369,6,120],[369,9,116],[369,9,117],[369,10,120]]","queira":"[[370,0,20],[374,11,54],[374,11,55],[374,11,97],[374,11,103]]","queirais":"[[374,11,52],[374,11,91]]","queiram":"[[374,11,53],[374,11,94]]","queiramos":"[[374,11,51],[374,11,88]]","queiras":"[[370,0,13],[374,11,54],[374,11,100]]","quente":"[[371,11,55],[371,11,97],[371,11,103],[372,0,110],[372,7,37]]","quentes":"[[371,11,100],[372,0,105],[372,7,30]]","quer":"[[373,4,120],[374,11,54],[374,11,85]]","querei":"[[374,11,52]]","quereis":"[[374,11,65]]","querem":"[[374,11,70]]","queremos":"[[374,11,60]]","querendo":"[[374,11,118]]","querer":"[[374,7,37],[374,11,111],[374,11,113],[374,11,119]]","quererdes":"[[374,11,107]]","quererei":"[[374,11,71]]","querereis":"[[374,11,61]]","quererem":"[[374,11,108]]","quereremos":"[[374,11,56]]","quereres":"[[374,11,112]]","quereria":"[[374,11,48],[374,11,50]]","quereriam":"[[374,11,47]]","quererias":"[[374,11,49]]","querermos":"[[374,11,106]]","quererá":"[[374,11,81]]","quererás":"[[374,11,76]]","quererão":"[[374,11,66]]","quereríamos":"[[374,11,45]]","quereríeis":"[[374,11,46]]","queres":"[[374,11,80]]","queria":"[[374,11,72],[374,11,82]]","queriam":"[[374,11,67]]","querias":"[[374,11,77]]","querida":"[[374,11,27],[375,0,27],[375,7,20]]","queridas":"[[374,11,19],[375,0,19],[375,7,13]]","querido":"[[374,11,44],[375,0,44],[375,7,37]]","queridos":"[[374,11,36],[375,0,36],[375,7,30]]","quero":"[[374,11,75]]","queríamos":"[[374,11,57]]","queríeis":"[[374,11,62]]","quis":"[[374,11,73],[374,11,83]]","quisemos":"[[374,11,58]]","quiser":"[[374,11,95],[374,11,101]]","quisera":"[[374,11,74],[374,11,84]]","quiseram":"[[374,11,68],[374,11,69]]","quiseras":"[[374,11,79]]","quiserdes":"[[374,11,89]]","quiserem":"[[374,11,92]]","quiseres":"[[374,11,98]]","quisermos":"[[374,11,86]]","quisesse":"[[374,11,96],[374,11,102]]","quisessem":"[[374,11,93]]","quisesses":"[[374,11,99]]","quiseste":"[[374,11,78]]","quisestes":"[[374,11,63]]","quiséramos":"[[374,11,59]]","quiséreis":"[[374,11,64]]","quisésseis":"[[374,11,90]]","quiséssemos":"[[374,11,87]]","rata":"[[376,11,54],[376,11,85],[377,0,20],[377,7,20]]","ratas":"[[376,11,80],[377,0,13],[377,7,13]]","rato":"[[376,11,75],[377,0,37],[377,7,37]]","ratos":"[[377,0,30],[377,7,30]]","revista":"[[379,11,27],[380,11,55],[380,11,97],[380,11,103],[381,7,20],[382,11,54],[382,11,85],[383,0,27]]","revistas":"[[379,11,19],[380,11,100],[381,7,13],[382,11,80],[383,0,19]]","ri":"[[378,11,73],[387,11,54],[387,11,73],[387,11,85]]","ria":"[[378,11,72],[378,11,82],[384,7,20],[387,11,55],[387,11,72],[387,11,82],[387,11,97],[387,11,103]]","riais":"[[387,11,91]]","riam":"[[378,11,67],[387,11,53],[387,11,67],[387,11,94]]","riamos":"[[387,11,51],[387,11,88]]","rias":"[[378,11,77],[384,7,13],[387,11,77],[387,11,100]]","rida":"[[378,11,27],[385,0,27],[387,11,27]]","ridas":"[[378,11,19],[385,0,19],[387,11,19]]","ride":"[[387,11,52]]","rides":"[[387,11,65]]","rido":"[[378,11,44],[385,0,44],[387,11,44]]","ridos":"[[378,11,36],[385,0,36],[387,11,36]]","riem":"[[387,11,70]]","rimos":"[[387,11,58],[387,11,60]]","rindo":"[[387,11,118]]","rio":"[[386,7,37],[387,11,75]]","rios":"[[386,7,30]]","rir":"[[387,11,95],[387,11,101],[387,11,111],[387,11,113],[387,11,119]]","rira":"[[387,11,74],[387,11,84]]","riram":"[[387,11,68],[387,11,69]]","riras":"[[387,11,79]]","rirdes":"[[387,11,89],[387,11,107]]","rirei":"[[387,11,71]]","rireis":"[[387,11,61]]","rirem":"[[387,11,92],[387,11,108]]","riremos":"[[387,11,56]]","rires":"[[387,11,98],[387,11,112]]","riria":"[[387,11,48],[387,11,50]]","ririam":"[[387,11,47]]","ririas":"[[387,11,49]]","rirmos":"[[387,11,86],[387,11,106]]","rirá":"[[387,11,81]]","rirás":"[[387,11,76]]","rirão":"[[387,11,66]]","riríamos":"[[387,11,45]]","riríeis":"[[387,11,46]]","ris":"[[387,11,80]]","risse":"[[387,11,96],[387,11,102]]","rissem":"[[387,11,93]]","risses":"[[387,11,99]]","riste":"[[387,11,78],[388,7,37]]","ristes":"[[387,11,63],[388,7,30]]","riu":"[[387,11,83]]","rosto":"[[389,11,75],[390,7,37]]","rostos":"[[390,7,30]]","rua":"[[391,7,20],[393,11,55],[393,11,97],[393,11,103]]","ruas":"[[391,7,13],[393,11,100]]","ruída":"[[392,11,54],[393,11,27],[394,0,27]]","ruídas":"[[393,11,19],[394,0,19]]","ruído":"[[393,11,44],[394,0,44],[394,7,37]]","ruídos":"[[393,11,36],[394,0,36],[394,7,30]]","ríamos":"[[378,11,57],[387,11,57]]","ríeis":"[[378,11,62],[387,11,62]]","ríramos":"[[387,11,59]]","ríreis":"[[387,11,64]]","rísseis":"[[387,11,90]]","ríssemos":"[[387,11,87]]","sabe":"[[395,11,54],[395,11,85]]","sabei":"[[395,11,52]]","sabeis":"[[395,11,65]]","sabem":"[[395,11,70]]","sabemos":"[[395,11,60]]","sabendo":"[[395,11,118]]","saber":"[[395,7,37],[395,11,111],[395,11,113],[395,11,119]]","saberdes":"[[395,11,107]]","saberei":"[[395,11,71]]","sabereis":"[[395,11,61]]","saberem":"[[395,11,108]]","saberemos":"[[395,11,56]]","saberes":"[[395,11,112]]","saberia":"[[395,11,48],[395,11,50]]","saberiam":"[[395,11,47]]","saberias":"[[395,11,49]]","sabermos":"[[395,11,106]]","saberá":"[[395,11,81]]","saberás":"[[395,11,76]]","saberão":"[[395,11,66]]","saberíamos":"[[395,11,45]]","saberíeis":"[[395,11,46]]","sabes":"[[395,11,80]]","sabia":"[[395,11,72],[395,11,82],[396,2,0]]","sabiam":"[[395,11,67]]","sabias":"[[395,11,77]]","sabida":"[[395,11,27],[397,2,0],[398,0,27]]","sabidas":"[[395,11,19],[398,0,19]]","sabido":"[[395,11,44],[398,0,44]]","sabidos":"[[395,11,36],[398,0,36]]","sabor":"[[399,7,37]]","sabores":"[[399,7,30]]","sabíamos":"[[395,11,57]]","sabíeis":"[[395,11,62]]","saem":"[[402,11,70]]","sai":"[[402,11,54],[402,11,85]]","saia":"[[400,7,20],[402,11,55],[402,11,97],[402,11,103]]","saiais":"[[402,11,91]]","saiam":"[[402,11,53],[402,11,94]]","saiamos":"[[402,11,51],[402,11,88]]","saias":"[[400,7,13],[402,11,100]]","saiba":"[[395,11,55],[395,11,97],[395,11,103]]","saibais":"[[395,11,91]]","saibam":"[[395,11,53],[395,11,94]]","saibamos":"[[395,11,51],[395,11,88]]","saibas":"[[395,11,100]]","saindo":"[[402,11,118]]","saio":"[[401,7,37],[402,11,75]]","sair":"[[402,11,95],[402,11,101],[402,11,111],[402,11,113],[402,11,119]]","sairdes":"[[402,11,89],[402,11,107]]","sairei":"[[402,11,71]]","saireis":"[[402,11,61]]","sairemos":"[[402,11,56]]","sairia":"[[402,11,48],[402,11,50]]","sairiam":"[[402,11,47]]","sairias":"[[402,11,49]]","sairmos":"[[402,11,86],[402,11,106]]","sairá":"[[402,11,81]]","sairás":"[[402,11,76]]","sairão":"[[402,11,66]]","sairíamos":"[[402,11,45]]","sairíeis":"[[402,11,46]]","sais":"[[402,11,80],[403,7,30]]","saiu":"[[402,11,83]]","sal":"[[403,7,37]]","sangue":"[[404,7,37]]","sangues":"[[404,7,30]]","saudade":"[[405,7,20]]","saudades":"[[405,7,13]]","saí":"[[402,11,52],[402,11,73]]","saía":"[[402,11,72],[402,11,82]]","saíam":"[[402,11,67]]","saíamos":"[[402,11,57]]","saías":"[[402,11,77]]","saída":"[[402,11,27],[406,7,20],[407,0,27]]","saídas":"[[402,11,19],[406,7,13],[407,0,19]]","saído":"[[402,11,44],[407,0,44]]","saídos":"[[402,11,36],[407,0,36]]","saíeis":"[[402,11,62]]","saímos":"[[402,11,58],[402,11,60]]","saíra":"[[402,11,74],[402,11,84]]","saíram":"[[402,11,68],[402,11,69]]","saíramos":"[[402,11,59]]","saíras":"[[402,11,79]]","saíreis":"[[402,11,64]]","saírem":"[[402,11,92],[402,11,108]]","saíres":"[[402,11,98],[402,11,112]]","saís":"[[402,11,65]]","saísse":"[[402,11,96],[402,11,102]]","saísseis":"[[402,11,90]]","saíssem":"[[402,11,93]]","saíssemos":"[[402,11,87]]","saísses":"[[402,11,99]]","saíste":"[[402,11,78]]","saístes":"[[402,11,63]]","se":"[[408,9,9],[408,9,10],[408,9,11],[408,10,120]]","seca":"[[409,2,0],[410,11,54],[410,11,85],[411,0,20],[411,7,20]]","secas":"[[410,11,80],[411,0,13],[411,7,13]]","seco":"[[410,11,75],[411,0,37],[411,7,37]]","secos":"[[411,0,30],[411,7,30]]","sede":"[[412,11,55],[412,11,97],[412,11,103],[413,7,20],[418,3,52],[418,11,52]]","sei":"[[395,11,75]]","seja":"[[414,4,120],[418,3,55],[418,3,97],[418,3,103],[418,11,55],[418,11,97],[418,11,103]]","sejais":"[[418,3,91],[418,11,91]]","sejam":"[[418,3,53],[418,3,94],[418,11,53],[418,11,94]]","sejamos":"[[418,3,51],[418,3,88],[418,11,51],[418,11,88]]","sejas":"[[418,3,100],[418,11,100]]","sendo":"[[418,3,118],[418,11,118]]","sente":"[[415,11,55],[415,11,97],[415,11,103],[417,11,54],[417,11,85]]","sentem":"[[415,11,53],[415,11,94],[417,11,70]]","sentes":"[[415,11,100],[417,11,80]]","senti":"[[417,11,52],[417,11,73]]","sentia":"[[417,11,72],[417,11,82]]","sentiam":"[[417,11,67]]","sentias":"[[417,11,77]]","sentida":"[[416,0,27],[417,11,27]]","sentidas":"[[416,0,19],[417,11,19]]","sentido":"[[416,0,44],[416,7,37],[417,11,44]]","sentidos":"[[416,0,36],[416,7,30],[417,11,36]]","sentimos":"[[417,11,58],[417,11,60]]","sentindo":"[[417,11,118]]","sentir":"[[417,7,37],[417,11,95],[417,11,101],[417,11,111],[417,11,113],[417,11,119]]","sentira":"[[417,11,74],[417,11,84]]","sentiram":"[[417,11,68],[417,11,69]]","sentiras":"[[417,11,79]]","sentirdes":"[[417,11,89],[417,11,107]]","sentirei":"[[417,11,71]]","sentireis":"[[417,11,61]]","sentirem":"[[417,11,92],[417,11,108]]","sentiremos":"[[417,11,56]]","sentires":"[[417,11,98],[417,11,112]]","sentiria":"[[417,11,48],[417,11,50]]","sentiriam":"[[417,11,47]]","sentirias":"[[417,11,49]]","sentirmos":"[[417,11,86],[417,11,106]]","sentirá":"[[417,11,81]]","sentirás":"[[417,11,76]]","sentirão":"[[417,11,66]]","sentiríamos":"[[417,11,45]]","sentiríeis":"[[417,11,46]]","sentis":"[[417,11,65]]","sentisse":"[[417,11,96],[417,11,102]]","sentissem":"[[417,11,93]]","sentisses":"[[417,11,99]]","sentiste":"[[417,11,78]]","sentistes":"[[417,11,63]]","sentiu":"[[417,11,83]]","sentíamos":"[[417,11,57]]","sentíeis":"[[417,11,62]]","sentíramos":"[[417,11,59]]","sentíreis":"[[417,11,64]]","sentísseis":"[[417,11,90]]","sentíssemos":"[[417,11,87]]","ser":"[[418,3,111],[418,3,113],[418,3,119],[418,7,37],[418,11,111],[418,11,113],[418,11,119]]","serdes":"[[418,3,107],[418,11,107]]","serei":"[[418,3,71],[418,11,71]]","sereis":"[[418,3,61],[418,11,61]]","serem":"[[418,3,108],[418,11,108]]","seremos":"[[418,3,56],[418,11,56]]","seres":"[[418,3,112],[418,7,30],[418,11,112]]","seria":"[[418,3,48],[418,3,50],[418,11,48],[418,11,50],[419,2,0]]","seriam":"[[418,3,47],[418,11,47]]","serias":"[[418,3,49],[418,11,49]]","sermos":"[[418,3,106],[418,11,106]]","será":"[[418,3,81],[418,11,81]]","serás":"[[418,3,76],[418,11,76]]","serão":"[[418,3,66],[418,11,66],[420,7,37]]","seríamos":"[[418,3,45],[418,11,45]]","seríeis":"[[418,3,46],[418,11,46]]","seu":"[[421,5,41],[421,7,37],[421,9,41]]","seus":"[[421,5,34],[421,7,30],[421,9,34]]","sida":"[[418,3,27],[418,11,27],[422,0,27]]","sidas":"[[418,3,19],[418,11,19],[422,0,19]]","sido":"[[418,3,44],[418,11,44],[422,0,44]]","sidos":"[[418,3,36],[418,11,36],[422,0,36]]","silêncio":"[[423,7,37]]","silêncios":"[[423,7,30]]","sinta":"[[417,11,55],[417,11,97],[417,11,103]]","sintais":"[[417,11,91]]","sintam":"[[417,11,53],[417,11,94]]","sintamos":"[[417,11,51],[417,11,88]]","sintas":"[[417,11,100]]","sinto":"[[417,11,75]]","sois":"[[418,3,65],[418,11,65]]","sol":"[[425,7,37]]","som":"[[426,7,37]]","sombra":"[[427,7,20],[428,11,54],[428,11,85]]","sombras":"[[427,7,13],[428,11,80]]","somos":"[[418,3,60],[418,11,60]]","sonho":"[[429,11,75],[430,7,37]]","sonhos":"[[430,7,30]]","sons":"[[426,7,30]]","sorriso":"[[431,7,37]]","sorrisos":"[[431,7,30]]","sou":"[[418,3,75],[418,11,75]]","soube":"[[395,11,73],[395,11,83]]","soubemos":"[[395,11,58]]","souber":"[[395,11,95],[395,11,101]]","soubera":"[[395,11,74],[395,11,84]]","souberam":"[[395,11,68],[395,11,69]]","souberas":"[[395,11,79]]","souberdes":"[[395,11,89]]","souberem":"[[395,11,92]]","souberes":"[[395,11,98]]","soubermos":"[[395,11,86]]","soubesse":"[[395,11,96],[395,11,102]]","soubessem":"[[395,11,93]]","soubesses":"[[395,11,99]]","soubeste":"[[395,11,78]]","soubestes":"[[395,11,63]]","soubéramos":"[[395,11,59]]","soubéreis":"[[395,11,64]]","soubésseis":"[[395,11,90]]","soubéssemos":"[[395,11,87]]","sua":"[[421,5,24],[421,9,24],[432,11,54],[432,11,85]]","suas":"[[421,5,17],[421,9,17],[432,11,80]]","são":"[[418,3,70],[418,11,70],[433,0,37],[433,7,37]]","sê":"[[418,3,54],[418,11,54]]","sóis":"[[424,11,80],[425,7,30]]","tamos":"[[158,3,3]]","tarde":"[[434,11,55],[434,11,97],[434,11,103],[435,2,120],[435,7,20]]","tardes":"[[434,11,100],[435,7,13]]","tava":"[[158,3,6],[436,7,20]]","tavam":"[[158,3,4]]","tem":"[[439,3,54],[439,3,85],[439,11,54],[439,11,85]]","temos":"[[439,3,60],[439,11,60]]","tempo":"[[437,7,37]]","tempos":"[[437,7,30]]","tende":"[[438,11,54],[438,11,85],[439,3,52],[439,11,52]]","tendes":"[[438,11,80],[439,3,65],[439,11,65]]","tendo":"[[438,11,75],[439,3,118],[439,11,118]]","tenha":"[[439,3,55],[439,3,97],[439,3,103],[439,11,55],[439,11,97],[439,11,103]]","tenhais":"[[439,3,91],[439,11,91]]","tenham":"[[439,3,53],[439,3,94],[439,11,53],[439,11,94]]","tenhamos":"[[439,3,51],[439,3,88],[439,11,51],[439,11,88]]","tenhas":"[[439,3,100],[439,11,100]]","tenho":"[[439,3,75],[439,11,75]]","tens":"[[439,3,80],[439,11,80]]","ter":"[[439,3,111],[439,3,113],[439,3,119],[439,11,111],[439,11,113],[439,11,119]]","terdes":"[[439,3,107],[439,11,107]]","terei":"[[439,3,71],[439,11,71]]","tereis":"[[439,3,61],[439,11,61]]","terem":"[[439,3,108],[439,11,108]]","teremos":"[[439,3,56],[439,11,56]]","teres":"[[439,3,112],[439,11,112]]","teria":"[[439,3,48],[439,3,50],[439,11,48],[439,11,50]]","teriam":"[[439,3,47],[439,11,47]]","terias":"[[439,3,49],[439,11,49]]","termina":"[[442,11,54],[442,11,85]]","terminada":"[[440,0,27],[442,11,27]]","terminadas":"[[440,0,19],[442,11,19]]","terminado":"[[440,0,44],[442,11,44]]","terminados":"[[440,0,36],[442,11,36]]","terminai":"[[442,11,52]]","terminais":"[[441,0,105],[441,7,30],[442,11,65]]","terminam":"[[442,11,70]]","terminamos":"[[442,11,58],[442,11,60]]","terminando":"[[442,11,118]]","terminar":"[[442,11,95],[442,11,101],[442,11,111],[442,11,113],[442,11,119]]","terminara":"[[442,11,74],[442,11,84]]","terminaram":"[[442,11,68],[442,11,69]]","terminaras":"[[442,11,79]]","terminardes":"[[442,11,89],[442,11,107]]","terminarei":"[[442,11,71]]","terminareis":"[[442,11,61]]","terminarem":"[[442,11,92],[442,11,108]]","terminaremos":"[[442,11,56]]","terminares":"[[442,11,98],[442,11,112]]","terminaria":"[[442,11,48],[442,11,50]]","terminariam":"[[442,11,47]]","terminarias":"[[442,11,49]]","terminarmos":"[[442,11,86],[442,11,106]]","terminará":"[[442,11,81]]","terminarás":"[[442,11,76]]","terminarão":"[[442,11,66]]","terminaríamos":"[[442,11,45]]","terminaríeis":"[[442,11,46]]","terminas":"[[442,11,80]]","terminasse":"[[442,11,96],[442,11,102]]","terminassem":"[[442,11,93]]","terminasses":"[[442,11,99]]","terminaste":"[[442,11,78]]","terminastes":"[[442,11,63]]","terminava":"[[442,11,72],[442,11,82]]","terminavam":"[[442,11,67]]","terminavas":"[[442,11,77]]","termine":"[[442,11,55],[442,11,97],[442,11,103]]","terminei":"[[442,11,73]]","termineis":"[[442,11,91]]","terminem":"[[442,11,53],[442,11,94]]","terminemos":"[[442,11,51],[442,11,88]]","termines":"[[442,11,100]]","termino":"[[442,11,75]]","terminou":"[[442,11,83]]","termináramos":"[[442,11,59]]","termináreis":"[[442,11,64]]","terminásseis":"[[442,11,90]]","terminássemos":"[[442,11,87]]","terminávamos":"[[442,11,57]]","termináveis":"[[442,11,62]]","termos":"[[439,3,106],[439,11,106],[443,7,30]]","terra":"[[444,7,20]]","terras":"[[444,7,13]]","terá":"[[439,3,81],[439,11,81]]","terás":"[[439,3,76],[439,11,76]]","terão":"[[439,3,66],[439,11,66]]","teríamos":"[[439,3,45],[439,11,45]]","teríeis":"[[439,3,46],[439,11,46]]","teu":"[[445,5,40],[445,7,37],[445,9,40]]","teus":"[[445,5,33],[445,7,30],[445,9,33]]","teve":"[[439,3,83],[439,11,83]]","texto":"[[446,7,37]]","textos":"[[446,7,30]]","tida":"[[439,3,27],[439,11,27],[447,0,27]]","tidas":"[[439,3,19],[439,11,19],[447,0,19]]","tido":"[[439,3,44],[439,11,44],[447,0,44]]","tidos":"[[439,3,36],[439,11,36],[447,0,36]]","tinha":"[[439,3,72],[439,3,82],[439,11,72],[439,11,82]]","tinham":"[[439,3,67],[439,11,67]]","tive":"[[439,3,73],[439,11,73]]","tivemos":"[[439,3,58],[439,11,58]]","tiver":"[[439,3,95],[439,3,101],[439,11,95],[439,11,101]]","tivera":"[[439,3,74],[439,3,84],[439,11,74],[439,11,84]]","tiveram":"[[439,3,68],[439,3,69],[439,11,68],[439,11,69]]","tiveras":"[[439,3,79],[439,11,79]]","tiverdes":"[[439,3,89],[439,11,89]]","tiverem":"[[439,3,92],[439,11,92]]","tiveres":"[[439,3,98],[439,11,98]]","tivermos":"[[439,3,86],[439,11,86]]","tivesse":"[[439,3,96],[439,3,102],[439,11,96],[439,11,102]]","tivessem":"[[439,3,93],[439,11,93]]","tivesses":"[[439,3,99],[439,11,99]]","tiveste":"[[439,3,78],[439,11,78]]","tivestes":"[[439,3,63],[439,11,63]]","tivéramos":"[[439,3,59],[439,11,59]]","tivéreis":"[[439,3,64],[439,11,64]]","tivésseis":"[[439,3,90],[439,11,90]]","tivéssemos":"[[439,3,87],[439,11,87]]","toca":"[[448,7,20],[450,11,54],[450,11,85]]","tocada":"[[449,0,27],[450,11,27]]","tocadas":"[[449,0,19],[450,11,19]]","tocado":"[[449,0,44],[450,11,44]]","tocados":"[[449,0,36],[450,11,36]]","tocai":"[[450,11,52]]","tocais":"[[450,11,65]]","tocam":"[[450,11,70]]","tocamos":"[[450,11,58],[450,11,60]]","tocando":"[[450,11,118]]","tocar":"[[450,7,37],[450,11,95],[450,11,101],[450,11,111],[450,11,113],[450,11,119]]","tocara":"[[450,11,74],[450,11,84]]","tocaram":"[[450,11,68],[450,11,69]]","tocaras":"[[450,11,79]]","tocardes":"[[450,11,89],[450,11,107]]","tocarei":"[[450,11,71]]","tocareis":"[[450,11,61]]","tocarem":"[[450,11,92],[450,11,108]]","tocaremos":"[[450,11,56]]","tocares":"[[450,11,98],[450,11,112]]","tocaria":"[[450,11,48],[450,11,50]]","tocariam":"[[450,11,47]]","tocarias":"[[450,11,49]]","tocarmos":"[[450,11,86],[450,11,106]]","tocará":"[[450,11,81]]","tocarás":"[[450,11,76]]","tocarão":"[[450,11,66]]","tocaríamos":"[[450,11,45]]","tocaríeis":"[[450,11,46]]","tocas":"[[448,7,13],[450,11,80]]","tocasse":"[[450,11,96],[450,11,102]]","tocassem":"[[450,11,93]]","tocasses":"[[450,11,99]]","tocaste":"[[450,11,78]]","tocastes":"[[450,11,63]]","tocava":"[[450,11,72],[450,11,82]]","tocavam":"[[450,11,67]]","tocavas":"[[450,11,77]]","toco":"[[450,11,75],[451,7,37]]","tocou":"[[450,11,83]]","tocáramos":"[[450,11,59]]","tocáreis":"[[450,11,64]]","tocásseis":"[[450,11,90]]","tocássemos":"[[450,11,87]]","tocávamos":"[[450,11,57]]","tocáveis":"[[450,11,62],[452,0,105]]","toque":"[[450,11,55],[450,11,97],[450,11,103],[453,7,37]]","toquei":"[[450,11,73]]","toqueis":"[[450,11,91]]","toquem":"[[450,11,53],[450,11,94]]","toquemos":"[[450,11,51],[450,11,88]]","toques":"[[450,11,100],[453,7,30]]","trabalha":"[[455,11,54],[455,11,85]]","trabalhada":"[[454,0,27],[455,11,27]]","trabalhadas":"[[454,0,19],[455,11,19]]","trabalhado":"[[454,0,44],[455,11,44]]","trabalhados":"[[454,0,36],[455,11,36]]","trabalhai":"[[455,11,52]]","trabalhais":"[[455,11,65]]","trabalham":"[[455,11,70]]","trabalhamos":"[[455,11,58],[455,11,60]]","trabalhando":"[[455,11,118]]","trabalhar":"[[455,11,95],[455,11,101],[455,11,111],[455,11,113],[455,11,119]]","trabalhara":"[[455,11,74],[455,11,84]]","trabalharam":"[[455,11,68],[455,11,69]]","trabalharas":"[[455,11,79]]","trabalhardes":"[[455,11,89],[455,11,107]]","trabalharei":"[[455,11,71]]","trabalhareis":"[[455,11,61]]","trabalharem":"[[455,11,92],[455,11,108]]","trabalharemos":"[[455,11,56]]","trabalhares":"[[455,11,98],[455,11,112]]","trabalharia":"[[455,11,48],[455,11,50]]","trabalhariam":"[[455,11,47]]","trabalharias":"[[455,11,49]]","trabalharmos":"[[455,11,86],[455,11,106]]","trabalhará":"[[455,11,81]]","trabalharás":"[[455,11,76]]","trabalharão":"[[455,11,66]]","trabalharíamos":"[[455,11,45]]","trabalharíeis":"[[455,11,46]]","trabalhas":"[[455,11,80]]","trabalhasse":"[[455,11,96],[455,11,102]]","trabalhassem":"[[455,11,93]]","trabalhasses":"[[455,11,99]]","trabalhaste":"[[455,11,78]]","trabalhastes":"[[455,11,63]]","trabalhava":"[[455,11,72],[455,11,82]]","trabalhavam":"[[455,11,67]]","trabalhavas":"[[455,11,77]]","trabalhe":"[[455,11,55],[455,11,97],[455,11,103]]","trabalhei":"[[455,11,73]]","trabalheis":"[[455,11,91]]","trabalhem":"[[455,11,53],[455,11,94]]","trabalhemos":"[[455,11,51],[455,11,88]]","trabalhes":"[[455,11,100]]","trabalho":"[[455,11,75],[456,7,37]]","trabalhos":"[[456,7,30]]","trabalhou":"[[455,11,83]]","trabalháramos":"[[455,11,59]]","trabalháreis":"[[455,11,64]]","trabalhásseis":"[[455,11,90]]","trabalhássemos":"[[455,11,87]]","trabalhávamos":"[[455,11,57]]","trabalháveis":"[[455,11,62],[457,0,105]]","traga":"[[458,11,54],[458,11,85],[460,11,55],[460,11,97],[460,11,103]]","tragais":"[[458,11,65],[460,11,52],[460,11,91]]","tragam":"[[458,11,70],[460,11,53],[460,11,94]]","tragamos":"[[458,11,58],[458,11,60],[460,11,51],[460,11,88]]","tragas":"[[458,11,80],[460,11,54],[460,11,100]]","trago":"[[458,11,75],[459,7,37],[460,11,75]]","trarei":"[[460,11,71]]","trareis":"[[460,11,61]]","traremos":"[[460,11,56]]","traria":"[[460,11,48],[460,11,50]]","trariam":"[[460,11,47]]","trarias":"[[460,11,49]]","trará":"[[460,11,81]]","trarás":"[[460,11,76]]","trarão":"[[460,11,66]]","traríamos":"[[460,11,45]]","traríeis":"[[460,11,46]]","traz":"[[460,11,54],[460,11,85]]","traze":"[[460,11,54]]","trazei":"[[460,11,52]]","trazeis":"[[460,11,65]]","trazem":"[[460,11,70]]","trazemos":"[[460,11,60]]","trazendo":"[[460,11,118]]","trazer":"[[460,11,111],[460,11,113],[460,11,119]]","trazerdes":"[[460,11,107]]","trazerem":"[[460,11,108]]","trazeres":"[[460,11,112]]","trazermos":"[[460,11,106]]","trazes":"[[460,11,80]]","trazia":"[[460,11,72],[460,11,82]]","traziam":"[[460,11,67]]","trazias":"[[460,11,77]]","trazida":"[[460,11,27],[461,0,27],[461,7,20]]","trazidas":"[[460,11,19],[461,0,19],[461,7,13]]","trazido":"[[460,11,44],[461,0,44],[461,7,37]]","trazidos":"[[460,11,36],[461,0,36],[461,7,30]]","trazíamos":"[[460,11,57]]","trazíeis":"[[460,11,62]]","triste":"[[462,0,110],[462,7,110],[463,2,0]]","tristes":"[[462,0,105],[462,7,105]]","trouxe":"[[460,11,73],[460,11,83]]","trouxemos":"[[460,11,58]]","trouxer":"[[460,11,95],[460,11,101]]","trouxera":"[[460,11,74],[460,11,84]]","trouxeram":"[[460,11,68],[460,11,69]]","trouxeras":"[[460,11,79]]","trouxerdes":"[[460,11,89]]","trouxerem":"[[460,11,92]]","trouxeres":"[[460,11,98]]","trouxermos":"[[460,11,86]]","trouxesse":"[[460,11,96],[460,11,102]]","trouxessem":"[[460,11,93]]","trouxesses":"[[460,11,99]]","trouxeste":"[[460,11,78]]","trouxestes":"[[460,11,63]]","trouxéramos":"[[460,11,59]]","trouxéreis":"[[460,11,64]]","trouxésseis":"[[460,11,90]]","trouxéssemos":"[[460,11,87]]","três":"[[464,7,28],[464,8,104]]","tua":"[[445,5,23],[445,9,23]]","tuas":"[[445,5,16],[445,9,16]]","tá":"[[158,3,7]]","tão":"[[158,3,1],[465,2,120]]","têm":"[[439,3,70],[439,11,70]]","tínhamos":"[[439,3,57],[439,11,57]]","tínheis":"[[439,3,62],[439,11,62]]","tô":"[[158,3,5]]","vades":"[[225,3,91],[225,11,91]]","vai":"[[225,3,54],[225,3,85],[225,11,54],[225,11,85]]","vais":"[[225,3,80],[225,11,80]]","vamo":"[[225,3,2],[225,3,3],[225,3,8],[225,11,2],[225,11,3],[225,11,8]]","vamos":"[[225,3,51],[225,3,60],[225,3,88],[225,11,51],[225,11,60],[225,11,88]]","vazia":"[[466,11,54],[466,11,85],[467,0,20]]","vazias":"[[466,11,80],[467,0,13]]","vazio":"[[466,11,75],[467,0,37],[467,7,37]]","vazios":"[[467,0,30],[467,7,30]]","vede":"[[468,11,55],[468,11,97],[468,11,103],[478,11,52]]","vedes":"[[468,11,100],[478,11,65]]","veem":"[[478,11,70]]","veio":"[[469,11,75],[470,7,37],[495,3,83],[495,11,83]]","veja":"[[478,11,55],[478,11,97],[478,11,103]]","vejais":"[[478,11,91]]","vejam":"[[478,11,53],[478,11,94]]","vejamos":"[[478,11,51],[478,11,88]]","vejas":"[[478,11,100]]","vejo":"[[478,11,75]]","velha":"[[471,0,20],[471,7,20]]","velhas":"[[471,0,13],[471,7,13]]","velho":"[[471,0,37],[471,7,37]]","velhos":"[[471,0,30],[471,7,30]]","vem":"[[495,3,54],[495,3,85],[495,11,54],[495,11,85]]","vemos":"[[478,11,60]]","venda":"[[472,7,20],[473,11,54],[473,11,85],[474,11,55],[474,11,97],[474,11,103]]","vendais":"[[473,11,65],[474,11,91]]","vendam":"[[473,11,70],[474,11,53],[474,11,94]]","vendamos":"[[473,11,58],[473,11,60],[474,11,51],[474,11,88]]","vendas":"[[472,7,13],[473,11,80],[474,11,100]]","vende":"[[473,11,55],[473,11,97],[473,11,103],[474,11,54],[474,11,85]]","vendei":"[[473,11,73],[474,11,52]]","vendeis":"[[473,11,91],[474,11,65]]","vendem":"[[473,11,53],[473,11,94],[474,11,70]]","vendemos":"[[473,11,51],[473,11,88],[474,11,58],[474,11,60]]","vendendo":"[[474,11,118]]","vender":"[[474,11,95],[474,11,101],[474,11,111],[474,11,113],[474,11,119]]","vendera":"[[474,11,74],[474,11,84]]","venderam":"[[474,11,68],[474,11,69]]","venderas":"[[474,11,79]]","venderdes":"[[474,11,89],[474,11,107]]","venderei":"[[474,11,71]]","vendereis":"[[474,11,61]]","venderem":"[[474,11,92],[474,11,108]]","venderemos":"[[474,11,56]]","venderes":"[[474,11,98],[474,11,112]]","venderia":"[[474,11,48],[474,11,50]]","venderiam":"[[474,11,47]]","venderias":"[[474,11,49]]","vendermos":"[[474,11,86],[474,11,106]]","venderá":"[[474,11,81]]","venderás":"[[474,11,76]]","venderão":"[[474,11,66]]","venderíamos":"[[474,11,45]]","venderíeis":"[[474,11,46]]","vendes":"[[473,11,100],[474,11,80]]","vendesse":"[[474,11,96],[474,11,102]]","vendessem":"[[474,11,93]]","vendesses":"[[474,11,99]]","vendeste":"[[474,11,78]]","vendestes":"[[474,11,63]]","vendeu":"[[474,11,83]]","vendi":"[[474,11,73]]","vendia":"[[474,11,72],[474,11,82]]","vendiam":"[[474,11,67]]","vendias":"[[474,11,77]]","vendida":"[[474,11,27],[475,0,27]]","vendidas":"[[474,11,19],[475,0,19]]","vendido":"[[474,11,44],[475,0,44]]","vendidos":"[[474,11,36],[475,0,36]]","vendo":"[[473,11,75],[474,11,75],[478,11,118]]","vendêramos":"[[474,11,59]]","vendêreis":"[[474,11,64]]","vendêsseis":"[[474,11,90]]","vendêssemos":"[[474,11,87]]","vendíamos":"[[474,11,57]]","vendíeis":"[[474,11,62]]","venha":"[[495,3,55],[495,3,97],[495,3,103],[495,11,55],[495,11,97],[495,11,103]]","venhais":"[[495,3,91],[495,11,91]]","venham":"[[495,3,53],[495,3,94],[495,11,53],[495,11,94]]","venhamos":"[[495,3,51],[495,3,88],[495,11,51],[495,11,88]]","venhas":"[[495,3,100],[495,11,100]]","venho":"[[495,3,75],[495,11,75]]","vento":"[[476,11,75],[477,7,37]]","ventos":"[[477,7,30]]","ver":"[[478,7,37],[478,11,111],[478,11,113],[478,11,119]]","verdade":"[[479,7,20]]","verdades":"[[479,7,13]]","verde":"[[480,0,110],[480,7,110]]","verdes":"[[478,11,107],[480,0,105],[480,7,105]]","verei":"[[478,11,71]]","vereis":"[[478,11,61]]","verem":"[[478,11,108]]","veremos":"[[478,11,56]]","veres":"[[478,11,112]]","veria":"[[478,11,48],[478,11,50]]","veriam":"[[478,11,47]]","verias":"[[478,11,49]]","vermelha":"[[481,11,54],[481,11,85],[482,0,20],[482,7,20]]","vermelhas":"[[481,11,80],[482,0,13],[482,7,13]]","vermelho":"[[481,11,75],[482,0,37],[482,7,37]]","vermelhos":"[[482,0,30],[482,7,30]]","vermos":"[[478,11,106]]","verá":"[[478,11,81]]","verás":"[[478,11,76]]","verão":"[[478,11,66],[483,7,37]]","veríamos":"[[478,11,45]]","veríeis":"[[478,11,46]]","vez":"[[485,7,20]]","vezes":"[[485,7,13],[486,11,100]]","vi":"[[478,11,73]]","via":"[[478,11,72],[478,11,82],[487,1,120],[487,7,20]]","viam":"[[478,11,67]]","vias":"[[478,11,77],[487,7,13]]","vida":"[[488,7,20],[489,11,54],[489,11,85]]","vidas":"[[488,7,13],[489,11,80]]","vidro":"[[490,11,75],[491,7,37]]","vidros":"[[491,7,30]]","viemos":"[[495,3,58],[495,11,58]]","vier":"[[495,3,95],[495,3,101],[495,11,95],[495,11,101]]","viera":"[[495,3,74],[495,3,84],[495,11,74],[495,11,84]]","vieram":"[[495,3,68],[495,3,69],[495,11,68],[495,11,69]]","vieras":"[[495,3,79],[495,11,79]]","vierdes":"[[495,3,89],[495,11,89]]","vierem":"[[495,3,92],[495,11,92]]","vieres":"[[495,3,98],[495,11,98]]","viermos":"[[495,3,86],[495,11,86]]","viesse":"[[495,3,96],[495,3,102],[495,11,96],[495,11,102]]","viessem":"[[495,3,93],[495,11,93]]","viesses":"[[495,3,99],[495,11,99]]","vieste":"[[495,3,78],[495,11,78]]","viestes":"[[495,3,63],[495,11,63]]","vim":"[[495,3,73],[495,11,73]]","vimos":"[[478,11,58],[495,3,60],[495,11,60]]","vinda":"[[492,7,20],[493,0,114],[495,3,27],[495,11,27]]","vindas":"[[492,7,13],[493,0,109],[495,3,19],[495,11,19]]","vinde":"[[495,3,52],[495,11,52]]","vindes":"[[495,3,65],[495,11,65]]","vindo":"[[493,0,44],[495,3,44],[495,3,118],[495,11,44],[495,11,118]]","vindos":"[[493,0,36],[495,3,36],[495,11,36]]","vinha":"[[494,7,20],[495,3,72],[495,3,82],[495,11,72],[495,11,82]]","vinham":"[[495,3,67],[495,11,67]]","vir":"[[478,11,95],[478,11,101],[495,3,111],[495,3,113],[495,3,119],[495,11,111],[495,11,113],[495,11,119]]","vira":"[[478,11,74],[478,11,84],[496,7,110],[497,11,54],[497,11,85]]","viram":"[[478,11,68],[478,11,69],[497,11,70]]","viras":"[[478,11,79],[497,11,80]]","virdes":"[[478,11,89],[495,3,107],[495,11,107]]","virei":"[[495,3,71],[495,11,71],[497,11,73]]","vireis":"[[495,3,61],[495,11,61],[497,11,91]]","virem":"[[478,11,92],[495,3,108],[495,11,108],[497,11,53],[497,11,94]]","viremos":"[[495,3,56],[495,11,56],[497,11,51],[497,11,88]]","vires":"[[478,11,98],[495,3,112],[495,11,112],[497,11,100]]","viria":"[[495,3,48],[495,3,50],[495,11,48],[495,11,50]]","viriam":"[[495,3,47],[495,11,47]]","virias":"[[495,3,49],[495,11,49]]","virmos":"[[478,11,86],[495,3,106],[495,11,106]]","virá":"[[495,3,81],[495,11,81]]","virás":"[[495,3,76],[495,11,76]]","virão":"[[495,3,66],[495,11,66]]","viríamos":"[[495,3,45],[495,11,45]]","viríeis":"[[495,3,46],[495,11,46]]","visse":"[[478,11,96],[478,11,102]]","vissem":"[[478,11,93]]","visses":"[[478,11,99]]","vista":"[[478,11,27],[484,11,55],[484,11,97],[484,11,103],[498,7,20],[499,0,27]]","vistas":"[[478,11,19],[484,11,100],[498,7,13],[499,0,19]]","viste":"[[478,11,78]]","vistes":"[[478,11,63]]","visto":"[[478,11,44],[484,11,75],[499,0,44],[499,1,120],[499,7,37]]","vistos":"[[478,11,36],[499,0,36],[499,7,30]]","viu":"[[478,11,83]]","viva":"[[500,2,0],[501,11,54],[501,11,85],[502,11,55],[502,11,97],[502,11,103],[506,0,20],[506,7,20]]","vivais":"[[501,11,65],[502,11,91]]","vivam":"[[501,11,70],[502,11,53],[502,11,94]]","vivamos":"[[501,11,58],[501,11,60],[502,11,51],[502,11,88]]","vivas":"[[501,11,80],[502,11,100],[506,0,13],[506,7,13]]","vive":"[[501,11,55],[501,11,97],[501,11,103],[502,11,54],[502,11,85]]","vivei":"[[501,11,73],[502,11,52]]","viveis":"[[501,11,91],[502,11,65]]","vivem":"[[501,11,53],[501,11,94],[502,11,70]]","vivemos":"[[501,11,51],[501,11,88],[502,11,58],[502,11,60]]","vivendo":"[[502,11,118]]","viver":"[[502,7,37],[502,11,95],[502,11,101],[502,11,111],[502,11,113],[502,11,119]]","vivera":"[[502,11,74],[502,11,84]]","viveram":"[[502,11,68],[502,11,69]]","viveras":"[[502,11,79]]","viverdes":"[[502,11,89],[502,11,107]]","viverei":"[[502,11,71]]","vivereis":"[[502,11,61]]","viverem":"[[502,11,92],[502,11,108]]","viveremos":"[[502,11,56]]","viveres":"[[502,11,98],[502,11,112]]","viveria":"[[502,11,48],[502,11,50]]","viveriam":"[[502,11,47]]","viverias":"[[502,11,49]]","vivermos":"[[502,11,86],[502,11,106]]","viverá":"[[502,11,81]]","viverás":"[[502,11,76]]","viverão":"[[502,11,66]]","viveríamos":"[[502,11,45]]","viveríeis":"[[502,11,46]]","vives":"[[501,11,100],[502,11,80]]","vivesse":"[[502,11,96],[502,11,102]]","vivessem":"[[502,11,93]]","vivesses":"[[502,11,99]]","viveste":"[[502,11,78]]","vivestes":"[[502,11,63]]","viveu":"[[502,11,83]]","vivi":"[[502,11,73],[503,7,37]]","vivia":"[[502,11,72],[502,11,82]]","viviam":"[[502,11,67]]","vivias":"[[502,11,77]]","vivida":"[[502,11,27],[504,2,0],[505,0,27]]","vividas":"[[502,11,19],[505,0,19]]","vivido":"[[502,11,44],[505,0,44]]","vividos":"[[502,11,36],[505,0,36]]","vivo":"[[501,11,75],[502,11,75],[506,0,37],[506,7,37]]","vivêramos":"[[502,11,59]]","vivêreis":"[[502,11,64]]","vivêsseis":"[[502,11,90]]","vivêssemos":"[[502,11,87]]","vivíamos":"[[502,11,57]]","vivíeis":"[[502,11,62]]","viéramos":"[[495,3,59],[495,11,59]]","viéreis":"[[495,3,64],[495,11,64]]","viésseis":"[[495,3,90],[495,11,90]]","viéssemos":"[[495,3,87],[495,11,87]]","volta":"[[507,7,20],[509,11,54],[509,11,85]]","voltada":"[[508,0,27],[509,11,27]]","voltadas":"[[508,0,19],[509,11,19]]","voltado":"[[508,0,44],[509,11,44]]","voltados":"[[508,0,36],[509,11,36]]","voltai":"[[509,11,52]]","voltais":"[[509,11,65]]","voltam":"[[509,11,70]]","voltamos":"[[509,11,58],[509,11,60]]","voltando":"[[509,11,118]]","voltar":"[[509,11,95],[509,11,101],[509,11,111],[509,11,113],[509,11,119]]","voltara":"[[509,11,74],[509,11,84]]","voltaram":"[[509,11,68],[509,11,69]]","voltaras":"[[509,11,79]]","voltardes":"[[509,11,89],[509,11,107]]","voltarei":"[[509,11,71]]","voltareis":"[[509,11,61]]","voltarem":"[[509,11,92],[509,11,108]]","voltaremos":"[[509,11,56]]","voltares":"[[509,11,98],[509,11,112]]","voltaria":"[[509,11,48],[509,11,50]]","voltariam":"[[509,11,47]]","voltarias":"[[509,11,49]]","voltarmos":"[[509,11,86],[509,11,106]]","voltará":"[[509,11,81]]","voltarás":"[[509,11,76]]","voltarão":"[[509,11,66]]","voltaríamos":"[[509,11,45]]","voltaríeis":"[[509,11,46]]","voltas":"[[507,7,13],[509,11,80]]","voltasse":"[[509,11,96],[509,11,102]]","voltassem":"[[509,11,93]]","voltasses":"[[509,11,99]]","voltaste":"[[509,11,78]]","voltastes":"[[509,11,63]]","voltava":"[[509,11,72],[509,11,82]]","voltavam":"[[509,11,67]]","voltavas":"[[509,11,77]]","volte":"[[509,11,55],[509,11,97],[509,11,103]]","voltei":"[[509,11,73]]","volteis":"[[509,11,91]]","voltem":"[[509,11,53],[509,11,94]]","voltemos":"[[509,11,51],[509,11,88]]","voltes":"[[509,11,100]]","volto":"[[509,11,75]]","voltou":"[[509,11,83]]","voltáramos":"[[509,11,59]]","voltáreis":"[[509,11,64]]","voltásseis":"[[509,11,90]]","voltássemos":"[[509,11,87]]","voltávamos":"[[509,11,57]]","voltáveis":"[[509,11,62]]","vossa":"[[510,5,23],[510,9,23]]","vossas":"[[510,5,16],[510,9,16]]","vosso":"[[510,5,40],[510,7,37],[510,9,40]]","vossos":"[[510,5,33],[510,7,30],[510,9,33]]","vou":"[[225,3,75],[225,11,75]]","voz":"[[511,7,20]]","vozes":"[[511,7,13]]","vá":"[[225,3,55],[225,3,97],[225,3,103],[225,11,55],[225,11,97],[225,11,103]]","vás":"[[225,3,100],[225,11,100]]","vão":"[[225,3,53],[225,3,70],[225,3,94],[225,11,53],[225,11,70],[225,11,94],[512,0,37],[512,7,37]]","vê":"[[478,11,54],[478,11,85],[513,7,37]]","vêm":"[[495,3,70],[495,11,70]]","vês":"[[478,11,80],[513,7,30]]","víamos":"[[478,11,57]]","víeis":"[[478,11,62]]","vínhamos":"[[495,3,57],[495,11,57]]","vínheis":"[[495,3,62],[495,11,62]]","víramos":"[[478,11,59]]","víreis":"[[478,11,64]]","vísseis":"[[478,11,90]]","víssemos":"[[478,11,87]]","água":"[[4,11,54],[4,11,85],[514,7,20]]","águas":"[[4,11,80],[514,7,13]]","árvore":"[[515,7,20]]","árvores":"[[515,7,13]]","é":"[[418,3,85],[418,11,85]]","éramos":"[[418,3,57],[418,11,57]]","éreis":"[[418,3,62],[418,11,62]]","és":"[[418,3,80],[418,11,80]]","íamos":"[[225,3,57],[225,11,57]]","íeis":"[[225,3,62],[225,11,62]]","última":"[[516,0,20],[516,7,20]]","últimas":"[[516,0,13],[516,7,13]]","último":"[[516,0,37],[516,7,37]]","últimos":"[[516,0,30],[516,7,30]]"}};}(typeof window!=="undefined"?window:this));

;
/* Fonte: packages/cofre/src/consulta-morfologica.js */
/* Consulta exata do recorte PortiLexicon-UD. Não classifica a palavra no contexto. */
(function(root){
  'use strict';
  var E=root.Escr,own=Object.prototype.hasOwnProperty,data=E.portiLexicon;
  var pos={ADJ:'adjetivo',ADP:'preposição',ADV:'advérbio',AUX:'possível verbo auxiliar',CCONJ:'conjunção coordenativa',DET:'determinante',INTJ:'interjeição',NOUN:'substantivo',NUM:'numeral',PRON:'pronome',SCONJ:'conjunção subordinativa',VERB:'verbo'};
  var traits={
    'Gender=Masc':'masculino','Gender=Fem':'feminino','Number=Sing':'singular','Number=Plur':'plural',
    'Person=1':'1ª pessoa','Person=2':'2ª pessoa','Person=3':'3ª pessoa',
    'Mood=Ind':'indicativo','Mood=Sub':'subjuntivo','Mood=Imp':'imperativo','Mood=Cnd':'condicional',
    'Tense=Pres':'presente','Tense=Past':'pretérito','Tense=Imp':'pretérito imperfeito','Tense=Pqp':'mais-que-perfeito','Tense=Fut':'futuro',
    'VerbForm=Fin':'forma finita','VerbForm=Inf':'infinitivo','VerbForm=Ger':'gerúndio','VerbForm=Part':'particípio',
    'NumType=Card':'cardinal','NumType=Ord':'ordinal','Degree=Sup':'superlativo','Degree=Cmp':'comparativo',
    'Definite=Def':'definido','Definite=Ind':'indefinido','PronType=Art':'artigo','PronType=Dem':'demonstrativo','PronType=Ind':'indefinido','PronType=Int':'interrogativo','PronType=Rel':'relativo','PronType=Prs':'pessoal','Poss=Yes':'possessivo','Reflex=Yes':'reflexivo','Polarity=Neg':'negativo'
  };
  E.lookupMorphology=function(key){
    var rows,out=[],i,r;
    if(typeof key!=='string'||key.length>64||!own.call(data.entries,key)){return [];}
    rows=JSON.parse(data.entries[key]);
    for(i=0;i<rows.length&&i<32;i++){r=rows[i];out.push({lemma:data.lemmas[r[0]],pos:data.tags[r[1]],features:data.features[r[2]]});}
    return out;
  };
  E.describeMorphology=function(reading){
    var out=[pos[reading.pos]||reading.pos],parts=reading.features.split('|'),i;
    for(i=0;i<parts.length;i++){if(parts[i]!=='_'){out.push(traits[parts[i]]||('traço da fonte: '+parts[i]));}}
    return out.join(' · ');
  };
}(typeof window!=='undefined'?window:this));

;
/* Fonte: packages/cofre/src/consulta-lexical.js */
/* Consulta explícita; sentidos e flexões continuam fontes distintas, sem desambiguação. */
(function(root){
  'use strict';
  var E=root.Escr,own=Object.prototype.hasOwnProperty,data=E.ownPtLexicon;
  E.lookupLexeme=function(value){
    var key,morphology,lemmas=[],seen={},senses=[],total=0,missing=[],i,j,lemma,rows,limited=false;
    if(typeof value!=='string'||value.length>64){return {state:'invalid',message:'Consulte uma palavra de até 64 caracteres.'};}
    key=E.reading.canonical(value.replace(/^\s+|\s+$/g,''));
    if(!/^[a-zà-öø-ÿ]+(?:[-'’][a-zà-öø-ÿ]+)*$/.test(key)){return {state:'invalid',message:'Selecione ou digite uma única palavra.'};}
    morphology=E.lookupMorphology?E.lookupMorphology(key):[];
    function add(s){if(!own.call(seen,'$'+s)){seen['$'+s]=true;lemmas.push(s);}}
    // Preserva consulta literal e todas as possibilidades morfológicas do recorte.
    if(own.call(data.entries,key)){add(key);}
    for(i=0;i<morphology.length;i++){add(morphology[i].lemma);}
    if(!lemmas.length){return {state:'uncovered',query:key,message:'Esta forma não está no recorte local. Isso não indica erro de escrita; nem todas as palavras e flexões estão cobertas.'};}
    if(lemmas.length>8){limited=true;}
    for(i=0;i<lemmas.length&&i<8;i++){
      lemma=lemmas[i];
      if(!own.call(data.entries,lemma)){missing.push(lemma);continue;}
      // Um parse por lema consultado, sem índice adicional ou cache residente.
      rows=JSON.parse(data.entries[lemma]);total+=rows.length;
      for(j=0;j<rows.length&&senses.length<24;j++){rows[j].lemma=lemma;senses.push(rows[j]);}
    }
    return {state:'found',query:key,morphology:morphology,lemmas:lemmas,senses:senses,total:total,
      limited:limited||total>senses.length,missingSenseLemmas:missing,
      source:data.source,version:data.version,license:data.license,
      morphologySource:E.portiLexicon?E.portiLexicon.source:null,morphologyVersion:E.portiLexicon?E.portiLexicon.version:null};
  };
}(typeof window!=='undefined'?window:this));

;
/* Fonte: packages/cofre/src/infinitivos.js */
(function (root) {
  'use strict';
  var E = root.Escr, D = E.maturationData, known = {};
  D.infinitiveLemmas.forEach(function (lemma) { known['$' + lemma] = true; });
  /* Recorte vindo de experiment/encore-piso-2012: lema conhecido + preposição
     contígua + sujeito opcional. Não escolhe futuro do subjuntivo por sufixo. */
  function candidates(ts, index, text) {
    var word = E.reading.canonical(ts[index].value), previous = ts[index - 1], subject, p, result = [], lemma, ending, i;
    if (!previous) { return result; }
    subject = D.subjects[E.reading.canonical(previous.value)]; p = index - (subject ? 2 : 1);
    if (p < 0 || D.infinitivePrepositions.indexOf(E.reading.canonical(ts[p].value)) < 0) { return result; }
    for (i = p + 1; i <= index; i += 1) { if (!/^[ \t\u00a0]+$/.test(text.slice(ts[i - 1].end, ts[i].start))) { return result; } }
    if (known['$' + word] && (!subject || subject[1] === 'singular' && (subject[0] === 1 || subject[0] === 3))) {
      result.push([word, subject ? 'infinitivo pessoal: forma singular' : 'infinitivo: leitura contextual', subject ? subject[0] : null, subject ? subject[1] : null]);
    }
    for (i = 0; i < D.infinitiveEndings.length; i += 1) {
      ending = D.infinitiveEndings[i];
      if (word.slice(-ending[0].length) !== ending[0]) { continue; }
      lemma = word.slice(0, -ending[0].length);
      if (!known['$' + lemma] || subject && (subject[0] !== ending[1] || subject[1] !== ending[2])) { continue; }
      result.push([lemma, 'infinitivo pessoal', ending[1], ending[2]]);
    }
    return result;
  }
  E.infinitiveCandidates = candidates;
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/lentes/gramatica.js */
(function (root) {
  'use strict';
  var E = root.Escr, S = E.instruments, D = E.grammarData, V = E.verbData, lexicon = {};
  function has(list, value) { return list.indexOf(value) !== -1; }
  function add(word, cls) {
    var key = '$' + word, list = lexicon[key] || (lexicon[key] = []);
    if (!has(list, cls)) { list.push(cls); }
  }
  Object.keys(D.classes).forEach(function (cls) { D.classes[cls].forEach(function (word) { add(word, cls); }); });
  Object.keys(V.forms).forEach(function (key) { add(key.slice(1), 'verbo'); });
  Object.keys(D.ambiguousVerbs).forEach(function (word) { add(word, 'verbo'); });
  D.nonFinite.forEach(function (word) { add(word, 'verbo'); add(word, 'substantivo'); });
  function readings(word) {
    var key = '$' + word.toLowerCase();
    return { classes: (lexicon[key] || []).slice(), verbs: (V.forms[key] || []).map(function (r) { return r.slice(); }) };
  }
  function morphology(text, cap, target) {
    if (E.contextualMorphology) { return E.contextualMorphology.analyze(text, cap, target); }
    if (target) { throw new Error('O exame da ocorrência precisa do motor contextual.'); }
    var ts = E.reading.tokens(E.protectedText(text)), out = [], i, r, ambiguous, contextual;
    for (i = 0; i < ts.length && out.length < cap; i += 1) {
      r = readings(ts[i].value); contextual = E.infinitiveCandidates(ts, i, text);
      if (contextual.length) {
        out.push(S.finding('morfologia', 'PTBR-MOR-003', text, ts[i].start, ts[i].end,
          'Infinitivo: uma leitura apoiada pelo contexto.',
          'Preposição próxima e lema registrado: ' + contextual.map(function (c) { return c[0] + ', ' + c[1] + (c[2] ? ', ' + c[2] + 'ª pessoa do ' + c[3] : ' sem pessoa escolhida'); }).join('; ') + '.',
          'A construção admite leitura de infinitivo; as possibilidades flexionais seguem na evidência.',
          'Formas homógrafas podem admitir outras leituras fora desta construção. Não se deduz lema desconhecido.',
          'Preposição contígua, com pronome sujeito opcional compatível. Não resolve clíticos, orações intercaladas nem todos os infinitivos acentuados.',
          D.source, { candidates: { classes: ['verbo'], verbs: contextual } }));
        continue;
      }
      if (!r.classes.length) { continue; }
      ambiguous = r.classes.length > 1 || r.verbs.length > 1;
      out.push(S.finding('morfologia', ambiguous ? 'PTBR-MOR-002' : 'PTBR-MOR-001', text, ts[i].start, ts[i].end,
        'Leituras no léxico local: ' + r.classes.join(', ') + '.',
        'A forma escrita consta do recorte local. ' + (r.verbs.length ? 'Paradigmas possíveis: ' + r.verbs.map(function (v) { return v[0] + ', ' + v[1] + ', ' + v[2] + 'ª pessoa do ' + v[3]; }).join('; ') + '.' : 'Não foi deduzida uma classe pela terminação.'),
        'Estas são possibilidades lexicais para observar no contexto, não uma classificação definitiva da passagem.',
        'A mesma forma pode assumir outras classes e funções; formas não finitas também podem ser substantivadas. A lista não esgota a língua.',
        'Dez classes representadas em um léxico pequeno. Palavras desconhecidas ficam sem classificação. Não há correção de concordância ou acentuação por esta lente.',
        D.source, { confidence: ambiguous ? 'insuficiente' : 'moderada', candidates: r }));
    }
    return out;
  }
  function nounPhrase(ts, start, end, subject) {
    if (end <= start) { return false; }
    if (subject && end === start + 1 && has(D.subjectPronouns, ts[start].value)) { return true; }
    if (has(D.classes.artigo, ts[start].value)) { start += 1; }
    if (start >= end || !has(D.classes.substantivo, ts[start].value)) { return false; }
    start += 1;
    if (end - start > 2) { return false; }
    for (; start < end; start += 1) { if (!has(D.classes.adjetivo, ts[start].value)) { return false; } }
    return true;
  }
  function clause(ts) {
    var verbs = [], i, forms, lemmas, v, lemma, end = ts.length, parts, split;
    for (i = 0; i < ts.length; i += 1) {
      forms = V.forms['$' + ts[i].value] || [];
      if (forms.length) { verbs.push({ position: i, forms: forms }); }
    }
    if (verbs.length !== 1) { return []; }
    v = verbs[0].position; forms = verbs[0].forms; lemmas = [];
    forms.forEach(function (r) { if (!has(lemmas, r[0])) { lemmas.push(r[0]); } });
    if (lemmas.length !== 1 || !forms.some(function (r) { return r[1].indexOf('indicativo:') === 0; }) || !nounPhrase(ts, 0, v, true)) { return []; }
    lemma = lemmas[0]; parts = [{ id: '001', role: 'Sujeito', first: 0, last: v }, { id: '002', role: 'Predicado', first: v, last: end }];
    if (end > v + 1 && has(D.finalAdverbs, ts[end - 1].value)) {
      parts.push({ id: '005', role: 'Adjunto adverbial', first: end - 1, last: end }); end -= 1;
    }
    if (has(D.directVerbs, lemma) && nounPhrase(ts, v + 1, end, false)) {
      parts.push({ id: '003', role: 'Objeto direto', first: v + 1, last: end });
    } else if (has(D.linkingVerbs, lemma) && end === v + 2 && has(D.classes.adjetivo, ts[v + 1].value)) {
      parts.push({ id: '004', role: 'Predicativo do sujeito', first: v + 1, last: end });
    } else if (lemma === 'dar') {
      split = -1;
      for (i = v + 2; i < end; i += 1) { if (ts[i].value === 'a') { if (split !== -1) { return []; } split = i; } }
      if (split < 0 || !nounPhrase(ts, v + 1, split, false) || !nounPhrase(ts, split + 1, end, false)) { return []; }
      parts.push({ id: '003', role: 'Objeto direto', first: v + 1, last: split });
      parts.push({ id: '006', role: 'Objeto indireto', first: split, last: end });
    } else if (!(has(D.intransitiveVerbs, lemma) && end === v + 1)) { return []; }
    return parts;
  }
  function syntax(text, cap) {
    if (E.syntaxRelations) { return E.syntaxRelations.analyze(text, cap); }
    var clean = E.protectedText(text), regex = /[^.!?;\n\r]+/g, match, ts, out = [], parts, i, j, usable;
    while ((match = regex.exec(text)) && out.length < cap) {
      /* Uma região protegida invalida a oração inteira, sem juntar os lados da lacuna. */
      if (match[0].length > 1000 || clean.slice(match.index, match.index + match[0].length) !== match[0]) { continue; }
      ts = S.tokens(match[0]); if (!ts.length) { continue; }
      usable = /^\s*$/.test(match[0].slice(0, ts[0].start)) && /^\s*$/.test(match[0].slice(ts[ts.length - 1].end));
      for (j = 1; j < ts.length; j += 1) { if (!/^[ \t\u00a0]+$/.test(match[0].slice(ts[j - 1].end, ts[j].start))) { usable = false; } }
      if (!usable) { continue; }
      parts = clause(ts);
      for (i = 0; i < parts.length && out.length < cap; i += 1) {
        out.push(S.finding('sintaxe', 'PTBR-SIN-' + parts[i].id, text, match.index + ts[parts[i].first].start, match.index + ts[parts[i].last - 1].end,
          parts[i].role + ': uma leitura possível.',
          'A oração inteira cabe no recorte local de sujeito expresso, um verbo finito e complementação conhecida.',
          'Neste arranjo simples, o trecho pode funcionar como ' + parts[i].role.toLowerCase() + '.',
          'A função depende do sentido do verbo e do contexto. Ordem, elipse e criação literária podem sustentar outras leituras.',
          'Não analisa voz passiva, sujeito oculto, coordenação, subordinação, concordância nem palavras desconhecidas. Silêncio significa limite do recorte.',
          D.source, { feature: parts[i].role }));
      }
    }
    return out;
  }
  E.grammar = { readings: readings };
  (E.extensions = E.extensions || []).push(function (register) {
    register({ id: 'morfologia', analyze: morphology, targeted: true }); register({ id: 'sintaxe', analyze: syntax });
  });
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/lentes/concordancia-crase.js */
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

;
/* Fonte: ptbr/morfologia-contextual.js */
/* Classes em contexto, incremento 1. ES5; sem DOM, rede ou escrita no manuscrito. */
(function (root) {
  'use strict';
  var E = root.Escr, own = Object.prototype.hasOwnProperty;
  var version = 'contexto-21-adjetiva', maxChars = 8000, maxTokens = 1600;
  var source = { title: 'Cunha e Cintra, Nova gramática do português contemporâneo, 7ª ed., 2ª impressão, 2017: pp. 191, 219, 289, 314 e 394. Regras computacionais locais de alcance restrito; não são algoritmos da obra.', url: null };
  var extraNouns = ['cobra', 'cobras', 'jogo', 'jogos', 'sonho', 'sonhos', 'trabalho', 'trabalhos', 'olho', 'olhos', 'filho', 'filhos', 'vizinha', 'vizinhas', 'pagamento', 'caminho'];
  var extraForms = {
    '$cobra': [['cobrar', 'indicativo:presente', 3, 'singular']],
    '$cobro': [['cobrar', 'indicativo:presente', 1, 'singular']],
    '$jogo': [['jogar', 'indicativo:presente', 1, 'singular']],
    '$sonho': [['sonhar', 'indicativo:presente', 1, 'singular']],
    '$chegou': [['chegar', 'indicativo:pretérito perfeito', 3, 'singular']],
    '$chegaram': [['chegar', 'indicativo:pretérito perfeito', 3, 'plural'], ['chegar', 'indicativo:pretérito mais-que-perfeito', 3, 'plural']],
    '$terminou': [['terminar', 'indicativo:pretérito perfeito', 3, 'singular']],
    '$atravessou': [['atravessar', 'indicativo:pretérito perfeito', 3, 'singular']]
  };
  var subjects = { '$eu': [1, 'singular'], '$tu': [2, 'singular'], '$ele': [3, 'singular'], '$ela': [3, 'singular'], '$você': [3, 'singular'], '$nós': [1, 'plural'], '$vós': [2, 'plural'], '$eles': [3, 'plural'], '$elas': [3, 'plural'], '$vocês': [3, 'plural'] };
  var articles = ['o', 'a', 'os', 'as'];
  var nominalArticles=articles.concat(['um','uma','uns','umas']);
  var articleFeatures={um:['Masc','Sing'],uma:['Fem','Sing'],uns:['Masc','Plur'],umas:['Fem','Plur'],o:['Masc','Sing'],a:['Fem','Sing'],os:['Masc','Plur'],as:['Fem','Plur']};
  var contractions={do:'o',da:'a',dos:'os',das:'as'};
  var featurePatterns={Gender:/(?:^|\|)Gender=([^|]+)(?:\||$)/,Number:/(?:^|\|)Number=([^|]+)(?:\||$)/,NumType:/(?:^|\|)NumType=([^|]+)(?:\||$)/};
  /* Textos fixos, compartilhados; não configuram nem executam regras. */
  var locutionDescriptions={
  "adjectival": {
    "id": "PTBR-CTX-024",
    "feature": "locução adjetiva",
    "observation": "Artigo e nome com gênero/número reais compatíveis, de/ADP e madeira/papel com NOUN singular real, em unidade completa de quatro palavras. Pares delimitados: mesa/casa/barco de madeira e barco de papel. A hipótese pertence ao grupo de + nome.",
    "interpretation": "A sequência favorece caracterização nominal por locução adjetiva neste recorte. Não identifica material literal, uso figurado, referente ou estrutura sintática geral.",
    "ambiguity": "Componentes e homógrafos preservados; madeira não tem gênero nominal na fonte e nenhum gênero foi inventado. Outros pares, nomes grafados com maiúscula interna, posse, regência, predicação, modificadores e continuações ficam fora.",
    "sourceTitle": "Hipótese computacional local. Fundação CECIERJ, CEJA, Língua Portuguesa, fascículo 2, unidade 4, pp. impressas 14 e 21; Priberam de e UD v2 nmod português, consultados em 06/10/2026. Pares e limites são decisões locais, não algoritmo das fontes.",
    "url": "https://cejarj.cecierj.edu.br/ava_arquivos/material_impresso/fundamental/lingua_portuguesa/ceja_fundamental_lingua_portuguesa_fasciculo_2.pdf"
},
  "adverbial": {
    "id": "PTBR-CTX-017",
    "feature": "locução adverbial",
    "observation": "Quatro componentes lexicais reais e pronome pessoal com indicativo compatível em unidade curta completa. A classe proposta pertence ao grupo, não a cada palavra.",
    "interpretation": "Neste recorte, de vez em quando favorece uma locução adverbial. Não mede frequência nem produz árvore de dependências.",
    "ambiguity": "Citações, grupos sem apoio verbal, continuações e outros usos permanecem abertos. As leituras de de/vez/em/quando são preservadas separadamente.",
    "sourceTitle": "Regra local de locução adverbial. Priberam, verbete vez, e UD v2 fixed, consultados em 06/10/2026; fonte lexical não é parser.",
    "url": "https://dicionario.priberam.org/vez"
  },
  "verbal": {
    "id": "PTBR-CTX-018",
    "feature": "locução verbal",
    "observation": "Pronome pessoal, forma finita de lema poder com Mood=Ind/Cnd e pessoa/número explícitos compatíveis e infinitivo impessoal VERB real, em unidade completa. A classe proposta pertence ao grupo.",
    "interpretation": "Poder + infinitivo favorece uma locução verbal neste recorte. Não decide capacidade, permissão, probabilidade ou verdade da frase.",
    "ambiguity": "Candidatos e homógrafos preservados, incluindo poder/podar/possar. Não converte VERB em AUX, não atribui função auxiliar geral, não cobre cadeias, clíticos, negação ou principal pessoal.",
    "sourceTitle": "Hipótese local para poder + infinitivo. UD v2 aux em português e AUX, consultados em 06/10/2026; anotação lexical não decide função contextual.",
    "url": "https://universaldependencies.org/pt/dep/aux_.html"
  },
  "prepositional": {
    "id": "PTBR-CTX-019",
    "feature": "locução prepositiva",
    "observation": "Perto com ADV real, de com ADP real e nome candidato NOUN em unidade completa. A locução ocupa perto de; o complemento e as classes lexicais dos componentes permanecem separados.",
    "interpretation": "Perto de favorece uma locução prepositiva neste recorte. Não mede distância ou aproximação, não escolhe sentido espacial/figurado nem resolve vínculo sintático.",
    "ambiguity": "NOUN/ADJ/ADV de perto e demais candidatos preservados. NUM/ADV/ADP/conjunção no complemento, contrações, citações, modificadores e unidades incompletas ficam fora deste recorte. O nome não recebe classe contextual por propagação.",
    "sourceTitle": "Hipótese local para perto de + nome. Priberam, verbete perto, e UD v2 case em português, consultados em 06/10/2026. Anotação lexical não é árvore sintática.",
    "url": "https://dicionario.priberam.org/perto"
  },
  "conjunctive": {
    "id": "PTBR-CTX-020",
    "feature": "locução conjuntiva",
    "observation": "Assim/ADV e que/SCONJ reais entre dois pares de pronome pessoal e indicativo com pessoa/número compatíveis, em unidade completa de seis palavras. A hipótese pertence ao grupo assim que.",
    "interpretation": "Neste recorte, assim que favorece locução conjuntiva. Não determina eventos, ordem temporal, verdade ou dependências sintáticas.",
    "ambiguity": "Que conserva PRON/DET/ADV/ADP/CCONJ/SCONJ/INTJ. A presença isolada de que não decide subordinação ou classe contextual. Outras posições, subjuntivo, clíticos, negação, complementos, citações e unidades incompletas ficam fora deste recorte.",
    "sourceTitle": "Hipótese local para assim que. Priberam, verbete assim, e UD v2 mark em português, consultados em 06/10/2026; referências não constituem parser.",
    "url": "https://dicionario.priberam.org/assim"
  }
};
  function has(list, word) { return list.indexOf(word) >= 0; }
  function readings(word) {
    var w = E.reading.canonical(word), r = E.grammar.readings(w), more = extraForms['$' + w] || [];
    if (has(extraNouns, w) && !has(r.classes, 'substantivo')) { r.classes.push('substantivo'); }
    if (more.length) { r.verbs = r.verbs.concat(more); if (!has(r.classes, 'verbo')) { r.classes.push('verbo'); } }
    return r;
  }
  /* A sintaxe/relativas ainda usam readings() legado. A ampliação entra só nesta lente. */
  function lexicalReadings(word) {
    var w=E.reading.canonical(word),r=readings(w),external=E.lookupMorphology?E.lookupMorphology(w):[],i,cls;
    var classes={NOUN:'substantivo',VERB:'verbo',AUX:'verbo',ADJ:'adjetivo',ADV:'advérbio',ADP:'preposição',CCONJ:'conjunção',SCONJ:'conjunção',PRON:'pronome',NUM:'numeral',INTJ:'interjeição'};
    r.portilexicon=external;
    if(own.call(contractions,w)){r.classes.push('contração (preposição + artigo)');}
    for(i=0;i<external.length;i++){
      cls=external[i].pos==='DET'?(/(?:^|\|)PronType=Art(?:\||$)/.test(external[i].features)?'artigo':'determinante (UD)'):classes[external[i].pos];
      if(cls&&!has(r.classes,cls)){r.classes.push(cls);}
    }
    if(!r.classes.length&&E.getLexicoP01){
      var p01=E.getLexicoP01().peekPos(w);
      if(p01&&p01.classes&&p01.classes.length){
        r.p01=p01;
        for(i=0;i<p01.classes.length;i++){
          if(!has(r.classes,p01.classes[i])){r.classes.push(p01.classes[i]);}
        }
      }
    }
    return r;
  }
  function externalFinite(r, agreement) {
    var out=[],rows=r.portilexicon||[],i,row,features,mood,number,person,tense;
    for(i=0;i<rows.length;i++){
      row=rows[i];if(row.pos!=='VERB'&&row.pos!=='AUX'){continue;}
      features='|'+row.features+'|';
      if(features.indexOf('|VerbForm=Fin|')<0){continue;}
      mood=/\|Mood=(Ind|Sub)\|/.exec(features);number=/\|Number=(Sing|Plur)\|/.exec(features);person=/\|Person=([123])\|/.exec(features);
      if(!mood||!number||!person){continue;}
      number=number[1]==='Sing'?'singular':'plural';person=Number(person[1]);
      if(agreement&&(person!==agreement[0]||number!==agreement[1])){continue;}
      tense=/\|Tense=([^|]+)\|/.exec(features);
      var candidate=[row.lemma,(mood[1]==='Ind'?'indicativo':'subjuntivo')+':UD-'+(tense?tense[1]:'sem-tempo'),person,number];
      /* AUX/VERB não escolhem função no contexto nem duplicam a mesma flexão. */
      if(!out.some(function(v){return v.join('|')===candidate.join('|');})){out.push(candidate);}
    }
    return out;
  }
  function finite(r, agreement) {
    return r.verbs.filter(function (v) {
      return /^(indicativo|subjuntivo):/.test(v[1]) && (!agreement || v[2] === agreement[0] && v[3] === agreement[1]);
    }).concat(externalFinite(r,agreement));
  }
  function feature(row,name){var m=featurePatterns[name].exec(row.features);return m?m[1].split(','):[];}
  function nounAgreement(r,article){
    var expected=articleFeatures[article],rows=r.portilexicon||[],i;
    for(i=0;i<rows.length;i++){
      if(rows[i].pos==='NOUN'&&has(feature(rows[i],'Gender'),expected[0])&&has(feature(rows[i],'Number'),expected[1])){return true;}
    }
    return false;
  }
  function nominalAgreement(noun, adjective, article) {
    var expected=articleFeatures[article];
    var ns=noun.portilexicon||[],adjs=adjective.portilexicon||[],i,j,n,a,g;
    for(i=0;i<ns.length;i++){
      n=ns[i];if(n.pos!=='NOUN'||!has(feature(n,'Gender'),expected[0])||!has(feature(n,'Number'),expected[1])){continue;}
      for(j=0;j<adjs.length;j++){
        a=adjs[j];if(a.pos!=='ADJ'||!has(feature(a,'Number'),expected[1])){continue;}
        g=feature(a,'Gender');if(g.length&&!has(g,expected[0])){continue;}
        return {gender:expected[0],number:expected[1],adjectiveGenderMarked:!!g.length};
      }
    }
    return null;
  }
  function pronominalReadings(r,pos){
    return r.portilexicon.filter(function(row){
      return row.pos===pos&&(/(?:^|\|)Poss=Yes(?:\||$)/.test(row.features)||/(?:^|\|)PronType=Dem(?:\||$)/.test(row.features));
    });
  }
  function determinerReadings(r){return pronominalReadings(r,'DET');}
  function determinerAgreement(dets,noun,article){
    var expected=article?articleFeatures[article]:null,rows=noun.portilexicon,i,j,g,n,a,b;
    for(i=0;i<dets.length;i++){
      g=feature(dets[i],'Gender');n=feature(dets[i],'Number');
      for(j=0;j<rows.length;j++){
        if(rows[j].pos!=='NOUN'){continue;}
        for(a=0;a<g.length;a++){for(b=0;b<n.length;b++){
          if(expected&&(expected[0]!==g[a]||expected[1]!==n[b])){continue;}
          if(has(feature(rows[j],'Gender'),g[a])&&has(feature(rows[j],'Number'),n[b])){
            return {kind:/(?:^|\|)Poss=Yes(?:\||$)/.test(dets[i].features)?'possessivo':'demonstrativo',gender:g[a],number:n[b],sourcePos:'DET'};
          }
        }}
      }
    }
    return null;
  }
  function inspect(text) {
    if (typeof text !== 'string') { throw new Error('A análise precisa receber texto.'); }
    var cut = text.slice(0, maxChars), clean = E.protectedText(cut), ts = E.reading.tokens(clean), i, j, k, r, forms, clitic, agreement;
    /* Um token ou contexto truncado não pode produzir leitura contextual. */
    if (cut.length < text.length && ts.length && ts[ts.length - 1].end === cut.length && /[A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f0-9'’\-]/.test(text.charAt(cut.length))) {
      cut = cut.slice(0, ts.pop().start); clean = clean.slice(0, cut.length);
    }
    if (ts.length > maxTokens) { ts = ts.slice(0, maxTokens); cut = cut.slice(0, ts[ts.length - 1].end); clean = clean.slice(0, cut.length); }
    function linked(a, b) { return a >= 0 && b < ts.length && b === a + 1 && /^[ \t\u00a0]+$/.test(text.slice(ts[a].end, ts[b].start)); }
    var locutions=[], blockedNominal = {}, items = ts.map(function (t) {
      var possible = lexicalReadings(t.value);
      return { start: t.start, end: t.end, snippet: text.slice(t.start, t.end), candidates: possible,
        status: possible.classes.length > 1 ? 'ambiguo' : possible.classes.length ? 'lexical' : 'desconhecido',
        selected: null, rule: null, evidence: [] };
    });
    function choose(at, cls, id, evidence, candidates) {
      items[at].status = 'contextual'; items[at].selected = cls; items[at].rule = id;
      items[at].evidence = evidence.map(function (n) { return { start: ts[n].start, end: ts[n].end, snippet: text.slice(ts[n].start, ts[n].end) }; });
      if (candidates) { items[at].compatibleVerbs = candidates; }
    }
    /* Pronome sujeito + [não] + [o/a/os/as] + forma finita compatível. */
    for (i = 0; i < ts.length; i += 1) {
      agreement = subjects['$' + ts[i].value]; if (!agreement) { continue; }
      j = i + 1; clitic = -1; var negativeAt = -1;
      if (!linked(i, j)) { continue; }
      if (ts[j].value === 'não') { negativeAt = j; j += 1; if (!linked(j - 1, j)) { continue; } }
      if (has(articles, ts[j].value)) { clitic = j; j += 1; if (!linked(j - 1, j)) { continue; } }
      forms = finite(items[j].candidates, agreement);
      if (!forms.length) { continue; }
      choose(j, 'verbo', 'PTBR-CTX-001', [i, j], forms);
      if (clitic >= 0) { choose(clitic, 'pronome', 'PTBR-CTX-003', [i, clitic, j]); }
      /* Não pré-verbal: compõe o apoio já reconhecido, sem decidir alcance. */
      if(negativeAt>=0&&unitStart(i)&&forms.some(function(form){return /^indicativo:/.test(form[1]);})&&items[negativeAt].candidates.portilexicon.some(function(row){return row.pos==='ADV';})){
        var negativeSupport=clitic>=0?[i,negativeAt,clitic,j]:[i,negativeAt,j];
        choose(negativeAt,'advérbio','PTBR-CTX-014',negativeSupport);
        items[negativeAt].negation={kind:'preverbal',resolution:'hypothesis',scopeResolved:false};
      }
    }
    /* Possessivo/demonstrativo + nome contíguo; artigo definido opcional.
     * DET é a categoria da fonte, sem converter automaticamente todo pronome. */
    for(i=0;i<ts.length;i++){
      var dets=determinerReadings(items[i].candidates);
      if(!dets.length){continue;}
      var previousArticle=i>0&&linked(i-1,i)&&has(articles,ts[i-1].value)?i-1:-1;
      /* O meu / a minha não viram nome por fallback quando falta o núcleo. */
      if(previousArticle>=0){blockedNominal[previousArticle]=true;}
      j=i+1;
      if(!linked(i,j)||items[i].status==='contextual'||items[j].status==='contextual'||previousArticle>=0&&items[previousArticle].status==='contextual'){continue;}
      r=items[j].candidates;
      /* Não também é NOUN no léxico. Antes de verbo finito (clítico opcional),
       * conservar a leitura aberta/negativa em vez de criar um nome por DET. */
      var negativeVerbAt=j+1;
      if(linked(j,negativeVerbAt)&&has(articles,ts[negativeVerbAt].value)){negativeVerbAt++;}
      if(ts[j].value==='não'&&has(r.classes,'advérbio')&&linked(j,j+1)&&linked(negativeVerbAt-1,negativeVerbAt)&&finite(items[negativeVerbAt].candidates).length){continue;}
      /* Minha velha casa: não escolher o adjetivo como nome intermediário. */
      if(has(r.classes,'adjetivo')&&linked(j,j+1)&&has(items[j+1].candidates.classes,'substantivo')){continue;}
      var detMatch=determinerAgreement(dets,r,previousArticle>=0?ts[previousArticle].value:null);
      if(!detMatch){continue;}
      var detSupport=previousArticle>=0?[previousArticle,i,j]:[i,j];
      choose(i,'determinante (UD)','PTBR-CTX-008',detSupport);
      choose(j,'substantivo','PTBR-CTX-008',detSupport);
      items[i].nominalDeterminer=detMatch;items[j].nominalDeterminer=detMatch;
      if(previousArticle>=0){choose(previousArticle,'artigo','PTBR-CTX-008',detSupport);items[previousArticle].nominalDeterminer=detMatch;}
    }
    /* Sem nome expresso: início do recorte ou após .!?;:.
     * Demonstrativo admite hipótese PRON; artigo + possessivo registra a incerteza. */
    function unitStart(at){
      var gap=text.slice(at?ts[at-1].end:0,ts[at].start);
      return at===0?/^[ \t\r\n\u00a0]*$/.test(gap):/[.!?;:][ \t\r\n\u00a0]*$/.test(gap);
    }
    for(i=0;i<ts.length;i++){
      if(items[i].status==='contextual'){continue;}
      var pronouns=pronominalReadings(items[i].candidates,'PRON');
      if(!pronouns.length){continue;}
      var preceding=i>0&&linked(i-1,i)&&has(articles,ts[i-1].value)?i-1:-1;
      if(!unitStart(preceding>=0?preceding:i)){continue;}
      if(preceding>=0&&items[preceding].status==='contextual'){continue;}
      j=i+1;
      if(!linked(i,j)){continue;}
      var negative=ts[j].value==='não';
      if(negative){j++;if(!linked(j-1,j)){continue;}}
      if(has(items[j].candidates.classes,'substantivo')||items[j].status==='contextual'){continue;}
      for(var pi=0;pi<pronouns.length;pi++){
        var row=pronouns[pi],poss=/(?:^|\|)Poss=Yes(?:\||$)/.test(row.features);
        if(poss?preceding<0:preceding>=0){continue;}
        var nums=feature(row,'Number');
        for(var ni=0;ni<nums.length;ni++){
          if(nums[ni]!=='Sing'&&nums[ni]!=='Plur'){continue;}
          if(poss&&(articleFeatures[ts[preceding].value][1]!==nums[ni]||!has(feature(row,'Gender'),articleFeatures[ts[preceding].value][0]))){continue;}
          forms=finite(items[j].candidates,[3,nums[ni]==='Sing'?'singular':'plural']);
          if(!forms.length){continue;}
          var useSupport=preceding>=0?[preceding,i]:[i];
          if(negative){useSupport.push(i+1);}useSupport.push(j);
          if(poss){
            items[i].status='ambiguo';items[i].rule='PTBR-CTX-010';
            items[i].evidence=useSupport.map(function(at){return {start:ts[at].start,end:ts[at].end,snippet:text.slice(ts[at].start,ts[at].end)};});
          }else{choose(i,'pronome','PTBR-CTX-009',useSupport);}
          items[i].standaloneUse={kind:poss?'possessivo':'demonstrativo',resolution:poss?'open':'hypothesis',number:nums[ni],referenceResolved:false};
          break;
        }
        if(items[i].standaloneUse){break;}
      }
    }
    /* Grupo de três palavras: artigo + nome/adjetivo, nas duas ordens.
     * As duas ordens possíveis ou verbo finito no lugar do adjetivo impedem decisão. */
    for(i=0;i+2<ts.length;i++){
      if(blockedNominal[i]||!has(nominalArticles,ts[i].value)||!linked(i,i+1)||!linked(i+1,i+2)){continue;}
      if(items[i].status==='contextual'||items[i+1].status==='contextual'||items[i+2].status==='contextual'){continue;}
      var left=items[i+1].candidates,right=items[i+2].candidates;
      var post=has(left.classes,'substantivo')&&has(right.classes,'adjetivo');
      var pre=has(left.classes,'adjetivo')&&has(right.classes,'substantivo');
      if(!post&&!pre){continue;}
      if(post&&pre){blockedNominal[i]=true;items[i].nominalAmbiguity=true;items[i+1].nominalAmbiguity=true;items[i+2].nominalAmbiguity=true;continue;}
      var nounAt=post?i+1:i+2,adjAt=post?i+2:i+1;
      if(finite(items[adjAt].candidates).length){continue;}
      var match=nominalAgreement(items[nounAt].candidates,items[adjAt].candidates,ts[i].value);
      if(!match){continue;}
      choose(i,'artigo','PTBR-CTX-006',[i,nounAt,adjAt]);
      choose(nounAt,'substantivo','PTBR-CTX-006',[i,nounAt,adjAt]);
      choose(adjAt,'adjetivo','PTBR-CTX-006',[i,nounAt,adjAt]);
      items[i].nominalAgreement=match;items[nounAt].nominalAgreement=match;items[adjAt].nominalAgreement=match;
    }
    /* Compõe dois grupos já resolvidos por 006, apenas na ordem artigo/nome/adjetivo.
     * Exige gênero explícito também no adjetivo; homógrafos verbais, inclusive
     * particípios, ficam em aberto. Sete tokens e limites completos, sem parser. */
    for(i=0;i+6<ts.length;i++){
      if(!has(['e','ou'],ts[i+3].value)||!unitStart(i)||!unitEnd(i+6)){continue;}
      var modifiedSupport=[],modifiedBlocked=false;
      for(k=i;k<=i+6;k++){
        modifiedSupport.push(k);
        if(blockedNominal[k]||k>i&&!linked(k-1,k)){modifiedBlocked=true;}
        if(k===i+3?items[k].status==='contextual':items[k].rule!=='PTBR-CTX-006'){modifiedBlocked=true;}
      }
      if(modifiedBlocked){continue;}
      for(j=i;j<=i+4;j+=4){
        if(items[j].selected!=='artigo'||items[j+1].selected!=='substantivo'||items[j+2].selected!=='adjetivo'||
          !items[j].nominalAgreement.adjectiveGenderMarked||has(items[j+2].candidates.classes,'verbo')){modifiedBlocked=true;}
      }
      if(modifiedBlocked){continue;}
      for(k=i;k<=i+6;k++){
        var modifiedRole=k===i+3?'conectivo':k===i||k===i+4?'artigo':k===i+2||k===i+6?'modificador':'constituinte';
        choose(k,modifiedRole==='conectivo'?'conjunção':items[k].selected,'PTBR-CTX-013',modifiedSupport);
        items[k].nominalCoordination={connector:ts[i+3].value,role:modifiedRole,articles:true,postposedAdjectives:true,featuresChecked:true,resolution:'hypothesis',syntaxResolved:false};
      }
    }
    /* Artigo + nome + de/[artigo] ou contração + nome + apoio finito.
     * Janela de 5/6 tokens; não atravessa modificadores nem escolhe vínculo sintático. */
    for(i=0;i+4<ts.length;i++){
      if(!has(nominalArticles,ts[i].value)||blockedNominal[i]||!nounAgreement(items[i+1].candidates,ts[i].value)){continue;}
      var bridge=i+2,tail=bridge+1,tailArticle=null,articleAt=-1;
      if(own.call(contractions,ts[bridge].value)){tailArticle=contractions[ts[bridge].value];}
      else if(ts[bridge].value==='de'){
        if(has(nominalArticles,ts[tail].value)){articleAt=tail;tailArticle=ts[tail].value;tail++;}
      }else{continue;}
      var after=tail+1,connected=true,occupied=false,support=[];
      if(after>=ts.length){continue;}
      for(k=i;k<=after;k++){
        support.push(k);
        if(k>i&&!linked(k-1,k)){connected=false;}
        if(k<after&&items[k].status==='contextual'){occupied=true;}
      }
      if(!connected||occupied){continue;}
      var tailReadings=items[tail].candidates;
      if(!has(tailReadings.classes,'substantivo')){continue;}
      var tailHasRows=tailReadings.portilexicon.some(function(row){return row.pos==='NOUN';});
      if(tailArticle&&tailHasRows&&!nounAgreement(tailReadings,tailArticle)){continue;}
      /* Sem traços externos, só aceitar nome lexical sem alternativa verbal. */
      if(!tailHasRows&&(tailReadings.classes.length!==1||finite(tailReadings).length)){continue;}
      agreement=[3,articleFeatures[ts[i].value][1]==='Sing'?'singular':'plural'];
      forms=finite(items[after].candidates,agreement);
      if(!forms.length||has(items[after].candidates.classes,'substantivo')){continue;}
      var details={introducedBy:ts[bridge].value,headFeaturesChecked:true,complementFeaturesChecked:!!tailArticle&&tailHasRows};
      choose(i,'artigo','PTBR-CTX-007',support);
      choose(i+1,'substantivo','PTBR-CTX-007',support);
      choose(bridge,tailArticle&&articleAt<0?'contração (preposição + artigo)':'preposição','PTBR-CTX-007',support);
      if(articleAt>=0){choose(articleAt,'artigo','PTBR-CTX-007',support);}
      choose(tail,'substantivo','PTBR-CTX-007',support);
      for(k=i;k<=tail;k++){items[k].nominalComplement=details;}
    }
    /* Dois constituintes artigo + nome, separados por e/ou. Janela de cinco
     * tokens, completa e sem modificadores. Traços conferidos em cada par,
     * nunca entre os dois núcleos. Não decide concordância do conjunto.
     * Dois artigos definidos com duas classes nominais não exclusivas ficam
     * em aberto (o canto e o trabalho também admite leitura com clíticos). */
    for(i=0;i+4<ts.length;i++){
      if(!has(nominalArticles,ts[i].value)||!has(['e','ou'],ts[i+2].value)||!has(nominalArticles,ts[i+3].value)||!unitStart(i)||!unitEnd(i+4)){continue;}
      var coordSupport=[],coordBlocked=false;
      for(k=i;k<=i+4;k++){
        coordSupport.push(k);
        if(items[k].status==='contextual'||blockedNominal[k]||k>i&&!linked(k-1,k)){coordBlocked=true;}
      }
      if(coordBlocked||!nounAgreement(items[i+1].candidates,ts[i].value)||!nounAgreement(items[i+4].candidates,ts[i+3].value)){continue;}
      if(has(articles,ts[i].value)&&has(articles,ts[i+3].value)&&items[i+1].candidates.classes.length!==1&&items[i+4].candidates.classes.length!==1){continue;}
      for(k=i;k<=i+4;k++){
        var coordRole=k===i+2?'conectivo':k===i||k===i+3?'artigo':'constituinte';
        choose(k,coordRole==='conectivo'?'conjunção':coordRole==='artigo'?'artigo':'substantivo','PTBR-CTX-012',coordSupport);
        items[k].nominalCoordination={connector:ts[i+2].value,role:coordRole,articles:true,featuresChecked:true,resolution:'hypothesis',syntaxResolved:false};
      }
    }
    /* Cardinal + nome plural: unidade completa, inventário nominal delimitado.
     * NumType não é Number: a pluralidade vem apenas do NOUN da fonte.
     * Homógrafos ficam no resultado; nenhum valor ou função sintática é atribuído. */
    for(i=0;i+1<ts.length;i++){
      if(!has(['dois','duas','três'],ts[i].value)||!linked(i,i+1)||!unitStart(i)||!unitEnd(i+1)){continue;}
      if(items[i].status==='contextual'||items[i+1].status==='contextual'||blockedNominal[i]||blockedNominal[i+1]){continue;}
      var numeralRows=items[i].candidates.portilexicon,numberNouns=items[i+1].candidates.portilexicon,numeralMatch=null,ni,nj;
      for(ni=0;ni<numeralRows.length;ni++){
        if(numeralRows[ni].pos!=='NUM'||!has(feature(numeralRows[ni],'NumType'),'Card')){continue;}
        var numeralGender=feature(numeralRows[ni],'Gender');
        if(ts[i].value!=='três'&&!numeralGender.length){continue;}
        for(nj=0;nj<numberNouns.length;nj++){
          var numberNoun=numberNouns[nj];
          if(numberNoun.pos!=='NOUN'||!has(['livro','casa','jardim','flor','mesa','mulher','homem'],numberNoun.lemma)||!has(feature(numberNoun,'Number'),'Plur')){continue;}
          if(numeralGender.length&&!numeralGender.some(function(g){return has(feature(numberNoun,'Gender'),g);})){continue;}
          numeralMatch={numType:'Card',nounNumber:'Plur',numeralGenderMarked:!!numeralGender.length,resolution:'hypothesis',syntaxResolved:false,quantityResolved:false};
          break;
        }
        if(numeralMatch){break;}
      }
      if(!numeralMatch){continue;}
      choose(i,'numeral','PTBR-CTX-015',[i,i+1]);
      choose(i+1,'substantivo','PTBR-CTX-015',[i,i+1]);
      items[i].nominalNumeral=numeralMatch;items[i+1].nominalNumeral=numeralMatch;
    }
    /* Artigo definido + nome conhecido. Homógrafo verbal requer contexto à direita. */
    for (i = 0; i + 1 < ts.length; i += 1) {
      if (blockedNominal[i] || !has(articles, ts[i].value) || items[i].status === 'contextual' || !linked(i, i + 1)) { continue; }
      j = i + 1; r = items[j].candidates;
      if (!has(r.classes, 'substantivo') || has(E.grammarData.nonFinite, ts[j].value) || items[j].status === 'contextual') { continue; }
      if (finite(r).length) {
        k = j + 1;
        if (!linked(j, k) || !finite(items[k].candidates).length || has(items[k].candidates.classes, 'substantivo')) { continue; }
        /* Não transformar a sequência eu o canto em um grupo nominal. */
        if (i > 0 && linked(i - 1, i) && own.call(subjects, '$' + ts[i - 1].value)) { continue; }
      }
      choose(i, 'artigo', 'PTBR-CTX-002', [i, j]);
      choose(j, 'substantivo', 'PTBR-CTX-002', finite(r).length ? [i, j, j + 1] : [i, j]);
    }
    /* Par nominal completo: nome + e/ou + nome, sem modificadores.
     * Um dos nomes precisa ter apenas a classe nominal no inventário.
     * Não encadear pares, absorver orações ou sobrescrever regras anteriores. */
    function unitEnd(at){
      var gap=text.slice(ts[at].end,at+1<ts.length?ts[at+1].start:cut.length);
      return /^[ \t\u00a0]*[.!?;:]/.test(gap)||at===ts.length-1&&cut.length===text.length&&/^[ \t\r\n\u00a0]*$/.test(gap);
    }
    /* Que integrante com saber/dizer: dois apoios indicativos reais. */
    for(i=0;i+4<ts.length;i++){
      if(ts[i+2].value!=='que'||items[i+2].status==='contextual'||!unitStart(i)||!unitEnd(i+4)){continue;}
      agreement=subjects['$'+ts[i].value];var rightAgreement=subjects['$'+ts[i+3].value];
      if(!agreement||!rightAgreement){continue;}
      var queLinked=true;for(j=i;j<i+4;j++){if(!linked(j,j+1)){queLinked=false;break;}}
      if(!queLinked||!items[i+2].candidates.portilexicon.some(function(row){return row.pos==='SCONJ';})){continue;}
      forms=externalFinite(items[i+1].candidates,agreement).filter(function(form){return /^indicativo:/.test(form[1])&&has(['saber','dizer'],form[0]);});
      var rightForms=externalFinite(items[i+4].candidates,rightAgreement).filter(function(form){return /^indicativo:/.test(form[1]);});
      if(!forms.length||!rightForms.length){continue;}
      choose(i+2,'conjunção','PTBR-CTX-023',[i,i+1,i+2,i+3,i+4]);
      items[i+2].integratingQue={kind:'integrante com saber/dizer',truthResolved:false,syntaxResolved:false};
    }
    /* Se pronominal: terceira pessoa explícita e indicativo real. */
    for(i=0;i+2<ts.length;i++){
      agreement=subjects['$'+ts[i].value];
      if(!agreement||agreement[0]!==3||ts[i+1].value!=='se'||items[i+1].status==='contextual'||!unitStart(i)||!unitEnd(i+2)||!linked(i,i+1)||!linked(i+1,i+2)){continue;}
      if(!items[i+1].candidates.portilexicon.some(function(row){return row.pos==='PRON'&&/(?:^|\|)Person=3(?:\||$)/.test(row.features)&&/(?:^|\|)PronType=Prs(?:\||$)/.test(row.features);})){continue;}
      forms=externalFinite(items[i+2].candidates,agreement).filter(function(form){return /^indicativo:/.test(form[1]);});
      if(!forms.length){continue;}
      choose(i+1,'pronome','PTBR-CTX-022',[i,i+1,i+2]);
      items[i+1].pronominalSe={caseResolved:false,reflexivityResolved:false,voiceResolved:false,syntaxResolved:false};
    }
    /* Como interrogativo direto: três tokens e fronteira ? explícita. */
    for(i=0;i+2<ts.length;i++){
      if(ts[i].value!=='como'||items[i].status==='contextual'||!unitStart(i)||!linked(i,i+1)||!linked(i+1,i+2)){continue;}
      agreement=subjects['$'+ts[i+1].value];if(!agreement){continue;}
      if(!/^[ \t\u00a0]*\?/.test(text.slice(ts[i+2].end,i+3<ts.length?ts[i+3].start:cut.length))){continue;}
      if(!items[i].candidates.portilexicon.some(function(row){return row.pos==='ADV';})){continue;}
      forms=externalFinite(items[i+2].candidates,agreement).filter(function(form){return /^indicativo:/.test(form[1]);});
      if(!forms.length){continue;}
      choose(i,'advérbio','PTBR-CTX-021',[i,i+1,i+2]);
      items[i].interrogative={kind:'modo em pergunta direta',sourcePronTypeMarked:false,intentionResolved:false,syntaxResolved:false};
    }
    for(i=0;i+2<ts.length;i++){
      if(!has(['e','ou'],ts[i+1].value)||!linked(i,i+1)||!linked(i+1,i+2)||!unitStart(i)||!unitEnd(i+2)){continue;}
      if(items[i].status==='contextual'||items[i+1].status==='contextual'||items[i+2].status==='contextual'){continue;}
      var first=items[i].candidates,last=items[i+2].candidates;
      var firstNoun=first.portilexicon.some(function(row){return row.pos==='NOUN';});
      var lastNoun=last.portilexicon.some(function(row){return row.pos==='NOUN';});
      if(!firstNoun||!lastNoun||first.classes.length!==1&&last.classes.length!==1){continue;}
      for(k=i;k<=i+2;k++){
        choose(k,k===i+1?'conjunção':'substantivo','PTBR-CTX-011',[i,i+1,i+2]);
        items[k].nominalCoordination={connector:ts[i+1].value,role:k===i+1?'conectivo':'constituinte',resolution:'hypothesis',syntaxResolved:false};
      }
    }
    /* Interjeições lexicais isoladas: a pontuação apoia a fronteira,
     * mas não cria INTJ para nomes/adjetivos ou deduz emoção/intenção. */
    for(i=0;i<ts.length;i++){
      if(items[i].status==='contextual'||!has(['ah','oh'],ts[i].value)||!unitStart(i)){continue;}
      if(!items[i].candidates.portilexicon.some(function(row){return row.pos==='INTJ';})){continue;}
      var interjectionGap=text.slice(ts[i].end,i+1<ts.length?ts[i+1].start:cut.length);
      var interjectionBoundary=/^([ \t\u00a0]*)([!?])/.exec(interjectionGap);
      if(!interjectionBoundary){continue;}
      choose(i,'interjeição','PTBR-CTX-016',[i]);
      var punctuationStart=ts[i].end+interjectionBoundary[1].length;
      items[i].evidence.push({start:punctuationStart,end:punctuationStart+1,snippet:text.slice(punctuationStart,punctuationStart+1)});
      items[i].interjection={kind:'isolated',resolution:'hypothesis',emotionResolved:false,intentionResolved:false};
    }
    /* Grupos separados dos componentes, emitidos na ordem do original.
     * Não chama Sintaxe nem transforma POS lexical em função auxiliar. */
    for(i=0;i<ts.length;i++){
      if(i+3<ts.length&&has(nominalArticles,ts[i].value)&&ts[i+2].value==='de'&&has(['madeira','papel'],ts[i+3].value)&&unitStart(i)&&unitEnd(i+3)&&linked(i,i+1)&&linked(i+1,i+2)&&linked(i+2,i+3)){
        var material=ts[i+3].value,headRows=items[i+1].candidates.portilexicon,expectedHead=articleFeatures[ts[i].value];
        var lowerNames=items[i+1].snippet===items[i+1].snippet.toLowerCase()&&items[i+3].snippet===items[i+3].snippet.toLowerCase();
        var objectSupport=headRows.some(function(row){return row.pos==='NOUN'&&has(material==='madeira'?['mesa','casa','barco']:['barco'],row.lemma)&&has(feature(row,'Gender'),expectedHead[0])&&has(feature(row,'Number'),expectedHead[1]);});
        var materialSupport=items[i+3].candidates.portilexicon.some(function(row){return row.pos==='NOUN'&&row.lemma===material&&has(feature(row,'Number'),'Sing');});
        var materialDe=items[i+2].candidates.portilexicon.some(function(row){return row.pos==='ADP';});
        if(lowerNames&&objectSupport&&materialSupport&&materialDe){
          var materialEvidence=[],materialComponents=[];
          for(k=i;k<=i+3;k++){
            materialEvidence.push({start:ts[k].start,end:ts[k].end,snippet:text.slice(ts[k].start,ts[k].end)});
            if(k>=i+2){materialComponents.push({snippet:items[k].snippet,readings:items[k].candidates.portilexicon});}
          }
          locutions.push({at:i+2,start:ts[i+2].start,end:ts[i+3].end,kind:'adjectival',components:materialComponents,context:materialEvidence,order:'after-noun'});
        }
      }
      if(i+2<ts.length&&own.call(subjects,'$'+ts[i].value)&&unitStart(i)&&unitEnd(i+2)&&linked(i,i+1)&&linked(i+1,i+2)){
        var modalSubject=subjects['$'+ts[i].value];
        var modalSupport=items[i+1].candidates.portilexicon.some(function(row){
          var f='|'+row.features+'|';
          return row.lemma==='poder'&&(row.pos==='VERB'||row.pos==='AUX')&&/\|Mood=(Ind|Cnd)\|/.test(f)&&f.indexOf('|VerbForm=Fin|')>=0&&f.indexOf('|Person='+modalSubject[0]+'|')>=0&&f.indexOf('|Number='+(modalSubject[1]==='singular'?'Sing':'Plur')+'|')>=0;
        });
        var mainSupport=items[i+2].candidates.portilexicon.some(function(row){return row.pos==='VERB'&&row.features==='VerbForm=Inf'&&!has(['poder','dever','ter','haver','ser','estar','ir'],row.lemma);});
        if(modalSupport&&mainSupport){
          var modalEvidence=[],modalComponents=[];
          for(k=i;k<=i+2;k++){
            modalEvidence.push({start:ts[k].start,end:ts[k].end,snippet:text.slice(ts[k].start,ts[k].end)});
            if(k>i){modalComponents.push({snippet:items[k].snippet,readings:items[k].candidates.portilexicon});}
          }
          locutions.push({at:i+1,start:ts[i+1].start,end:ts[i+2].end,kind:'verbal',components:modalComponents,context:modalEvidence,order:'modal-infinitive'});
        }
      }
      if(i+2<ts.length&&ts[i].value==='perto'&&ts[i+1].value==='de'&&unitStart(i)&&unitEnd(i+2)&&linked(i,i+1)&&linked(i+1,i+2)){
        var nearSupport=items[i].candidates.portilexicon.some(function(row){return row.pos==='ADV';});
        var deSupport=items[i+1].candidates.portilexicon.some(function(row){return row.pos==='ADP';});
        var complementRows=items[i+2].candidates.portilexicon;
        var complementSupport=complementRows.some(function(row){return row.pos==='NOUN';})&&!complementRows.some(function(row){return has(['NUM','ADV','ADP','CCONJ','SCONJ'],row.pos);});
        if(nearSupport&&deSupport&&complementSupport){
          var nearEvidence=[],nearComponents=[];
          for(k=i;k<=i+2;k++){
            nearEvidence.push({start:ts[k].start,end:ts[k].end,snippet:text.slice(ts[k].start,ts[k].end)});
            if(k<i+2){nearComponents.push({snippet:items[k].snippet,readings:items[k].candidates.portilexicon});}
          }
          locutions.push({at:i,start:ts[i].start,end:ts[i+1].end,kind:'prepositional',components:nearComponents,context:nearEvidence,order:'before-noun',complement:{snippet:items[i+2].snippet,readings:complementRows,contextIndex:2}});
        }
      }
      if(i+5<ts.length&&ts[i+2].value==='assim'&&ts[i+3].value==='que'&&unitStart(i)&&unitEnd(i+5)&&own.call(subjects,'$'+ts[i].value)&&own.call(subjects,'$'+ts[i+4].value)){
        var conjunctionLinked=true;
        for(k=i+1;k<=i+5;k++){if(!linked(k-1,k)){conjunctionLinked=false;}}
        var assimSupport=items[i+2].candidates.portilexicon.some(function(row){return row.pos==='ADV';});
        var queSupport=items[i+3].candidates.portilexicon.some(function(row){return row.pos==='SCONJ';});
        var leftSupport=externalFinite(items[i+1].candidates,subjects['$'+ts[i].value]).some(function(v){return /^indicativo:/.test(v[1]);});
        var rightSupport=externalFinite(items[i+5].candidates,subjects['$'+ts[i+4].value]).some(function(v){return /^indicativo:/.test(v[1]);});
        if(conjunctionLinked&&assimSupport&&queSupport&&leftSupport&&rightSupport){
          var conjunctionEvidence=[],conjunctionComponents=[];
          for(k=i;k<=i+5;k++){
            conjunctionEvidence.push({start:ts[k].start,end:ts[k].end,snippet:text.slice(ts[k].start,ts[k].end)});
            if(k===i+2||k===i+3){conjunctionComponents.push({snippet:items[k].snippet,readings:items[k].candidates.portilexicon});}
          }
          locutions.push({at:i+2,start:ts[i+2].start,end:ts[i+3].end,kind:'conjunctive',components:conjunctionComponents,context:conjunctionEvidence,order:'between-verbal-pairs'});
        }
      }
      if(i+3>=ts.length||ts[i].value!=='de'||ts[i+1].value!=='vez'||ts[i+2].value!=='em'||ts[i+3].value!=='quando'){continue;}
      var locutionPos=['ADP','NOUN','ADP','ADV'],locutionSupported=true,locutionComponents=[];
      for(k=0;k<4;k++){
        if(k&&!linked(i+k-1,i+k)){locutionSupported=false;}
        if(!items[i+k].candidates.portilexicon.some(function(row){return row.pos===locutionPos[k];})){locutionSupported=false;}
        locutionComponents.push({snippet:items[i+k].snippet,readings:items[i+k].candidates.portilexicon});
      }
      if(!locutionSupported){continue;}
      var headAt=-1,locutionOrder=null;
      if(i>=2&&unitStart(i-2)&&unitEnd(i+3)&&linked(i-2,i-1)&&linked(i-1,i)){headAt=i-2;locutionOrder='after';}
      if(i+5<ts.length&&unitStart(i)&&unitEnd(i+5)&&/^[ \t\u00a0]*,[ \t\u00a0]+$/.test(text.slice(ts[i+3].end,ts[i+4].start))&&linked(i+4,i+5)){headAt=i+4;locutionOrder='before';}
      if(headAt<0||!own.call(subjects,'$'+ts[headAt].value)||!finite(items[headAt+1].candidates,subjects['$'+ts[headAt].value]).some(function(form){return /^indicativo:/.test(form[1]);})){continue;}
      var supportAt=locutionOrder==='after'?headAt:i,locutionEvidence=[];
      for(k=supportAt;k<supportAt+6;k++){locutionEvidence.push({start:ts[k].start,end:ts[k].end,snippet:text.slice(ts[k].start,ts[k].end)});}
      locutions.push({at:i,start:ts[i].start,end:ts[i+3].end,kind:'adverbial',components:locutionComponents,context:locutionEvidence,order:locutionOrder});
    }
    /* Preserva a regra de infinitivos já existente, com sua fonte histórica. */
    for (i = 0; i < ts.length; i += 1) {
      if (items[i].status === 'contextual' || !E.infinitiveCandidates) { continue; }
      forms = E.infinitiveCandidates(ts, i, text);
      if (forms.length) { choose(i, 'verbo', 'PTBR-CTX-005', [i - 1, i], forms); }
    }
    return { version: version, items: items, locutions:locutions, scope: { start: 0, end: cut.length, total: text.length, partial: cut.length < text.length },
      work: { characters: cut.length, tokens: ts.length, maxCharacters: maxChars, maxTokens: maxTokens } };
  }
  function analyze(text, cap, target) {
    var report = inspect(text), out = [], i, item, r, contextual, message, reason, occurrenceSource,locutionIndex=0;
    /* Inspecionar o mesmo contexto; materializar somente alvo, locução e apoios.
     * Reservar o alvo antes dos apoios evita perdê-lo no teto de apresentação. */
    var selected={},targetIndex=-1,targetGroup=null,selectedCount=0,supports=[],supportLimited=false,j,k;
    if(target){
      for(i=0;i<report.items.length;i++){
        item=report.items[i];
        if(item.start===target.start&&item.end===target.end&&item.snippet===target.snippet){targetIndex=i;break;}
      }
      if(targetIndex>=0){
        selected[targetIndex]=true;selectedCount=1;supports=report.items[targetIndex].evidence.slice();
        for(i=0;i<report.locutions.length;i++){
          var candidate=report.locutions[i];
          if(candidate.start<=target.start&&candidate.end>=target.end&&selectedCount<cap){
            targetGroup=candidate;selectedCount++;supports=supports.concat(candidate.context);break;
          }
        }
        for(j=0;j<report.items.length;j++){
          item=report.items[j];if(selected[j]){continue;}
          for(k=0;k<supports.length;k++){
            if(item.start>=supports[k].start&&item.end<=supports[k].end){
              if(selectedCount<cap){selected[j]=true;selectedCount++;}else{supportLimited=true;}
              break;
            }
          }
        }
      }
    }
    var limit = 'Recorte de até 8.000 unidades UTF-16 e 1.600 tokens. Contexto restrito a artigo + mesa/casa/barco de madeira ou barco de papel, com nome compatível em gênero/número e material singular reais, unidade completa de quatro palavras; como interrogativo direto, se pronominal de terceira pessoa e que integrante com saber/dizer nos recortes declarados; assim que entre dois pares pronome pessoal + indicativo real compatível em unidade completa de seis palavras, perto de + candidato nominal real em unidade completa de três palavras, com ADV/ADP reais e sem NUM/ADV/ADP/conjunção no complemento, pronome pessoal + poder com Mood=Ind/Cnd e traços reais compatíveis + infinitivo impessoal real em unidade completa de três palavras, de vez em quando antes (com vírgula) ou depois de pronome + indicativo compatível em unidade completa de seis palavras, ah/oh isolados com INTJ real e fronteira !/?, artigo definido + nome, grupos de três palavras com artigo definido ou indefinido/nome/adjetivo, sequências nominais com de/do/da/dos/das e apoio verbal finito, possessivo/demonstrativo antes de nome com artigo definido opcional, usos sem nome no início de unidade com apoio finito e não opcional, pares nominais completos com e/ou, sem modificadores e com ao menos um nome sem outra classe no inventário, ou com artigo em cada constituinte e traços explícitos compatíveis (duas alternativas verbais com artigos definidos ficam em aberto), dois grupos artigo + nome + adjetivo posposto unidos por e/ou, com gênero/número explícitos e sem alternativa verbal no adjetivo, dois/duas/três + nome plural de livro/casa/jardim/flor/mesa/mulher/homem em unidade completa, NUM cardinal e Number do nome explícitos, gênero do numeral conferido quando marcado, não pré-verbal entre pronome sujeito no início de unidade e forma indicativa compatível, com clítico opcional, e pronome sujeito + forma finita, com não e clítico opcionais. Pontuação, quebras de linha e trechos protegidos interrompem relações. Não resolve sintaxe geral, regência, sentido ou concordância; formas fora do inventário permanecem desconhecidas. PortiLexicon amplia candidatos, sem escolher sentido ou função auxiliar. Determinante (UD) conserva a categoria da fonte sem convertê-la automaticamente em artigo ou pronome.';
    for (i = 0; i < report.items.length && out.length < cap; i += 1) {
      if(locutionIndex<report.locutions.length&&report.locutions[locutionIndex].at===i){
        var group=report.locutions[locutionIndex++];
        if(!target||group===targetGroup){
          var description=locutionDescriptions[group.kind];
          out.push(E.instruments.finding('morfologia',description.id,text,group.start,group.end,'Hipótese contextual: '+description.feature+'.',
            description.observation,description.interpretation,description.ambiguity,limit,
            {title:description.sourceTitle+' Componentes: PortiLexicon '+E.portiLexicon.version+'.',url:description.url},
            {confidence:'moderada',feature:description.feature,analysisStatus:'contextual',context:group.context,candidates:{classes:[description.feature],components:group.components,complement:group.complement||null},locution:{kind:group.kind,order:group.order,resolution:'hypothesis',frequencyResolved:false,modalityResolved:false,auxiliaryFunctionResolved:false,distanceResolved:false,temporalRelationResolved:false,materialResolved:false,syntaxResolved:false}}));
          if(out.length>=cap){break;}
        }
      }
      if(target&&!selected[i]){continue;}
      item = report.items[i]; r = item.candidates; contextual = item.status === 'contextual';
      message = contextual ? 'Leitura contextual: ' + item.selected + '.' : item.status === 'desconhecido' ? 'Sem classificação neste inventário.' : 'Possibilidades lexicais: ' + r.classes.join(', ') + '.';
      if(item.rule==='PTBR-CTX-008'&&item.selected==='determinante (UD)'){message='Leitura contextual: '+item.nominalDeterminer.kind+' acompanhando um nome.';}
      if(item.rule==='PTBR-CTX-009'){message='Leitura contextual: demonstrativo sem nome expresso.';}
      if(item.rule==='PTBR-CTX-010'){message='Possessivo sem nome expresso: leitura em aberto.';}
      if(item.rule==='PTBR-CTX-011'){message=item.nominalCoordination.role==='conectivo'?'Hipótese de coordenação nominal: conectivo '+item.nominalCoordination.connector+'.':'Hipótese de coordenação nominal: substantivo.';}
      if(item.rule==='PTBR-CTX-023'){message='Hipótese contextual: que como conjunção integrante.';}
      if(item.rule==='PTBR-CTX-022'){message='Hipótese contextual: se pronominal.';}
      if(item.rule==='PTBR-CTX-021'){message='Hipótese contextual: como interrogativo, advérbio.';}
      if(item.rule==='PTBR-CTX-016'){message='Leitura contextual: interjeição isolada.';}
      if(item.rule==='PTBR-CTX-015'){message='Hipótese de grupo nominal com cardinal: '+item.selected+'.';}
      if(item.rule==='PTBR-CTX-014'){message='Leitura contextual: advérbio de negação antes de verbo.';}
      if(item.rule==='PTBR-CTX-013'){message='Hipótese de coordenação nominal com adjetivos: '+(item.nominalCoordination.role==='conectivo'?'conectivo '+item.nominalCoordination.connector:item.selected)+'.';}
      if(item.rule==='PTBR-CTX-012'){message='Hipótese de coordenação nominal com artigos: '+(item.nominalCoordination.role==='conectivo'?'conectivo '+item.nominalCoordination.connector:item.selected)+'.';}
      reason = item.rule === 'PTBR-CTX-001' ? 'Pronome sujeito próximo e forma verbal finita compatível em pessoa e número.' :
        item.rule === 'PTBR-CTX-002' ? 'Artigo definido antes de nome registrado; homógrafos verbais exigem também uma forma finita à direita.' :
        item.rule === 'PTBR-CTX-003' ? 'A forma aparece entre pronome sujeito (com não opcional) e verbo finito compatível.' :
        item.rule === 'PTBR-CTX-023' ? 'Que tem leitura SCONJ real entre dois pares pronome pessoal + indicativo real compatível, em unidade completa de cinco tokens; o verbo à esquerda pertence a saber/dizer. Favorece conjunção integrante neste recorte, sem decidir verdade, evento, função sintática ou subordinação geral. Não basta a presença de que; relativos, interrogativos, exclamações, outros verbos e construções ficam fora. Todas as leituras lexicais permanecem.' :
        item.rule === 'PTBR-CTX-022' ? 'Se tem PRON com Person=3 e PronType=Prs na fonte e aparece entre pronome pessoal de terceira pessoa e indicativo real compatível, em unidade completa de três tokens. Favorece pronome sem escolher Case=Acc/Dat/Nom, reflexividade, reciprocidade, passiva, impessoalidade ou função sintática. A fonte não registra Reflex/Number de se; nenhum traço foi inventado. SCONJ e todas as leituras pronominais são preservadas; condição e demais construções ficam abertas.' :
        item.rule === 'PTBR-CTX-021' ? 'Como tem leitura ADV real e inicia unidade de três tokens com pronome pessoal explícito, indicativo real compatível e ? como fronteira. Favorece advérbio interrogativo neste recorte; PronType=Int não consta do ADV na fonte e não foi adicionado. Não identifica intenção, intensidade, comparação ou estrutura sintática geral. Perguntas indiretas, exclamações, sujeito omitido e continuações ficam fora; comer e demais candidatos permanecem no inventário.' :
        item.rule === 'PTBR-CTX-016' ? 'Ah/oh têm leitura INTJ na fonte e aparecem isolados, no início da unidade, com ! ou ? como fronteira explícita. A pontuação sozinha não torna uma palavra interjeição. Não identifica emoção, intensidade, intenção, ironia ou função discursiva. Citações, substantivações, continuações e ocorrências sem essa fronteira ficam fora deste recorte; as possibilidades lexicais são preservadas.' :
        item.rule === 'PTBR-CTX-015' ? 'Dois/duas/três com candidato NUM cardinal seguido de nome com Number=Plur em unidade completa de duas palavras. O nome pertence ao recorte livro/casa/jardim/flor/mesa/mulher/homem. NumType=Card não informa Number do numeral; a pluralidade é registrada só no nome.'+(item.nominalNumeral.numeralGenderMarked?' Gênero do numeral marcado e compatível com o nome.':' Gênero do numeral ausente na fonte, sem inferência de concordância.')+' Não resolve quantidade, função sintática, medidas, datas, um/uma ou grupos com modificadores. Homógrafos preservados.' :
        item.rule === 'PTBR-CTX-014' ? 'A forma “não” tem candidato ADV e aparece entre pronome pessoal sujeito no início de unidade e forma indicativa compatível, com clítico opcional. Favorece advérbio de negação neste recorte; não decide alcance semântico, intenção, verdade da frase ou dupla negação. A leitura nominal permanece no inventário.' :
        item.rule === 'PTBR-CTX-013' ? 'Dois grupos artigo + nome + adjetivo posposto já reconhecidos, ligados por e/ou em unidade completa. Gênero e número explícitos e compatíveis dentro de cada grupo; adjetivos sem alternativa verbal no inventário. Não compara os traços entre os grupos, não escolhe sentido e não atribui sujeito, objeto ou concordância do conjunto. Um/uma conservam alternativas quantitativas.' :
        item.rule === 'PTBR-CTX-012' ? 'Dois pares artigo + nome ligados por e/ou, entre limites explícitos, com gênero e número registrados e compatíveis em cada par. Artigo indefinido ou ao menos um nome sem outra classe no inventário dá apoio adicional. A leitura de artigo não elimina usos quantitativos de um/uma. Não determina sujeito, objeto, concordância do conjunto ou sentido de ou; diferenças de gênero e número entre os núcleos são preservadas.' :
        item.rule === 'PTBR-CTX-011' ? 'Dois candidatos nominais ligados por e/ou formam um recorte curto sem modificadores, entre limites explícitos. Ao menos um tem só a classe substantivo no inventário; isso apoia a hipótese, sem provar unicidade na língua. Conectivo e constituintes são distinguidos, sem atribuir sujeito, objeto, concordância do conjunto, sentido exclusivo de ou ou estrutura de oração.' :
        item.rule === 'PTBR-CTX-009' ? 'Candidato pronominal demonstrativo no início do trecho ou após pontuação de limite, seguido de forma finita compatível em terceira pessoa e número, com não opcional. Favorece pronome neste recorte; não identifica referente nem prova função de sujeito.' :
        item.rule === 'PTBR-CTX-010' ? 'Artigo e possessivo compatíveis antes de forma finita de terceira pessoa e mesmo número, sem nome intermediário. Registra uso sem nome expresso; não decide entre leitura pronominal, elipse de nome ou substantivação. Não reconstrói o nome nem identifica o possuidor.' :
        item.rule === 'PTBR-CTX-008' ? 'A fonte registra determinante '+item.nominalDeterminer.kind+' antes de nome contíguo, com gênero e número compatíveis. Determinante (UD) conserva a categoria da fonte; pronome é outra possibilidade lexical. A hipótese não identifica possuidor, referente nem função sintática do grupo.' :
        item.rule === 'PTBR-CTX-007' ? 'Artigo e nome com traços compatíveis, sequência introduzida por de ou sua contração e forma finita à direita compatível com terceira pessoa e número do primeiro nome. Isso apoia classes, sem provar sujeito, posse ou vínculo do complemento.'+(item.nominalComplement.complementFeaturesChecked?' Os traços do segundo nome também correspondem ao artigo que o precede.':' O segundo nome não teve concordância com artigo verificada; traços ausentes não foram inferidos.') :
        item.rule === 'PTBR-CTX-006' ? 'Artigo, nome e adjetivo contíguos com número compatível; gênero do nome compatível com o artigo.'+(item.nominalAgreement.adjectiveGenderMarked?' O gênero do adjetivo também está registrado e é compatível.':' A fonte não informa gênero para este adjetivo; isso não foi tratado como prova de concordância.') :
        item.rule === 'PTBR-CTX-005' ? 'Lema conhecido e preposição contígua, com pronome sujeito opcional: leitura de infinitivo preservada do motor anterior.' :
        item.nominalAmbiguity ? 'Neste grupo, o léxico admite nome + adjetivo e adjetivo + nome. O recorte não escolhe entre as duas distribuições.' :
        r.p01 ? 'Reconhecida no léxico offline P01 (lema: ' + r.p01.lemma + ')' + (r.p01.definition ? ': ' + r.p01.definition + '.' : '.') :
        r.classes.length ? 'Consulta ao léxico local; nenhuma regra contextual deste incremento decidiu a ocorrência.' : 'A forma não consta do recorte lexical. Nenhuma classe foi deduzida por sufixo.';
      if(contextual&&item.selected==='artigo'&&has(r.classes,'numeral')){reason+=' A leitura de artigo é uma hipótese local; um/uma também podem expressar quantidade, e o recorte não resolve essa intenção.';}
      occurrenceSource=contextual&&item.rule!=='PTBR-CTX-005'?source:E.grammarData.source;
      if(item.rule==='PTBR-CTX-006'){occurrenceSource={title:'Regra computacional local de hipótese nominal. Universal Dependencies: amod em português, Gender e Number; consulta em 30/09/2026. Não é regra geral de desambiguação ou concordância.',url:'https://universaldependencies.org/pt/dep/amod.html'};}
      if(item.rule==='PTBR-CTX-007'){occurrenceSource={title:'Hipótese computacional local para classes em sequência nominal preposicionada. UD português: nmod e case, consultados em 30/09/2026; não equivale a análise de dependências. Contrações de + artigo explicitadas localmente; dados lexicais legados preservados.',url:'https://universaldependencies.org/pt/dep/nmod.html'};}
      if(item.rule==='PTBR-CTX-008'){occurrenceSource={title:'Regra computacional local: determinante possessivo/demonstrativo antes de nome. Universal Dependencies v2, Poss e PronType, consultados em 30/09/2026; não identifica referente nem resolve usos sem nome.',url:'https://universaldependencies.org/u/feat/PronType.html'};}
      if(item.rule==='PTBR-CTX-009'||item.rule==='PTBR-CTX-010'){occurrenceSource={title:'Hipótese/observação computacional local para usos sem nome expresso. UD v2 PRON e Ellipsis in Nominals, consultados em 01/10/2026; distinções entre pronome, determinante e elipse não são decididas só pela ausência do nome.',url:'https://universaldependencies.org/u/pos/PRON.html'};}
      if(item.rule==='PTBR-CTX-011'){occurrenceSource={title:'Hipótese computacional local de coordenação nominal curta. UD v2: conj e cc, consultados em 01/10/2026. Distingue conectivo e constituintes; não implementa árvore de dependências.',url:'https://universaldependencies.org/u/dep/conj.html'};}
      if(item.rule==='PTBR-CTX-023'){occurrenceSource={title:'Hipótese computacional local para que com saber/dizer e dois apoios indicativos explícitos. UD v2 mark em português, consultado em 06/10/2026, distingue marcadores de pronomes relativos; referência de anotação, sem parser ou inferência geral só pela presença de que.',url:'https://universaldependencies.org/pt/dep/mark.html'};}
      if(item.rule==='PTBR-CTX-022'){occurrenceSource={title:'Hipótese computacional local para se pronominal com apoio explícito de terceira pessoa e indicativo. UD v2 PronType e Reflex, consultados em 06/10/2026; pronome lexical não determina reflexividade, voz ou função sintática.',url:'https://universaldependencies.org/u/feat/Reflex.html'};}
      if(item.rule==='PTBR-CTX-021'){occurrenceSource={title:'Hipótese computacional local: como em pergunta direta delimitada. Priberam, como, e UD v2 PronType/advmod em português, consultados em 06/10/2026. Interrogação é interpretação da construção, sem traço lexical inventado ou parser geral.',url:'https://dicionario.priberam.org/como'};}
      if(item.rule==='PTBR-CTX-016'){occurrenceSource={title:'Hipótese computacional local para ah/oh isolados. UD v2 INTJ, consultado em 06/10/2026: uso exclamativo sozinho não define a classe; leitura lexical real e fronteiras são exigidas, sem resolver emoção ou intenção.',url:'https://universaldependencies.org/u/pos/INTJ.html'};}
      if(item.rule==='PTBR-CTX-015'){occurrenceSource={title:'Hipótese computacional local de cardinal + nome plural. UD v2: nummod em português e NumType, consultados em 06/10/2026; anotação lexical não é algoritmo de desambiguação. Number explícito é do nome, não do numeral.',url:'https://universaldependencies.org/pt/dep/nummod.html'};}
      if(item.rule==='PTBR-CTX-014'){occurrenceSource={title:'Hipótese computacional local para não pré-verbal. UD v2: advmod em português e Polarity, consultados em 05/10/2026; referências de anotação, sem resolver alcance. O dado ADV do PortiLexicon não informa Polarity; negação é a interpretação delimitada da regra.',url:'https://universaldependencies.org/pt/dep/advmod.html'};}
      if(item.rule==='PTBR-CTX-013'){occurrenceSource={title:'Hipótese computacional local de coordenação com adjetivos pospostos. UD v2: amod em português, consultado em 05/10/2026; conj e det retomados da v6.42. Referências de anotação, sem implementar árvore de dependências ou desambiguação geral.',url:'https://universaldependencies.org/pt/dep/amod.html'};}
      if(item.rule==='PTBR-CTX-012'){occurrenceSource={title:'Hipótese computacional local para coordenação com artigos. UD v2: conj e det em português, consultados em 04/10/2026. Referências de anotação; não são algoritmo de desambiguação nem prova de função sintática.',url:'https://universaldependencies.org/pt/dep/det.html'};}
      if(r.portilexicon.length){occurrenceSource={title:(typeof occurrenceSource==='string'?occurrenceSource:occurrenceSource.title)+' Dados lexicais: PortiLexicon-UD, Lopes, Duran, Fernandes e Pardo (2022), recorte '+E.portiLexicon.version+'. Classes UD são candidatos; não equivalem automaticamente à função na frase.',url:'https://github.com/LuceleneL/PortiLexicon-UD/tree/315e063da1f89c89e2097c6e72428ebefb9ab1d1'};}
      else if(r.p01){occurrenceSource={title:'Léxico offline P01 do Escrevaral (Wikcionário / OpenWordNet-PT · acervo local completo). Possibilidades lexicais sem decisão contextual.',url:null};}
      out.push(E.instruments.finding('morfologia', item.rule || 'PTBR-CTX-004', text, item.start, item.end, message,
        reason + (item.evidence.length ? ' Apoios no original: ' + item.evidence.map(function (s) { return '“' + s.snippet + '”'; }).join(', ') + '.' : ''),
        contextual ? 'A construção favorece a leitura de ' + item.selected + '; as possibilidades lexicais são preservadas na análise.' : 'Esta ocorrência permanece ' + item.status + '. Isso não é erro de escrita.',
        'Possibilidades lexicais registradas: ' + (r.classes.join(', ') || 'nenhuma') + '. A regra é uma hipótese local. Elipse, nomes próprios, usos literários e outras construções podem exigir leitura diferente. Um inventário com uma só classe não prova unicidade na língua.',
        limit, occurrenceSource,
        { confidence: contextual ? 'moderada' : 'insuficiente', feature: item.selected || item.status, candidates: r,
          integratingQue: item.integratingQue || null, pronominalSe: item.pronominalSe || null, interrogative: item.interrogative || null, interjection: item.interjection || null, nominalNumeral: item.nominalNumeral || null, negation: item.negation || null, nominalCoordination: item.nominalCoordination || null, standaloneUse: item.standaloneUse || null, nominalDeterminer: item.nominalDeterminer || null, nominalComplement: item.nominalComplement || null, nominalAgreement: item.nominalAgreement || null, nominalAmbiguity: !!item.nominalAmbiguity, analysisStatus: item.status, context: item.evidence, compatibleVerbs: item.compatibleVerbs || [] }));
    }
    out.coverageInfo = { scope: report.scope, work: report.work, version: version, lexiconVersion: E.portiLexicon?E.portiLexicon.version:null,
      summary: 'Classes em contexto: recorte ' + report.scope.start + '–' + report.scope.end + ' de ' + text.length + ' unidades UTF-16; ' + report.work.tokens + ' tokens.' + (report.scope.partial ? ' Análise parcial: selecione o restante para continuar.' : '') };
    if(target){
      out.coverageInfo.target={start:target.start,end:target.end,snippet:target.snippet,found:targetIndex>=0,supportLimited:supportLimited};
      out.coverageInfo.summary+=' Exibição da ocorrência escolhida, eventual locução e apoios diretos; não é uma lista de todas as palavras da linha.'+(supportLimited?' Nem todos os apoios cabem na apresentação; a evidência escrita permanece completa.':'');
    }
    return out;
  }
  E.contextualMorphology = { version: version, readings: readings, lexicalReadings: lexicalReadings, inspect: inspect, analyze: analyze };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: ptbr/grupos-verbais.js */
/* Formas nominais explícitas e combinações delimitadas (progressiva, composta, prospectiva e aspectuais). ES5. */
(function (root) {
  'use strict';
  var E = root.Escr, forms = {};
  var rows = [
    ['amar', 'amando', 'amado'], ['comprar', 'comprando', 'comprado'], ['ler', 'lendo', 'lido'],
    ['escrever', 'escrevendo', 'escrito'], ['publicar', 'publicando', 'publicado'], ['ver', 'vendo', 'visto'],
    ['abrir', 'abrindo', 'aberto'], ['cortar', 'cortando', 'cortado'], ['encontrar', 'encontrando', 'encontrado'],
    ['trazer', 'trazendo', 'trazido'], ['cantar', 'cantando', 'cantado'], ['andar', 'andando', 'andado'],
    ['correr', 'correndo', 'corrido'], ['sair', 'saindo', 'saído'], ['partir', 'partindo', 'partido'],
    ['trabalhar', 'trabalhando', 'trabalhado'], ['chegar', 'chegando', 'chegado'], ['terminar', 'terminando', 'terminado'],
    ['dar', 'dando', 'dado'],
    ['revisar', 'revisando', 'revisado'], ['dedicar', 'dedicando', 'dedicado'], ['entregar', 'entregando', 'entregado'],
    ['enviar', 'enviando', 'enviado'], ['mostrar', 'mostrando', 'mostrado'], ['contar', 'contando', 'contado'],
    ['narrar', 'narrando', 'narrado'], ['guardar', 'guardando', 'guardado'], ['observar', 'observando', 'observado'],
    ['revelar', 'revelando', 'revelado'], ['esconder', 'escondendo', 'escondido'], ['escolher', 'escolhendo', 'escolhido'],
    ['ouvir', 'ouvindo', 'ouvido'], ['sentir', 'sentindo', 'sentido'], ['sonhar', 'sonhando', 'sonhado'],
    ['pensar', 'pensando', 'pensado'], ['acreditar', 'acreditando', 'acreditado'], ['confiar', 'confiando', 'confiado'],
    ['precisar', 'precisando', 'precisado'], ['cuidar', 'cuidando', 'cuidado'], ['resistir', 'resistindo', 'resistido'],
    ['caminhar', 'caminhando', 'caminhado'], ['voltar', 'voltando', 'voltado'], ['descansar', 'descansando', 'descansado'],
    ['brilhar', 'brilhando', 'brilhado'], ['florescer', 'florescendo', 'florescido'], ['dormir', 'dormindo', 'dormido'],
    ['acordar', 'acordando', 'acordado'], ['chorar', 'chorando', 'chorado'], ['sorrir', 'sorrindo', 'sorrido'],
    ['cair', 'caindo', 'caído'], ['viver', 'vivendo', 'vivido'], ['navegar', 'navegando', 'navegado'],
    ['passar', 'passando', 'passado'], ['permanecer', 'permanecendo', 'permanecido'], ['começar', 'começando', 'começado'],
    ['recitar', 'recitando', 'recitado'], ['traduzir', 'traduzindo', 'traduzido'], ['oferecer', 'oferecendo', 'oferecido'],
    ['devolver', 'devolvendo', 'devolvido'], ['prometer', 'prometendo', 'prometido'], ['ensinar', 'ensinando', 'ensinado'],
    ['aprender', 'aprendendo', 'aprendido'], ['explicar', 'explicando', 'explicado'], ['descobrir', 'descobrindo', 'descoberto'],
    ['fechar', 'fechando', 'fechado'], ['tocar', 'tocando', 'tocado'], ['morar', 'morando', 'morado'],
    ['entrar', 'entrando', 'entrado'], ['subir', 'subindo', 'subido'], ['descer', 'descendo', 'descido'],
    ['fugir', 'fugindo', 'fugido'], ['parar', 'parando', 'parado'], ['acabar', 'acabando', 'acabado']
  ];
  rows.forEach(function (row) {
    row.forEach(function (word, i) {
      forms['$' + word] = { lemma: row[0], kind: ['infinitivo', 'gerúndio', 'particípio'][i] };
    });
  });

  function lookupNominal(word) {
    var rec = forms['$' + word];
    return rec ? { lemma: rec.lemma, kind: rec.kind } : null;
  }

  function match(tokens, at, auxiliary) {
    var next = tokens[at + 1], last = at + 1, connector = null, form, kind;
    if (!next) { return null; }
    if ((auxiliary === 'estar' || auxiliary === 'começar' || auxiliary === 'voltar' || auxiliary === 'continuar') && next.value === 'a') {
      connector = at + 1; last++; next = tokens[last];
    } else if ((auxiliary === 'parar' || auxiliary === 'acabar') && next.value === 'de') {
      connector = at + 1; last++; next = tokens[last];
    }
    if (!next) { return null; }
    form = forms['$' + next.value];
    if (!form) { return null; }
    if (auxiliary === 'ter' && next.value === 'partido') { return null; } /* Posse de partido vs. tempo composto. */
    if (auxiliary === 'estar' && form.kind === 'gerúndio' && connector === null) { kind = 'progressiva'; }
    else if (auxiliary === 'estar' && form.kind === 'infinitivo' && connector !== null) { kind = 'progressiva'; }
    else if ((auxiliary === 'ter' || auxiliary === 'haver') && form.kind === 'particípio') { kind = 'tempo composto'; }
    else if (auxiliary === 'ir' && form.kind === 'infinitivo') { kind = 'prospectiva'; }
    else if (auxiliary === 'começar' && form.kind === 'infinitivo' && connector !== null) { kind = 'incoativa'; }
    else if (auxiliary === 'voltar' && form.kind === 'infinitivo' && connector !== null) { kind = 'reiterativa'; }
    else if (auxiliary === 'continuar' && form.kind === 'infinitivo' && connector !== null) { kind = 'continuativa'; }
    else if (auxiliary === 'parar' && form.kind === 'infinitivo' && connector !== null) { kind = 'cessativa'; }
    else if (auxiliary === 'acabar' && form.kind === 'infinitivo' && connector !== null) { kind = 'terminativa'; }
    else { return null; }
    return { first: at, last: last, main: last, connector: connector, lemma: form.lemma, form: form.kind, kind: kind, auxiliary: auxiliary };
  }

  E.verbGroups = { version: 'locucoes-3', match: match, lookupNominal: lookupNominal };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: ptbr/lexico-sintatico.js */
/* Inventário do recorte sintático e literário: dados locais, sem acesso ao manuscrito. ES5. */
(function (root) {
  'use strict';
  var E = root.Escr, own = Object.prototype.hasOwnProperty;
  var nouns = {}, frames = {}, extraVerbs = {}, adjectives = {}, passiveParticiples = {};
  var articles = {
    o: ['m', 'singular'], a: ['f', 'singular'], os: ['m', 'plural'], as: ['f', 'plural'],
    um: ['m', 'singular'], uma: ['f', 'singular'], uns: ['m', 'plural'], umas: ['f', 'plural']
  };
  var determiners = {
    o: { gender: 'm', number: 'singular', kind: 'artigo' },
    a: { gender: 'f', number: 'singular', kind: 'artigo' },
    os: { gender: 'm', number: 'plural', kind: 'artigo' },
    as: { gender: 'f', number: 'plural', kind: 'artigo' },
    um: { gender: 'm', number: 'singular', kind: 'artigo' },
    uma: { gender: 'f', number: 'singular', kind: 'artigo' },
    uns: { gender: 'm', number: 'plural', kind: 'artigo' },
    umas: { gender: 'f', number: 'plural', kind: 'artigo' },
    meu: { gender: 'm', number: 'singular', kind: 'possessivo' },
    minha: { gender: 'f', number: 'singular', kind: 'possessivo' },
    meus: { gender: 'm', number: 'plural', kind: 'possessivo' },
    minhas: { gender: 'f', number: 'plural', kind: 'possessivo' },
    teu: { gender: 'm', number: 'singular', kind: 'possessivo' },
    tua: { gender: 'f', number: 'singular', kind: 'possessivo' },
    teus: { gender: 'm', number: 'plural', kind: 'possessivo' },
    tuas: { gender: 'f', number: 'plural', kind: 'possessivo' },
    seu: { gender: 'm', number: 'singular', kind: 'possessivo' },
    sua: { gender: 'f', number: 'singular', kind: 'possessivo' },
    seus: { gender: 'm', number: 'plural', kind: 'possessivo' },
    suas: { gender: 'f', number: 'plural', kind: 'possessivo' },
    nosso: { gender: 'm', number: 'singular', kind: 'possessivo' },
    nossa: { gender: 'f', number: 'singular', kind: 'possessivo' },
    nossos: { gender: 'm', number: 'plural', kind: 'possessivo' },
    nossas: { gender: 'f', number: 'plural', kind: 'possessivo' },
    este: { gender: 'm', number: 'singular', kind: 'demonstrativo' },
    esta: { gender: 'f', number: 'singular', kind: 'demonstrativo' },
    estes: { gender: 'm', number: 'plural', kind: 'demonstrativo' },
    estas: { gender: 'f', number: 'plural', kind: 'demonstrativo' },
    esse: { gender: 'm', number: 'singular', kind: 'demonstrativo' },
    essa: { gender: 'f', number: 'singular', kind: 'demonstrativo' },
    esses: { gender: 'm', number: 'plural', kind: 'demonstrativo' },
    essas: { gender: 'f', number: 'plural', kind: 'demonstrativo' },
    aquele: { gender: 'm', number: 'singular', kind: 'demonstrativo' },
    aquela: { gender: 'f', number: 'singular', kind: 'demonstrativo' },
    aqueles: { gender: 'm', number: 'plural', kind: 'demonstrativo' },
    aquelas: { gender: 'f', number: 'plural', kind: 'demonstrativo' }
  };
  var prepositions = {
    a: { base: 'a', det: null },
    ao: { base: 'a', det: ['m', 'singular'] },
    'à': { base: 'a', det: ['f', 'singular'] },
    aos: { base: 'a', det: ['m', 'plural'] },
    'às': { base: 'a', det: ['f', 'plural'] },
    para: { base: 'para', det: null },
    de: { base: 'de', det: null },
    do: { base: 'de', det: ['m', 'singular'] },
    da: { base: 'de', det: ['f', 'singular'] },
    dos: { base: 'de', det: ['m', 'plural'] },
    das: { base: 'de', det: ['f', 'plural'] },
    em: { base: 'em', det: null },
    no: { base: 'em', det: ['m', 'singular'] },
    na: { base: 'em', det: ['f', 'singular'] },
    nos: { base: 'em', det: ['m', 'plural'] },
    nas: { base: 'em', det: ['f', 'plural'] },
    num: { base: 'em', det: ['m', 'singular'] },
    numa: { base: 'em', det: ['f', 'singular'] },
    nuns: { base: 'em', det: ['m', 'plural'] },
    numas: { base: 'em', det: ['f', 'plural'] },
    por: { base: 'por', det: null },
    pelo: { base: 'por', det: ['m', 'singular'] },
    pela: { base: 'por', det: ['f', 'singular'] },
    pelos: { base: 'por', det: ['m', 'plural'] },
    pelas: { base: 'por', det: ['f', 'plural'] },
    com: { base: 'com', det: null },
    sem: { base: 'sem', det: null },
    sobre: { base: 'sobre', det: null },
    sob: { base: 'sob', det: null },
    entre: { base: 'entre', det: null },
    'até': { base: 'até', det: null }
  };
  var coordConjs = {
    e: 'aditiva',
    mas: 'adversativa',
    'porém': 'adversativa',
    contudo: 'adversativa',
    todavia: 'adversativa',
    entretanto: 'adversativa',
    ou: 'alternativa',
    pois: 'explicativa',
    logo: 'conclusiva',
    portanto: 'conclusiva'
  };
  var subordConjs = {
    quando: 'temporal',
    enquanto: 'temporal',
    porque: 'causal',
    se: 'condicional'
  };
  var properNames = { ana: 'f', maria: 'f', 'joão': 'm', pedro: 'm' };
  var vocativeNouns = [
    'amigo', 'amiga', 'amigos', 'amigas', 'mãe', 'pai', 'irmão', 'irmã', 'avô', 'avó',
    'filho', 'filha', 'filhos', 'filhas', 'leitor', 'leitora', 'leitores', 'leitoras',
    'escritor', 'escritora', 'escritores', 'escritoras', 'mestre', 'poeta', 'menina', 'menino',
    'meninas', 'meninos', 'mulher', 'homem', 'criança', 'senhor', 'senhora', 'amor', 'coração',
    'vida', 'lua', 'noite', 'sol', 'mar', 'vento'
  ];
  var finalAdverbs = [
    'hoje', 'ontem', 'amanhã', 'aqui', 'ali', 'lá', 'cedo', 'tarde', 'lentamente', 'rapidamente',
    'agora', 'sempre', 'nunca', 'jamais', 'depressa', 'devagar', 'longe', 'perto', 'antes', 'depois', 'ainda',
    'suavemente', 'silenciosamente', 'calmamente', 'docemente', 'levemente', 'tristemente', 'felizmente',
    'novamente', 'finalmente', 'brevemente', 'caladamente'
  ];
  var origin = 'Inventário local preservado e ampliado (sintaxe-4-literaria); não é transcrição de dicionário nem cobertura geral.';

  function nominal(words, gender, number) {
    words.split(' ').forEach(function (form) {
      if (!form) { return; }
      var key = '$' + form;
      if (!nouns[key]) { nouns[key] = []; }
      nouns[key].push({ form: form, wordClass: 'substantivo', gender: gender, number: number, origin: origin });
    });
  }
  /* Formas explícitas; não inferir flexão por sufixo nem sobrescrever candidatos. */
  nominal('livro menino homem escritor poema canto mar pão silêncio tempo fogo dia vento jogo sonho trabalho olho filho pagamento caminho caderno papel texto verso capítulo conto romance diário autor leitor editor amigo pai irmão avô coração corpo rosto sorriso passo gesto segredo destino rio sol céu jardim muro telhado quarto relógio espelho café trem barco navio porto campo ferro ouro vidro casaco chapéu sapato trovão relâmpago inverno verão outono minuto segundo mês ano século mundo lugar espaço ruído som eco brilho medo plano assunto tema título parágrafo rascunho manuscrito arquivo documento selo certificado futuro passado presente horizonte abraço mestre poeta senhor amor', 'm', 'singular');
  nominal('livros meninos homens escritores poemas cantos pães silêncios tempos jogos sonhos trabalhos olhos filhos caminhos cadernos papéis textos versos capítulos contos romances diários autores leitores editores amigos pais irmãos avôs corações corpos rostos sorrisos passos gestos segredos destinos rios sóis céus jardins muros telhados quartos relógios espelhos cafés trens barcos navios portos campos casacos chapéus sapatos trovões relâmpagos invernos verões outonos minutos segundos meses anos séculos mundos lugares espaços ruídos sons ecos medos planos assuntos temas títulos parágrafos rascunhos manuscritos arquivos documentos selos certificados horizontes abraços mestres poetas senhores amores', 'm', 'plural');
  nominal('casa menina mulher escritora carta porta revista opinião rosa flor água mesa vida música notícia família noite cobra vizinha chuva cidade rua janela manhã tarde voz história palavra cadeira luz sombra estrada pessoa amiga mãe irmã avó criança mente ideia memória saudade dor alegria esperança estrela lua árvore folha pedra chave página linha frase crônica cama parede sala cozinha praça estação ilha praia floresta terra areia poeira fumaça cinza prata roupa lágrima viagem resposta pergunta biblioteca escola ponte montanha nuvem tempestade hora semana primavera infância juventude velhice oficina obra língua escrita leitura revisão calma paz brisa neblina filha leitora senhora', 'f', 'singular');
  nominal('casas meninas mulheres escritoras cartas portas revistas opiniões rosas flores águas mesas vidas cobras vizinhas chuvas cidades ruas janelas manhãs tardes vozes histórias palavras cadeiras luzes sombras estradas pessoas amigas mães irmãs avós crianças mentes ideias memórias saudades dores alegrias esperanças estrelas luas árvores folhas pedras chaves páginas linhas frases crônicas camas paredes salas cozinhas praças estações ilhas praias florestas terras areias roupas lágrimas viagens respostas perguntas bibliotecas escolas pontes montanhas nuvens tempestades horas semanas primaveras oficinas obras línguas escritas leituras revisões brisas filhas leitoras senhoras', 'f', 'plural');

  /* Adjetivos explícitos com gênero/número (m, f, ou u=uniforme) para concordância estrita */
  function addAdjBiform(stems) {
    stems.split(' ').forEach(function (stem) {
      if (!stem) { return; }
      adjectives['$' + stem + 'o'] = { gender: 'm', number: 'singular' };
      adjectives['$' + stem + 'a'] = { gender: 'f', number: 'singular' };
      adjectives['$' + stem + 'os'] = { gender: 'm', number: 'plural' };
      adjectives['$' + stem + 'as'] = { gender: 'f', number: 'plural' };
    });
  }
  function addAdjUniform(pairs) {
    pairs.forEach(function (pair) {
      adjectives['$' + pair[0]] = { gender: 'u', number: 'singular' };
      adjectives['$' + pair[1]] = { gender: 'u', number: 'plural' };
    });
  }
  addAdjBiform('bonit velh nov larg públic abert sec clar antig silencios long escur calm seren fri alt baix profund vazi chei lent rápid pequen frac viv mort rar pur solitári dourad pratead branc negr vermelh cansad atent quiet imens etern secret noturn querid car');
  adjectives.$bom = { gender: 'm', number: 'singular' };
  adjectives.$boa = { gender: 'f', number: 'singular' };
  adjectives.$bons = { gender: 'm', number: 'plural' };
  adjectives.$boas = { gender: 'f', number: 'plural' };
  addAdjUniform([
    ['feliz', 'felizes'], ['triste', 'tristes'], ['leve', 'leves'], ['breve', 'breves'],
    ['doce', 'doces'], ['suave', 'suaves'], ['grande', 'grandes'], ['forte', 'fortes'],
    ['alegre', 'alegres'], ['livre', 'livres'], ['quente', 'quentes'], ['verde', 'verdes'],
    ['azul', 'azuis'], ['matinal', 'matinais'], ['simples', 'simples'], ['frágil', 'frágeis']
  ]);
  adjectives['$são'] = { gender: 'm', number: 'singular' };

  /* Paradigmas verbais explícitos do recorte literário (somente indicativo; nunca infere de lemas desconhecidos) */
  function addVerb(form, lemma, tense, person, number) {
    var key = '$' + form;
    if (!extraVerbs[key]) { extraVerbs[key] = []; }
    extraVerbs[key].push([lemma, tense, person, number]);
  }
  function regAr(lemma, perf1s) {
    var stem = lemma.slice(0, -2);
    var p1 = perf1s || (stem + 'ei');
    addVerb(stem + 'o', lemma, 'indicativo:presente', 1, 'singular');
    addVerb(stem + 'as', lemma, 'indicativo:presente', 2, 'singular');
    addVerb(stem + 'a', lemma, 'indicativo:presente', 3, 'singular');
    addVerb(stem + 'amos', lemma, 'indicativo:presente', 1, 'plural');
    addVerb(stem + 'am', lemma, 'indicativo:presente', 3, 'plural');
    addVerb(p1, lemma, 'indicativo:pretérito perfeito', 1, 'singular');
    addVerb(stem + 'aste', lemma, 'indicativo:pretérito perfeito', 2, 'singular');
    addVerb(stem + 'ou', lemma, 'indicativo:pretérito perfeito', 3, 'singular');
    addVerb(stem + 'amos', lemma, 'indicativo:pretérito perfeito', 1, 'plural');
    addVerb(stem + 'aram', lemma, 'indicativo:pretérito perfeito', 3, 'plural');
    addVerb(stem + 'ava', lemma, 'indicativo:pretérito imperfeito', 1, 'singular');
    addVerb(stem + 'avas', lemma, 'indicativo:pretérito imperfeito', 2, 'singular');
    addVerb(stem + 'ava', lemma, 'indicativo:pretérito imperfeito', 3, 'singular');
    addVerb(stem + 'ávamos', lemma, 'indicativo:pretérito imperfeito', 1, 'plural');
    addVerb(stem + 'avam', lemma, 'indicativo:pretérito imperfeito', 3, 'plural');
    addVerb(lemma + 'ei', lemma, 'indicativo:futuro do presente', 1, 'singular');
    addVerb(lemma + 'ás', lemma, 'indicativo:futuro do presente', 2, 'singular');
    addVerb(lemma + 'á', lemma, 'indicativo:futuro do presente', 3, 'singular');
    addVerb(lemma + 'emos', lemma, 'indicativo:futuro do presente', 1, 'plural');
    addVerb(lemma + 'ão', lemma, 'indicativo:futuro do presente', 3, 'plural');
  }
  function regEr(lemma, pres1s) {
    var stem = lemma.slice(0, -2);
    var p1 = pres1s || (stem + 'o');
    addVerb(p1, lemma, 'indicativo:presente', 1, 'singular');
    addVerb(stem + 'es', lemma, 'indicativo:presente', 2, 'singular');
    addVerb(stem + 'e', lemma, 'indicativo:presente', 3, 'singular');
    addVerb(stem + 'emos', lemma, 'indicativo:presente', 1, 'plural');
    addVerb(stem + 'em', lemma, 'indicativo:presente', 3, 'plural');
    addVerb(stem + 'i', lemma, 'indicativo:pretérito perfeito', 1, 'singular');
    addVerb(stem + 'este', lemma, 'indicativo:pretérito perfeito', 2, 'singular');
    addVerb(stem + 'eu', lemma, 'indicativo:pretérito perfeito', 3, 'singular');
    addVerb(stem + 'emos', lemma, 'indicativo:pretérito perfeito', 1, 'plural');
    addVerb(stem + 'eram', lemma, 'indicativo:pretérito perfeito', 3, 'plural');
    addVerb(stem + 'ia', lemma, 'indicativo:pretérito imperfeito', 1, 'singular');
    addVerb(stem + 'ias', lemma, 'indicativo:pretérito imperfeito', 2, 'singular');
    addVerb(stem + 'ia', lemma, 'indicativo:pretérito imperfeito', 3, 'singular');
    addVerb(stem + 'íamos', lemma, 'indicativo:pretérito imperfeito', 1, 'plural');
    addVerb(stem + 'iam', lemma, 'indicativo:pretérito imperfeito', 3, 'plural');
    addVerb(lemma + 'ei', lemma, 'indicativo:futuro do presente', 1, 'singular');
    addVerb(lemma + 'ás', lemma, 'indicativo:futuro do presente', 2, 'singular');
    addVerb(lemma + 'á', lemma, 'indicativo:futuro do presente', 3, 'singular');
    addVerb(lemma + 'emos', lemma, 'indicativo:futuro do presente', 1, 'plural');
    addVerb(lemma + 'ão', lemma, 'indicativo:futuro do presente', 3, 'plural');
  }
  function regIr(lemma, pres1s) {
    var stem = lemma.slice(0, -2);
    var p1 = pres1s || (stem + 'o');
    addVerb(p1, lemma, 'indicativo:presente', 1, 'singular');
    addVerb(stem + 'es', lemma, 'indicativo:presente', 2, 'singular');
    addVerb(stem + 'e', lemma, 'indicativo:presente', 3, 'singular');
    addVerb(stem + 'imos', lemma, 'indicativo:presente', 1, 'plural');
    addVerb(stem + 'em', lemma, 'indicativo:presente', 3, 'plural');
    addVerb(stem + 'i', lemma, 'indicativo:pretérito perfeito', 1, 'singular');
    addVerb(stem + 'iste', lemma, 'indicativo:pretérito perfeito', 2, 'singular');
    addVerb(stem + 'iu', lemma, 'indicativo:pretérito perfeito', 3, 'singular');
    addVerb(stem + 'imos', lemma, 'indicativo:pretérito perfeito', 1, 'plural');
    addVerb(stem + 'iram', lemma, 'indicativo:pretérito perfeito', 3, 'plural');
    addVerb(stem + 'ia', lemma, 'indicativo:pretérito imperfeito', 1, 'singular');
    addVerb(stem + 'ias', lemma, 'indicativo:pretérito imperfeito', 2, 'singular');
    addVerb(stem + 'ia', lemma, 'indicativo:pretérito imperfeito', 3, 'singular');
    addVerb(stem + 'íamos', lemma, 'indicativo:pretérito imperfeito', 1, 'plural');
    addVerb(stem + 'iam', lemma, 'indicativo:pretérito imperfeito', 3, 'plural');
    addVerb(lemma + 'ei', lemma, 'indicativo:futuro do presente', 1, 'singular');
    addVerb(lemma + 'ás', lemma, 'indicativo:futuro do presente', 2, 'singular');
    addVerb(lemma + 'á', lemma, 'indicativo:futuro do presente', 3, 'singular');
    addVerb(lemma + 'emos', lemma, 'indicativo:futuro do presente', 1, 'plural');
    addVerb(lemma + 'ão', lemma, 'indicativo:futuro do presente', 3, 'plural');
  }

  'guardar procurar achar criar pintar desenhar contar narrar lembrar levar segurar fechar preparar ensinar mostrar revelar inventar imaginar observar admirar visitar enviar assinar revisar recitar acordar chorar caminhar passear viajar voltar retornar descansar silenciar brilhar escapar entrar parar terminar continuar precisar acreditar confiar sonhar cuidar concordar duvidar navegar passar notar acabar'.split(' ').forEach(function (w) { regAr(w); });
  regAr('dedicar', 'dediquei');
  regAr('explicar', 'expliquei');
  regAr('ficar', 'fiquei');
  regAr('tocar', 'toquei');
  regAr('chegar', 'cheguei');
  regAr('entregar', 'entreguei');
  regAr('pegar', 'peguei');
  regAr('apagar', 'apaguei');
  regAr('começar', 'comecei');

  'escolher aprender entender compreender esconder receber devolver prometer acender viver morrer correr perceber'.split(' ').forEach(function (w) { regEr(w); });
  regEr('esquecer', 'esqueço');
  regEr('conhecer', 'conheço');
  regEr('oferecer', 'ofereço');
  regEr('parecer', 'pareço');
  regEr('permanecer', 'permaneço');
  regEr('florescer', 'floresço');
  regEr('nascer', 'nasço');
  regEr('crescer', 'cresço');
  regEr('descer', 'desço');
  regEr('pertencer', 'pertenço');
  regEr('obedecer', 'obedeço');

  'resistir assistir insistir decidir dividir permitir'.split(' ').forEach(function (w) { regIr(w); });
  regIr('sentir', 'sinto');
  regIr('ouvir', 'ouço');
  regIr('dormir', 'durmo');
  regIr('descobrir', 'descubro');
  regIr('seguir', 'sigo');
  regIr('subir', 'subo');
  regIr('fugir', 'fujo');
  /* Verbo cair (formas literárias frequentes no indicativo) */
  addVerb('caio', 'cair', 'indicativo:presente', 1, 'singular');
  addVerb('cais', 'cair', 'indicativo:presente', 2, 'singular');
  addVerb('cai', 'cair', 'indicativo:presente', 3, 'singular');
  addVerb('caímos', 'cair', 'indicativo:presente', 1, 'plural');
  addVerb('caem', 'cair', 'indicativo:presente', 3, 'plural');
  addVerb('caí', 'cair', 'indicativo:pretérito perfeito', 1, 'singular');
  addVerb('caiu', 'cair', 'indicativo:pretérito perfeito', 3, 'singular');
  addVerb('caímos', 'cair', 'indicativo:pretérito perfeito', 1, 'plural');
  addVerb('caíram', 'cair', 'indicativo:pretérito perfeito', 3, 'plural');
  addVerb('caía', 'cair', 'indicativo:pretérito imperfeito', 1, 'singular');
  addVerb('caía', 'cair', 'indicativo:pretérito imperfeito', 3, 'singular');
  addVerb('caíam', 'cair', 'indicativo:pretérito imperfeito', 3, 'plural');
  /* Verbo sorrir */
  addVerb('sorrio', 'sorrir', 'indicativo:presente', 1, 'singular');
  addVerb('sorri', 'sorrir', 'indicativo:presente', 3, 'singular');
  addVerb('sorrimos', 'sorrir', 'indicativo:presente', 1, 'plural');
  addVerb('sorriem', 'sorrir', 'indicativo:presente', 3, 'plural');
  addVerb('sorri', 'sorrir', 'indicativo:pretérito perfeito', 1, 'singular');
  addVerb('sorriu', 'sorrir', 'indicativo:pretérito perfeito', 3, 'singular');
  addVerb('sorrimos', 'sorrir', 'indicativo:pretérito perfeito', 1, 'plural');
  addVerb('sorriram', 'sorrir', 'indicativo:pretérito perfeito', 3, 'plural');
  addVerb('sorria', 'sorrir', 'indicativo:pretérito imperfeito', 1, 'singular');
  addVerb('sorria', 'sorrir', 'indicativo:pretérito imperfeito', 3, 'singular');
  addVerb('sorriam', 'sorrir', 'indicativo:pretérito imperfeito', 3, 'plural');

  /* Particípios explícitos concordantes para voz passiva analítica (sem inferir por sufixo em palavras desconhecidas) */
  function addPassiveBiform(lemma, stem) {
    passiveParticiples['$' + stem + 'o'] = { lemma: lemma, gender: 'm', number: 'singular' };
    passiveParticiples['$' + stem + 'a'] = { lemma: lemma, gender: 'f', number: 'singular' };
    passiveParticiples['$' + stem + 'os'] = { lemma: lemma, gender: 'm', number: 'plural' };
    passiveParticiples['$' + stem + 'as'] = { lemma: lemma, gender: 'f', number: 'plural' };
  }
  [
    ['amar', 'amad'], ['comprar', 'comprad'], ['ler', 'lid'], ['escrever', 'escrit'], ['publicar', 'publicad'],
    ['ver', 'vist'], ['abrir', 'abert'], ['cortar', 'cortad'], ['encontrar', 'encontrad'], ['trazer', 'trazid'],
    ['ouvir', 'ouvid'], ['sentir', 'sentid'], ['guardar', 'guardad'], ['procurar', 'procurad'], ['perder', 'perdid'],
    ['achar', 'achad'], ['construir', 'construíd'], ['criar', 'criad'], ['pintar', 'pintad'], ['desenhar', 'desenhad'],
    ['contar', 'contad'], ['narrar', 'narrad'], ['lembrar', 'lembrad'], ['esquecer', 'esquecid'], ['escolher', 'escolhid'],
    ['seguir', 'seguid'], ['deixar', 'deixad'], ['levar', 'levad'], ['segurar', 'segurad'], ['fechar', 'fechad'],
    ['preparar', 'preparad'], ['ensinar', 'ensinad'], ['aprender', 'aprendid'], ['entender', 'entendid'],
    ['compreender', 'compreendid'], ['explicar', 'explicad'], ['mostrar', 'mostrad'], ['esconder', 'escondid'],
    ['revelar', 'revelad'], ['descobrir', 'descobert'], ['inventar', 'inventad'], ['imaginar', 'imaginad'],
    ['observar', 'observad'], ['admirar', 'admirad'], ['visitar', 'visitad'], ['conhecer', 'conhecid'],
    ['receber', 'recebid'], ['enviar', 'enviad'], ['assinar', 'assinad'], ['revisar', 'revisad'],
    ['corrigir', 'corrigid'], ['traduzir', 'traduzid'], ['recitar', 'recitad'], ['acender', 'aces'],
    ['apagar', 'apagad'], ['devolver', 'devolvid'], ['oferecer', 'oferecid'], ['dedicar', 'dedicad'],
    ['prometer', 'prometid'], ['tocar', 'tocad'], ['cantar', 'cantad'], ['perceber', 'percebid'], ['notar', 'notad']
  ].forEach(function (pair) { addPassiveBiform(pair[0], pair[1]); });
  passiveParticiples.$entregue = { lemma: 'entregar', gender: 'u', number: 'singular' };
  passiveParticiples.$entregues = { lemma: 'entregar', gender: 'u', number: 'plural' };

  function pattern(words, kind) {
    words.split(' ').forEach(function (lemma) {
      if (!lemma) { return; }
      var key = '$' + lemma;
      if (!frames[key]) { frames[key] = []; }
      frames[key].push({ id: 'REG-' + lemma + '-' + kind, lemma: lemma, pattern: kind, status: 'implementado-no-recorte', origin: origin });
    });
  }
  /* Usos reconhecidos, nunca classificação permanente do verbo. */
  pattern('amar comprar ler escrever publicar ver abrir cortar encontrar trazer ouvir sentir guardar procurar perder achar construir criar pintar desenhar contar narrar lembrar esquecer escolher seguir deixar levar pegar segurar fechar beber comer preparar estudar ensinar aprender entender compreender explicar mostrar esconder revelar descobrir inventar imaginar observar admirar visitar conhecer receber enviar entregar assinar revisar corrigir traduzir recitar acender apagar devolver oferecer dedicar prometer tocar começar perceber notar', 'objeto-direto');
  pattern('ser estar parecer ficar continuar permanecer', 'predicativo');
  pattern('dar entregar enviar mostrar contar escrever trazer devolver oferecer dedicar prometer ensinar explicar revelar', 'direto-e-indireto-a');
  pattern('precisar cuidar duvidar', 'objeto-indireto-de');
  pattern('pensar acreditar confiar insistir', 'objeto-indireto-em');
  pattern('sonhar concordar', 'objeto-indireto-com');
  pattern('pertencer obedecer resistir assistir', 'objeto-indireto-a');
  pattern('dizer saber ver ouvir sentir pensar acreditar descobrir entender compreender perceber notar lembrar esquecer prometer revelar contar explicar imaginar', 'oracao-objetiva-direta');
  pattern('cantar andar correr sair partir trabalhar chegar terminar dormir acordar sorrir chorar rir cair nascer morrer crescer viver esperar caminhar passear viajar voltar retornar descansar silenciar brilhar florescer escapar fugir entrar descer subir parar navegar passar ficar permanecer morar', 'sem-complemento');

  function copy(record) { var out = {}; Object.keys(record).forEach(function (k) { out[k] = record[k]; }); return out; }
  function framesFor(lemma) { return (frames['$' + lemma] || []).map(copy); }
  function verbReadings(form) {
    var base = E.contextualMorphology ? E.contextualMorphology.readings(form).verbs : [];
    var more = extraVerbs['$' + form] || [];
    if (!more.length) { return base.map(function (f) { return f.slice(); }); }
    var out = [], seen = {}, i, k, f;
    for (i = 0; i < base.length; i += 1) {
      f = base[i]; k = f.join('|');
      if (!seen[k]) { seen[k] = true; out.push(f.slice()); }
    }
    for (i = 0; i < more.length; i += 1) {
      f = more[i]; k = f.join('|');
      if (!seen[k]) { seen[k] = true; out.push(f.slice()); }
    }
    return out;
  }

  var clitics = {
    me: { person: 1, number: 'singular', roles: ['objeto-direto', 'objeto-indireto'] },
    te: { person: 2, number: 'singular', roles: ['objeto-direto', 'objeto-indireto'] },
    nos: { person: 1, number: 'plural', roles: ['objeto-direto', 'objeto-indireto'] },
    lhe: { person: 3, number: 'singular', roles: ['objeto-indireto'] },
    lhes: { person: 3, number: 'plural', roles: ['objeto-indireto'] }
  };

  function p01NounReading(form, reqG, reqN) {
    if (!reqG || !reqN || !E.getLexicoP01) { return null; }
    var p01 = E.getLexicoP01().peekPos(form);
    if (!p01 || !p01.classes || p01.classes.length !== 1 || p01.classes[0] !== 'substantivo') { return null; }
    var endsS = /s$/.test(form);
    if (reqN === 'plural' && !endsS) { return null; }
    if (reqN === 'singular' && endsS && form !== p01.lemma) { return null; }
    return { form: form, wordClass: 'substantivo', gender: reqG, number: reqN, origin: 'P01 offline (92k formas)' };
  }

  function p01AdjectiveReading(form) {
    if (!E.getLexicoP01) { return null; }
    var p01 = E.getLexicoP01().peekPos(form);
    if (!p01 || !p01.classes || p01.classes.length !== 1 || p01.classes[0] !== 'adjetivo') { return null; }
    var gender = 'u';
    if (/o(?:s)?$/.test(form)) { gender = 'm'; }
    else if (/a(?:s)?$/.test(form)) { gender = 'f'; }
    var number = (/s$/.test(form) && form !== p01.lemma) ? 'plural' : 'singular';
    return { gender: gender, number: number, origin: 'P01 offline (92k formas)' };
  }

  E.syntaxLexicon = {
    version: 'lexico-sintatico-7',
    nounReadings: function (form) { return (nouns['$' + form] || []).map(copy); },
    p01NounReading: p01NounReading,
    p01AdjectiveReading: p01AdjectiveReading,
    cliticReading: function (form) {
      if (!own.call(clitics, form)) { return null; }
      var c = clitics[form];
      return { person: c.person, number: c.number, roles: c.roles.slice() };
    },
    articleReading: function (form) { return own.call(articles, form) ? articles[form].slice() : null; },
    determinerReading: function (form) { return own.call(determiners, form) ? copy(determiners[form]) : null; },
    adjectiveReading: function (form) { return own.call(adjectives, '$' + form) ? copy(adjectives['$' + form]) : null; },
    passiveParticipleReading: function (form) { return own.call(passiveParticiples, '$' + form) ? copy(passiveParticiples['$' + form]) : null; },
    prepReading: function (form) {
      if (!own.call(prepositions, form)) { return null; }
      var p = prepositions[form];
      return { base: p.base, det: p.det ? p.det.slice() : null };
    },
    coordReading: function (form) { return own.call(coordConjs, form) ? coordConjs[form] : null; },
    subordReading: function (form) { return own.call(subordConjs, form) ? subordConjs[form] : null; },
    isFinalAdverb: function (form) { return finalAdverbs.indexOf(form) >= 0; },
    isProperName: function (form) { return own.call(properNames, form); },
    properNameGender: function (form) { return own.call(properNames, form) ? properNames[form] : null; },
    isVocativeNoun: function (form) { return vocativeNouns.indexOf(form) >= 0; },
    verbReadings: verbReadings,
    framesFor: framesFor,
    frame: function (lemma, kind) {
      var candidates = framesFor(lemma).filter(function (f) { return f.pattern === kind; });
      return candidates.length === 1 ? candidates[0] : null;
    }
  };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: ptbr/relacoes-sintaticas.js */
/* Relações em construções simples, literárias, passivas, coordenadas, subordinadas, elipse, aposto, vocativo, clíticos e reduzidas. ES5; recebe texto, nunca o editor. */
(function (root) {
  'use strict';
  var E = root.Escr, D = E.grammarData, version = 'sintaxe-8-fase2';
  var source = { title: 'Cunha e Cintra, 7ª ed., 2ª impressão, 2017, pp. 136–140, 145–154, 168–173, 394–397, 510–513 e 593–625; Bechara, Lições de Português pela Análise Sintática, arquivo recebido, páginas PDF 22, 48, 75–76, 94–96 e 103. Terminologia tradicional; critérios computacionais locais, não algoritmos dos autores.', url: null };
  var groupSource = { title: source.title + ' Locuções: Cunha/Cintra, pp. 408–411; Bechara, páginas PDF 318, 322 e 340–343. Limites de auxiliaridade preservados.', url: null };
  var L = E.syntaxLexicon;
  var ADJUNCT_PREPS = ['em', 'por', 'com', 'sem', 'sobre', 'sob', 'entre', 'até'];
  var INDIRECT_FRAMES = [
    ['objeto-indireto-de', 'de'],
    ['objeto-indireto-em', 'em'],
    ['objeto-indireto-com', 'com'],
    ['objeto-indireto-a', 'a']
  ];
  function has(a, s) { return a.indexOf(s) >= 0; }
  function span(text, a, b) { return { start: a, end: b, snippet: text.slice(a, b) }; }
  function agreesGender(a, b) { return !a || !b || a === 'u' || b === 'u' || a === b; }
  function pronounGender(word) {
    if (word === 'ele' || word === 'eles') { return 'm'; }
    if (word === 'ela' || word === 'elas') { return 'f'; }
    return 'u';
  }
  function implicitPronoun(person, number) {
    if (person === 1 && number === 'singular') { return 'eu'; }
    if (person === 2 && number === 'singular') { return 'tu'; }
    if (person === 1 && number === 'plural') { return 'nós'; }
    return null;
  }
  function adjReading(word) {
    if (L.adjectiveReading) {
      var r = L.adjectiveReading(word);
      if (r) { return r; }
    }
    if (has(D.classes.adjetivo, word)) { return { gender: 'u', number: null }; }
    return L.p01AdjectiveReading ? L.p01AdjectiveReading(word) : null;
  }

  /* Núcleo de sintagma nominal reutilizável para sujeito, complementos e aposto explicativo */
  function matchNominalCore(text, ts, a, b, isSubject, forcedDet) {
    var p = a, det = null, det2 = null, noun, candidates, head, pronoun, reqG, reqN, adj;
    if (b <= a) { return null; }
    pronoun = E.maturationData.subjects[ts[a].value];
    if (isSubject && !forcedDet && b === a + 1 && pronoun) {
      return { head: a, person: pronoun[0], number: pronoun[1], gender: pronounGender(ts[a].value) };
    }
    if (forcedDet) {
      reqG = forcedDet[0]; reqN = forcedDet[1];
    } else {
      det = L.determinerReading ? L.determinerReading(ts[p].value) : null;
      if (!det) {
        var art = L.articleReading(ts[p].value);
        if (art) { det = { gender: art[0], number: art[1], kind: 'artigo' }; }
      }
      if (det) {
        reqG = det.gender; reqN = det.number; p++;
        if (det.kind === 'artigo' && p < b && L.determinerReading) {
          det2 = L.determinerReading(ts[p].value);
          if (det2 && det2.kind === 'possessivo' && det2.gender === reqG && det2.number === reqN) {
            p++;
          } else {
            det2 = null;
          }
        }
      }
    }
    if (p >= b) { return null; }

    /* Epíteto literário anteposto ao substantivo, sempre com determinante */
    if ((det || forcedDet) && p + 1 < b) {
      var candAdj = adjReading(ts[p].value);
      var nextNouns = L.nounReadings(ts[p + 1].value);
      var hasNextNoun = nextNouns.length > 0 || !!(L.p01NounReading && L.p01NounReading(ts[p + 1].value, reqG, reqN));
      if (candAdj && !has(['aberto', 'aberta', 'abertos', 'abertas'], ts[p].value) && hasNextNoun &&
          agreesGender(candAdj.gender, reqG) && (!candAdj.number || candAdj.number === reqN)) {
        p++;
      }
    }

    head = p;
    var rawNouns = L.nounReadings(ts[p].value);
    if (det || forcedDet) {
      candidates = rawNouns.filter(function (r) { return r.gender === reqG && r.number === reqN; });
      if (!rawNouns.length && L.p01NounReading) {
        var p01Noun = L.p01NounReading(ts[p].value, reqG, reqN);
        if (p01Noun) { candidates = [p01Noun]; }
      }
    } else {
      candidates = rawNouns;
    }
    if (candidates.length > 1) { return null; }
    noun = candidates[0];
    if (!noun) {
      if (p === a && !forcedDet && b === a + 1 && L.isProperName(ts[p].value) && /^[A-ZÀ-ÖØ-Þ]/.test(text.charAt(ts[p].start))) {
        var pg = L.properNameGender ? (L.properNameGender(ts[p].value) || 'u') : 'u';
        return { head: p, person: 3, number: 'singular', gender: pg };
      }
      return null;
    }
    if (!det && !forcedDet) {
      if (E.contextualMorphology.readings(ts[p].value).classes.length > 1) { return null; }
      if (L.verbReadings && L.verbReadings(ts[p].value).length > 0) { return null; }
    }
    p++;
    if (!isSubject && p < b) { return null; }
    if (b - p > 2) { return null; }
    for (; p < b; p++) {
      adj = adjReading(ts[p].value);
      if (!adj || !agreesGender(adj.gender, noun.gender) || (adj.number && adj.number !== noun.number)) { return null; }
    }
    return { head: head, person: 3, number: noun.number, gender: noun.gender };
  }

  function matchNominal(text, ts, a, b, isSubject, forcedDet) {
    var simple = matchNominalCore(text, ts, a, b, isSubject, forcedDet);
    if (simple) { return simple; }
    if (!L.prepReading || b - a < 3) { return null; }
    var split, prep, left, right, found = null;
    for (split = a + 1; split < b - 1; split++) {
      prep = L.prepReading(ts[split].value);
      if (!prep || prep.base !== 'de') { continue; }
      left = matchNominalCore(text, ts, a, split, isSubject, forcedDet);
      if (!left || left.person !== 3) { continue; }
      right = matchNominalCore(text, ts, split + 1, b, false, prep.det);
      if (!right) { continue; }
      if (found) { return null; }
      found = left;
    }
    return found;
  }

  /* Vocativo: nome próprio ou interlocutor vocativo (com possessivo/adjetivo opcionais em concordância) */
  function parseVocative(text, vTs) {
    var n = vTs.length, p = 0, poss = null, preAdj = null, head, noun, cands;
    if (n < 1 || n > 3) { return null; }
    if (E.maturationData.subjects[vTs[0].value]) { return null; }
    if (p < n - 1 && L.determinerReading) {
      var d = L.determinerReading(vTs[p].value);
      if (d && d.kind === 'possessivo') { poss = d; p++; }
    }
    if (p < n - 1) {
      var a = adjReading(vTs[p].value);
      if (a && (!poss || (agreesGender(a.gender, poss.gender) && (!a.number || a.number === poss.number)))) {
        preAdj = a; p++;
      }
    }
    if (p !== n - 1) { return null; }
    head = p;
    var w = vTs[head].value;
    if (L.isProperName(w) && /^[A-ZÀ-ÖØ-Þ]/.test(text.charAt(vTs[head].start))) {
      var pg = L.properNameGender ? (L.properNameGender(w) || 'u') : 'u';
      if (poss && (!agreesGender(poss.gender, pg) || poss.number !== 'singular')) { return null; }
      if (preAdj && (!agreesGender(preAdj.gender, pg) || (preAdj.number && preAdj.number !== 'singular'))) { return null; }
      return { head: head, gender: pg, number: 'singular' };
    }
    if (!L.isVocativeNoun || !L.isVocativeNoun(w)) { return null; }
    cands = L.nounReadings(w);
    if (poss) { cands = cands.filter(function (r) { return r.gender === poss.gender && r.number === poss.number; }); }
    if (preAdj) { cands = cands.filter(function (r) { return agreesGender(preAdj.gender, r.gender) && (!preAdj.number || preAdj.number === r.number); }); }
    if (cands.length !== 1) { return null; }
    noun = cands[0];
    return { head: head, gender: noun.gender, number: noun.number };
  }

  /* Adjunto adverbial deslocado (anteposto, isolado por vírgula) */
  function parseFrontAdjunct(text, fTs) {
    if (!fTs.length || fTs.length > 8) { return null; }
    if (fTs.length === 1) {
      var isAdv = L.isFinalAdverb ? L.isFinalAdverb(fTs[0].value) : has(D.finalAdverbs, fTs[0].value);
      return isAdv ? { head: 0, prep: null } : null;
    }
    if (!L.prepReading || fTs[0].value === 'por') { return null; }
    var prep = L.prepReading(fTs[0].value);
    if (!prep || !has(ADJUNCT_PREPS, prep.base)) { return null; }
    var nom = matchNominal(text, fTs, 1, fTs.length, false, prep.det);
    if (!nom) { return null; }
    return { head: nom.head, prep: fTs[0].value };
  }

  /* Oração reduzida de gerúndio ou de infinitivo precedido de "ao" */
  function parseReducedClause(text, rTs) {
    if (!E.verbGroups || !E.verbGroups.lookupNominal || !rTs.length || rTs.length > 14) { return null; }
    var n = rTs.length, vStart = 0, verbEnd, mainIdx, reducedKind, hasAo = false, nf;
    if (rTs[0].value === 'ao' && n >= 2) {
      nf = E.verbGroups.lookupNominal(rTs[1].value);
      if (!nf || nf.kind !== 'infinitivo') { return null; }
      verbEnd = 2; mainIdx = 1; reducedKind = 'infinitivo'; hasAo = true;
    } else {
      nf = E.verbGroups.lookupNominal(rTs[0].value);
      if (!nf || nf.kind !== 'gerúndio') { return null; }
      verbEnd = 1; mainIdx = 0; reducedKind = 'gerúndio';
    }
    var lemma = nf.lemma;
    var adjOptions = [{ end: n, adv: null }];
    if (n > verbEnd && (L.isFinalAdverb ? L.isFinalAdverb(rTs[n - 1].value) : has(D.finalAdverbs, rTs[n - 1].value))) {
      adjOptions.push({ end: n - 1, adv: { a: n - 1, b: n, head: n - 1, prep: null } });
    }
    if (L.prepReading) {
      var pi, ap, aNom;
      for (pi = verbEnd; pi < n - 1; pi++) {
        if (rTs[pi].value === 'por') { continue; }
        ap = L.prepReading(rTs[pi].value);
        if (!ap || !has(ADJUNCT_PREPS, ap.base)) { continue; }
        if (pi === verbEnd && L.frame(lemma, 'objeto-indireto-' + ap.base)) { continue; }
        aNom = matchNominal(text, rTs, pi + 1, n, false, ap.det);
        if (aNom) {
          adjOptions.push({ end: pi, adv: { a: pi, b: n, head: aNom.head, prep: rTs[pi].value } });
        }
      }
    }
    var matches = [], ai;
    for (ai = 0; ai < adjOptions.length; ai++) {
      var end = adjOptions[ai].end, advInfo = adjOptions[ai].adv, frame, object, pushed = false;
      function pushRed(extraRoles, usedFrame) {
        var baseRoles = [
          { key: 'predicado', role: 'Predicado', a: 0, b: n },
          { key: 'verbo', role: 'Verbo (' + reducedKind + ')', a: vStart, b: verbEnd, head: mainIdx }
        ];
        var ri;
        for (ri = 0; ri < extraRoles.length; ri++) { baseRoles.push(extraRoles[ri]); }
        if (advInfo) { baseRoles.push({ key: 'adjunto', role: 'Adjunto adverbial', a: advInfo.a, b: advInfo.b, head: advInfo.head, prep: advInfo.prep || null }); }
        matches.push({
          roles: baseRoles, verb: vStart, verbEnd: verbEnd, lemma: lemma,
          forms: [[lemma, reducedKind, 0, 'invariável']],
          group: null, passive: null,
          reduced: { kind: reducedKind, main: mainIdx, hasAo: hasAo },
          implicitSubject: null, subjectNumber: null, frame: usedFrame
        });
        pushed = true;
      }
      object = matchNominal(text, rTs, verbEnd, end, false, null);
      if ((frame = L.frame(lemma, 'objeto-direto')) && object) {
        pushRed([{ key: 'objeto', role: 'Objeto direto', a: verbEnd, b: end, head: object.head }], frame);
      }
      if (!pushed && (frame = L.frame(lemma, 'direto-e-indireto-a')) && end > verbEnd + 2) {
        var j, sp, objBit, indBit, bitMatches = [];
        for (j = verbEnd + 1; j < end - 1; j++) {
          sp = L.prepReading ? L.prepReading(rTs[j].value) : (rTs[j].value === 'a' ? { base: 'a', det: null } : null);
          if (!sp || (sp.base !== 'a' && sp.base !== 'para')) { continue; }
          objBit = matchNominal(text, rTs, verbEnd, j, false, null);
          if (!objBit) { continue; }
          indBit = matchNominal(text, rTs, j + 1, end, false, sp.det);
          if (!indBit) { continue; }
          bitMatches.push({ split: j, obj: objBit, ind: indBit, prep: rTs[j].value });
        }
        if (bitMatches.length === 1) {
          var bm = bitMatches[0];
          pushRed([
            { key: 'objeto', role: 'Objeto direto', a: verbEnd, b: bm.split, head: bm.obj.head },
            { key: 'indireto', role: 'Objeto indireto', a: bm.split, b: end, head: bm.ind.head, prep: bm.prep }
          ], frame);
        }
      }
      if (!pushed && L.prepReading && end > verbEnd + 1) {
        var prepStart = L.prepReading(rTs[verbEnd].value);
        if (prepStart) {
          var fi, indNom;
          for (fi = 0; fi < INDIRECT_FRAMES.length; fi++) {
            if (prepStart.base === INDIRECT_FRAMES[fi][1] && (frame = L.frame(lemma, INDIRECT_FRAMES[fi][0]))) {
              indNom = matchNominal(text, rTs, verbEnd + 1, end, false, prepStart.det);
              if (indNom) {
                pushRed([{ key: 'indireto', role: 'Objeto indireto', a: verbEnd, b: end, head: indNom.head, prep: rTs[verbEnd].value }], frame);
              }
            }
          }
        }
      }
      if (!pushed && (frame = L.frame(lemma, 'sem-complemento')) && end === verbEnd) {
        pushRed([], frame);
      }
    }
    return matches.length === 1 ? matches[0] : null;
  }

  function parseSingle(text, ts, opts) {
    var expectIntegrante = !!(opts && opts.expectIntegrante);
    var n = ts.length, v, firstVerb, forms, lemma, subject, neg = -1, group, verbEnd;
    if (n < 1 || n > 28) { return null; }

    function nominal(a, b, isSubject, forcedDet) {
      return matchNominal(text, ts, a, b, isSubject, forcedDet);
    }

    function parseSubject(a, b) {
      var simple = nominal(a, b, true, null);
      if (simple) { return simple; }
      if (b - a < 3) { return null; }
      var split, s1, s2, person, gender, found = null;
      for (split = a + 1; split < b - 1; split++) {
        if (ts[split].value !== 'e') { continue; }
        s1 = nominal(a, split, true, null);
        if (!s1) { continue; }
        s2 = nominal(split + 1, b, true, null);
        if (!s2) { continue; }
        if (s1.person === 1 || s2.person === 1) {
          person = 1;
        } else if (s1.person === 2 || s2.person === 2) {
          continue;
        } else {
          person = 3;
        }
        if (s1.gender === 'f' && s2.gender === 'f') { gender = 'f'; }
        else if (s1.gender === 'm' || s2.gender === 'm') { gender = 'm'; }
        else { gender = 'u'; }
        if (found) { return null; }
        found = { compound: true, head: null, heads: [s1.head, s2.head], person: person, number: 'plural', gender: gender };
      }
      return found;
    }

    var matches = [];
    for (v = 0; v < n; v++) {
      var clitic = (v > 0 && L.cliticReading) ? L.cliticReading(ts[v - 1].value) : null;
      var cliticIdx = clitic ? v - 1 : -1;
      var beforeClitic = cliticIdx >= 0 ? cliticIdx : v;
      neg = (beforeClitic > 0 && ts[beforeClitic - 1].value === 'não') ? beforeClitic - 1 : -1;
      firstVerb = neg >= 0 ? neg : beforeClitic;
      var rawVerbs = L.verbReadings ? L.verbReadings(ts[v].value) : E.contextualMorphology.readings(ts[v].value).verbs;

      if (firstVerb === 0) {
        /* Sujeito oculto (desinencial): apenas 1ª/2ª pessoa inequívoca pela desinência (sem sincretismo 1ª/3ª) */
        var indForms = rawVerbs.filter(function (f) { return f[1].indexOf('indicativo:') === 0; });
        if (!indForms.length) { continue; }
        var pnKeys = [], pni, pnk;
        for (pni = 0; pni < indForms.length; pni++) {
          pnk = indForms[pni][2] + ':' + indForms[pni][3];
          if (!has(pnKeys, pnk)) { pnKeys.push(pnk); }
        }
        if (pnKeys.length !== 1) { continue; }
        var impPerson = indForms[0][2], impNumber = indForms[0][3];
        var impPron = implicitPronoun(impPerson, impNumber);
        if (!impPron) { continue; }
        /* Palavra isolada homógrafa de nome/adjetivo (ex.: "Canto.") permanece em abstenção (REL-N10). */
        if (n === 1) {
          var w0 = ts[v].value;
          var nonVerbCls = E.contextualMorphology.readings(w0).classes.filter(function (c) { return c !== 'verbo'; });
          if (L.nounReadings(w0).length > 0 || adjReading(w0) || nonVerbCls.length > 0) { continue; }
        }
        subject = { implicit: true, pronoun: impPron, person: impPerson, number: impNumber, gender: 'u' };
        forms = indForms;
      } else {
        subject = parseSubject(0, firstVerb);
        if (!subject) { continue; }
        forms = rawVerbs.filter(function (f) { return f[1].indexOf('indicativo:') === 0 && f[2] === subject.person && f[3] === subject.number; });
        if (!forms.length) { continue; }
      }

      /* Abstém-se de uso reflexivo/recíproco (me/te/nos com sujeito de mesma pessoa) */
      if (clitic && has(clitic.roles, 'objeto-direto') && clitic.person === subject.person) { continue; }

      /* Desambiguação pontual de ser/ir (foi, foram, fui) exclusivamente para passiva analítica com particípio + agente */
      var uniqueLemmas = [], uli;
      for (uli = 0; uli < forms.length; uli++) {
        if (!has(uniqueLemmas, forms[uli][0])) { uniqueLemmas.push(forms[uli][0]); }
      }
      var passiveOnlySer = false;
      if (uniqueLemmas.length === 1) {
        lemma = uniqueLemmas[0];
      } else if (!expectIntegrante && cliticIdx < 0 && !subject.implicit && uniqueLemmas.length === 2 && has(uniqueLemmas, 'ser') && has(uniqueLemmas, 'ir') &&
          v + 1 < n && L.passiveParticipleReading && L.passiveParticipleReading(ts[v + 1].value)) {
        lemma = 'ser';
        forms = forms.filter(function (f) { return f[0] === 'ser'; });
        passiveOnlySer = true;
      } else {
        continue;
      }

      /* 0. Voz passiva analítica com agente da passiva explícito (sujeito explícito) */
      if (!expectIntegrante && cliticIdx < 0 && !subject.implicit && lemma === 'ser' && v + 3 < n && L.passiveParticipleReading && L.prepReading) {
        var part = L.passiveParticipleReading(ts[v + 1].value);
        if (part && L.frame(part.lemma, 'objeto-direto') &&
            agreesGender(part.gender, subject.gender) && part.number === subject.number) {
          var passEnd = v + 2;
          var passAdjOpts = [{ end: n, adv: null }];
          if (n > passEnd + 2 && (L.isFinalAdverb ? L.isFinalAdverb(ts[n - 1].value) : has(D.finalAdverbs, ts[n - 1].value))) {
            passAdjOpts.push({ end: n - 1, adv: { a: n - 1, b: n, head: n - 1, prep: null } });
          }
          var ppi, pap, paNom;
          for (ppi = passEnd + 2; ppi < n - 1; ppi++) {
            if (ts[ppi].value === 'por') { continue; }
            pap = L.prepReading(ts[ppi].value);
            if (!pap || !has(ADJUNCT_PREPS, pap.base)) { continue; }
            paNom = nominal(ppi + 1, n, false, pap.det);
            if (paNom) {
              passAdjOpts.push({ end: ppi, adv: { a: ppi, b: n, head: paNom.head, prep: ts[ppi].value } });
            }
          }
          var pai;
          for (pai = 0; pai < passAdjOpts.length; pai++) {
            var pEnd = passAdjOpts[pai].end;
            var pAdv = passAdjOpts[pai].adv;
            if (pEnd <= passEnd + 1) { continue; }
            var agPrep = L.prepReading(ts[passEnd].value);
            if (!agPrep || agPrep.base !== 'por') { continue; }
            var agNom = nominal(passEnd + 1, pEnd, false, agPrep.det);
            if (!agNom) { continue; }
            var pSubjRole = subject.compound
              ? { key: 'sujeito', role: 'Sujeito paciente composto', a: 0, b: firstVerb, head: null, heads: subject.heads, passiveSubject: true }
              : { key: 'sujeito', role: 'Sujeito paciente', a: 0, b: firstVerb, head: subject.head, passiveSubject: true };
            var pRoles = [
              pSubjRole,
              { key: 'predicado', role: 'Predicado', a: firstVerb, b: n },
              { key: 'verbo', role: 'Locução passiva', a: v, b: passEnd, head: v + 1 },
              { key: 'agente', role: 'Agente da passiva', a: passEnd, b: pEnd, head: agNom.head, prep: ts[passEnd].value }
            ];
            if (neg >= 0) { pRoles.push({ key: 'negacao', role: 'Negação', a: neg, b: neg + 1, head: neg }); }
            if (pAdv) { pRoles.push({ key: 'adjunto', role: 'Adjunto adverbial', a: pAdv.a, b: pAdv.b, head: pAdv.head, prep: pAdv.prep || null }); }
            matches.push({
              roles: pRoles, verb: v, verbEnd: passEnd, lemma: part.lemma, forms: forms,
              group: null, passive: { first: v, main: v + 1, lemma: part.lemma },
              implicitSubject: null, subjectNumber: subject.number,
              frame: { id: 'PASS-' + part.lemma + '-analitica', lemma: part.lemma, pattern: 'voz-passiva-analitica' }
            });
          }
        }
      }
      if (passiveOnlySer) { continue; }

      group = E.verbGroups && E.verbGroups.match(ts, v, lemma);
      verbEnd = group ? group.last + 1 : v + 1;
      if (group) { lemma = group.lemma; }

      var impObj = subject.implicit ? {
        pronoun: subject.pronoun, person: subject.person, number: subject.number,
        label: 'Sujeito oculto: (' + subject.pronoun + ')'
      } : null;

      /* Modo específico para oração principal imediatamente antes de "que" integrante */
      if (expectIntegrante) {
        if (cliticIdx < 0 && verbEnd === n) {
          var intFrame = L.frame(lemma, 'oracao-objetiva-direta');
          if (intFrame) {
            var intRoles = [];
            if (!subject.implicit) {
              intRoles.push(subject.compound
                ? { key: 'sujeito', role: 'Sujeito composto', a: 0, b: firstVerb, head: null, heads: subject.heads }
                : { key: 'sujeito', role: 'Sujeito', a: 0, b: firstVerb, head: subject.head });
            }
            intRoles.push({ key: 'predicado', role: 'Predicado', a: firstVerb, b: n });
            intRoles.push({ key: 'verbo', role: group ? 'Locução verbal' : 'Núcleo verbal', a: v, b: verbEnd, head: group ? group.main : v });
            if (neg >= 0) { intRoles.push({ key: 'negacao', role: 'Negação', a: neg, b: neg + 1, head: neg }); }
            matches.push({ roles: intRoles, verb: v, verbEnd: verbEnd, lemma: lemma, forms: forms, group: group || null, passive: null, implicitSubject: impObj, subjectNumber: subject.number, frame: intFrame });
          }
        }
        continue;
      }

      var adjOptions = [{ end: n, adv: null }];
      if (n > verbEnd && (L.isFinalAdverb ? L.isFinalAdverb(ts[n - 1].value) : has(D.finalAdverbs, ts[n - 1].value))) {
        adjOptions.push({ end: n - 1, adv: { a: n - 1, b: n, head: n - 1, prep: null } });
      }
      if (L.prepReading) {
        var pi, ap, aNom;
        for (pi = verbEnd; pi < n - 1; pi++) {
          if (ts[pi].value === 'por') { continue; }
          ap = L.prepReading(ts[pi].value);
          if (!ap || !has(ADJUNCT_PREPS, ap.base)) { continue; }
          if (pi === verbEnd && L.frame(lemma, 'objeto-indireto-' + ap.base)) { continue; }
          aNom = nominal(pi + 1, n, false, ap.det);
          if (aNom) {
            adjOptions.push({ end: pi, adv: { a: pi, b: n, head: aNom.head, prep: ts[pi].value, prepBase: ap.base } });
          }
        }
      }

      var ai;
      for (ai = 0; ai < adjOptions.length; ai++) {
        var end = adjOptions[ai].end;
        var advInfo = adjOptions[ai].adv;
        var frame, object, prepStart, indNom, pushed = false;

        function pushMatch(extraRoles, usedFrame) {
          var baseRoles = [];
          if (!subject.implicit) {
            baseRoles.push(subject.compound
              ? { key: 'sujeito', role: 'Sujeito composto', a: 0, b: firstVerb, head: null, heads: subject.heads }
              : { key: 'sujeito', role: 'Sujeito', a: 0, b: firstVerb, head: subject.head });
          }
          baseRoles.push({ key: 'predicado', role: 'Predicado', a: firstVerb, b: n });
          baseRoles.push({ key: 'verbo', role: group ? 'Locução verbal' : (usedFrame.pattern === 'predicativo' ? 'Verbo de ligação' : 'Núcleo verbal'), a: v, b: verbEnd, head: group ? group.main : v });
          var ri;
          for (ri = 0; ri < extraRoles.length; ri++) { baseRoles.push(extraRoles[ri]); }
          if (neg >= 0) { baseRoles.push({ key: 'negacao', role: 'Negação', a: neg, b: neg + 1, head: neg }); }
          if (advInfo) { baseRoles.push({ key: 'adjunto', role: 'Adjunto adverbial', a: advInfo.a, b: advInfo.b, head: advInfo.head, prep: advInfo.prep || null }); }
          matches.push({ roles: baseRoles, verb: v, verbEnd: verbEnd, lemma: lemma, forms: forms, group: group || null, passive: null, implicitSubject: impObj, subjectNumber: subject.number, frame: usedFrame });
          pushed = true;
        }

        if (cliticIdx >= 0) {
          /* Clítico pronominal átono em próclise (me, te, nos, lhe, lhes) */
          if (has(clitic.roles, 'objeto-indireto')) {
            object = nominal(verbEnd, end, false, null);
            if ((frame = L.frame(lemma, 'direto-e-indireto-a')) && object) {
              pushMatch([
                { key: 'indireto', role: 'Objeto indireto', a: cliticIdx, b: cliticIdx + 1, head: cliticIdx, clitic: true },
                { key: 'objeto', role: 'Objeto direto', a: verbEnd, b: end, head: object.head }
              ], frame);
            }
            if (!pushed && end === verbEnd && !has(clitic.roles, 'objeto-direto') && (frame = L.frame(lemma, 'objeto-indireto-a'))) {
              pushMatch([
                { key: 'indireto', role: 'Objeto indireto', a: cliticIdx, b: cliticIdx + 1, head: cliticIdx, clitic: true }
              ], frame);
            }
            if (!pushed && end === verbEnd && has(clitic.roles, 'objeto-direto') && !L.frame(lemma, 'objeto-direto') && (frame = L.frame(lemma, 'objeto-indireto-a'))) {
              pushMatch([
                { key: 'indireto', role: 'Objeto indireto', a: cliticIdx, b: cliticIdx + 1, head: cliticIdx, clitic: true }
              ], frame);
            }
          }
          if (!pushed && has(clitic.roles, 'objeto-direto') && !L.frame(lemma, 'direto-e-indireto-a') && end === verbEnd && (frame = L.frame(lemma, 'objeto-direto'))) {
            pushMatch([
              { key: 'objeto', role: 'Objeto direto', a: cliticIdx, b: cliticIdx + 1, head: cliticIdx, clitic: true }
            ], frame);
          }
          continue;
        }

        /* 1. Objeto direto */
        object = nominal(verbEnd, end, false, null);
        if ((frame = L.frame(lemma, 'objeto-direto')) && object) {
          pushMatch([{ key: 'objeto', role: 'Objeto direto', a: verbEnd, b: end, head: object.head }], frame);
        }

        /* 2. Predicativo do sujeito (com verificação de concordância) */
        if (!pushed && !group && (frame = L.frame(lemma, 'predicativo')) && end === v + 2) {
          var predAdj = adjReading(ts[v + 1].value);
          if (predAdj && !has(['aberto', 'aberta', 'abertos', 'abertas'], ts[v + 1].value) &&
              agreesGender(predAdj.gender, subject.gender) && (!predAdj.number || predAdj.number === subject.number)) {
            pushMatch([{ key: 'predicativo', role: 'Predicativo do sujeito', a: v + 1, b: end, head: v + 1 }], frame);
          }
        }

        /* 3. Bitransitivo: objeto direto + objeto indireto com a/ao/à/aos/às/para */
        if (!pushed && (frame = L.frame(lemma, 'direto-e-indireto-a')) && end > verbEnd + 2) {
          var j, sp, objBit, indBit, bitMatches = [];
          for (j = verbEnd + 1; j < end - 1; j++) {
            sp = L.prepReading ? L.prepReading(ts[j].value) : (ts[j].value === 'a' ? { base: 'a', det: null } : null);
            if (!sp || (sp.base !== 'a' && sp.base !== 'para')) { continue; }
            objBit = nominal(verbEnd, j, false, null);
            if (!objBit) { continue; }
            indBit = nominal(j + 1, end, false, sp.det);
            if (!indBit) { continue; }
            bitMatches.push({ split: j, obj: objBit, ind: indBit, prep: ts[j].value });
          }
          if (bitMatches.length === 1) {
            var bm = bitMatches[0];
            pushMatch([
              { key: 'objeto', role: 'Objeto direto', a: verbEnd, b: bm.split, head: bm.obj.head },
              { key: 'indireto', role: 'Objeto indireto', a: bm.split, b: end, head: bm.ind.head, prep: bm.prep }
            ], frame);
          }
        }

        /* 4. Transitivo indireto (regência explícita de/em/com/a) */
        if (!pushed && L.prepReading && end > verbEnd + 1) {
          prepStart = L.prepReading(ts[verbEnd].value);
          if (prepStart) {
            var fi;
            for (fi = 0; fi < INDIRECT_FRAMES.length; fi++) {
              if (prepStart.base === INDIRECT_FRAMES[fi][1] && (frame = L.frame(lemma, INDIRECT_FRAMES[fi][0]))) {
                indNom = nominal(verbEnd + 1, end, false, prepStart.det);
                if (indNom) {
                  pushMatch([{ key: 'indireto', role: 'Objeto indireto', a: verbEnd, b: end, head: indNom.head, prep: ts[verbEnd].value }], frame);
                }
              }
            }
          }
        }

        /* 5. Intransitivo (sem complemento) */
        if (!pushed && (frame = L.frame(lemma, 'sem-complemento')) && end === verbEnd) {
          pushMatch([], frame);
        }
      }
    }
    return matches.length === 1 ? matches[0] : null;
  }

  function gapsValid(cut, ts, commaBeforeIdx, mode) {
    var j, gap;
    for (j = 1; j < ts.length; j++) {
      gap = cut.slice(ts[j - 1].end, ts[j].start);
      if (j === commaBeforeIdx) {
        if (mode === 'required') {
          if (!/^,[ \t\u00a0]+$/.test(gap)) { return false; }
        } else {
          if (!/^,?[ \t\u00a0]+$/.test(gap)) { return false; }
        }
      } else {
        if (!/^[ \t\u00a0]+$/.test(gap)) { return false; }
      }
    }
    return true;
  }

  /* Coleta índices exatos de vírgulas entre tokens; retorna null se houver qualquer outra pontuação */
  function commaPositions(cut, ts) {
    var pos = [], j, gap;
    for (j = 1; j < ts.length; j++) {
      gap = cut.slice(ts[j - 1].end, ts[j].start);
      if (/^[ \t\u00a0]+$/.test(gap)) { continue; }
      if (/^,[ \t\u00a0]+$/.test(gap)) { pos.push(j); continue; }
      return null;
    }
    return pos;
  }

  /* Resolve oração simples (sujeito explícito/composto/oculto, passiva, vocativo, aposto) ou período de 2 orações */
  function parseSegment(cut, ts) {
    var candidates = [], ci, kind, ts1, ts2, r1, r2;
    var commas = commaPositions(cut, ts);
    if (!commas) { return null; }

    /* A. Oração simples sem vírgulas (sujeito simples, composto, oculto ou voz passiva com agente) */
    if (commas.length === 0) {
      var single = parseSingle(cut, ts, null);
      if (single) { candidates.push([{ ts: ts, result: single, link: null, vocative: null, appositive: null, frontAdjunct: null }]); }
    }

    /* B. Construções com 1 vírgula: Vocativo, Adjunto adverbial deslocado ou Oração reduzida (gerúndio / ao + infinitivo) */
    if (commas.length === 1 && ts.length >= 2) {
      var split = commas[0];
      var leftTs = ts.slice(0, split), rightTs = ts.slice(split);
      if (split >= 1 && split <= 3 && rightTs.length >= 1) {
        var vocInit = parseVocative(cut, leftTs);
        if (vocInit) {
          var rAfter = parseSingle(cut, rightTs, null);
          if (rAfter) {
            candidates.push([{ ts: rightTs, result: rAfter, link: null, vocative: { ts: leftTs, head: vocInit.head, pos: 'initial' }, appositive: null, frontAdjunct: null }]);
          }
        }
      }
      if (rightTs.length >= 1 && rightTs.length <= 3 && split >= 1) {
        var vocEnd = parseVocative(cut, rightTs);
        if (vocEnd) {
          var rBefore = parseSingle(cut, leftTs, null);
          if (rBefore) {
            candidates.push([{ ts: leftTs, result: rBefore, link: null, vocative: { ts: rightTs, head: vocEnd.head, pos: 'final' }, appositive: null, frontAdjunct: null }]);
          }
        }
      }
      var frontAdj = parseFrontAdjunct(cut, leftTs);
      if (frontAdj && rightTs.length >= 1) {
        var rFront = parseSingle(cut, rightTs, null);
        if (rFront) {
          candidates.push([{ ts: rightTs, result: rFront, link: null, vocative: null, appositive: null, frontAdjunct: { ts: leftTs, head: frontAdj.head, prep: frontAdj.prep } }]);
        }
      }
      var redLeft = parseReducedClause(cut, leftTs);
      if (redLeft && rightTs.length >= 1) {
        var rMainAfter = parseSingle(cut, rightTs, null);
        if (rMainAfter) {
          candidates.push([
            { ts: leftTs, result: redLeft, link: null, vocative: null, appositive: null, frontAdjunct: null },
            { ts: rightTs, result: rMainAfter, link: null, vocative: null, appositive: null, frontAdjunct: null }
          ]);
        }
      }
      var redRight = parseReducedClause(cut, rightTs);
      if (redRight && leftTs.length >= 1) {
        var rMainBefore = parseSingle(cut, leftTs, null);
        if (rMainBefore) {
          candidates.push([
            { ts: leftTs, result: rMainBefore, link: null, vocative: null, appositive: null, frontAdjunct: null },
            { ts: rightTs, result: redRight, link: null, vocative: null, appositive: null, frontAdjunct: null }
          ]);
        }
      }
    }

    /* C. Oração simples com Aposto explicativo pós-sujeito entre 2 vírgulas: [Sujeito], [Aposto], [Predicado] */
    if (commas.length === 2 && ts.length >= 4) {
      var c1 = commas[0], c2 = commas[1];
      if (c1 >= 1 && c2 > c1 && ts.length > c2) {
        var subjTs = ts.slice(0, c1), appTs = ts.slice(c1, c2), predTs = ts.slice(c2);
        var appNom = matchNominal(cut, appTs, 0, appTs.length, true, null);
        if (appNom && appNom.person === 3) {
          var combined = subjTs.concat(predTs);
          var rApp = parseSingle(cut, combined, null);
          if (rApp && !rApp.implicitSubject && rApp.roles[0].key === 'sujeito' &&
              rApp.roles[0].b === subjTs.length && appNom.number === rApp.subjectNumber) {
            candidates.push([{ ts: combined, result: rApp, link: null, vocative: null, appositive: { ts: appTs, head: appNom.head } }]);
          }
        }
      }
    }

    /* D. Períodos de duas orações (coordenadas, subordinadas adverbiais e integrantes com "que") */
    if (ts.length >= 3 && ts.length <= 44 && commas.length <= 1) {
      /* D1. Orações coordenadas */
      if (L.coordReading) {
        for (ci = 1; ci <= ts.length - 2; ci++) {
          kind = L.coordReading(ts[ci].value);
          if (!kind || !gapsValid(cut, ts, ci, 'optional')) { continue; }
          ts1 = ts.slice(0, ci); ts2 = ts.slice(ci + 1);
          r1 = parseSingle(cut, ts1, null);
          if (!r1) { continue; }
          r2 = parseSingle(cut, ts2, null);
          if (!r2) { continue; }
          candidates.push([
            { ts: ts1, result: r1, link: null, vocative: null, appositive: null },
            { ts: ts2, result: r2, link: { mode: 'coord', role: 'Conjunção coordenativa', ruleId: 'PTBR-REL-009', token: ts[ci], subKind: kind }, vocative: null, appositive: null }
          ]);
        }
      }

      /* D2. Oração subordinada adverbial posposta */
      if (L.subordReading) {
        for (ci = 1; ci <= ts.length - 2; ci++) {
          kind = L.subordReading(ts[ci].value);
          if (!kind || !gapsValid(cut, ts, ci, 'optional')) { continue; }
          ts1 = ts.slice(0, ci); ts2 = ts.slice(ci + 1);
          r1 = parseSingle(cut, ts1, null);
          if (!r1) { continue; }
          r2 = parseSingle(cut, ts2, null);
          if (!r2) { continue; }
          candidates.push([
            { ts: ts1, result: r1, link: null, vocative: null, appositive: null },
            { ts: ts2, result: r2, link: { mode: 'subord', role: 'Conjunção subordinativa', ruleId: 'PTBR-REL-011', token: ts[ci], subKind: kind }, vocative: null, appositive: null }
          ]);
        }

        /* D3. Oração subordinada adverbial anteposta com vírgula obrigatória */
        var leadSub = L.subordReading(ts[0].value);
        if (leadSub && commas.length === 1) {
          ci = commas[0];
          if (ci >= 2 && ci <= ts.length - 1 && gapsValid(cut, ts, ci, 'required')) {
            ts1 = ts.slice(1, ci); ts2 = ts.slice(ci);
            r1 = parseSingle(cut, ts1, null);
            if (r1) {
              r2 = parseSingle(cut, ts2, null);
              if (r2) {
                candidates.push([
                  { ts: ts1, result: r1, link: { mode: 'subord', role: 'Conjunção subordinativa', ruleId: 'PTBR-REL-011', token: ts[0], subKind: leadSub }, vocative: null, appositive: null },
                  { ts: ts2, result: r2, link: null, vocative: null, appositive: null }
                ]);
              }
            }
          }
        }
      }

      /* D4. Oração subordinada substantiva objetiva direta (integrante com "que") */
      if (commas.length === 0) {
        for (ci = 1; ci <= ts.length - 2; ci++) {
          if (ts[ci].value !== 'que') { continue; }
          ts1 = ts.slice(0, ci); ts2 = ts.slice(ci + 1);
          r1 = parseSingle(cut, ts1, { expectIntegrante: true });
          if (!r1) { continue; }
          r2 = parseSingle(cut, ts2, null);
          if (!r2) { continue; }
          candidates.push([
            { ts: ts1, result: r1, link: null, vocative: null, appositive: null },
            { ts: ts2, result: r2, link: { mode: 'integrante', role: 'Conjunção integrante', ruleId: 'PTBR-REL-012', token: ts[ci], subKind: 'integrante' }, vocative: null, appositive: null }
          ]);
        }
      }
    }

    return candidates.length === 1 ? candidates[0] : null;
  }

  function analyze(text, cap) {
    if (typeof text !== 'string') { throw new Error('A análise precisa receber texto.'); }
    cap = typeof cap === 'number' && cap > 0 ? Math.min(100, Math.floor(cap)) : 100;
    var cut = text.slice(0, 8000), tokens = E.reading.tokens(cut), partial = cut.length < text.length;
    if (tokens.length > 1600) { cut = cut.slice(0, tokens[1600].start); partial = true; }
    var clean = E.protectedText(cut), segments = E.reading.sentences(cut), out = [], analyzed = 0, skipped = 0, truncated = 0, capped = false, groups = 0;
    var limit = 'Hipótese tradicional para oração simples (sujeito explícito, composto ou oculto desinencial de 1ª/2ª pessoa), adjunto adverbial deslocado, vocativo, aposto explicativo pós-sujeito, clíticos em próclise (me, te, nos, lhe, lhes), voz passiva analítica com agente explícito, locuções (progressiva, composta, prospectiva e aspectuais), coordenação, subordinação adverbial/integrante e orações reduzidas (gerúndio e ao + infinitivo), com apoio lexical offline P01 sob determinante. Não resolve clíticos o/a/se, ênclise, passiva sem agente, sujeito indeterminado/impessoal, cadeias de auxiliares, modais, inversão ou subjuntivo. Ausência de leitura não indica erro. Até 8.000 unidades UTF-16 e 1.600 tokens; segmentos cortados não são analisados.';
    segments.forEach(function (segment) {
      var raw = cut.slice(segment.start, segment.end), stop = segment.end;
      var tail = cut.slice(segment.end), completeBoundary = /[\r\n]/.test(tail) || /[.!?…;]$/.test(raw) && (segment.end < cut.length || /^[\s.!?…;]/.test(text.charAt(cut.length)));
      if (partial && /^\s*$/.test(tail) && !completeBoundary) { truncated++; return; }
      if (raw.length > 1000 || clean.slice(segment.start, segment.end) !== raw) { skipped++; return; }
      var terminal = raw.match(/[.!?…;]+\s*$/);
      if (terminal) { stop = segment.start + terminal.index; }
      var ts = E.reading.tokens(cut.slice(segment.start, stop));
      if (!ts.length) { return; }
      ts.forEach(function (t) { t.start += segment.start; t.end += segment.start; });
      var outerClean = /^\s*$/.test(cut.slice(segment.start, ts[0].start)) && /^\s*$/.test(cut.slice(ts[ts.length - 1].end, stop));
      var clauses = outerClean && parseSegment(cut, ts);
      if (!clauses) { skipped++; return; }

      var totalRoles = 0, ci;
      for (ci = 0; ci < clauses.length; ci++) {
        totalRoles += clauses[ci].result.roles.length + (clauses[ci].link ? 1 : 0) + (clauses[ci].vocative ? 1 : 0) + (clauses[ci].appositive ? 1 : 0) + (clauses[ci].frontAdjunct ? 1 : 0);
      }
      if (out.length + totalRoles > cap) { capped = true; return; }

      for (ci = 0; ci < clauses.length; ci++) {
        var cTs = clauses[ci].ts;
        var result = clauses[ci].result;
        var link = clauses[ci].link;
        var voc = clauses[ci].vocative;
        var app = clauses[ci].appositive;
        var frontAdj = clauses[ci].frontAdjunct;
        analyzed++;
        if (result.group) { groups++; }

        var clauseStart = link ? link.token.start : cTs[0].start;
        var clauseEnd = cTs[cTs.length - 1].end;
        if (voc && voc.pos === 'initial') { clauseStart = voc.ts[0].start; }
        if (voc && voc.pos === 'final') { clauseEnd = voc.ts[voc.ts.length - 1].end; }
        if (frontAdj) { clauseStart = frontAdj.ts[0].start; }
        var id = 'sin-' + clauseStart;
        var verb = cTs[result.verb];
        var clause = span(text, clauseStart, clauseEnd);
        var verbText = text.slice(verb.start, cTs[result.verbEnd - 1].end);
        var edges = [];
        if (!result.implicitSubject && !result.reduced) {
          edges.push({ from: id + '-sujeito', to: id + '-verbo', type: 'sujeito-verbo', label: result.passive ? 'sujeito paciente ↔ verbo' : 'sujeito ↔ verbo' });
        }
        if (app) {
          edges.push({ from: id + '-sujeito', to: id + '-aposto', type: 'aposto', label: 'sujeito ↔ aposto' });
        }
        if (frontAdj) {
          edges.push({ from: id + '-verbo', to: id + '-adjunto-ini', type: 'adjunto', label: 'verbo ↔ adjunto adverbial' });
        }
        if (link) {
          var linkLabel = link.mode === 'integrante' ? 'conjunção integrante ↔ verbo' : ('conjunção (' + link.subKind + ') ↔ verbo');
          edges.push({ from: id + '-conjuncao', to: id + '-verbo', type: 'conjuncao', label: linkLabel });
        }
        result.roles.forEach(function (p) {
          if (has(['objeto', 'indireto', 'predicativo', 'agente', 'adjunto', 'negacao'], p.key)) {
            edges.push({ from: id + '-verbo', to: id + '-' + p.key, type: p.key, label: 'verbo ↔ ' + p.role.toLowerCase() });
          }
        });

        if (frontAdj) {
          var faA = frontAdj.ts[0].start, faB = frontAdj.ts[frontAdj.ts.length - 1].end;
          var faHead = span(text, frontAdj.ts[frontAdj.head].start, frontAdj.ts[frontAdj.head].end);
          var faObs = frontAdj.prep
            ? '“' + text.slice(faA, faB) + '” funciona como adjunto adverbial deslocado no início da oração (introduzido por “' + frontAdj.prep + '”, núcleo “' + faHead.snippet + '”), isolado por vírgula.'
            : '“' + text.slice(faA, faB) + '” funciona como adjunto adverbial deslocado no início da oração, isolado por vírgula.';
          out.push(E.instruments.finding('sintaxe', 'PTBR-REL-008', text, faA, faB,
            'Adjunto adverbial: uma leitura possível.', faObs,
            'A expressão circunstancial aparece anteposta ao sujeito/verbo e separada por vírgula.',
            'O deslocamento de adjuntos adverbiais para o início da frase é recurso frequente na prosa literária.',
            limit, source,
            {
              feature: 'Adjunto adverbial', analysisStatus: 'contextual', nodeId: id + '-adjunto-ini', parentId: id,
              clause: span(text, clause.start, clause.end), head: faHead,
              relations: edges.map(function (e) { return { from: e.from, to: e.to, type: e.type, label: e.label }; }),
              components: [], valencyFrame: { id: result.frame.id, lemma: result.frame.lemma, pattern: result.frame.pattern },
              groupKind: null, context: [span(text, verb.start, cTs[result.verbEnd - 1].end)],
              compatibleVerbs: result.forms.map(function (f) { return f.slice(); })
            }));
        }

        if (voc) {
          var va = voc.ts[0].start, vb = voc.ts[voc.ts.length - 1].end;
          var vHead = span(text, voc.ts[voc.head].start, voc.ts[voc.head].end);
          out.push(E.instruments.finding('sintaxe', 'PTBR-REL-013', text, va, vb,
            'Vocativo: uma leitura possível.',
            '“' + text.slice(va, vb) + '” funciona como vocativo, isolado por vírgula para chamar ou interpelar o interlocutor (núcleo “' + vHead.snippet + '”). Não integra o sujeito nem o predicado.',
            'O sintagma vocativo aparece separado por vírgula na periferia da oração.',
            'O vocativo é termo independente da estrutura sujeito-predicado; entonação e contexto discursivo confirmam o chamamento.',
            limit, source,
            {
              feature: 'Vocativo', analysisStatus: 'contextual', nodeId: id + '-vocativo', parentId: id,
              clause: span(text, clause.start, clause.end), head: vHead,
              relations: edges.map(function (e) { return { from: e.from, to: e.to, type: e.type, label: e.label }; }),
              components: [], valencyFrame: { id: result.frame.id, lemma: result.frame.lemma, pattern: result.frame.pattern },
              groupKind: null, context: [span(text, verb.start, cTs[result.verbEnd - 1].end)],
              compatibleVerbs: result.forms.map(function (f) { return f.slice(); })
            }));
        }

        if (app) {
          var aa = app.ts[0].start, ab = app.ts[app.ts.length - 1].end;
          var aHead = span(text, app.ts[app.head].start, app.ts[app.head].end);
          var sText = text.slice(cTs[0].start, cTs[result.roles[0].b - 1].end);
          out.push(E.instruments.finding('sintaxe', 'PTBR-REL-014', text, aa, ab,
            'Aposto explicativo: uma leitura possível.',
            '“' + text.slice(aa, ab) + '” explica ou especifica o sujeito “' + sText + '” entre vírgulas (núcleo “' + aHead.snippet + '”).',
            'O sintagma nominal aparece intercalado entre duas vírgulas logo após o sujeito, em concordância de número.',
            'Na tradição gramatical, o aposto explicativo retoma e esclarece o termo antecedente sem exercer função de predicativo verbal.',
            limit, source,
            {
              feature: 'Aposto explicativo', analysisStatus: 'contextual', nodeId: id + '-aposto', parentId: id,
              clause: span(text, clause.start, clause.end), head: aHead,
              relations: edges.map(function (e) { return { from: e.from, to: e.to, type: e.type, label: e.label }; }),
              components: [], valencyFrame: { id: result.frame.id, lemma: result.frame.lemma, pattern: result.frame.pattern },
              groupKind: null, context: [span(text, verb.start, cTs[result.verbEnd - 1].end)],
              compatibleVerbs: result.forms.map(function (f) { return f.slice(); })
            }));
        }

        if (link) {
          var conjText = text.slice(link.token.start, link.token.end);
          var linkObs = link.mode === 'coord'
            ? '“' + conjText + '” introduz esta oração coordenada (' + link.subKind + '), ligando-a à oração anterior dentro do período.'
            : link.mode === 'integrante'
              ? '“' + conjText + '” atua como conjunção integrante, introduzindo esta oração subordinada substantiva objetiva direta que completa o verbo da oração principal.'
              : '“' + conjText + '” introduz esta oração subordinada adverbial (' + link.subKind + '), estabelecendo relação de circunstância com a oração principal.';
          var linkExtra = {
            feature: link.role, analysisStatus: 'contextual',
            nodeId: id + '-conjuncao', parentId: id,
            clause: span(text, clause.start, clause.end), head: null,
            relations: edges.map(function (e) { return { from: e.from, to: e.to, type: e.type, label: e.label }; }),
            components: [], valencyFrame: { id: result.frame.id, lemma: result.frame.lemma, pattern: result.frame.pattern },
            groupKind: null, context: [span(text, verb.start, cTs[result.verbEnd - 1].end)],
            compatibleVerbs: result.forms.map(function (f) { return f.slice(); })
          };
          if (link.mode === 'coord') { linkExtra.coordKind = link.subKind; }
          else { linkExtra.subordKind = link.subKind; }
          out.push(E.instruments.finding('sintaxe', link.ruleId, text, link.token.start, link.token.end,
            link.role + ': uma leitura possível.', linkObs,
            'Duas orações completas foram identificadas no período em torno desta conjunção.',
            'A classificação (' + link.subKind + ') segue o uso tradicional mais frequente; o contexto estilístico pode acrescentar matizes.',
            limit, source, linkExtra));
        }

        result.roles.forEach(function (p) {
          var a = cTs[p.a].start, b = cTs[p.b - 1].end, head = typeof p.head === 'number' ? span(text, cTs[p.head].start, cTs[p.head].end) : null;
          var hasSubjRole = !result.implicitSubject && !result.reduced;
          var subjectText = hasSubjRole
            ? text.slice(cTs[0].start, cTs[result.roles[0].b - 1].end)
            : (result.implicitSubject ? ('(' + result.implicitSubject.pronoun + ')') : '(oração reduzida)');
          var predRole = hasSubjRole ? result.roles[1] : result.roles[0];
          var predText = text.slice(cTs[predRole.a].start, cTs[predRole.b - 1].end);
          var prepLabel = p.prep ? '“' + p.prep + '”' : 'a';
          var headWord = typeof p.head === 'number' ? text.slice(cTs[p.head].start, cTs[p.head].end) : '';
          var subjExplain = '';
          if (hasSubjRole && p.key === 'sujeito') {
            if (p.heads && p.heads.length === 2) {
              var h1 = text.slice(cTs[p.heads[0]].start, cTs[p.heads[0]].end);
              var h2 = text.slice(cTs[p.heads[1]].start, cTs[p.heads[1]].end);
              subjExplain = p.passiveSubject
                ? '“' + subjectText + '” forma um sujeito paciente composto (“' + h1 + '” e “' + h2 + '”) na voz passiva analítica, concordando com o auxiliar e o particípio.'
                : '“' + subjectText + '” forma um sujeito composto com dois núcleos (“' + h1 + '” e “' + h2 + '”), concordando no plural com “' + predText + '”.';
            } else {
              var sHeadTxt = typeof result.roles[0].head === 'number' ? text.slice(cTs[result.roles[0].head].start, cTs[result.roles[0].head].end) : subjectText;
              subjExplain = p.passiveSubject
                ? '“' + subjectText + '” recebe a ação expressa pela locução passiva “' + verbText + '” (sujeito paciente, núcleo “' + sHeadTxt + '”), concordando em gênero e número com o particípio.'
                : '“' + subjectText + '” é o grupo sobre o qual esta construção declara “' + predText + '”. Seu núcleo é “' + sHeadTxt + '”; há uma forma verbal compatível em pessoa e número.';
            }
          }
          var verbExplain;
          if (result.reduced) {
            verbExplain = result.reduced.hasAo
              ? '“' + verbText + '” forma o núcleo de uma oração reduzida de infinitivo (“ao” + infinitivo “' + text.slice(cTs[result.reduced.main].start, cTs[result.reduced.main].end) + '”), indicando circunstância temporal em relação à oração principal.'
              : '“' + verbText + '” forma o núcleo de uma oração reduzida de gerúndio (verbo “' + result.lemma + '”), ligada por vírgula à oração principal.';
          } else if (result.passive) {
            verbExplain = '“' + verbText + '” forma uma locução verbal na voz passiva analítica: auxiliar “' + text.slice(verb.start, verb.end) + '” (ser) + particípio “' + text.slice(cTs[result.passive.main].start, cTs[result.passive.main].end) + '” (' + result.passive.lemma + '), acompanhada de agente da passiva explícito.';
          } else if (result.group) {
            verbExplain = '“' + verbText + '” funciona como um grupo verbal nesta hipótese (' + result.group.kind + '). “' + text.slice(verb.start, verb.end) + '” é o auxiliar flexionado; “' + text.slice(cTs[result.group.main].start, cTs[result.group.main].end) + '” é o principal no ' + result.group.form + '. As duas formas não são contadas como duas orações.';
          } else if (p.role === 'Verbo de ligação') {
            verbExplain = '“' + verb.value + '” liga o sujeito ao predicativo nesta construção; não é apresentado como núcleo de um predicado verbal.';
          } else {
            verbExplain = '“' + verb.value + '” organiza o predicado nesta leitura. O sujeito e os complementos são identificados em relação a esse uso.';
          }
          if (result.implicitSubject && p.key === 'verbo') {
            verbExplain += ' Sujeito oculto (desinencial): a desinência verbal indica “' + result.implicitSubject.pronoun + '” (' + result.implicitSubject.person + 'ª pessoa do ' + result.implicitSubject.number + ') sem pronome explícito.';
          }
          var explanations = {
            sujeito: subjExplain,
            predicado: result.reduced
              ? 'Oração reduzida de ' + result.reduced.kind + ' articulada por vírgula à oração principal dentro do período.'
              : result.implicitSubject
                ? 'O predicado reúne toda a declaração desta oração com sujeito oculto (desinencial “' + result.implicitSubject.pronoun + '”).'
                : 'O predicado reúne o que esta oração declara a respeito de “' + subjectText + '”, incluindo o verbo e os termos que o acompanham.',
            verbo: verbExplain,
            objeto: p.clitic
              ? '“' + text.slice(a, b) + '” atua como pronome oblíquo átono (próclise) em função de objeto direto do verbo “' + result.lemma + '”.'
              : '“' + text.slice(a, b) + '” completa o emprego de “' + verbText + '” sem preposição necessária nesta construção. A leitura não se baseia apenas em vir depois do verbo.',
            indireto: p.clitic
              ? '“' + text.slice(a, b) + '” atua como pronome oblíquo átono (próclise) em função de objeto indireto do verbo “' + result.lemma + '”.'
              : '“' + text.slice(a, b) + '” completa, regido por ' + prepLabel + ', o verbo “' + result.lemma + '” nesta construção.',
            predicativo: '“' + text.slice(a, b) + '” atribui uma característica ao sujeito por meio do verbo de ligação.',
            agente: '“' + text.slice(a, b) + '” indica quem pratica a ação na voz passiva analítica, introduzido por ' + prepLabel + ' (núcleo “' + headWord + '”).',
            negacao: '“' + text.slice(a, b) + '” nega o predicado; pertence ao grupo do predicado.',
            adjunto: p.prep ? '“' + text.slice(a, b) + '” acrescenta uma circunstância preposicionada ao predicado (com núcleo “' + headWord + '”); não recebe o rótulo de objeto.' : '“' + text.slice(a, b) + '” acrescenta uma circunstância ao predicado; não recebe o rótulo de objeto direto.'
          };
          var ruleIds = { sujeito: '001', predicado: '002', verbo: '003', objeto: '004', indireto: '005', predicativo: '006', negacao: '007', adjunto: '008', agente: '010' };
          var components = [];
          if (result.reduced && result.reduced.hasAo && p.key === 'verbo') {
            components = [
              span(text, cTs[result.verb].start, cTs[result.verb].end),
              span(text, cTs[result.reduced.main].start, cTs[result.reduced.main].end)
            ];
            components[0].role = 'Preposição';
            components[1].role = 'Infinitivo';
          } else if (result.passive && p.key === 'verbo') {
            components = [
              span(text, verb.start, verb.end),
              span(text, cTs[result.passive.main].start, cTs[result.passive.main].end)
            ];
            components[0].role = 'Auxiliar';
            components[1].role = 'Particípio';
          } else if (result.group && p.key === 'verbo') {
            components = [span(text, verb.start, verb.end), span(text, cTs[result.group.main].start, cTs[result.group.main].end)];
            components[0].role = 'Auxiliar'; components[1].role = 'Principal';
            if (result.group.connector !== null) { var ct = cTs[result.group.connector], cs = span(text, ct.start, ct.end); cs.role = 'Preposição'; components.splice(1, 0, cs); }
          } else if (p.key === 'sujeito' && p.heads && p.heads.length === 2) {
            components = [
              span(text, cTs[p.heads[0]].start, cTs[p.heads[0]].end),
              span(text, cTs[p.heads[1]].start, cTs[p.heads[1]].end)
            ];
            components[0].role = '1º núcleo';
            components[1].role = '2º núcleo';
          }
          var findingRuleId = (result.reduced && p.key === 'verbo') ? 'PTBR-REL-015'
            : (result.group && p.key === 'verbo') ? 'PTBR-LOC-001'
              : (result.passive && p.key === 'verbo') ? 'PTBR-LOC-002'
                : 'PTBR-REL-' + ruleIds[p.key];
          var extra = {
            feature: p.role, analysisStatus: 'contextual', nodeId: id + '-' + p.key, parentId: p.key === 'sujeito' || p.key === 'predicado' ? id : id + '-predicado',
            clause: span(text, clause.start, clause.end), head: head, relations: edges.map(function (e) { return { from: e.from, to: e.to, type: e.type, label: e.label }; }),
            components: components, valencyFrame: { id: result.frame.id, lemma: result.frame.lemma, pattern: result.frame.pattern },
            groupKind: result.group && p.key === 'verbo' ? result.group.kind : (result.passive && p.key === 'verbo' ? 'passiva analítica' : null),
            context: [span(text, verb.start, cTs[result.verbEnd - 1].end)], compatibleVerbs: result.forms.map(function (f) { return f.slice(); })
          };
          if (result.reduced && p.key === 'verbo') {
            extra.reducedKind = result.reduced.kind;
          }
          if (result.implicitSubject && p.key === 'verbo') {
            extra.implicitSubject = {
              pronoun: result.implicitSubject.pronoun,
              person: result.implicitSubject.person,
              number: result.implicitSubject.number,
              label: result.implicitSubject.label
            };
          }
          out.push(E.instruments.finding('sintaxe', findingRuleId, text, a, b, p.role + ': uma leitura possível.', explanations[p.key],
            'A construção inteira foi compatível com o recorte. Os vínculos representam esta hipótese, não uma árvore sintática geral.',
            'O contexto discursivo e outros sentidos podem mudar a leitura. Sujeito não é necessariamente quem pratica uma ação. A compatibilidade formal não certifica correção nem intenção.', limit, (result.group || result.passive) ? groupSource : source, extra));
        });
      }
    });
    out.coverageInfo = {
      version: version, scope: { start: 0, end: cut.length, total: text.length, partial: partial }, work: { characters: cut.length, tokens: Math.min(tokens.length, 1600), maxCharacters: 8000, maxTokens: 1600 },
      constructions: analyzed, verbGroups: groups, unsupported: skipped, truncated: truncated, outputLimited: capped,
      summary: 'Relações sintáticas: ' + analyzed + ' construção(ões) com leitura; ' + groups + ' locução(ões) verbal(is); ' + skipped + ' segmento(s) fora da cobertura; ' + truncated + ' segmento(s) cortado(s) sem leitura. Recorte 0–' + cut.length + ' de ' + text.length + ' unidades UTF-16.' + (partial ? ' Análise parcial: selecione outro trecho para continuar.' : '') + (capped ? ' Limite de apresentação atingido; nenhuma construção foi dividida.' : '')
    };
    return out;
  }
  E.syntaxRelations = { version: version, analyze: analyze };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: ptbr/relativas.js */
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

;
/* Fonte: ptbr/regras-locais.js */
/* Regras observáveis de expressão e repetição; compartilham sinais e achados. ES5. */
(function(root){
  'use strict';
  var E=root.Escr,own=Object.prototype.hasOwnProperty;
  function expressionIndex(entries){
    var trie={},i,j,parts,node;
    for(i=0;i<entries.length;i++){
      parts=E.reading.tokens(entries[i].term);node=trie;
      for(j=0;j<parts.length;j++){var k='$'+parts[j].value;node=node[k]||(node[k]={});}
      if(parts.length)node.entry=i;
    }
    return trie;
  }
  function expressionAt(text,ts,i,trie){
    var node=trie,j,best=null;
    for(j=i;j<ts.length&&j<i+16;j++){
      if(j>i&&!/^[ \t\u00a0]+$/.test(text.slice(ts[j-1].end,ts[j].start)))break;
      node=node['$'+ts[j].value];if(!node)break;
      if(typeof node.entry==='number')best={index:node.entry,start:ts[i].start,end:ts[j].end,last:j};
    }
    return best;
  }
  var stop={};E.maturationData.stopwords.forEach(function(w){stop['$'+w]=true;});
  function repetitionProbe(){
    var recent=[],reported=[],index=0,previousEnd=0;
    function feed(t,text,clean){
      var gap=text.slice(previousEnd,t.start),i,prior=recent[recent.length-1],before=recent[recent.length-2],kind=null,occurrences=[],already=false;
      if(/(?:\r?\n)[ \t\r]*(?:\r?\n)/.test(gap)||clean.slice(previousEnd,t.start)!==gap){recent=[];reported=[];prior=null;before=null;}
      previousEnd=t.end;
      while(recent.length&&index-recent[0].index>=E.maturationData.repeatWindow)recent.shift();
      while(reported.length&&index-reported[0].index>=E.maturationData.repeatWindow)reported.shift();
      for(i=0;i<reported.length;i++)if(reported[i].word===t.value)already=true;
      if(!already&&t.value.length>=2&&!/[0-9]/.test(t.value)){
        if(prior&&prior.token.value===t.value&&/^[ \t\u00a0]+$/.test(gap)){
          kind='adjacente';occurrences=[prior.token,t];
        }else if(before&&prior.token.value==='que'&&before.token.value===t.value&&t.value.length>=4&&!stop['$'+t.value]&&
          /^[ \t\u00a0]+que[ \t\u00a0]+$/i.test(clean.slice(before.token.end,t.start))){
          kind='retorno';occurrences=[before.token,t];
        }else if(t.value.length>=4&&!stop['$'+t.value]){
          for(i=0;i<recent.length;i++)if(recent[i].token.value===t.value)occurrences.push(recent[i].token);
          occurrences.push(t);
          if(occurrences.length>=E.maturationData.repeatMinimum){kind='proxima';occurrences=occurrences.slice(-E.maturationData.repeatMinimum);}
        }
      }
      recent.push({index:index,token:t});
      if(kind)reported.push({index:index,word:t.value});index++;
      return kind?{kind:kind,token:t,occurrences:occurrences}:null;
    }
    return{feed:feed};
  }
  E.localLanguageRules={expressionIndex:expressionIndex,expressionAt:expressionAt,repetitionProbe:repetitionProbe};
  // Inclusão editorial local, sem importar o inventário do anexo.
  var data=E.styleData,exists=false;
  data.entries.forEach(function(e){if(e.term==='de vez em quando')exists=true;});
  if(!exists)data.entries.push({term:'de vez em quando',kind:'expressão de frequência',id:'PTBR-EST-003'});
  data.index=expressionIndex(data.entries);
  E.lensCatalog.forEach(function(policy){if(policy.id==='repeticao'){
    policy.minimum=2;policy.scope='Repetição adjacente, retorno X que X ou três ocorrências em até 40 palavras; observações descritivas, sem julgar a intenção.';
  }});
}(typeof window!=='undefined'?window:this));

;
/* Fonte: ptbr/repeticao.js */
/* Repetição descritiva. Confiança alta refere-se à contagem, nunca a um erro. */
(function(root){
  'use strict';var E=root.Escr,S=E.instruments;
  E.analyzeLocalRepetition=function(text,cap){
    var clean=E.protectedText(text),ts=E.reading.tokens(clean),probe=E.localLanguageRules.repetitionProbe(),out=[],i,hit,t,id,message,rule;
    for(i=0;i<ts.length&&out.length<cap;i++){
      hit=probe.feed(ts[i],text,clean);if(!hit)continue;t=hit.token;
      if(hit.kind==='adjacente'){id='002';message='“'+text.slice(t.start,t.end)+'” aparece em duas posições consecutivas.';rule='Duas ocorrências contíguas da mesma palavra, separadas apenas por espaço ou tabulação.';}
      else if(hit.kind==='retorno'){id='003';message='“'+text.slice(t.start,t.end)+'” retorna na construção “'+text.slice(hit.occurrences[0].start,t.end)+'”.';rule='A mesma palavra aparece dos dois lados de “que”, sem pontuação entre elas.';}
      else{id='001';message='“'+text.slice(t.start,t.end)+'” aparece três vezes em um trecho próximo.';rule='Três ocorrências em uma janela de até 40 palavras do mesmo parágrafo.';}
      out.push(S.finding('repeticao','PTBR-REP-'+id,text,t.start,t.end,message,rule,
        'Observe como o retorno funciona nesta passagem: pode marcar ritmo, insistência, oralidade ou uma retomada a rever.',
        'Repetição pode ser intencional. A contagem não indica erro nem exige troca por sinônimo.',
        'Ignora caixa e compõe acentos equivalentes, sem remover diacríticos nem reunir flexões. Citações e parágrafos interrompem a janela. Palavras funcionais entram apenas na repetição adjacente. Um apontamento por palavra a cada 40 tokens.',
        {title:'Critério descritivo local v2, documentado em ptbr/README.md; limiares operacionais, sem medida de qualidade literária.',url:null},
        {confidence:'alta',occurrences:hit.occurrences.map(function(x){return{start:x.start,end:x.end};}),contextStart:hit.occurrences[0].start}));
    }
    return out;
  };
}(typeof window!=='undefined'?window:this));

;
/* Fonte: ptbr/triagem.js */
/* Sinais das lentes atuais. Trabalho limitado por caracteres e tokens, sem Findings.
 * O debounce é do painel; esta camada não agenda nem executa lentes. ES5. */
(function(root){
  'use strict';
  function create(E,options){
    options=options||{};
    var maxChars=Math.min(options.maxChars||8000,8000),maxTokens=Math.min(options.maxTokens||1600,1600);
    var own=Object.prototype.hasOwnProperty,keys={},adverbs={},rules=E.knowledge.rules||[],i,k,j;
    var format=E.reading.canonical||function(x){return x.toLowerCase();};
    for(i=0;i<rules.length;i++)if(rules[i].forms){for(k in rules[i].forms)if(own.call(rules[i].forms,k)){
      var key='$'+format(k),lenses=keys[key]||(keys[key]=[]);if(lenses.indexOf(rules[i].lens)<0)lenses.push(rules[i].lens);
    }}
    (E.studioData.adverbs||[]).forEach(function(w){adverbs['$'+format(w)]=true;});
    function scan(input){
      var s=String(input||''),check=s.slice(0,maxChars),clean=E.protectedText(check),ts=E.reading.tokens(clean),signals={},visits=0;
      if(ts.length>maxTokens){ts=ts.slice(0,maxTokens);check=check.slice(0,ts[ts.length-1].end);clean=clean.slice(0,check.length);}
      else if(check.length<s.length&&ts.length&&ts[ts.length-1].end===check.length&&/[A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f0-9'’\-]/.test(s.charAt(check.length))){
        var last=ts.pop();check=check.slice(0,last.start);clean=clean.slice(0,last.start);
      }
      var probe=E.localLanguageRules.repetitionProbe(),D=E.maturationData,t,w,key,a,hit;
      for(var i=0;i<ts.length;i++){
        visits++;t=ts[i];w=t.value;key='$'+w;a=keys[key]||[];
        for(var j=0;j<a.length;j++)signals[a[j]]=true;
        if(own.call(adverbs,key))signals.adverbios=true;
        if(w==='que')signals['que-contextual']=true;
        if(!signals.expressoes&&E.localLanguageRules.expressionAt(clean,ts,i,E.styleData.index))signals.expressoes=true;
        if(!signals.repeticao&&probe.feed(t,check,clean))signals.repeticao=true;
        if(!signals.morfologia&&E.grammar&&E.grammar.readings(w).classes.length)signals.morfologia=true;
        if(!signals.crase&&(w==='à'||w==='às')&&ts[i+1]&&
          ((D.crasePronouns||[]).indexOf(ts[i+1].value)>=0||(D.craseInfinitives||[]).indexOf(ts[i+1].value)>=0))signals.crase=true;
        if(!signals.concordancia&&ts[i+1]&&(own.call(D.haver||{},w)||own.call(D.existir||{},w)||own.call(D.fazer||{},w)))signals.concordancia=true;
      }
      if(/,{2,}|;{2,}/.test(clean))signals.pontuacao=true;
      if(/(^|[\r\n])[ \t]*[—–-][ \t]+\S/m.test(clean))signals.dialogo=true;
      if(E.reading.sentences){var sentences=E.reading.sentences(clean),closed=0;
        for(i=0;i<sentences.length&&closed<3;i++)if(sentences[i].closed)closed++;
        if(closed>=3)signals.ritmo=true;
      }
      var parts=clean.split(/\r\n|\n|\r/),shortLines=0,ends={},lineWords,end,suffix;
      var trailingCut=check.length<s.length&&!/[\r\n]$/.test(check);
      for(i=0;i<parts.length;i++){
        if(trailingCut&&i===parts.length-1){continue;}
        if(!parts[i].replace(/\s/g,'')||parts[i].length>90)continue;
        shortLines++;lineWords=E.reading.tokens(parts[i]);
        if(!lineWords.length)continue;end=lineWords[lineWords.length-1].value;suffix='$'+end.slice(-2);
        if(end.length>=3){if(own.call(ends,suffix)&&ends[suffix]!==end)signals.rima=true;ends[suffix]=end;}
      }
      if(shortLines>=2)signals.metrica=true;else delete signals.rima;
      return{text:s,read:check.length,signals:signals,words:E.reading.tokens(check).length,chars:s.length,
        partial:check.length<s.length,work:{characters:check.length,tokens:visits,maxCharacters:maxChars,maxTokens:maxTokens}};
    }
    return{scan:scan};
  }
  root.Escr=root.Escr||{};root.Escr.createSignalTriage=create;
  if(typeof module!=='undefined'&&module.exports)module.exports=create;
}(typeof window!=='undefined'?window:this));

;
/* Fonte: packages/cofre/src/lentes/ritmo.js */
(function (root) {
  'use strict';
  var E = root.Escr, S = E.instruments, R = E.reading, D = E.maturationData, stop = {};
  D.stopwords.forEach(function (w) { stop['$' + w] = true; });
  function repetition(text, cap) { return E.analyzeLocalRepetition(text, cap); }
  function rhythm(text, cap) {
    var limitCap = typeof cap === 'number' && cap > 0 ? cap : 100;
    var clean = E.protectedText(text), slices = R.sentences(text), items = [], count = 0, sum = 0, sumSquares = 0, min = Infinity, max = 0, first = null, last = null;
    slices.forEach(function (s) {
      var raw = text.slice(s.start, s.end), n;
      if (!s.closed || clean.slice(s.start, s.end) !== raw) { return; }
      n = R.tokens(raw).length; if (!n) { return; }
      if (!first) { first = s; } last = s; count += 1; sum += n; sumSquares += n * n; min = Math.min(min, n); max = Math.max(max, n);
      items.push({ start: s.start, end: s.end, words: n });
    });
    if (count < 3) { return []; }
    var mean = sum / count, deviation = Math.sqrt(Math.max(0, sumSquares / count - mean * mean));
    var out = [S.finding('ritmo', 'PTBR-RIT-001', text, first.start, first.end,
      'Ritmo de ' + count + ' frases: de ' + min + ' a ' + max + ' palavras.',
      'Média de ' + mean.toFixed(1) + ' palavras; desvio-padrão de ' + deviation.toFixed(1) + '. Foram contadas ' + sum + ' palavras nas frases disponíveis.',
      'A diferença de extensão mostra uma parte do desenho das pausas. Leia em voz alta para decidir como ela funciona na passagem.',
      'Frases curtas, longas ou do mesmo tamanho podem ser escolhas deliberadas. A contagem não mede clareza, emoção, voz nem qualidade.',
      'Segmentação por pontuação com abreviações conhecidas e números decimais protegidos. Trechos sem fechamento e citações ficam fora. Abreviações não registradas podem mudar a contagem.', D.styleSource,
      { confidence: 'moderada', metrics: { sentences: count, words: sum, shortest: min, longest: max, mean: mean, deviation: deviation }, contextEnd: last.end })];

    /* Destaques descritivos de fôlego: frases longas (>= 35 palavras) */
    var i;
    for (i = 0; i < items.length && out.length < limitCap; i += 1) {
      if (items[i].words >= 35) {
        out.push(S.finding('ritmo', 'PTBR-RIT-002', text, items[i].start, items[i].end,
          'Frase extensa com ' + items[i].words + ' palavras.',
          'Esta frase reúne ' + items[i].words + ' palavras (a média do trecho é ' + mean.toFixed(1) + ').',
          'Leia em voz alta para observar a respiração, as pausas internas e o peso dessa curva sintática.',
          'Frases longas são recurso literário legítimo e expressivo; o destaque apenas localiza a extensão sem exigir corte.',
          'Limiar operacional de 35 palavras em frase fechada e fora de região protegida.', D.styleSource,
          { confidence: 'alta', metrics: { words: items[i].words, mean: mean } }));
      }
    }

    /* Sequências de 3+ frases contíguas com extensão muito parecida (variação <= 2 palavras, >= 4 palavras cada) */
    i = 0;
    while (i + 2 < items.length && out.length < limitCap) {
      if (items[i].words >= 4) {
        var runMin = items[i].words, runMax = items[i].words, j = i + 1;
        while (j < items.length && items[j].words >= 4 &&
            Math.max(runMax, items[j].words) - Math.min(runMin, items[j].words) <= 2) {
          runMin = Math.min(runMin, items[j].words);
          runMax = Math.max(runMax, items[j].words);
          j += 1;
        }
        if (j - i >= 3) {
          var lens = [], k;
          for (k = i; k < j; k += 1) { lens.push(items[k].words); }
          out.push(S.finding('ritmo', 'PTBR-RIT-003', text, items[i].start, items[j - 1].end,
            (j - i) + ' frases seguidas com extensão muito parecida (' + runMin + '–' + runMax + ' palavras).',
            'Sequência de medidas: ' + lens.join(', ') + ' palavras.',
            'Alternar frases curtas e longas pode variar o pulso da leitura; manter a simetria também pode ser escolha rítmica.',
            'Paralelismo e cadência regular são recursos estilísticos frequentes; o destaque é puramente descritivo.',
            'Identifica sequências contíguas de 3 ou mais frases fechadas com diferença máxima de 2 palavras entre si.', D.styleSource,
            { confidence: 'alta', metrics: { runLength: j - i, minWords: runMin, maxWords: runMax, lengths: lens } }));
          i = j;
          continue;
        }
      }
      i += 1;
    }

    return out;
  }
  (E.extensions = E.extensions || []).push(function (register) { register({ id: 'repeticao', analyze: repetition }); register({ id: 'ritmo', analyze: rhythm }); });
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/lentes/estudio.js */
(function (root) {
  'use strict';
  var E = root.Escr, D = E.studioData, R = E.reading, S = E.instruments, words = {};
  D.adverbs.forEach(function (word) { words['$' + word] = true; });

  function paragraphBounds(text) {
    var bounds = [], start = 0, re = /\r?\n[ \t]*\r?\n/g, m;
    while ((m = re.exec(text))) {
      bounds.push({ start: start, end: m.index });
      start = m.index + m[0].length;
    }
    bounds.push({ start: start, end: text.length });
    return bounds;
  }
  function paragraphOf(bounds, pos) {
    for (var i = 0; i < bounds.length; i += 1) {
      if (pos >= bounds[i].start && pos <= bounds[i].end) { return i; }
    }
    return 0;
  }

  function adverbs(text, cap) {
    var ts = R.tokens(E.protectedText(text)), hits = [], counts = {}, bounds = paragraphBounds(text), out = [], i, t, pIdx;
    for (i = 0; i < ts.length && hits.length < cap; i += 1) {
      t = ts[i]; if (!words['$' + t.value]) { continue; }
      pIdx = paragraphOf(bounds, t.start);
      counts[pIdx] = (counts[pIdx] || 0) + 1;
      hits.push({ token: t, paragraph: pIdx });
    }
    for (i = 0; i < hits.length; i += 1) {
      t = hits[i].token;
      var pCount = counts[hits[i].paragraph] || 1;
      var obs = 'A grafia está no catálogo local de ' + D.adverbs.length + ' formas em -mente.' +
        (pCount >= 2 ? ' Há ' + pCount + ' formas em -mente neste mesmo parágrafo — vale ouvir a cadência em voz alta.' : '');
      out.push(S.finding('adverbios', 'PTBR-ADV-001', text, t.start, t.end,
        'Uma forma em -mente para observar: “' + text.slice(t.start, t.end) + '”.',
        obs,
        'Observe o que a palavra acrescenta ao gesto, ao tempo ou à voz nesta passagem.',
        'Advérbios podem ser indispensáveis. A presença não indica erro, excesso ou necessidade de corte.',
        'Não classifica pela terminação sozinha (palavras como semente ou demente ficam de fora); flexões, nomes próprios e usos inventados podem ficar fora. Código e citações protegidos.', D.source,
        { metrics: { paragraphCount: pCount } }));
    }
    return out;
  }

  function dialogue(text) {
    var clean = E.protectedText(text), line = /[^\r\n]+/g, m, ts, total = 0, marked = 0, lines = 0, markedLines = 0, first = null, excluded = 0;
    var byMarker = { emDash: 0, enDash: 0, hyphen: 0 };
    while ((m = line.exec(text))) {
      /* Excluir a linha inteira se contiver região protegida: não somar fragmentos como fala. */
      if (clean.slice(m.index, m.index + m[0].length) !== m[0]) { excluded += 1; continue; }
      ts = R.tokens(m[0]); if (!ts.length) { continue; }
      if (!first) { first = { start: m.index + ts[0].start, end: m.index + ts[0].end }; }
      total += ts.length; lines += 1;
      if (/^[ \t\u00a0]*—/.test(m[0])) { marked += ts.length; markedLines += 1; byMarker.emDash += 1; }
      else if (/^[ \t\u00a0]*–/.test(m[0])) { marked += ts.length; markedLines += 1; byMarker.enDash += 1; }
      else if (/^[ \t\u00a0]*-[ \t\u00a0]+/.test(m[0])) { marked += ts.length; markedLines += 1; byMarker.hyphen += 1; }
    }
    if (!total) { return []; }
    var markerNotes = [];
    if (byMarker.emDash) { markerNotes.push(byMarker.emDash + ' com travessão (—)'); }
    if (byMarker.enDash) { markerNotes.push(byMarker.enDash + ' com meia-risca (–)'); }
    if (byMarker.hyphen) { markerNotes.push(byMarker.hyphen + ' com hífen (- )'); }
    var markerSummary = markerNotes.length ? ' Marcas encontradas: ' + markerNotes.join(', ') + '.' : '';
    return [S.finding('dialogo', 'PTBR-DIA-001', text, first.start, first.end,
      (100 * marked / total).toFixed(1) + '% das palavras disponíveis estão em linhas com marca de diálogo.',
      marked + ' de ' + total + ' palavras; ' + markedLines + ' de ' + lines + ' linhas.' + markerSummary + ' ' + excluded + ' linhas protegidas excluídas.',
      'Use a proporção para comparar o desenho gráfico das falas entre passagens.',
      'A linha pode conter fala e intervenção do narrador. Travessões e hífens iniciais também têm outros usos (como listas); não há proporção ideal.',
      'Reconhece —, – e hífen seguido de espaço (- ) no início da linha. Palavras hifenizadas, falas com aspas e continuações sem marca não são classificadas. O restante não é automaticamente narração.', D.source,
      { metrics: { totalWords: total, markedLineWords: marked, unmarkedLineWords: total - marked, markedPercent: 100 * marked / total, lines: lines, markedLines: markedLines, excludedLines: excluded, markers: byMarker }, method: 'linhas-travessao-v2' })];
  }

  (E.extensions = E.extensions || []).push(function (register) {
    register({ id: 'adverbios', analyze: adverbs }); register({ id: 'dialogo', analyze: dialogue });
  });
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/lentes/pontuacao-editorial.js */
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

;
/* Fonte: packages/cofre/src/lentes/regencia-registro.js */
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

;
/* Fonte: resources/pt-BR/local/coesao.js */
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

;
/* Fonte: packages/cofre/src/lentes/coesao.js */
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

;
/* Fonte: packages/cofre/src/contagem.js */
(function (root) {
  'use strict';
  /* Contagem descritiva, sem diagnóstico. Um composto hifenizado conta como
     palavra; números contam. Caracteres são pontos de código, com espaços. */
  root.Escr.countManuscript = function (value) {
    var words = 0, characters = 0, i, code;
    var pattern = /[A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]+(?:[-'’][A-Za-zÀ-ÖØ-öø-ÿ\u0300-\u036f]+)*|[0-9]+/g;
    while (pattern.exec(value)) { words += 1; }
    for (i = 0; i < value.length; i += 1) {
      code = value.charCodeAt(i); characters += 1;
      if (code >= 55296 && code <= 56319 && i + 1 < value.length && value.charCodeAt(i + 1) >= 56320 && value.charCodeAt(i + 1) <= 57343) { i += 1; }
    }
    return { words: words, characters: characters, paragraphs: value.split(/\r\n|\r|\n/).filter(function (line) { return /\S/.test(line); }).length };
  };
}(typeof window !== 'undefined' ? window : this));

;
/* Fonte: packages/cofre/src/incremental.js */
/* Reuso lexical: fronteiras de linha, proteção global e comparação exata. */
(function(root){
 'use strict';
 var E=root.Escr;
 E.createIncrementalLexical=function(id,full,knowledge){
  if(['ortografia','acentuacao'].indexOf(id)<0||knowledge.rules.some(function(r){return r.lens===id&&!r.forms;})){return null;}
  var cache=Object.create(null),order=[],chars=0,stats={processed:0,reused:0},rank=Object.create(null);
  knowledge.rules.forEach(function(r,i){rank[r.id]=i;});
  function clone(v){return JSON.parse(JSON.stringify(v));}
  function analyze(text,cap){
   var fresh=Object.create(null);order=[];chars=0;var clean=E.protectedText(text),parts=clean.split('\n'),offset=0,out=[];stats={processed:0,reused:0};
   parts.forEach(function(part){
    var key='$'+part,item=cache[key]||fresh[key],rows;
    if(item){rows=item.rows;stats.reused+=1;}else{
     rows=full(part,cap);stats.processed+=1;
    }
     if(part.length<=200000&&!fresh[key]){
      var cost=part.length+JSON.stringify(rows).length;
      while(order.length&&(order.length>=512||chars+cost>500000)){var old=order.shift();chars-=fresh[old].cost;delete fresh[old];}
      if(cost<=500000){fresh[key]={rows:clone(rows),cost:cost};order.push(key);chars+=cost;}
     }
    rows.forEach(function(f){var copy=clone(f);copy.start+=offset;copy.end+=offset;out.push(copy);});offset+=part.length+1;out.sort(function(a,b){return rank[a.id]-rank[b.id]||a.start-b.start;});if(out.length>cap){out.length=cap;}
   });
   /* O motor integral limita na ordem do corpus antes de ordenar na folha. */
   out.sort(function(a,b){return rank[a.id]-rank[b.id]||a.start-b.start;});
   cache=fresh;return out.slice(0,cap);
  }
  return {analyze:analyze,stats:function(){return {mode:'incremental-lexical',processed:stats.processed,reused:stats.reused};}};
 };
}(typeof window!=='undefined'?window:this));

    window.Escr.knowledge.version="local-20261006-contexto-21";
    return window.Escr;
  }
  return {version:'1.0.0',locale:'pt-BR',createRuntime:createRuntime,
    create:function(options){var E=createRuntime();return E.createVault(E.knowledge,options);}
  };
}));
