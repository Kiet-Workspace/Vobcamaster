# Exercise generator

`src/js/exercises/engine.js` builds `EXG`:

- `EXG.G[topicId]()` – template generators (verb tables, activities, subjects) returning one question.
- Curated banks: `src/data/exercise-bank.json` + inline `BK2` in `banks.js` → `[stem, answer, wrongs, explanation]`.
- `EXG.make(topicId, seenSet)` → `{stem, ans, opts, e, ins, hint, alt, mcOnly, id, sig}` or `null` when the topic is exhausted.
  `sig` = djb2 hash of `id|stem|answer`; the UI stores seen signatures (max 20 000) so questions never repeat.
- `EXG.has(topicId)`.

Adding a topic: add it to `grammar.json` / `grammar.en.json`, add a generator (`G['my-topic']=()=>MC(stem, answer, wrongs, explanation)`)
or bank rows, add English for new Vietnamese explanations to `explanations.en.json`, then run `npm test`.
