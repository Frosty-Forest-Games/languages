# 🇬🇪 Georgian: Content Specification

> Read `00-APP-PLAN.md` first. This file covers only what is specific to Georgian.

**Sections:** 🔤 Letters · 📖 Words · 💬 Phrases
**Card fields:** the standard word/phrase card (master plan §4.1). `context` is in Russian.

---

## 1. Pronunciation conventions

Georgian has sounds that English and Russian don't have. Use these rules in `soundEn` / `soundRu`:

- **Ejective ("popping") consonants**, კ პ ტ წ ჭ ყ: write them with an apostrophe in both
  sound-alikes, for example `k'` / `к'`. Any card containing one should mention it in `context`.
- **Aspirated consonants**, თ ფ ქ ჩ ც: these are pronounced with a puff of air and written plainly
  (`t`, `p`, `k`, `ch`, `ts`).
- **ღ:** a soft, throaty "gh", like a French R. Write it `gh` / `гх`.
- **ხ:** a harsh "kh", like the Russian х or the Scottish "loch". Write it `kh` / `х`.
- **ყ:** a deep throat-click "q'". Write it `q'` / `къ`.
- **Stress** in Georgian is weak. Mark it in `soundEn` with CAPS, but don't exaggerate it.
- **Stress in `soundRu`** (decided in Phase 3): new words get the accent mark on the **first
  syllable**, and the card's `doubt` asks the native speaker to check it. A few early cards
  (გამარჯობა, უკაცრავად) follow phrasebook stress instead; the review should settle these.

**Reference table (all 33 letters):**

| Letter | Name | IPA | EN | RU |
|---|---|---|---|---|
| ა | an | ɑ | a (father) | а |
| ბ | ban | b | b | б |
| გ | gan | ɡ | g (go) | г |
| დ | don | d | d | д |
| ე | en | ɛ | e (bed) | э |
| ვ | vin | v | v | в |
| ზ | zen | z | z | з |
| თ | tan | tʰ | t | т |
| ი | in | i | ee | и |
| კ | k'an | kʼ | k' | к' |
| ლ | las | l | l | л |
| მ | man | m | m | м |
| ნ | nar | n | n | н |
| ო | on | ɔ | o | о |
| პ | p'ar | pʼ | p' | п' |
| ჟ | zhan | ʒ | zh | ж |
| რ | rae | r | r (rolled) | р |
| ს | san | s | s | с |
| ტ | t'ar | tʼ | t' | т' |
| უ | un | u | oo | у |
| ფ | par | pʰ | p | п |
| ქ | kan | kʰ | k | к |
| ღ | ghan | ɣ | gh | гх |
| ყ | q'ar | qʼ | q' | къ |
| შ | shin | ʃ | sh | ш |
| ჩ | chin | t͡ʃʰ | ch | ч |
| ც | tsan | t͡sʰ | ts | ц |
| ძ | dzil | d͡z | dz | дз |
| წ | ts'il | t͡sʼ | ts' | ц' |
| ჭ | ch'ar | t͡ʃʼ | ch' | ч' |
| ხ | khan | χ | kh | х |
| ჯ | jan | d͡ʒ | j | дж |
| ჰ | hae | h | h | һ (лёгкое х) |

---

## 2. Letters section

All 33 modern Georgian letters (Mkhedruli), in alphabetical order.

### Letter card

The main letter is shown big. Below it, under "Other forms of this letter", the card shows **only the
forms that really look different**. (Decided with the owner: identical-looking forms are left out.)

1. **Print variant:** only for the few letters whose printed (serif) shape differs from the everyday
   sans shape: ტ, წ, ჯ. Set `"printVariant": true` on those cards. For every other letter, sans,
   serif and bold fonts give the same shape, so no font row is shown.
2. **Handwritten / cursive:** how people actually write it. *Not done yet.* In Phase 3 no
   open-licensed Georgian handwriting font could be found (Fontsource only has Noto Sans/Serif
   Georgian; "Mkhedruli Grunge" is OFL but a distressed display font, not handwriting). **Postponed by
   the owner**; maybe later (photos of a native speaker's handwriting, or drawn SVGs). A card shows
   the form once its `handwritten` field points to an image.
3. **Asomtavruli and Nuskhuri (old church scripts):** Unicode U+10A0 to U+10C5 and
   U+2D00 to U+2D25. **Always included** (the owner wants them), labelled "Old church capitals" and
   "Old church small letters", with a short note that they appear on churches, icons and monuments.

**Mtavruli (capitals, U+1C90 to U+1CBF) is not shown.** Its letters have the same shapes as the
normal letters, only drawn at one even height (no parts above or below the line). Reading tip 7
explains this instead.

Also on the card:

- Letter name (for example "an"), IPA, English sound-alike, Russian sound-alike
- One or two **example words** that start with the letter, with translations
- `context` in Russian: only what is useful, for example how to make an ejective sound.
  **If there is nothing useful to say, leave `context` out.** Look-alike letters: the owner
  confirmed only **კ / პ**. Don't claim any other pair looks alike.
- An audio button that plays the letter's sound and its name

### Letter decks

- **In order** (ა → ჰ)
- **Random** (shuffled)
- **Reading tips** (see below)

### Test and Quiz for letters
- **Test:** show one of the letter's distinct forms, chosen at random (modern, print variant if it has
  one, or a church script; handwritten once it exists). The user names the letter or its sound, then taps Reveal.
- **Quiz:** glyph (any form) → pick its sound/name; sound 🔊 → pick the letter; and
  "which of these is the same letter?" (match a modern letter to its church-script form).

### 📘 Reading tips deck (in the Letters tab, after the alphabet)

Georgian is **almost perfectly phonetic**: one letter = one sound, every letter is pronounced,
and there are no silent letters and no multi-letter combinations like French "eau" or Polish
"cz". So it doesn't need a full Reading section, just a short deck of about 8–10 tip cards, each
with example words and audio. These use the Reading card format (master plan §4.3):

1. **One letter = one sound, always.** Nothing is silent.
2. **The three-way consonant sets.** Plain / aspirated / ejective: ბ–ფ–პ, დ–თ–ტ, გ–ქ–კ,
   ძ–ც–წ, ჯ–ჩ–ჭ. Use minimal-pair examples, because this is the main thing learners mishear.
3. **ყ, ღ and ხ:** the throat sounds.
4. **Consonant clusters.** Georgian stacks many consonants together (for example მწვრთნელი
   "trainer", გვფრცქვნი). Give tips for reading them without adding vowels.
5. **ვ after consonants** often sounds close to English "w" (for example in ქვა, ძველი…).
   Verify the examples.
6. **Stress** is weak and usually falls early in the word. Don't stress like Russian.
7. **No capital letters** in normal text. Mtavruli is only used for ALL-CAPS signs and headings.
8. **Look-alike letters**: only **კ / პ** (კ drops below the line, პ sits on it). The owner
   rejected every other pair; don't add more.

---

## 3. Words: Georgian specifics

### Learn First sub-decks
1. **Politeness and basics:** hello (გამარჯობა), goodbye, thank you (მადლობა), please, yes
   (კი / დიახ, and explain the difference in politeness), no (არა), OK, and **all the forms of
   "excuse me" / "sorry"**:
   - უკაცრავად: to get attention or get past someone (polite)
   - ბოდიში: sorry, an apology
   - ბატონო / ქალბატონო: polite ways to address a man / woman (sir / madam), also used to
     answer the phone or to say "pardon?"
   - any other common forms
2. **Signs:** open, closed, entrance, exit, toilet (men / women), the push/pull wording on doors,
   no entry, cash desk, pharmacy, hospital, metro, bus stop, emergency exit, sale
3. **Directions:** left, right, straight ahead, back, up, down, here, there, near, far
4. **Question words and little words:** what, where, when, how much, who, why, this, that, I, you, and, but, not
5. **Essential verbs and needs:** want, have, need, give, understand, speak, pay, can, plus
   water, money, card, cash, the bill. The verbs here are full verb cards (📖 Forms), also in 🏃 Verbs.

### Numbers
Georgian counts in **twenties** (vigesimal):
- 20 ოცი, 30 ოცდაათი ("twenty-and-ten"), 40 ორმოცი ("two-twenties"), 50 ორმოცდაათი,
  60 სამოცი, 80 ოთხმოცი, 100 ასი
- Rule cards should show the formula: [number of twenties] + და + [remainder]. Worked examples:
  37, 64, 99, 145, 1987, 2026, and prices in lari/tetri.
- Done in Phase 5 (all unverified). Points for the native-speaker review: the stress marks; prices
  said in full ("… ლარი და … თეთრი") or shorter in speech; ordinals in compounds (ოცდამეერთე).

### Time (Phase 5)
- Clock: რომელი საათია? / სამი საათია / სამ საათზე (number loses -ი before a case ending) /
  half past = "half of the next hour" (სამის ნახევარია = 2:30) / minutes "as on a digital clock"
  (სამი საათი და ათი წუთი) and "to" with აკლია. To check: which minute forms are usual in speech.
- Dates: cardinal number + month (ცხრა აპრილი), except the 1st (პირველი იანვარი); "on" = -ს
  (ორშაბათს, ექვს დეკემბერს, … წელს); seasons take -ში (ზაფხულში).
- Days Monday–Thursday = number + შაბათი.

### Grammar notes for `context`
- No grammatical gender, no articles.
- Verbs are complex: see "🏃 Verbs" below. Phrase-like forms (Help me დამეხმარეთ, Give me
  მომეცით, Wait მოიცადეთ, May I? შეიძლება) stay ordinary word cards and are explained in context.
- Cases show up as word endings (for example -ში "in", -ზე "on"). Mention these when they are useful.

### 🏃 Verbs (Session 1 of `TASK-georgian-expansion.md`, Dec 2026)
The shared verb system is described in the plan, §16. Georgian specifics:
- **Big on the card:** the "I" form of the present (ვაკეთებ). **Small under it:** the verbal noun
  (კეთება "to do"), because Georgian has no infinitive. **Tag:** `regular`, `irregular` or
  `upside-down` (indirect verbs: მინდა "I want" = "to me it is wanted"). Present them as a normal
  "I want", with a note.
- **📖 Forms:** Present, Future, Past (the aorist), 6 persons: მე / შენ / ის / ჩვენ / თქვენ / ისინი.
  The pronoun row follows the case the verb takes: upside-down verbs use მას / მათ ("dat"); the past
  of transitive and most "-ობ" verbs uses მან / მათ ("erg"); ვიცი "I know" uses მან also in the present.
  "More tenses" (imperfect, perfect, conditional, optative, imperative) are named in the config and
  come later. The past of "have" (მქონდა, მყავდა) and of "want" (მინდოდა) is the imperfect form,
  which is what people say for "had / wanted"; the doubts say so.
- **Ids:** the 8 old verb cards kept their ids (minda, mchirdeba, makvs, mesmis, vitsi,
  vlaparakob, shemidzlia, gadavikhdi). `gadavikhdi` now shows the present ვიხდი "I pay"; the future
  გადავიხდი "I'll pay" is in its table and its context. New verbs have ids `v-<english>`
  (`v-be`, `v-have-person`, …), in `data/ka/words/verbs.json`.
- **Batch 1 (20 verbs, done):** be ვარ, have a thing მაქვს, have a person / animal მყავს, want მინდა,
  go მივდივარ, come მოვდივარ, do ვაკეთებ, give ვაძლევ, take ვიღებ, eat ვჭამ, drink ვსვამ, see
  ვხედავ, say ვამბობ, know ვიცი, understand მესმის, speak ვლაპარაკობ, buy ვყიდულობ, pay ვიხდი, live
  ვცხოვრობ, work ვმუშაობ. Plus the 2 older ones: need მჭირდება, can შემიძლია. "Understand" takes
  its future and past from გაგება (გავიგებ, გავიგე); "go" takes them from წა- (წავალ, წავედი).
  Give: the forms are "give to him / her" (with ს); "give me" is the separate card მომეცით.
- **📘 How Georgian verbs work** (`verbs-how`, a sub-deck of Verbs, 7 rule cards in Reading-card
  format, in `data/ka/words/verbs-how.json`): the verbal noun · person markers ვ- / -თ · future
  prefixes · upside-down verbs · მაქვს vs მყავს · three tenses side by side (with the past subject
  ending: კაცი წერს → კაცმა დაწერა, mentioned only here) · going and coming (მი- / მო- / წა-).
- **Audio:** the main form of each verb card and every rule-card example
  (`audio/ka/grammar/`). The table rows get audio in Session 8.
- **Readings** of verb forms are made by rule from the letters (the table in §1), stress on the
  first syllable, so every verb card's `doubt` asks to check the stress and the forms.
- **Batch 2 (18 new verbs, done, Session 5):** love / like მიყვარს (upside-down), wait ველოდები,
  look for ვეძებ, find ვპოულობ, read ვკითხულობ, write ვწერ, sleep მძინავს (upside-down), sit ვზივარ,
  stand ვდგავარ, open ვაღებ, close ვხურავ, call ვრეკავ, ask ვეკითხები, answer ვპასუხობ, help
  ვეხმარები, learn ვსწავლობ, sell ვყიდი, bring მომაქვს. "Can" შემიძლია and "need" მჭირდება were
  already cards. Sit and sleep are taught as "I am sitting / sleeping"; their future and past are
  "sit down / fall asleep". Ask has the written ჰ- forms (ჰკითხა), with a doubt that speech drops it.
- **Batch 3 (18 new verbs, done, Session 8):** begin ვიწყებ, finish ვამთავრებ, cook ვამზადებ, wash
  ვრეცხავ, put on ვიცვამ, forget მავიწყდება (upside-down; "I forgot" დამავიწყდა), remember მახსოვს
  (upside-down), think ვფიქრობ, listen ვუსმენ, watch ვუყურებ, play ვთამაშობ, run ვრბივარ, go for a
  walk ვსეირნობ, arrive ჩამოვდივარ, leave (something) ვტოვებ, come back ვბრუნდები, send ვგზავნი, sign
  ხელს ვაწერ (two words; the past is ხელი მოვაწერე). "Hear" is the existing card მესმის, which now
  says "I understand; I hear". "Leave" as "go away" is already in "go" (წავალ, წავედი), so the card is
  "leave something behind". **Drive is left out:** its future and past (ვატარებ…) are uncertain;
  add it after a native speaker confirms. Doubts: watch has no future prefix (the future looks like the
  present); run's forms; remember's past is the imperfect form, like "love".
- **Audio for the 📖 Forms tables (Session 8):** every row of every verb table, both voices, in
  `audio/ka/verbs/<card id>/<tense>-<person>.mp3`. A row shows 🔊 and plays when tapped.

### Categories: card counts (`TASK-georgian-expansion.md` §4)
Counted the way the app counts (a card in two sub-decks counts once). "Start" is the state before
Session 2; "Session" is the session of the task file that fills the category. The 💬 Small talk list of the task file
is whole sentences, so it went into the 👋 Small talk phrases (Session 5), not a new word category.

| Section | Category | Start (before Session 2) | Now | Target | Session |
|---|---|---|---|---|---|
| Words | 🔢 Numbers | 67 | 67 | — | — |
| Words | 🕐 Time | 70 | 70 | — | — |
| Words | 👋 Greetings and politeness | 26 | 26 | — | — |
| Words | 🏃 Verbs | 33 | 69 | 60 (3 batches) | 1, 5, 8 |
| Words | 🎨 Describing words | 0 | 59 | 50 | 2 |
| Words | 🔤 Little words | 27 | 27 | — | — |
| Words | 🍽 Food and drink | 68 | 94 | — | — |
| Words | ☕ Restaurant and café | 1 | 68 | 40 (+ menu sub-deck) | 5 |
| Words | 🛒 Shopping and money | 13 | 35 | 30 | 6 |
| Words | 🚕 Transport | 5 | 36 | 35 | 6 |
| Words | 🏙 City and directions | 22 | 39 | 30 | 6 |
| Words | 🏛 Places | 1 | 36 | 30 | 6 |
| Words | 🏠 Home and household | 0 | 47 | 35 | 7 |
| Words | 🫀 Body | 0 | 30 | 30 | 7 |
| Words | 💊 Health and pharmacy | 3 | 30 | 30 | 6 |
| Words | 👪 People and family | 2 | 31 | 30 | 6 |
| Words | 😊 Feelings and personality | 2 | 18 | 25 | 6 |
| Words | 👕 Clothes | 0 | 29 | 25 | 7 |
| Words | 🌈 Colors and shapes | 23 | 23 | — | — |
| Words | 🌦 Weather and nature | 0 | 37 | 30 | 7 |
| Words | 🐾 Animals | 0 | 29 | 25 | 7 |
| Words | 💼 Work and study | 0 | 35 | 25 | 7 |
| Words | 📱 Phone and tech | 0 | 26 | 25 | 7 |
| Words | 🚨 Emergencies and safety | 4 | 14 | 20 | 6 |
| Words | 🎭 Culture | 1 | 39 | 30 | 6 |
| Words | 🔗 Connecting words | 0 | 32 | 30 | 2 |
| Words | 🏦 Bank and money | 0 | 32 | 30 | 3 |
| Words | 🏛 Documents and Public Service Hall | 0 | 51 | 40 | 3 |
| Words | 🔑 Home and bills | 0 | 43 | 40 | 3 |
| Words | 🔤 International words | 0 | 98 | 40 | 4 |
| Words | 🛒 Supermarket and labels | 0 | 45 | 35 | 4 |
| Words | 🪧 Read it in the wild | 0 | 56 | 40 | 4 |
| Phrases | 🔢 Numbers | 7 | 7 | — | — |
| Phrases | 🕐 Time | 13 | 13 | — | — |
| Phrases | 👋 Small talk | 7 | 34 | 10–15 phrases | 5 |
| Phrases | ☕ Restaurant | 6 | 18 | 10–15 phrases | 5 |
| Phrases | 🛒 Shopping | 5 | 20 | — | — |
| Phrases | 🚕 Transport and taxi | 4 | 12 | — | — |
| Phrases | 🏨 Hotel and renting | 0 | 11 | 10–15 phrases | 3 |
| Phrases | 💊 Doctor and pharmacy | 1 | 14 | — | — |
| Phrases | 🚨 Emergencies | 4 | 10 | — | — |
| Phrases | 📱 Phone and messages | 0 | 13 | 10–15 phrases | 7 |
| Phrases | 🎭 Culture | 0 | 5 | — | — |
| Phrases | 💬 Everyday expressions and reactions | 15 | 25 | — | — |
| Phrases | 🏦 Bank and money | 0 | 11 | 10–15 phrases | 3 |
| Phrases | 🏛 Documents and offices | 0 | 11 | 10–15 phrases | 3 |
| Phrases | 🛒 Supermarket | 0 | 14 | 10–15 phrases | 4 |

### Session 2 (Dec 2026): placements, 🎨 Describing words, 🔗 Connecting words
- **Placements fixed:** Toilet ტუალეტი moved from Places to 🏠 Home (it stays in Learn First → Signs),
  so Places is empty until Session 6. Wine ღვინო is also in ☕ Restaurant (it was already in Food
  and drink and Culture). The phrase "Where is…?" სად არის…? moved from Transport to Everyday.
- **Left as they are (report):** the door and building signs (Entrance, Exit, Push, Pull, No entry,
  No smoking) sit in 🏙 City and directions; ATM and Currency exchange sit in 🛒 Shopping. They fit
  better in 🪧 Read it in the wild and 🏦 Bank and money, which come in Sessions 3–4: move them then.
- **🎨 Describing words (50):** 43 new cards (`words/describing.json`), mostly opposite pairs, each
  with its opposite in the context, plus 7 existing cards added to the category: good კარგი, open
  ღიაა / closed დაკეტილია (the sign forms), near ახლოს / far შორს, early ადრე, late გვიან. "Old"
  is two cards: ძველი (things) and მოხუცი (people); "free" is two: თავისუფალი (not busy) and უფასო
  (no charge). Spicy ცხარე and sweet ტკბილი are also in Restaurant, tasty გემრიელი too.
- **🔗 Connecting words (30):** a Georgian category placed after Little words (config `"after"`).
  21 new cards (`words/connecting.json`) plus 9 existing ones added: and და, or ან, but მაგრამ,
  then მერე, again კიდევ, very ძალიან, a bit ცოტა, already უკვე, before ადრე. "Too" is taught
  as მეც "me too" with the ending -ც; "still / yet" as ჯერ კიდევ and ჯერ არა; "maybe" as იქნებ,
  plus ალბათ "probably". "When" here is როცა (not the question როდის); "which" is რომელიც.
- **Phrases (13, `phrases/everyday.json`):** using these words: It's very expensive, Do you have a
  cheaper one?, Is it spicy?, It's hot / cold today, It's very beautiful, I'm tired, I'm busy, Is
  this seat free?, Is it free (of charge)?, Is this right?, I don't know yet, Maybe tomorrow
  ("It's delicious" already existed).

### Session 3 (Dec 2026): 🏛 Documents, 🏦 Bank and money, 🔑 Home and bills
- **New Georgian categories** (config, placed with `"after"`): 🏦 Bank and money after Shopping,
  🏛 Documents and Public Service Hall after Places, 🔑 Home and bills after 🏠 Home and household.
  Home and bills has a 🔑 icon so it isn't confused with the older 🏠 Home and household (Session 7).
  Phrases: new 🏦 Bank and money and 🏛 Documents and offices categories; home and renting phrases
  go into the shared 🏨 Hotel and renting.
- **🏛 Documents (49):** 45 words (`words/documents.json`): Public Service Hall იუსტიციის სახლი,
  compatriot status, residence permit (temporary / permanent), citizenship, application, form,
  passport, ID card, birth certificate, copy, notary, notarized, translation, apostille, signature,
  fee and state fee, receipt, deadline, decision, approved, refusal, extension, booking, queue,
  operator, registration, address, the form fields (first name, surname, father's name, date and
  place of birth, personal number, sex, marital status), valid / expired, stamp, certificate ცნობა,
  Revenue Service. Plus **✍️ Write it in Georgian** (`documents-write`, 3 rule cards): your name in
  Georgian letters (how Russian letters are written, surnames get -ი), a Georgian address, filling in
  a form. "Public Service Hall" and "House of Justice" are one card; "citizenship" and "nationality"
  too. **Skipped:** "window / desk number" (not sure what the screens in the Hall say).
- **🏦 Bank and money (31):** 19 new words (`words/bank.json`), including the ATM screen words
  (insert card, enter PIN, take your card, amount, confirm, cancel), plus existing cards added:
  bill / account ანგარიში (its English is now "The bill; bank account"), card, cash, money, lari,
  tetri, receipt, queue, operator, payment terminal; ATM and Currency exchange moved here from Shopping.
- **🔑 Home and bills (40):** 37 new words (`words/home-bills.json`), plus water, toilet and contract.
  "Pay box" is ტერმინალი (a doubt asks what people call it). Building manager is the homeowners'
  association ამხანაგობა and its chairman.
- **Phrases (30, `phrases/offices.json`):** 11 home and renting (no electricity, no hot water, the tap
  is leaking, the heating doesn't work, I lost my key, how much is the rent, are utilities included…),
  10 bank (where's an ATM, open an account, change dollars, today's rate, the ATM kept my card…),
  11 documents (what documents are needed, I have an appointment, is it my turn, where do I sign, when
  will it be ready, does the translation need a notary, help me fill in the form…).

### Session 4 (Dec 2026): 🔤 International words, 🪧 Read it in the wild, 🛒 Supermarket and labels
- **🔤 International words (62):** after Connecting words. 36 new cards (`words/international.json`)
  plus existing ones added: taxi, metro, ticket, bank, ATM, passport, internet, terminal, lift, lemon,
  tomato, potato, centre, police, toilet, pharmacy, lemonade, and the shared supermarket words (kefir,
  pasta, kilogram, gram, litre, special offer, natural, supermarket, bag/park). No new code: Learn
  already shows the Georgian big, and Test shows only the Georgian until Reveal. Two "traps" are taught
  on purpose: football is ფეხბურთი ("foot-ball", not футбол), and hotel ჰოტელი is the sign word while
  people say სასტუმრო. "Minute" was left out: it is წუთი, not an international word.
- **🪧 Read it in the wild (56):** after City. 36 new cards (`words/in-the-wild.json`): 9 Tbilisi metro
  stations (ids `metro-…`) and "next station", street words (avenue, square, lane, dead end,
  neighbourhood, district, building, block, bridge), shop fronts (bakery, tone, market, hairdresser,
  beauty salon, repair, building materials, flowers, optician, dentist, laundry), and signs (parking,
  private property, staff only, emergency exit, for sale, for rent). Added: street, entrance (of a
  building), floor, apartment, pharmacy, currency exchange, open, closed, break, working hours,
  checkout, toilet, attention. **Moved from City** (as promised in Session 2): Entrance, Exit, Push,
  Pull, No entry, No smoking; they stay in Learn first → Signs. Reception was left out: unsure what
  the signs say (რესეფშენი? მიმღები?), to ask a native speaker.
- **🛒 Supermarket and labels (44):** after Food and drink. 23 new cards (`words/supermarket.json`):
  kefir, sour cream, cottage cheese, flour, buckwheat, pasta, best before, produced on, ingredients,
  weight, kilogram, gram, litre, fat content, special offer, natural, gluten-free, sugar-free, bag,
  basket, trolley, loyalty card. Added: the food basics (milk, matsoni, cheese, butter, eggs, bread,
  sugar, salt, oil, rice, meat, chicken, sausage, fish), price, discount, new, receipt, card, cash,
  checkout. Doubts noted: the exact label wording for best before and gluten-free, and what the
  checkout calls a loyalty card.
- **🛒 Supermarket phrases (14, `phrases/supermarket-phrases.json`):** do you want a bag, I don't need
  a bag, card or cash, by card please, do you have change, I don't need the receipt, where is the
  milk, where is the checkout, loyalty card, a kilo of tomatoes, half a kilo of cheese, please weigh
  it, is this fresh; plus the existing "I don't have change".

### Session 5 (Dec 2026): verb batch 2, 👋 Small talk, ☕ Restaurant with 📜 Reading a Georgian menu
- **🏃 Verbs:** batch 2, 18 new verb cards with Present / Future / Past tables (see Verbs above),
  appended to `words/verbs.json`.
- **👋 Small talk (phrases, 34):** 21 new (`phrases/small-talk.json`): and you (informal / polite),
  I'm from Russia (with the -იდან pattern), I live in Tbilisi, how long have you been here, I've lived
  here a year, I'm learning Georgian, I didn't catch that, nice to meet you too, the weather, it's
  raining, congratulations (informal / polite), happy birthday, good luck, see you soon, do you have a
  family / children, where do you work, I really like Georgia. Added: slowly please, say it again,
  see you tomorrow.
- **☕ Restaurant and café (68):** the Georgian config now overrides the shared category to give it the
  sub-deck **📜 Reading a Georgian menu** (`restaurant-menu`, 34): 22 new cards (`words/menu.json`):
  the menu sections (salads, cold dishes, hot dishes, soups, baked goods, side dish, drinks, desserts)
  and dishes (Imeruli, Megruli, Adjaruli, Penovani khachapuri, kubdari, kharcho, chikhirtma, ojakhuri,
  chashushuli, shkmeruli, ajapsandali, kebab, sulguni, tklapi), plus the 12 dishes already in Food.
  Service words: 16 new (`words/restaurant.json`): menu, waiter, table, order, tip ჩაის ფული, service
  charge, to take away, vegetarian, without, sparkling / still water, red / white wine, glass, bottle,
  napkin; plus reservation and the drinks (water, mineral water, coffee, tea, beer, juice, lemonade,
  chacha).
- **☕ Restaurant phrases (18):** 10 new (`phrases/restaurant-phrases.json`): a table for two, what do
  you recommend, nothing spicy, without meat, I'm vegetarian, to take away, a glass of red wine, bring
  the bill, is service included, it was very tasty.
- Left out: "can we order?" (unsure of the natural wording).

### Session 6 (Dec 2026): the existing categories filled
New word cards are in one file per category (`words/shopping.json`, `transport.json`, `city.json`,
`places.json`, `health.json`, `people.json`, `feelings.json`, `emergencies.json`, `culture.json`), the
39 phrases in `phrases/session6-phrases.json`. Existing cards got the extra categories where they fit.
- **🛒 Shopping (34):** shop, mall, size, trying on, fitting room, return, exchange; cheap, expensive and
  receipt added. Phrases (19): just looking, can I try it on, where's the fitting room, what size,
  bigger / smaller, give me this one, can I return it, can you knock a bit off (doubt).
- **🚕 Transport (36):** train, railway station, bus station, plane, flight, departures / arrivals,
  cable car, car, bicycle, driver, passenger, seat, luggage, suitcase, road, turn, travel card (doubt
  on the current name), top-up, calling a taxi; left / right / straight added. Phrases (12): does this
  bus go to the centre, how much to the airport, how long, turn right / left, go straight, stop at the
  next stop (marshrutka), one ticket to Batumi.
- **🏙 City (39):** river, traffic light, north / south / east / west, opposite, between, map, Old Town,
  city, village; address added.
- **🏛 Places (36):** school, kindergarten, church, cathedral, monastery, fortress, embassy, police
  station, post office, gym, hotel სასტუმრო, zoo, sulphur baths; plus the places that were already
  cards (hospital, pharmacy, bank, museum, theatre, market, Public Service Hall, park…).
- **💊 Health (26):** pain, headache, stomach ache, sore throat, fever, a cold, cough, allergy, medicine,
  tablet, prescription, painkiller, antibiotic, bandage, plaster (doubt), dentist, insurance,
  appointment (doubt). Phrases (Doctor and pharmacy, 14): it hurts here, headache, stomach ache, sore
  throat, fever, allergy, a painkiller, do I need a prescription, how many times a day, I feel better,
  I have insurance, I need a doctor, where is the hospital.
- **👪 People (28):** mother დედა / father მამა (a trap for Russian speakers), parents, family, child,
  son or daughter შვილი, son, daughter, brother, sister, grandmother, grandfather, husband, wife,
  friend, boy, girl, colleague, guest, relative; neighbour added. Sister და is its own card
  (`da-sister`), because the card და "and" has the same text.
- **😊 Feelings (18):** happy, sad / bored, angry, I'm afraid, I'm glad, I'm worried, surprised, calm,
  kind, cheerful, clever, lazy, friendly, shy, proud. "I like it" მომწონს and "I don't like it" are
  phrase cards already, so no word cards for them.
- **🚨 Emergencies (14):** ambulance (112), fire, fire brigade, accident, danger, careful!, thief, stolen,
  lost. Phrases (10): call an ambulance, my phone was stolen, I lost my bag, there's been an accident,
  I need a doctor, where is the hospital.
- **🎭 Culture (39):** supra, tamada, toast, gaumarjos!, qvevri, polyphonic singing, Georgian dance,
  icon, cross, Easter, Christmas (7 Jan), New Year, Giorgoba, Tbilisoba, Mtskheta, Svaneti, alphabet,
  poem, The Knight in the Panther's Skin, hospitality. Phrases (5): a guest is from God, Christ is
  risen! / He is risen indeed!, Merry Christmas, Happy New Year.
- **Fixed:** Session 4 had added a second "Emergency exit" card (საგანგებო გასასვლელი) next to the
  existing სათადარიგო გასასვლელი. The new one is removed (with its audio); the existing one is now
  also in 🪧 Read it in the wild.

### Session 7 (Dec 2026): the greyed-out categories filled
New word cards are in one file per category (`words/household.json`, `body.json`, `clothes.json`,
`weather.json`, `work.json`, `animals.json`, `tech.json`), the 13 phone phrases in
`phrases/phone-phrases.json`. Existing cards got the extra categories where they fit. No category is
greyed out any more.
- **🏠 Home and household (47):** furniture, bed, chair, sofa, wardrobe, fridge, stove ქურა, oven ღუმელი,
  washing machine, dishes, cup ფინჯანი, plate, spoon, fork, knife, frying pan, pot, towel პირსახოცი,
  soap, shampoo, toilet paper, light bulb, lamp, socket როზეტი (doubt: colloquial), rubbish bin,
  mirror, pillow, blanket, carpet, curtain, vacuum cleaner, iron, shower, tap; room, bedroom, living
  room, kitchen, bathroom, door, window, light and rubbish added from 🔑 Home and bills.
- **🫀 Body (30):** body, head, face, eye, ear, nose, mouth, lip, tooth, tongue / language ენა, hair,
  eyebrow, cheek, neck, throat, shoulder, hand / arm ხელი, finger, nail, elbow, back, chest, belly,
  stomach (organ), leg / foot ფეხი, knee, skin, blood, bone; heart added (it was a shape card).
- **👕 Clothes (29):** clothes, shirt, T-shirt, trousers, jeans, dress, skirt, jacket, coat, sweater,
  shoes, boot, trainers, sock, underwear, hat, scarf, glove, belt, bag, glasses, umbrella, pocket,
  button; small and big added.
- **🌦 Weather and nature (37):** weather, forecast, sun, sunny, rain, rainy, snow, wind (id
  `kari-wind`: კარი "door" has the id `kari`), cloud, cloudy, fog, thunderstorm, frost, degree, nature,
  sky, moon, mountain, sea, lake, forest, tree, flower, grass, stone, earth; the four seasons, hot /
  cold / warm, temperature, star and river added.
- **💼 Work and study (35):** job სამსახური, profession, boss, co-worker, company, meeting, salary,
  leave, day off, CV, job interview, email, teacher, pupil, lecturer, lesson, lecture, homework, exam,
  studying, book, textbook, exercise book, pen, pencil; student, university, contract, computer and
  the verbs "I work" / "I learn" added.
- **🐾 Animals (29):** animal, dog, puppy, stray dog (with the Tbilisi ear-tag note, doubt), cat, kitten,
  bird, horse, donkey, cow, sheep, pig, goat, rooster, mouse, rabbit, bear, wolf, fox, tiger, lion,
  eagle, snake, bee, fly, mosquito, ant; chicken and fish added.
- **📱 Phone and tech (26):** mobile, smartphone, charger, battery, Wi-Fi ვაიფაი (doubt: spelling),
  password, SIM card, number, call, missed call, message, app, screen, laptop, code, video,
  headphones, download, switching on / off; phone, computer, internet, photo and balance added.
  Phrases (📱 Phone and messages, 13): the internet isn't working, the Wi-Fi password, do you have a
  charger, can I charge my phone, my phone died (doubt: colloquial), what's your number, call me, text
  me, I'll call you later, I can't hear you well, where to buy a SIM card, the code hasn't come, could
  you take a photo of me.
- Temperature ტემპერატურა is now also in Weather; its English name says both meanings.

### 🎭 Culture category
Supra, tamada, toasts (გაუმარჯოს!), holidays (Giorgoba, Easter, New Year), saints, churches,
wine words (qvevri), polyphonic singing, and similar.

### 🍽 Food and 🌈 Colors (Phase 11)
Food cards: fruit, vegetables, basics, meat and fish, drinks, and national dishes (khachapuri,
khinkali, mtsvadi, churchkhela, lobiani, pkhali, satsivi, tqemali, chakapuli, mchadi, badrijani
with walnuts). Lobio is both a vegetable (beans) and a dish. Colors and shapes: 23 cards.

---

## 4. Phrases: Learn First examples
- გამარჯობა / Hello · მადლობა / Thank you · არ მესმის / I don't understand
- რა ღირს? / How much is it?
- ანგარიში, თუ შეიძლება / The bill, please
- სად არის…? / Where is…?
- ინგლისურად / რუსულად ლაპარაკობთ? / Do you speak English / Russian?
- Help!, Can I pay by card?, Slower please, Repeat please

### Phrases: counts and sessions (`TASK-georgian-phrases.md`)
Phrase cards are polite (თქვენ) by default; the casual (შენ) form goes in `context` or in "Also said".
👂 `heard: true` marks phrases you'll hear (cashier, waiter, driver). "Also said" (`alsoSaid`) lists the
shorter or casual ways people really say it, each with its own audio (`<card id>.also-1.mp3`). The
basics that are word cards in ⭐ Learn First (Hello, Thank you very much, Sorry, Excuse me, OK, No
problem, Help!) are not repeated as phrases.

| Category | Start (before Session 1) | Now | Session |
|---|---|---|---|
| ⭐ Learn First (phrases) | 43 | 47 | 1 |
| 👋 Small talk | 34 | 44 | 1 |
| 🛒 Shopping | 20 | 35 | 1 |
| 🛒 Supermarket | 14 | 30 | 1 |
| ☕ Restaurant | 18 | 28 | 1 |
| 🏦 Bank and money | 11 | 30 | 2 |
| 💬 Everyday expressions and reactions | 25 | 45 | 3 |
| 🚕 Transport and taxi | 12 | 23 | 2 |
| 🏠 Home, landlord and repairs (id `hotel`) | 11 | 23 | 2 |
| 🏛 Documents and offices | 11 | 33 | 2 |
| 💊 Doctor and pharmacy | 14 | 23 | 3 |
| 🚨 Emergencies | 10 | 14 | 3 |
| 📱 Phone and messages | 13 | 22 | 3 |
| 🕐 Time / 🔢 Numbers | 13 / 7 | 19 / 7 | 3 |
| 🧍 Queues (new) | 0 | 8 | 3 |
| 🎭 Culture | 5 | 14 | 3 |

**Session 1 (Dec 2026):** new phrases in `phrases/phrases1-learn-first.json`, `phrases1-small-talk.json`,
`phrases1-shop.json`, `phrases1-restaurant.json`.
- **⭐ Learn First (+4):** yes please, I don't speak Georgian well (ქართული კარგად არ ვიცი), how do you say
  this in Georgian (doubt), write it down for me. "Also said" on how much (რამდენი ღირს? / რამდენია?),
  pay by card, slower please, do you speak English / Russian (ინგლისური / რუსული იცით?), and on the word
  card OK კარგი (კაი).
- **👋 Small talk (+8):** Georgian is difficult but very beautiful, do you live nearby, what do you do
  (doubt: maybe too formal), I'm a puzzle designer (doubt), what a beautiful day, take care (კარგად
  იყავით), 👂 where did you learn Georgian, 👂 you speak Georgian well (also ყოჩაღ!). "Also said" on how
  are you (როგორა ხარ?, რას შვრები?), fine (ნორმალურად), what's your name, nice to meet you, good luck,
  happy birthday (polite), see you tomorrow.
- **🛒 Shop and supermarket (+14):** do you have bread (a slot), how much is a kilo, that one, a bit more /
  less, that's all, I'll take this, do you have a bag, 👂 anything else, 👂 do you want the receipt (doubt),
  👂 which bank's card (TBC and Bank of Georgia have separate terminals; doubt on the wording), the answers
  Bank of Georgia / TBC, it's a foreign card. 👂 on card or cash, do you want a bag (also პარკი?, პაკეტი
  გინდათ?), loyalty card, small change (also წვრილი გაქვთ?).
- **☕ Restaurant (+9):** I'll have khinkali (a slot), what's in this dish, still / sparkling water, can we
  pay separately, 👂 what would you like (also გისმენთ, რა მოგიტანოთ?), 👂 anything to drink, 👂 enjoy
  your meal (გემრიელად მიირთვით), 👂 is everything OK. "Also said" on a table for two (ორი ვართ), the
  menu, nothing spicy, is service included.
**Session 2 (Dec 2026):** `phrases/phrases2-transport.json`, `phrases2-home.json`, `phrases2-bank.json`,
`phrases2-documents.json`. The Georgian phrase category `hotel` ("Hotel and renting") is renamed
**🏠 Home, landlord and repairs** in the config (same id), since it holds the renting and repair phrases.
- **🚕 Transport (+11):** take me to the airport (a slot: -ში / -ზე), does this marshrutka go to Vake (doubt:
  which districts take -ში or -ზე), which bus goes to Vake, where is the metro, where do I get off, I'm
  getting off (ჩამოვდივარ), wait here, where do I top up my metro card, 👂 where to (also საით?), 👂 get in
  (ჩაჯექით, also დაბრძანდით), 👂 we've arrived. "Also said" on stop here (აქ გამიჩერეთ) and next stop.
- **🏠 Home (+11):** no gas, water leaking from the ceiling, send an electrician, when can you come, will you
  give back the deposit, where do I pay the bills, extend the contract, I'm moving out on 1 March (a slot),
  👂 I'll come tomorrow, 👂 who is it?, 👂 pay through the terminal or the app. "Also said" on the fridge broke
  and no electricity (დენი არ არის); "the internet isn't working" added to this category.
- **🏦 Bank (+7):** withdraw money, transfer money, my card is blocked, pay by transfer, 👂 take a number
  (doubt), 👂 your passport please, 👂 sign here; "Enter your PIN" (a word card) is marked 👂.
- **🏛 Documents (+18 and a Reading card):** compatriot status (doubt on the official name), citizenship,
  where do I get a queue number, which window (doubt: the hall may call it an operator or a desk), the fee,
  where do I pay, how do I find out the decision, can I extend it, here is my passport, explain more simply,
  can I speak Russian, 👂 wait for your number, 👂 fill in this form, 👂 you need a copy / a translation, 👂 come
  back in five days, 👂 not ready yet, 👂 ready, you can pick it up. **📩 SMS about your documents**
  (`sms-public-service-hall`, a Reading card): the key words and four typical lines; doubt: typical
  wording, not copied from real messages.
**Session 3 (Dec 2026):** `phrases/phrases3-doctor.json`, `-emergencies`, `-phone`, `-time`, `-culture`,
`-queues`, `-everyday`. **🧍 Queues** is a new Georgian phrase category (config, after Documents).
- **💊 Doctor (+8):** allergic to penicillin (a slot), anything for a headache (a slot), before or after food,
  make an appointment (doubt), 👂 do you have insurance, 👂 what's bothering you (რა გაწუხებთ?), 👂 take one
  tablet three times a day, is there a 24-hour pharmacy nearby (the task marked it 👂, but it's a question
  you ask, so it isn't). "Also said" on I feel unwell (თავს ცუდად ვგრძნობ).
- **🚨 Emergencies (+4):** it's urgent, fire! (also იწვის!), 👂 what happened, 👂 calm down. Help!, Careful!
  and Fire are word cards already.
- **📱 Phone (+9):** hello (ალო, გისმენთ), can you hear me, I'll call you back, I can't talk now, send me the
  address, write to me on Telegram (doubt: how WhatsApp is spelled), 👂 who's calling (ვინ ბრძანდებით?),
  👂 wrong number (ნომერი შეგეშალათ), 👂 your code is…; "the connection is bad" (კავშირი ცუდია) on ცუდად ისმის.
- **🕐 Time (+6):** half past three (ოთხის ნახევარია, "half of four"), I'll come on Monday, I'll be there in
  ten minutes, sorry I'm late, 👂 closed for lunch, 👂 open from nine to six. "When?" is a word card already.
- **🎭 Culture (+9):** to your health, to our friendship, thank you for the hospitality, everything was
  delicious, I can't drink any more, just a little, 👂 drink to the bottom, 👂 eat, eat!, 👂 you're our guest;
  "Also said" გაგვიმარჯოს! on the word card გაუმარჯოს!
- **🧍 Queues (+8):** who's last (also 👂), I'm after you, are you in the queue, is this the queue for the
  checkout (doubt), it's my turn now, after you / go ahead (ჯერ თქვენ), 👂 you're after me, 👂 next!
- **💬 Everyday (+13):** really, I think so, it doesn't matter, let's go, come in, don't worry, everything's
  fine, great, what a pity, seriously, God willing, 👂 come on! (მოდი, აბა!), 👂 what's up; "Also said"
  აბა რა! on the word card "Of course". "Exactly" is a word card already.
- Audio check: speech-to-text hears ბოლომდე დალიეთ! as დალიე (in both voices); likely the recogniser, to
  be checked by ear.
- Not done (optional in the task): a 👂 quiz question with a random variant (quizzes come last), and
  tapping a breakdown word to open its card.

### 🙋 About me (Dec 2026, `TASK-search-and-about-me.md` Session 2; plan §19)
- **Words** (`words/about-me.json`, 117 new cards, all Level 1, concepts `me-…`) for all eight groups of
  §2.5, plus 17 existing cards that joined the sub-decks (ოჯახი, ცოლი, ოთახი, გასაღები, კოდი, დოკუმენტი,
  ფოტოსურათი, ვპოულობ, რუკა, ვიდეო, ფილმი, წიგნი, ენა, ვლაპარაკობ, ვსწავლობ, თარგმანი, აპლიკაცია).
  Merged where Georgian has one word: board game = tabletop game (სამაგიდო თამაში); RPG = role-playing
  game (როლური თამაში); quest = city quest (ქვესთი, in three sub-decks); voiceover = to voice
  (გახმოვანება); writer = author (მწერალი). "To record" is `chatsera-record` (ჩაწერა is also the doctor's
  appointment card). MMORPG is ონლაინ როლური თამაში (Latin abbreviations aren't read well by the voice).
- **Phrases** (`phrases/about-me.json`): 👋 Who I am L1 6 + L2 7, 💼 My work L1 7 + L2 6, 🧩 Escape rooms
  L1 5 + L2 11, and 7 📜 stories (My roots, My wife, What I do, How I started, What is an escape room?,
  A detective game in a folder, The monster hunter). "My name is…" (მე მქვია…) and "I live in Tbilisi" are
  the existing cards, added to Who I am.
- Choices: escape room = ესქეიპ რუმი (also ქვესთ რუმი), game designer = გეიმ-დიზაინერი, "I make" = ვქმნი
  (I create), "I moved here" = გადმოვედი (towards the speaker, since he lives in Georgia), "I'm married" =
  დაქორწინებული ვარ (also ცოლიანი ვარ), "met at school" = ერთმანეთი სკოლაში გავიცანით, school sweethearts =
  სკოლაში ერთმანეთი შეგვიყვარდა, live-action game = "in some games actors play with you" (no set term).
- Doubts noted on the cards: escape room, voice actor, city quest, narrative design, worldbuilding, game
  system, AR, game master, dungeon, B-movie, space opera, juggling, werewolf, school sweetheart, the
  spelling of გეიმ-დიზაინერი.
- Blanks: `___` for age and durations; the recording says "…" there (a pause).
- **Session 3 (Dec 2026):** the other six groups, same file: ✍️ Writing L1 6 + L2 7 (incl. "My favourite
  genre is RPG", also in ⭐ Favourites, Level 1), 🎙 Voice acting L1 3 + L2 6 ("I'm a voice actor" is the My
  work card), 🎲 D&D L1 5 + L2 6, 🎮 Interests L1 8 + L2 8, 🌍 Languages L1 2 + L2 3 ("I'm learning Georgian"
  is the existing Small talk card, which also stands for "I'm learning [this language]"), ⭐ Favourites L1 6
  + L2 10, and 10 📜 stories (A game writer's job, My dream project, My strangest roles, What is D&D?, My D&D
  work, Songs in other languages, Languages, Films, Books, Games; "Games" has 2 sentences, as in the source).
- Names are in Georgian script, with the original in `context`: ვერნერ ჰერცოგი, დევიდ ლინჩი, ტაკეში კიტანო,
  ინგმარ ბერგმანი, ძმები კოენები, ალეხანდრო ხოდოროვსკი, რეი ბრედბერი, ტოლკინი, ჟოზე სარამაგუ („სიბრმავე“), ანი
  ერნო, ჰან განი, კაძუო იშიგურო, ლასლო კრასნაჰორკაი, ედგარ ალან პო, გრინჩი; titles ბრეიკინგ ბედი, ბეთერ ქოლ
  სოლი, ვიჩერი (The Witcher), ყინულისა და ცეცხლის სიმღერა, დრეზდენის ფაილები, საიბერპანკ 2077 (read and recorded
  as ორი ათას სამოცდაჩვიდმეტი), ბაიოშოკი, დისონორდი, დანჯენს ენდ დრაგონს / დი-ენ-დი, ეფ-ბი-აი (FBI).
  Doubts on the cards: the spelling of these titles and of Saramago, FBI, game master, narrative design.
  Not marked on the cards (no doubt field on stories yet): ჰან განი for Han Kang.
- "Play an instrument" is ვუკრავ (not ვთამაშობ); "I've voiced…" uses the experience form გამიხმოვანებია; the D&D
  dice line uses the informal "you" (გამოგივა), as people talk about games.

---

## 5. Example data

```json
{
  "id": "ukatsravad",
  "text": "უკაცრავად",
  "en": "Excuse me",
  "ru": "Извините",
  "ipa": "/ukʼɑt͡sʰrɑvɑd/",
  "soundEn": "oo-k'ats-RAH-vahd",
  "soundRu": "у-к'ац-ра́-вад",
  "context": "Вежливое «извините», чтобы привлечь внимание (официанта, прохожего) или попросить пропустить. Для извинения за ошибку обычно говорят ბოდიში. Обратите внимание на кʼ — это смычный «щелчок».",
  "categories": ["politeness"],
  "learnFirst": { "deck": "politeness", "order": 9 },
  "audio": "audio/ka/words/ukatsravad.mp3",
  "verified": false
}
```
