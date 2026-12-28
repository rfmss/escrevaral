# Plano de Release — Escrevaral (28/12/2026 → 31/12/2026 12h)

- **Base inicial:** `main` @ `3d36cf0f` (Plano v4 `20/25 DONE`, 85 verificações essenciais + 11 suítes E2E)
- **Janela de execução:** 28/12/2026 11:00 → 31/12/2026 12:00 (horário de Brasília)
- **Propósito:** Elevar a maturidade real das engines de português brasileiro a um nível profundo e confiável para escritores (dos 15 aos 75 anos) **e** estudantes em provas anuais (ENEM, PAEBES, vestibulares), mantendo 100% a Alma do Escrevaral.
- **Método:** Execução passo a passo em **6 lotes pequenos, isolados e verificáveis** (1 lote por etapa = 1 escopo fechado = 1 commit verificado na `main`, com atualização do log de continuidade e indicação do modelo para o próximo lote), pensado para suportar troca de modelo e de conta sem perda de contexto.
- **Documento acessório obrigatório:** `docs/CONTEXTO-RELEASE-31-12.md` (log completo de decisões, mapa factual anti-alucinação e diário de passagem de bastão entre contas/chats).

---

## 1. Princípios Invioláveis (obrigatórios em todos os lotes)

1. **Manuscrito imutável:** nenhuma lente corrige, substitui, pontua ou altera automaticamente o texto do autor.
2. **Sem "nota simulada" nem charlatanismo:** o Escrevaral **nunca** finge dar nota (ex.: "880/1000") nem julgar fuga ao tema, repertório sociocultural ou direitos humanos (ENEM C2/C3/C5; PAEBES C2). Entrega radiografia determinística honesta e deixa o juízo crítico com o escritor/estudante.
3. **Respeito à variação e à ficção:** observações de registro (ex.: próclise em início de frase, `chegar em`, marcas de oralidade) usam severidade `informação`, tom descritivo (*"registro coloquial; na norma formal de provas/textos editoriais..."*) e **nunca** disparam dentro de regiões protegidas (aspas, código, URLs) ou linhas de diálogo (`—`, `–`, `- `).
4. **Abstenção antes de chute:** 0% de heurística por distância de edição (Levenshtein) ou adivinhação de classe por sufixo. Na dúvida, silêncio honesto.
5. **Piso ES5 e bunker offline:** todo código no Cofre (`packages/cofre/`, `ptbr/`, `resources/`) usa **ES5 estrito**, sem DOM, sem `localStorage`, sem rede (`connect-src 'none'`). Nunca editar `index.html`, `escrevaral.html`, `service-worker.js` ou `assets/` manualmente — gerar sempre com `npm run build`.
6. **Offsets UTF-16 exatos:** todo achado precisa satisfazer `text.slice(f.start, f.end) === f.snippet`, inclusive sob normalização NFD.

---

## 2. Protocolo Anti-Alucinação ("Aprender a Aprender")

Nenhum lote pode ser marcado como `DONE` sem passar pelas **5 travas**:

1. **Trava do Oráculo Anti-Colisão:** `node ferramentas/validar-listas-ptbr.cjs` (criado no Lote 1) deve retornar saída `0`, garantindo que **nenhuma** entrada de ortografia ou acentuação colide com palavras válidas nas 92.148 chaves do P01, 3.220 formas do PortiLexicon ou 179 lemas da OWN-PT, nem com o corpus de contrastes.
2. **Trava do Corpus Primeiro:** cada lote cria/atualiza seu corpus de contrastes (casos positivos **e** armadilhas de abstenção obrigatória) **antes** de fechar as regras.
3. **Trava de Fronteira de Arquivos:** cada lote só edita os arquivos listados na sua seção (e `build/modules.json` quando explicitado).
4. **Trava de Integridade Local:** ao fim de cada lote, rodar obrigatoriamente:
   ```bash
   npm run build && npm run build:check && npm test
   ```
   (No Lote 6, rodar também `npm run test:browser`.)
5. **Trava de Commit e Rastreabilidade:** commitar o lote isolado na `main`, atualizar a tabela da Seção 3 com o SHA real **e** registrar a passagem de bastão em `docs/CONTEXTO-RELEASE-31-12.md` (Seção 3), fazer `git push` (autorizado na decisão vigente de 08/10/2026), conferir o status do CI/Pages e indicar explicitamente ao autor o **modelo recomendado para o próximo lote**.

---

## 3. Painel de Controle dos 6 Lotes

| Lote | Janela alvo | Foco e marco | Modelo recomendado | Status | Commit |
| --- | --- | --- | --- | --- | --- |
| **Lote 1** | 28/12 | Oráculo anti-colisão P01 + Corpus multi-gênero + Ortografia & Acentuação v1 | Alto / Pro (guiado pelo Oráculo) | `DONE` | `39aba7e2` (CI/Pages ✓) |
| **Lote 2** | 28/12–29/12 | Pontuação editorial v1 + Vírgula sujeito-verbo via M03 | Raciocínio Máximo (XHigh) | `DONE` | `02053b11` (CI/Pages ✓) |
| **Lote 3** | 29/12 | Crase completa + Concordância P01 + Regência, Porquês e Registro (**fecha `M05`**) | Alto / Pro | `DONE` | `03c02379` (CI/Pages ✓) |
| **Lote 4** | 30/12 manhã | Nova lente `Coesão e conectivos` + Queísmo + Anatomia de parágrafos (**fecha `M06` v1**) | Alto / Pro | `DONE` | `bcb86f31` (CI/Pages ✓) |
| **Lote 5** | 30/12 tarde | Subordinação ampliada: explicativas, `que` integrante vs. relativo, adverbiais (**fecha `M04` v1**) | Raciocínio Máximo (XHigh) | `DONE` | `23bcc4c6` (CI/Pages ✓) |
| **Lote 6** | 31/12 até 12h | Polimento do *Examinar* + Guia Redação & Provas (ENEM/PAEBES) na Academia + Auditoria de Release | Raciocínio Máximo (XHigh) | `DONE` | ver `git log` (Lote 6) |

> **Por que essa divisão de modelos?**
> - **Lotes 2, 5 e 6** envolvem fronteiras sintáticas delicadas (aposto vs. vírgula entre sujeito e verbo; `que` relativo vs. integrante; auditoria final multi-gênero) — exigem **raciocínio máximo** para garantir zero falso positivo.
> - **Lotes 1, 3 e 4** são determinísticos e blindados pelo Oráculo Anti-Colisão + corpus fechado — um modelo **Alto / Pro** executa com velocidade e segurança máxima. **Evitar modelos muito leves (`flash_lite`)** na formulação de regras linguísticas ou redação de guias pedagógicos.

---

## 4. Especificação Detalhada por Lote

### Lote 1 — Oráculo Anti-Colisão + Corpus Multi-Gênero + Ortografia & Acentuação v1

**Objetivo:** construir a malha de segurança determinística ("aprender a aprender") e elevar `ortografia` (de 6 → ~150+ formas inequívocas + pré-AO 1990) e `acentuacao` (de 6 → ~120+ formas inequívocas sem pares mínimos).

- **Arquivos a criar/editar:**
  - `ferramentas/validar-listas-ptbr.cjs` *(novo)* — carrega todos os 64 blocos de `resources/pt-BR/lexico-ptbr/` + `resources/pt-BR/portilexicon/flexoes.js` + `resources/pt-BR/own-pt/lexico.js` e valida:
    1. Nenhuma chave de `PTBR-ORT-001`, `PTBR-ORT-002` (pré-AO 1990) ou `PTBR-ACE-001` existe como palavra válida no P01/PortiLexicon/OWN-PT (exceto marcação explícita de pré-AO se houver).
    2. Toda forma de referência (`value`) em `PTBR-ORT-*` e `PTBR-ACE-*` é grafia PT-BR válida (conferida contra o acervo ou lista explícita de exceções auditadas como locuções `com certeza`, `de repente`).
    3. Zero duplicatas, zero pares mínimos proibidos (`esta`, `pode`, `pais`, `sabia`, `ate`, `publico`, `duvida`, `musica`, `numero`, `titulo`, `dialogo`, `codigo`, `pratica`, `critica`, `fabrica`, `seria`, `pelo`, `para`, `por`, `como`, `tem`, `vem`, `de`, `nos`, `mais`, `mas`, `mal`, `mau`, `traz`, `tras`, `agente`, `concerto`, `conserto`, `sessao`, `secao`, `cessao`, `comprimento`, `cumprimento`, etc.).
  - `ptbr/corpus/release-multigenero.json` *(novo)* — 5 manuscritos sintéticos realistas (sem direitos autorais de terceiros):
    1. Conto literário com diálogos em travessão e escolhas estilísticas legítimas;
    2. Redação dissertativo-argumentativa padrão ENEM (4 parágrafos, ~28 linhas);
    3. Narrativa escolar padrão PAEBES;
    4. Poema rimado/metrificado;
    5. Ensaio crítico com citações entre aspas e código inline.
  - `resources/pt-BR/local/conhecimento.js` — expandir `PTBR-ORT-001` (grafias inequívocas de alta frequência), criar `PTBR-ORT-002` (formas pré-Acordo Ortográfico 1990 inequívocas: `idéia`, `assembléia`, `platéia`, `heróico`, `jóia`, `vôo`, `enjôo`, `crêem`, `lêem`, `vêem`, `dêem`, trema em `freqüente`, `cinqüenta`, `tranqüilo`, `lingüiça`, `seqüestro`, hífens abolidos como `auto-escola`, `anti-social`, `extra-oficial`, `infra-estrutura`, `contra-regra`, `mini-saia`) e expandir `PTBR-ACE-001` (palavras sem acento 100% livres de homografia).
  - `tests/m05-ortografia-acentuacao.cjs` *(novo)* — testa positivos, negativos/pares mínimos, proteção de aspas/maiúsculas/código, offsets UTF-16/NFD e executa a checagem do Oráculo Anti-Colisão dentro da suíte!
- **Critério de aceite (`DONE`):** Oráculo passa com 0 colisões; >= 140 entradas em ortografia+pré-AO; >= 100 entradas em acentuação; 0 falsos positivos no corpus limpo multi-gênero; `npm run build && npm run build:check && npm test` verdes.

---

### Lote 2 — Pontuação Editorial v1 + Vírgula entre Sujeito e Predicado (via M03)

**Objetivo:** transformar a lente `pontuacao` (hoje só `,,` e `;;`) em uma lente editorial e sintática de alto nível, incluindo a regra mais temida da C1 do ENEM com **zero falso positivo**.

- **Arquivos a criar/editar:**
  - `resources/pt-BR/local/conhecimento.js` — manter `PTBR-PON-001` (`,,`) e `PTBR-PON-002` (`;;`), adicionar regras mecânicas limpas:
    - `PTBR-PON-003`: espaço antes de `, . ; : ? !` (ignorando `...`, início de linha e trechos protegidos).
    - `PTBR-PON-004`: sinal `, ; : ? !` colado diretamente a letra seguinte sem espaço (ignorando decimais `3,5`, horários `14:30`, abreviações `v1.0`, URLs/código protegidos).
    - `PTBR-PON-005`: espaços consecutivos (`  +`) no interior da frase (nunca indentação no início da linha).
  - `packages/cofre/src/lentes/pontuacao-editorial.js` *(novo, ES5 puro — adicionar em `build/modules.json` em `sourceOrder` e `cofre` logo após `ptbr/relacoes-sintaticas.js`)* ou extensão em `packages/cofre/src/protecao-e-ortografia.js` (preferir módulo dedicado pequeno para não sobrecarregar `protecao-e-ortografia.js`):
    - `PTBR-PON-006`: parênteses `(...)` ou colchetes `[...]` abertos sem fecho (ou fecho sem abertura) dentro do parágrafo, fora de código/aspas.
    - `PTBR-PON-007`: aspas (`"`, `“”`, `«»`) abertas sem fecho até o fim do parágrafo.
    - `PTBR-PON-008` *(joia estrutural via M03)*: **vírgula única separando sujeito simples e predicado** (ex.: *"O menino atento, leu o livro."*, *"A escola pública, precisa de investimento."*):
      - **Algoritmo ultra-conservador:** só dispara em sentença com **exatamente 1 vírgula**, fora de diálogo/aspas, onde:
        1. A sentença original **não** é reconhecida como vocativo (`PTBR-REL-013`), aposto (`PTBR-REL-014`), adjunto deslocado (`-adjunto-ini`) nem coordenação/subordinação;
        2. Ao testar em cópia de trabalho a remoção daquela única vírgula com `E.syntaxRelations.analyze`, o motor `M03` reconhece **1 única construção** com `Sujeito` terminando exatamente antes da vírgula e `Núcleo verbal` / `Verbo de ligação` / `Locução verbal` começando exatamente logo após a vírgula!
        3. **Exclusões obrigatórias:** se o trecho antes da vírgula puder ser vocativo (nome próprio isolado, pronome de tratamento, chamamento), se houver 2+ vírgulas (aposto/adjunto intercalado), se o trecho antes começar por preposição/conjunção/advérbio (`Ontem,`, `No Brasil,`, `Portanto,`, `Embora...`) → **abstenção obrigatória**.
  - `tests/m05-pontuacao.cjs` *(novo)* — positivos e bateria pesada de armadilhas (`Ontem, o menino leu.`, `Maria, venha cá.`, `O autor, cansado, parou.`, `3,14`, `14:30`, `...`, código inline, citações longas, NFD).
- **Critério de aceite (`DONE`):** 0 falsos positivos em todas as armadilhas de vocativo, aposto, adjunto anteposto, decimais, horários e no corpus multi-gênero limpo; `PTBR-PON-008` detecta sujeito+vírgula+verbo com precisão cirúrgica; build e `npm test` verdes.

---

### Lote 3 — Crase Completa + Concordância via P01 + Regência, Porquês e Registro (Fecha `M05`)

**Objetivo:** fechar oficialmente o marco **`M05` (Convenções da primeira versão — `P07`)** com cobertura útil de verdade para escritores e estudantes (ENEM C1 / PAEBES C1).

- **Arquivos a criar/editar:**
  - `resources/pt-BR/local/maturacao.js` — ampliar listas determinísticas (`craseInfinitives`, `craseMasculines`, `craseForbiddenPronouns`, `craseRepeatedPairs`, regras curadas de regência e marcas de registro).
  - `packages/cofre/src/lentes/concordancia-crase.js`:
    - **Crase (`crase`):** manter `PTBR-CRA-001/002/003` e adicionar:
      - `PTBR-CRA-004`: `à` (singular) antes de substantivo/adjetivo plural inequívoco (ex.: `à pessoas`, `à ideias`, `à vezes` → conferir `a ...` ou `às ...`), usando `pluralNouns` + `E.lookupMorphology` / `peekPos` (P01).
      - `PTBR-CRA-005`: `à` em locuções de palavras repetidas (`frente à frente`, `cara à cara`, `dia à dia`, `passo à passo`, `lado à lado`, `gota à gota`, `pouco à pouco`, `mão à mão`, `olho à olho`).
      - `PTBR-CRA-006`: `à` antes de artigos indefinidos (`um/uma/uns/umas`) e pronomes que rejeitam crase (`esta/este/essa/esse/isso/isto/quem/ninguém/alguém/tudo/nada/cada/qualquer/cujo/cuja`).
    - **Concordância (`concordancia`):**
      - Ampliar `nominalTail` para consultar também `E.lookupMorphology` (PortiLexicon) e `E.lexicoP01.peekPos` quando disponível (além dos 57 substantivos fixos), liberando substantivos plurais literários/acadêmicos (`desafios`, `políticas`, `direitos`, `escolas`, `investimentos`, `caminhos`, `recursos`, etc.).
      - Aceitar cláusulas com `haver/existir/fazer` também após pontuação interna ou conjunção coordenativa/integrante (`que houveram problemas`, `porque existem...`), mantendo abstenção em diálogos e usos pessoais de `haver`.
    - **Regência, Porquês e Registro (dentro de `concordancia-crase.js` ou módulo ES5 dedicado `packages/cofre/src/lentes/regencia-registro.js` registrado em `build/modules.json` como lente `regencia` — decisão: criar lente dedicada `regencia` = "Regência, porquês e registro" no grupo `'Revisar a escrita'` para não misturar papéis nem sobrecarregar `concordancia`!):**
      - `PTBR-REG-001`: `prefiro ... do que ...` / `preferir ... do que ...` (norma culta: `preferir X a Y`).
      - `PTBR-REG-002`: `implicar em` (ex.: `implica em`, `implicam em`, `implicou em` no sentido de acarretar — norma editorial: transitivo direto).
      - `PTBR-REG-003`: `assistir o/os/a/as` **exclusivamente** diante de lista fechada de objetos de espetáculo/mídia (`filme`, `filmes`, `série`, `séries`, `jogo`, `jogos`, `peça`, `peças`, `espetáculo`, `concerto`, `aula`, `palestra`, `sessão`, `novela`, `programa`, `documentário`, `show`, `vídeo`) — jamais em `assistir o paciente/médico/direito`.
      - `PTBR-REG-004`: `obedecer o/os/a/as` / `desobedecer o/os/a/as` (norma editorial: transitivo indireto `obedecer a`).
      - `PTBR-PRQ-001`..`003` *(os 4 porquês em contextos 100% inequívocos)*:
        - `por que` imediatamente antes de `?`, `!`, `.`, `;`, `,` no fim de frase → conferir `por quê`;
        - artigo + `porque` (`o porque`, `um porque`, `os porques`, `esse porque`) → conferir `porquê` / `porquês`;
        - `porquê` sem determinante anterior (`artigo/pronome/numeral/adjetivo`) → conferir se cabe `porque` ou `por que`.
      - `PTBR-PRN-001`: início de período (fora de diálogo e aspas!) com pronome oblíquo átono (`Me `, `Te `, `Se `, `Nos `, `Lhe `, `Lhes `) seguido de verbo finito conhecido → severidade `informação`, explicando que é usual na fala brasileira e literária, mas em redações formais/provas a norma prescreve ênclise ou reestruturação.
      - `PTBR-PRN-002`: registro coloquial em texto formal (fora de diálogo e aspas!): `chegar no/na/em` + lugar delimitado, `namorar com`, `pra` / `pro` / `tá` / `né` / `tipo assim` → severidade `informação`, **nunca erro**, convidando a conferir adequação ao gênero (crônica/diálogo vs. redação ENEM/PAEBES).
  - `ptbr/CONVENCOES-V1.md` *(novo)* — documentação formal de encerramento de **`M05` (`P07`)**, nos moldes de `ptbr/SINTAXE-V1.md`.
  - `tests/m05-consolidacao.cjs` *(novo)* — corpus fechado de contrastes (positivos + abstenções obrigatórias: diálogos, aspas, `assistir o paciente`, `por que você veio?`, `o porquê`, `chegar em casa` dentro de fala com `—`, etc.).
- **Critério de aceite (`DONE`):** 0 erradas no corpus fechado M05; zero disparo de registro dentro de diálogos ou aspas; `M05` pronto para marcar `DONE`; build e `npm test` verdes.

---

### Lote 4 — Nova Lente `Coesão e conectivos` (`M06` v1 — Ouro para ENEM C4, PAEBES C4 e Escritores)

**Objetivo:** entregar a primeira lente de coesão textual determinística 100% offline do Escrevaral (fechando o recorte v1 de `M06 / P08` sem fingir semântica neural).

- **Arquivos a criar/editar:**
  - `resources/pt-BR/local/coesao.js` *(novo, ES5 puro — adicionar em `build/modules.json` em `sourceOrder` e `cofre`)*:
    - Inventário curado e classificado de **~120 conectivos e operadores argumentativos** em 9 famílias explícitas (com referências gramaticais Cunha & Cintra / Koch):
      1. `adicao` (*além disso, ademais, outrossim, somado a isso, igualmente, ainda mais...*),
      2. `oposicao` (*porém, contudo, todavia, entretanto, no entanto, em contrapartida, por outro lado, não obstante, embora, apesar disso...*),
      3. `conclusao` (*portanto, logo, assim, dessa forma, desse modo, diante disso, por conseguinte, em suma, enfim, em conclusão...*),
      4. `causa` (*porque, visto que, uma vez que, já que, dado que, porquanto, em virtude de, devido a...*),
      5. `consequencia` (*de modo que, de forma que, tanto que, por isso, consequentemente...*),
      6. `finalidade` (*a fim de que, para que, com o intuito de, com o objetivo de...*),
      7. `condicao` (*caso, desde que, contanto que, a menos que, salvo se...*),
      8. `tempo_sequencia` (*primeiramente, em primeiro lugar, em seguida, posteriormente, por fim, inicialmente, simultaneamente, enquanto isso...*),
      9. `retomada_explicacao` (*isto é, ou seja, a saber, por exemplo, sob essa ótica, nesse sentido, nesse contexto, nessa perspectiva, sob esse viés...*).
  - `packages/cofre/src/lentes/coesao.js` *(novo, ES5 puro — adicionar em `build/modules.json` em `sourceOrder` e `cofre`)* — registra lente `id: 'coesao'`:
    - `PTBR-COE-001` (**Panorama estrutural de parágrafos e extensão**): conta parágrafos úteis, períodos por parágrafo, estimativa de linhas em folha padrão de 30 linhas (~60–65 caracteres por linha), total de conectivos por família, e identifica parágrafos longos compostos por 1 único período (`>= 45` palavras sem ponto final interno) ou texto em bloco único (`>= 180` palavras em 1 só parágrafo).
    - `PTBR-COE-002` (**Mapa de operadores interparágrafos**): examina a abertura de cada parágrafo a partir do 2º (primeiras 6 palavras) e reporta qual operador/família abre cada parágrafo — destacando de forma neutra quando um parágrafo de prosa dissertativa/longa (`>= 3` parágrafos) não traz conector explícito na abertura (*"na prosa literária isso é recurso comum; em redações dissertativas como ENEM C4, vale verificar se o elo entre parágrafos está claro"*).
    - `PTBR-COE-003` (**Repetição próxima do mesmo operador/conectivo**): alerta quando o mesmo conectivo/operador aparece `>= 2` vezes no mesmo parágrafo (ou `>= 3` vezes em parágrafos contíguos) — sugerindo observar variedade sem prescrever substituição automática.
    - `PTBR-COE-004` (**Queísmo — cascata de `que`**): localiza frases com `>= 3` ocorrências de `que` fora de regiões protegidas (uma das travas de fluidez mais comuns em redações e rascunhos).
    - `PTBR-COE-005` (**Conectivo/operador identificado no texto**): ocorrências com spans exatos UTF-16 e metadado `metrics` / `feature` da família lógica, respeitando `cap` e regiões protegidas.
  - `ptbr/COESAO-V1.md` *(novo)* — escopo oficial, fontes (Ingedore Koch, Cunha & Cintra) e limites explícitos (não substitui leitura de coerência temática nem resolve anáforas pronominais complexas).
  - `tests/m06-coesao.cjs` *(novo)* — valida todos os 5 IDs, redação ENEM do corpus multi-gênero, conto com diálogos (não encher o saco de prosa curta), NFD, offsets UTF-16 e manuscrito imutável.
- **Critério de aceite (`DONE`):** Lente `coesao` integrada ao Cofre, validada sobre redação ENEM, narrativa PAEBES e conto literário; 0 mutação; build e `npm test` verdes.

---

### Lote 5 — Subordinação Ampliada (`M04` v1 — `P06`)

**Objetivo:** ampliar `ptbr/relativas.js` (hoje `relativas-2`, apenas 3 padrões restritivos sem vírgula) para entregar um recorte sólido e verificável de **`M04` (Subordinação da v1)**, ainda sob o princípio de **0 erradas e abstenção obrigatória em ambiguidades**.

- **Arquivos a criar/editar:**
  - `ptbr/relativas.js` (evoluir para `subordinacao-v1` mantendo o ID de lente `'relativas'` para 100% retrocompatibilidade com testes/E2E existentes, ampliando rótulo para *"Subordinação e relativas"* no painel):
    1. **Manter intactos** `PTBR-ORA-001` (`que`-sujeito restritiva), `PTBR-ORA-002` (`que`-OD restritiva), `PTBR-ORA-003` (`onde` locativo restritiva).
    2. `PTBR-ORA-004` (**Oração adjetiva explicativa entre vírgulas**): antecedente + `, que ... ,` + predicado da principal — validado via `probeSubject` / `probeObject` (reaproveitando o rigor de `relativas-2`), distinguindo claramente `relativeType: 'explicativa'` de `'restritiva'` sem corrigir pontuação.
    3. `PTBR-ORA-005` (**Contraste `que` conjunção integrante — subordinada substantiva objetiva direta**): verbo declarativo/cognitivo explícito da lista fechada (`dizer`, `afirmar`, `declarar`, `saber`, `crer`, `acreditar`, `pensar`, `perceber`, `notar`, `descobrir`, `mostrar`, `provar`, `confirmar`, `explicar`, `sentir`, `reconhecer`, `concluir`, `garantir`) + `que` + oração subordinada válida via `E.syntaxRelations` — **contrastando explicitamente** que aqui `que` **não** retoma antecedente nominal (é conjunção integrante, não pronome relativo!).
    4. `PTBR-ORA-006` (**Subordinada adverbial por conjunção/locução inequívoca**): conjunções/locuções não-ambíguas de 5 valores (concessiva: `embora`, `conquanto`, `ainda que`, `mesmo que`; causal: `visto que`, `uma vez que`, `já que`; condicional: `caso`, `contanto que`, `desde que`; final: `a fim de que`, `para que`; temporal explícita: `assim que`, `logo que`, `antes que`, `depois que`) — tanto anteposta (com vírgula) quanto posposta, exigindo duas orações válidas ou núcleo verbal finito verificável e **abstendo-se** em `como`, `se`, `que` isolado ou construções truncadas.
  - `ptbr/SUBORDINACAO-V1.md` *(novo)* — consolidação de `M04 / P06` (alcances, fontes Cunha & Cintra / Bechara e exclusões obrigatórias).
  - `ptbr/corpus/m04-consolidacao.json` *(novo)* — corpus fechado de contrastes (positivos de relativas restritivas/explicativas, integrantes, adverbiais + abstenções obrigatórias para `que` ambíguo, `se`, `como`, `onde` fora de lugar, orações quebradas).
  - `tests/consolidacao-m04.cjs` *(novo)* — garante `0 erradas`, invariantes de grafo (`nodeId`, `parentId`, spans contidos, UTF-16/NFD) e preservação integral de `tests/ptbr-relativas.cjs` e `tests/pack-linguagem-fase1.cjs` / `fase2.cjs`.
- **Critério de aceite (`DONE`):** `0 erradas` no corpus fechado M04; todos os testes anteriores de relativas/sintaxe intactos; build e `npm test` verdes.

---

### Lote 6 — Polimento do *Examinar*, Guia Academia (ENEM/PAEBES/Vestibulares) & Auditoria de Release

**Objetivo:** costurar todas as 18 lentes (as 16 originais + `regencia` + `coesao`) numa experiência cristalina, democrática (15 a 75 anos) e auditada ponta a ponta antes das 12h de 31/12.

- **Arquivos a criar/editar:**
  - `resources/pt-BR/local/maturacao.js` — atualizar `E.lensCatalog` com todas as **18 lentes** e corrigir a descrição defasada de `sintaxe` (hoje ainda diz "só orações simples").
  - `ptbr/painel.js` — integrar `regencia` em `'Revisar a escrita'`, `coesao` em `'Observar o estilo'` (ou `'Entender uma frase'`), atualizar rótulos/descrições/atalhos rápidos (`quickLenses` incluindo `coesao` e `regencia`), atualizar botão de contexto da Academia quando o usuário estiver em `coesao`/`regencia`/`ortografia` para oferecer atalho pertinente, e tornar as mensagens de 0 achados ainda mais transparentes e acolhedoras.
  - `academia/redacao-e-provas.html` *(novo)* + registro em `src/ui/academia.js` (e verificar `tests/academia-e-integracao.cjs` para não quebrar as asserções de recomendações automáticas existentes!):
    - Guia editorial offline seguindo exatamente o estilo visual e `bridge.js`/`embedded.css` dos demais guias em `academia/`.
    - Conteúdo: como usar o Escrevaral para estudar e produzir redações para **ENEM (C1–C5)**, **PAEBES (C1–C4)** e **vestibulares**, mapeando **o que cada lente determinística mede de verdade** (`Ortografia`, `Acentuação`, `Pontuação`, `Crase`, `Concordância`, `Regência e porquês`, `Coesão e conectivos`, `Subordinação`, `Ritmo`, `Repetição`) e **o que pertence exclusivamente à consciência crítica do estudante** (tema, repertório, argumentação, proposta de intervenção) — com links interativos `bridge.js` para abrir diretamente as lentes no *Examinar*.
  - `tests/release-auditoria-31-12.cjs` *(novo)* — roda todas as 18 lentes sobre os 5 manuscritos reais de `ptbr/corpus/release-multigenero.json`, conferindo:
    - 0 exceções e 0 mutações do manuscrito;
    - 100% dos offsets UTF-16 válidos (`text.slice(start, end) === snippet`);
    - zero falsos positivos em textos limpos de referência;
    - tempo total de execução dentro do orçamento do piso conservador.
  - Atualização de governança e documentação:
    - `docs/jornada/plano-voo.json` → marcar `M05`, `M04` e `M06` (recorte v1) como `DONE` (`23/25 DONE`, restando apenas `A02` condicional e `Q02` Beta Fechado de 15 dias);
    - Rodar `python3 ferramentas/gerar-plano-voo.py` e `python3 ferramentas/gerar-jornada.py` (atualizando `docs/jornada/estado.json` se necessário);
    - Atualizar `docs/jornada/TIER-PRIORIDADES.md` e `AGENTS.md` com o novo estado de release.
- **Critério de aceite (`DONE`):**
  - `npm run build && npm run build:check` verdes;
  - `npm test` 100% verde (incluindo todas as novas suítes + `q01-simplicidade-acessibilidade.cjs`);
  - `npm run test:browser` (suítes E2E de navegador) 100% verde;
  - Push na `main` + confirmação de CI e GitHub Pages `success`.

---

## 5. Instrução de Retomada para Qualquer Chat, Modelo ou Conta

Se a sessão pausar, trocar de modelo ou trocar de conta antes de 31/12 12h, basta enviar ao agente:

> *"Leia `AGENTS.md`, `docs/PLANO-RELEASE-31-12.md` e `docs/CONTEXTO-RELEASE-31-12.md`. Execute apenas o próximo lote `TODO` seguindo todas as 5 travas anti-alucinação. Ao concluir, atualize a tabela de `docs/PLANO-RELEASE-31-12.md` e o Diário de Passagem de Bastão em `docs/CONTEXTO-RELEASE-31-12.md`, faça commit/push na `main`, confira CI e me diga qual modelo usar no próximo lote."*

O agente deve:
1. Ler `AGENTS.md`, `docs/CONTEXTO-RELEASE-31-12.md` e a Seção 3 deste arquivo para identificar o primeiro lote `TODO`.
2. Conferir `git status -sb` e `git log -n 3 --oneline`.
3. Executar **exclusivamente** aquele lote (nunca misturar 2 lotes no mesmo patch).
4. Nunca pular uma trava nem marcar `DONE` antes de `npm run build && npm run build:check && npm test` passarem e o commit estar publicado na `main`.
5. Encerrar com resumo enxuto (SHA, evidências de testes/CI) + **modelo recomendado para o próximo lote**.
