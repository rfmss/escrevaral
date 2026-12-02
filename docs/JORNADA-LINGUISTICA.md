# Jornada linguística do Escrevaral

Página permanente: https://escrevaral.com/jornada/

Atualizado em 02/12/2026. Base do produto auditada: `6d6aa8480bf9f3995b008135571c779037497b53`.

**Propósito:** Escrever com liberdade. Examinar com clareza. Preservar cada palavra.

**Estado:** Sincronização documental de 02/12/2026 (base 6d6aa848, +105 commits desde v6.65): 16 lentes síncronas no Cofre + acervo offline P01 (92.148 chaves / 7.661 verbetes) integrado às lentes e ao Cartão de Sinônimos + Packs Linguagem Fases 1–2 (sintaxe literária, clíticos, reduzidas, ritmo/métrica/rima) + fusão ES5 de 3 colunas com Papel Digital E-Ink Sálvia / Modo Noturno, Superfoco com Máquina mecânica (10 quadros + 5 sons), Modo Leitor, Cartório SHA-256, Exportação .docx/.epub, Estúdio de Impressão, Academia (15 guias), Estante Diorama e Galeria de Dioramas (I–V em 3D + retroatividade VI–XV). Plano v4 preservado em 12/25 marcos DONE (sem inflar conclusões); fila ordenada em docs/jornada/TIER-PRIORIDADES.md.

Fonte desta página e do mapa: `docs/jornada/estado.json`. Gerar com `python3 ferramentas/gerar-jornada.py`. Não editar as cópias geradas.

## Compromisso de produto

O autor escreve; liga Escrevaral; escolhe uma única lente; recebe trechos exatos e explicados na mesma área. Nenhuma análise altera, corrige, completa ou substitui o manuscrito. O exemplo público é manual e não certifica um detector geral de subordinadas.

## Fila atual

- M00 (Tier 0): fechar decisão formal sobre Portparser.v2 (fora do núcleo v1 offline ES5 pelo custo ~1,53 GB Python/LatinPipe, mantendo o adaptador CoNLL-U como conector opcional).
- M07 (Tier 1): documentar limites dos algoritmos de escansão/rima/ritmo e rodar validação dirigida para encerrar Estilo e poesia da v1.
- M01 (Tier 1): fechar escopo oficial da v1 com P01 (92 mil chaves), conferir lacunas críticas de flexão/acentuação e registrar limites formais.
- U01 + U02 (Tier 1): conferência final de foco/teclado/cancelamento no Examinar e checagem do escopo intermediário só esta pasta em exportação/impressão (Fases 8–9).
- Q01 (Tier 1): revisão estática de simplicidade, dependências, marcação semântica, foco/teclado e caminhos de falha no código.
- Tier 2: Fase 7 (papel paginado por lauda no Superfoco com a Máquina), M03 (consolidar exclusões/corpus fechado de P05) e A03 (preparação incremental de proteções fora do início da folha).
- Tier 3: M05 (convenções amplas P07 com corpus de contrastes), M04 (subordinação completa P06) e A02 (instalação persistente de pacotes grandes sob demanda).
- Tier 4: M06 (recorte local de sentido/coesão P08 ou pós-v1) e Q02 (avaliação reservada blindada + 15 dias de Beta Fechado).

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

Estado: **Acervo offline P01 (92 mil chaves), OWN-PT e PortiLexicon integrados; fechamento v1 pendente**. Depende de: P01, P02.

Dar às palavras inventário, flexões e possibilidades coerentes.

- Aproveitar seletivamente os dados já auditados.
- Revisar sinônimos por sentido e registro; revisar flexões e homógrafos.
- Carregar dados maiores sob demanda, com índices e sem polyfills globais.

**Condição de conclusão:** Acervo offline P01 (92.148 chaves / 7.661 verbetes) integrado ao Cartão de Sinônimos, Classes de palavras e Sintaxe, com PortiLexicon (3.220 formas, 5.683 leituras) e OWN-PT preservados no portátil. Fechamento formal de M01 e revisão de lacunas críticas pendentes.

Evidências: `ptbr/auditoria/pacote.json`, `ptbr/auditoria/DEVOLUCAO-GEMINI-1.md`, `ptbr/lexico-sintatico.js`, `ptbr/REGENCIA-1.md`, `docs/jornada/ENTREGA-V6-33.md`, `resources/pt-BR/own-pt/ORIGEM.json`, `tests/lexico-own-pt.cjs`, `docs/jornada/ENTREGA-V6-34.md`, `tests/portilexicon.cjs`, `docs/jornada/ENTREGA-V6-38.md`, `docs/jornada/ENTREGA-V6-39.md`, `docs/jornada/ENTREGA-V6-41.md`, `docs/jornada/ENTREGA-V6-42.md`, `docs/jornada/ENTREGA-V6-43.md`, `docs/jornada/ENTREGA-V6-44.md`, `docs/jornada/ENTREGA-V6-45.md`, `docs/jornada/ENTREGA-V6-46.md`, `docs/jornada/ENTREGA-V6-47.md`, `docs/jornada/ENTREGA-V6-50.md`, `docs/jornada/ENTREGA-V6-52.md`, `src/storage/lexico-p01.js`, `src/ui/cartao-sinonimos.js`, `tests/bunker-lexico-p01.cjs`, `tests/cartao-sinonimos-p01.cjs`.

### P04 — Reconhecer classes no contexto

Estado: **Recortes da primeira versão concluídos; publicação por commit em Actions; avaliação reservada em Q02**. Depende de: P02, P03.

Ir das classes possíveis à leitura sustentada pela frase.

- Cobrir as dez classes e suas locuções.
- Distinguir flexão, classe e função sintática.
- Começar por a, o, que, se, como, canto e palavras com múltiplas leituras.

**Condição de conclusão:** M02 DONE: dez classes e cinco famílias com recortes declarados;621 alvos,270 úteis/343 abstenções/2 lacunas/6 observações/zero erradas nos controles. Lacunas e demais grupos explicitados;Q02 separado.

Evidências: `ptbr/morfologia-contextual.js`, `tests/ptbr-contexto.cjs`, `ptbr/CONTEXTO-1.md`, `docs/jornada/ENTREGA-V6-35.md`, `tests/contexto-portilexicon.cjs`, `docs/jornada/ENTREGA-V6-36.md`, `tests/contexto-nominal.cjs`, `docs/jornada/ENTREGA-V6-37.md`, `docs/jornada/ENTREGA-V6-38.md`, `docs/jornada/ENTREGA-V6-39.md`, `docs/jornada/ENTREGA-V6-40.md`, `docs/jornada/ENTREGA-V6-41.md`, `docs/jornada/ENTREGA-V6-42.md`, `docs/jornada/ENTREGA-V6-43.md`, `docs/jornada/ENTREGA-V6-44.md`, `docs/jornada/ENTREGA-V6-45.md`, `docs/jornada/ENTREGA-V6-46.md`, `docs/jornada/ENTREGA-V6-47.md`, `docs/jornada/ENTREGA-V6-48.md`, `docs/jornada/ENTREGA-V6-49.md`, `docs/jornada/ENTREGA-V6-50.md`, `docs/jornada/ENTREGA-V6-51.md`, `docs/jornada/ENTREGA-V6-52.md`, `docs/jornada/ENTREGA-V6-53.md`, `docs/jornada/ENTREGA-V6-54.md`, `docs/jornada/ENTREGA-V6-55.md`.

### P05 — Construir as relações da oração

Estado: **Sintaxe literária e Pack Fase 2 publicados; consolidação de exclusões e corpus fechado pendentes**. Depende de: P04.

Reconhecer núcleos, dependências e fronteiras.

- Segmentar períodos e orações com posições no original.
- Tratar locuções verbais, elipse, sujeito não expresso, coordenação e encaixamento.
- Separar hipóteses de análise das relações confirmadas.

**Condição de conclusão:** Testes verificam constituintes, vínculos, sujeito oculto/composto, coordenadas, passiva analítica, adjunto deslocado, perífrases aspectuais, clíticos e ponte P01; fechamento formal de exclusões em corpus fechado pendente (M03).

Evidências: `docs/jornada/ESTUDO-SINTAXE-1.md`, `docs/jornada/regras-sintaxe-1.json`, `ptbr/relacoes-sintaticas.js`, `tests/ptbr-sintaxe.cjs`, `ptbr/SINTAXE-1.md`, `docs/jornada/ESTUDO-LOCUCOES-1.md`, `docs/jornada/regras-locucoes-1.json`, `ptbr/grupos-verbais.js`, `ptbr/LOCUCOES-1.md`, `tests/ptbr-locucoes.cjs`, `ptbr/lexico-sintatico.js`, `ptbr/REGENCIA-1.md`, `tests/sintaxe-literaria.cjs`, `tests/pack-linguagem-fase1.cjs`, `tests/pack-linguagem-fase2.cjs`.

### P06 — Entregar orações subordinadas

Estado: **Relativas ampliadas, integrantes/adverbiais iniciais e reduzidas publicados; cobertura geral pendente**. Depende de: P05.

Permitir escolher a lente e ler os trechos na própria aba.

- Cobrir substantivas, adjetivas, adverbiais e formas reduzidas.
- Mostrar relação com a oração ou termo de referência.
- Representar orações encaixadas e casos de classificação controversa.

**Condição de conclusão:** Detecção geral aprovada em exemplos inéditos. Relativas (que-sujeito, que-objeto, onde), adverbiais/integrantes iniciais e reduzidas estão testadas em desenvolvimento; expansão geral de substantivas, adverbiais e contrastes de que segue pendente (M04).

Evidências: `docs/jornada/CONTRATO-ANALISE.md`, `docs/jornada/ESTUDO-RELATIVAS-1.md`, `docs/jornada/regras-relativas-1.json`, `ptbr/relativas.js`, `ptbr/RELATIVAS-1.md`, `tests/ptbr-relativas.cjs`, `tests/pack-linguagem-fase1.cjs`, `tests/pack-linguagem-fase2.cjs`.

### P07 — Conferir convenções de escrita

Estado: **Parcial (crase/concordância Fase 1 e guia Usos da língua PT-BR integrados)**. Depende de: P04, P05.

Explicar ocorrências de ortografia e gramática dentro de critérios explícitos.

- Ampliar ortografia, acentuação, hífen e uso de maiúsculas.
- Ampliar concordância, regência, crase, pronomes e pontuação.
- Distinguir variedade, registro, opção estilística e infração de regra aplicável.

**Condição de conclusão:** Toda observação diz o critério, o contexto necessário e as exceções. Nenhuma correção automática ou selo de texto perfeito. Regência ampla, colocação pronominal e pontuação sintática com corpus de contrastes seguem pendentes (M05).

Evidências: `src/storage/dificuldades-ptbr.js`, `src/ui/dificuldades-ptbr.js`, `tests/pack-linguagem-fase1.cjs`.

### P08 — Ler o texto e seus efeitos

Estado: **Estilo/poesia avançados (repetição, ritmo, métrica, rima, Soneto e Canção); coesão/sentido pendente**. Depende de: P05, P06.

Observar relações além de uma palavra isolada.

- Coesão, referência, conectores, progressão temática e ambiguidades.
- Repetição, expressões, figuras, ritmo, rima e métrica com escopo próprio.
- Adaptar explicações a gêneros e finalidades sem pontuar valor literário.

**Condição de conclusão:** Efeitos de sentido são leituras possíveis. Métricas só aparecem com algoritmo explicado e validação; intenção do autor não é inventada. Falta documentar limites de escansão/rima (M07) e delimitar coesão local (M06).

Evidências: `src/ui/verso-core.js`, `src/ui/soneto.js`, `src/ui/musica.js`, `tests/modelos-e-soneto.cjs`, `tests/pack-linguagem-fase1.cjs`.

### P09 — Construir a cortina Escrevaral

Estado: **Examinar redesenhado e oficina ES5 publicados; fechamento final de foco/teclado pendente**. Depende de: P00.

Uma entrada simples para estudar o próprio texto.

- Escrevaral desligado: área recolhida e nenhum exame ativo.
- Ligado: mostra opções sem executar análises. Uma única lente por vez, escolhida explicitamente pelo escritor.
- Trocar de lente cancela a anterior; não existe varredura geral, fila automática de lentes ou reanálise ao digitar.

**Condição de conclusão:** Examinar redesenhado com nota ativa, pílulas coloridas, setas sintáticas SVG, visuais dedicados por lente, guias rápidos e ponte Academia ↔ Oficina; exame preserva validade de revisão/falha e manuscrito imutável. U01 aguarda conferência final de foco/teclado/cancelamento; A03 permanece parcial pela preparação de regiões.

Evidências: `docs/jornada/CONTRATO-ANALISE.md`, `ptbr/CONTEXTO-1.md`, `ptbr/leitura-visual.js`, `ptbr/leitura-visual.css`, `ptbr/LEITURA-VISUAL.md`, `ptbr/SINTAXE-1.md`, `tests/ptbr-sintaxe.cjs`, `ptbr/LOCUCOES-1.md`, `tests/ptbr-locucoes.cjs`, `ptbr/auditoria/GEMINI-SET26.md`, `ptbr/RELATIVAS-1.md`, `tests/ptbr-relativas.cjs`, `docs/jornada/ENTREGA-V6-56.md`, `docs/jornada/ENTREGA-V6-57.md`, `docs/jornada/ENTREGA-V6-58.md`, `docs/jornada/ENTREGA-V6-59.md`, `docs/jornada/ENTREGA-V6-60.md`, `docs/jornada/ENTREGA-V6-61.md`, `docs/jornada/ENTREGA-V6-62.md`, `docs/jornada/ENTREGA-V6-63.md`, `docs/jornada/ENTREGA-V6-64.md`, `docs/jornada/ENTREGA-V6-65.md`, `tests/pack-visual-belas-letras.cjs`, `tests/pack-experiencia-escrita.cjs`, `tests/pack-guias-e-acabamento.cjs`.

### P10 — Integrar e comprovar cada módulo

Estado: **78 verificações essenciais + E2E em navegador; revisão Q01 e corpus reservado Q02 pendentes**. Depende de: P02, P09.

Transformar conhecimento em comportamento confiável no produto.

- Integrar primeiro um lote restrito de P04 e depois de P06, sem esperar todo o mapa.
- Verificar lógica de cancelamento, IME, versões, armazenamento e montagem offline/portátil; revisar APIs e custo sem exigir teste visual ou em aparelhos.
- Medir qualidade e custo por lente; conservar regressões e preparar reversão.

**Condição de conclusão:** Zero mutação do manuscrito e zero erro conhecido de posição no corpus de liberação. Limiares linguísticos e orçamento de desempenho definidos antes da avaliação reservada.

Evidências: `tests/ptbr-contexto.cjs`, `tests/ptbr-browser.cjs`, `ptbr/CONTEXTO-1.md`, `tests/ptbr-visual.cjs`, `ptbr/LEITURA-VISUAL.md`, `ptbr/SINTAXE-1.md`, `tests/ptbr-sintaxe.cjs`, `ptbr/LOCUCOES-1.md`, `tests/ptbr-locucoes.cjs`, `ptbr/auditoria/GEMINI-SET26.md`, `ptbr/RELATIVAS-1.md`, `tests/ptbr-relativas.cjs`, `ptbr/auditoria/DEVOLUCAO-GEMINI-1.md`, `ptbr/auditoria/custo-relativas-1.json`, `tests/cartorio.cjs`, `tests/exportacao-editorial.cjs`, `tests/impressao-paginacao.cjs`, `tests/galeria.cjs`, `tests/academia-e-integracao.cjs`.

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
