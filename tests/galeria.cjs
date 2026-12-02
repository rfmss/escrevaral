'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const rootDir = path.resolve(__dirname, '..');

function makeStorage() {
  const map = Object.create(null);
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(map, k) ? map[k] : null; },
    setItem(k, v) { map[k] = String(v); },
    removeItem(k) { delete map[k]; }
  };
}

function loadContext() {
  const ctx = { window: null, Escr: {}, console };
  ctx.window = ctx;
  vm.createContext(ctx);
  const files = [
    'src/storage/documentos.js',
    'src/storage/cadernos.js',
    'src/storage/galeria.js',
    'src/ui/galeria-silhuetas.js'
  ];
  for (const f of files) {
    vm.runInContext(fs.readFileSync(path.join(rootDir, f), 'utf8'), ctx, { filename: f });
  }
  return ctx;
}

const ctx = loadContext();
const G = ctx.Escr.galeriaData;
const S = ctx.Escr.galeriaSilhuetas;

/* 1. Catálogo: 15 lugares, curva 5m / 1h / 2h / 4h..., 3 fatos cada, 15 silhuetas */
assert.equal(G.PLACES.length, 15);
assert.equal(G.PLACES[0].targetSeconds, 5 * 60);
assert.equal(G.PLACES[1].targetSeconds, 1 * 3600);
assert.equal(G.PLACES[2].targetSeconds, 2 * 3600);
assert.equal(G.PLACES[3].targetSeconds, 4 * 3600);
for (const p of G.PLACES) {
  assert.equal(p.facts.length, 3, p.id + ' deve ter exatamente 3 fatos');
  assert.ok(S.SHAPES[p.id], 'Silhueta ausente para ' + p.id);
}

/* 2. Começa com 0 desbloqueados; 5 min libera o 1º envelope com data de nascimento */
const st = makeStorage();
const tracker = G.createTracker(st);
let snap = tracker.getSnapshot();
assert.equal(snap.unlockedCount, 0);
assert.equal(snap.nextRemainingSeconds, 300);

snap = tracker.addSeconds(300);
assert.equal(snap.unlockedCount, 1);
assert.equal(snap.unopenedCount, 1);
assert.ok(snap.unlocked['museu-lingua-portuguesa']);
assert.match(G.formatBirthDate(snap.unlocked['museu-lingua-portuguesa']), /^\d{2}\/\d{2}\/\d{4}$/);

snap = tracker.markOpened('museu-lingua-portuguesa');
assert.equal(snap.unopenedCount, 0);
assert.ok(snap.opened['museu-lingua-portuguesa']);

/* +55 min completa 1h e libera o 2º */
snap = tracker.addSeconds(55 * 60);
assert.equal(snap.unlockedCount, 2);
assert.ok(snap.unlocked['casa-cora-coralina']);

/* 3. Backup .scrvrl + mesclagem inteligente sem perder horas nem datas */
const booksA = ctx.Escr.createNotebooks(st);
const b1 = booksA.add('Meu Romance');
const doc1 = ctx.Escr.freshDocument();
doc1.projectId = b1.id;
doc1.project = b1.name;
doc1.text = 'Primeira linha';
const packed = booksA.pack([doc1], null);
booksA.validate(packed);
assert.ok(packed.globals[G.STORAGE_KEY]);

const stB = makeStorage();
const trackerB = G.createTracker(stB);
trackerB.addSeconds(4 * 3600);
assert.equal(trackerB.getSnapshot().unlockedCount, 4);

const booksB = ctx.Escr.createNotebooks(stB);
booksB.bring(packed);
const merged = trackerB.reload();
assert.equal(merged.activeSeconds, 4 * 3600);
assert.equal(merged.unlockedCount, 4);

const stC = makeStorage();
ctx.Escr.createNotebooks(stC).bring(packed);
const restored = G.createTracker(stC).getSnapshot();
assert.equal(restored.activeSeconds, 3600);
assert.equal(restored.unlockedCount, 2);
assert.ok(restored.opened['museu-lingua-portuguesa']);

/* 4. Zero degradês */
for (const f of ['src/ui/diorama-luz.js', 'src/ui/galeria.js', 'src/ui/styles/galeria.css']) {
  const body = fs.readFileSync(path.join(rootDir, f), 'utf8');
  assert.equal((body.match(/Gradient|gradient/g) || []).length, 0, f + ' não pode usar degradês');
}

console.log('OK: Galeria Literária v2 (5m/1h/2h/4h, saquinhos selados, data de nascimento, .scrvrl e 0 degradês).');
