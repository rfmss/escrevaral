# Relações da oração — consolidação da primeira versão (M03 · P05)

02/12/2026 · M03 / P05 · Escrevaral v1 offline ES5.

## 1. Propósito e contrato

Este documento consolida o escopo fechado de **Relações da oração (`sintaxe`)** na primeira versão do Escrevaral (`M03`), reunindo construções, núcleos, locuções verbais, exclusões obrigatórias e os resultados medidos sobre o corpus fechado de consolidação (`ptbr/corpus/m03-consolidacao.json`).

Invariantes obrigatórios:
- **Manuscrito imutável:** a lente nunca altera, reescreve ou corrige o texto do autor.
- **Posições UTF-16 exatas:** cada oração (`clause`), termo (`start/end`), núcleo (`head`) e componente (`components`) corresponde literalmente a `text.slice(start, end)`, inclusive sob composição NFD.
- **Integridade do grafo:** todos os `nodeId` são únicos; todo termo pertence à sua oração; todo núcleo está contido no termo; termos do predicado estão contidos no predicado; nenhum vínculo cruza fronteira de oração nem aponta para nó órfão; limite de saída nunca corta uma oração ou período composto ao meio.
- **Abstenção antes de chute:** diante de construção fora do recorte, ambiguidade estrutural, discordância formal ou região protegida, a lente abstém-se em vez de produzir leitura enganosa.

---

## 2. Módulos e cobertura fechada na v1

- **Motor principal:** `ptbr/relacoes-sintaticas.js` (ES5 estrito, sem DOM nem rede).
- **Locuções e formas nominais:** `ptbr/grupos-verbais.js` (`locucoes-3`, **73 verbos** em infinitivo/gerúndio/particípio).
- **Inventário sintático + ponte offline P01:** `ptbr/lexico-sintatico.js` + `src/storage/lexico-p01.js` (`peekPos` para substantivos/adjetivos literários aquecidos sob demanda).
- **Apresentação visual:** `ptbr/leitura-visual.js`, `ptbr/leitura-visual.css`, `ptbr/painel.js` (arcos SVG direcionais sem colisão + leitura por escrito + subpapéis).

### Construções e papéis cobertos (`16` IDs de regra)

| Família | IDs | Alcance fechado na v1 |
| --- | --- | --- |
| **Sujeito e núcleo** | `PTBR-REL-001` | Sujeito simples (com determinantes, epítetos e especificador `de/do/da`), sujeito composto (`X e Y`), sujeito paciente (passiva analítica) e sujeito oculto desinencial (`eu`, `tu`, `nós` quando não há sincretismo). |
| **Predicado e núcleos verbais** | `PTBR-REL-002`, `003`, `004` | Predicado verbal/nominal, núcleo verbal e verbo de ligação. |
| **Complementos verbais** | `PTBR-REL-005`, `006`, `007` | Objeto direto, objeto indireto, predicativo do sujeito, verbos bitransitivos (`dedicar`, `enviar`, `entregar`, `dar`, `mostrar`, `oferecer`, `devolver`, `prometer` etc.) e clíticos em próclise (`me`, `te`, `nos`, `lhe`, `lhes`) com negação `não`. |
| **Adjunto adverbial e negação** | `PTBR-REL-008`, `010` | Adjunto adverbial pós-verbal e deslocado anteposto com vírgula (`-adjunto-ini`), além de advérbio de negação. |
| **Locuções verbais e perífrases** | `PTBR-LOC-001` | 1 construção verbal por locução (não fragmenta em várias orações): progressiva (`estar + gerúndio`, `estar a + inf.`), tempo composto (`ter/haver + part.`), prospectiva (`ir + inf.`) e 5 aspectuais (`começar a`, `voltar a`, `continuar a`, `parar de`, `acabar de`). |
| **Voz passiva analítica** | `PTBR-LOC-002` | `ser + particípio concordante + por/pelo/pela + agente`, emitindo *Sujeito paciente*, *Locução passiva* e *Agente da passiva*. |
| **Coordenação** | `PTBR-REL-009` | Orações coordenadas (aditiva, adversativa, alternativa, conclusiva e explicativa) com validação de ambas as orações. |
| **Vocativo e aposto** | `PTBR-REL-013`, `014` | Vocativo isolado por vírgula e aposto explicativo pós-sujeito entre vírgulas com checagem de número. |
| **Encaixamento inicial na oração** | `PTBR-REL-011`, `012`, `015` | Adverbiais iniciais, integrantes (`dizer/saber/crer que`) e reduzidas literárias (gerúndio e `ao + infinitivo`). A cobertura ampla de subordinação permanece em `M04` (`P06`). |

---

## 3. Exclusões e abstenções obrigatórias da v1

O motor **abstém-se deliberadamente** (zero falso positivo verificado) em:
1. **Orações sem sujeito / impessoais:** meteorológicas (*Choveu ontem.*), *haver* existencial (*Havia problemas na cidade.*), *fazer* temporal (*Faz dois anos.*).
2. **Construções com partícula `se`:** passiva sintética (*Vende-se a casa.*) e índice de indeterminação (*Precisa-se de silêncio.*).
3. **Ordem inversa verbo-sujeito e alternâncias ergativas:** *Chegou o inverno.*, *Dormiu a menina.*, *Quebrou a janela.*.
4. **Voz passiva incompleta ou estativa:** passiva sem agente expresso (*A carta foi escrita.*), concordância quebrada (*O livro foi escrita...*), resultativa com *estar* (*A carta está escrita pela escritora.*).
5. **Ambiguidades lexicais/morfológicas:** posse vs tempo composto (*Ela tem partido antigo.*), sincretismo 1ª/3ª sg sem sujeito expresso (*Escrevia a carta.*, *Disse que...*), homógrafo isolado (*Canto.*), clíticos reflexivos (*Eu me observo.*) e clítico de 3ª pessoa homógrafo de artigo (*Eu o leio.*).
6. **Concordância quebrada e enumerações assindéticas/ternárias:** *A menina e o menino canta.*, *O livro, a carta e o caderno caíram.*.
7. **Regiões protegidas:** trechos contendo aspas ou código inline ficam fora da leitura sintática.

---

## 4. Evidência consolidada (02/12/2026)

| Suíte | Escopo verificado | Resultado |
| --- | --- | --- |
| `tests/consolidacao-m03.cjs` (`ptbr/corpus/m03-consolidacao.json`) | **40 alvos fechados:** 20 construções combinadas (incluindo NFD e ponte P01) + 20 abstenções/exclusões obrigatórias | **20 úteis / 20 abstenções / 0 erradas**, 100% invariantes estruturais e UTF-16 |
| `tests/ptbr-sintaxe.cjs` | 78 casos de desenvolvimento e regressão | Aprovado |
| `tests/ptbr-locucoes.cjs` | 65 casos de locuções verbais | Aprovado |
| `tests/sintaxe-literaria.cjs` | 53 construções literárias + 26 contrastes de precisão | Aprovado |
| `tests/pack-linguagem-fase2.cjs` | Adjunto deslocado, perífrases aspectuais, clíticos, reduzidas e ponte P01 | Aprovado |

---

## 5. Fora do escopo de M03 (outros marcos)

- Subordinação completa (substantivas, adjetivas gerais, adverbiais amplas e contrastes gerais de `que`): **`M04` (`P06`)**.
- Avaliação linguística em corpus inédito blindado e revisão por preparadores de texto: **`Q02` (Beta Fechado)**.
