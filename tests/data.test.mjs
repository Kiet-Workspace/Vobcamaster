import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine, readJson, readText, VI } from './helpers.mjs';

const vocab = readJson('src/data/vocabulary.json');
const grammar = readJson('src/data/grammar.json');
const grammarEn = readJson('src/data/grammar.en.json');
const stories = readJson('src/data/stories.json');
const storiesEn = readJson('src/data/stories.en.json');
const expl = readJson('src/data/explanations.en.json');

test('vocabulary rows: [word,pos,level,vi,en,example,form,topic,ipa]', () => {
  assert.ok(vocab.length >= 3000);
  const POS = new Set(['n', 'v', 'adj', 'adv', 'prep', 'conj', 'phr', 'pron', 'det', 'interj']);
  for (const r of vocab) {
    assert.ok(r[0] && POS.has(r[1]), `bad pos for ${r[0]}`);
    assert.ok(['A1', 'A2', 'B1', 'B2', 'C1'].includes(r[2]), `bad level for ${r[0]}`);
    assert.ok(r[3] && r[4] && r[5], `missing text for ${r[0]}`);
    assert.ok(r[5].includes(r[6]), `form "${r[6]}" not found in example of ${r[0]}`);
  }
});

test('grammar: 72 unique topics with required fields', () => {
  assert.equal(grammar.length, 72);
  assert.equal(new Set(grammar.map((g) => g.id)).size, 72);
  for (const g of grammar) for (const k of ['id', 'lv', 'cat', 'en', 'vi', 'sum', 'form', 'use', 'ex', 'tips']) assert.ok(g[k], `${g.id}.${k}`);
});

test('English grammar translation covers every topic and contains no Vietnamese', () => {
  for (const g of grammar) {
    const t = grammarEn[g.id];
    assert.ok(t, `missing EN for ${g.id}`);
    const flat = JSON.stringify(t).replace(/café/g, '');
    assert.ok(!VI.test(flat), `Vietnamese left in EN grammar ${g.id}`);
  }
});

test('English story translation covers every story (5 questions each)', () => {
  for (const s of stories) {
    const t = storiesEn[s.id];
    assert.ok(t, `missing EN for story ${s.id}`);
    assert.equal(t.qs.length, s.qs.length);
    assert.ok(!VI.test(JSON.stringify(t)));
  }
});

test('explanation map has no Vietnamese in values and covers generated questions', () => {
  for (const [k, v] of Object.entries(expl)) assert.ok(!VI.test(v), `untranslated: ${k}`);
  const EXG = loadEngine();
  const missing = new Set();
  for (const g of grammar) {
    const seen = new Set();
    for (let i = 0; i < 40; i++) {
      const q = EXG.make(g.id, seen);
      if (!q) break;
      seen.add(q.sig);
      for (const f of ['e', 'ins', 'hint']) if (q[f] && VI.test(q[f]) && !expl[q[f]]) missing.add(`${g.id}: ${q[f]}`);
    }
  }
  assert.deepEqual([...missing].slice(0, 10), []);
});

test('UI dictionary: English values contain no Vietnamese', () => {
  const dict = new Function(readText('src/js/i18n/dictionary.js') + '\nreturn UIX;')();
  assert.ok(Object.keys(dict).length > 200);
  for (const [k, v] of Object.entries(dict)) assert.ok(!VI.test(v), `bad value for "${k}"`);
});

test('idioms & slang bank: schema, situations, examples contain the expression', () => {
  const idi = readJson('src/data/idioms.json');
  const SIT = new Set(['work', 'chat', 'money', 'feel', 'win', 'love', 'opin', 'prob', 'online', 'food', 'time', 'react']);
  assert.ok(idi.length >= 250);
  const ids = new Set(), seen = new Set();
  for (const x of idi) {
    assert.ok(!ids.has(x.id), `dup id ${x.id}`); ids.add(x.id);
    assert.ok(!seen.has(x.p.toLowerCase()), `dup phrase ${x.p}`); seen.add(x.p.toLowerCase());
    assert.ok(['idiom', 'slang'].includes(x.t) && SIT.has(x.sit), `bad type/situation ${x.p}`);
    assert.ok(['formal', 'neutral', 'informal', 'vulgar'].includes(x.reg), `bad register ${x.p}`);
    assert.ok(['A1', 'A2', 'B1', 'B2', 'C1'].includes(x.lv), `bad level ${x.p}`);
    assert.ok(x.vi && x.en && x.note?.vi && x.note?.en, `missing text ${x.p}`);
    assert.ok(x.ex.length >= 2 && x.dlg.length >= 2, `too few examples ${x.p}`);
    assert.ok(x.ex[0][0].toLowerCase().includes(x.form.toLowerCase()), `form not in example: ${x.p}`);
  }
  for (const s of SIT) assert.ok(idi.filter((x) => x.sit === s).length >= 10, `thin situation ${s}`);
});
