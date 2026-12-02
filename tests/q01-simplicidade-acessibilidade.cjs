/* Executar: node tests/q01-simplicidade-acessibilidade.cjs
 * Guarda estática permanente do marco Q01 (P10): dependências, privacidade de rede,
 * isolamento do Cofre, semântica HTML, foco/teclado e teto tecnológico ES5/ES2016. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const acorn = require('acorn');

const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

function walkFiles(dir, ext, out) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) { return out; }
  for (const ent of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, ent.name);
    if (ent.isDirectory()) { walkFiles(rel, ext, out); }
    else if (ent.name.endsWith(ext)) { out.push(rel); }
  }
  return out;
}

/* === 1. DEPENDÊNCIAS E PRIVACIDADE DE REDE === */
const pkg = JSON.parse(read('package.json'));
assert.equal(Object.keys(pkg.dependencies || {}).length, 0, 'zero dependências de runtime em package.json');

const tpl = read('src/index.template.html');
assert.ok(/connect-src\s+'none'/.test(tpl), 'CSP declara connect-src none');
assert.equal((tpl.match(/<script\b[^>]+src=["']https?:/gi) || []).length, 0, 'zero scripts externos de runtime');
assert.equal((tpl.match(/<link\b[^>]+href=["']https?:\/\/[^"']+\.css/gi) || []).length, 0, 'zero CSS externo de runtime');

const netRe = /\b(?:fetch\s*\(|XMLHttpRequest\b|new\s+WebSocket\b|sendBeacon\s*\()/;
for (const dir of ['src', 'ptbr', 'packages/cofre/src']) {
  for (const rel of walkFiles(dir, '.js', [])) {
    if (rel === path.join('src', 'app', 'service-worker.template.js')) { continue; }
    assert.equal(netRe.test(read(rel)), false, 'nenhuma chamada de rede em ' + rel);
  }
}

/* === 2. ISOLAMENTO DO COFRE PURO === */
for (const rel of walkFiles('packages/cofre/src', '.js', [])) {
  const src = read(rel);
  assert.equal(/\b(?:localStorage|sessionStorage|document\.)/.test(src), false, 'Cofre puro sem DOM/Storage em ' + rel);
}

/* === 3. SEMÂNTICA E ACESSIBILIDADE NO TEMPLATE === */
assert.ok(/<html[^>]+lang="pt-BR"/.test(tpl), '<html lang="pt-BR"> presente');
assert.ok(/<main\b/.test(tpl), '<main> presente');
assert.equal([...tpl.matchAll(/<img\b([^>]*)>/gi)].filter(m => !/\balt\s*=/i.test(m[1])).length, 0, 'nenhuma <img> sem alt');
assert.equal([...tpl.matchAll(/tabindex=["']([1-9]\d*)["']/gi)].length, 0, 'nenhum tabindex > 0');
assert.equal([...tpl.matchAll(/\bon[a-z]+\s*=/gi)].length, 0, 'nenhum handler inline on*=');

const dialogs = [...tpl.matchAll(/role=["']dialog["'][^>]*>/gi)];
assert.ok(dialogs.length >= 1, 'diálogos declarados com role=dialog');
assert.equal(dialogs.filter(m => !/aria-modal/i.test(m[0])).length, 0, 'todos os diálogos possuem aria-modal');

for (const formMatch of tpl.matchAll(/<form\b[\s\S]*?<\/form>/gi)) {
  const noType = [...formMatch[0].matchAll(/<button\b([^>]*)>/gi)].filter(b => !/\btype\s*=/i.test(b[1]));
  assert.equal(noType.length, 0, 'todos os <button> dentro de <form> possuem type explícito');
}

const unlabeled = [...tpl.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)].filter(m => {
  const attrs = m[2];
  if (/type=["']hidden["']/i.test(attrs)) { return false; }
  if (/aria-label|aria-labelledby/i.test(attrs)) { return false; }
  const idm = attrs.match(/\bid=["']([^"']+)["']/i);
  if (idm && new RegExp('for=["\']' + idm[1] + '["\']').test(tpl)) { return false; }
  return true;
});
assert.equal(unlabeled.length, 0, 'todos os campos de formulário possuem label ou aria-label');

/* === 4. CSS CONSERVADOR, MOVIMENTO REDUZIDO E FOCO VISÍVEL === */
const styles = require('../build/modules.json').styles;
let reducedMotionCount = 0;
let focusVisibleCount = 0;
for (const rel of styles) {
  const css = read(rel);
  assert.equal(/:has\(/.test(css), false, 'sem seletor :has() em ' + rel);
  if (/prefers-reduced-motion/.test(css)) { reducedMotionCount += 1; }
  if (/:focus-visible/.test(css)) { focusVisibleCount += 1; }
}
assert.ok(reducedMotionCount >= 5, 'prefers-reduced-motion presente nos módulos de animação');
assert.ok(focusVisibleCount >= 1, ':focus-visible configurado no CSS');
assert.ok(read('src/ui/styles/temas-linux.css').includes('#esc-new-project:focus-visible'), 'foco visível garantido em #esc-new-project');

/* === 5. TETO TECNOLÓGICO ES2016 EM ACADEMIA === */
for (const rel of walkFiles('academia', '.js', [])) {
  acorn.parse(read(rel), { ecmaVersion: 2016 });
}

console.log('Q01 OK: 0 deps runtime, CSP/sem rede, Cofre isolado, semântica/acessibilidade HTML, foco visível, CSS sem :has() e teto ES2016 verificados.');
