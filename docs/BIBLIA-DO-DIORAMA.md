# BÍBLIA DO DIORAMA — Escrevaral

> Manual para qualquer IA (ou pessoa) produzir **dioramas giratórios de lugares importantes da literatura brasileira**, em **ES5 puro**, para rodar até em navegadores antigos.
> Nasceu de uma deliberação com o Rafa Mass (dez/2026) e de um protótipo (`diorama-cora-coralina.html`, "v0") que provou o motor, mas errou a casa. Tudo aqui é lição aprendida.

---

## 0. Como usar este documento

- **Se você é uma IA:** leia tudo antes de escrever uma linha de código. As seções **3 (Contrato)** e **4 (Releitura)** são inegociáveis. Se uma instrução do usuário conflitar com elas, avise e pergunte.
- **Se você é o Rafa:** a seção **12** tem um briefing pronto para colar em qualquer IA. A seção **13** é a lista de conferência para aprovar o resultado.
- **Ordem de leitura rápida:** 1 → 2 → 3 → 5 → 12.

---

## 1. O que queremos (em um parágrafo)

Uma **maquete de papel animada** de um lugar que importa para a literatura brasileira (casa de escritor, biblioteca, cenário de romance). Ela aparece no navegador, **gira na horizontal** (e só isso), é **leve** (dezenas de KB), funciona em **aparelhos e navegadores antigos** e é sempre **uma releitura artística** do lugar, nunca uma cópia fotográfica. O truque central é **enganar pelo visual**: pouca engenharia, muita direção de arte.

---

## 2. A troca: o que ganhamos e a que abrimos mão

Esta tabela é a decisão mais importante do projeto. Quem a ignorar vai querer "melhorar" o diorama e quebrar o que o faz funcionar.

| Abrimos mão de… | Em troca ganhamos… |
|---|---|
| Fidelidade fotográfica | Estilo coeso (papercraft), que perdoa imperfeições e dispensa luz realista |
| Giro 360° garantido | Giro **limitado** ao que a referência cobre (ex.: ±35°), sem inventar o verso |
| 3D real (WebGL, three.js, malhas) | Roda em iPad 2012, Android 4, IE9+; sem GPU |
| Luz e sombra reais | Luz "falsa" barata (escurecer faces por ângulo) e sombras pintadas |
| Geometria extraída de mapas/satélite | Liberdade de desenhar o que importa; sem problema de termos de uso |
| Detalhe fino em tudo | Detalhe só nos **elementos-assinatura** do lugar |
| ES6+ e bibliotecas | ES5 puro, zero dependências, um único arquivo HTML |
| Pessoas e carros reais | Bonecos e silhuetas genéricos |
| Perfeição geométrica na ordenação | Ordenação simples por objeto (aceitamos raros erros de sobreposição) |

**Regra de ouro:** sempre que surgir a dúvida "vale a pena complicar?", a resposta padrão é **não**. Complicar só se o lugar deixar de ser reconhecível sem isso.

---

## 3. Contrato técnico (regras duras)

1. **ES5 puro.** Só `var` e `function`. **Proibido:** `let`, `const`, `=>`, template strings, `class`, `import/export`, `Promise`, `async/await`, `fetch`, spread/rest, destructuring, `Object.assign`, `Math.hypot`, `Array.from`, `includes`.
2. **Canvas 2D.** Sem WebGL, sem CSS 3D, sem SVG animado.
3. **Um único arquivo `.html`**, sem recursos externos: sem imagens, fontes, CDNs ou requisições. Texturas são **geradas por código** num canvas auxiliar (ou embutidas como data URI, só se necessário e pequenas).
4. **Alvo de compatibilidade:** iPad de 2012 (Safari antigo), Android 4.x, IE9+, Chrome/Firefox atuais. Se algo exige mais que isso, **não use**.
5. **Orçamento:** arquivo final **< 60 KB** de preferência; texturas individuais **≤ 1024 px** de lado; canvas **640×470** lógicos.
6. **Interação mínima:** arrastar (mouse e toque) gira; toque sem arrastar pausa/retoma; giro automático ligado por padrão; inércia suave ao soltar.
7. **Rotação só em torno do eixo vertical.** Sem inclinar, sem zoom, sem pan.
8. **Fallback:** se não houver `canvas.getContext`, mostrar texto simples e não quebrar.
9. **`requestAnimationFrame` com plano B** (`setTimeout`) e chamado como `RAF.call(window, fn)` (chamar a função solta dá "Illegal invocation" em alguns navegadores).
10. **Não usar `Date.now()` como fonte de verdade para animação longa sem limitar `dt`** (limitar a ~50 ms evita saltos ao voltar de aba).

---

## 4. Princípio criativo: a **releitura do artista**

Sempre faremos **"nossa releitura do lugar"**: como um desenho feito por um artista que olhou o lugar, entendeu o que o torna único e o redesenhou à sua maneira. **O artista é a IA.**

### 4.1 O que a releitura PRESERVA (obrigatório)
- **Silhueta e proporção** reconhecíveis (comprida e baixa? sobrado? torre?).
- **Contagem e ritmo das aberturas** (cinco janelas é cinco janelas; porta no meio é no meio).
- **Paleta fiel** ao tom geral (branco caiado ≠ ocre; verde-escuro ≠ azul).
- **Elementos-assinatura** (o que faz o lugar ser *aquele* lugar: uma ponte, um beiral, uma torre ao fundo, um portão).
- **A "cena-assinatura"**: o enquadramento que a pessoa reconheceria (ex.: a esquina com a ponte, e não a casa isolada num jardim inventado).

### 4.2 O que a releitura PODE inventar (livre)
- Estilização (papel recortado, contornos, textura de papel).
- Simplificação de detalhes secundários.
- Lados e fundos que a referência não mostra (de forma discreta, ou melhor: **não mostrar**, limitando o giro).
- Bonecos, árvores e objetos de cena genéricos.

### 4.3 O que a releitura NUNCA faz
- **Copiar uma foto** (nem usar como textura). Foto = **referência de leitura**, não matéria-prima.
- **Inventar o lugar** sem consultar referência. *(Este foi o erro nº 1 do protótipo v0: desenhei uma casa ocre genérica; a real é branca caiada com esquadrias verde-escuras.)*
- Usar **rostos/pessoas reais reconhecíveis** ou **marcas**.
- Fingir que tem mais informação do que tem: o que foi inventado deve ser **declarado** na ficha (seção 6).

### 4.4 Níveis de fidelidade (escolha o alvo)
- **F1 — Silhueta e cor:** reconhecível de longe.
- **F2 — + Elementos-assinatura:** reconhecível por quem conhece o lugar. **← alvo padrão.**
- **F3 — + Detalhes finos:** só se sobrar orçamento. Não persiga F3 antes de F2 estar perfeito.

---

## 5. O fluxo de trabalho (7 passos)

```
1 Escolher lugar e cena-assinatura
2 Buscar referências (Google)
3 Preencher a FICHA DO LUGAR
4 Decidir a cobertura angular (quanto ele gira)
5 Decompor em primitivas e orçar
6 Pintar texturas por código (papercraft)
7 Montar a cena, testar, aprovar (checklist da seção 13)
```

### Passo 1 — Escolher o lugar e a cena-assinatura
Defina em uma frase *o que a pessoa vê e reconhece* e *por que o lugar importa para a literatura*.
Ex.: "Casa de Cora Coralina (Cidade de Goiás): a casa baixa, caiada de branco, na esquina junto à pontezinha de guarda-corpo branco, com a torre da igreja ao fundo."

### Passo 2 — Buscar referências (Google)
**A IA deve pedir/fazer buscas e ler as imagens antes de desenhar.** Modelos de busca (troque `<lugar>` e `<cidade>`):

| Objetivo | Busca no Google |
|---|---|
| Fachada principal | `"<lugar>" fachada` |
| Visão geral | `"<lugar>" <cidade> fotos` |
| Só imagens livres | Google Imagens → **Ferramentas → Direitos de uso → Licenças Creative Commons** |
| Acervo livre | `site:commons.wikimedia.org "<lugar>"` |
| Outros lados | `"<lugar>" lateral`, `"<lugar>" fundos`, `"<lugar>" quintal` |
| Vista de cima/entorno | `"<lugar>" vista aérea` |
| Descrição técnica/história | `"<lugar>" tombamento IPHAN`, `"<lugar>" arquitetura` |
| Plantas/croquis/maquetes | `"<lugar>" planta baixa OR croqui OR maquete` |
| O que a obra diz do lugar | `"<lugar>" <nome do autor> literatura` |

**Regras da pesquisa:**
- Reúna **3 a 6** imagens, de **ângulos diferentes** sempre que possível.
- **Registre cada fonte** (URL, autor, licença) na ficha. Sem fonte, não entra.
- **Foto com marca d'água de banco de imagens** (ex.: Alamy, Shutterstock) **nunca** vira textura nem aparece no produto. Serve só para ler proporções, cores e elementos.
- Street View e mapas: **podem ser olhados** para entender o entorno; **não extraia** geometria nem imagens deles (ver seção 9).
- Se só houver **uma foto**, assuma giro curto (seção 5, passo 4).

**Como "ler" uma referência (checklist):**
1. Quantas aberturas (janelas/portas) e como estão espaçadas?
2. Qual a proporção largura × altura × profundidade? (Use uma janela ou porta como "régua": ~1 m de largura.)
3. Como é o telhado (quantas águas, beiral, cor)?
4. Cor dominante de parede, esquadrias, telhado, chão.
5. Quais 3 a 5 elementos-assinatura definem o lugar?
6. O que há de entorno marcante (água, ponte, torre, morro, árvores, postes)?

### Passo 3 — Preencher a FICHA DO LUGAR
Crie um arquivo `FICHA-<lugar>.md` com este modelo (a IA preenche **antes** de codar):

```markdown
# FICHA — <nome do lugar>
- Cidade/UF:
- Por que importa à literatura (1 frase):
- Cena-assinatura (1 frase):
- Fontes: (URL | autor | licença | o que mostra)
- Ângulos cobertos pelas fontes: (frente / lateral dir. / lateral esq. / fundos / aérea)
- Giro adotado: centro = __°, amplitude = ±__°  (justifique)
- Proporções (em unidades; 1 u ≈ 1 m): largura __, profundidade __, altura de parede __, altura de cumeeira __
- Aberturas: (nº, posição, tamanho; porta onde?)
- Paleta: parede __, esquadria __, telhado __, chão __, água __, destaque __   (máx. 10 cores)
- Elementos-assinatura: 1) … 2) … 3) …
- Entorno: (lista com tipo: volume | plano | sprite | chão pintado)
- INVENTADO por nós (declarar): …
- Fidelidade-alvo: F1 | F2 | F3
```

### Passo 4 — Decidir a cobertura angular (o giro)
**Nunca prometa 360° se não há referência.** Tabela de decisão:

| O que as fontes mostram | Giro permitido |
|---|---|
| 1 foto de frente | ±20° a ±25° |
| 1 foto em 3/4 (duas paredes visíveis) | ±30° a ±35° |
| Frente + uma lateral (fotos separadas) | ±45° |
| Quatro lados documentados | 360° |

- No modo automático, o giro vai e volta (**vai-e-vem**, `ang = centro + amplitude * sin(t)`).
- No arrasto, o ângulo é **limitado** à faixa; ao tocar o limite, desacelera (nada de "parede" seca).
- O verso fora da faixa **nunca aparece**. Isso é a nossa maior economia.

### Passo 5 — Decompor em primitivas e orçar
Toda a cena é feita de **cinco tipos** de coisa, do mais barato ao mais caro:

1. **Chão pintado** (uma textura só, com rio, caminho, calçamento, canteiros e flores já pintados).
2. **Sprites** (billboards): árvores, pessoas, postes, a torre ao fundo, arbustos. Não giram; só a posição gira.
3. **Planos texturizados** (fachadas, cercas, guarda-corpos desenhados como plano).
4. **Volumes simples** (caixas): paredes, muretas, bancos, ponte.
5. **Telhado** (dois ou mais planos inclinados) e **empenas** (triângulos).

**Orçamento por cena:** ≤ 12 volumes, ≤ 15 sprites, ≤ 6 texturas grandes. Se estourar, **simplifique**, não otimize.

### Passo 6 — Pintar texturas por código (estilo papercraft)
Receita única para tudo (coesão visual):
- **Cor base chapada** (sem degradê).
- **Ruído de papel:** centenas de retângulos 2×2 px com alfa 5–12%.
- **Contorno** de 2 px em marrom-escuro a ~60% nas aberturas e arestas importantes.
- **Sombras duras** (retângulos), nunca suaves.
- **Paleta limitada** (≤ 10 cores) definida na ficha.
- Texturas de repetição (telha, calçamento, água): padrões simples com 2 tons alternados + linhas de junta.
- Água: azul chapado + 20–30 traços curtos claros (`quadraticCurveTo`).

Cada textura é uma função `function wallTex(...) { var c = mk(w,h); ... return c; }` que devolve um `<canvas>`.

### Passo 7 — Montar, testar, aprovar
Monte as entidades (volumes, sprites), rode, gire em toda a faixa, e passe pelo checklist da seção 13.

---

## 6. Declarar o que foi inventado

Toda entrega traz, no fim da ficha, a lista **"INVENTADO por nós"**. Ex.: "Muro e portão do jardim: inventados (não aparecem nas fontes)". Isso é honestidade com a obra e com o leitor, e ajuda a próxima IA a corrigir quando surgir referência melhor.

---

## 7. O motor (como funciona, para reproduzir)

O motor é pequeno (~3 KB) e **não é 3D de verdade**. Ele usa um fato matemático: **numa projeção ortográfica, qualquer retângulo 3D vira um paralelogramo na tela**, e o Canvas 2D desenha paralelogramos com textura exata via `setTransform`. Sem triangulação, sem perspectiva falsa.

### 7.1 Coordenadas
- `x` à direita, `y` para cima, `z` em direção à câmera.
- Câmera fixa, elevada **30°** (`EL = Math.PI/6`).
- O mundo gira em torno de `y` pelo ângulo `ang`.
- Unidade: ~1 metro. Base (plinto) típica: 16 × 12 unidades.

### 7.2 Projeção
```js
var EL = Math.PI / 6, CE = Math.cos(EL), SE = Math.sin(EL);
var ca = Math.cos(ang), sa = Math.sin(ang);      // por quadro
function pt(x, y, z) {                           // preenche qx, qy
  var xr = x * ca + z * sa, zr = -x * sa + z * ca;
  qx = CX + S * xr;
  qy = CY - S * (y * CE - zr * SE);
}
```
`S` = escala em pixels por unidade (≈ 27 num canvas de 640 px). `CX, CY` = centro da cena na tela.

### 7.3 Face texturizada (a peça central)
Toda face é definida por **P0** (canto superior-esquerdo *visto de fora*), **U** (vetor para a direita) e **V** (vetor para baixo), mais a normal **n** (para luz).

```js
function face(f) {
  pt(P0.x, P0.y, P0.z);          var ax = qx, ay = qy;
  pt(P0+U);                       var ux = qx - ax, uy = qy - ay;
  pt(P0+V);                       var vx = qx - ax, vy = qy - ay;
  if (ux * vy - uy * vx <= 0) return;           // de costas: não desenha (culling)
  var w = tex.width, h = tex.height;
  ctx.setTransform(ux / w, uy / w, vx / h, vy / h, ax, ay);
  ctx.drawImage(tex, -0.6, -0.6, w + 1.2, h + 1.2);   // +0.6 px: esconde costuras
  // luz falsa: película escura proporcional ao ângulo
  ctx.fillStyle = "rgba(30,15,40," + (1 - shade) + ")";
  ctx.fillRect(-0.6, -0.6, w + 1.2, h + 1.2);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
```

### 7.4 Definição das faces de uma caixa (convenção testada)
Caixa com `x0..x1`, `z0..z1`, topo `y1`, largura `w`, profundidade `d`, altura `h`:

| Face | Normal | P0 | U | V |
|---|---|---|---|---|
| Frente | (0,0,+1) | (x0, y1, z1) | (w, 0, 0) | (0, −h, 0) |
| Direita | (+1,0,0) | (x1, y1, z1) | (0, 0, −d) | (0, −h, 0) |
| Trás | (0,0,−1) | (x1, y1, z0) | (−w, 0, 0) | (0, −h, 0) |
| Esquerda | (−1,0,0) | (x0, y1, z0) | (0, 0, d) | (0, −h, 0) |
| Topo | (0,+1,0) | (x0, y1, z0) | (w, 0, 0) | (0, 0, d) |

**Teste de sanidade:** com `ang = 0`, só a frente e o topo devem aparecer. Se aparecer o verso, as faces estão com U/V trocados.

### 7.5 Telhado de duas águas e empenas
- Cumeeira ao longo de `x`, altura `yt = h + r`. Inclinação `sl = r / (d/2)`.
- Beiral: `ez = d/2 + beiral`, `ey = −sl * ez`.
- Água da frente: `P0 = (x0 − o, yt, 0)`, `U = (w + 2o, 0, 0)`, `V = (0, ey, ez)`, `n ∝ (0, sl, 1)`.
- Água de trás: `P0 = (x1 + o, yt, 0)`, `U = (−(w + 2o), 0, 0)`, `V = (0, ey, −ez)`, `n ∝ (0, sl, −1)`.
- Empena (triângulo) em `x = ±w/2`: pontos `(x, h, ±d/2)` e `(x, yt, 0)`. **Ordem dos pontos** para o culling funcionar: direita `[(x1,h,z1), (x1,yt,0), (x1,h,z0)]`; esquerda `[(x0,h,z0), (x0,yt,0), (x0,h,z1)]`.
- Casas de telhado em quatro águas ou em L: componha com **vários planos** do mesmo tipo (cada água é um paralelogramo).

### 7.6 Luz falsa
A luz fica **parada** enquanto a cena gira (como num prato giratório). Gire a normal pelo mesmo `ang` e use:
```js
shade = 0.58 + 0.42 * Math.max(0, dot(normalGirada, L));   // L fixo, normalizado
```
Faces coloridas (sem textura) usam o `shade` para multiplicar a cor RGB; as texturizadas recebem a película escura.

### 7.7 Ordenação (algoritmo do pintor)
Cada objeto (casa, muro, ponte, sprite) tem uma âncora `(x, z)`. A cada quadro:
```js
e.k = -e.x * sa + e.z * ca;           // profundidade (maior = mais perto)
ents.sort(function (a, b) { return a.k - b.k; });   // desenha do fundo para a frente
```
Dentro de um volume convexo não há ordenação: o *culling* já resolve. **Limite conhecido:** sprites muito encostados numa quina podem sobrepor errado por um instante. Remédio: afastar o sprite.

### 7.8 Sprites (billboards)
- Largura em px = `larguraMundo * S`; altura = `largura * aspecto * CE` (achatada pela elevação).
- Âncora: base, centro. Desenhe antes uma **sombra** elíptica: `ctx.translate(qx,qy); ctx.scale(1, SE); arc(...)`.
- Árvores: 3 círculos sobrepostos com contorno (papel recortado) + tronco. Pessoas: cabeça, vestido trapezoidal, pernas.

### 7.9 Laço, giro limitado e interação
```js
var A0 = 0.6, AMP = 0.61;                    // centro e amplitude (rad); ±35° ≈ 0.61
function clampAng(a) { return Math.max(A0 - AMP, Math.min(A0 + AMP, a)); }
// modo automático (vai-e-vem):  phase += dt * 0.5;  ang = A0 + AMP * Math.sin(phase);
// arrasto: ang = clampAng(ang + deltaX * 0.011)
// ao soltar: inércia vel *= Math.pow(0.03, dt), sempre com clampAng
```
- Eventos: `mousedown/mousemove/mouseup` (mover/soltar na `window`) e `touchstart/touchmove/touchend/touchcancel` com `preventDefault()`.
- Tap sem arrastar (movimento < 4 px) alterna pausa/retoma.
- Redesenhar só quando algo mudou (flag `need`), poupando bateria.
- Retina: `K = Math.min(devicePixelRatio || 1, 2)`; multiplique `S`, `CX`, `CY` por `K` e use CSS `width:100%; max-width:640px; height:auto`.

---

## 8. Truques para fazer mais com menos

1. **Limitar o giro** (o maior de todos): metade do trabalho some porque o verso não existe.
2. **Chão assado:** rio, caminho, calçamento, canteiros e flores numa só textura de chão.
3. **Fundo plano:** morros, céu e torres distantes como **sprites grandes** ou faixas pintadas, em vez de modelos.
4. **Fachada em vetor:** desenhar a fachada com retângulos/arcos no Canvas pesa quase nada e combina com o estilo.
5. **Reuso:** uma textura de telhado serve para todas as águas; uma árvore serve para várias com cores diferentes.
6. **Luz por película:** em vez de calcular luz, escurecer a face com alfa.
7. **Costura de 0,6 px:** desenhar cada face ligeiramente maior elimina frestas.
8. **Cercas e guarda-corpos como plano:** um painel com travessas em X pintadas vale mais que geometria.
9. **Estilo decide o motor:** papercraft perdoa; miniatura hiper-realista exigiria luz e material que não conseguimos falsificar barato. **Fique no papercraft.**
10. **Plano B (quadros pré-renderizados):** se uma cena ficar rica demais para o Canvas, renderize 36–72 quadros com tecnologia moderna e entregue só uma sequência de JPEGs com ~80 linhas de ES5 trocando o quadro conforme o arrasto (técnica do "visualizador 360 de produto"). Custo: alguns MB por lugar e giro em passos. **Use apenas como saída de emergência.**

---

## 9. Alternativas avaliadas e por que foram descartadas

Consultado em dez/2026. **Termos mudam; confira os vigentes antes de reavaliar.**

| Alternativa | Por que não |
|---|---|
| **Google Photorealistic 3D Tiles / Map Tiles API** | A política da API proíbe pré-carregar, armazenar ou fazer cache do conteúdo, proíbe uso offline e usos que não sejam visualização, e veda criar modelos 3D a partir do conteúdo do Google. Ainda exige WebGL e internet. |
| **Google Street View / Maps como fonte de textura** | Mesmo problema de termos. Pode servir para *olhar* o entorno, não para extrair. |
| **OpenStreetMap (extrusão de prédios)** | Dá volumes sem fachada; a fachada é justamente o que identifica o lugar. |
| **Modelos de imagem para 3D (TRELLIS, Hunyuan3D, TripoSR, Stable Fast 3D)** | Existem e são abertos, mas pedem GPU, têm licenças variadas (algumas com restrição territorial), inventam o verso e, para fachadas de rua, tendem a sair borrados. Podem servir, no futuro, para *objetos* (um banco, um poste), não para a cena. |
| **Fotogrametria / Gaussian splatting** | Exige dezenas de fotos do lugar e processamento pesado. |
| **three.js / WebGL** | Não roda de forma confiável em navegadores antigos; viola o contrato. |
| **CSS 3D (`preserve-3d`)** | Instável em Android antigo; difícil de ordenar; sem controle fino de textura. |
| **Quadros pré-renderizados** | Pesados e com giro em passos; ficam como plano B (seção 8, item 10). |
| **Parallax 2.5D com mapa de profundidade a partir de uma foto** | Boa ideia para uma foto só, mas depende de ferramenta externa e de foto livre; consideramos como evolução futura. |

---

## 10. Direitos, fontes e ética

- **Foto ≠ textura.** Fotos servem de leitura. Texturas são **redesenhadas por código**.
- Se um dia usarmos uma foto como base (achatada, retificada), ela precisa ser **livre** (ex.: Wikimedia Commons, com atribuição conforme a licença) ou **do próprio Rafa**, e **sem marca d'água**.
- Registrar sempre **fonte, autor e licença** na ficha.
- **Sem pessoas reais identificáveis** e sem marcas/logotipos. Bonecos genéricos.
- Obras e lugares protegidos: a releitura é estilizada e transformada; mesmo assim, **não reproduza** painéis, placas ou textos protegidos.
- Quando tiver dúvida de direitos, **não use** e **declare** na ficha.

---

## 11. Erros reais do protótipo v0 (não repita)

1. **Desenhei sem ler referência** → casa ocre genérica de duas águas. A real: baixa, comprida, caiada de branco, esquadrias verde-escuras quadriculadas, telhado em vários planos.
2. **Tratei o lugar como "casa num jardim"** → perdi a **cena-assinatura** (a esquina com a ponte e a torre ao fundo).
3. **Prometi giro livre** sem ter o verso → agora o giro é limitado ao que a referência cobre.
4. **Cores por chute** → paleta sai da referência, não da imaginação.
5. Armadilhas técnicas já resolvidas: canvas com tamanho fracionário (use `Math.round`); `requestAnimationFrame` chamado solto (`RAF.call(window, f)`); `preventDefault` no toque; costuras entre faces (+0,6 px); ordem dos pontos das empenas.

---

## 12. Briefing pronto para entregar a outra IA

Copie, cole e troque os campos entre `[colchetes]`:

```text
Você é o ARTISTA do projeto "Diorama" do Escrevaral. Leia o documento
BIBLIA-DO-DIORAMA.md por inteiro antes de começar.

TAREFA: criar nossa releitura do lugar [NOME DO LUGAR, CIDADE/UF] como
diorama giratório em papel recortado (papercraft).

CENA-ASSINATURA: [uma frase do que a pessoa reconhece].

PASSOS OBRIGATÓRIOS:
1. Faça buscas no Google (modelos na seção 5, passo 2) e leia 3 a 6
   imagens de ângulos diferentes. Prefira licenças livres. Não use foto
   com marca d'água como textura.
2. Preencha a FICHA DO LUGAR (seção 5, passo 3) e me mostre ANTES de codar:
   proporções, aberturas, paleta, elementos-assinatura, giro adotado
   (centro e amplitude) e a lista "INVENTADO por nós".
3. Só depois de eu aprovar a ficha, entregue UM arquivo HTML em ES5 puro,
   Canvas 2D, zero dependências, seguindo o contrato da seção 3.
4. Aplique o checklist da seção 13 e diga o que ficou de fora.

REGRAS: giro limitado ao que as referências cobrem; fidelidade F2;
estilo papercraft; sem pessoas/marcas reais; ES5 verificado.
ENTREGA: diorama-[lugar].html + FICHA-[lugar].md (com fontes e licenças).
```

---

## 13. Checklist de aprovação

**Reconhecimento**
- [ ] Quem conhece o lugar o reconhece em 3 segundos?
- [ ] Contagem e ritmo das janelas/portas batem com a referência?
- [ ] Cores de parede, esquadria, telhado e chão batem com a referência?
- [ ] Os 3–5 elementos-assinatura estão presentes?
- [ ] A cena-assinatura (enquadramento) está preservada?

**Giro**
- [ ] O giro cobre só a faixa documentada pelas fontes?
- [ ] Em nenhum ponto da faixa aparece face de costas, buraco ou textura esticada?
- [ ] O vai-e-vem automático e o arrasto limitado funcionam e desaceleram nos limites?

**Técnico**
- [ ] Arquivo único, sem requisições externas, **< 60 KB** (alvo).
- [ ] **ES5 verificado:** sem `let`, `const`, `=>`, crases, `class`, `import`, `async`.
  Sugestão: extrair o `<script>` e validar com um parser ES5 (ex.: `acorn` com `ecmaVersion: 5`), ou buscar por esses tokens.
- [ ] Roda em navegador antigo (testar ao menos num Chrome/Safari/IE antigo ou emulado).
- [ ] Toque e mouse funcionam; tap pausa/retoma.
- [ ] Fallback sem canvas não quebra a página.
- [ ] Sem erros no console.

**Honestidade e direitos**
- [ ] Ficha preenchida, com fontes e licenças.
- [ ] Lista "INVENTADO por nós" completa.
- [ ] Nenhuma foto protegida usada como textura.

---

## 14. Anexo A — Exemplo de ficha preenchida (Casa de Cora Coralina)

> Lida a partir de **uma foto** (3/4, com marca d'água de banco de imagens, usada **apenas como referência**). Para a v1, buscar mais ângulos livres (Commons).

```markdown
# FICHA — Casa de Cora Coralina
- Cidade/UF: Cidade de Goiás / GO
- Por que importa: casa onde viveu a poeta Cora Coralina, hoje museu.
- Cena-assinatura: a casa baixa e comprida, caiada de branco, na esquina junto
  à pontezinha de guarda-corpo branco, com a torre da igreja ao fundo e morros verdes.
- Ângulos cobertos: 3/4 pela frente-direita (fachada principal + ala lateral recuada).
- Giro adotado: centro = frente-direita, amplitude = ±35°.
- Fachada: cinco janelas de esquadria verde-escura com caixilho quadriculado branco,
  alinhadas e regulares; parede branca com leve tom azulado; embasamento de pedra.
- Ala lateral: recuada, com portas e venezianas verdes; telhado de cerâmica em planos
  que descem em degraus.
- Telhado: cerâmica (terracota), vários planos, beiral generoso.
- Elementos-assinatura: (1) fachada com cinco janelas verdes; (2) guarda-corpo branco
  com travessas em X da pontezinha; (3) bancos/muretas de pedra caiada nas cabeceiras;
  (4) calçamento de pedra; (5) torre de igreja com agulha ao fundo; (6) postes de ferro.
- Entorno: árvores densas à esquerda; morros ao fundo (sprites grandes); rua de pedra
  em primeiro plano (chão pintado).
- Paleta: parede #f3f4f2 (branco com toque azul), esquadria #1f4d36, telhado #b8532e,
  pedra #bdb7aa, calçamento #8d8372, guarda-corpo #fafafa, folhagem #3f8a48.
- INVENTADO por nós: dimensões exatas, interior, o verso da casa (não aparece no giro),
  bonecos, árvores específicas.
- Fidelidade-alvo: F2.
```

---

## 15. Anexo B — Lugares já cogitados

Candidatos levantados pelo Rafa (cada um exige sua própria ficha e pesquisa de referências):
Casa de Cora Coralina (Cidade de Goiás), Casa de Jorge Amado, Real Gabinete Português de Leitura, Biblioteca Nacional, e o sítio em Paquetá ligado à adaptação de *A Moreninha*. Pontos incomuns, fora do roteiro turístico, também são bem-vindos.

---

## 16. Resumo em dez linhas (para IA com pressa)

1. Releitura artística, nunca cópia. A IA é o artista.
2. Sempre pesquise referências no Google antes de desenhar; registre fontes.
3. Preencha a ficha do lugar antes de codar.
4. Fidelidade F2: silhueta, cor, contagem de aberturas e elementos-assinatura.
5. Giro **limitado** ao que as referências cobrem; vai-e-vem automático.
6. ES5 puro, Canvas 2D, um HTML, zero dependências, < 60 KB.
7. Projeção ortográfica + `setTransform` = textura exata sem 3D.
8. Caixas, planos, telhado, chão pintado, sprites. Nada além.
9. Papercraft: cores chapadas, ruído de papel, contorno escuro, sombras duras.
10. Declare o que inventou; passe o checklist; entregue HTML + ficha.

---

## 17. Decisões fechadas após o piloto #1 — Estação da Luz (02/12/2026)

Regras definitivas validadas com o autor após a aprovação do primeiro diorama (`diorama-museu-lingua-portuguesa.html`):

1. **Zero degradês / gradientes:** proibido `createLinearGradient`, `createRadialGradient` e `gradient` em CSS. Usar **tons pastel chapados**, faixas limpas de luz/sombra dura e textura simples de papel/alvenaria.
2. **Zero seres vivos:** não colocar pessoas, animais ou figuras vivas nos dioramas — arquitetura e cenografia puras em estilo *Pocket World 3D* sobre plinto de museu (com plaquinha frontal em proporção 1:1 sem distorção de texto) e **pousada geométrica real no chão** (sub-rodapé recuado + sombra projetada poligonal do plinto, sem elipse solta).
3. **1 micro-detalhe vivo silencioso por diorama (obrigatório):** toda cena tem **exatamente uma pequena coisa viva sutil** (ex.: poste piscando na Estação da Luz, porta que entreabre, janela, luz de cômodo) — **nunca destacar nem anunciar no texto** qual é o detalhe vivo; deixar como descoberta silenciosa.
4. **Sem rotação automática + limite visual *Eternos × AFK Journey*:** o diorama nasce parado em 3/4 e só gira quando o escritor arrasta; exibir o Astrolábio de Latão com garras que acendem e aviso discreto (`✦ Limite da rotação ✦`) + micro-recuo elástico ao atingir o limite.
5. **Zero barra de rolagem — nunca:** `overflow: hidden` e dimensionamento 100% responsivo à viewport, preservando as áreas nobres sem encavalamento.
6. **Sempre 3 fatos sobre o monumento + data de nascimento do desbloqueio:** cada diorama revelado traz na fichinha **exatamente 3 fatos relevantes** (`I`, `II`, `III`) sobre o monumento e a data em que foi desbloqueado (`Desbloqueado em DD/MM/AAAA`).
7. **Vocabulário e sigilo na Galeria de Dioramas:** usar sempre **diorama** (nunca "maquete") e deixar o visual falar pelos lacres fechados (nunca usar "saquinho"/"envelope" no texto; bloqueados mostram apenas a silhueta fiel + tempo restante, sem nome nem pista).
