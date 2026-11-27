#!/usr/bin/env node
/**
 * Zero-dependency build script.
 *
 *   node scripts/build.mjs
 *
 * Output (dist/):
 *   index.html, assets/{styles.css,data.js,exercises.js,app.js}, sw.js, manifest, favicon
 *   vocabmaster-standalone.html   – everything inlined in ONE file (works offline from file://)
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');
const read = (p) => readFileSync(join(SRC, p), 'utf8');

/** Order matters: top-level `const`s are shared between files in the bundle. */
export const APP_JS = [
  'i18n/dictionary.js', 'i18n/i18n.js',
  'core/data.js', 'core/state.js', 'core/utils.js',
  'features/dictionary.js', 'features/study.js', 'features/quiz.js', 'features/story.js',
  'features/grammar.js', 'features/idioms.js', 'features/exercises.js', 'features/stats.js',
  'app/events.js', 'app/init.js',
];
export const EXERCISE_JS = ['exercises/engine.js', 'exercises/banks.js'];

const DATA = {
  vocabulary: 'vocabulary.json',
  stories: 'stories.json',
  grammar: 'grammar.json',
  grammarEn: 'grammar.en.json',
  storiesEn: 'stories.en.json',
  explanationsEn: 'explanations.en.json',
  idioms: 'idioms.json',
  bank: 'exercise-bank.json',
};

const json = (f) => JSON.stringify(JSON.parse(read('data/' + f)));
const dataJs = 'window.VM_DATA={' + Object.entries(DATA).map(([k, f]) => `${JSON.stringify(k)}:${json(f)}`).join(',') + '};\n';
const exercisesJs = EXERCISE_JS.map((f) => read('js/' + f)).join('\n');
const appJs = '"use strict";\n' + APP_JS.map((f) => read('js/' + f)).join('\n');
const css = read('css/styles.css');
const html = read('index.html');

const hash = createHash('sha1').update(dataJs + exercisesJs + appJs + css + html).digest('hex').slice(0, 8);
const inlineSafe = (s) => s.replace(/<\/(script|style)/gi, '<\\/$1');

rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, 'assets'), { recursive: true });

// ---- multi-file site (GitHub Pages) -------------------------------------
const assets = {
  'assets/styles.css': css,
  'assets/data.js': dataJs,
  'assets/exercises.js': exercisesJs,
  'assets/app.js': appJs,
};
for (const [p, c] of Object.entries(assets)) writeFileSync(join(DIST, p), c);

const v = `?v=${hash}`;
const swReg = `<script>if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}</script>`;
const page = html
  .replace('<!--@styles-->', () => `<link rel="stylesheet" href="assets/styles.css${v}">`)
  .replace('<!--@scripts-->', () => [
    `<script src="assets/data.js${v}"></script>`,
    `<script src="assets/exercises.js${v}"></script>`,
    `<script src="assets/app.js${v}"></script>`,
    swReg,
  ].join('\n'));
writeFileSync(join(DIST, 'index.html'), page);

cpSync(join(ROOT, 'public'), DIST, { recursive: true });
const precache = ['./', 'index.html', 'manifest.webmanifest', 'favicon.svg', ...Object.keys(assets).map((p) => p + v)];
const sw = readFileSync(join(ROOT, 'public', 'sw.js'), 'utf8')
  .replace('__VERSION__', hash)
  .replace('"__PRECACHE__"', JSON.stringify(precache));
writeFileSync(join(DIST, 'sw.js'), sw);

// ---- single-file build --------------------------------------------------
const standalone = html
  .replace('<link rel="manifest" href="manifest.webmanifest">\n', '')
  .replace('<link rel="icon" href="favicon.svg" type="image/svg+xml">',
    () => `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(readFileSync(join(ROOT, 'public', 'favicon.svg'), 'utf8'))}">`)
  .replace('<!--@styles-->', () => `<style>\n${inlineSafe(css)}\n</style>`)
  .replace('<!--@scripts-->', () => [dataJs, exercisesJs, appJs].map((s) => `<script>\n${inlineSafe(s)}\n</script>`).join('\n'));
writeFileSync(join(DIST, 'vocabmaster-standalone.html'), standalone);

const kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(0) + ' KB';
console.log(`build ${hash}: index.html + assets (${kb(dataJs + exercisesJs + appJs + css)}) · standalone ${kb(standalone)}`);
if (!existsSync(join(DIST, 'index.html'))) process.exit(1);
