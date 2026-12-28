# Escrevaral — plano mestre e guia de retomada

**Comece por aqui se for ajudar, revisar ou continuar o projeto, com ou sem acesso às conversas anteriores.**

Este documento explica o destino, as decisões, o que já existe, o que falta e como verificar o avanço real no GitHub. É um guia de execução; uma intenção escrita não comprova implementação.

**Repositório:** https://github.com/rfmss/escrevaral · **Branch de trabalho:** `main` · **Produto:** https://escrevaral.com · **Mapa público:** https://escrevaral.com/jornada/

**Retrato vigente — 02/12/2026:** **Tier 0, Tier 1 e Tier 2 100% concluídos** (`A03` `DONE`, **20/25 marcos `DONE`** no plano v4; `85 verificações essenciais`): preparação incremental por regiões concluída com prova cancelável de proteções fora do início da folha (`ptbr/preparacao.js`, `ptbr/painel.js`, `tests/preparacao-regioes-a03.cjs`), bloqueando sinais em citações/código abertos e mantendo não-verificado acima de 8.000 chars. Próxima escolha em [TIER-PRIORIDADES.md](jornada/TIER-PRIORIDADES.md): Tier 3 (`M05`, `M04`, `A02`) ou abertura do Beta Fechado (`Q02`). Consultar CI/Pages pelo SHA em Actions.




## Referências transversais preservadas — 08/10/2026

**Direção vigente — 14/10/2026:** continuar este plano na `main`. A reconstrução foi convertida em [adendo de engenharia](ADENDO-EVOLUCAO-2026-10-14.md), com reaproveitamento seletivo de critérios de modularidade, segurança, compatibilidade e continuidade. O produto de referência é o site atual; os marcos da reconstrução não substituem esta fila.

[Manual de linguística computacional v1.1](MANUAL-LINGUISTICA-COMPUTACIONAL-ESCREVARAL.md) e [revisão das contribuições do Claude](REVISAO-CLAUDE-ESCREVARAL-2026-10-08.md), transcritos do anexo de retomada com origem/hash. O manual orienta os IDs existentes; a revisão registra testes históricos do protótipo, não uma auditoria desta main. Não foram importados motor, léxico ou interface do protótipo. O visual citado no manual permanece no artefato original; não integra esta transcrição. Nenhum marco é encerrado só por documentar.

## Método vigente — solo, 30/09/2026

Rafael encerrou a coordenação com outro Astra. Uma frente prepara, implementa e integra lotes por capacidade útil; amostra pré-fixada e avaliação com limitações explícitas. A ficha em `docs/jornada/entregas/` gera estado e relato por `ferramentas/gerar-entrega.py`. Histórico anterior não cria dependência de A1 nem obrigação de segundo commit para confirmar publicação. CI/Pages registram resultados por commit.

## Prioridade vigente — 29/09/2026, entrega v6-33

Rafael aprovou acelerar com motores úteis no editor. **M01 passa à frente de A02**: a instalação sofisticada não bloqueia recortes linguísticos pequenos incorporados. Verificações essenciais de autoria, resultado e custo; avaliação ampla depois. [Entrega v6-33](jornada/ENTREGA-V6-33.md): primeira consulta lexical real por seleção ou entrada manual, 179 lemas OWN-PT, fonte/licença fixadas, sentidos e lacunas explícitos, offline no portátil. M01a concluído; M01 flexões/ampliação continua parcial. Plano v4, 11/25 marcos DONE, sem porcentagem da língua. Publicação na main f1756a9, CI 36673451109 e Pages 36673450596 confirmados.

## Histórico recente — v6-34, 30/09/2026

[M01-flexoes-1](jornada/ENTREGA-V6-34.md) cumprida: 3.009 formas e 5.286 leituras reais PortiLexicon, ligadas aos lemas e sentidos na consulta existente. Homógrafos preservados; fonte/atribuição/limites registrados. M01 continua parcial, sem alterar contagem de marcos. Próximo **M02: candidatos lexicais na lente Classes de palavras**, com contexto e abstenção. Main b3969c2, CI 36674620940 e Pages 36674620305 confirmados.

## Histórico recente — v6-35, 30/09/2026

[M02-candidatos-1](jornada/ENTREGA-V6-35.md) cumprida: Classes de palavras recebe o léxico PortiLexicon, formas finitas e ambiguidades, com fontes e limites. 26 contrastes novos aprovados; sintaxe/relativas conservam o inventário anterior. Próximo M02: grupos nominais curtos, artigo + nome + adjetivo. M02 geral permanece parcial. Main 72fa598, CI 36710110853 e Pages 36710109625 confirmados.

## Histórico recente — v6-36, 30/09/2026

[M02-nominal-1](jornada/ENTREGA-V6-36.md) cumprida: artigo/nome/adjetivo nas duas ordens, gênero/número como apoio e ambiguidade explícita. 17 contrastes novos, 63 contextuais, 26 PortiLexicon e painel aprovados; build reproduzível. Main bd057bd, CI 36756967192 e Pages 36756965903 confirmados. Próximo M02-complemento-1: complemento curto com de/do/da. Plano permanece 11/25 DONE.

## Coordenação e nova direção — 27/09/2026

Leia o [contrato proposto de pacotes e preparação](CONTRATO-PACOTES-LINGUISTICOS.md) antes de alterar áreas compartilhadas. C04 e a primeira prova A01 foram aceitas/publicadas. Em 28/09/2026 Rafael transferiu a coordenação e integração para A2; não é necessário aguardar resposta do A1. A retomada incorporou paginação/conversão externa e ampliou o CI. Em 29/09 a ponte A02 foi publicada como experimento, com CI/Pages aprovados; O store endereçado foi publicado como experimento, com CI/Pages aprovados: segue o catálogo em arquivo e a instalação sequencial. Veja a [entrega de metadados](jornada/ENTREGA-A02-METADADOS-2026-09-29.md). Veja a [entrega parcial da ponte](jornada/ENTREGA-A02-PONTE-2026-09-29.md). Consulte a [passagem atual](jornada/RETOMADA-A2-2026-09-28.md). Acervo grande em disco é permitido sob limites independentes de memória e trabalho; preparação leve nas pausas passa a ser planejada, sem execução automática das lentes completas. Não há prazo de calendário. A v6-32 inclui persistência, coordenador e transporte local limitado opcionais; catálogo/manifesto aprovado, interface de instalação, pacotes reais e preparação incremental continuam pendentes. Veja a [entrega parcial A02](jornada/ENTREGA-V6-32.md).

Plano v3 acrescenta A01–A03: **8/21 → 8/24**, por ampliação de escopo, sem apagar entregas nem contar documentação como implementação. C03 tratou o núcleo portátil; pacotes grandes persistentes/offline serão A02.

## Constituição do projeto

A filosofia do anexo foi incorporada em [Filosofia de engenharia e compatibilidade](FILOSOFIA-E-COMPATIBILIDADE.md), com [identificação e hash da referência](jornada/referencia-design.json). O alvo é uma oficina acessível em KitKat e iPads de 2012, com baixo custo e recursos da época no caminho essencial. A época é referência de engenharia; por decisão de Rafael, não haverá exigência de testes em KitKat/iPad nem de teste visual para publicar. As decisões posteriores de modularidade, autoria e execução explícita continuam valendo; conflitos do anexo estão explicados no documento.

A árvore abaixo é gerada de [plano-voo.json](jornada/plano-voo.json). Atualize essa fonte e rode `python3 ferramentas/gerar-plano-voo.py`; não marque conclusão apenas pela existência de código. Os 12 estágios P00–P11 continuam sendo o mapa de dependências; os IDs F/C/M/U/Q são marcos de execução ligados a ele.

<!-- PLANO-VOO:INICIO -->
## Árvore de execução — plano v4

**23/25 marcos DONE · nesta entrega +3 (M05, M06, M04) · próximo Q02**

Marcos da primeira versão; não são porcentagem da língua, esforço ou precisão. Recortes linguísticos ainda devem ser fechados antes de implementados.

`DONE` = critério delimitado atendido. `TODO` pode conter implementação parcial; sua caixa só fecha quando o critério inteiro for atendido. Teste visual ou em aparelhos não é requisito de conclusão/publicação.

### Fundação — 5/5

- [x] **F01 — Fontes modulares e montagem reproduzível** — DONE. Site e portátil gerados das mesmas fontes; montagem confere no CI. Evidência: [docs/jornada/ENTREGA-V6-25.md](jornada/ENTREGA-V6-25.md).
- [x] **F02 — Cofre transportável e contrato de conectores** — DONE. Pacote independente executa fora do editor, com posições preservadas. Evidência: [tests/cofre-portabilidade.cjs](../tests/cofre-portabilidade.cjs), [docs/CONECTORES.md](CONECTORES.md).
- [x] **F03 — CI e publicação rastreáveis** — DONE. Main com verificações essenciais e evidência de deploy. Evidência: [.github/workflows/ci.yml](../.github/workflows/ci.yml), [docs/jornada/ENTREGA-V6-25.md](jornada/ENTREGA-V6-25.md).
- [x] **F04 — Plano mestre e passagem entre pessoas/IAs** — DONE. Retomada aponta main, estado, decisões e evidências. Evidência: [docs/PLANO-MESTRE.md](PLANO-MESTRE.md), [AGENTS.md](../AGENTS.md).
- [x] **F05 — Filosofia do anexo e árvore de execução** — DONE. Diretrizes conciliadas, conflitos explícitos e caixas com critérios. Evidência: [docs/FILOSOFIA-E-COMPATIBILIDADE.md](FILOSOFIA-E-COMPATIBILIDADE.md), [docs/jornada/referencia-design.json](jornada/referencia-design.json).

### Compatibilidade e custo — 4/4

- [x] **C01 — Relógio com movimento discreto** — DONE. Sem animação 3D/interpolação; troca breve, callbacks antigos descartados, modo reduzido e oculto sem timer visual. Evidência: [src/ui/digito-relogio.js](../src/ui/digito-relogio.js), [tests/relogio-discreto.cjs](../tests/relogio-discreto.cjs), [docs/jornada/ENTREGA-V6-26.md](jornada/ENTREGA-V6-26.md).
- [x] **C02 — Layout do painel pelo piso antigo** — DONE. Painel sem Grid/Flex/gap, com colunas simples, faixas roláveis, seleção e lógica dos arcos preservadas; integridade, CI e publicação confirmados. Evidência: [ptbr/leitura-visual.css](../ptbr/leitura-visual.css), [ptbr/painel.js](../ptbr/painel.js), [docs/jornada/ENTREGA-V6-27.md](jornada/ENTREGA-V6-27.md).
- [x] **C03 — Caminho offline legado** — DONE. Site/cache opcional e portátil separados; arquivo sem registro de worker, estados de preparação/ativação/falha, instruções de transporte/recuperação, verificações de integridade e publicação confirmadas. Evidência: [docs/ARQUITETURA.md](ARQUITETURA.md), [src/app/offline.js](../src/app/offline.js), [tests/offline-access.cjs](../tests/offline-access.cjs), [docs/jornada/ENTREGA-V6-28.md](jornada/ENTREGA-V6-28.md).
- [x] **C04 — Salvar, importar, exportar e selecionar no piso** — DONE. Transporte por download ou conteúdo copiado, leitura de arquivos protegida, importação validada/confirmada, exportação do rascunho sem exigir gravação e seleção com alternativa; integridade, CI e publicação confirmados. Evidência: [src/ui/transferencia.js](../src/ui/transferencia.js), [src/editor/controlador.js](../src/editor/controlador.js), [tests/transferencia.cjs](../tests/transferencia.cjs), [docs/jornada/ENTREGA-V6-29.md](jornada/ENTREGA-V6-29.md).

### Acervo e preparação incremental — 2/3

- [x] **A01 — Contrato de pacotes e prova lexical indexada** — DONE. Comparação e primeira prova isolada aceitas por A1 e publicadas na main 494b0f1, com CI e Pages confirmados. Paginação e conversão externa ampliam o experimento; não equivalem à instalação A02 nem à aprovação de corpus externo. Evidência: [docs/CONTRATO-PACOTES-LINGUISTICOS.md](CONTRATO-PACOTES-LINGUISTICOS.md), [docs/recursos/REVISAO-A1-A01-2026-09-28.md](recursos/REVISAO-A1-A01-2026-09-28.md), [docs/recursos/ENTREGA-A2-A01.md](recursos/ENTREGA-A2-A01.md), [packages/experiments/lexical-index/README.md](../packages/experiments/lexical-index/README.md), [tests/a01-lexical.cjs](../tests/a01-lexical.cjs), [docs/jornada/RETOMADA-A2-2026-09-28.md](jornada/RETOMADA-A2-2026-09-28.md).
- [ ] **A02 — Instalação persistente e offline dos pacotes** — TODO. Coordenação A2, após A01/C04: instalar/atualizar sem ativar versão parcial, conferir integridade, tratar quota/corrupção e preservar versão anterior; demonstrar reabertura e consultas locais sem rede, com alternativa explícita para APIs ausentes. Evidência: [docs/CONTRATO-PACOTES-LINGUISTICOS.md](CONTRATO-PACOTES-LINGUISTICOS.md), [docs/PERSISTENCIA-PACOTES.md](PERSISTENCIA-PACOTES.md), [src/storage/pacotes.js](../src/storage/pacotes.js), [tests/pacotes.cjs](../tests/pacotes.cjs), [src/storage/instalador-pacotes.js](../src/storage/instalador-pacotes.js), [tests/instalador-pacotes.cjs](../tests/instalador-pacotes.cjs), [src/storage/leitor-pacotes.js](../src/storage/leitor-pacotes.js), [tests/leitor-pacotes.cjs](../tests/leitor-pacotes.cjs), [docs/jornada/ENTREGA-A02-PONTE-2026-09-29.md](jornada/ENTREGA-A02-PONTE-2026-09-29.md), [packages/experiments/lexical-index/store-reader.js](../packages/experiments/lexical-index/store-reader.js), [packages/experiments/lexical-index/test-store-reader.cjs](../packages/experiments/lexical-index/test-store-reader.cjs), [docs/jornada/ENTREGA-A02-METADADOS-2026-09-29.md](jornada/ENTREGA-A02-METADADOS-2026-09-29.md), [packages/experiments/lexical-index/addressed-store.js](../packages/experiments/lexical-index/addressed-store.js), [packages/experiments/lexical-index/test-addressed-store.cjs](../packages/experiments/lexical-index/test-addressed-store.cjs). Progresso parcial: Store experimental com cabeçalho compacto e descritores por chave, ligado à ponte: leitura/abertura sem catálogo integral; testes de retomada, concorrência, quota e cancelamento passaram. Seguem catálogo em arquivo, coordenador sequencial e integração no produto. Por decisão de 29/09, acervos grandes deixam de bloquear recortes linguísticos pequenos incorporados.
- [x] **A03 — Preparação incremental e pertinência das lentes** — DONE. Coordenação A2, após A01/A02: trabalho limitado por trecho/contexto nas pausas; suspender na digitação, IME, página oculta e análise desligada; descartar revisões antigas, limitar cache e distinguir os três estados de sinal. Exame completo explícito e acesso a todas as análises. Evidência: [docs/CONTRATO-PACOTES-LINGUISTICOS.md](CONTRATO-PACOTES-LINGUISTICOS.md), [ptbr/preparacao.js](../ptbr/preparacao.js), [ptbr/pertinencia.js](../ptbr/pertinencia.js), [src/editor/contrato-analise.js](../src/editor/contrato-analise.js), [tests/preparacao-regioes-a03.cjs](../tests/preparacao-regioes-a03.cjs), [tests/preparacao.cjs](../tests/preparacao.cjs), [tests/preparacao-reserva.cjs](../tests/preparacao-reserva.cjs), [tests/preparacao-contexto.cjs](../tests/preparacao-contexto.cjs), [tests/pertinencia.cjs](../tests/pertinencia.cjs), [docs/jornada/ENTREGA-V6-64.md](jornada/ENTREGA-V6-64.md). Progresso parcial: A03 DONE (02/12/2026): preparação incremental por regiões concluída reutilizando E.analysisContract.createBoundaryScan em fatias canceláveis (<= 8.000 chars / <= 4 fatias de 2.000 visitas) fora do início da folha, bloqueando sinais dentro de citações/código abertos, mantendo não-verificado acima do orçamento, cancelando entre fatias por digitação/IME/aba oculta/revisão/troca de folha e preservando filtro de pertinência com acesso manual a todas as análises (tests/preparacao-regioes-a03.cjs).

### Motores linguísticos — 9/9

- [x] **M00 — Decidir reaproveitamento de motor brasileiro** — DONE. Protocolo e ambiente isolados; resultado real ou bloqueio documentado; decisão de viabilidade contra o piso antes de integrar. Evidência: [packages/connectors/portparser/README.md](../packages/connectors/portparser/README.md), [tests/portparser-connector.cjs](../tests/portparser-connector.cjs), [docs/CONECTORES.md](CONECTORES.md). Progresso parcial: Decisão formal M00 (02/12/2026): Portparser.v2 deliberado fora do núcleo v1 offline ES5 pelo custo (~1,53 GB Python/LatinPipe + léxicos) frente ao piso e ao bunker offline; adaptador CoNLL-U e snapshot com hashes permanecem prontos e testados como plug opcional para o futuro.
- [x] **M01a — Consulta lexical real por palavra no editor** — DONE. Recorte explícito de fonte licenciada; seleção ou entrada manual, consulta local no site/portátil, sentidos e lacunas visíveis, autoria preservada e verificações essenciais. Não inclui flexões nem dicionário geral. Evidência: [docs/jornada/ENTREGA-V6-33.md](jornada/ENTREGA-V6-33.md), [tests/lexico-own-pt.cjs](../tests/lexico-own-pt.cjs), [resources/pt-BR/own-pt/ORIGEM.json](../resources/pt-BR/own-pt/ORIGEM.json).
- [x] **M01 — Léxico e flexões da primeira versão** — DONE. Fechar inventário/recorte da versão, fontes/licenças e casos reservados; entregar consulta e integração com limites. P03. Evidência: [ptbr/LEXICO-V1.md](../ptbr/LEXICO-V1.md), [tests/lexico-v1-m01.cjs](../tests/lexico-v1-m01.cjs), [resources/pt-BR/lexico-ptbr/FONTES.md](../resources/pt-BR/lexico-ptbr/FONTES.md), [resources/pt-BR/lexico-ptbr/manifesto.json](../resources/pt-BR/lexico-ptbr/manifesto.json), [ptbr/REGENCIA-1.md](../ptbr/REGENCIA-1.md), [docs/jornada/ENTREGA-V6-33.md](jornada/ENTREGA-V6-33.md), [docs/jornada/ENTREGA-V6-34.md](jornada/ENTREGA-V6-34.md), [tests/portilexicon.cjs](../tests/portilexicon.cjs), [resources/pt-BR/portilexicon/ORIGEM.json](../resources/pt-BR/portilexicon/ORIGEM.json), [src/storage/lexico-p01.js](../src/storage/lexico-p01.js), [src/ui/cartao-sinonimos.js](../src/ui/cartao-sinonimos.js), [tests/bunker-lexico-p01.cjs](../tests/bunker-lexico-p01.cjs), [tests/cartao-sinonimos-p01.cjs](../tests/cartao-sinonimos-p01.cjs). Progresso parcial: M01 DONE (02/12/2026): escopo oficial da v1 fechado em 3 camadas (OWN-PT 179 lemas + PortiLexicon 3.220 formas/5.683 leituras + P01 64 blocos / 92.148 chaves / 7.661 verbetes) documentado em ptbr/LEXICO-V1.md com fontes, licenças, SHA-256 conferido e lacunas críticas explícitas, validado em tests/lexico-v1-m01.cjs. Expansão massiva de pacotes fica em A02 e avaliação de campo em Q02.
- [x] **M02 — Classes em contexto da primeira versão** — DONE. Fechar cobertura das dez classes/locuções; implementar recortes com ambiguidades, abstenções e avaliação por classe. P04. Evidência: [ptbr/CONTEXTO-1.md](../ptbr/CONTEXTO-1.md), [docs/jornada/ENTREGA-V6-35.md](jornada/ENTREGA-V6-35.md), [tests/contexto-portilexicon.cjs](../tests/contexto-portilexicon.cjs), [docs/jornada/ENTREGA-V6-36.md](jornada/ENTREGA-V6-36.md), [tests/contexto-nominal.cjs](../tests/contexto-nominal.cjs), [docs/jornada/ENTREGA-V6-37.md](jornada/ENTREGA-V6-37.md), [docs/jornada/ENTREGA-V6-38.md](jornada/ENTREGA-V6-38.md), [docs/jornada/ENTREGA-V6-39.md](jornada/ENTREGA-V6-39.md), [docs/jornada/ENTREGA-V6-40.md](jornada/ENTREGA-V6-40.md), [docs/jornada/ENTREGA-V6-41.md](jornada/ENTREGA-V6-41.md), [docs/jornada/ENTREGA-V6-42.md](jornada/ENTREGA-V6-42.md), [docs/jornada/ENTREGA-V6-43.md](jornada/ENTREGA-V6-43.md), [docs/jornada/ENTREGA-V6-44.md](jornada/ENTREGA-V6-44.md), [docs/jornada/ENTREGA-V6-45.md](jornada/ENTREGA-V6-45.md), [docs/jornada/ENTREGA-V6-46.md](jornada/ENTREGA-V6-46.md), [docs/jornada/ENTREGA-V6-47.md](jornada/ENTREGA-V6-47.md), [docs/jornada/ENTREGA-V6-48.md](jornada/ENTREGA-V6-48.md), [docs/jornada/ENTREGA-V6-49.md](jornada/ENTREGA-V6-49.md), [docs/jornada/ENTREGA-V6-50.md](jornada/ENTREGA-V6-50.md), [docs/jornada/ENTREGA-V6-51.md](jornada/ENTREGA-V6-51.md), [docs/jornada/ENTREGA-V6-52.md](jornada/ENTREGA-V6-52.md), [docs/jornada/ENTREGA-V6-53.md](jornada/ENTREGA-V6-53.md), [docs/jornada/ENTREGA-V6-54.md](jornada/ENTREGA-V6-54.md), [docs/jornada/ENTREGA-V6-55.md](jornada/ENTREGA-V6-55.md). Progresso parcial: M02 DONE: dez classes e cinco famílias com recortes declarados;621 alvos,270 úteis/343 abstenções/2 lacunas/6 observações/zero erradas nos controles. Lacunas e demais grupos explicitados;Q02 separado.
- [x] **M03 — Relações da oração da primeira versão** — DONE. Fechar construções, núcleos, locuções e exclusões; avaliar relações/limites e integrar. P05. Evidência: [ptbr/SINTAXE-V1.md](../ptbr/SINTAXE-V1.md), [ptbr/corpus/m03-consolidacao.json](../ptbr/corpus/m03-consolidacao.json), [tests/consolidacao-m03.cjs](../tests/consolidacao-m03.cjs), [ptbr/SINTAXE-1.md](../ptbr/SINTAXE-1.md), [ptbr/LOCUCOES-1.md](../ptbr/LOCUCOES-1.md), [tests/ptbr-sintaxe.cjs](../tests/ptbr-sintaxe.cjs), [tests/ptbr-locucoes.cjs](../tests/ptbr-locucoes.cjs), [tests/sintaxe-literaria.cjs](../tests/sintaxe-literaria.cjs), [tests/pack-linguagem-fase2.cjs](../tests/pack-linguagem-fase2.cjs). Progresso parcial: M03 DONE (02/12/2026): 16 IDs de regra consolidados em ptbr/SINTAXE-V1.md e validados no corpus fechado ptbr/corpus/m03-consolidacao.json (40 alvos: 20 úteis, 20 abstenções obrigatórias, 0 erradas; invariantes estruturais e UTF-16/NFD verificados em tests/consolidacao-m03.cjs), somados às suítes de sintaxe (78), locuções (65), sintaxe literária (53+26) e Pack Fase 2. Subordinação ampla fica em M04 e avaliação de campo em Q02.
- [x] **M04 — Subordinação da primeira versão** — DONE. Fechar recortes de substantivas/adjetivas/adverbiais/reduzidas; começar por contrastes de que; ampliar somente com fontes e evidência. P06. Evidência: [ptbr/SUBORDINACAO-V1.md](../ptbr/SUBORDINACAO-V1.md), [ptbr/corpus/m04-consolidacao.json](../ptbr/corpus/m04-consolidacao.json), [tests/consolidacao-m04.cjs](../tests/consolidacao-m04.cjs), [ptbr/relativas.js](../ptbr/relativas.js), [ptbr/RELATIVAS-1.md](../ptbr/RELATIVAS-1.md), [tests/ptbr-relativas.cjs](../tests/ptbr-relativas.cjs), [tests/pack-linguagem-fase1.cjs](../tests/pack-linguagem-fase1.cjs), [tests/pack-linguagem-fase2.cjs](../tests/pack-linguagem-fase2.cjs). Progresso parcial: M04 DONE (28/12/2026): subordinacao-v1 (PTBR-ORA-001..006) consolidada em ptbr/SUBORDINACAO-V1.md com relativas restritivas, relativas explicativas entre duas vírgulas, contraste explícito de que conjunção integrante (sem antecedente nominal) e subordinadas adverbiais por 25 conjunções/locuções inequívocas em 5 valores; 18 úteis / 18 abstenções / 0 erradas em tests/consolidacao-m04.cjs + 84 casos preservados em tests/ptbr-relativas.cjs.
- [x] **M05 — Convenções da primeira versão** — DONE. Fechar regras de ortografia, pontuação, concordância, regência/crase/pronomes; demonstrar alcance e exceções. P07. Evidência: [ptbr/CONVENCOES-V1.md](../ptbr/CONVENCOES-V1.md), [ferramentas/validar-listas-ptbr.cjs](../ferramentas/validar-listas-ptbr.cjs), [resources/pt-BR/local/conhecimento.js](../resources/pt-BR/local/conhecimento.js), [packages/cofre/src/lentes/pontuacao-editorial.js](../packages/cofre/src/lentes/pontuacao-editorial.js), [packages/cofre/src/lentes/concordancia-crase.js](../packages/cofre/src/lentes/concordancia-crase.js), [packages/cofre/src/lentes/regencia-registro.js](../packages/cofre/src/lentes/regencia-registro.js), [tests/m05-ortografia-acentuacao.cjs](../tests/m05-ortografia-acentuacao.cjs), [tests/m05-pontuacao.cjs](../tests/m05-pontuacao.cjs), [tests/m05-consolidacao.cjs](../tests/m05-consolidacao.cjs), [src/storage/dificuldades-ptbr.js](../src/storage/dificuldades-ptbr.js), [src/ui/dificuldades-ptbr.js](../src/ui/dificuldades-ptbr.js). Progresso parcial: M05 DONE (28/12/2026): 27 IDs de convenções v1 consolidados em ptbr/CONVENCOES-V1.md — 716 formas de ortografia/pré-AO 1990/acentuação certificadas pelo Oráculo Anti-Colisão sobre 92.404 formas válidas (0 colisões), pontuação editorial + vírgula sujeito-predicado via M03 (PTBR-PON-001..008), crase proibitiva completa (PTBR-CRA-001..006), concordância ligada ao PortiLexicon/P01 e lente regencia (regência clássica, 4 porquês e espelho de registro desativado em diálogos e citações).
- [x] **M06 — Sentido, coesão e texto da primeira versão** — DONE. Definir leituras viáveis e limites; avaliar ambiguidades e referências sem atribuir intenção ou certificar coerência geral. P08. Evidência: [ptbr/COESAO-V1.md](../ptbr/COESAO-V1.md), [resources/pt-BR/local/coesao.js](../resources/pt-BR/local/coesao.js), [packages/cofre/src/lentes/coesao.js](../packages/cofre/src/lentes/coesao.js), [tests/m06-coesao.cjs](../tests/m06-coesao.cjs), [tests/release-auditoria-31-12.cjs](../tests/release-auditoria-31-12.cjs). Progresso parcial: M06 v1 DONE (28/12/2026): lente determinística Coesão e conectivos (PTBR-COE-001..005) consolidada em ptbr/COESAO-V1.md com 143 conectivos/operadores em 9 famílias lógicas, panorama de parágrafos/linhas, elos interparágrafos em prosa dissertativa, repetição próxima de conectivos e queísmo, sem nota artificial e com limites explícitos sobre anáforas/coerência profunda.
- [x] **M07 — Estilo e poesia da primeira versão** — DONE. Definir alcance de repetição, expressão, ritmo, rima e métrica; documentar algoritmos e validar aproximações. P08. Evidência: [ptbr/ESTILO-POESIA-1.md](../ptbr/ESTILO-POESIA-1.md), [tests/estilo-poesia-m07.cjs](../tests/estilo-poesia-m07.cjs), [src/ui/verso-core.js](../src/ui/verso-core.js), [src/ui/soneto.js](../src/ui/soneto.js), [src/ui/musica.js](../src/ui/musica.js), [tests/modelos-e-soneto.cjs](../tests/modelos-e-soneto.cjs), [tests/pack-linguagem-fase1.cjs](../tests/pack-linguagem-fase1.cjs). Progresso parcial: M07 DONE (02/12/2026): alcance, algoritmos e limites explícitos (sem transcrição fonética, timbre aberto/fechado, hiatos fora das 58 leituras curadas e abstenção em hífen/número) documentados em ptbr/ESTILO-POESIA-1.md e validados em tests/estilo-poesia-m07.cjs sobre repetição, expressões (1.448), ritmo, métrica, rima, versoCore, Soneto e Canção. Avaliação reservada de campo separada em Q02.

### Experiência do autor — 2/2

- [x] **U01 — Controle Escrevaral final** — DONE. Uma lente por escolha; explicar/localizar/copiar sem editar; foco/teclado, invalidação e cancelamento verificados. P09. Evidência: [docs/jornada/CONTRATO-ANALISE.md](jornada/CONTRATO-ANALISE.md), [docs/jornada/ENTREGA-V6-56.md](jornada/ENTREGA-V6-56.md), [docs/jornada/ENTREGA-V6-65.md](jornada/ENTREGA-V6-65.md), [ptbr/painel.js](../ptbr/painel.js), [ptbr/teste-painel.js](../ptbr/teste-painel.js), [tests/exame-validade.cjs](../tests/exame-validade.cjs), [tests/u01-u02-examinar-e-pasta.cjs](../tests/u01-u02-examinar-e-pasta.cjs), [tests/pack-visual-belas-letras.cjs](../tests/pack-visual-belas-letras.cjs), [tests/pack-experiencia-escrita.cjs](../tests/pack-experiencia-escrita.cjs), [tests/pack-guias-e-acabamento.cjs](../tests/pack-guias-e-acabamento.cjs). Progresso parcial: U01 DONE (02/12/2026): Examinar redesenhado com faixa da nota ativa, pílulas por classe, setas SVG, guias rápidos e ponte Academia ↔ Oficina; conferência final de foco/teclado (Escape para cancelar análise em andamento e retornar ao grupo/início focando título), uma lente por escolha, invalidação por revisão/IME/folha e manuscrito imutável validados em tests/u01-u02-examinar-e-pasta.cjs e ptbr/teste-painel.js.
- [x] **U02 — Coerência visual e oficina** — DONE. Inventariar discrepâncias com a filosofia; fechar componentes/menu/guias desta versão e revisar sem reconstruir os fluxos aprovados. Evidência: [docs/FILOSOFIA-E-COMPATIBILIDADE.md](FILOSOFIA-E-COMPATIBILIDADE.md), [docs/PLANO-VOO-TRANSPLANTE-ES5.md](PLANO-VOO-TRANSPLANTE-ES5.md), [src/ui/tres-colunas.js](../src/ui/tres-colunas.js), [src/ui/superfoco.js](../src/ui/superfoco.js), [src/ui/modo-leitor.js](../src/ui/modo-leitor.js), [src/ui/impressao.js](../src/ui/impressao.js), [src/ui/exportacao-editorial.js](../src/ui/exportacao-editorial.js), [src/storage/cartorio.js](../src/storage/cartorio.js), [src/ui/galeria.js](../src/ui/galeria.js), [tests/cartorio.cjs](../tests/cartorio.cjs), [tests/exportacao-editorial.cjs](../tests/exportacao-editorial.cjs), [tests/impressao-paginacao.cjs](../tests/impressao-paginacao.cjs), [tests/u01-u02-examinar-e-pasta.cjs](../tests/u01-u02-examinar-e-pasta.cjs), [tests/superfoco-papel-paginado.cjs](../tests/superfoco-papel-paginado.cjs), [tests/galeria.cjs](../tests/galeria.cjs), [tests/academia-e-integracao.cjs](../tests/academia-e-integracao.cjs). Progresso parcial: U02 DONE (02/12/2026): oficina ES5 em 3 colunas fechada com Papel Digital E-Ink Sálvia / Modo Noturno, Superfoco + Máquina mecânica + Fase 7 (Papel paginado por lauda 30×60), Modo Leitor, Cartório SHA-256, Academia (15 guias), Estante Diorama, Galeria de Dioramas (I–V em 3D) e Fases 8–9 completas (impressão e exportação .docx/.epub nos 3 escopos: folha aberta, só esta pasta e caderno inteiro). Fases 0–10 do Plano ES5 100% concluídas.

### Validação e encerramento — 1/2

- [x] **Q01 — Revisão de simplicidade e acessibilidade no código** — DONE. Revisar dependências, custo evitável, marcação semântica, foco/teclado e caminhos de falha; corrigir problemas identificáveis no código e no retorno do autor. Sem homologação de aparelhos ou teste visual obrigatório. P10. Evidência: [docs/jornada/AUDITORIA-Q01-CODIGO.md](jornada/AUDITORIA-Q01-CODIGO.md), [tests/q01-simplicidade-acessibilidade.cjs](../tests/q01-simplicidade-acessibilidade.cjs), [tests/controles-static.cjs](../tests/controles-static.cjs), [docs/jornada/estado.json](jornada/estado.json). Progresso parcial: Q01 DONE (02/12/2026): auditoria estática completa documentada em docs/jornada/AUDITORIA-Q01-CODIGO.md e travada no CI em tests/q01-simplicidade-acessibilidade.cjs (0 deps runtime, CSP connect-src none, Cofre isolado, 0 imgs sem alt, 0 tabindex>0, 12/12 dialogs com aria-modal, 0 botões sem type em forms, 0 :has(), ES5/ES2016 limpos) + correção do foco visível em #esc-new-project.
- [ ] **Q02 — Avaliação reservada e fechamento da versão** — TODO. Limiares definidos antes da avaliação; qualidade/custo medidos por recorte, lacunas aceitas, piloto e release documentados. P02/P10/P11. Evidência: [docs/jornada/PASSAGEM-DE-TRABALHO.md](jornada/PASSAGEM-DE-TRABALHO.md), [docs/PLANO-LANCAMENTO-BETA.md](PLANO-LANCAMENTO-BETA.md), [tests/backup-local.cjs](../tests/backup-local.cjs). Progresso parcial: Três pré-requisitos técnicos de última milha concluídos (.docx/.epub offline, saúde de backup/pasta local e modal Sobre/Privacidade/Cartório); faltam corpus reservado blindado e 15 dias de Beta Fechado.

**Formato fixo das entregas:** `Plano vN: X/Y DONE | entrega +Z (IDs) | próximo ID | publicação: SHA/estado | limite: pendência relevante`. A árvore resumida usa uma linha por ramo. Não somar marcos como se tivessem o mesmo custo. Ao dividir/ampliar o plano, incrementar sua versão e explicar a mudança do denominador.

<!-- PLANO-VOO:FIM -->

## 1. O que estamos construindo

Um ambiente de escrita em português brasileiro em que o autor conserva controle sobre cada palavra e pode examinar seu texto por lentes linguísticas. Cada leitura apresenta trecho literal, explicação, fonte, alternativas e limites. O objetivo abrange palavras, orações, texto e recursos expressivos, com aprofundamento acessível e sem atribuir nota de valor literário.

O editor, cadernos, exportação, autoria e armazenamento local já existem. O trabalho atual amplia os motores linguísticos e organiza sua sustentação técnica. Não reconstruir o editor inteiro a cada incremento.

O cofre linguístico deve poder ser transportado para outro projeto sem carregar interface ou dados pessoais. Reaproveitar recursos existentes quando sua origem brasileira, licença, custo e qualidade forem compatíveis. Não presumir que existe um motor pronto para todo fenômeno do plano.

## 2. Como descobrir o estado verdadeiro

| Pergunta | Fonte a consultar |
| --- | --- |
| Quais decisões devo respeitar? | Instruções atuais de Rafael e [AGENTS.md](../AGENTS.md) |
| Qual é o plano e a sequência? | Este guia e [Jornada](JORNADA-LINGUISTICA.md) |
| Qual é o estado declarado mais recente? | [estado.json](jornada/estado.json): `current`, `next`, etapas e evidências |
| O que foi implementado de fato? | Código na main atual, [manifesto de módulos](../build/modules.json) e diff dos commits |
| O que foi testado e com qual alcance? | Testes/corpus e relatório da entrega correspondente; sucesso de CI não certifica toda a língua |
| O que foi publicado? | SHA remoto + execução do GitHub Pages para esse SHA; conferir separadamente CI e deploy |
| Como ajustar a experiência visual? | Retorno de uso do autor; não exigir inspeção visual prévia para publicar |
| Como retomar uma entrega anterior? | [Modelo de passagem](jornada/PASSAGEM-DE-TRABALHO.md) e [entrega v6-25](jornada/ENTREGA-V6-25.md) |

Conversa, ZIP, screenshot e relatório antigo ajudam a reconstruir decisões, mas não substituem a main atual. A página Jornada é gerada de `estado.json`; não é uma segunda fonte independente.

### Roteiro de conferência do GitHub

Num checkout existente, execute leituras e fetch antes de editar:

```sh
git status --short
git branch --show-current
git fetch origin main
git rev-parse HEAD
git rev-parse origin/main
git log -8 --oneline origin/main
git diff --stat HEAD..origin/main
git show origin/main:docs/jornada/estado.json
```

Verifique os workflows na [página Actions](https://github.com/rfmss/escrevaral/actions), pelo SHA exato. Compare a base do último relatório com a HEAD, leia os diffs relevantes e registre o que mudou. Não use `pull`, `reset`, `clean`, force push ou descarte de arquivos como procedimento automático de retomada. Preserve alterações locais e trabalho concorrente; atualize a base sem sobrescrevê-los.

Sem shell, consulte main, commits, arquivos e Actions pelo GitHub/API. Sem acesso ao repositório, declare que o estado remoto não foi conferido e trabalhe apenas no escopo verificável. Não invente uma confirmação.

## 3. Decisões de produto já tomadas

- **Manuscrito imutável pelas análises.** Nenhuma lente ou botão de resultado pode corrigir, substituir, completar ou apagar texto. Localizar e copiar não são editar.
- **Uma lente por escolha explícita.** Abrir o painel só oferece opções. Trocar de lente cancela a anterior. Não executar varredura geral, fila automática nem reanálise enquanto o autor digita. Preparação incremental limitada nas pausas é a nova direção de A03, ainda não implementada.
- **Resultados ligados à origem.** Conferir folha, revisão e recorte. Edição, troca de folha e composição IME invalidam resultados antigos. Duas folhas com texto igual continuam sendo documentos distintos.
- **Explicar limites.** Ausência de apontamentos não aprova o texto. Ambiguidade preserva alternativas; abster-se é uma saída legítima. Não deduzir intenção, erro ou valor literário a partir de um sinal isolado.
- **Português brasileiro como alvo.** Registrar evidência da variedade dos dados/modelo; uma biblioteca multilíngue não se torna exclusivamente brasileira pelo nome do conector. Sinônimos exigem sentido e registro; UD não equivale automaticamente à análise escolar tradicional.
- **Local por padrão.** Não enviar manuscritos, livros ou dados de escrita a serviços externos silenciosamente. Hospedar um serviço ou ativar modelo remoto exige decisão específica de produto.
- **Arquitetura modular.** A index contém estrutura e referências. O HTML único é distribuição portátil gerada. Não voltar a desenvolver dentro dele.
- **Preservar experiência e dados.** Não mudar recepção, cadernos, navegação, chaves de armazenamento ou exportação por conveniência de uma tarefa linguística.
- **Execução autônoma no escopo aprovado.** Rafael autorizou implementar e publicar incrementos na main, com verificações essenciais. Não solicitar a mesma autorização de novo. Não interpretar essa autorização como permissão para novas dependências de serviço ou mudanças materiais de produto.
- **Publicar sem teste visual obrigatório.** Não criar ou manter exigência de ensaio em KitKat/iPad. Manter verificações essenciais de integridade e revisão do código; o autor orienta os ajustes visuais pelo uso. Acessibilidade continua objetivo de implementação, sem transformar uma auditoria visual em gate.
- **Coordenação vigente.** Rafael transferiu a integração e continuidade à ASTRA 2 em 28/09/2026. ASTRA 1 deve conferir a passagem e a main antes de retomar arquivos compartilhados. Avaliações antigas do Gemini permanecem histórico.

O comportamento detalhado está no [contrato de análise](jornada/CONTRATO-ANALISE.md). A versão publicada usa o painel Examinar; a apresentação final do controle/cortina Escrevaral ainda está pendente.

## 4. Quanto já avançamos

Na base conferida, há **16 lentes com escopos delimitados**. Isso não significa 16 motores gerais nem 16 áreas concluídas. Nenhum dos seis blocos linguísticos P03–P08 foi declarado integralmente concluído.

| Grupo | IDs disponíveis | Alcance atual resumido |
| --- | --- | --- |
| Convenções | `ortografia`, `acentuacao`, `pontuacao`, `crase`, `concordancia` | Listas locais, sequências mecânicas e construções gramaticais específicas; não é revisão geral |
| Morfossintaxe | `morfologia`, `sintaxe`, `relativas` | Leituras contextuais restritas, orações reconhecidas pelo léxico local e primeiro recorte de que-sujeito |
| Expressões e escolhas | `decolonial`, `expressoes`, `adverbios` | Catálogos explícitos e reflexão contextual; presença não implica intenção, clichê ou excesso |
| Texto e poesia | `repeticao`, `ritmo`, `rima`, `metrica`, `dialogo` | Contagens/padrões locais, terminações gráficas, escansão aproximada e linhas de diálogo por travessão |

A v6-25 entregou fontes separadas, build reproduzível, cofre transportável, manual de conectores e CI na main. O controlador legado do editor continua grande e a cascata CSS mantém a ordem histórica.

**Evidência conhecida:** 23 scripts essenciais no CI da v6-32; [transporte local A02 parcial publicado](jornada/ENTREGA-V6-32.md); [coordenação de instalação](jornada/ENTREGA-V6-31.md); [persistência](jornada/ENTREGA-V6-30.md); [C04 publicada](jornada/ENTREGA-V6-29.md); C02/C03 publicadas com [registro de acesso offline](jornada/ENTREGA-V6-28.md); 290 casos equivalentes entre a ordem anterior dos módulos e o cofre isolado; CI e deploy da v6-26 concluídos. O relatório da [v6-26](jornada/ENTREGA-V6-26.md) registra F05/C01 e seus limites. Os 290 casos são evidência de preservação na reorganização, não medição de cobertura do português ou avaliação reservada do modelo.

**Portparser (M00 DONE — 02/12/2026):** deliberado **fora do núcleo v1** offline ES5 pelo custo (~1,53 GB Python/LatinPipe + léxicos) frente ao piso tecnológico e ao bunker offline (`connect-src 'none'`). Snapshot seletivo com hashes e adaptador local CoNLL-U permanecem prontos e testados como plug opcional para o futuro; inferência não executada nem integrada ao produto. [Decisão e critérios completos](../packages/connectors/portparser/README.md).

### Como medir progresso sem fabricar porcentagens

A lista fechada de capacidades da primeira versão linguística ainda não foi definida. Portanto, não existe percentual global verificável. Etapas têm tamanhos diferentes; contar arquivos, testes, livros, botões ou etapas iniciadas não resolve isso.

Antes de apresentar um percentual, registrar capacidades com ID, escopo, exclusões, dependências e critérios de aceite. Fixar o denominador da versão e explicitar alterações posteriores. A métrica simples poderá ser `capacidades aceitas / capacidades previstas na versão × 100`, sem apresentá-la como porcentagem da língua ou do esforço. Se houver pesos, defini-los antes da medição.

Registrar cada capacidade em estados separados: **estudada → especificada → implementada → testada no desenvolvimento → avaliada em corpus reservado → integrada → publicada**. Não promover todos os estados porque um teste passou. Qualidade linguística, cobertura, desempenho e publicação são medidas distintas.

## 5. Plano completo por etapas

As dependências e estados abaixo reproduzem o retrato de `estado.json` na data desta edição. Para uma retomada futura, leia a versão atual desse arquivo e as evidências vinculadas a cada etapa.

| ID | Entrega e trabalho necessário | Dependências | Estado na base conferida |
| --- | --- | --- | --- |
| P00 — Preservar a base | Lentes atuais, posições, autoria e triagem limitada. Registrar a versão publicada e suas evidências. Conservar o editor, os cadernos, a exportação e o acesso manual. | Base | Publicado com limites |
| P01 — Receber e estudar os livros | Construir uma biblioteca de referências verificáveis. Catalogar obra, edição, autor, variedade linguística e estrutura. Conferir OCR, páginas impressas e páginas do arquivo. Ler por capítulos e registrar conceitos, exemplos, exceções e divergências. Cunha e Cintra é o guia principal. Demais obras são apoios por demanda; leitura integral ainda não concluída. | P00 | Em estudo inicial |
| P02 — Criar o corpus de avaliação | Separar exemplos de aprendizado de exemplos de avaliação. Anotar positivos, negativos, ambiguidades e casos fora da cobertura. Revisar discordâncias e guardar textos de avaliação que não orientem as regras. Usar exemplos próprios ou autorizados; jamais colher silenciosamente manuscritos reais. | P01 | Corpus de desenvolvimento e avaliação externa com divergências; nova avaliação reservada pendente |
| P03 — Consolidar o dicionário PTBR | Dar às palavras inventário, flexões e possibilidades coerentes. Aproveitar seletivamente os dados já auditados. Revisar sinônimos por sentido e registro; revisar flexões e homógrafos. Carregar dados maiores sob demanda, com índices e sem polyfills globais. | P01, P02 | Inventário sintático separado; dicionário geral parcial |
| P04 — Reconhecer classes no contexto | Ir das classes possíveis à leitura sustentada pela frase. Cobrir as dez classes e suas locuções. Distinguir flexão, classe e função sintática. Começar por a, o, que, se, como, canto e palavras com múltiplas leituras. | P02, P03 | Incremento contextual publicado; avaliação reservada pendente |
| P05 — Construir as relações da oração | Reconhecer núcleos, dependências e fronteiras. Segmentar períodos e orações com posições no original. Tratar locuções verbais, elipse, sujeito não expresso, coordenação e encaixamento. Separar hipóteses de análise das relações confirmadas. | P04 | Relações e locuções publicadas; padrões de regência separados no incremento v6-24 |
| P06 — Entregar orações subordinadas | Permitir escolher a lente e ler os trechos na própria aba. Cobrir substantivas, adjetivas, adverbiais e formas reduzidas. Mostrar relação com a oração ou termo de referência. Representar orações encaixadas e casos de classificação controversa. | P05 | Primeiro recorte de relativas publicado; alcance geral pendente |
| P07 — Conferir convenções de escrita | Explicar ocorrências de ortografia e gramática dentro de critérios explícitos. Ampliar ortografia, acentuação, hífen e uso de maiúsculas. Ampliar concordância, regência, crase, pronomes e pontuação. Distinguir variedade, registro, opção estilística e infração de regra aplicável. | P04, P05 | Parcial |
| P08 — Ler o texto e seus efeitos | Observar relações além de uma palavra isolada. Coesão, referência, conectores, progressão temática e ambiguidades. Repetição, expressões, figuras, ritmo, rima e métrica com escopo próprio. Adaptar explicações a gêneros e finalidades sem pontuar valor literário. | P05, P06 | Parcial |
| P09 — Construir a cortina Escrevaral | Uma entrada simples para estudar o próprio texto. Escrevaral desligado: área recolhida e nenhum exame ativo. Ligado: mostra opções sem executar análises. Uma única lente por vez, escolhida explicitamente pelo escritor. Trocar de lente cancela a anterior; não existe varredura geral, fila automática de lentes ou reanálise ao digitar. | P00 | Leitura anotada publicada; apresentação final em evolução pelo retorno do autor |
| P10 — Integrar e comprovar cada módulo | Transformar conhecimento em comportamento confiável no produto. Integrar primeiro um lote restrito de P04 e depois de P06, sem esperar todo o mapa. Verificar lógica de cancelamento, IME, versões, armazenamento e montagem offline/portátil; revisar APIs e custo sem exigir teste visual ou em aparelhos. Medir qualidade e custo por lente; conservar regressões e preparar reversão. | P02, P09 | Verificações essenciais; revisão do código e avaliação linguística |
| P11 — Pilotar, publicar e manter | Entregar versões úteis e manter a confiança ao longo do tempo. Observar usuários com diferentes experiências, gêneros e recursos de acesso. Publicar lotes aprovados na main conforme autorização vigente. Registrar SHA, evidências, limitações, decisão de publicação e retorno de uso. | P10 | Contínuo |

P00 e P09 dão sustentação ao produto; P01–P02 alimentam evidências; P03–P08 constroem capacidade linguística; P10 comprova cada incremento; P11 publica e acompanha. Não é necessário terminar toda a gramática para integrar um recorte útil.

## 6. Abrangência linguística prevista

O mapa inclui as áreas abaixo. Elas descrevem o destino; não são alegações de cobertura atual. Morfossintaxe cruza morfologia e sintaxe e não deve ser contada duas vezes no progresso. Fonética acústica exigiria entrada de áudio e uma definição própria; não está entregue pelo editor textual. Pragmática, coerência e discurso permanecem objetivos amplos sem motor geral validado.

| Área | Escopo planejado |
| --- | --- |
| Escrita e sons | Fonemas e grafemas; dígrafos; encontros vocálicos e consonantais; sílaba e tonicidade; ortografia; acentuação; hífen; maiúsculas; abreviações; convenções gráficas. |
| Palavras e formação | Morfemas; radical e afixos; derivação e composição; famílias; flexão nominal; flexão verbal; homógrafos; locuções; neologismos; limites do léxico. |
| Dez classes | Substantivo; artigo; adjetivo; numeral; pronome; verbo; advérbio; preposição; conjunção; interjeição. Registrar outras taxonomias das obras sem misturá-las silenciosamente. |
| Sistema verbal | Pessoa, número, tempo, modo e aspecto; vozes; formas nominais; auxiliares e locuções; verbos impessoais; valores contextuais e correlação temporal. |
| Oração e período | Frase, oração e período; constituintes e núcleos; sujeito e predicado; objetos e complementos; adjuntos; aposto e vocativo; predicativos; elipse; ordem; coordenação. |
| Subordinação substantiva | Subjetiva; objetiva direta; objetiva indireta; completiva nominal; predicativa; apositiva. Vínculos e critérios dependem da abordagem explicitada. |
| Subordinação adjetiva | Restritiva e explicativa; pronomes relativos; antecedente; relativas sem antecedente expresso; encaixamento; efeito da pontuação. |
| Subordinação adverbial | Causal; comparativa; concessiva; condicional; conformativa; consecutiva; final; proporcional; temporal. Conectivo isolado não determina a classificação. |
| Formas reduzidas | Infinitivo, gerúndio e particípio; sujeito e controle; relações sem conectivo; ambiguidades de vínculo; distinção de locuções verbais e usos adjetivais. |
| Relações normativas | Concordância nominal e verbal; regência nominal e verbal; crase; colocação pronominal; pontuação; paralelismo; adequação de registro. |
| Sentido e texto | Polissemia; sinonímia por sentido; antonímia; ambiguidade; pressupostos e inferências; referência; coesão; coerência; progressão; discurso direto, indireto e indireto livre. |
| Estilo, gêneros e variação | Figuras; imagens; repetição; ritmo; rima e métrica; gêneros escolares, profissionais e literários; oralidade; variedades brasileiras e lusófonas; registro e intenção declarada pelo autor. |

## 7. Sequência de execução na retomada

Primeiro conferir a main e a árvore atual. A direção vigente de 29/09 prioriza **motores úteis no editor**, sob coordenação A2. M01a entrega a primeira consulta lexical delimitada; flexões e lemas reais foram integrados no incremento v6-34. M02-candidatos-1/v6-35 ligou esses candidatos à lente contextual. Próximo: grupos nominais curtos com artigo, nome e adjetivo, preservando alternativas e lacunas. Não recomeçar pesquisa/infraestrutura já concluídas.

A02 (catálogo em arquivo, instalação sequencial e interface) e A03 seguem no plano, mas deixam de bloquear recortes pequenos incorporados ao portátil. M00 permanece avaliação isolada, sem modelo pesado obrigatório. P03–P08 podem avançar por unidades úteis. Licença, preservação do manuscrito e limites continuam essenciais; auditoria ampla está em Q01/Q02.

Para terminar em um horizonte controlável: trabalhar uma entrega delimitada por vez; explicitar exclusões; definir critérios e recortes antes de codificar; não reabrir marcos DONE por preferência estética. Se um marco exigir mais de uma entrega, subdividi-lo com IDs estáveis e atualizar a versão do plano. Não prometer data global enquanto recortes e capacidade de execução estiverem indefinidos.

Q01 revisa código e acessibilidade; Q02 mantém a avaliação linguística reservada. Nenhum deles exige aparelhos ou teste visual. Publicar com integridade conferida e ajustar pelo retorno do autor, sem anunciar compatibilidade universal certificada.

## 8. Onde alterar e como verificar

| Responsabilidade | Arquivos de entrada |
| --- | --- |
| Marcações e inicialização | `src/index.template.html`, `src/app/` |
| Integração, revisão e seleção | `src/editor/contrato-analise.js`, `src/editor/controlador.js` |
| Interface e dados do autor | `src/ui/`, `src/storage/` |
| Cofre puro e API | `packages/cofre/`, [manual do cofre](../packages/cofre/README.md) |
| Dados e módulos PT-BR existentes | `resources/pt-BR/local/`, `ptbr/` |
| Conectores e avaliação externa | `packages/connectors/`, [manual dos conectores](CONECTORES.md) |
| Ordem, versão e montagem | `build/modules.json`, `build/release.json`, `scripts/build.cjs` |
| Corpus e evidências | `ptbr/corpus/`, `tests/`, `docs/jornada/`, relatórios por incremento |
| Fluxo completo da arquitetura | [ARQUITETURA.md](ARQUITETURA.md) |

O cofre puro não conhece DOM, localStorage ou cadernos. Sua API é síncrona; cancelamento de trabalho pesado requer projeto de Worker/processo e conferência de respostas antigas no consumidor. Não prometer esse mecanismo como já integrado.

Não editar manualmente `index.html`, `escrevaral.html`, `service-worker.js` ou `assets/`. `npm run build` gera site modular, HTML portátil e pacote independente das mesmas fontes. A publicação atual usa a raiz da main; os arquivos gerados ficam versionados por essa razão.

```sh
npm ci --ignore-scripts
npm run build:check
# Após alterar fontes:
npm run build
# Executar verificações relacionadas ao risco; suíte essencial disponível:
npm test
# Para desenvolver localmente, após a montagem:
npm start
```

Os testes de navegador existentes ficam como ferramentas opcionais e históricas; não executá-los por rotina nem usá-los como bloqueio de entrega. Alteração exclusivamente documental exige conferir conteúdo, referências e arquivos gerados pertinentes; não exige reexecutar toda a auditoria.

## 9. Como usar livros e recursos externos

Cunha e Cintra é a referência principal acordada; Bechara e demais obras apoiam unidades delimitadas. O mapa menciona 17 livros recebidos; receber/catalogar não significa ler integralmente. Os oito primeiros têm rastreabilidade inicial em [fontes.json](jornada/fontes.json). Consulte o [procedimento de estudo](jornada/COMO-ESTUDAR.md), a unidade estudada e suas páginas reais.

Não depender de anexos desta conversa para retomar: o conhecimento operacional deve estar nas sínteses próprias, regras, corpus, código e evidências versionadas. Se uma obra necessária não estiver acessível, registrar isso; não inventar citação ou leitura. Não publicar os PDFs recebidos por conveniência.

Para motores prontos, conferir origem dos dados/modelo brasileiro, commit, licença de código/pesos/dados separadamente, tamanho e custo. Guardar atribuições e hashes. Um snapshot não é instalação; instalação não é inferência; inferência não é validação; validação técnica não é integração de produto. Não atribuir ao português regras derivadas de ensaios sobre o inglês sem exame do contexto.

## 10. O que atualizar ao terminar uma contribuição

1. Identificar etapa e capacidade alteradas, base remota, arquivos e efeitos reais no produto.
2. Registrar fontes consultadas, verificações executadas, resultados e limites no formato de [passagem de trabalho](jornada/PASSAGEM-DE-TRABALHO.md).
3. Atualizar `estado.json` se o estado ou fila mudou, incluindo `current`, `next`, evidências e campos de decisão que ficaram obsoletos. Manter separado o que está implementado, testado e publicado.
4. Rodar `python3 ferramentas/gerar-jornada.py` para regenerar Jornada Markdown e página; não editar essas cópias à mão. Atualizar este guia se mudarem decisões, escopo, marcos ou ordem de retomada.
5. Conferir diff e concorrência na main; publicar dentro da autorização vigente, sem force push ou perda de trabalho alheio.
6. Confirmar SHA remoto, CI e deploy separadamente. Registrar URLs, falhas ou pendências. Nunca marcar publicado apenas porque há um commit local.
7. Deixar uma próxima tarefa concreta com dependência e critério de aceite. O próximo colaborador deve conseguir retomá-la sem pedir a Rafael que reconte a conversa.

### Instrução curta para passar a outra IA

> Leia `AGENTS.md` e `docs/PLANO-MESTRE.md` em `rfmss/escrevaral`. Confira a HEAD atual da main, `docs/jornada/estado.json`, os commits posteriores à base documentada e as execuções de CI/deploy. Diga o que está implementado, o que está validado e o que falta antes de escolher a próxima tarefa. Preserve o manuscrito, uma lente por escolha e as decisões de publicação existentes. Continue pelo código e pelas evidências atuais, sem tratar documentos históricos como estado presente.
