# Language Learning App: Master Plan

> **For Claude Code:** This is the master specification for a flash-card app that teaches
> **many languages** (13 so far). Read this file first. Each language's content is specified
> in its own file:
>
> - `01-georgian.md` · `02-polish.md` · `03-french.md` · `04-english.md`
> - `05-spanish.md` (6 regional variants) + **`05b-spanish-audio.md` (audio fix and phased audio plan: applies to ALL languages)**
> - `06-german.md` · `07-dutch.md` · `08-portuguese.md` · `09-swedish.md` · `10-norwegian.md`
>   · `11-danish.md` · `12-turkish.md` · `13-armenian.md`
>
> Work on **one language file at a time**. Don't load all of them at once.
>
> The owner is not a programmer. Make sensible technical decisions yourself and explain anything
> he needs to do in plain, step-by-step language. Build in the phases at the end of this file,
> and stop after each phase so he can test it.

---

## 1. Overview

One app with many languages. The owner is a Russian speaker who is fluent in English.

| Language | Goal | Sections |
|---|---|---|
| 🇬🇪 Georgian | learn from zero, survival first | **Letters** · Words · Phrases |
| 🇵🇱 Polish | learn from zero, survival first | **Reading** · Words · Phrases |
| 🇫🇷 French | learn from zero, survival first | **Reading** · Words · Phrases |
| 🇪🇸 Spanish | learn from zero, survival first; **6 regional variants** (user picks which to show) | **Reading** · Words · Phrases |
| 🇩🇪 German | from zero (🇦🇹 / 🇨🇭 notes) | **Reading** · Words · Phrases |
| 🇳🇱 Dutch | from zero; 2 variants (🇳🇱 / 🇧🇪) | **Reading** · Words · Phrases |
| 🇵🇹 Portuguese | from zero; 2 variants (🇧🇷 / 🇵🇹) | **Reading** · Words · Phrases |
| 🇸🇪 Swedish | from zero | **Reading** · Words · Phrases |
| 🇳🇴 Norwegian | from zero (Bokmål, Eastern pronunciation) | **Reading** · Words · Phrases |
| 🇩🇰 Danish | from zero | **Reading** · Words · Phrases |
| 🇹🇷 Turkish | from zero | **Reading** · Words · Phrases |
| 🇦🇲 Armenian | from zero; 2 variants (Eastern / Western); own alphabet | **Letters** · Words · Phrases |
| 🇬🇧 English | already fluent; grow vocabulary with rare, specific words and idioms | Words · Phrases |

- **Three study modes** everywhere: Learn, Test, Quiz (§6)
- **Archive:** a "📦 Archive" button takes a card out of rotation. Archived cards can be restored (§6).
- **Audio** on every card (§8)
- **Letters or Reading:** a language with its own alphabet (Georgian, Armenian) gets a **Letters**
  section. A language written in Latin letters gets **Reading**: its special letters (Swedish å,
  Norwegian ø, Turkish ı, German ü…) are reading cards there, next to letter combinations such as
  Polish cz or French ou, each with its sound explained.
- **Interface language:** English
- No accounts, no server. Everything is stored on the device.

---

## 2. Tech stack and platform

- A **web app** that is also a **PWA**, so it installs on a phone home screen and works offline.
- Suggested stack: **Vite + TypeScript**. Plain DOM or a light framework is fine; keep it simple.
- **Mobile-first** layout. The phone is the main device, but it should also work on desktop.
- All content lives in **JSON data files**, one folder per language: `data/ka/`, `data/pl/`,
  `data/fr/`, `data/es/`, `data/en/`, and so on (ISO codes: de, nl, pt, sv, nb, da, tr, hy). Inside each folder, use one file per category/deck. Content must be
  addable without touching code.
- **Language config:** one config file per language that defines which sections it has, its
  categories (with icons and order), which card fields it uses, and its audio voices. Adding a
  new language later should mostly mean adding a config file and data.
- Archive and settings are saved with **localStorage**, separately for each language.
- Hosting: **GitHub Pages** with a GitHub Actions deploy, so the owner can open it on his phone.
- **Fonts:** bundle them locally so they work offline. Georgian needs fonts that cover the
  Mkhedruli, Mtavruli, Asomtavruli and Nuskhuri ranges (see `01-georgian.md`); verify that they render.
- **Lazy-load** each language's data and audio so the app stays fast.

---

## 3. Navigation and ergonomics

### Structure

```
Top bar:   [🇬🇪 Georgian ▾]                    [🔍] [⚙️]
           ↑ language switcher. It shows only the user's **active languages**.
             The app remembers the last language used.

Content:   the current tab

Bottom tab bar (changes per language):
  🇬🇪  🔤 Letters | 📖 Words | 💬 Phrases | 📌 My packs | 📦 Archive
  🇵🇱  🗣 Reading | 📖 Words | 💬 Phrases | 📌 My packs | 📦 Archive
  🇫🇷  🗣 Reading | 📖 Words | 💬 Phrases | 📌 My packs | 📦 Archive
  🇪🇸  🗣 Reading | 📖 Words | 💬 Phrases | 📌 My packs | 📦 Archive   (+ 🌎 variant picker)
  🇬🇧              📖 Words | 💬 Phrases | 📌 My packs | 📦 Archive
```

### Language picker (many languages)
- **Settings → My languages:** a list of all languages with on/off switches and drag-to-reorder.
  Only active languages appear in the switcher, so the user studying 3 languages sees just 3.
- The switcher opens as a compact sheet: a flag + name grid of the active languages in the user's
  order, and a "My languages…" button at the bottom for the rest.
- Each language's data and audio load only when that language is opened.
- **Built in Phase 11:** `#/xx/languages`, reached from Settings and from the language menu. Each row
  has a ⠿ handle (drag it, or use the arrow keys on it) and a switch. Saved on the device as
  `cards.languages` = `{ order, off }`. A language the user hasn't placed yet (one added in an update)
  comes last and is switched on, so new languages show up. At least one language stays on; the open
  language stays in the menu even if it was just switched off.

### Words / Phrases tab layout (Georgian, Polish, French)

```
┌─────────────────────────────┐
│ ⭐ LEARN FIRST              │  ← big card, the main entry point
│    Essential survival words │
└─────────────────────────────┘
┌─────────────────────────────┐
│ 📚 ALL WORDS                │  ← every word in this section (shuffled at first)
└─────────────────────────────┘
CATEGORIES
 [🔢 Numbers]  [🕐 Time]                         ← pinned, larger tiles
 [👋 Politeness] [🏃 Verbs] [🍎 Food] [🫀 Body] …  ← grid
```

English uses a different layout. See `04-english.md`.

### Deck screen

```
[ Learn | Test | Quiz ]                    ← mode switch
[ ▶ In order ] [ 🔀 Random ] [ ☆ only (3) ]  ← start row (§14), on every deck
┌───────────────────────────────────┐
│          the card            ⭐    │  ← a starred card: gold edge, faint tint, ⭐ in the corner
│                                   │
│ [‹] [🔊] [Reveal/Next] [☆] [📌] [📦] │  ← one bottom row within thumb reach, each ≥ 44 px
└───────────────────────────────────┘
        42 cards · 8 archived
```

- Category tiles also have a small **"Quiz"** shortcut, to start a quiz directly.
- If a category has sub-decks, its screen lists them, with an **"All"** option at the top.

### Ergonomic rules

- Large tap targets (at least 48px). The main actions sit in the lower half of the screen.
- **Tap or swipe left** → next card. **Swipe right** → previous card. There are always visible
  buttons too (never gestures only).
- Big target-language text. Georgian needs a larger font size than Latin to read comfortably.
- Quick, subtle slide/flip animations. Light haptic feedback where supported. Never sluggish.
- The app reopens exactly where it was left (language, tab, deck, mode, card).
- Clean, calm design with dark mode. Each language has a subtle accent color.

### Settings
Audio autoplay on or off, voice (female/male, and the English accent), quiz question types, quiz
round length. A **Native-speaker check** group links to **Cards to check** (§9).

---

## 4. Card types

### 4.1 Word / phrase card (Georgian, Polish, French)

| Field | Description |
|---|---|
| `text` | the word or phrase in the target language. French and Spanish nouns include the definite article (le / la / l', el / la). |
| `gender` | nouns only (Polish, French, Spanish): `"m"`, `"f"` or `"n"`. Shown as a small badge, so the gender is visible even for l' words. (This replaces writing the indefinite article un / une into `text`.) |
| `en` | English translation |
| `ru` | Russian translation |
| `ipa` | International Phonetic Alphabet |
| `soundEn` | English sound-alike spelling, syllables split with hyphens, stressed syllable in CAPS |
| `soundRu` | Russian sound-alike spelling in Cyrillic, syllables split with hyphens, stressed syllable marked with an accent (´) |
| `context` | **In Russian.** When and how to use it, politeness level, grammar notes, common mistakes, cultural notes |
| `example` | optional example sentence, with `en` and `ru` translations |
| `breakdown` | phrases only: a word-by-word list, each word with its reading (`soundRu`) and its English and Russian meaning |
| `heard` | optional, phrases: `true` for a phrase you'll mostly **hear** (what a cashier, driver or official says). The card shows a small "👂 You'll hear this" tag, in Learn and in Test. |
| `alsoSaid` | optional: other real ways to say it (shorter, casual), shown under **"Also said"**: a list of `{ text, soundEn, soundRu, ipa, note, audio }`, `note` in Russian ("коротко, на кассе"), audio at `audio/<lang>/<section>/<card id>.also-1.mp3`. Test and Quiz show only the main text. An item can have a `region` (a key of the config's `regions`, e.g. `"at": { "name": "Austria", "flag": "🇦🇹" }`): it gets a small flag tag, the card shows the tag too, and its audio uses that region's voice from `regionVoices` (German 🇦🇹 / 🇨🇭). Shared: works in every language. |
| `categories` | the categories the card belongs to, for example `["politeness"]` |
| `learnFirst` | optional, only for essential cards: `{ "deck": "signs", "order": 4 }` |
| `audio` | path to the audio file (if it's missing, hide the button) |
| `verified` | `true` once a native speaker has checked it |
| `doubt` | optional: a note (in Russian) about anything uncertain, for the native-speaker review |

### 4.2 Letter card (Georgian only)
See `01-georgian.md`.

### 4.3 Reading card (Polish and French)
This card teaches one sound, letter combination or reading rule.

| Field | Description |
|---|---|
| `pattern` | the spelling, for example `ou`, `eau`, `cz`, `rz / ż` |
| `title` | short name, for example "OU sound" or "Silent final consonants" |
| `ipa` | the sound(s) in IPA |
| `soundEn` / `soundRu` | how it sounds, compared with English and Russian sounds |
| `rule` | **in Russian:** when it is read this way, positions, exceptions |
| `examples` | **3–6 example words**, each with `text`, `ipa`, `soundRu`, `en`, `ru` and its own `audio`. The pattern is highlighted inside each word. |
| `exceptions` | optional: words that break the rule |
| `audio` | the sound on its own, or a short example |

In Test mode, a reading card shows **one example word** (pattern not highlighted). The user reads
it aloud, then taps Reveal. Quiz mode: show a word → pick the correct pronunciation (IPA or
Russian sound-alike), or show a pattern → pick the word that contains that sound.

### 4.4 Spanish card
The standard card plus per-variant data and a comparison block. See `05-spanish.md`.

### 4.5 English card
See `04-english.md`. It uses a definition, IPA and example sentence instead of sound-alikes.

### Pronunciation spelling rules
Each language file has a **reference table** of how to write each sound in the sound-alikes.
Follow it consistently on every card.

---

## 5. "Learn First": the strict rule (all languages except English)

Only words and phrases a newcomer needs **in their first days in the country**: reading signs,
finding their way, being polite, and basic survival. Test each one: *"Would a tourist be stuck or
embarrassed without this in the first week?"* If not, it goes **only** into a category.

- ❌ NOT Learn First: apple, knee, fever, cousin, blue, cat, most food, most body parts, most doctor words
- ✅ Learn First: open, closed, left, right, thank you, excuse me, how much, water, toilet, help

About **150–200 words** and **~60 phrases**, ordered from most essential to least essential. A
card can be in Learn First **and** in a category at the same time.

**Learn First word sub-decks** (plus an "All" deck that goes through them in order):

1. Politeness and basics (including **every form of "excuse me" / "sorry"**, each on its own card, with context explaining the difference)
2. Signs
3. Directions
4. Question words and little words
5. Essential verbs and needs

---

## 6. Modes

### Learn mode
The card shows everything. Tap or swipe to go through the cards.

### Test mode
- Only the target-language text is shown (for a Georgian letter: the glyph, sometimes in a random
  form; for a reading card: one example word).
- The user tries to read it or recall it, then taps **Reveal** to see everything.
- **The audio is hidden until reveal**, because hearing it would give away the answer.

### Quiz mode (multiple choice)
- **4 answer options.** Correct is green, wrong is red, then the full card is shown.
- Question types, picked at random (a setting can turn off some types):
  - Target text → pick the meaning
  - Meaning → pick the target text
  - 🔊 Listen → pick the text (only for cards with audio)
  - Letter / reading types: see §4.3 and the language files
  - English: definition → pick the word, and word → pick the definition
- Wrong answers come from the same deck and should be plausible (similar-looking letters, words
  from the same category).
- A round is 10 questions by default. At the end, show the score and a "Retry missed" button.

### Archive ("📦 Archive" button)
- Available on every card in every mode. Archiving takes the card out of **all** decks (for that
  language), with a short "Undo" toast.
- The Archive tab lists archived cards, filterable by section and category. Each has a
  **Restore** button, plus "Restore all" (with confirmation).
- A fully archived deck shows "All cards archived 🎉" with a link to the archive.
- The owner kept the name **"📦 Archive"** (not "✓ Know it"). An archived card keeps its ⭐, stays in
  its 📌 packs with a 📦 mark, and leaves every other deck, ⭐ Starred included (§14).

There is no other progress tracking apart from ⭐ stars (§14).

---

## 7. Categories (all languages except English)

All languages except English share the same category list, so the app feels the same everywhere. Each
language file says what's special for that language. **Numbers and Time are pinned at the top.**

| Category | Contents / sub-decks |
|---|---|
| 📌 🔢 **Numbers** | 0–20, the tens, hundreds, thousands, ordinals, **rule cards** for building any number (with worked examples), and a **number practice** deck that generates random numbers |
| 📌 🕐 **Time** | Days of the week · Months · Seasons · Clock time (plus rules) · Time words (today, tomorrow, now…) · Dates and years (plus rules) |
| 👋 **Greetings and politeness** | greetings, thanks, apologies, all the forms of "excuse me", forms of address |
| 🏃 **Useful verbs** | the 80–100 most common verbs, with the most useful forms and grammar notes in `context` |
| 🎨 **Describing words** | adjectives, in opposite pairs where possible |
| 🔤 **Little words** | pronouns, question words, prepositions/postpositions, conjunctions, very, also, only… |
| 🍽 **Food and drink** | sub-decks: Fruit · Vegetables · Meat and fish · Drinks · Basics · National dishes |
| ☕ **Restaurant and café** | |
| 🛒 **Shopping and money** | |
| 🚕 **Transport** | |
| 🏙 **City and directions** | |
| 🏛 **Places** | bank, post office, church, museum, hotel, embassy… |
| 🏠 **Home and household** | |
| 🫀 **Body** | |
| 💊 **Health and pharmacy** | |
| 👪 **People and family** | |
| 😊 **Feelings and personality** | |
| 👕 **Clothes** | |
| 🌈 **Colors and shapes** | |
| 🌦 **Weather and nature** | |
| 🐾 **Animals** | |
| 💼 **Work and study** | |
| 📱 **Phone and tech** | |
| 🚨 **Emergencies and safety** | |
| 🎭 **Culture** | the country's own traditions, holidays and customs |

**Phrase categories:** 🔢 Numbers and 🕐 Time (pinned), then 👋 Small talk, ☕ Restaurant,
🛒 Shopping, 🚕 Transport and taxi, 🏨 Hotel and renting, 💊 Doctor and pharmacy, 🚨 Emergencies,
📱 Phone and messages, 🎭 Culture (toasts, holidays…), 💬 Everyday expressions and reactions.

Categories are defined in each language's config file, so adding one later is easy.

---

## 8. Audio

- **Approach:** pre-generate MP3 files with a text-to-speech service and ship them with the app,
  so audio works offline at no ongoing cost.
- **Default provider:** **Microsoft Azure Text-to-Speech**. It has neural voices for Georgian
  (ka-GE), Polish (pl-PL), French (fr-FR), Spanish (one voice per variant, see `05-spanish.md`) and English (en-GB, en-US, en-AU and more), and the free
  tier should be enough. For English **regional phrases**, use a voice with the matching accent
  where one exists.
- **The provider must be swappable.** ElevenLabs is an alternative with more expressive voices.
  Make the provider a setting in the script.
- Write a script, `scripts/generate-audio`, that reads every data file and generates any missing
  audio. Re-running it only generates new or changed items.
- The API key goes in `.env`, **never committed to git**. Walk the owner through getting the key
  step by step.
- Any audio file can be **replaced by a human recording** by dropping an MP3 with the same name
  into the folder.
- If an audio file is missing, hide the button. Never show a broken button.

### How it works (decided in Phase 6)

- **Commands:** `npm run audio` makes what's missing or changed; `npm run audio -- --dry` only lists
  it and counts the characters (`--dry-run` is the same); `--lang ka`, `--limit 5` and `--voice female`
  narrow it down; `--only-missing` makes only files that don't exist yet. Housekeeping (Phase 10b):
  `--prune` deletes files the script made that no card uses any more (never human recordings);
  `--mark-wrong <list>` / `--mark-ok <list>` set the status of the files named in a pasted 🚩 list.
- **`.env` settings:** `AUDIO_PROVIDER` (`azure`, default, or `elevenlabs`), `AZURE_SPEECH_KEY`,
  `AZURE_SPEECH_REGION`, `AUDIO_RATE` (default `-10%`, slightly slow for learners). ElevenLabs needs
  `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_FEMALE` and `ELEVENLABS_VOICE_MALE`. **The ElevenLabs path
  has not been tried yet.**
- **Two voices:** every item gets `<name>.mp3` (female, the path written in the data) and
  `<name>.male.mp3`. The app plays the male file when Settings → Voice is Male, and falls back to the
  female file if there is no male one.
- **What is said:** a card's `text` (Spanish: the variant's text, in the variant's voice; English: the
  voice of the card's `region`, else the first accent).
- **One standard voice for languages with variants** (decided in Phase 10b): `audioStandard` in the
  config names the variant that has audio (Spanish: `"es"`, Spain). The data still names a file per
  variant (`x.mx.mp3`…), but files are made only for the standard and for the variants listed in
  `audioVariants` (empty for now; a variant is added after its voice passes the voice test of
  `05b-spanish-audio.md`), and only where that variant says the word differently from the standard
  (its text or IPA differs). In the app, a variant without its own file plays the standard's
  recording **when it is the same word**, with a note "🔊 Audio: Spanish from Spain"; a different word
  (papa vs patata) has no 🔊 except on the 🇪🇸 row. Reading examples play the standard's file only
  where the IPA is the same, since the sound is the point there. Cards that exist only in other
  variants (tacos, mate, che…) have no audio for now. `npm run audio -- --lang es --variant cl --dry`
  tries a variant without adding it.
- **English accents** (decided in Phase 10): a card without a `region` also gets one pair of files
  per other accent in `voices` (`x.us.mp3`, `x.us.male.mp3`, `x.au…`, `x.ie…`); the app plays the
  one for Settings → Accent and falls back to the UK file. A regional card has only its region's
  voice. Regions that aren't accents in Settings are listed in `regionVoices` in the config: their
  own voices (Canada, New Zealand, South Africa) or the accent they borrow (`"us-south": "us"`,
  `"scot": "uk"`; Azure has no Scottish or Southern US voice). Reading-card examples say their own `text`.
  An optional **`say`** field on any card or example overrides it; ` | ` inside `say` is a short pause.
  Number practice cards have no audio.
- **Georgian letters** say the letter's name, a pause, then the example word (`"say": "ბან | ბოდიში"`).
  A TTS voice can't reliably say a consonant sound on its own, so the sound is heard in the word.
  A human recording of the bare sound can replace the file.
- **`audio/manifest.json`** (committed) remembers, for each file, what was asked for and a fingerprint
  of the file, plus (since Phase 10b) the text, language, variant, provider, voice, whether SSML
  phonemes were used, the date and a `status` (`unchecked`, `ok` or `wrong`). A file whose text, voice or speed changed is made again. A file that isn't the one
  the script made (a human recording dropped in) is left alone for good; delete it to get TTS back.
- **🚩 Report audio** (Phase 10b): a small link at the bottom of every card with audio. One recording
  is reported straight away (with Undo); a card with several asks which. Reports are saved per
  language on the device and listed in Settings → **Reported audio** (`#/xx/reported`), with ▶, copy,
  share and clear. The copied text has one file path per line, ready for `--mark-wrong`.
- **Phased audio, a voice test, an audio manifest and a 🚩 report button:** follow
  `05b-spanish-audio.md` for every language. Each language starts with **one standard voice**; a
  language with variants gets the other variants' audio only after their voices pass a voice test.
  Each language file lists its own voice test words. **Never fake a variant** by changing pitch or
  speed, and never use the browser's built-in speech voice.
- If the service says "too many requests", the script waits and tries again, so the free tier's
  speed limit doesn't matter. Stopping halfway loses nothing; run it again to continue.

---

## 9. Content accuracy

- **Accuracy is critical.** Never invent words. When unsure, set `verified: false` and add a
  note in the data.
- **Cards to check** (built in Phase 11): Settings → Cards to check (`#/xx/check`) lists every
  card with `verified: false` (generated cards excluded), grouped by deck, with each card's doubt.
  It can show only the cards with a question, filter by section, and **copy** or **share** the list
  as plain text (word, reading, meaning; Spanish one line per variant; notes keep each word's
  reading and meaning) to send to a native speaker. Tapping a card opens it in full.
- **Generate content in batches** (for example one category or ~50 cards at a time). Don't
  generate everything at once.
- Avoid duplicates. A word that belongs to several categories is one card with several `categories`.

---

## 10. Build phases

Stop after each phase so the owner can test it on his phone. Commit to git after each phase.

- [x] **Phase 1: Skeleton.** Project setup, language switcher, tabs, Learn First / Random /
  Categories layout, the card components, Learn/Test/Quiz modes, archive, localStorage,
  settings. Use a handful of sample cards for each language.
- [x] **Phase 2: Deploy.** GitHub Pages + PWA install, so the owner can test on his phone from now on.
- [x] **Phase 3: Georgian Letters** (see `01-georgian.md`): all 33 letters and 8 reading tips.
  Handwritten forms postponed by the owner (no free Georgian handwriting font exists); maybe later.
- [x] **Phase 4: Georgian Learn First** words and phrases: 117 words (politeness 26, signs 25,
  directions 16, little words 24, verbs and needs 26) and 43 phrases. Below the 150–200 / ~60 target on
  purpose: only words that pass the strict test in §5; more can be added after the native-speaker review.
- [x] **Phase 5: Georgian Numbers and Time.** Numbers: 0–20 (21), tens (8), hundreds (9),
  thousands (6), ordinals (16), 8 rule cards, and Number practice (40 random numbers and prices,
  new ones on every shuffle or quiz round). Time: days (7), months (12), seasons (4), time words (34),
  clock time (11 incl. 5 rule cards), dates (8 incl. 2 rule cards). Phrases: numbers 7, time 13.
- [x] **Phase 6: Audio pipeline** and audio for everything so far: 1,292 files (646 items × female
  and male voice, Azure `ka-GE-EkaNeural` / `ka-GE-GiorgiNeural` for Georgian), about 18 MB. A sample was
  checked by running it back through Azure speech recognition. Polish and French pattern cards
  (cz, sz, ł, ou, oi, ill) have no audio yet: they need a `say` in their own phases.
- [x] **Phase 7: Polish:** Reading 32 cards (special letters 9, combinations 9, same sound 5,
  rules 6, tongue twisters 3). Learn First: 114 words (politeness 22, signs 27, directions 16, little
  words 25, verbs and needs 24) and 42 phrases. Numbers: 0–20 (21), tens (8), hundreds (9), thousands
  (7), ordinals (16), 9 rule cards, Number practice in Polish. Time: days (7), months (12), seasons (4),
  time words (27), 6 clock and 2 date rule cards. Phrases: numbers 9, time 10. Reading conventions
  in `02-polish.md` §1.
- [x] **Phase 8: French:** Reading 49 cards (vowels 8, nasals 6, consonants 8 incl. the French R,
  letters that change 7, accents 7, silent letters 6, linking 4, rhythm 3). Learn First: 123 words
  (politeness 25, signs 27, directions 19, little words 28, verbs and needs 24) and 42 phrases.
  Numbers: 0–20 (21), tens (8), hundreds (9), thousands (6), ordinals (16), 9 rule cards, Number
  practice in French. Time: days (7), months (12), seasons (4), time words (31), 6 clock and 2 date
  rule cards. Phrases: numbers 9, time 10. Conventions in `03-french.md` §1.
- [x] **Phase 9: Spanish:** variant settings and comparison layout (checked against `05-spanish.md` §2;
  reading examples now always offer each selected variant's audio, and a reading quiz type "Which
  variant is this?"). Reading 30 cards (letters 16, stress and accents 6, how the variants sound 8).
  Learn First: 92 words (politeness 24, signs 17, directions 14, little words 21, verbs and needs 16)
  and 38 phrases. Numbers: 0–20 (21), tens (10), hundreds (10), thousands (6), ordinals (10), 10 rule
  cards, Number practice in all six variants with per-variant money. Time: days (7), months (12),
  seasons (4), time words (30) and a mealtimes card, 6 clock and 2 date rule cards. Phrases: numbers
  and time 20. Every card has readings and audio for all six variants. Conventions in `05-spanish.md` §4.
- [x] **Phase 10: English:** structure (diagrams with a highlighted part and a diagram quiz, audio in
  four accents, region voices) and first decks. Words 129: things with names 20, rare and beautiful
  15, precise verbs 16, rich adjectives 15, emotions 15, commonly confused 15, Knife 17 (with the
  diagram), Trades 16. Phrases 130: idioms 25, phrasal verbs 20, turns of phrase 20, regional 35
  (all nine regions), UK vs US 20, business 10. Decisions in `04-english.md` §5.
- [x] **Categories, batch 1** (built as "Phase 11" in December 2026): the Cards to check screen (§9). 🍽 Food and drink in Georgian (65), Polish (67),
    French (71) and Spanish (82): Fruit, Vegetables, Meat and fish, Drinks, Basics, National dishes
    (Spanish dishes each shown only for their own variant). 🌈 Colors and shapes: Georgian 23,
    Polish 23, French 22, Spanish 23. English phrases: Slang 16, Proverbs 15, Euphemisms 14,
    Old-fashioned 15.
- [x] **Phase 10b: Spanish audio fix** (`05b-spanish-audio.md` Phase A and §3): the cause found
  (real, separate Azure voices per variant, played correctly: the voices themselves sound too
  alike; see 05b §1). One standard voice (🇪🇸 Spain) with the infrastructure for variant audio kept
  (§8), 5,046 regional files removed, the "Which variant is this?" quizzes off, the richer audio
  manifest, 🚩 Report audio and Settings → Reported audio. The voice test and variant audio (05b
  Phases B–D) are for later.
- [x] **Phase 11: Many languages:** Settings → **My languages** and the new language menu (§3); the
  variant system checked to be generic (§12); a per-language **`"quiz": false`** switch that greys out
  Quiz (new languages start with it, since all quiz work comes last).
- [x] **Phase 12: 🇦🇲 Armenian.** Letters (40 cards: capital and small letter, serif and sign
  styles, number value, Western sound), 9 reading tips, Learn First (5 word decks, phrases),
  Numbers (with Number practice), Time, audio (736 files, Eastern voice). Western Armenian is a
  partial variant (letters and reading tips only); historical scripts are postponed. Details:
  `13-armenian.md` (Decisions made while building).
- [x] **Phase 13: 🇸🇪 Swedish.** Reading (5 letter cards, 5 sound cards, 3 rule cards with the
  pitch accent), Learn First (5 word decks with noun forms, phrases), Numbers (with Number practice
  in kronor), Time, audio (Sofie and Mattias). Details: `09-swedish.md` (Decisions made while
  building).
- [x] **Phase 14: 🇳🇴 Norwegian and 🇩🇰 Danish.** Reading (Norwegian: 7 letter cards, 5 sound cards,
  4 rule cards with the pitch accent and Bokmål / Nynorsk; Danish: 5 letter cards, 5 sound cards with
  the soft d and stød, a rule card, and 8 "Expect this" cards), Learn First (5 word decks with noun
  forms, phrases), Numbers (the Nordic number builder; Danish has an extra "50–99 practice" deck),
  Time, audio (Pernille and Finn; Christel and Jeppe). Details: `10-norwegian.md` and
  `11-danish.md` (Decisions made while building).
- [x] **🔗 Sister languages (§13)** for Swedish, Norwegian and Danish: 252 shared concepts, the 🔗 row
  with audio on word and phrase cards, check-data rules, a checklist step (§15 step 8).
- [x] **🇬🇪 Bigger Georgian, Session 1 (Dec 2026):** the verb system (§16: verb cards, the 📖 Forms
  panel), 22 verb cards (8 converted, 14 new) and the 📘 "How Georgian verbs work" deck (7 rule cards).
  The plan for the next sessions is `TASK-georgian-expansion.md`. New languages are paused until the
  owner says so.
- [x] **🇬🇪 Bigger Georgian, Session 2 (Dec 2026):** placements fixed, the card-count table
  (`01-georgian.md`), 🎨 Describing words (50) and 🔗 Connecting words (30), 13 phrases.
- [x] **🇬🇪 Bigger Georgian, Session 3 (Dec 2026):** 🏛 Documents and Public Service Hall (49, with
  ✍️ Write it in Georgian), 🏦 Bank and money (31), 🔑 Home and bills (40), 30 phrases.
- [x] **🇬🇪 Bigger Georgian, Session 4 (Dec 2026):** 🔤 International words (62), 🪧 Read it in the wild
  (56, with Tbilisi metro stations; door signs moved here from City), 🛒 Supermarket and labels (44),
  14 supermarket phrases.
- [x] **🇬🇪 Bigger Georgian, Session 5 (Dec 2026):** verb batch 2 (18 new verbs, 40 verb cards in all),
  👋 Small talk phrases (34), ☕ Restaurant and café (68) with the 📜 Reading a Georgian menu sub-deck (34),
  18 restaurant phrases.
- [x] **🇬🇪 Bigger Georgian, Session 6 (Dec 2026):** the existing categories filled: Shopping (34),
  Transport (36), City (39), Places (36), Health (26), People (28), Feelings (18), Emergencies (14),
  Culture (39), 39 phrases; a category deck now starts with its own cards (§14).
- [x] **🇬🇪 Bigger Georgian, Session 7 (Dec 2026):** the greyed-out categories filled: Home and
  household (47), Body (30), Clothes (29), Weather and nature (37), Work and study (35), Animals (29),
  Phone and tech (26), 13 📱 Phone and messages phrases. No Georgian category is greyed out any more.
- [x] **🇬🇪 Bigger Georgian, Session 8 (Dec 2026):** verb batch 3 (18 new verbs, 58 verb cards in all;
  "hear" is the existing მესმის card), and audio for every row of the 📖 Forms tables (§16).
- [x] **🇬🇪 Georgian phrases, Session 1 (Dec 2026, `TASK-georgian-phrases.md`):** the 👂 `heard` tag and
  the "Also said" block (`alsoSaid`, §4.1, shared code, with audio), 35 new phrases (Learn First, Small
  talk, Shop and supermarket, Restaurant) and "Also said" variants on 24 existing cards.
- [x] **🇬🇪 Georgian phrases, Session 2 (Dec 2026):** Transport (23), 🏠 Home, landlord and repairs (23),
  Bank (29), Documents (33, with a 📩 SMS Reading card): 47 new phrases.
- [x] **🇬🇪 Georgian phrases, Session 3 (Dec 2026):** Doctor (23), Emergencies (14), Phone (22), Time (19),
  Culture (14), the new 🧍 Queues category (8), Everyday expressions (45): 57 new phrases. The phrases
  task (`TASK-georgian-phrases.md`) is done.
- [x] **Phase 15: 🇹🇷 Turkish (Dec 2026).** Reading (9 letter cards, 5 rule cards), Learn First (5 word
  decks with 116 words, 38 phrases), Numbers (the Turkish number builder, Number practice in lira),
  Time, 14 time and number phrases, audio (Emel and Ahmet, 732 files). Details: `12-turkish.md`
  (Decisions made while building).
- [x] **Phase 16: 🇩🇪 German (Dec 2026).** Reading (4 letter cards, 6 letter-combination cards, 5 rule
  cards), Learn First (5 word decks with 99 words, 36 phrases), Numbers (the German number builder,
  Number practice in euros), Time, 14 time and number phrases, 🇦🇹 / 🇨🇭 "Also said" items with
  regional voices, audio (Katja and Conrad). Details: `06-german.md` (Decisions made while building).
- [x] **Phase 17: 🇵🇹 Portuguese (Dec 2026).** 🇧🇷 Brazil as the main variant and 🇵🇹 Portugal as the
  second (own spelling, reading and words where they differ), Reading (3 decks, 13 cards), Learn First
  (5 word decks with 110 words, 37 phrases), Numbers (the Portuguese number builder, Number practice in
  reais and euros), Time, 14 time and number phrases, 🇧🇷 audio (Francisca and Antonio). Details:
  `08-portuguese.md` (Decisions made while building).
- [x] **Phase 18: 🇳🇱 Dutch (Dec 2026).** 🇳🇱 Netherlands as the main variant and 🇧🇪 Flemish as the
  second (own words where they differ: goeiendag, smakelijk, bankkaart, gsm; excuseer only in 🇧🇪),
  Reading (2 decks, 14 cards), Learn First (5 word decks with 108 words, 37 phrases), Numbers (the
  Dutch number builder, Number practice in euros), Time (with "vijf voor half drie"), 14 time and
  number phrases, audio (Fenna and Maarten; Dena and Arnaud for the 🇧🇪 words). Details:
  `07-dutch.md` (Decisions made while building).
- [x] **Phase 15+: New languages, one at a time:** Letters or Reading, Learn First, Numbers, Time,
  with one standard voice after a voice test on the language file's test words. Order (the owner's):
  🇦🇲 Armenian, 🇸🇪 Swedish, 🇳🇴 Norwegian, 🇩🇰 Danish and 🔗 Sister languages (§13) (done), then
  🇹🇷 Turkish (done), 🇩🇪 German (done), 🇵🇹 Portuguese (done), 🇳🇱 Dutch (done).
- [x] **Fill-in, all languages (Dec 2026, `TASK-fill-all-languages.md`):** Step 0, the concept backbone
  (§11). Two rules for every learning language: phrases name *that* language and country ("I don't
  speak Polish", never "the language"), and "Do you speak English / Russian?" sit in Learn First with
  casual "Also said" versions and audio (added to all 12). **🇵🇱 Polish Session A:** the verb tables
  (Present, Past with man / woman forms, Future; the perfective partner in the notes), 29 verb cards
  (20 new, 9 Learn First verbs converted) and the 📘 "How Polish verbs work" deck (6 cards), with audio.
  Details: `02-polish.md` §6. **🇵🇱 Polish Session B:** the existing Polish cards linked to their
  concepts, Learn First completed, and ~280 new cards (Describing and Connecting words, City, Shopping,
  Supermarket and labels, Restaurant with "Reading a Polish menu", Transport, Read it in the wild,
  International words, Small talk phrases), localized to Poland, with audio. Details: `02-polish.md` §7. **🇵🇱 Polish
  Session C:** 429 more cards (27 verbs, Home and bills, Household, Bank, Offices (light), Places,
  Health, Emergencies, Body, People, Feelings, Culture, Clothes, Weather, Animals, Work, Tech, and the
  gaps in Time and Food), localized to Poland, with audio. Details: `02-polish.md` §8. **🇵🇱 Polish Session D:** 236 phrases in every
  phrase category (with 👂 heard phrases and "Also said" versions) and 5 new phrase decks, localized,
  with audio. Polish is now filled to Georgian's level. Details: `02-polish.md` §9. **🇫🇷 French Session A:** the verb tables (Présent,
  Passé composé with avoir / être, Futur; every form with its pronoun), 30 verb cards (20 new, 10 Learn
  First verbs converted) and the 📘 "How French verbs work" deck (6 cards), with audio. Details:
  `03-french.md` §6. **🇫🇷 French Session B:** 319 old cards linked to concepts and 274 new cards
  (Learn First check, describing and connecting words, City, Read it in the wild, Transport, Shopping,
  Supermarket, Restaurant and the French menu deck, International words, Small talk), localized to
  France, with audio. Details: `03-french.md` §7. **🇫🇷 French Session C:** 426 new cards: 27 more verbs
  (reflexive verbs included), Home and bills, Bank, Offices and documents, Places, Health, Emergencies,
  Body, People, Feelings, Culture, Clothes, Weather, Animals, Work, Tech and the Time / Food gaps,
  localized to France, with audio. Details: `03-french.md` §8. **🇫🇷 French Session D:** 239 phrases in all the phrase
  categories, with "Also said" versions and 👂 heard phrases localized to France, plus five phrase decks
  (Home and landlord, Supermarket, Bank, Offices, Queues), with audio. French is now filled to
  Georgian's level. Details: `03-french.md` §9.
- [x] **Shared features (Dec 2026): deck start buttons, ⭐ Starred, 📌 My packs** (§14), built once
  in shared code for every language; tested in Georgian. The other languages are checked with the
  new-language checklist (§15) in a later session.
- [x] **🔍 Search (Dec 2026)** (§18, `docs/TASK-search-and-about-me.md` Session 1): a 🔍 button in the
  top bar searches the open language, every deck, live as you type, ignoring case and accents; results
  open as a card with all its buttons. Built once in shared code, tested in Georgian and French, and part
  of the new-language checklist (§15, step 10).
- [x] **🙋 About me, Georgian part 1 (Dec 2026)** (§19, `docs/TASK-search-and-about-me.md` Session 2):
  the About me category in Words and Phrases (pinned), Level chips 1 · 2 · 3 · All, the new 📜 story
  card, the Georgian About me words (all eight groups) and the Who I am, My work and Escape rooms phrases
  and stories, with audio. **Session 3 (Dec 2026):** the other six phrase groups and their stories;
  Georgian About me is complete. Next: the other languages, 2–3 per session (Session 4+).
- [ ] **Later: backup and pack order** (§14, not built yet): export / import of packs and stars, and
  reordering the cards inside a pack.
- [ ] **Later: Categories** for every language, a few at a time (continuing batch 1).
- [ ] **Last: Quiz add-ons** (the owner's least important item): no new quiz types are built before
  this. It covers the quiz types for new card kinds (Armenian letters, Swedish pitch accent…), the
  "Which variant is this?" quiz for languages with variants, and the "Scandinavian comparison" quiz.
  Existing quizzes keep working; a new language's cards get the standard quiz types only.

---

## 11. How the files are organised (decided in Phase 1)

```
data/_shared/categories.json     the shared word and phrase category lists (§7)
data/<lang>/config.json          the language: sections, categories, accent color, voices, Spanish variants
data/<lang>/<section>/*.json     the cards; the folder name is the section (letters, reading, words, phrases)
audio/<lang>/<section>/<id>.mp3  audio; a card's `audio` path points here. No file = no 🔊 button.
data/<lang>/diagrams/<deck>.svg  English: a line drawing that cards can highlight a part of
```

- Each card file is a list `[ … ]` of cards. A file can hold any cards of that section; which decks
  a card appears in comes only from its `categories` and `learnFirst`.
- A language's own category with the same id as a shared one replaces it (Spanish Culture has
  sub-decks per variant); a new id is added at the end of the list, or right after the category
  named in its `"after"` (Georgian 🔗 Connecting words comes after Little words).
- The card type is worked out from its fields: `letter` → letter card, `rule` → reading card,
  English config → English card, otherwise word / phrase card.
- Reading tip cards (Georgian) can leave out `pattern`, `ipa` and the sound-alikes.
- Letter cards only store the modern letter; the Asomtavruli and Nuskhuri forms are worked out
  from it. Optional `lookalikes` (letters it's confused with, used for quiz answers),
  `printVariant: true` (the serif print shape differs: ტ, წ, ჯ) and `handwritten` (path to an SVG,
  Phase 3). Mtavruli is not shown (same shapes as the normal letters).
- **Foreign words in notes** (owner's rule: nothing in the language being learned without its
  reading and meaning). Inside `context`, `rule`, `notes`, `doubt` and `exceptions`, write:
  `{{გაგიმარჯოს|га-ги-мар-джо́с|и тебе победы}}` (word | reading | meaning), `{{ღ|гх}}` for a single
  letter, sound or letter group (no meaning needed), and `{{en:th}}` for a bit of English. The app
  shows it as **word** (reading · meaning). The reading uses the `soundRu` convention, matching the
  card's own `soundRu` where the same word has a card. `breakdown` words and letter `examples` need
  `soundRu`. In the quiz, after answering, every option in the language shows its reading and meaning.
  `npm run check-data` refuses unmarked foreign words and words (over 3 letters) without a meaning.
- **Letter ids and audio names** come from the letter's name, with the apostrophe of the popped
  (ejective) letters turned into a hyphen: კ k'an → `letter-k-an`, `audio/ka/letters/k-an.mp3`;
  ქ kan → `letter-kan`. (Otherwise k'an and kan would clash.)
- Phrase Learn First has no sub-decks; its cards use `"learnFirst": { "deck": "essentials", … }`.
- **Number practice** (decided in Phase 5): `data/<lang>/number-parts.json` holds the number words
  (0–19, the tens or twenties, hundreds, thousand, money). `src/numbers.ts` puts them together, one
  builder per counting system (`"system"`: `georgian`, `polish`, `french` or `spanish`), and makes 40 cards: mostly 21–99,
  then hundreds, years, bigger numbers and prices. Georgian pieces have readings *without* stress
  marks (the builder stresses the first syllable of each word). Polish pieces carry their stress, and
  the thousands and money words come in three forms (`one` 1, `few` 2–4 but not 12–14, `many` the
  rest), so the builder picks tysiąc / tysiące / tysięcy and złoty / złote / złotych. Prices use the
  language's decimal sign (2,50 zł). French pieces have no stress marks (the builder stresses the
  last syllable of the whole number) and carry `beforeConsonant` and `link` sounds, so six cents,
  six euros and vingt et un are read as they are said. Spanish pieces have a sound for each of the six
  variants (`sounds.es`, `sounds.mx`…), stress marked; units go to 29 (one word each), with `un` and
  `veintiún` before mil and nouns, and `cien` vs `ciento`. The builder makes every number in all six
  variants (cards get a `variants` object) and softens b, d, g after a vowel in the IPA (treinta y
  dos = …i ˈðos). Money is per variant: euros and céntimos with a comma in Spain (2,50 €), pesos and
  centavos with a point in Mexico and the Caribbean ($2.50), and whole pesos in thousands in
  Colombia, Argentina and Chile, where a practice price of 2,50 becomes $2.500 (`scale`). Cards have a word-by-word list (Georgian also a formula, "64 = 3 × 20 + 4"),
  no audio, and no Archive button. A new seed (shuffle, "New numbers", a new quiz round) gives new
  numbers. `npm run check-data` checks that every number card and rule example says the number
  exactly as the builder does, so the two can't drift apart. Number cards show the digits as `en`.
- **Settings:** theme, audio autoplay, voice, quiz round length and My languages apply to all
  languages. Quiz question types, the English accent and the variants are saved per language.
- **`"quiz": false`** in a language's config (Phase 11): the Quiz button is greyed out ("Quizzes for
  … come later"), the Quiz shortcuts on tiles are hidden, and Settings has no quiz section. Every new
  language starts with it until the Quiz add-ons (§10).
- **A new language needs** (Phase 12+, and run the checklist in §15): its code in `LangCode` (`src/types.ts`) and `LANG_ORDER`
  (`src/data.ts`), a round flag in `src/ui/icons.ts`, `data/<code>/config.json`, its fonts if it has
  its own alphabet, and a number builder in `src/numbers.ts` for Number practice.
- **Word forms** (decided in Phase 13): a word card can have `"forms"` (a list of text + readings +
  meaning, e.g. a Swedish noun's en/ett form, definite and plural), shown under "Forms", and
  `"accent": 1 | 2` (Swedish pitch accent). check-data checks both. Danish words with stød have
  `"stod": true` and ˀ in their readings (decided in Phase 14); check-data checks that they agree.
- **Nordic numbers** (decided in Phase 14): Norwegian and Danish share one builder (`"system":
  "nordic"` in `number-parts.json`; `"unitsFirst": true` for Danish enogtyve). A language can add a
  Number practice deck for a range by adding a sub-deck `numbers-practice-LO-HI` (e.g.
  `numbers-practice-50-99`) to its own copy of the Numbers category in its config: it asks only
  numbers in that range, without prices.
- **Turkish numbers** (decided in Phase 15): `"system": "turkish"`: units 0–9 and tens 10–90, every
  part a separate word, no "bir" before yüz / bin; prices "X lira Y kuruş".
- **German numbers** (decided in Phase 16): `"system": "german"`: units 0–19, tens 20–90, the whole
  number one word, units before tens with "und", "eins" only at the end, no "ein" before a first
  hundert / tausend; prices "zwei Euro fünfzig", "fünfzig Cent".
- **Portuguese numbers** (decided in Phase 17): `"system": "portuguese"`: like the Spanish builder
  (units 0–19, tens, hundreds, "cem" for 100 alone), with "e" between all parts and after "mil" only
  before a number under 100 or a round hundred. A piece may carry a per-variant `text` (🇧🇷 dezesseis /
  🇵🇹 dezasseis). Prices per variant: "dois reais e cinquenta centavos" (R$ 2,50), "dois euros e
  cinquenta cêntimos" (2,50 €).
- **Dutch numbers** (decided in Phase 18): `"system": "dutch"`: units before tens with "en"
  (eenentwintig), written "ën" after twee and drie (tweeëntwintig); one word below a thousand and a
  space after "duizend" (tweeduizend vijfentwintig); 1 alone is "één", inside a number "een"; prices
  "twee euro vijftig", "vijftig cent", shown as "€ 2,50" (`signBefore`). `beforeHundred`: 2 to 6 and 8
  with their stress, and `hundredAfterUnit`: the weaker "honderd" after them, for 200 to 900 (TWEE-honderd).
- **Diagrams** (decided in Phase 10): each part a card can show has `data-part="…"` in the SVG
  (classes: `zone` = a highlight area with no outline, `line` = an outline only, `dot`, `dashed` = a
  hidden part such as the tang). A card's `"diagram": { "deck": "knife", "highlight": "tang" }` shows
  the drawing with that part coloured, and the quiz asks "Which part is highlighted?". check-data
  makes sure the drawing exists and has the part.
- **`npm run check-data`** checks every data file (ids, categories, required fields, variants)
  and counts the unverified cards. Run it after adding content.
- **Concept backbone** (decided in Dec 2026, `TASK-fill-all-languages.md` §2): every Georgian word,
  verb and phrase card has a `concept` id. `npm run concepts` exports them to `data/concepts.json`
  (id, type word / verb / phrase, English, Russian, categories, 👂 heard, and `local: "georgia"` for
  the 61 Georgia-only items: supra, Georgian dishes, lari, TBC / BOG, marshrutka, Tbilisi metro
  stations, Public Service Hall…). New ids follow the English meaning and reuse the Scandinavian id
  when the meaning is the same (200 are shared); verbs are `to-…`, numbers `n21`. The Georgia-only
  list is in `scripts/export-concepts.ts`. `npm run missing-concepts -- --lang de` lists what a
  language lacks, by category; `-- --overview` compares every language. A concept counts as present
  if a card has the id, or (until cards are linked) the same English meaning, which is a rough match.
  New cards in every language get the matching `concept` id. check-data allows one card per concept
  in a language; the sister-language check (§13) applies only to sister groups.

### Publishing and offline (decided in Phase 2)

- **Live app:** https://frosty-forest-games.github.io/languages/ . Every push to `main` runs
  `.github/workflows/deploy.yml`, which checks the data, runs the tests, builds and publishes.
  A failed check stops the publish, so a broken version never goes live.
- **Install:** `public/manifest.webmanifest` and the icons in `public/icons/` make it installable.
- **Offline:** `npm run build` also writes `dist/sw.js` (template `scripts/sw-template.js`,
  filled in by `scripts/vite-sw-plugin.ts`). It downloads the whole app, every language's cards and
  the fonts on the first visit. **Audio is not downloaded up front:** each file is saved the first
  time it plays, then works offline. (If offline audio for unplayed cards is wanted, add a
  "download audio" button in Phase 6.)
- **Updates:** a new version is downloaded in the background. If it's ready when the app opens,
  the app switches to it straight away; if it arrives while the app is in use, a message offers
  "Update". The service worker only runs in the built app, never in `npm run dev`.

---

## 12. Generic regional variant system

Spanish introduced variants (see `05-spanish.md` §2–3). **Build this as a generic feature**, so any
language can use it from its config:

- Config: a list of variants, each with a code, a flag/icon, a name and its audio voice
  - Spanish: es, mx, car, and, rio, cl
  - Portuguese: br, pt
  - Dutch: nl, be
  - Armenian: east, west
- A per-language **variant settings** block: which variants to **show** (multi-select) and the
  **main** variant
- The same data format (shared core + `variants` overrides + `onlyIn`), the same comparison block
  on the card (the extra quiz types come with the Quiz add-ons, §10)
- Languages without variants just skip all of this
- **Checked in Phase 11:** the code only uses the config (`variants`, `defaultVariants`,
  `audioStandard`, `audioVariants`); nothing is tied to Spanish except the Spanish number builder.
  A new language with variants needs only its config and data.
- **Partial variants (decided in Phase 12):** a variant with `"partial": true` (Western Armenian)
  appears only on cards that have data for it, and can't be the main variant. `audioReplace` in a
  config fixes the audio text only (Armenian: և → եւ, no ՞ at the end of a word).

## 13. 🔗 Sister languages (Swedish, Norwegian, Danish)

These three languages are closely related, and a learner of one benefits from seeing the others.
- Cards can share a `concept` id across languages (for example `concept: "house"`).
- If the user has 2+ sister languages active, a small **🔗 row** on the card shows the same word in
  the other active sister languages, with audio. For example: hus 🇸🇪 · hus 🇳🇴 · hus 🇩🇰
  (identical spelling, very different sounds).
- Later, with the Quiz add-ons (§10): a "Scandinavian comparison" quiz type.
- The same mechanism can link Spanish and Portuguese (and others) later.

**Built (Dec 2026):**
- **Groups:** a language's config says `"sisters": "scandinavian"`; languages with the same group are
  sisters. A new group (e.g. `"iberian"` for Spanish and Portuguese) needs only this and the concepts.
- **Concepts:** a word or phrase card has `"concept": "<id>"` (same id format as card ids). At most
  one card per language has a concept, and in a sister group every concept is on cards in at least
  two languages of the group: check-data checks both. (Since Dec 2026 any language can have concepts:
  they are the shared backbone, §11 "Concept backbone".) Reading cards have none (they are about each language's own
  sounds). Swedish, Norwegian and Danish share 252 concepts on 738 cards (234 are in all three):
  the cards were matched by meaning, and by hand where the English differs ("I don't speak
  Swedish / Norwegian / Danish" are one concept). Not linked: words with no counterpart
  (Vinmonopolet, hæ?) or a different meaning (innkjøring forbudt is "no entry for vehicles",
  adgang forbudt "no entry").
- **On the card:** the full card (Learn, after Reveal in Test, Quiz answers) shows a
  **🔗 Sister languages** list under the meaning: flag, word and Russian reading of each sister that
  is switched on in Settings → My languages, in the user's language order. Tapping a sister word
  plays its audio (with the chosen voice); it doesn't leave the card. No row when no sister is on or
  none has the concept. The Test front never shows it (it would give the answer away).
- **Loading:** opening a language also loads its sisters' cards (`loadSisters` in `src/data.ts`;
  logic in `src/sisters.ts`).
- **False friends** (same look, different meaning, e.g. rolig) are not marked yet: none of the
  current cards has one. When categories add some, a ⚠ note in the row is the plan.

## 14. Shared features: deck start buttons, ⭐ Starred, 📌 My packs (Dec 2026)

**Rule:** these features, like the Archive, the modes, audio and variants, are built **once** in the
shared code (`src/ui/deck.ts`, `src/ui/packs.ts`, `src/packs.ts`, `src/decks.ts`) and work in every
language, today's and future ones. There is no language-specific code for them.

### Deck start buttons
- Every deck (categories, sub-decks, Learn First, Random, ⭐ Starred, 📌 packs) has one compact row
  under the mode switch: **[▶ In order] [🔀 Random] [☆ only (N)]**.
- ▶ starts again from the first card in the deck's own order; 🔀 shuffles and starts from the first
  card. The one in use is highlighted. (They replace the old 🔀 toggle in the mode bar.)
- **A category deck's own order (Dec 2026):** first the cards whose *first* category is this one (or one
  of its sub-decks), then the cards that are only also in it, each group in file order. So 👪 People
  starts with Mother, not with Dentist (a Health card also in People).
- **☆ only (N)** limits the deck to its starred cards; N counts them. With N = 0 it's greyed out and a
  tap explains how to star. Taking the last star away switches it off. It's saved with the deck.
- In Quiz mode only ☆ only shows (a new round starts with the starred cards).
- Because the start row sets the order, whole-section decks are named without one (Dec 2026): **All
  words** / **All phrases** (was "Random"), **All sounds and rules** (Reading; "All, in order" and
  "All, random" became one), **The alphabet** (Letters; the extra "Random" button went), and "All
  words" at the top of Learn First (was "All, in order").
- Number practice has no ☆ only (its cards are made up each time, so they can't be starred) and its 🔀
  says "New numbers".

### ⭐ Starred cards (bookmarks for hard cards)
- Every card in every mode (Learn, Test front, Quiz) has a **☆ Star** button in the bottom row: tap to
  star, tap again to unstar, with Undo.
- A star belongs to the card id, so the card is highlighted **everywhere** it appears: a gold edge, a
  faint gold tint and a ⭐ in the corner (light and dark mode), and a gold row in pack lists. Starring
  never moves or copies a card.
- **⭐ Starred** is an automatic pack at the top of 📌 My packs, listing every starred card in the
  order they were starred. It can't be renamed or deleted, and is hidden while empty (starred cards
  that are archived don't count).
- Archived cards keep their star but stay out of ⭐ Starred, like every normal deck.
- Saved in localStorage as `cards.<lang>.starred` (a list of card ids), next to `cards.<lang>.archive`.

### 📌 My packs (the user's own card stacks)
- **Where:** a **📌 My packs** tab in the bottom bar, between the sections and 📦 Archive
  (`#/<lang>/packs`; a pack opens at `#/<lang>/packs/deck/<id>`, ⭐ Starred at `…/deck/starred`).
- A pack is a list of **card ids** (references, never copies) picked by hand from anywhere in one
  language: it can mix letters, reading cards, words and phrases. A card can be in several packs.
  Adding or removing never changes the card in its own deck. Packs are per language.
- **📌 Pack** on every card opens "Add to a pack": a name box with **＋ New pack** at the top (an empty
  name gives "Pack 1", "Pack 2"…, the first free one) that makes the pack with the card in it, then
  every pack with a checkbox (tick = add, untick = remove). A card in at least one pack shows a
  filled 📌.
- A pack opens like any other deck: the same start row, card view, modes and buttons. The pack's
  **✏️ Edit** (in the top bar of the pack, and on its row in My packs) is its list view: rename, ✕ to
  remove one card, and 🗑 Delete pack (with a confirmation). Deleting a pack never deletes, archives
  or unstars a card. ＋ New pack in the tab makes an empty pack.
- Archived cards stay in packs with a "📦 Archived · still in this pack" note, and their 📦 button
  becomes **Restore**.
- Languages with variants: cards follow the current variant settings; an `onlyIn` card whose variant
  is hidden still shows in a pack, with a note ("Only in 🇲🇽 Mexico · hidden by your variant
  settings").
- A card id that no longer exists is skipped quietly and logged to the console.
- Quiz in a pack takes wrong answers from the pack first, then from the sections its cards come from.
- Saved in localStorage as `cards.<lang>.packs`: a list of `{ id, name, cardIds[], createdAt }`.

### Card ids
- Stars and packs remember cards **by id**, so ids must be unique within a language, simple
  (lowercase letters, digits, `.`, `_`, `-`) and **never renamed** once published. A renamed id
  silently drops the card from stars and packs. `npm run check-data` and `npm test` check this for
  every language. (Checked in Dec 2026: all existing ids already met it; nothing changed.)

### Not built yet (planned)
- **Backup:** export / import of packs and stars (for example a file to save and load).
- **Reordering** the cards inside a pack (they're in the order they were added).

## 15. New-language checklist

Run this for every new language. Steps 2–8 are automated: `npm run build`, then
`npx vite preview --port 4177`, then **`npm run checklist -- <codes>`** (no codes = every language). It
opens every deck in a phone-sized browser and runs the test pack (`scripts/checklist.cjs`). Checked for
all nine languages in Dec 2026.

1. Code in `LangCode` and `LANG_ORDER`, round flag, `data/<code>/config.json`, fonts, number builder
   (§11). `npm run check-data` and `npm test` pass (the tests loop over every configured language).
2. **Card ids** are unique within the language, simple and stable (§14).
3. **⭐ ☆ / 📌 / 📦** appear on every card type the language has (letters, reading, words, phrases),
   in Learn, on the Test front and in Quiz, each at least 44 px; a starred card is highlighted.
4. **The start row** shows on every deck: Learn First, its sub-decks, categories, sub-decks,
   Random / All, Number practice ("New numbers", no ☆ only).
5. **A test pack:** create one from 📌 with an empty name ("Pack 1"), add a card from each section,
   open it from 📌 My packs, try ▶ / 🔀 / ☆ only and Quiz, rename it, ✕ one card, archive one card
   (it stays with 📦), then delete the pack (the cards keep their stars).
6. ⭐ Starred appears at the top of My packs after starring, and disappears when the last star goes.
7. Languages with variants: an `onlyIn` card of a hidden variant still shows in a pack, with its note.
8. Languages with sister languages (§13): a linked number card shows 🔗 with every sister language,
   and the row goes when the sisters are switched off in My languages. Link the new language's
   cards with `concept` (check-data warns about a concept no sister has).
9. Special signs in the readings (ð, θ, ' …) are explained in the config's `readingSigns` (§17).
10. **🔍 Search** (§18): the 🔍 button opens search with the keyboard ready, on the tab's filter; a
   card's text typed in capitals and without accents finds it; the result opens with ☆ / 📌 / 📦; Back
   keeps the query; nonsense shows "No results"; an archived card is found with 📦.
11. **🙋 About me** (§19), once the language has its About me cards: the pinned 🙋 tile in Words and
   Phrases opens the menu with "All about me" first; a Phrases sub-deck shows the Level chips and goes
   Level 1 → 2 → 3; a 📜 story shows its paragraph, a tapped sentence shows its readings and plays, and
   ▶ Play all plays them in turn; the Quiz skips stories.

---

## 16. Verbs and the 📖 Forms panel (Dec 2026, built for Georgian)

Shared code (`src/verbs.ts`, `src/ui/verbs.ts`), driven by data, so any language can use it for its
own conjugation tables.

- **A verb card** is a word card with `"type": "verb"`. Its `text` is the "I" form of the present
  (Georgian ვაკეთებ), shown big as usual, with `en` / `ru` ("I do / я делаю"). Under it, small: the
  dictionary form in `noun` (`text`, `soundRu`, `soundEn`, `en`, `ru`; Georgian has no infinitive,
  so this is the verbal noun კეთება), a tag (`verbTag`) and the **📖 Forms** button. Star, Pack,
  Archive, audio, Test and Quiz treat it like any word card.
- **`tenses`** on the card: tense id → `{ "forms": { "1sg": {…}, … "3pl": {…} }, "note": "…",
  "pronouns": "erg" }`. Each form has `text`, `soundEn`, `soundRu`, `en`, `ru` (and may have `ipa`).
  `note` is one Russian line under the table (a note: foreign words as `{{word|reading|meaning}}`).
  `pronouns` names a pronoun set from the config when the tense needs other pronouns (Georgian: მას
  for upside-down verbs, მან in the past). `"pronounsInForms": true` in the config is for languages whose forms
  already start with their pronoun (French "j'ai", "nous avons": the pronoun changes the sound); the
  table then shows only the small "I · я" label, not the pronoun again. (The task file suggested `forms` / `formsNote`, but `forms`
  was already the Swedish noun forms, so the verb data is `tenses`.)
- **The config's `conjugation`:** `persons` (row ids with English and Russian labels), `pronouns`
  (sets, `default` required), `tenses` (id, English `name`, Russian `ru`; `"more": true` puts a tense
  under "More tenses ▾") and `tags` (the verb tags with their name). A new tense needs only data: add
  it to the config and to the cards. More tenses the card doesn't have yet are listed as "coming later".
- **The 📖 Forms panel** is a bottom sheet: tabs for the main tenses, a row per person (pronoun with its
  reading, the form, its readings and meaning) and the note. ✕, a tap outside, Escape or a swipe down
  closes it (every sheet in the app now closes this way).
- **Audio for a form** is found by its path, `audio/<lang>/verbs/<card id>/<tense>-<person>.mp3`. A row
  plays when tapped once its file exists, and shows 🔊 then; until then it has no sound. `npm run audio`
  makes these files (both voices) for every verb whose card has audio (Georgian since Dec 2026).
- **Rule cards inside a word category** (Georgian 📘 "How Georgian verbs work") use the Reading card
  format (`title`, `rule`, `examples` with audio) and sit in a sub-deck of the category.
- `npm run check-data` checks the config's `conjugation` and every verb: known tenses, persons,
  pronoun sets and tags, all five fields on every form, and the notes.

---

## 17. Signs in the readings (Dec 2026)

The Russian and English sound-alikes keep a few special signs where Russian has no letter for the
sound, so the readings stay accurate: Danish ð (the soft d) and ˀ (stød), Spanish θ, French ⁿ (nasal
vowels), Polish у̯ (ł), Armenian and Georgian һ, Georgian ' (the "popped" consonants), Swedish and
Norwegian ♪ (the two-peaked melody). The owner decided to keep them rather than simplify, but every
sign must be explained where it is seen:

- Each language's config has **`readingSigns`**: sign → a short Russian explanation (a note:
  foreign words as `{{word|reading|meaning}}`, English as `{{en:…}}`), checked by `npm run check-data`.
- A card whose readings (the RU / EN chips, word-by-word readings, example readings, readings inside
  notes; not the IPA) use one of these signs shows a small **"Signs in the readings: ð ˀ"** line at the
  bottom; tapping it opens the explanations. Shared code: `src/signs.ts`, `signKey` in `src/ui/cards.ts`.
- A new language that uses a special sign adds it to `readingSigns` (part of the new-language checklist).

---

## 18. 🔍 Search (Dec 2026)

- **Where:** a 🔍 button in the top bar, on every screen of a language (`#/<lang>/search`). It opens with
  the keyboard ready. Opened from a tab, it starts on that tab's filter.
- **Scope:** the open language only, every category and deck. Filter tabs: **All** plus the language's
  own tabs (Letters / Reading / Words / Phrases). Cards hidden by the variant settings are left out;
  archived cards are included, marked 📦. Number-practice cards are made by the app and never found.
- **What it matches:** the card's text, its English and Russian, Spanish variant texts, "Also said"
  variants, every row of the 📖 Forms tables (the result says which form matched: "→ წავედი"), the
  verbal noun, Swedish noun forms, letters and their names, reading-rule patterns and examples, English
  cards' definitions and examples, and the user's own 📌 pack names (a matching pack opens the pack).
  The 📜 story cards' sentences and their meanings are in the index too (the result says which sentence
  matched).
- **How:** live as you type. Case, accents and marks are ignored (`zolty` finds `żółty`, `cafe` finds
  `café`, Georgian capitals find small letters); apostrophes are dropped (`cest` finds `c'est`).
  Order: exact match, then the text starting with the query, then a word starting with it, then
  anywhere; the card's own text before an example word on a rule card, and both before a translation;
  then the shorter text. 60 results at a time, with "Show more".
- **A result** shows the type (🔤 word, 📖 verb, 💬 phrase, 📜 story, 🔠 letter, 🔈 reading rule), the
  text, EN · RU, the category and ⭐ / 📌 / 📦. Tapping it opens the card alone
  (`#/<lang>/search/card/<id>`): Learn / Test, 🔊, Star, Pack, Archive / Restore, 📖 Forms; the big
  button and ← go back to the results with the query kept (kept until the app is closed).
- **Speed:** the index is built once per language, the first time search opens (a few milliseconds).
- **Code:** `src/search.ts` (index and matching, unit-tested), `src/ui/search.ts` (screen), the one-card
  deck in `src/ui/deck.ts` (`foundDeck`).

## 19. 🙋 About me and 📜 story cards (Dec 2026)

Source text and rules: `docs/TASK-search-and-about-me.md` Part 2. Built in shared code; Georgian first.

- **The category:** `about-me` (🙋 About me), in both Words and Phrases, `pinned: true` (it sits in the
  pinned grid, after Learn First and before the normal categories). Its nine sub-decks: `me-who` 👋 Who
  I am, `me-work` 💼 My work, `me-escape` 🧩 Escape rooms and puzzle games, `me-writing` ✍️ Writing and
  game design, `me-voice` 🎙 Voice acting, `me-dnd` 🎲 D&D and my channel, `me-interests` 🎮 My interests,
  `me-languages` 🌍 My languages, `me-favourites` ⭐ My favourites. For now it is defined in each
  language's `config.json` (Georgian so far), since a category only shows once the language has its
  cards; the menu's first deck is named by the category's `allName` ("All about me").
- **Levels:** an About me card has `level`: 1 "In one sentence", 2 "A bit more", 3 "The full story"
  (📜 stories). A deck whose cards have levels is sorted Level 1 → 2 → 3 (file order kept inside a
  level), and when it has more than one level its start row gets **Level chips 1 · 2 · 3 · All**
  (several can be on; none, or all of them, means All; remembered per deck). Phrases show a small
  "Level 2 · A bit more" tag. A card without `level` (an existing card reused in About me, such as
  "I live in Tbilisi") counts as Level 1. Words are all Level 1, so word decks show no chips.
- **📜 Story card** (`"type": "story"`, a phrase card): `sentences` is the paragraph, sentence by
  sentence; each sentence has `text`, `ipa`, `soundEn`, `soundRu`, `en`, `ru`, `breakdown` and its own
  `audio` (`audio/<lang>/phrases/<id>.s1.mp3`…). The card's `text` is the sentences joined with spaces
  (check-data enforces it), its `audio` the whole paragraph, and its `en` / `ru` the story's title. No
  card-level readings. The card shows the paragraph with each sentence tappable (the panel below it
  shows that sentence's readings, meaning and word by word, and plays it), ▶ Play all (the sentences in
  turn, highlighted as they play), and a collapsible Translation. Test mode shows the paragraph; the
  Quiz skips stories and never uses them as wrong answers. Search finds a story by any sentence.
- **Blanks:** name, age and durations are written `___` (privacy). Readings keep `___`; the card's
  `say` has "…" in its place, so the recording pauses there; `context` says what to put in.
- **Concepts:** every About me card has a `concept` starting with `me-` (stories: their id), so each
  language gets the same cards. Existing cards reused in About me keep their own concept.
- **Code:** `byLevel` / `cardLevel` in `src/decks.ts`, the chips in `src/ui/deck.ts` (`levelRow`),
  `storyFull` in `src/ui/cards.ts`, `playAll` in `src/ui/audio.ts`, `isStory` in `src/quiz.ts`;
  check-data's `checkStory`; generate-audio makes the sentence files.
- **To read them all:** `npm run about-me-doc -- --lang <code>` writes `docs/about-me/<code>.md`: every
  word, phrase and story with readings, meanings and the checker's questions (⚠), sub-deck by sub-deck.
