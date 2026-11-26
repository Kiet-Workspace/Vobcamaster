# Architecture

- **No framework.** Views are rendered with template strings into container elements; one delegated click handler
  (`app/events.js`, `data-act="…"` attributes) drives the UI.
- **Bundling.** `scripts/build.mjs` concatenates `src/js/**` in a fixed order (`APP_JS`) into `assets/app.js`
  (strict mode) – top-level `const`s are shared between files. The exercise engine is a separate non-module script
  (`assets/exercises.js`) exposing `EXG`. Data JSON files are packed into `assets/data.js` as `window.VM_DATA`.
- **State.** `core/state.js`: a single object `P` persisted in `localStorage` (`vm_v1`). Language is stored in `vm_lang`
  (fallbacks: URL hash, `window.name`).
- **i18n.** Source strings are Vietnamese. In English mode `i18n/i18n.js` translates DOM text/attributes through
  `UIX` (exact match) → regex rules (dynamic strings) → fragments, and a `MutationObserver` translates later renders.
  Data-driven content is swapped at load (`grammar.en.json`, `stories.en.json`, `explanations.en.json`);
  vocabulary Vietnamese meanings are hidden (`html[lang=en] .vi`).
- **Offline.** `public/sw.js` precaches the shell (version injected at build). `vocabmaster-standalone.html` needs nothing.
- **Tests.** `tests/*.test.mjs` (data integrity, generator invariants, translation coverage) and `tests/e2e` (Playwright:
  both languages, quiz, typed answers, no Vietnamese leftovers in EN, mobile layout).
