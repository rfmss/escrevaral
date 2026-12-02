# Estilo e poesia — primeira versão (M07 · P08)

02/12/2026 · M07 / P08 · Escrevaral v1 offline ES5.

## 1. Propósito e contrato

Este documento fixa o alcance, os algoritmos reais e os limites explícitos das lentes de estilo e poesia da primeira versão do Escrevaral: **`repeticao`**, **`expressoes`**, **`ritmo`**, **`metrica`** e **`rima`** (no Cofre síncrono), bem como os instrumentos interativos da Oficina apoiados no mesmo motor (**`versoCore`**, **Soneto Ao Vivo** e **Oficina de Canção**).

Princípios invariantes em todos os módulos:
- **Manuscrito imutável:** nenhuma lente ou leitura altera, corrige, substitui ou pontua o texto do autor.
- **Descrição sem julgamento estético:** repetição, frase longa, frase cadenciada, rima toante ou verso fora do metro clássico podem ser escolhas literárias deliberadas; o sistema descreve padrões observáveis e convida à leitura em voz alta.
- **Posições UTF-16 exatas no original:** todos os achados referem-se a índices `[start, end)` literais no manuscrito (incluindo composição NFD e pontuação adjacente).
- **Transparência sobre aproximações:** métrica e rima operam sobre grafia + regras ortográficas + tabela curada (sem transcrição fonética nem áudio), emitindo `confidence: 'baixa'` e intervalos em vez de certezas artificiais.

---

## 2. Fontes, módulos e dados

| Frente | Módulos de código | Dados locais |
| --- | --- | --- |
| Repetição | `ptbr/repeticao.js`, `ptbr/regras-locais.js` | `resources/pt-BR/local/maturacao.js` (`stopwords`, `repeatWindow: 40`, `repeatMinimum: 3`) |
| Expressões | `ptbr/expressoes.js`, `ptbr/regras-locais.js` | `resources/pt-BR/local/expressoes.js` (1.447 entradas + 1 inclusão local `de vez em quando` = **1.448 entradas**) |
| Ritmo | `packages/cofre/src/lentes/ritmo.js` | `packages/cofre/src/leitura.js` (`sentences`, `tokens`) + `maturacao.js` |
| Métrica e rima | `packages/cofre/src/lentes/poesia.js` | `resources/pt-BR/local/poesia.js` (58 leituras curadas, 19 grupos inseparáveis, 10 ditongos gráficos, 12 nomes de metro) |
| Oficina de verso | `src/ui/verso-core.js`, `src/ui/soneto.js`, `src/ui/musica.js` | `resources/pt-BR/portilexicon/flexoes.js` (índice local de rimas consoantes e toantes) |

Todos os arquivos acima usam ES5 estrito, sem rede e sem dependências externas.

---

## 3. Algoritmos implementados e limites por capacidade

### 3.1 Repetição (`repeticao`)
- **Algoritmo:** varre os tokens fora de regiões protegidas (`E.protectedText`) com janela deslizante de **40 tokens** dentro do mesmo parágrafo:
  - `PTBR-REP-002` (*adjacente*): mesma palavra em duas posições contíguas separadas apenas por espaço/tabulação (inclui palavras funcionais de `>= 2` caracteres).
  - `PTBR-REP-003` (*retorno `X que X`*): mesma palavra (`>= 4` chars, fora de stopwords) antes e depois de `que` sem pontuação intermediária.
  - `PTBR-REP-001` (*próxima*): **3 ocorrências** da mesma forma (`>= 4` chars, fora de stopwords) na janela de 40 palavras.
- **Proteções e limites:**
  - Ignora caixa e compõe diacríticos NFD equivalentes, **sem** remover acentos (*sabia* ≠ *sabiá*) nem lematizar/reunir flexões (*canta* ≠ *cantava*).
  - Quebras de parágrafo (`\n\n`) e regiões protegidas (aspas, código) reiniciam a janela.
  - Emite no máximo um apontamento por forma a cada 40 tokens.
  - `confidence: 'alta'` refere-se estritamente à contagem lexical, jamais a erro estilístico.

### 3.2 Expressões (`expressoes`)
- **Algoritmo:** indexa as **1.448 entradas** do catálogo local em uma árvore de prefixos (Trie) por tokens contíguos (até 16 tokens), escolhendo sempre a correspondência mais longa (`longest match`) separada apenas por espaço/tabulação.
  - `PTBR-EST-001` (952 entradas) e `PTBR-EST-003` (1 entrada local: *de vez em quando*): expressões recorrentes do repertório compartilhado.
  - `PTBR-EST-002` (495 entradas): aproximações de sentidos para observação contextual.
- **Proteções e limites:**
  - Preserva diacríticos e offsets literais; aspas, código, endereços, pontuação e quebras de linha interrompem a sequência.
  - Não classifica a passagem como "clichê" ou "pleonasmo proibido" nem inventa substituição automática.
  - Limitada ao catálogo explícito versionado; não detecta paráfrases livres nem metáforas originais.

### 3.3 Ritmo (`ritmo`)
- **Algoritmo:** segmenta o texto via `E.reading.sentences(text)`, mantendo apenas frases fechadas por pontuação final e inteiramente fora de regiões protegidas. Exige pelo menos **3 frases válidas**.
  - `PTBR-RIT-001` (*panorama*): conta frases, palavras, mínimo, máximo, média e desvio-padrão populacional (`sqrt(E[X²] - E[X]²)`).
  - `PTBR-RIT-002` (*frase extensa*): localiza cada frase fechada com **`>= 35` palavras**.
  - `PTBR-RIT-003` (*cadência muito parecida*): localiza sequências contíguas de **`>= 3` frases** (cada uma com `>= 4` palavras) cuja diferença entre a mais curta e a mais longa na corrida seja **`<= 2` palavras**.
- **Limites:**
  - Não mede ritmo prosódico, acentuação frasal, pausas por vírgula/ponto e vírgula nem musicalidade oral.
  - Frases sem pontuação final, citações e abreviações não catalogadas alteram ou ficam fora da contagem.
  - Os limiares (`>= 35` palavras; corrida de `>= 3` com variação `<= 2`) são operacionais e descritivos.

### 3.4 Escansão e Métrica (`metrica` + `E.poetry` + `versoCore`)
- **Divisão silábica (`E.poetry.syllables`):**
  1. Compõe NFD → NFC e exige palavra puramente alfabética PT-BR de até 60 caracteres; palavras fora do recorte (números, hífens, abreviações, siglas) devolvem `null`.
  2. Consulta primeiro a tabela curada `poetryData.readings` (**58 palavras** com hiatos/ditongos delicados como *poesia*, *silêncio*, *água*, *lua*, *país*, *saudade*, *ideia*, *coração*, *quieto*).
  3. Fora da tabela: identifica núcleos vocálicos (tratando `u` mudo em `qu+V` e `gu+[e,i]`), funde os **10 ditongos gráficos** (`ai, ei, oi, ui, au, eu, ou, ãe, ão, õe`) em núcleo único e posiciona cortes silábicos respeitando os **19 grupos consonantais inseparáveis** (`br, cr, dr, fr, gr, pr, tr, vr, bl, cl, fl, gl, pl, tl, ch, lh, nh, qu, gu`).
- **Tonicidade (`E.poetry.wordReading`):**
  1. Se houver acento gráfico (`á, é, í, ó, ú, â, ê, ô`), marca essa sílaba como tônica.
  2. Caso contrário: palavras com `>= 2` sílabas terminadas em `[aeo]s?`, `am`, `em`, `ens` (exceto nasais finais `ão/ãos/ãe/ães/õe/ões/ã/ãs`) recebem tonicidade **paroxítona** (`n - 2`); as demais recebem tonicidade **oxítona** (`n - 1`).
- **Contagem poética (`E.poetry.scan`):**
  - Soma as sílabas gráficas de todas as palavras da linha (`raw`) e descarta as sílabas **pós-tônicas da última palavra** (`max = raw - (last.syllables.length - last.tonic - 1)`), conforme a tradição de versificação em português.
  - Conta encontros vocálicos entre palavras contíguas separadas por espaço/tabulação (incluindo `h` inicial seguido de vogal) como `possibleFusions`, produzindo o intervalo `[min, max]` com `min = Math.max(1, max - possibleFusions)`.
  - Atribui nome tradicional (`monossílabo` a `alexandrino`, 1 a 12) apenas quando `min === max`.
  - Se qualquer palavra da linha sair do recorte (ex.: hífen, número) ou a linha exceder 2.000 caracteres, a lente `metrica` **abstém-se explicitamente** (`PTBR-MET-002`, `confidence: 'insuficiente'`).
- **Partitura interativa (`versoCore.buildSyllableCells`):**
  - Materializa células numeradas `1..N`, separa pós-tônicas finais em bloco à parte e permite ao poeta ligar/desligar cada sinalefa individualmente (`elisionOverrides`), além de sinalizar apoios clássicos (heroico `6, 10`; sáfico `4, 8, 10`; alexandrino `6, 12`).
- **Limites e aproximações conhecidas (obrigatório declarar):**
  - **Sem transcrição fonética:** a divisão é ortográfica com tabela curada. Palavras fora das 58 exceções que contenham hiatos gráficos coincidentes com ditongos (ex.: *rainha*, *moinho*, *juiz* sem acento) ou ditongos crescentes finais não listados podem divergir em ±1 sílaba.
  - **Sinérese, diérese, ectlipse e cesura oral:** a fala e a recitação podem fundir ou separar vogais internas/externas de modo diverso do intervalo `[min, max]`.
  - **Monossílabos átonos vs tônicos:** a heurística de tonicidade trata monossílabos como índice `0`; em `versoCore`, uma lista fechada (`e, o, a, ou, ao, que, de, se, me, te, lhe, no, na`) pode elidir antes de vogal.
  - **Palavras com hífen ou números:** geram abstenção (`PTBR-MET-002`) na lente `metrica` em vez de chutar uma contagem.

### 3.5 Rima (`rima` + `versoCore` + Soneto Ao Vivo + Oficina de Canção)
- **Algoritmo:**
  - Extrai de `wordReading` a cauda gráfica a partir da vogal tônica estimada (`rhyme`, para rima **consoante** `PTBR-RIM-001`) e o esqueleto vocálico normalizado preservando nasalidade `ã/õ` (`assonance`, para rima **toante/assonante** `PTBR-RIM-002`, exigindo `>= 2` vogais na cauda).
  - Na lente `rima`, compara a última palavra de cada verso com a primeira ocorrência prévia da mesma terminação (consoante tem precedência sobre toante).
  - Em `versoCore.findRhymes`, indexa sob demanda o léxico `portiLexicon` separando candidatas `consonant` e `assonant`.
  - Em `sonnetCore`, verifica famílias de rima por esquema (7 formas: Italiano, Inglês/Shakespeariano, Spenseriano, Livre etc.) distinguindo `consonant`, `assonant` e `open`.
  - Em `songCore`, separa seções (`[Refrão]`, `[Estrofe]`, `[Ponte]`, etc.), ignora linhas de cifra e acordes inline `[Am7]` ao contar sílabas cantadas, transpõe cifras em 12 semitons sem tocar na letra e localiza rimas internas por estrofe.
- **Limites e aproximações conhecidas:**
  - **Timbre aberto vs fechado sem acento gráfico:** pares como *sede* (`é`/`ê`), *olho* (`ó`/`ô`), *novo* (`ô`)/ *povo* (`ô`) vs *nova* (`ó`) não são distinguidos foneticamente quando não há acento gráfico; por isso a lente emite `confidence: 'baixa'`.
  - **Equivalências gráficas/fonéticas não unificadas:** grafias distintas com som igual (ex.: *paz* / *traz* vs *mas*; *beleza* / *mesa*; *chão* / *não* OK, mas *chama* / *cama* OK enquanto *texto* / *sexto* difere em `x`/`s` se caírem na cauda) são comparadas literalmente pela grafia da cauda, podendo gerar falso negativo em homofonia gráfica distinta.
  - **Rima rica vs pobre e rimas de mesma palavra:** não atribui juízo de valor; a repetição da mesma palavra final é descrita como ocorrência literal, não como defeito.

---

## 4. Validação dirigida (evidência de encerramento de M07)

- **Suíte dedicada:** `tests/estilo-poesia-m07.cjs` (executada em `npm test`), validando sobre os motores reais:
  1. **Repetição:** adjacente (`002`), retorno `X que X` (`003`), janela de 40 palavras (`001`), proteção de aspas/parágrafo, preservação de acentos (`sabia` ≠ `sabiá`) e posições UTF-16/NFD.
  2. **Expressões:** correspondência mais longa (Trie), preservação de diacríticos, inclusão local (`de vez em quando`), bloqueio por pontuação/aspas/quebra de linha e catálogo completo (1.448 entradas).
  3. **Ritmo:** abstenção com `< 3` frases, panorama (`001`), frase extensa `>= 35` palavras (`002`), sequência de extensão parecida (`003`), exclusão de frases abertas e citações.
  4. **Métrica:** tabela curada (hiatos/ditongos), decassílabos clássicos (heroico e sáfico), alexandrino, redondilhas (5 e 7), oxítona/paroxítona/proparoxítona (descarte de pós-tônicas), intervalo de sinalefas com `h` inicial, abstenção explícita (`PTBR-MET-002`) para palavra com hífen ou número.
  5. **Rima:** rima consoante (`PTBR-RIM-001`), rima toante (`PTBR-RIM-002`), precedência consoante > toante, relação `related` com offsets literais, e documentação verificada dos limites de grafia (`beleza`/`mesa`).
  6. **Oficina (`versoCore`, `sonnetCore`, `songCore`):** partitura silábica com alternância manual de sinalefa (`elisionOverrides`), apoios heroico/sáfico/alexandrino, Soneto italiano/shakespeariano com consoante + toante + aberto, Oficina de Canção com cifras inline ignoradas na contagem, transposição em semitons preservando letra e rimas internas.
  7. **Invariante global:** zero mutação do manuscrito em todas as lentes.
- **Suítes complementares já existentes:** `tests/ptbr-lentes.cjs`, `tests/pack-linguagem-fase1.cjs`, `tests/modelos-e-soneto.cjs`, `tests/pack-exemplos-humanos.cjs`.

---

## 5. Fora do escopo de M07 (pós-v1 ou outros marcos)

- Dicionário fonético completo (IPA/sampa) para timbre aberto/fechado e equivalências ortográficas (`s`/`z`/`x`/`ss`/`ç`) em rima.
- Coesão textual, progressão temática, cadeias referenciais e figuras de linguagem semânticas (`M06` / P08).
- Avaliação em corpus literário reservado blindado e feedback de poetas/revisores no campo (`Q02` / Beta Fechado).
