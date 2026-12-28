# Coesão e conectivos — primeira versão (M06 · P08)

28/12/2026 · M06 / P08 · Escrevaral v1 offline ES5.

## 1. Propósito e contrato

Este documento consolida o recorte oficial de **Coesão e conectivos (`coesao`)** na primeira versão do Escrevaral (`M06` v1 / `P08`), oferecendo uma radiografia determinística e 100% offline da articulação entre frases e parágrafos — útil tanto a escritores quanto a estudantes em provas dissertativas e narrativas (**ENEM C4**, **PAEBES C4**, vestibulares).

Princípios invariantes:
- **Manuscrito imutável:** a lente nunca substitui conectivos nem reescreve períodos.
- **Zero nota artificial:** a lente não atribui pontuação numérica de redação nem finge avaliar coerência temática, repertório sociocultural ou direitos humanos.
- **Respeito ao gênero literário:** a observação de abertura interparágrafo (`PTBR-COE-002`) só atua sobre prosa dissertativa/contínua (`>= 3` parágrafos substanciais), abstendo-se em textos com alta proporção de diálogos ou estrutura poética versificada.
- **Offsets UTF-16 exatos:** todo achado cumpre `text.slice(start, end) === snippet`, inclusive sob normalização NFD.

---

## 2. Módulos e cobertura fechada na v1

- **Inventário:** `resources/pt-BR/local/coesao.js` — **143 conectivos e operadores argumentativos** em **9 famílias semânticas**, indexados em Trie determinística para correspondência mais longa (`longest match`).
- **Motor:** `packages/cofre/src/lentes/coesao.js` (ES5 estrito, sem DOM, Storage ou rede).
- **Fontes:** Ingedore Villaça Koch (*A coesão textual*) e Cunha & Cintra (*Nova gramática do português contemporâneo*, 7ª ed., 2017).

### As 9 famílias cobertas
1. `adicao` — Adição e acréscimo (*além disso, ademais, outrossim, bem como, mas também...*)
2. `oposicao` — Oposição e concessão (*porém, contudo, todavia, no entanto, embora, em contrapartida...*)
3. `conclusao` — Conclusão e síntese (*portanto, logo, dessa forma, diante disso, por fim, em suma...*)
4. `causa` — Causa e explicação (*porque, visto que, uma vez que, já que, porquanto, em virtude de...*)
5. `consequencia` — Consequência (*por isso, consequentemente, de modo que, tanto que...*)
6. `finalidade` — Finalidade (*a fim de que, para que, com o intuito de, com o objetivo de...*)
7. `condicao` — Condição e hipótese (*caso, desde que, contanto que, a menos que, salvo se...*)
8. `tempo_sequencia` — Tempo e progressão (*em primeiro plano, primeiramente, em seguida, atualmente, finalmente...*)
9. `retomada_explicacao` — Retomada e perspectiva (*isto é, ou seja, sob essa ótica, nesse sentido, conforme, de acordo com...*)

### Os 5 IDs de diagnóstico (`PTBR-COE-001`..`005`)

| ID | Severidade | O que observa |
| --- | --- | --- |
| `PTBR-COE-001` | `informação` | **Panorama estrutural:** parágrafos, palavras disponíveis, linhas estimadas (60 chars/linha), conectivos por família, operadores interparágrafos, parágrafos longos de período único (`>= 45` palavras) e texto em bloco único (`>= 180` palavras). |
| `PTBR-COE-002` | `informação` | **Elo interparágrafo:** em prosa dissertativa/contínua (`>= 3` parágrafos substanciais), sinaliza de modo descritivo parágrafos a partir do 2º sem operador explícito nas 6 primeiras palavras. |
| `PTBR-COE-003` | `estilo` | **Repetição próxima de conectivo:** mesmo operador usado `>= 2` vezes no mesmo parágrafo ou em `3` parágrafos consecutivos. |
| `PTBR-COE-004` | `estilo` | **Queísmo:** frase (fora de diálogos e regiões protegidas) com `>= 3` ocorrências literais de `que`. |
| `PTBR-COE-005` | `informação` | **Mapa de operadores:** localiza cada conectivo/operador identificado com sua família lógica e marcação de abertura interparágrafo. |

---

## 3. Proteções e limites explícitos (pós-v1)

- **Guarda lexical contra homógrafos frequentes:** `o segundo livro` (numeral ordinal), `esse caso / o caso` (substantivo), `até logo` e `tipo assim` não são classificados como operadores discursivos.
- **Fora do escopo determinístico da v1:** resolução de cadeias anafóricas pronominais de longa distância, coerência temática global, pertinência de repertório sociocultural e figuras de linguagem semânticas.
