# TASK: Fill words, verbs and phrases for all languages, Georgian-style

> **For Claude Code:** Georgian is finished and is the **reference language**. This task brings
> every other learning language up to a similar standard, **adapted to each country**. English
> is excluded (it has its own vocabulary structure, see `04-english.md`).
>
> Read `CLAUDE.md`, `docs/00-APP-PLAN.md`, the language's own file (`02-polish.md`, `06-german.md`,
> etc.), and look at how the Georgian data is structured. Don't load all the language files at once.
> Do **one session at a time** (§6). The owner says which language and which session.
>
> Keep the existing names and rules (📦 Archive / Restore, the start row, Star / Pack, `cards.<lang>.…`
> keys, the verb 📖 Forms panel, the "Also said" variants, the 👂 heard marker).

---

## 1. Principle: same backbone, local flavour

- **~80% of the content is shared:** the same useful concepts (left / right, the bill, "it's
  broken", "who's last in the queue?") are needed everywhere.
- **~20% is local:** each country has its own shops, transport, food, customs and everyday
  questions. Georgia's "TBC or Bank of Georgia?" doesn't exist in Germany; Germany has "Pfand"
  (bottle deposit), the Netherlands has "pinnen", Turkey has the dolmuş.
- **Never translate a Georgia-specific item blindly.** Replace it with the local equivalent, or drop it.
- **Size:** about **70–80% of Georgian's size** per category is enough. Good, useful cards beat padding.

---

## 2. Step 0: the shared concept list (do once, before any language)

Make the shared backbone machine-readable, so later sessions are cheap:

1. Write a script that exports every Georgian **word and phrase** into `data/concepts.json`:
   a stable **concept id**, the English meaning, the Russian meaning, the category, the type
   (word / verb / phrase), whether it's a 👂 heard phrase, and a flag
   `local: "georgia"` for Georgia-specific items (TBC / BOG, marshrutka, Public Service Hall
   processes, Georgian dishes, supra, Georgian metro stations, Georgian holidays…). Use the
   existing `concept` field if cards already have one. Otherwise add `concept` ids to the Georgian cards.
2. Write a script, `scripts/missing-concepts --lang de`, that lists the shared (non-local)
   concepts a language doesn't have yet, grouped by category, with counts. **Each session starts
   by running it**, so Claude Code only writes what's missing and never re-reads all the data.
3. New cards in every language get the matching `concept` id. This also feeds 🔗 Sister languages
   (master plan §12), and lets the owner compare the same word across languages later.

**Token rule:** never open large data files whole. Use the scripts, counts and small samples.

---

## 3. What each language gets

### 3.1 Categories
The **same category list as Georgian** (including the newer ones: Verbs, International words, Read
it in the wild, Supermarket and labels, Home and bills, Bank and money, Small talk, Connecting
words, Describing words, the menu sub-deck in Restaurant, Queues…), with these changes:

| Georgian category | In other languages |
|---|---|
| 🏛 Documents and Public Service Hall | Becomes a **light "🏛 Offices and documents"** (~20 cards): passport, ID, form, signature, appointment, queue number, copy, stamp, fee, registration, police report, embassy. A tourist / visitor level. The owner doesn't live in these countries. |
| 🪧 Read it in the wild | Local signs: street-name words, shop fronts, door signs, typical public notices, and the **local transport network's** key words (e.g. U-Bahn / S-Bahn, Métro / RER, metro / tram / dolmuş) |
| 🔤 International words | The same idea, using that language's international words. For Armenian it's reading practice of the script, like Georgian. For Latin-script languages, focus on **look-alike words that are pronounced surprisingly** (e.g. French "parking", German "Handy", Portuguese "shopping"). |
| ☕ Restaurant → menu sub-deck | **That country's dishes and menu sections** |
| 🎭 Culture | That country's customs, holidays, food culture and etiquette |
| 🛒 Supermarket and labels | Local label words, products, checkout habits |

### 3.2 Verbs (the 📖 Forms panel)
- **About 40 verbs** per language (Georgian's batches 1 and 2), same concepts and order.
- The card's quick view shows the **"I" form, present tense**, plus the dictionary form small
  underneath, like Georgian. Tables follow each language's own grammar, defined in its config:

| Language | Dictionary form | Tabs | Pronouns / notes |
|---|---|---|---|
| 🇵🇱 Polish | infinitive | Present · Past · Future | ja, ty, on/ona/ono, my, wy, oni/one. **The past tense has gender** (byłem / byłam): show the m / f forms in a row. Note the aspect pair (robić / zrobić). |
| 🇫🇷 French | infinitive | Présent · Passé composé · Futur | je, tu, il/elle, nous, vous, ils/elles. Show **avoir / être** in the passé composé. |
| 🇪🇸 Spanish | infinitive | Presente · Pretérito · Futuro | yo, tú, **vos** (only if 🧉 or 🇨🇱 is shown), él/ella/usted, nosotros, **vosotros** (only if 🇪🇸 is shown), ellos/ustedes. Follows the variant settings. |
| 🇵🇹 Portuguese | infinitive | Presente · Pretérito perfeito · Futuro | eu, tu (🇵🇹 mainly), você/ele/ela, nós, vocês/eles/elas. Note 🇧🇷 "vou + infinitive" as the everyday future. |
| 🇩🇪 German | infinitive | Präsens · Perfekt · Futur | ich, du, er/sie/es, wir, ihr, sie/Sie. Show **haben / sein** in the Perfekt. Mark separable verbs (an|rufen). |
| 🇳🇱 Dutch | infinitive | Presens · Perfectum · Toekomend | ik, jij/u, hij/zij, wij, jullie, zij. Show **hebben / zijn**. |
| 🇸🇪 🇳🇴 🇩🇰 Scandinavian | infinitive | **No person table**, because the verbs don't change for person. Instead, a **"Key forms" table**: infinitive · present · past · perfect · imperative, with one example sentence each. | The quick view shows "jag skriver / I write". |
| 🇹🇷 Turkish | -mek / -mak | Şimdiki (present, -iyor) · Geçmiş (past, -di) · Gelecek (future, -ecek) | ben, sen, o, biz, siz, onlar. One line explaining vowel harmony per tab. |
| 🇦🇲 Armenian | infinitive (-ել / -ալ) | Present · Past · Future | ես, դու, նա, մենք, դուք, նրանք. Show the auxiliary pattern (գրում եմ). Eastern first; Western only via variants. |

- A short **"How verbs work"** rule-card deck per language (4–6 cards), like Georgian's.

### 3.3 Phrases
- The **same phrase categories** as Georgian (Learn First, Small talk, Shop, Restaurant, Transport,
  Home, Bank, Offices (light), Doctor, Emergencies, Phone, Numbers and time, Culture, Queues,
  Everyday expressions).
- **Same rules:** realistic, a **full version + "Also said" casual versions**, 👂 heard phrases,
  polite form by default (with the casual "tu / du / ты-form" noted where it matters), and a breakdown.
- **Localize the heard phrases** to what that country's cashiers, drivers and waiters really say.

### 3.4 "Only here" (local) items, about 15–25 per language
Each language gets its own local cards on top of the shared backbone, spread through the right
categories. These are **starting ideas only**; replace any that are wrong or outdated:

| Language | Local ideas |
|---|---|
| 🇵🇱 Polish | "Paragon czy faktura?" (receipt or invoice?), BLIK payments, the ○ / ▽ toilet signs, Żabka, kantor, "Dzień dobry" when entering a shop, imieniny, mleczny bar |
| 🇫🇷 French | "Sur place ou à emporter ?", the "Bonjour" etiquette, boulangerie words (une baguette tradition, pain au chocolat / chocolatine), tabac, carte Navigo, apéro, "l'addition" vs "la note", la bise |
| 🇪🇸 Spanish | per variant: menú del día (🇪🇸), "¿Me cobras?", propina customs, mate (🧉), "¿Para llevar o para comer aquí?", "¿Me das…?", tapas / raciones, "¿Quién es el último?" (🇪🇸 queue), comida corrida (🇲🇽) |
| 🇵🇹 Portuguese | "Contribuinte?" / "Quer número de contribuinte?" (🇵🇹 tax number at checkout), "CPF na nota?" (🇧🇷), Multibanco / MB Way (🇵🇹), Pix (🇧🇷), uma bica / um galão (🇵🇹 coffee), senha (queue ticket), "Pode ser?" |
| 🇩🇪 German | Pfand / Pfandautomat, "Mit Karte oder bar?", "Brauchen Sie eine Tüte?", "Zum hier essen oder mitnehmen?", Sonntagsruhe, Ruhezeit, Anmeldung, Deutschland-Ticket, the "Sie / du" switch |
| 🇳🇱 Dutch | pinnen ("Kan ik pinnen?"), "Bonnetje erbij?" (receipt?), OV-chipkaart / check in–check out, fietspad, "Wil je een tasje?", gezellig, borrel, AH bonuskaart |
| 🇸🇪 Swedish | nummerlapp (queue ticket), Swish, fika, Systembolaget, "kvitto?", pant (bottle deposit), lagom |
| 🇳🇴 Norwegian | Vipps, pant, Vinmonopolet, "Vil du ha pose?", matpakke, "Takk for maten", kos / koselig, friluftsliv |
| 🇩🇰 Danish | MobilePay, pant, "Vil du have en pose?", hygge, "Tak for mad", Rejsekort, smørrebrød etiquette, cykel words |
| 🇹🇷 Turkish | dolmuş ("İnecek var!" = someone's getting off), İstanbulkart, çay culture ("Çay ister misin?"), pazarlık (bargaining), nöbetçi eczane, "Buyurun", "Kolay gelsin", "Afiyet olsun", the "Fiş ister misiniz?" receipt question |
| 🇦🇲 Armenian | Yerevan metro and marshrutka words, Idram / Easypay terminals, "Ի՞նչ արժե", the toast culture, lavash / khorovats, coffee culture (սուրճ), Russian loanwords people mix in |

---

## 4. Quality rules (same as Georgian)
- Correct, natural language. Mark everything `verified: false`. If unsure, skip it and list it in the report.
- Follow each language file's pronunciation conventions for `soundEn` / `soundRu`.
- Nouns get their gender / article / plural where the language file asks for them.
- Variant languages (Spanish, Portuguese, Dutch, Armenian): fill the main variant fully; add
  variant overrides only where they really differ. Don't duplicate cards.
- No duplicates: one card can have several categories.
- **Name the language and the country.** A phrase that names the language or the country names
  *that* language or country in the card text: "I don't speak Polish", "I'm learning Polish",
  "I really like Poland", never "the language" or "the country". The generic wording is only for
  the hidden `concept` id (`i-really-like-the-country`). (Checked in every language, Dec 2026.)
- **"Do you speak English?" and "Do you speak Russian?"** are phrases in every learning language
  (all except English), in Learn First (`learnFirst.deck: "essentials"`), with the concepts
  `do-you-speak-english` / `do-you-speak-russian`: the polite form as the card, and the casual
  versions ("ты"-form, the short everyday question) under "Also said", with audio. (Added to every
  language, Dec 2026.)

## 5. Audio
At the end of each session, generate audio for the new cards (main form and "Also said" variants), following
the audio rules (`05b-spanish-audio.md`): only real voices, a manifest, no fake variants.

## 6. Sessions

**Step 0 (once):** §2, the concept list and the missing-concepts script. Report the Georgian
concept count per category.
**Done (Dec 2026):** 1333 Georgian concepts (1272 shared, 61 Georgia-only), `npm run concepts`,
`npm run missing-concepts -- --lang <code>` (master plan §11 "Concept backbone").

**Then per language, 4 sessions:**
**Done:** 🇵🇱 Polish Sessions A, B, C and D: Polish is complete (Dec 2026). 🇫🇷 French Sessions A, B, C and D: French is complete (Dec 2026).

Notes from 🇵🇱 Polish Session B, for the other languages:
- **Link the old cards first.** Most cards built before Step 0 have no `concept`, so `missing-concepts`
  undercounts them ("by meaning" is rough). Session B linked them by hand, then wrote only what was missing.
- **Small talk** is a phrase-only category in Georgian, so Session B writes the Small talk *phrases*;
  Session D does the other phrase categories. **City** (in neither list) is done in Session B with
  Transport; **Places** goes to Session C.
- **Learn First check** covers the Learn First *phrases* too.
- "Only here" items that belong to a Session B category (Żabka, kasownik, bar mleczny, paragon…) are done
  in Session B as part of localizing; Session C adds the rest.

Notes from 🇵🇱 Polish Session C:
- Session C is mostly *word* cards. Where Georgian's category is phrase-heavy (Bank, Emergencies,
  Culture), the phrase part waits for Session D.
- **Places** fits well in Session C; **Offices** stays light (about 25 cards), as the plan says.
- Add the missing pieces of Time, Food and Colors in the same session, as `missing-concepts` shows them.

Notes from 🇵🇱 Polish Session D:
- Add the phrase-only decks to the language's config first (Home / landlord as the renamed "hotel" deck,
  Supermarket, Bank, Offices, Queues), as Georgian does.
- Before writing a phrase, check that its id is free: a few phrases (Smacznego, Na zdrowie) were already
  word cards and only needed their concept.
- About 240 phrases fit in one session when written in 6 batches of 20–60.

Notes from 🇫🇷 French Session A:
- Languages where the pronoun changes the sound of the form (French elision and liaison) put the
  pronoun into each form and set `"pronounsInForms": true` in the config's `conjugation`.
- Learn First verbs written as infinitives (payer, manger…) were switched to the "I" form when they became
  verb cards, so every verb card looks the same; their ids stay, and the audio is remade automatically.

Notes from 🇫🇷 French Session B:
- Readings come from hand-written IPA, so each card needs its IPA; write the notes with the same IPA
  (`[[text|ipa|meaning]]` in the batch scripts) and check-data catches any French word left without one.
- Abbreviations and brand names in notes (RER, Navigo, Leroy Merlin) need a meaning too.
- Where the language uses one word for two Georgian concepts (la place = square and seat), give the card
  one concept and mention the other meaning in the note.

Notes from 🇫🇷 French Session C:
- Reflexive verbs need forms with the reflexive pronoun inside (je m'assieds, je me suis assis(e)); the
  verb builder takes a flag for that.
- The audio script speaks the card text as it is: a text with " / " (content / contente) needs a `say`
  text ("content, contente"), or the voice reads the slash.
- Where the language uses one word for both "morning" and "in the morning" (le matin), don't make a
  second card: skip the concept and say so in the docs.

Notes from 🇫🇷 French Session D:
- Put the man's form in the card text and the woman's form in "Also said" (Je suis végétarien /
  végétarienne): no slash, no `say` needed, and both forms get audio.
- A word card can already hold a phrase-like text (santé !): pick a fuller phrase for the phrase concept
  (À votre santé !) and keep the word card as it is.
- Where a Georgian habit doesn't exist in the country (asking "who's last?" in a queue), write what people
  there do instead and say so in the note.
1. **Session A:** run `missing-concepts`, show the table (what the language has vs Georgian),
   then the **verb system** for this language (§3.2: config, tables) + ~20 verbs + the "How verbs work" deck
2. **Session B:** categories, first half: Learn First check, Small talk, Shop / Supermarket, Restaurant
   (+ menu), Transport, Read it in the wild, International words, Connecting words, Describing words
3. **Session C:** categories, second half: Home and bills, Bank, Offices (light), Health, People,
   Feelings, Emergencies, Culture, the greyed-out ones (home, body, clothes, weather, work, animals,
   tech) + the remaining ~20 verbs + the "Only here" items
4. **Session D:** phrases, all categories (§3.3), localized, with "Also said" and 👂

**Suggested language order** (the owner can change it): the languages already built first, starting
with those the owner uses most, then the rest as they're built. For a **language that isn't built
yet**, do its normal build phases first, then Sessions A–D.

At the end of every session: update the language's doc file, show a short summary (cards added
per category, skipped items), tell the owner how to check it on his phone, and commit.

**If tokens are short:** Sessions A + B alone already make a language very usable. C and D can come later.
