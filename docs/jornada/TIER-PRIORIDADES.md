# Ranking de Prioridades em Tiers — Escrevaral

- **Palavra-chave de retomada:** `tier`
- **Fotografia atualizada em:** 02/12/2026 · **Base de referência:** `badbb750`
- **Estado no registro:** 16 lentes síncronas no Cofre + P01 (92.148 chaves / 7.661 verbetes) + Cartório SHA-256 + Exportação `.docx`/`.epub` + Estúdio de Impressão (3 escopos: folha/pasta/caderno) + Superfoco com **Papel Paginado por Lauda (30×60)** + Estante Diorama + **Galeria de Dioramas (I–V em 3D + retroatividade VI–XV + `docs/BIBLIA-DO-DIORAMA.md`)** + Academia (15 guias) · 85 verificações essenciais (`npm test`) + 11 suítes E2E de navegador.
- **Planos reconciliados neste ranking:**
  - `docs/jornada/plano-voo.json` / `docs/PLANO-MESTRE.md` / `docs/jornada/estado.json` / `/jornada/` (sincronizados em 02/12/2026, **20/25 `DONE`**, **Tier 0, Tier 1 e Tier 2 100% fechados**).
  - `docs/PLANO-VOO-TRANSPLANTE-ES5.md` (**Fases 0–10 100% concluídas**).
  - `docs/PLANO-LANCAMENTO-BETA.md` (3 pré-requisitos técnicos prontos; faltam os 15 dias de Beta Fechado).

---

## Tier 0 — Concluído (02/12/2026)

- [x] **1. Sincronizar documentos do plano** (`docs/jornada/plano-voo.json`, `docs/jornada/estado.json`, `/jornada/` e `docs/PLANO-VOO-TRANSPLANTE-ES5.md`)
  - Sincronizados em 02/12/2026 refletindo os 105 commits desde `v6.65` (P01, Cartório, Exportação/Impressão, Sintaxe Fase 2, Estante, Dioramas, Fases 8–10) — publicado em `5d1c8980`.
- [x] **2. `M00` — Fechar decisão sobre Portparser.v2** (`packages/connectors/portparser/README.md`, `docs/CONECTORES.md`)
  - Decisão formal em 02/12/2026: deliberado fora do núcleo v1 pelo custo (~1,53 GB Python/LatinPipe + léxicos) frente ao bunker offline ES5, preservando o adaptador CoNLL-U pronto e testado como plug opcional para o futuro (`13/25 DONE`).

---

## Tier 1 — Concluído (02/12/2026 · 18/25 DONE)

- [x] **3. `M07` — Estilo e poesia da v1** (`ptbr/ESTILO-POESIA-1.md`, `tests/estilo-poesia-m07.cjs`, `repeticao`, `expressoes`, `ritmo`, `metrica`, `rima`, Soneto Ao Vivo, Oficina de Canção)
  - Concluído em 02/12/2026 (`14/25 DONE`): algoritmos, alcances e limites explícitos documentados e validados em suíte dirigida.
- [x] **4. `M01` — Léxico e flexões da v1** (`ptbr/LEXICO-V1.md`, `tests/lexico-v1-m01.cjs`, `src/storage/lexico-p01.js`, PortiLexicon, OWN-PT)
  - Concluído em 02/12/2026 (`15/25 DONE`): escopo oficial em 3 camadas (OWN-PT + PortiLexicon + P01 92.148 chaves / 64 blocos SHA-256), lacunas críticas de flexão/acentuação e fallback portátil documentados e validados.
- [x] **5. `U01` + `U02` — Controle Escrevaral, Oficina e escopo "só esta pasta"** (`ptbr/painel.js`, `src/ui/impressao.js`, `src/ui/tres-colunas.js`, `tests/u01-u02-examinar-e-pasta.cjs`)
  - Concluído em 02/12/2026 (`17/25 DONE`): `Escape`/foco/cancelamento validados no *Examinar* e escopo *"Só esta pasta"* entregue em impressão editorial, `.DOCX` e `.EPUB` + atalho no menu do caderno (Fases 8–9 fechadas).
- [x] **6. `Q01` — Revisão de simplicidade e acessibilidade no código** (`docs/jornada/AUDITORIA-Q01-CODIGO.md`, `tests/q01-simplicidade-acessibilidade.cjs`)
  - Concluído em 02/12/2026 (`18/25 DONE`): auditoria estática travada no CI (0 deps runtime, CSP `connect-src 'none'`, Cofre isolado, semântica/acessibilidade HTML, ES5/ES2016 limpos, CSS sem `:has()`) + foco visível restaurado em `#esc-new-project`.

---

## Tier 2 — Concluído (02/12/2026 · 20/25 DONE)

- [x] **7. Fase 7 — Papel paginado por lauda no Superfoco com a Máquina** (`src/ui/superfoco.js`, `src/ui/styles/maquina-superfoco.css`, `tests/superfoco-papel-paginado.cjs`)
  - Concluído em 02/12/2026 (Fases 0–10 do Plano ES5 100% fechadas): folha física de lauda (30×60), marca de dobra por lauda, carimbo de fólio, pulso tátil de troca de página e botão *Lauda / Papel contínuo* sem tocar em `scrollTop` nem offsets UTF-16.
- [x] **8. `M03` — Fechar Relações da oração (`P05`)** (`ptbr/SINTAXE-V1.md`, `ptbr/corpus/m03-consolidacao.json`, `tests/consolidacao-m03.cjs`, `ptbr/relacoes-sintaticas.js`, `ptbr/grupos-verbais.js`)
  - Concluído em 02/12/2026 (`19/25 DONE`): 16 IDs de regra e exclusões obrigatórias consolidados e validados no corpus fechado (`20 úteis / 20 abstenções / 0 erradas`).
- [x] **9. `A03` — Preparação incremental por regiões** (`ptbr/preparacao.js`, `ptbr/painel.js`, `src/editor/contrato-analise.js`, `tests/preparacao-regioes-a03.cjs`)
  - Concluído em 02/12/2026 (`20/25 DONE`, publicado em `badbb750`): prova cancelável de proteções fora do início da folha (`<= 8.000 chars` / `<= 4 fatias`), bloqueio em citações/código abertos e cancelamento entre fatias.

---

## Tier 3 — Esforço alto (curadoria linguística densa ou infra pesada)

- [ ] **10. `M05` — Convenções completas da v1 (`P07`)**
  - Ampliar regência verbal/nominal, colocação pronominal e pontuação sintática com baixíssimo falso positivo e corpus de contrastes.
- [ ] **11. `M04` — Subordinação completa (`P06`)** (`ptbr/relativas.js`)
  - Expandir de relativas/reduzidas para substantivas, adverbiais e contrastes gerais de `que` com abstenção segura.
- [ ] **12. `A02` — Instalação persistente de pacotes grandes (IndexedDB/addressed-store)** (`src/storage/pacotes.js`)
  - Catálogo em arquivo + coordenador sequencial + UI. *Observação:* o P01 (11 MB) já roda bem no Service Worker; só priorizar se a v1 precisar de pacotes de centenas de MB.

---

## Tier 4 — Mais difíceis / fronteira ou dependentes de campo real

- [ ] **13. `M06` — Sentido, coesão e texto (`P08`)**
  - Cadeias referenciais, conectores, progressão temática e ambiguidade textual em ES5 offline sem LLM — preferir recorte modesto (conectores e sinais locais) ou mover ambição maior para pós-v1.
- [ ] **14. `Q02` — Avaliação reservada + Beta Fechado (15 dias)** (`docs/PLANO-LANCAMENTO-BETA.md`)
  - Corpus inédito blindado + 15 dias com 15–25 beta testers validando `.docx`, `.epub`, `.scrvrl` e *Examinar*.

---

## Ordem sugerida ao retomar

1. **Sequência direta (Tier 3):** iniciar pelo **Item 10 (`M05` — Convenções da v1 `P07`)**, depois **Item 11 (`M04` — Subordinação `P06`)** e avaliar se **Item 12 (`A02` — IndexedDB)** entra agora ou fica condicionado a pacotes maiores.
2. **Alternativa guiada por campo real:** abrir já o **Beta Fechado (`Q02`, 15 dias)** — os 3 pré-requisitos técnicos já estão prontos — e usar o retorno real dos escritores para priorizar `M05`/`M04`/`M06`.
