# Project: Language Learning App (Georgian, Polish, French, Spanish, English, and more: see docs/00-APP-PLAN.md)

## The owner
- Not a programmer. Explain every step he must do himself in plain, numbered steps,
  including exactly what to click or type. Avoid jargon, or explain it in one short line.
- He works in VS Code on Windows with WSL. He tests mostly on his phone.

## Specs
- The full spec is in `docs/`. Read `docs/00-APP-PLAN.md` first, then the language file you're working on.
- If the spec is unclear or contradicts itself, ask before building. Don't guess on big decisions.
- If a decision changes the spec, update the docs so they stay the source of truth.

## Working rules
- Build one phase at a time (see the phases in `docs/00-APP-PLAN.md`). At the end of each phase:
  run it, check it works, tell the owner how to test it, then stop and wait.
- Commit to git after each working step, with a clear message.
- Keep content in JSON data files, never hard-coded in components.
- Generate language content in batches (one category or ~50 cards at a time).
- Shared features (Archive, Starred, My packs, deck start buttons, modes, audio, variants, sister languages,
  verb tables / 📖 Forms) are built
  once in shared code and must work in every language. When adding a new language, run the
  new-language checklist (`docs/00-APP-PLAN.md` §15).
- Card ids are what stars and packs remember: keep them unique in a language and never rename them.
- Sister languages (Swedish, Norwegian, Danish; plan §13): give a new word or phrase card the same
  `concept` as its counterpart in the sister languages, when they have one.

## Content accuracy
- Accuracy of foreign-language content matters more than speed. Never invent words.
- Mark every new card `"verified": false`. Note any doubt in the data.
- Keep the pronunciation spelling conventions from each language file consistent. Special signs in
  readings (ð, θ, ⁿ, ˀ, ' …) stay, but each one must be explained in the config's `readingSigns` (plan §17).
- **Every word in the language being learned comes with how to read it and what it means**, wherever
  it appears, including inside Russian notes (`context`, `rule`, `notes`, `doubt`, `exceptions`).
  Write it as `{{word|reading|meaning}}`, or `{{letter|reading}}` for a single letter or sound.
  Word-by-word lists and examples need `soundRu`. `npm run check-data` enforces this (§11 of the plan).

## Secrets
- API keys (audio generation) go only in `.env`, which must be listed in `.gitignore`. Never commit keys.

## Commands
- `npm run dev`: run the app locally (http://localhost:5173)
- `npm run build`: type-check and build into `dist/`
- `npm test`: unit tests
- `npm run check-data`: check all data files; run after every content batch
- `npm run concepts`: export the Georgian concept list to `data/concepts.json`
- `npm run missing-concepts -- --lang <code>`: what a language lacks compared with Georgian (start of every fill-in session)
- `npm run about-me-doc -- --lang <code>`: all 🙋 About me cards of a language as one document, `docs/about-me/<code>.md`
  (run it again after changing About me cards)
- `npm run checklist -- <codes>`: the new-language checklist in a phone-sized browser (after
  `npm run build` and `npx vite preview --port 4177`)
- File layout and data decisions: `docs/00-APP-PLAN.md` §11
- Live app: https://frosty-forest-games.github.io/languages/ (publishes automatically on every push to `main`)

