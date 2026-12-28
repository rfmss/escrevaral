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
- **Status:** `DONE`
- **Entregues:**
  - `packages/cofre/src/lentes/pontuacao-editorial.js` *(novo, ES5 estrito, sem DOM/Storage/rede)* — implementa:
    - `PTBR-PON-003`: espaço horizontal antes de `, . ; : ? !` (usa máscara sentinela `\u0007` sobre regiões protegidas para nunca confundir citação/código mascarado com espaço; ignora reticências, `.5` e `:)`);
    - `PTBR-PON-004`: sinal `, ; : ? !` (e `.` com guarda rigorosa de >=2 letras + Maiúscula+minúsculas + exclusão de abreviações) colado à palavra seguinte sem espaço (ignora `3,14`, `14:30`, `v1.0`, `index.html`, `E.U.A.`, `Dr.Silva`, `...então`);
    - `PTBR-PON-005`: espaços múltiplos internos na linha (ignora indentação, tabelas com `|` ou `\t`, e citações/código mascarados com `\u0007`);
    - `PTBR-PON-006`: parênteses `(...)` e colchetes `[...]` desbalanceados por parágrafo (ignora marcadores de lista `1)`, `a)` e emoticons `:)`, `;)` / `:(`);
    - `PTBR-PON-007`: aspas `“...”`, `«...»` e `"..."` abertas/sem par no parágrafo (mascara apenas código/URL/e-mail, respeita citação multiparágrafo quando o próximo parágrafo reabre a mesma aspa, ignora polegadas `12"` e apóstrofos);
    - `PTBR-PON-008`: **vírgula única separando sujeito simples/composto/paciente e predicado**, com prova positiva dupla via `E.syntaxRelations.analyze` (`M03`), exclusão rigorosa de vocativos, apostos (2+ vírgulas), adjuntos/predicativos antepostos, orações reduzidas/subordinadas, coordenação, diálogos e citações.
  - `packages/cofre/src/protecao-e-ortografia.js` — delega `E.editorialPunctuation.analyze(text, cap - out.length)` no final de `builtin('pontuacao')`, preservando `PTBR-PON-001`/`002` e o teto `cap`.
  - `build/modules.json` — `pontuacao-editorial.js` adicionado logo após `estudio.js` em `sourceOrder` e `cofre` (antes de `src/editor/contrato-analise.js` / `contagem.js` para manter `tests/cofre-portabilidade.cjs` e `tests/lexico-v1-m01.cjs` alinhados).
  - `tests/m05-pontuacao.cjs` — valida ES5 (`acorn`), positivos de `PTBR-PON-001..008` (9 construções sujeito-verbo incluindo composto, passiva, locução e negação), 22 abstenções sintáticas obrigatórias, armadilhas tipográficas, UTF-16/NFD e os 5 manuscritos limpos do corpus multi-gênero (0 falsos positivos).
  - Distribuições regeneradas via `npm run build`.
- **Verificação:** `npm run build && npm run build:check` OK (7 arquivos); `node tests/m05-pontuacao.cjs` OK; `npm test` **87/87 OK** (incluindo `COFRE OK` e `Q01 OK`).
- **Ressalvas para o Lote 3:**
  - Ao adicionar novo módulo ES5 no Cofre (ex.: `packages/cofre/src/lentes/regencia-registro.js`), colocá-lo em **ambas** as listas `sourceOrder` e `cofre` de `build/modules.json` logo após `pontuacao-editorial.js` (sempre antes de `src/editor/contrato-analise.js` e `packages/cofre/src/contagem.js`).
  - **Cuidado com a UI do painel (`ptbr/painel.js`) e testes de UI/E2E (`tests/ptbr-browser.cjs`, `tests/pack-guias-e-acabamento.cjs`, `tests/pack-exemplos-humanos.cjs`):** no Lote 3, registre a nova lente `regencia` no Cofre e valide-a por completo via `vault.analyze('regencia', ...)` em `tests/m05-consolidacao.cjs`; deixe a exposição conjunta de `regencia` + `coesao` em `ptbr/painel.js`, `ptbr/leitura-visual.js`, `E.lensCatalog` e `tests/ptbr-browser.cjs` para o **Lote 6** (evitando tocar em testes de painel duas vezes).
  - Em `packages/cofre/src/lentes/concordancia-crase.js`, lembrar que no Cofre puro (sem app) `E.lexicoP01` pode ser `undefined` — sempre checar `E.lexicoP01 && typeof E.lexicoP01.peekPos === 'function'` e usar `E.lookupMorphology` (PortiLexicon) como camada síncrona garantida!
  - Regras de registro coloquial (`PTBR-PRN-001`, `PTBR-PRN-002`) **nunca** podem disparar em linhas de diálogo (`^\s*[—–-]`) nem dentro de regiões protegidas (`E.protectedText`).
- **Próximo passo:** **Lote 3** — Crase proibitiva completa (`PTBR-CRA-004..006`) + Concordância ligada a PortiLexicon/P01 + Nova lente `regencia` (Regência clássica, 4 Porquês inequívocos e Espelho de Registro/Pronomes) + `ptbr/CONVENCOES-V1.md` + `tests/m05-consolidacao.cjs` (**fecha `M05 / P07`**).
- **Modelo recomendado para o Lote 3:** **Alto / Pro (High)** — regras determinísticas com listas fechadas e corpus de contrastes bem delimitado.

---

## 4. Prompt Curto para Troca de Conta / Novo Chat

Quando trocar de conta ou abrir um chat novo, cole exatamente isto:

```text
Leia AGENTS.md, docs/PLANO-RELEASE-31-12.md e docs/CONTEXTO-RELEASE-31-12.md.
Execute apenas o próximo lote TODO seguindo todas as 5 travas anti-alucinação.
Ao concluir, atualize a tabela de docs/PLANO-RELEASE-31-12.md e o Diário de Passagem de Bastão em docs/CONTEXTO-RELEASE-31-12.md, faça commit/push na main, confira CI e me diga qual modelo usar no próximo lote.
```
