# Data formats (`src/data/`)

| File | Shape |
|---|---|
| `vocabulary.json` | rows `[word, pos, level, vi, en, example, form, topicId, ipa]`; `form` is the exact substring of `example` used for highlighting/cloze; `topicId` `"01"`–`"11"` |
| `stories.json` | `{id, cat, en, vi, starter, qs[5], t, pool}` |
| `stories.en.json` | `{storyId: {cat, qs[5]}}` English replacement fields |
| `grammar.json` | 72 × `{id, lv, cat, en, vi, sum, form[], use[], signals[], ex[[en,vi]], tips[]}` |
| `grammar.en.json` | `{id: {cat, sum, form[], use[], tips[]}}` |
| `explanations.en.json` | `{Vietnamese explanation: English}` for exercise feedback (`e`, `ins`, `hint`) |
| `exercise-bank.json` | `{topicId: [[stem, answer, [3 wrong], explanation, [alternative answers]?], …]}`; stems contain exactly one `___` |

`npm test` validates these files (shape, coverage of translations, no Vietnamese in English values).

## `idioms.json`
Array of `{id,p,t,sit,reg,rg,lv,vi,en,form,ex:[[en,vi],…],dlg:[[en,vi],…],note:{en,vi}}`.
`t`: `idiom|slang` · `sit`: work, chat, money, feel, win, love, opin, prob, online, food, time, react · `reg`: formal, neutral, informal, vulgar · `rg`: us, uk, au or empty · `form` must appear in `ex[0][0]` (validated by `npm test`).
