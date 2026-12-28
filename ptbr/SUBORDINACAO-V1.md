# Subordinação — consolidação da primeira versão (M04 · P06)

28/12/2026 · M04 / P06 · Escrevaral v1 offline ES5.

## 1. Propósito e contrato

Este documento consolida o escopo oficial de **Subordinação e relativas (`relativas` / `subordinacao-v1`)** na primeira versão do Escrevaral (`M04` / `P06`), ampliando a lente de relativas restritivas para distinguir com rigor **adjetivas restritivas**, **adjetivas explicativas**, **substantivas integrantes (contraste com `que` relativo)** e **adverbiais por conjunções/locuções inequívocas**.

Princípios invariantes:
- **Manuscrito imutável:** a lente nunca corrige pontuação nem reescreve períodos.
- **Nunca deduzir subordinação pela presença isolada de `que`:** cada leitura exige prova estrutural dupla das duas orações (verbo finito na subordinada + verbo finito na principal + fronteira única).
- **Contraste explícito `que` relativo vs. `que` integrante:** quando `que` introduz oração substantiva objetiva direta após verbo declarativo/cognitivo, a lente **jamais** atribui antecedente nominal e explicita o teste de substituição por *“isso”*.
- **Offsets UTF-16 exatos e integridade de grafo:** todos os spans (`clause`, `head`, `components`, `context`) satisfazem `text.slice(start, end) === snippet` inclusive sob NFD; todo componente está contido no achado e todo achado está contido no período.

---

## 2. Cobertura fechada na v1 (`6` IDs de regra)

- **Motor principal:** `ptbr/relativas.js` (`subordinacao-v1`, ES5 estrito, sem DOM/Storage/rede).
- **Apresentação visual:** `ptbr/leitura-visual.js` (`relativeMap` — arcos SVG rotulados para restritiva, explicativa, integrante e adverbial).
- **Fontes:** Cunha & Cintra (*Nova gramática do português contemporâneo*, 7ª ed., 2017, pp. 358, 608–625) e Bechara (*Lições de Português pela Análise Sintática*, pp. PDF 236–253).

| ID | Construção | Critério estrutural exigido |
| --- | --- | --- |
| `PTBR-ORA-001` | Adjetiva restritiva (`que`-sujeito) | Artigo + substantivo + `que` + predicado sem vírgulas; dupla prova em `M03`; sem objeto expresso na relativa para evitar ambiguidade de ordem. |
| `PTBR-ORA-002` | Adjetiva restritiva (`que`-objeto direto) | Artigo + substantivo + `que` + sujeito interno explícito + verbo transitivo direto retomando o antecedente. |
| `PTBR-ORA-003` | Adjetiva restritiva (`onde` locativo) | Artigo + substantivo de lugar da lista fechada + `onde` + oração interna completa. |
| `PTBR-ORA-004` | Adjetiva explicativa entre vírgulas | Exatamente duas vírgulas isolando a oração adjetiva após o antecedente (`A menina, que canta, trabalha.`; `O livro, que a menina leu, terminou.`; `A casa, onde a menina mora, é bonita.`). |
| `PTBR-ORA-005` | Substantiva objetiva direta (`que` conjunção integrante) | Sujeito concordante + verbo declarativo/cognitivo no indicativo + `que` + oração subordinada válida em `M03`. **Sem antecedente nominal.** |
| `PTBR-ORA-006` | Subordinada adverbial por conjunção/locução inequívoca | 25 conjunções/locuções em 5 valores (**concessiva**, **causal**, **condicional**, **final**, **temporal**), anteposta com vírgula ou posposta, com prova verbal finita obrigatória nas duas orações (indicativo/subjuntivo). |

---

## 3. Exclusões e abstenções obrigatórias da v1

O motor **abstém-se deliberadamente** (0 erradas verificadas) em:
1. **Conjunções e pronomes ambíguos isolados:** `se`, `como`, `quando`, `porque`, `pois`, `que` comparativo (`mais que`), consecutivo (`tanto que`), realce (`é que`), causal (`Canta, que...`), interrogativo/exclamativo.
2. **Relativas fora do recorte:** `cujo`, `quem` sem antecedente, relativas preposicionadas (`de que`, `em que`, `com quem`), ambiguidade de ordem `que`-sujeito/objeto (`A menina que viu o menino canta.`), `onde` com antecedente não-lugar (`O livro onde...`).
3. **Pontuação anômala de relativa:** vírgula solitária só na abertura ou só no fecho (`A menina, que canta trabalha.` / `A menina que canta, trabalha.`).
4. **Completivas nominais e subjuntivo em integrantes volitivas:** `A notícia de que...`, `A menina quer que o menino cante.`.
5. **Adverbiais sem verbo finito verificável ou encaixadas:** `Embora cansado, saiu.`, `Caso contrário, saímos.`, `O caso antigo terminou.`, períodos com outro `que` encaixado.
6. **Concordância quebrada, vocabulário desconhecido, diálogos/interrogações e regiões protegidas** (citações, código, URLs).

---

## 4. Evidência consolidada (28/12/2026)

| Suíte | Escopo verificado |
| --- | --- |
| `tests/consolidacao-m04.cjs` (`ptbr/corpus/m04-consolidacao.json`) | **36 alvos fechados:** 18 construções positivas (restritivas, explicativas, integrantes, 5 famílias adverbiais, NFD) + 18 abstenções obrigatórias (**18 úteis / 18 abstenções / 0 erradas**) |
| `tests/ptbr-relativas.cjs` (`ptbr/corpus/relativas-1.json`) | 84 casos históricos preservados (35 leituras + 49 abstenções, seleção, cortes 8.000/1.600, NFD) |
| `tests/ptbr-visual.cjs` e `tests/pack-linguagem-fase1.cjs` | Renderização visual, arcos SVG e regressão de fase 1 |
