# Convenções da escrita — consolidação da primeira versão (M05 · P07)

28/12/2026 · M05 / P07 · Escrevaral v1 offline ES5.

## 1. Propósito e contrato

Este documento consolida o escopo fechado de **Convenções da primeira versão (`M05`)**, reunindo as seis lentes determinísticas voltadas à revisão da escrita formal em português brasileiro — úteis tanto a escritores literários quanto a estudantes em provas anuais (ENEM C1, PAEBES C1, vestibulares):

- **`ortografia`** (`PTBR-ORT-001`, `PTBR-ORT-002`)
- **`acentuacao`** (`PTBR-ACE-001`)
- **`pontuacao`** (`PTBR-PON-001`..`PTBR-PON-008`)
- **`crase`** (`PTBR-CRA-001`..`PTBR-CRA-006`)
- **`concordancia`** (`PTBR-CON-001`..`PTBR-CON-005`)
- **`regencia`** (`PTBR-REG-001`..`004`, `PTBR-PRQ-001`..`003`, `PTBR-PRN-001`..`002`)

Princípios invariantes:
- **Manuscrito imutável:** nenhuma lente corrige, substitui ou altera automaticamente o texto do autor.
- **Zero heurística por adivinhação:** nenhuma lista usa distância de edição (Levenshtein) nem sufixo cego; 100% das entradas de ortografia e acentuação passam pelo Oráculo Anti-Colisão (`ferramentas/validar-listas-ptbr.cjs`) contra **92.404 formas válidas** (P01 + PortiLexicon + OWN-PT).
- **Respeito à variação e à ficção:** observações de registro coloquial vs. norma formal (`PTBR-PRN-001`, `PTBR-PRN-002`) usam severidade `informação`, tom estritamente descritivo e são **desativadas em linhas de diálogo (`—`, `–`, `- `) e regiões protegidas (citações, código, URLs)**.
- **Offsets UTF-16 exatos:** todo achado cumpre `text.slice(start, end) === snippet`, inclusive sob normalização NFD.

---

## 2. Mapa de regras fechadas na v1 (`27` IDs)

| Lente | Módulos | IDs | Cobertura fechada na v1 |
| --- | --- | --- | --- |
| **Ortografia** | `resources/pt-BR/local/conhecimento.js`, `packages/cofre/src/protecao-e-ortografia.js` | `PTBR-ORT-001` (209), `PTBR-ORT-002` (127) | Grafias inequívocas de alta frequência em PT-BR + formas abolidas pelo Acordo Ortográfico de 1990 (ditongos abertos paroxítonos, hiatos `oo`/`ee`, trema, diferenciais e hífens pré-AO). |
| **Acentuação** | `resources/pt-BR/local/conhecimento.js`, `packages/cofre/src/protecao-e-ortografia.js` | `PTBR-ACE-001` (380) | Formas sem acento 100% livres de homografia verbal/nominal, certificadas pelo Oráculo Anti-Colisão P01. |
| **Pontuação** | `resources/pt-BR/local/conhecimento.js`, `packages/cofre/src/lentes/pontuacao-editorial.js` | `PTBR-PON-001`..`008` | Sinais duplos (`,,`, `;;`), espaço antes de pontuação, sinal colado à palavra seguinte, espaços múltiplos internos, parênteses/colchetes desbalanceados, aspas sem fecho no parágrafo e **vírgula única separando sujeito e predicado** via prova dupla em `M03`. |
| **Crase** | `packages/cofre/src/lentes/concordancia-crase.js`, `resources/pt-BR/local/maturacao.js` | `PTBR-CRA-001`..`006` | Proibitivos de alta certeza: `à` antes de infinitivo, pronome pessoal, substantivo masculino, palavra no plural (`à` singular), locuções repetidas (`frente à frente`) e artigos indefinidos / pronomes que rejeitam crase (com guarda para `à uma hora / à uma da...`). |
| **Concordância** | `packages/cofre/src/lentes/concordancia-crase.js`, `resources/pt-BR/local/maturacao.js` | `PTBR-CON-001`..`005` | `haver` existencial, `existir` pessoal, auxiliares (`dever/poder`) e `fazer` temporal, em abertura de frase e em cláusulas internas após conjunção/pontuação, apoiado no inventário local, PortiLexicon e ponte offline P01. |
| **Regência, porquês e registro** | `packages/cofre/src/lentes/regencia-registro.js` | `PTBR-REG-001`..`004`, `PTBR-PRQ-001`..`003`, `PTBR-PRN-001`..`002` | `preferir ... do que`, `implicar em` (não reflexivo), `assistir o/os/a/as` diante de lista fechada de mídia/espetáculo, `obedecer/desobedecer o/os/as`; `por que` antes de pontuação final, determinante + `porque`, `porquê` sem determinante em abertura/após pausa; espelho descritivo de próclise inicial (`Me/Te/Lhe/Se` indicativo) e oralidade (`chegar em/no/na`, `namorar com`, `pra/pro/tá/tô/né/tipo assim`) fora de diálogos e citações. |

---

## 3. Exclusões e abstenções obrigatórias da v1

1. **Pares mínimos e homógrafos verbais:** `esta/está`, `pode/pôde`, `pais/país`, `sabia/sabiá`, `porem/porém`, `contem/contém`, `provem/provém`, `publico/público`, `duvida/dúvida`, `musica/música`, `critica/crítica`, `pratica/prática`, `fabrica/fábrica`, `advinha` (v. *advir*), `detem/mantem/obtem/intervem/convem` (ambiguidade sg/pl) permanecem fora de listas cegas.
2. **Maiúsculas e nomes próprios:** `Excessão`, `Idéia`, `Nao`, `à Maria`, `PRO` (sigla) ficam em silêncio conservador.
3. **Pontuação sintática fora do recorte:** vocativos (`Maria, venha cá`), apostos entre duas vírgulas, adjuntos e predicativos antepostos (`Ontem, ...`, `Curiosa, ...`), coordenação, orações reduzidas, reticências, decimais (`3,14`), horários (`14:30`), listas `1)`/`a)`, emoticons `:)`, citações multiparágrafo e apóstrofos (`d'água`).
4. **Crase obrigatória/facultativa geral:** a lente cobre proibitivos de altíssima precisão; não afirma crase obrigatória nem condena `à uma hora / à uma da tarde`.
5. **Regência ambígua:** abstém-se em `assistir o paciente/cliente` (sentido de ajudar), `se implicou no caso` (reflexivo), `obedecer a regras` (preposição correta), `Nos dias atuais` (contração `em + os`), `Se chover` (conjunção condicional) e `sem porquê` / `o porquê`.
6. **Diálogos e regiões protegidas:** nenhuma regra de registro coloquial ou concordância dispara em linhas de diálogo (`—`, `–`, `- `) nem dentro de citações, código ou URLs.

---

## 4. Evidência consolidada (28/12/2026)

| Suíte | Escopo verificado |
| --- | --- |
| `ferramentas/validar-listas-ptbr.cjs` | Oráculo Anti-Colisão sobre 92.404 formas válidas (0 colisões, 0 homógrafos proibidos, 0 duplicatas) |
| `tests/m05-ortografia-acentuacao.cjs` | 716 formas (`PTBR-ORT-001/002`, `PTBR-ACE-001`), positivos, armadilhas, UTF-16/NFD, modo incremental e corpus multi-gênero |
| `tests/m05-pontuacao.cjs` | `PTBR-PON-001..008`, 9 construções sujeito-verbo via M03, 22 abstenções sintáticas, armadilhas tipográficas e corpus multi-gênero |
| `tests/m05-consolidacao.cjs` | Crase (`001..006`), concordância com PortiLexicon/P01 (`001..005`), regência (`001..004`), porquês (`001..003`), registro (`001..002`), ES5 e corpus multi-gênero |
| `tests/pack-linguagem-fase1.cjs` | Regressão preservada das lentes originais |
