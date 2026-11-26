import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine, readJson } from './helpers.mjs';

const EXG = loadEngine();
const grammar = readJson('src/data/grammar.json');

test('every grammar topic has an exercise generator', () => {
  const missing = grammar.filter((g) => !EXG.has(g.id)).map((g) => g.id);
  assert.deepEqual(missing, []);
});

test('generated questions are well-formed (all topics)', () => {
  for (const g of grammar) {
    const seen = new Set();
    for (let i = 0; i < 150; i++) {
      const q = EXG.make(g.id, seen);
      if (!q) break;
      seen.add(q.sig);
      const where = `${g.id}: ${q.stem}`;
      assert.ok(q.opts.includes(q.ans), `answer not in options – ${where}`);
      assert.equal(new Set(q.opts).size, q.opts.length, `duplicate options – ${where}`);
      assert.ok(!/undefined|NaN|\[object/.test(q.stem + q.opts.join() + q.e), `bad value – ${where}`);
      assert.equal((q.stem.match(/___/g) || []).length, 1, `needs exactly one blank – ${where}`);
    }
  }
});

test('no-repeat history: a seen signature is never produced again', () => {
  const id = 'present-simple';
  const seen = new Set();
  const sigs = new Set();
  for (let i = 0; i < 60; i++) {
    const q = EXG.make(id, seen);
    if (!q) break;
    assert.ok(!sigs.has(q.sig), 'repeated question');
    sigs.add(q.sig);
    seen.add(q.sig);
  }
  assert.ok(sigs.size >= 20);
});

test('make() never throws, even when many questions were already seen', () => {
  const id = grammar.find((g) => EXG.has(g.id)).id;
  const seen = new Set();
  for (let i = 0; i < 300; i++) {
    const q = EXG.make(id, seen);
    if (!q) break; // exhausted topic -> null
    seen.add(q.sig);
  }
});
