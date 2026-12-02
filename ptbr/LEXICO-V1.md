# Léxico e flexões — escopo oficial da primeira versão (M01 · P03)

02/12/2026 · M01 / P03 · Escrevaral v1 offline ES5.

## 1. Propósito e contrato

Este documento fecha o escopo oficial do inventário lexical e de flexões da primeira versão do Escrevaral (`M01`), consolidando as três camadas locais integradas, suas fontes/licenças, os limites de memória e consulta, e as lacunas explicitamente aceitas na v1.

Princípios invariantes:
- **Consulta 100% local e offline:** nenhuma palavra pesquisada sai do aparelho do autor (`connect-src 'none'`).
- **Ausência não é erro ortográfico:** quando uma palavra não consta no recorte (`state: 'uncovered'`), o aplicativo declara explicitamente o limite do acervo — jamais sugere que a palavra esteja incorreta.
- **Sem geração artificial de flexões nem tradução automática:** todas as formas, lemas, definições e sinônimos provêm de snapshots versionados, com SHA-256 conferido e seleção brasileira explícita.
- **Separação entre léxico e contexto:** a consulta lexical lista possibilidades da palavra isolada (preservando homógrafos e múltiplas classes); a desambiguação na frase cabe às lentes contextuais (`M02`, `M03`) com abstenção segura.
- **Manuscrito imutável nas consultas:** abrir definições, ver flexões ou consultar sinônimos não altera o texto sem ação explícita do escritor (e no Cartão de Sinônimos há *Desfazer troca* imediato na instância aberta).

---

## 2. Arquitetura em três camadas (v1 fechada)

| Camada | Recurso e versão | Cobertura verificada | Disponibilidade | Fontes e licenças |
| --- | --- | --- | --- | --- |
| **1. Sentidos base no Cofre** | `resources/pt-BR/own-pt/lexico.js` (`ORIGEM.json`) | **179 lemas**, 1.090 synsets, 255 com definição em PT | Site, PWA e portátil `escrevaral.html` (síncrono) | OpenWordNet-PT (commit `264016d5`, **CC BY 4.0**) |
| **2. Flexões e traços no Cofre** | `resources/pt-BR/portilexicon/flexoes.js` (`ORIGEM.json`, recorte 12) | **230 sementes**, **3.220 formas**, **5.683 leituras**, 517 lemas c/ homógrafos nas 12 classes UD | Site, PWA e portátil `escrevaral.html` (síncrono) | PortiLexicon-UD (commit `315e063d`, **MIT / CC BY**; atribuição POeTiSA/ICMC-USP) |
| **3. Acervo offline sob demanda (`P01`)** | `resources/pt-BR/lexico-ptbr/` (`manifesto.json`, `ptbr-20261106-3`) | **64 blocos** (10,61 MB), **92.148 chaves**, **7.661 lemas com sentidos** (9.647 definições + 4.781 associações de sinônimos), **85.105 chaves com flexões** (86.070 vínculos → lema) | Site e PWA offline via Service Worker (sob demanda); fallback automático para Camada 1 no portátil | Wikcionário/Kaikki (**CC BY-SA 4.0 / GFDL**), OpenWordNet-PT (**CC BY 4.0**), 4 complementos editoriais Escrevaral (**CC BY 4.0**) |

### Regras de custo e memória (piso tecnológico)
- **Camadas 1 e 2 (Cofre):** ~259 KB somados, parse sob demanda por chave consultada (`JSON.parse` pontual), teto de 8 lemas / 24 sentidos por consulta em `E.lookupLexeme`, 32 leituras em `E.lookupMorphology`, entradas limitadas a 64 caracteres alfabéticos PT-BR.
- **Camada 3 (`src/storage/lexico-p01.js`):** particionada em 64 buckets (`00.js`–`3f.js`, ~160–190 KB por arquivo), hash determinístico `bucketFor(word)`, cache LRU de **no máximo 4 blocos residentes** (`MAX_CACHE = 4`), fila de aquecimento para lentes limitada a **160 palavras por lote** (4 buckets por vez) e cache de sessão `sessionPos` limitado a **256 palavras** com limpeza explícita ao trocar de folha (`clearSession()`).

---

## 3. Integrações ativas na v1

1. **Cartão de Sinônimos e Definições (`src/ui/cartao-sinonimos.js`):** consulta `P01` com resolução flexão → lema (até 6 lemas por forma), preservação de caixa (`matchCase`), botão *Desfazer troca*, aba de fontes/licenças e fallback automático para `E.lookupLexeme` (Camada 1) quando o bloco externo está indisponível.
2. **Ponte P01 → Morfologia e Sintaxe (`src/storage/lexico-p01.js` + `ptbr/morfologia-contextual.js` + `ptbr/relacoes-sintaticas.js`):** `warmWords` aquece palavras literárias ausentes do recorte compacto PortiLexicon antes da análise, reduzindo palavras `desconhecido` sem carregar o acervo inteiro na memória.
3. **Consulta lexical no Cofre (`packages/cofre/src/consulta-lexical.js` + `consulta-morfologica.js`):** une consulta direta OWN-PT + flexões PortiLexicon no núcleo transportável sem DOM nem rede.
4. **Rimas na Oficina (`src/ui/verso-core.js`):** indexa `portiLexicon` sob demanda para busca de rimas consoantes e toantes.

---

## 4. Auditoria de cobertura e lacunas conhecidas (aceitas na v1)

Em auditoria direta sobre os 64 blocos de `P01` + Camadas 1 e 2 (02/12/2026), ficam registradas as seguintes lacunas reais e o comportamento garantido para cada caso:

1. **Palavras funcionais no P01 (`por`, `porém`, `enquanto`, `porque`, artigos e conjunções):**
   - O P01 foca majoritariamente classes abertas (verbos: 86.438 vínculos; substantivos: 9.865; adjetivos: 3.876), contendo poucas palavras funcionais (`ADP: 15`, `CCONJ: 12`, `DET: 1`).
   - **Cobertura efetiva na v1:** funcionais nucleares (`de`, `que`, `se`, artigos, pronomes) são atendidos no **PortiLexicon recorte 12**; preposições/conjunções adicionais (`por`, `para`, `com`, `mas`, `porque`, `enquanto`) são atendidas pelo **inventário contextual** (`ptbr/morfologia-contextual.js`); conectivos fora dessas listas (ex.: `porém`) ficam como lacuna conhecida para `M06`/pós-v1.
2. **Flexões nominais/adjetivais plurais fora dos 7.661 verbetes:**
   - Exemplos verificados ausentes no P01: `mulheres`, `cidadão`/`cidadãos`, `difíceis`, `felizes` (enquanto formas como `casa/casas`, `coração/corações`, `pássaro/pássaros`, `saudade/saudades`, `país/países`, `homem/homens`, `fácil/fáceis` e a conjugação verbal regular/irregular — ex.: `escrevi`, `fizemos`, `soube`, `trouxe`, `coube`, `pus`, `tínhamos` — estão cobertas).
   - **Comportamento garantido:** retorna `state: 'uncovered'` sem erro, sem chute morfológico por sufixo e sem falso alarme ortográfico.
3. **Acentuação e pares mínimos (Acordo Ortográfico vigente):**
   - A normalização `canonical()` compõe NFD → NFC e reduz caixa **preservando todos os diacríticos**: `sabia` ≠ `sabiá`, `pode` ≠ `pôde`, `por` ≠ `pôr`, `porque` ≠ `porquê`.
   - Formas pré-Acordo Ortográfico abolidas (ex.: `pára`) não constam como entradas canônicas no P01.
4. **Sentidos exclusivos de outras variedades lusófonas:**
   - Conforme `resources/pt-BR/lexico-ptbr/FONTES.md`, foram retidos sentidos marcados para o Brasil e sentidos compartilhados revisados (`5.242` comuns + `4.405` Brasil; `133.959` sentidos retidos/excluídos por não aprovação explícita).
5. **Formas excluídas da fonte PortiLexicon-UD (`ORIGEM.json`):**
   - Três entradas com pontuação anômala na origem (`tinhas:`, `vens:`, `vinhas:`) permanecem excluídas do recorte compilado.

---

## 5. Validação dirigida (evidência de encerramento de M01)

- **Suíte dedicada:** `tests/lexico-v1-m01.cjs` (executada em `npm test`), verificando:
  1. Integridade criptográfica (`sha256` e `bytes`) de **todos os 64 blocos** do `manifesto.json` do P01 e dos artefatos compilados de `own-pt/ORIGEM.json` e `portilexicon/ORIGEM.json`.
  2. Cobertura combinada das 3 camadas (conjugação irregular/regular, acentuação e pares mínimos `sabia`/`sabiá`, `pode`/`pôde`, `por`/`pôr`, NFD equivalência, resolução flexão → lema, homógrafos preservados).
  3. Comportamento seguro em lacunas conhecidas (`state: 'uncovered'` sem erro para formas fora do recorte e pré-AO `pára`; `state: 'invalid'` para entradas vazias, com espaço, números ou > 64 chars).
  4. Limites de orçamento e fallback: LRU de 4 blocos no P01, `sessionPos` com `clearSession()`, fallback automático para `E.lookupLexeme` (OWN-PT) quando o loader falha (simulação do portátil offline).
- **Suítes complementares já existentes:** `tests/lexico-own-pt.cjs`, `tests/portilexicon.cjs`, `tests/bunker-lexico-p01.cjs`, `tests/cartao-sinonimos-p01.cjs`.

---

## 6. Fora do escopo de M01 (pós-v1 ou outros marcos)

- Expansão massiva para dicionário enciclopédico completo de centenas de MB via instalação persistente IndexedDB (`A02`).
- Avaliação lexical em corpus literário reservado e retorno de campo sobre lacunas percebidas por escritores/revisores (`Q02` / Beta Fechado).
