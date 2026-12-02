# Auditoria estática de simplicidade e acessibilidade no código (Q01 · P10)

02/12/2026 · Q01 / P10 · Base conferida: `c915b4e4`.

Conforme decisão de 27/09/2026, esta revisão verifica estaticamente dependências, custo evitável, marcação semântica, foco/teclado e caminhos de falha no código — sem exigir homologação em aparelhos antigos nem auditoria visual como gate de publicação.

---

## 1. Dependências e privacidade de rede

- **`package.json`:** **0 dependências de runtime** (`dependencies` ausente). Apenas 3 `devDependencies` para build/validação (`acorn`, `fake-indexeddb`, `playwright`).
- **CSP e ausência de rede:** `src/index.template.html` declara `connect-src 'none'`; zero `<script>`/`<link>` externos de runtime (os únicos links `http(s)` são a URL canônica do site e o link editorial Lattes no modal Sobre).
- **Núcleo sem rede:** zero chamadas a `fetch`, `XMLHttpRequest`, `WebSocket` ou `sendBeacon` em `src/` (exceto `src/app/service-worker.template.js`, responsável pelo cache offline), `ptbr/` e `packages/cofre/src/`.
- **Isolamento do Cofre:** `packages/cofre/src/` não referencia `document`, `localStorage` nem `sessionStorage`.

## 2. Teto tecnológico e custo evitável

- **Núcleo ES5 estrito:** 100% dos módulos de `src/`, `ptbr/`, `packages/cofre/` e bundles `cofre.*.js` / `app.*.js` passam em `acorn ({ ecmaVersion: 5 })` com **0 erros** (`tests/controles-static.cjs`).
- **Academia ES6/ES7:** 100% dos scripts em `academia/**/*.js` passam em `acorn ({ ecmaVersion: 2016 })` com **0 erros**.
- **CSS conservador:** **0** ocorrências de `:has()` nos 29 arquivos CSS do aplicativo; **9** arquivos incluem `@media (prefers-reduced-motion: reduce)`.
- **Tamanhos de distribuição (referência 02/12/2026):** `cofre.*.js` ~771 KB, `app.*.js` ~1,40 MB (sem quadros WebP Base64 da máquina no bundle crítico), `styles.*.css` ~913 KB; P01 particionado em 64 blocos sob demanda com `LRU = 4`.

## 3. Marcação semântica e acessibilidade (`src/index.template.html` e CSS)

- `<html lang="pt-BR">` e `<main>` presentes.
- **0** `<img>` sem `alt`; **0** `tabindex > 0`; **0** handlers inline (`on*=`); **0** `window.alert/confirm/prompt` no portátil.
- **12/12** elementos `role="dialog"` possuem `aria-modal="true"`.
- **0** `<button>` sem atributo `type` dentro dos 6 `<form>` (evitando submit acidental).
- **0** campos visíveis (`<input>`, `<select>`, `<textarea>`) sem `<label for>`, `aria-label` ou `aria-labelledby`.
- **Foco e teclado:**
  - `button:focus-visible` com contorno explícito em modo claro (`#242d23`) e escuro (`#c9d8c5`); `button:focus:not(:focus-visible)` oculta halo apenas no ponteiro.
  - **Correção aplicada nesta auditoria:** em `src/ui/styles/temas-linux.css`, removida a declaração `outline: none !important` da regra base de `#esc-new-project` e adicionado `#esc-new-project:focus-visible { outline: 2px solid #242d23 !important; outline-offset: 2px; }` para preservar o anel de foco de teclado em botão com seletor por ID.
  - Tecla `Escape` e restauração de foco verificados nos overlays principais (Examinar, Estúdio de Impressão, Cartório, Galeria, Sobre, Superfoco).

## 4. Caminhos de falha

- Acessos diretos a `localStorage`/`sessionStorage` (ex.: `src/ui/universo.js`) e operações de persistência/quota em `src/storage/` envolvidos por `try/catch`, sem derrubar o editor nem perder o manuscrito.
- Fallbacks explícitos em modo portátil/offline (`src/storage/lexico-p01.js` → OWN-PT base; `src/ui/transferencia.js` para `FileReader`/download; `src/app/offline.js` sem Service Worker em `file://`).

## 5. Guarda permanente no CI

- Criada a suíte automatizada `tests/q01-simplicidade-acessibilidade.cjs`, executada em todo `npm test` / GitHub Actions para impedir regressões nos invariantes acima.
- **Limites declarados:** esta auditoria é estática/automatizada no código; validação com leitores de tela reais e retorno de uso em campo com escritores diversos ficam em `Q02` (Beta Fechado).
