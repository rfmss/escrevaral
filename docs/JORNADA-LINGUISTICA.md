# Jornada linguística do Escrevaral

Página permanente: https://escrevaral.com/jornada/

Atualizado em 28/12/2026. Base do produto auditada: `23bcc4c6`.

**Propósito:** Escrever com liberdade. Examinar com clareza. Preservar cada palavra.

**Estado:** Release de maturidade linguística concluído em 28/12/2026 (23/25 marcos DONE no plano v4; 18 lentes integradas no Cofre e no Examinar; 91 verificações essenciais + E2E em navegador): fechados M05 (Oráculo P01 92.404 formas, 716 grafias/pré-AO/acentos, pontuação editorial + vírgula sujeito-predicado via M03, crase 6 IDs, concordância PortiLexicon/P01, lente regencia/porquês/registro), M06 v1 (lente coesao com 143 operadores em 9 famílias, queísmo e anatomia de parágrafos), M04 v1 (explicativas, contraste que integrante e 25 conjunções adverbiais inequívocas) e guia offline Redação e Provas (ENEM/PAEBES) na Academia. Próxima etapa: Q02 (avaliação reservada blindada + 15 dias de Beta Fechado); A02 condicional a pacotes grandes.

Fonte desta página e do mapa: `docs/jornada/estado.json`. Gerar com `python3 ferramentas/gerar-jornada.py`. Não editar as cópias geradas.

## Compromisso de produto

O autor escreve; liga Escrevaral; escolhe uma única lente; recebe trechos exatos e explicados na mesma área. Nenhuma análise altera, corrige, completa ou substitui o manuscrito. O exemplo público é manual e não certifica um detector geral de subordinadas.

## Fila atual

- Tier 4 — Q02: abrir Beta Fechado de 15 dias com 15–25 escritores e estudantes + avaliação reservada em corpus inédito blindado.
- Tier 3 (condicional) — A02: instalação persistente de pacotes grandes (IndexedDB/addressed-store) somente se a v1 demandar acervos de centenas de MB.

## Etapas

### P00 — Preservar a base

Estado: **Publicado com limites**. Depende de: base existente.

Lentes atuais, posições, autoria e triagem limitada.

- Registrar a versão publicada e suas evidências.
- Conservar o editor, os cadernos, a exportação e o acesso manual.

**Condição de conclusão:** 29 casos de lentes, 16 de triagem e registros de navegador disponíveis; Aparelhos e teste visual não são requisitos de entrega, conforme decisão atual. Reorganização v6-25 implementada: separação de fontes e cofre, 290 casos equivalentes no transporte, cache por geração/hashes e CI na main. Snapshot Portparser ainda sem inferência.

Evidências: `ptbr/README.md`, `ptbr/auditoria/verificacao.md`, `docs/ARQUITETURA.md`, `docs/CONECTORES.md`, `docs/jornada/ENTREGA-V6-25.md`.

### P01 — Receber e estudar os livros

Estado: **Em estudo inicial**. Depende de: P00.

Construir uma biblioteca de referências verificáveis.

- Catalogar obra, edição, autor, variedade linguística e estrutura.
- Conferir OCR, páginas impressas e páginas do arquivo.
- Ler por capítulos e registrar conceitos, exemplos, exceções e divergências.
- Cunha e Cintra é o guia principal. Demais obras são apoios por demanda; leitura integral ainda não concluída.

**Condição de conclusão:** Cada unidade estudada tem referência localizável, síntese própria e questões abertas. Receber um PDF não conta como leitura concluída.

Evidências: `docs/jornada/fontes.json`, `docs/jornada/LEITURA-INICIAL.md`, `docs/jornada/COMO-ESTUDAR.md`, `ptbr/CONTEXTO-1.md`, `docs/jornada/BASE-26SET.md`, `docs/jornada/ESTUDO-SINTAXE-1.md`, `docs/jornada/ESTUDO-LOCUCOES-1.md`, `docs/jornada/ESTUDO-RELATIVAS-1.md`.

### P02 — Criar o corpus de avaliação

Estado: **Corpus de desenvolvimento e avaliação externa com divergências; nova avaliação reservada pendente**. Depende de: P01.

Separar exemplos de aprendizado de exemplos de avaliação.

- Anotar positivos, negativos, ambiguidades e casos fora da cobertura.
- Revisar discordâncias e guardar textos de avaliação que não orientem as regras.
- Usar exemplos próprios ou autorizados; jamais colher silenciosamente manuscritos reais.

**Condição de conclusão:** Corpus versionado com limites exatos dos trechos, classificação esperada ou abstenção e revisão linguística registrada.

Evidências: `docs/jornada/corpus-inicial.json`, `docs/jornada/regra-modelo.json`, `ptbr/corpus/contexto-1.json`, `ptbr/corpus/sintaxe-1.json`, `docs/jornada/regras-sintaxe-1.json`, `ptbr/corpus/locucoes-1.json`, `docs/jornada/regras-locucoes-1.json`, `ptbr/corpus/relativas-1.json`, `docs/jornada/regras-relativas-1.json`, `ptbr/auditoria/DEVOLUCAO-GEMINI-1.md`, `ptbr/auditoria/devolucao-gemini-reproducao-v6-22.json`.

### P03 — Consolidar o dicionário PTBR

Estado: **Escopo oficial da v1 concluído (M01 DONE); expansão massiva em A02 e avaliação de campo em Q02**. Depende de: P01, P02.

Dar às palavras inventário, flexões e possibilidades coerentes.

- Aproveitar seletivamente os dados já auditados.
- Revisar sinônimos por sentido e registro; revisar flexões e homógrafos.
- Carregar dados maiores sob demanda, com índices e sem polyfills globais.

**Condição de conclusão:** M01 concluído: inventário da v1 fechado em 3 camadas (OWN-PT 179 lemas + PortiLexicon 3.220 formas/5.683 leituras + P01 64 blocos / 92.148 chaves / 7.661 verbetes) com fontes/licenças, SHA-256 verificado, cache LRU=4, fallback portátil e lacunas explícitas em ptbr/LEXICO-V1.md e tests/lexico-v1-m01.cjs.

Evidências: `ptbr/LEXICO-V1.md`, `tests/lexico-v1-m01.cjs`, `resources/pt-BR/lexico-ptbr/FONTES.md`, `resources/pt-BR/lexico-ptbr/manifesto.json`, `ptbr/lexico-sintatico.js`, `ptbr/REGENCIA-1.md`, `resources/pt-BR/own-pt/ORIGEM.json`, `tests/lexico-own-pt.cjs`, `resources/pt-BR/portilexicon/ORIGEM.json`, `tests/portilexicon.cjs`, `src/storage/lexico-p01.js`, `src/ui/cartao-sinonimos.js`, `tests/bunker-lexico-p01.cjs`, `tests/cartao-sinonimos-p01.cjs`.

### P04 — Reconhecer classes no contexto

Estado: **Recortes da primeira versão concluídos; publicação por commit em Actions; avaliação reservada em Q02**. Depende de: P02, P03.

Ir das classes possíveis à leitura sustentada pela frase.

- Cobrir as dez classes e suas locuções.
- Distinguir flexão, classe e função sintática.
- Começar por a, o, que, se, como, canto e palavras com múltiplas leituras.

**Condição de conclusão:** M02 DONE: dez classes e cinco famílias com recortes declarados;621 alvos,270 úteis/343 abstenções/2 lacunas/6 observações/zero erradas nos controles. Lacunas e demais grupos explicitados;Q02 separado.

Evidências: `ptbr/morfologia-contextual.js`, `tests/ptbr-contexto.cjs`, `ptbr/CONTEXTO-1.md`, `docs/jornada/ENTREGA-V6-35.md`, `tests/contexto-portilexicon.cjs`, `docs/jornada/ENTREGA-V6-36.md`, `tests/contexto-nominal.cjs`, `docs/jornada/ENTREGA-V6-37.md`, `docs/jornada/ENTREGA-V6-38.md`, `docs/jornada/ENTREGA-V6-39.md`, `docs/jornada/ENTREGA-V6-40.md`, `docs/jornada/ENTREGA-V6-41.md`, `docs/jornada/ENTREGA-V6-42.md`, `docs/jornada/ENTREGA-V6-43.md`, `docs/jornada/ENTREGA-V6-44.md`, `docs/jornada/ENTREGA-V6-45.md`, `docs/jornada/ENTREGA-V6-46.md`, `docs/jornada/ENTREGA-V6-47.md`, `docs/jornada/ENTREGA-V6-48.md`, `docs/jornada/ENTREGA-V6-49.md`, `docs/jornada/ENTREGA-V6-50.md`, `docs/jornada/ENTREGA-V6-51.md`, `docs/jornada/ENTREGA-V6-52.md`, `docs/jornada/ENTREGA-V6-53.md`, `docs/jornada/ENTREGA-V6-54.md`, `docs/jornada/ENTREGA-V6-55.md`.

### P05 — Construir as relações da oração

Estado: **Primeira versão concluída (M03 DONE); avaliação linguística reservada em Q02**. Depende de: P04.

Reconhecer núcleos, dependências e fronteiras.

- Segmentar períodos e orações com posições no original.
- Tratar locuções verbais, elipse, sujeito não expresso, coordenação e encaixamento.
- Separar hipóteses de análise das relações confirmadas.

**Condição de conclusão:** M03 concluído: 16 IDs de regra e exclusões explícitas consolidados em ptbr/SINTAXE-V1.md e validados em ptbr/corpus/m03-consolidacao.json / tests/consolidacao-m03.cjs (20 úteis, 20 abstenções obrigatórias, 0 erradas), somados às suítes de sintaxe (78), locuções (65), sintaxe literária (53+26) e Pack Fase 2.

Evidências: `ptbr/SINTAXE-V1.md`, `ptbr/corpus/m03-consolidacao.json`, `tests/consolidacao-m03.cjs`, `ptbr/relacoes-sintaticas.js`, `ptbr/grupos-verbais.js`, `ptbr/lexico-sintatico.js`, `tests/ptbr-sintaxe.cjs`, `tests/ptbr-locucoes.cjs`, `tests/sintaxe-literaria.cjs`, `tests/pack-linguagem-fase2.cjs`.

### P06 — Entregar orações subordinadas

Estado: **Primeira versão concluída (M04 v1 DONE); avaliação reservada em Q02**. Depende de: P05.

Permitir escolher a lente e ler os trechos na própria aba.

- Cobrir substantivas, adjetivas, adverbiais e formas reduzidas.
- Mostrar relação com a oração ou termo de referência.
- Representar orações encaixadas e casos de classificação controversa.

**Condição de conclusão:** M04 v1 concluído: subordinacao-v1 (PTBR-ORA-001..006) cobre relativas restritivas, explicativas entre duas vírgulas, contraste que integrante (substantiva objetiva direta sem antecedente nominal) e subordinadas adverbiais por 25 conjunções/locuções inequívocas em 5 valores, com 18 úteis / 18 abstenções / 0 erradas em tests/consolidacao-m04.cjs e 84 casos preservados em tests/ptbr-relativas.cjs.

Evidências: `ptbr/SUBORDINACAO-V1.md`, `ptbr/corpus/m04-consolidacao.json`, `tests/consolidacao-m04.cjs`, `ptbr/relativas.js`, `tests/ptbr-relativas.cjs`, `ptbr/leitura-visual.js`.

### P07 — Conferir convenções de escrita

Estado: **Primeira versão concluída (M05 DONE); avaliação reservada em Q02**. Depende de: P04, P05.

Explicar ocorrências de ortografia e gramática dentro de critérios explícitos.

- Ampliar ortografia, acentuação, hífen e uso de maiúsculas.
- Ampliar concordância, regência, crase, pronomes e pontuação.
- Distinguir variedade, registro, opção estilística e infração de regra aplicável.

**Condição de conclusão:** M05 concluído: 27 IDs em 6 lentes de convenções (ortografia + pré-AO 1990 + acentuação com 716 formas certificadas pelo Oráculo P01, pontuação editorial + vírgula sujeito-verbo via M03, crase 6 IDs, concordância ligada ao PortiLexicon/P01 e lente regencia/porquês/registro desativada em diálogos e citações), validados com 0 falsos positivos no corpus multi-gênero.

Evidências: `ptbr/CONVENCOES-V1.md`, `ferramentas/validar-listas-ptbr.cjs`, `tests/m05-ortografia-acentuacao.cjs`, `tests/m05-pontuacao.cjs`, `tests/m05-consolidacao.cjs`, `src/storage/dificuldades-ptbr.js`.

### P08 — Ler o texto e seus efeitos

Estado: **Primeira versão concluída (M07 e M06 v1 DONE); avaliação de campo em Q02**. Depende de: P05, P06.

Observar relações além de uma palavra isolada.

- Coesão, referência, conectores, progressão temática e ambiguidades.
- Repetição, expressões, figuras, ritmo, rima e métrica com escopo próprio.
- Adaptar explicações a gêneros e finalidades sem pontuar valor literário.

**Condição de conclusão:** M07 (estilo e poesia) e M06 v1 (lente coesao com 143 operadores em 9 famílias, panorama de parágrafos/linhas, elos interparágrafos, repetição e queísmo) concluídos e validados sem notas artificiais em tests/estilo-poesia-m07.cjs, tests/m06-coesao.cjs e tests/release-auditoria-31-12.cjs.

Evidências: `ptbr/ESTILO-POESIA-1.md`, `ptbr/COESAO-V1.md`, `tests/estilo-poesia-m07.cjs`, `tests/m06-coesao.cjs`, `tests/release-auditoria-31-12.cjs`.

### P09 — Construir a cortina Escrevaral

Estado: **Concluído na v1 (U01, U02 e A03 DONE)**. Depende de: P00.

Uma entrada simples para estudar o próprio texto.

- Escrevaral desligado: área recolhida e nenhum exame ativo.
- Ligado: mostra opções sem executar análises. Uma única lente por vez, escolhida explicitamente pelo escritor.
- Trocar de lente cancela a anterior; não existe varredura geral, fila automática de lentes ou reanálise ao digitar.

**Condição de conclusão:** U01, U02 e A03 concluídos: Examinar validado com uma lente por escolha, foco/teclado (Escape), invalidação por revisão/IME/folha, preparação incremental por regiões com prova cancelável de proteções fora do início da folha, manuscrito imutável e oficina ES5 com impressão/exportação nos 3 escopos e papel paginado por lauda.

Evidências: `docs/jornada/CONTRATO-ANALISE.md`, `ptbr/painel.js`, `ptbr/preparacao.js`, `ptbr/pertinencia.js`, `ptbr/teste-painel.js`, `tests/exame-validade.cjs`, `tests/u01-u02-examinar-e-pasta.cjs`, `tests/preparacao-regioes-a03.cjs`, `ptbr/leitura-visual.js`, `ptbr/leitura-visual.css`, `ptbr/LEITURA-VISUAL.md`.

### P10 — Integrar e comprovar cada módulo

Estado: **Q01 concluído (85 verificações essenciais + E2E em navegador); corpus reservado Q02 pendente**. Depende de: P02, P09.

Transformar conhecimento em comportamento confiável no produto.

- Integrar primeiro um lote restrito de P04 e depois de P06, sem esperar todo o mapa.
- Verificar lógica de cancelamento, IME, versões, armazenamento e montagem offline/portátil; revisar APIs e custo sem exigir teste visual ou em aparelhos.
- Medir qualidade e custo por lente; conservar regressões e preparar reversão.

**Condição de conclusão:** Q01 concluído com auditoria estática de simplicidade e acessibilidade (docs/jornada/AUDITORIA-Q01-CODIGO.md) e guarda permanente no CI (tests/q01-simplicidade-acessibilidade.cjs). Resta a avaliação linguística reservada e o Beta Fechado (Q02).

Evidências: `docs/jornada/AUDITORIA-Q01-CODIGO.md`, `tests/q01-simplicidade-acessibilidade.cjs`, `tests/controles-static.cjs`, `tests/ptbr-contexto.cjs`, `tests/ptbr-browser.cjs`, `tests/ptbr-visual.cjs`, `tests/ptbr-sintaxe.cjs`, `tests/ptbr-locucoes.cjs`, `tests/ptbr-relativas.cjs`, `tests/estilo-poesia-m07.cjs`, `tests/lexico-v1-m01.cjs`, `tests/u01-u02-examinar-e-pasta.cjs`, `tests/cartorio.cjs`, `tests/exportacao-editorial.cjs`, `tests/impressao-paginacao.cjs`, `tests/galeria.cjs`, `tests/academia-e-integracao.cjs`.

### P11 — Pilotar, publicar e manter

Estado: **Pré-requisitos técnicos do Beta Fechado prontos; 15 dias de campo pendentes**. Depende de: P10.

Entregar versões úteis e manter a confiança ao longo do tempo.

- Observar usuários com diferentes experiências, gêneros e recursos de acesso.
- Publicar lotes aprovados na main conforme autorização vigente.
- Registrar SHA, evidências, limitações, decisão de publicação e retorno de uso.

**Condição de conclusão:** Cada versão declarada concluída cobre o escopo prometido, tem evidências e limitações acessíveis. Incidentes geram regressões; a manutenção continua.

Evidências: `docs/jornada/PASSAGEM-DE-TRABALHO.md`, `docs/PLANO-LANCAMENTO-BETA.md`, `docs/jornada/TIER-PRIORIDADES.md`.

## Cobertura de estudo

### Escrita e sons

Fonemas e grafemas; dígrafos; encontros vocálicos e consonantais; sílaba e tonicidade; ortografia; acentuação; hífen; maiúsculas; abreviações; convenções gráficas.

### Palavras e formação

Morfemas; radical e afixos; derivação e composição; famílias; flexão nominal; flexão verbal; homógrafos; locuções; neologismos; limites do léxico.

### Dez classes

Substantivo; artigo; adjetivo; numeral; pronome; verbo; advérbio; preposição; conjunção; interjeição. Registrar outras taxonomias das obras sem misturá-las silenciosamente.

### Sistema verbal

Pessoa, número, tempo, modo e aspecto; vozes; formas nominais; auxiliares e locuções; verbos impessoais; valores contextuais e correlação temporal.

### Oração e período

Frase, oração e período; constituintes e núcleos; sujeito e predicado; objetos e complementos; adjuntos; aposto e vocativo; predicativos; elipse; ordem; coordenação.

### Subordinação substantiva

Subjetiva; objetiva direta; objetiva indireta; completiva nominal; predicativa; apositiva. Vínculos e critérios dependem da abordagem explicitada.

### Subordinação adjetiva

Restritiva e explicativa; pronomes relativos; antecedente; relativas sem antecedente expresso; encaixamento; efeito da pontuação.

### Subordinação adverbial

Causal; comparativa; concessiva; condicional; conformativa; consecutiva; final; proporcional; temporal. Conectivo isolado não determina a classificação.

### Formas reduzidas

Infinitivo, gerúndio e particípio; sujeito e controle; relações sem conectivo; ambiguidades de vínculo; distinção de locuções verbais e usos adjetivais.

### Relações normativas

Concordância nominal e verbal; regência nominal e verbal; crase; colocação pronominal; pontuação; paralelismo; adequação de registro.

### Sentido e texto

Polissemia; sinonímia por sentido; antonímia; ambiguidade; pressupostos e inferências; referência; coesão; coerência; progressão; discurso direto, indireto e indireto livre.

### Estilo, gêneros e variação

Figuras; imagens; repetição; ritmo; rima e métrica; gêneros escolares, profissionais e literários; oralidade; variedades brasileiras e lusófonas; registro e intenção declarada pelo autor.

## Experiência e continuidade

- [Como estudar](jornada/COMO-ESTUDAR.md)
- [Contrato de análise](jornada/CONTRATO-ANALISE.md)
- [Passagem de trabalho](jornada/PASSAGEM-DE-TRABALHO.md)
- [Modelo de regra](jornada/regra-modelo.json)
- [Instruções para futuras IAs](../AGENTS.md)

## Primeiro conjunto de livros

Guia principal: Cunha e Cintra (B09). Dezessete obras catalogadas; leitura parcial, nenhuma leitura integral declarada. Consulte [inventário](jornada/fontes.json), [leitura inicial](jornada/LEITURA-INICIAL.md) e [corpus proposto](jornada/corpus-inicial.json).

## Exemplo de referência

No silêncio dourado do entardecer, as folhas dançavam suavemente ao ritmo do vento, como se sussurrassem segredos antigos ao horizonte. Cada raio de sol que escapava entre os galhos parecia pintar no céu uma promessa de esperança, enquanto os passos tranquilos ecoavam pela trilha esquecida, onde o tempo parecia hesitar, convidando a alma a mergulhar na calmaria infinita daquele instante.

Os recortes e suas posições estão em `jornada/estado.json`. São leituras manuais para especificar a experiência; os limites, alternativas e relações são parte da demonstração. Não é uma análise exaustiva.

## Referências de apoio ao exemplo

- [Carla Marques — «Como se fosse» e «como fosse» (Ciberdúvidas, 2021)](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/como-se-fosse-e-como-fosse/36489)
- [Carla Marques — Oração comparativo-condicional (Ciberdúvidas, 2024)](https://ciberduvidas-ql.iscte-iul.pt/consultorio/perguntas/oracao-compartiva-condicional-como-se-o-conhecessemos/38351)
- [Filipe Carvalho — Ambiguidade sintática e gerúndio (Ciberdúvidas, 2016)](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/ambiguidade-sintatica-a-mae-pegou-o-bebe-chorando/33958)

As referências apoiam conceitos gerais; a aplicação ao parágrafo é uma leitura proposta, ainda sem revisão linguística independente.

## Encerramento e manutenção

Uma entrega termina quando cumpre seu escopo, tem evidências e limitações registradas e sua publicação é verificada. A primeira jornada termina com os módulos prometidos aprovados, uma interface acessível e custo compatível com os limites definidos para a referência tecnológica, sem exigência de homologação de aparelhos. Manutenção, novos casos e novas obras seguem em versões posteriores.
