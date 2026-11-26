/**
 * End-to-end smoke test (Playwright + Chromium) against the built site.
 *   npm run build && npm run test:e2e
 * Checks, for BOTH languages: no console errors, every tab renders, quiz modes work,
 * typed answers work (button + Enter), and – in English – no Vietnamese text is left on screen.
 */
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const TARGETS = ['index.html', 'vocabmaster-standalone.html'].map((f) => pathToFileURL(join(ROOT, 'dist', f)).href);
const TABS = ['dict', 'study', 'quiz', 'story', 'gram', 'ex', 'stats'];

const browser = await chromium.launch();
let failures = 0;

async function scanVietnamese(page) {
  return page.evaluate(() => {
    const VI = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
    const out = new Set();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      const e = n.parentElement;
      if (!e || /^(SCRIPT|STYLE)$/.test(e.tagName) || e.closest('[hidden],#langBtn') || getComputedStyle(e).display === 'none') continue;
      if (VI.test(n.nodeValue) && !/café/.test(n.nodeValue)) out.add(n.nodeValue.trim().slice(0, 80));
    }
    document.querySelectorAll('[placeholder],[title],[aria-label]').forEach((e) => {
      if (e.id === 'langBtn') return;
      for (const a of ['placeholder', 'title', 'aria-label']) { const v = e.getAttribute(a); if (v && VI.test(v)) out.add(`@${a}: ${v}`); }
    });
    return [...out].slice(0, 15);
  });
}

for (const url of TARGETS) {
  for (const lang of ['en', 'vi']) {
    const label = `${url.split('/').pop()} [${lang}]`;
    const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.addInitScript((l) => { try { localStorage.setItem('vm_lang', l); } catch {} }, lang);
    const check = async (tag) => {
      if (lang !== 'en') return;
      await page.waitForTimeout(120);
      const bad = await scanVietnamese(page);
      if (bad.length) { failures++; console.error(`✗ ${label} ${tag}: Vietnamese left → ${JSON.stringify(bad)}`); }
    };
    try {
      await page.goto(url);
      assert.equal(await page.evaluate(() => document.documentElement.lang), lang);
      await check('dict');
      for (const t of TABS) { await page.click(`.tab[data-tab=${t}]`); await check(t); }

      // quiz modes
      for (const m of ['en2vi', 'vi2en', 'cloze', 'typed']) {
        await page.reload(); await page.click('.tab[data-tab=quiz]');
        await page.click(`[data-act=qmode][data-m=${m}]`); await page.click('[data-act=qStart]');
        await check('quiz-' + m);
        if (m === 'typed') { await page.fill('#ti', 'zzz'); await page.keyboard.press('Enter'); } else await page.keyboard.press('1');
        await page.waitForSelector('#qfb .fb');
        await check('quiz-feedback-' + m);
      }

      // grammar + exercises (typed answers: Enter key and Check button)
      await page.reload(); await page.click('.tab[data-tab=gram]'); await page.click('[data-act=gExpand]'); await check('grammar-open');
      await page.click('.tab[data-tab=ex]');
      await page.click('[data-act=xall]'); await page.click('[data-act=xn][data-n="30"]');
      await page.click('[data-act=xmode][data-m=type]'); await page.click('[data-act=xstart]');
      let typed = 0;
      for (let i = 0; i < 30; i++) {
        if (await page.$('#xi')) {
          await page.fill('#xi', 'qq');
          if (i % 2) await page.keyboard.press('Enter'); else await page.click('[data-act=xcheck]');
          await page.waitForSelector('#xfb .fb'); typed++;
          if (i % 7 === 0) await check('exercise-feedback');
        } else await page.keyboard.press('2');
        const next = await page.$('[data-act=xnext]:visible');
        if (!next) break;
        await next.click();
      }
      assert.ok(typed > 0, 'no typed question was shown');
      await check('exercise-result');

      assert.deepEqual(errors, [], 'console errors');
      console.log(`✓ ${label}`);
    } catch (e) { failures++; console.error(`✗ ${label}: ${e.message}`); }
    await page.close();
  }
}

// language toggle persists across reloads and back
{
  const page = await browser.newPage();
  await page.goto(TARGETS[0]);
  await page.click('#langBtn'); await page.waitForLoadState();
  await page.waitForTimeout(300);
  const a = await page.evaluate(() => document.documentElement.lang);
  await page.reload();
  const b = await page.evaluate(() => document.documentElement.lang);
  if (a !== b || a === 'vi') { failures++; console.error(`✗ toggle persistence (${a}/${b})`); } else console.log('✓ language toggle persists');
  await page.close();
}

// mobile: no horizontal scroll
{
  const page = await browser.newPage({ viewport: { width: 375, height: 800 } });
  await page.goto(TARGETS[0]);
  for (const t of TABS) {
    await page.click(`.tab[data-tab=${t}]`);
    const over = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (over) { failures++; console.error(`✗ horizontal scroll on mobile (${t})`); }
  }
  console.log('✓ mobile layout checked');
  await page.close();
}

await browser.close();
if (failures) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll e2e checks passed');
