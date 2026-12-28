# Ranking de Prioridades em Tiers — Escrevaral

- **Palavra-chave de retomada:** `tier`
- **Fotografia atualizada em:** 28/12/2026 · **Base de referência:** Release 31/12 (`Lotes 1–6`)
- **Estado no registro:** **18 lentes síncronas no Cofre e no Examinar** + P01 (92.148 chaves / 7.661 verbetes) + Oráculo Anti-Colisão (92.404 formas válidas) + Cartório SHA-256 + Exportação `.docx`/`.epub` + Estúdio de Impressão (3 escopos) + Superfoco com **Papel Paginado por Lauda (30×60)** + Estante Diorama + **Galeria de Dioramas (I–V em 3D + retroatividade VI–XV)** + Academia (**16 guias editoriais**, incluindo *Redação e provas — ENEM/PAEBES*) · **91 verificações essenciais (`npm test`)** + E2E de navegador.
- **Planos reconciliados neste ranking:**
  - `docs/jornada/plano-voo.json` / `docs/PLANO-MESTRE.md` / `docs/jornada/estado.json` / `/jornada/` (sincronizados em 28/12/2026, **23/25 `DONE`**, **Tiers 0–3 de linguagem e `M06` v1 fechados**).
  - `docs/PLANO-RELEASE-31-12.md` (**6/6 lotes concluídos**).
  - `docs/PLANO-VOO-TRANSPLANTE-ES5.md` (**Fases 0–10 100% concluídas**).
  - `docs/PLANO-LANCAMENTO-BETA.md` (pré-requisitos técnicos e maturidade de release prontos; faltam os 15 dias de Beta Fechado).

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

## Tier 3 — Concluído no núcleo linguístico (28/12/2026 · `A02` condicional)

- [x] **10. `M05` — Convenções completas da v1 (`P07`)** (`ptbr/CONVENCOES-V1.md`, `ferramentas/validar-listas-ptbr.cjs`, `resources/pt-BR/local/conhecimento.js`, `packages/cofre/src/lentes/pontuacao-editorial.js`, `packages/cofre/src/lentes/concordancia-crase.js`, `packages/cofre/src/lentes/regencia-registro.js`)
  - Concluído em 28/12/2026 (`39aba7e2`, `02053b11`, `03c02379`): 716 formas de ortografia/pré-AO 1990/acentuação certificadas pelo Oráculo Anti-Colisão sobre 92.404 formas válidas, pontuação editorial + vírgula sujeito-predicado via M03, crase 6 IDs, concordância ligada ao PortiLexicon/P01 e lente `regencia` (regência clássica, 4 porquês e espelho descritivo de registro desativado em diálogos/citações).
- [x] **11. `M04` — Subordinação v1 (`P06`)** (`ptbr/SUBORDINACAO-V1.md`, `ptbr/relativas.js`, `ptbr/corpus/m04-consolidacao.json`, `tests/consolidacao-m04.cjs`)
  - Concluído em 28/12/2026 (`23bcc4c6`): relativas restritivas e explicativas entre duas vírgulas, contraste explícito `que` integrante vs. relativo (sem antecedente nominal) e subordinadas adverbiais por 25 conjunções/locuções inequívocas (`18 úteis / 18 abstenções / 0 erradas` + 84 casos históricos preservados).
- [ ] **12. `A02` — Instalação persistente de pacotes grandes (IndexedDB/addressed-store)** (`src/storage/pacotes.js`)
  - *Condicional:* o P01 (11 MB) já roda bem no Service Worker; só priorizar se pós-v1 exigir pacotes de centenas de MB.

---

## Tier 4 — Fronteira concluída na v1 (`M06` v1) e campo real (`Q02`)

- [x] **13. `M06` — Coesão e conectivos v1 (`P08`)** (`ptbr/COESAO-V1.md`, `resources/pt-BR/local/coesao.js`, `packages/cofre/src/lentes/coesao.js`, `tests/m06-coesao.cjs`)
  - Concluído em 28/12/2026 (`bcb86f31`): 143 conectivos/operadores em 9 famílias, panorama de parágrafos e linhas (60 chars/linha), elos interparágrafos, repetição próxima e queísmo, sem nota artificial.
- [ ] **14. `Q02` — Avaliação reservada + Beta Fechado (15 dias)** (`docs/PLANO-LANCAMENTO-BETA.md`, `docs/KIT-BETA-FECHADO.md`, `tests/avaliacao-reservada-q02.cjs`)
  - **Avaliação reservada blindada concluída** em 28/12/2026 (`144 execuções = 18 lentes × 8 manuscritos inéditos`, 0 falsos positivos em 7 textos limpos, 8/8 deslizes controlados detectados); **Kit pronto de convite/roteiro** em `docs/KIT-BETA-FECHADO.md`. Resta apenas executar os **15 dias de campo real** com 15–25 beta testers (escritores, estudantes ENEM/PAEBES, revisores/técnicos) validando `.docx`, `.epub`, `.scrvrl`, Dicionário Técnico e as 18 lentes do *Examinar*.

---

## Próximo passo natural

- Abrir o **Beta Fechado (`Q02`, 15 dias)** com os 18 motores de release, guia *Redação e Provas (ENEM/PAEBES)* na Academia e auditoria `tests/release-auditoria-31-12.cjs` verdes. `A02` segue condicional a pacotes de centenas de MB.
