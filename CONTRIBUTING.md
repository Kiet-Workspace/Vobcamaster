# Contributing

```bash
npm install          # only needed for e2e tests (Playwright)
npm run dev          # build + serve http://localhost:5173 with auto-rebuild
npm test             # unit/data tests (no dependencies)
npm run build && npm run test:e2e
```

Guidelines
- Source lives in `src/`; `dist/` is generated – never edit it.
- New Vietnamese UI string → add its English translation to `src/js/i18n/dictionary.js` (the data test fails if a value contains Vietnamese).
- New grammar topic → add to `grammar.json`, `grammar.en.json`, a generator or bank entries (see `docs/EXERCISES.md`), then `npm test`.
- JS files share one scope (bundled in order, see `APP_JS` in `scripts/build.mjs`); add new files to that list.
