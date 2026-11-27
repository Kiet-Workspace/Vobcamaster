# VocabMaster

Offline-first English learning app for Vietnamese speakers (and a full English interface).
No framework, no runtime dependencies – plain HTML/CSS/JS, deployable as a static site.

**Languages:** English · [Tiếng Việt](README.vi.md)

## Features

| Tab | What it does |
|---|---|
| Dictionary | 3000+ words & phrases, IPA, Vietnamese meaning, English definition, example; filters by topic / level / part of speech / status; self-test mode |
| Study | Spaced-repetition flashcards (Again / Hard / Good / Easy) |
| Practice | Quizzes: Word → Meaning, Meaning → Word, fill-in (choose), fill-in (type) |
| Storytelling | Random topic + hint words, tell the story in writing or by voice, history |
| Grammar | 72 topics A1–C1: formula, usage, signal words, examples, common mistakes |
| Exercises | Unlimited, non-repeating grammar questions generated from templates and curated banks; pick topics, multiple choice / typed answers |
| Progress | Streak, mastery per level/topic, export / import of progress |

Interface switch **VI ⇄ EN** (button in the header) translates the whole UI, grammar content, exercise explanations and stories.
Progress is stored in the browser (`localStorage`); no server, no tracking.

## Quick start

```bash
npm run dev        # build + serve http://localhost:5173 (auto-rebuild on change)
npm test           # data + generator tests (zero dependencies)
npm run build      # → dist/
```

`dist/` contains:

- **Idioms & Slang bank** — 269 expressions by situation, with examples, dialogues and a quiz.
- `index.html` + `assets/` – the multi-file site (with service worker → installable, works offline)
- `vocabmaster-standalone.html` – **one self-contained file**, double-click to use offline

## Deploy to GitHub Pages

1. Create a repository and push this project to the `main` branch.
2. *Settings → Pages → Build and deployment → Source: **GitHub Actions***.
3. Every push to `main` runs tests, builds and publishes `dist/` (`.github/workflows/deploy.yml`).
   The site is served at `https://<user>.github.io/<repo>/` (all paths are relative, so sub-paths work).

Pushing a tag like `v1.0.1` also attaches the standalone file to a GitHub Release (`release.yml`).

## Project layout

```
src/
  index.html            markup (build injects CSS/JS)
  css/styles.css
  js/
    i18n/               VI⇄EN layer + dictionary
    core/               data model, persistent state, utilities
    features/           one file per tab
    app/                event delegation, bootstrap
    exercises/          exercise generator engine + curated banks
  data/                 vocabulary, stories, grammar, translations, exercise bank (JSON)
public/                 favicon, manifest, service worker, .nojekyll
scripts/                build.mjs (bundler), serve.mjs (dev server)
tests/                  node:test unit/data tests + Playwright e2e
docs/                   architecture, data formats, exercise generator
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DATA.md](docs/DATA.md), [docs/EXERCISES.md](docs/EXERCISES.md).

## Content notice

Vocabulary meanings, grammar notes, translations and exercises were produced with AI assistance and reviewed
only partially – please report mistakes via issues/pull requests.

## License

[MIT](LICENSE)
