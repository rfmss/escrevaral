# Contexto Full, Log de Decisões & Guia Anti-Alucinação — Release 31/12/2026

> **Para que serve este arquivo:** este é o documento acessório de continuidade absoluta entre **chats, modelos e contas diferentes** (Rafael alternará entre duas contas quando acabarem tokens). Leia este arquivo junto com `AGENTS.md` e `docs/PLANO-RELEASE-31-12.md` **antes de editar qualquer linha**.
> **Regra de ouro:** nenhum fato aqui foi chutado — todos os caminhos, contagens, contratos e assinaturas foram verificados diretamente no repositório `rfmss/escrevaral` (`main`).

---

## 1. Log da Conversa e Decisões Aprovadas (28/12/2026)

1. **Ponto de partida real verificado:** `main` @ `3d36cf0f`, árvore limpa, Plano v4 `20/25 DONE`, 85 verificações essenciais (`npm test`) + 11 suítes E2E de navegador. Tiers 0–2 e Fases 0–10 do Transplante ES5 100% fechados.
2. **Diagnóstico sobre deliberação anterior (Gemini Browser):**
   - A análise do Gemini Browser acertou na taxonomia em 3 eixos (planos estruturais, correntes teóricas, finalidade de leitura) e validou nosso paradigma central (**computacional simbólico determinístico, ES5 offline, Cunha & Cintra / Bechara, postura descritiva no estilo, abstenção honesta, manuscrito imutável**), rejeitando o erro do protótipo `SET26` (heurísticas de sufixo e índice Flesch valorativo).
   - Porém, o Gemini Browser olhou um snapshot antigo (`v6-22` de set/2026). A `main` atual já tem 16 lentes no Cofre, P01 offline (92.148 chaves / 7.661 lemas), `M03` fechado (16 regras de sintaxe, 0 erradas), `M07` fechado (ritmo, métrica curada, rima, Soneto Ao Vivo, Oficina de Canção), `relativas-2` e `A03`.
3. **Gargalo real identificado no código atual:**
   - **Faixa A (vitrine pronta):** `repeticao`, `expressoes` (1.448), `ritmo`, `dialogo`, `adverbios`, `rima`, `metrica`, Soneto/Canção, P01 Sinônimos.
   - **Faixa B (madura com recorte explícito):** `morfologia`, `sintaxe` (M03), `relativas`, `decolonial` — porém `E.lensCatalog` em `resources/pt-BR/local/maturacao.js` ainda descreve `sintaxe` de forma defasada (*"Só orações simples..."*).
   - **Faixa C (risco de decepção no lançamento — prioridade imediata):** `ortografia` só tem **6 palavras**, `acentuacao` só tem **6 palavras**, `pontuacao` só tem **`,,` e `;;`**, `crase` cobre apenas 3 proibitivos restritos, `concordancia` está travada em 57 substantivos plurais fixos no início da frase, e não há ainda lente de **Coesão/Conectivos** (`M06`) nem **Regência/Porquês/Registro**.
4. **Decisões fechadas pelo autor (28/12/2026 — todas aprovadas):**
   - **Prazo ampliado:** até **31/12/2026 às 12h** (Brasília), dividido em **6 lotes pequenos e isolados** em `docs/PLANO-RELEASE-31-12.md`.
   - **Profundidade para escritores E estudantes (ENEM, PAEBES, vestibulares):**
     - **Identidade universal preservada (Decisão 1 = OK):** oficina de escrita soberana (dos 15 aos 75 anos) que brilha tanto para autores literários quanto para estudantes de ENEM (C1–C5) e PAEBES (C1–C4), **sem** "nota simulada" artificial e **sem** transformar a home em site de cursinho.
     - **Registro coloquial vs. norma formal (Decisão 2 = OK):** observações de registro (ex.: próclise em início de frase *"Me disse"*, `chegar em`, `namorar com`, marcas de oralidade) entram com **severidade `informação`**, tom neutro/descritivo (*"registro coloquial; na norma formal de redações e provas..."*) e **nunca** disparam dentro de aspas, código ou linhas de diálogo (`—`, `–`, `- `).
     - **Ritmo de execução (Decisão 3 ajustada pelo autor):** executar **1 lote por vez**, sempre **indicando ao final qual modelo usar no próximo lote** e **atualizando a documentação (`docs/PLANO-RELEASE-31-12.md` e `docs/CONTEXTO-RELEASE-31-12.md`)** a cada entrega, para suportar troca entre duas contas sem nenhuma perda de contexto.
   - **Filosofia de execução ("aprender a aprender"):** construir primeiro o **Oráculo Anti-Colisão** (`ferramentas/validar-listas-ptbr.cjs`) e o **corpus multi-gênero** (`ptbr/corpus/release-multigenero.json`) no Lote 1, de modo que todo lote subsequente seja verificado mecanicamente contra falsos positivos e regressões.

---

## 2. Mapa Factual do Repositório (Anti-Alucinação — NÃO CHUTE NADA DAQUI)

### 2.1 Comandos oficiais (`package.json`)
- `npm run build` → `node scripts/build.cjs` (gera `index.html`, `escrevaral.html`, `service-worker.js`, `assets/` — **NUNCA editar esses arquivos manualmente**).
- `npm run build:check` → `node scripts/build.cjs --check` (obrigatório antes de todo commit).
- `npm test` → `node scripts/test.cjs` — descobre **automaticamente** todo `tests/*.cjs` que **não** contenha `"browser"` no nome + `ptbr/teste-triagem.js` + `ptbr/teste-painel.js`.
- `npm run test:browser` → `node tests/ptbr-browser.cjs` (suítes E2E Playwright — obrigatório no Lote 6).
- **Zero dependências de runtime** em `package.json` (`dependencies` deve permanecer vazio; travado por `tests/q01-simplicidade-acessibilidade.cjs`).

### 2.2 Arquitetura de módulos (`build/modules.json`)
- Ao criar um novo módulo de recurso ou lente do Cofre, **sempre** adicioná-lo em **duas listas** de `build/modules.json`:
  1. `"sourceOrder"` (na ordem correta de dependência)
  2. `"cofre"` (para que o pacote portátil do Cofre e os testes via `tests/helpers/sources.cjs` carreguem o módulo)
- **ATENÇÃO:** `tests/lexico-v1-m01.cjs` (e outros testes) carregam os primeiros `require('../build/modules.json').cofre.length` scripts de `tests/helpers/sources.cjs`! Portanto, qualquer novo arquivo adicionado em `"cofre"` **também precisa estar dentro do bloco inicial correspondente de `"sourceOrder"`** (ou verificar `tests/helpers/sources.cjs` antes de inserir — **LEIA `tests/helpers/sources.cjs` antes de mexer em `build/modules.json`!**).

### 2.3 Formatos reais dos dados lexicais (para o Oráculo do Lote 1 e ponte do Lote 3)
- **P01 (Camada 3 — 92.148 chaves / 7.661 lemas):**
  - Manifesto: `resources/pt-BR/lexico-ptbr/manifesto.json` (`files[]` contém `{ path: "partes/00.js", bytes, sha256 }`, 64 arquivos `partes/00.js`..`partes/3f.js`).
  - **Formato de carregamento em Node:** cada arquivo `partes/XX.js` exporta o mapa diretamente via CommonJS (`if(typeof module==="object"&&module.exports)module.exports=d;`). Logo, em Node basta `const chunk = require(path.join(rootDir, 'resources/pt-BR/lexico-ptbr', entry.path))`!
  - Cada entrada `chunk[chave]` tem `{ s: [...sentidos], f: [{ lemma, pos, features }] }`.
  - **API em runtime no app (`src/storage/lexico-p01.js`):** `E.createLexicoP01(...)`; no navegador/painel o serviço já expõe `peekPos(word)` e `warmWords(words)` (ver `ptbr/painel.js` e `src/storage/lexico-p01.js`). Atenção: no Cofre puro sem app, `E.lexicoP01` pode ser `undefined` — sempre checar `if (E.lexicoP01 && typeof E.lexicoP01.peekPos === 'function')`!
- **PortiLexicon-UD (Camada 2 — 3.220 formas / 5.683 leituras):**
  - Arquivo: `resources/pt-BR/portilexicon/flexoes.js` → `E.portiLexicon` (`entries`, `lemmas`, `tags`, `features`).
  - Consulta no Cofre: `E.lookupMorphology(key)` em `packages/cofre/src/consulta-morfologica.js` retorna `[{ lemma, pos, features }]` (ex.: `pos: 'NOUN'`, `features: 'Gender=Fem|Number=Plur'`).
  - **Atenção SHA-256:** `tests/lexico-v1-m01.cjs` valida o SHA-256 de `own-pt/lexico.js`, `portilexicon/flexoes.js` e dos 64 blocos do P01 contra `ORIGEM.json` e `manifesto.json`. **NUNCA altere arquivos em `resources/pt-BR/own-pt/`, `resources/pt-BR/portilexicon/` ou `resources/pt-BR/lexico-ptbr/`!**
- **OWN-PT (Camada 1 — 179 lemas):**
  - Arquivo: `resources/pt-BR/own-pt/lexico.js` → `E.ownPtLexicon.entries` / `E.lookupLexeme(word)`.
- **Carregamento do Cofre em testes Node (`vm.createContext`):**
  - Carregar na ordem exata de `require('./build/modules.json').cofre` (com `{ setTimeout, clearTimeout }`).
  - Assinatura verificada em `packages/cofre/src/registro.js`: `const vault = ctx.Escr.createVault(ctx.Escr.knowledge);` e `vault.analyze(lensId, text)` (`lensId` é o 1º parâmetro, `text` é o 2º!).
  - Arrays retornados do `vm` são cross-realm: em `assert/strict`, usar `Array.from(...)` ou `.length` ao comparar com arrays literais.
  - `node_modules` já instalado localmente (`npm ci` feito no Lote 1); `npm test` roda integralmente.

### 2.4 Travas do CI que derrubam o build se violadas (`tests/q01-simplicidade-acessibilidade.cjs` + outros)
- **ES5 estrito** em `packages/cofre/`, `ptbr/`, `resources/` e `src/` (nada de `const`/`let`/arrow/template string/`for..of` nos módulos do bundle ES5!).
- **Cofre puro sem DOM nem Storage:** nenhum arquivo em `packages/cofre/src/` pode mencionar `localStorage`, `sessionStorage` ou `document.`!
- **Sem chamadas de rede:** nenhum arquivo em `src/`, `ptbr/`, `packages/cofre/src/` (exceto `service-worker.template.js`) pode conter `fetch(`, `XMLHttpRequest`, `WebSocket`, `sendBeacon(`.
- **CSS sem `:has()`** e mantendo `prefers-reduced-motion` + `:focus-visible`.
- **Academia:** arquivos JS em `academia/` têm teto ES2016; novos guias HTML em `academia/` devem seguir o padrão de `academia/revisao-manuscrito.html` (`embedded.css`, `bridge.js`, zero `<script src="https://...">`, zero handler `on*=`).
- **Atenção aos testes da Academia (`tests/academia-e-integracao.cjs`):** há asserções rígidas sobre recomendações automáticas (`['revisao-manuscrito', 'objeto-livro']` e `['revisao-manuscrito', 'mapa-lancamento-editorial']`). Ao adicionar um guia novo no Lote 6, **não** quebrar essas recomendações existentes!
- **Atenção à proteção de texto (`packages/cofre/src/protecao-e-ortografia.js`):** `E.protectedText(text)` substitui aspas (`"..."`, `“...”`, `‘...’`, `«...»`), código (`` `...` ``, ```` ```...``` ````), URLs e e-mails por espaços mantendo **exatamente o mesmo comprimento UTF-16** (logo os índices batem 1:1 com `text`). **CUIDADO para o Lote 2 (`PTBR-PON-007` aspas abertas):** `protectionPattern()` captura aspas até `(?:"|$)` — portanto, para detectar aspas sem fecho no parágrafo, operar sobre `text` ignorando apenas blocos de código/URLs/e-mails, nunca sobre `protectedText(text)`.

### 2.5 Convenção de achados (`packages/cofre/src/achados.js`)
- Sempre ler `packages/cofre/src/achados.js` antes de escrever uma nova lente para usar exatamente `E.instruments.finding(lens, id, text, start, end, message, observation, interpretation, ambiguity, limit, source, extra)`.
- `text.slice(finding.start, finding.end)` DEVE ser rigorosamente igual a `finding.snippet`.
- `protectedText` não muda índices, mas se o motor fizer `.normalize('NFC')` em uma palavra/frase, os índices precisam continuar referenciando `text` original (UTF-16 com NFD preservado!).

### 2.6 Armadilhas linguísticas PT-BR proibidas (ZERO tolerância a falso positivo)
1. **Nunca incluir pares mínimos em `acentuacao` ou `ortografia`:** ex. `publico` (verbo *publicar*), `duvida` (verbo *duvidar*), `musica` (verbo *musicar*), `numero` (verbo *numerar*), `titulo` (verbo *titular*), `dialogo` (verbo *dialogar*), `codigo` (verbo *codificar*? não, mas verificar no P01!), `pratica` (verbo *praticar*), `critica` (verbo *criticar*), `fabrica` (verbo *fabricar*), `ate` (verbo *atar*), `esta`, `pode`, `pais`, `sabia`, `seria`, `pelo`, `para`, `por`, `como`, `tem`, `vem`, `nos`, `mais/mas`, `mal/mau`, `traz/tras`, `agente`, `concerto/conserto`, `sessao/secao/cessao`, `comprimento/cumprimento`, `senao/se nao`, `a fim/afim`, `acerca/a cerca`, `trazer/traz`. **Deixe o Oráculo P01 + revisão manual barrar toda e qualquer forma homógrafa!**
2. **Nunca confundir vírgula de vocativo, aposto ou adjunto anteposto com vírgula entre sujeito e verbo (`PTBR-PON-008`):**
   - `Maria, venha cá.` → vocativo (abstenção obrigatória!)
   - `O autor, cansado, escreveu.` → aposto/predicativo entre 2 vírgulas (abstenção obrigatória!)
   - `Ontem, o menino leu.` / `No Brasil, a escola mudou.` → adjunto anteposto (abstenção obrigatória!)
   - `O menino atento, leu o livro.` → **SIM**, sujeito simples + vírgula única + núcleo verbal imediato confirmado por `E.syntaxRelations`!
3. **Nunca disparar regras de registro coloquial (`Me disse`, `chegar em`, `namorar com`, `pra`, `tá`, `né`) dentro de diálogos (`—`, `–`, `- `) ou aspas.**
4. **Nunca chamar presença de `que` de subordinação sem prova estrutural** (regra permanente de `AGENTS.md`).

---

## 3. Diário de Passagem de Bastão (Atualizar ao Final de Cada Lote)

> **Instrução obrigatória ao encerrar cada lote:** acrescente uma entrada abaixo com: Data/Hora, Lote concluído, Commit SHA, Arquivos alterados, Resultado dos testes (`npm test` + `npm run build:check` + CI), Eventuais ressalvas para o próximo lote, e **Modelo recomendado para o próximo lote**.

### Etapa 0 — Fundação Documental & Log de Continuidade (28/12/2026)
- **Status:** `DONE` (`68823b5e`)
- **Entregues:** `docs/PLANO-RELEASE-31-12.md`, `docs/CONTEXTO-RELEASE-31-12.md`.

### Lote 1 — Oráculo Anti-Colisão P01 + Corpus Multi-Gênero + Ortografia & Acentuação v1 (28/12/2026)
- **Status:** `DONE` (`39aba7e2` · CI `✓` 38s · GitHub Pages `✓` 59s)
- **Entregues:** `ferramentas/validar-listas-ptbr.cjs` (92.404 formas válidas), `ptbr/corpus/release-multigenero.json` (5 manuscritos limpos), `resources/pt-BR/local/conhecimento.js` (716 formas certificadas: ORT-001=209, ORT-002=127, ACE-001=380), `tests/m05-ortografia-acentuacao.cjs`.

### Lote 2 — Pontuação Editorial v1 + Vírgula Sujeito-Predicado via M03 (28/12/2026)
- **Status:** `DONE` (`02053b11` · CI `✓` 38s · GitHub Pages `✓` 46s)
- **Entregues:** `packages/cofre/src/lentes/pontuacao-editorial.js` (`PTBR-PON-003..008`, máscara sentinela `\u0007`, vírgula sujeito-verbo via M03), gancho em `protecao-e-ortografia.js`, `build/modules.json`, `tests/m05-pontuacao.cjs`.

### Lote 3 — Crase Completa + Concordância PortiLexicon/P01 + Regência, Porquês e Registro — Fecha `M05 / P07` (28/12/2026)
- **Status:** `DONE` (`03c02379` · CI `✓` 28s · GitHub Pages `✓` 1m0s)
- **Entregues:** `maturacao.js` + `concordancia-crase.js` (6 IDs de crase + concordância com PortiLexicon/P01), `packages/cofre/src/lentes/regencia-registro.js` (`regencia`, 9 IDs), `ptbr/CONVENCOES-V1.md`, `tests/m05-consolidacao.cjs`.

### Lote 4 — Nova Lente `Coesão e conectivos` — Fecha `M06` v1 / `P08` (28/12/2026)
- **Status:** `DONE` (`bcb86f31` · CI `✓` 42s · GitHub Pages `✓` 48s)
- **Entregues:** `resources/pt-BR/local/coesao.js` (143 operadores em 9 famílias), `packages/cofre/src/lentes/coesao.js` (`PTBR-COE-001..005`), `ptbr/COESAO-V1.md`, `tests/m06-coesao.cjs`.

### Lote 5 — Subordinação Ampliada (`subordinacao-v1`) — Fecha `M04` v1 / `P06` (28/12/2026)
- **Status:** `DONE` (`23bcc4c6` · CI `✓` 38s · GitHub Pages `✓` 43s)
- **Entregues:**
  - `ptbr/relativas.js` (`subordinacao-v1`, ES5 estrito) — preserva 100% `PTBR-ORA-001..003` (relativas restritivas) e acrescenta `PTBR-ORA-004` (explicativas entre vírgulas), `PTBR-ORA-005` (contraste `que` integrante sem inventar antecedente) e `PTBR-ORA-006` (25 conjunções/locuções adverbiais inequívocas em 5 valores);
  - `ptbr/leitura-visual.js`, `ptbr/corpus/relativas-1.json`, `tests/ptbr-relativas.cjs` (84 casos OK), `ptbr/SUBORDINACAO-V1.md`, `ptbr/corpus/m04-consolidacao.json`, `tests/consolidacao-m04.cjs` (`18 úteis / 18 abstenções / 0 erradas`).

### Lote 6 — Polimento do *Examinar* (18 Lentes), Guia Academia ENEM/PAEBES & Auditoria de Release (28/12/2026)
- **Status:** `DONE` (Fechamento completo do Plano de Release 31/12 — 6/6 lotes concluídos!)
- **Entregues:**
  - **18 lentes integradas ponta a ponta no Cofre e no *Examinar*:**
    - `resources/pt-BR/local/maturacao.js` (`E.lensCatalog` com 18 lentes únicas + descrição de `sintaxe` atualizada);
    - `ptbr/painel.js` (`regencia` em *Revisar a escrita* = 6 lentes; `coesao` em *Observar o estilo* = 6 lentes; `quickLenses`, `quickShort`, `blankSampleRow` e atalho contextual para o guia `redacao-e-provas`);
    - `ptbr/leitura-visual.js` (54 exemplos humanos + 18 guias rápidos recolhíveis + correção de reposicionamento do popover `.ptbr-inline-peek` no `resize`, eliminando overflow horizontal em 390/320 px);
  - **Novo guia offline na Academia & pintura dedicada:**
    - `academia/redacao-e-provas.html` (ENEM C1–C5, PAEBES C1–C4, vestibulares — mapeando honestamente o que cada lente determinística mede e o que pertence exclusivamente à consciência crítica do estudante, sem nota simulada, com CSP SHA-256 exato, Fio Dourado e moldura Real Gabinete);
    - `assets/library/banner-redacao-provas.webp` (`1120×520`, arte original em guache/giz dedicada à Biblioteca Mário de Andrade, automaticamente incluída nos 63 assets do Service Worker bunker);
    - Registro em `src/ui/academia.js` preservando intactas todas as recomendações automáticas anteriores.
  - **Auditoria de release & E2E de navegador:**
    - `tests/release-auditoria-31-12.cjs` (90 execuções = 18 lentes × 5 manuscritos multi-gênero, 516 leituras válidas, 0 falsos positivos normativos, ~118 ms, 0 mutações, 100% offsets UTF-16 exatos);
    - `tests/academia-e-integracao.cjs`, `tests/pack-exemplos-humanos.cjs`, `tests/pack-guias-e-acabamento.cjs`, `tests/pertinencia.cjs`, `ptbr/teste-painel.js` e `tests/ptbr-browser.cjs` alinhados às 18 lentes e à interface humanizada (incluindo cobertura E2E real para `regencia`, `coesao` e `/academia/redacao-e-provas.html`).
  - **Governança sincronizada:**
    - `docs/jornada/plano-voo.json` (`M04`, `M05`, `M06` → `DONE`, **Plano v4 `23/25 DONE`**), `docs/jornada/estado.json` (versão 64), derivados regenerados via `ferramentas/gerar-plano-voo.py` e `ferramentas/gerar-jornada.py`, `docs/jornada/TIER-PRIORIDADES.md`, `AGENTS.md` e `docs/PLANO-RELEASE-31-12.md`.
- **Verificação:** `npm run build && npm run build:check` OK (7 arquivos); `npm test` **91/91 verificações essenciais OK**; `npm run test:browser` (Chromium real, incluindo PWA offline, portátil `escrevaral.html`, 3 larguras 1366/390/320 px, `regencia`, `coesao` e `academia/redacao-e-provas.html`) **OK**.
- **Próximo passo natural do projeto (`tier`):** **Tier 4 — Item 14 (`Q02`)**: Avaliação reservada blindada + **Beta Fechado de 15 dias** com escritores e estudantes (ENEM/PAEBES). (Item 12 `A02` IndexedDB permanece condicional apenas se pós-v1 exigir pacotes de centenas de MB.)

### Acabamento Pré-Beta — Mini Plano Final (28/12/2026)
- **Etapa 1 — Vistoria Visual Real (`d9d1fb07` · CI `✓` 39s · Pages `✓` 42s):** inspeção de 16 prints reais no Chromium (1366/390 px, claro/escuro) com 7 correções aplicadas (botão *Fechar painel* mobile, `.section-heading` mobile nos 16 guias Academia, cartão do Dicionário acima do rodapé, cartão Panorama em *Coesão*, cabeçalho *Subordinação*, separadores mobile e guarda `registration` no offline → 0 `pageerrors`).
- **Etapa 2 — Dicionário Elaborado & Ficha Técnica (`0096167d` · CI `✓` 34s · Pages `✓` 54s):** 124 verbetes técnicos em 6 áreas (`resources/pt-BR/local/glossario-tecnico.js`), faixa prosódica automática (sílabas + tônica), marcas de uso do P01, `Ver todas (N)`, sinônimos clicáveis com histórico `←`, painel `Ficha técnica` (morfologia, prosódia/rima, função em Coesão e referência ortográfica/AO 1990) e `tests/dicionario-tecnico.cjs`.
- **Etapa 3 — Pré-voo do Beta Fechado (`Q02`):** avaliação reservada blindada (`ptbr/corpus/avaliacao-reservada-q02.json` + `tests/avaliacao-reservada-q02.cjs` — 18 lentes × 8 manuscritos inéditos = 144 execuções, 0 falsos positivos em 7 textos limpos, 8/8 deslizes detectados) + `docs/KIT-BETA-FECHADO.md` (3 convites por perfil, roteiro de 10 min, 5 perguntas de retorno e tabela dos 15 dias). **Produto pronto para iniciar os 15 dias de Beta Fechado!**

---

## 4. Prompt Curto para Troca de Conta / Novo Chat

Quando trocar de conta ou abrir um chat novo, cole exatamente isto:

```text
Leia AGENTS.md, docs/PLANO-RELEASE-31-12.md e docs/CONTEXTO-RELEASE-31-12.md.
Execute apenas o próximo lote TODO seguindo todas as 5 travas anti-alucinação.
Ao concluir, atualize a tabela de docs/PLANO-RELEASE-31-12.md e o Diário de Passagem de Bastão em docs/CONTEXTO-RELEASE-31-12.md, faça commit/push na main, confira CI e me diga qual modelo usar no próximo lote.
```
