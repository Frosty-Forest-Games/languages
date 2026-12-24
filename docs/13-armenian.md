# 🇦🇲 Armenian: Content Specification

> Read `00-APP-PLAN.md` first. This file covers only what is specific to Armenian.
> **Armenian has its own alphabet**, so like Georgian it gets a **Letters** section, using the
> same letter-card format as Georgian (see `01-georgian.md` §2).

**Sections:** 🔤 Letters · 📖 Words · 💬 Phrases
**Card fields:** the standard card (master plan §4.1). There's no grammatical gender. `context` is in Russian.

### Variants: Eastern and Western Armenian
Uses the master plan's variant system (§12), with **2 variants**:

| Code | Variant | Where | Notes |
|---|---|---|---|
| `east` | 🇦🇲 **Eastern** | Armenia, Russia, Iran (Iranian Armenians write in classical spelling) | **default**; reformed (Soviet-era) spelling |
| `west` | 🌍 **Western** | the diaspora (Lebanon, Syria, France, US, Turkey…) | classical spelling; **several consonants are "swapped"** compared with Eastern (see the table) |

- Default: **Eastern only** is shown. Western can be switched on for comparison.
- Spelling differs between the variants for some words (for example the -ություն / -ութիւն
  endings), so store `text` per variant.
- Audio: Azure hy-AM is **Eastern only**. Western audio needs human recordings later (see
  `05b-spanish-audio.md` §2, Phase C), so hide the Western 🔊 until then.
- Many Armenians in Armenia also speak Russian. Mention Russian loanwords in casual speech where
  they're common (for example մերսի "mersi", ok, "davay").

---

## 1. Letters section

**38 letters**, plus the ligature **և** (yev), which the reformed spelling treats as a letter,
and the digraph **ու** (u). Decks: **In order** · **Random** · **Reading tips**.

### Letter card (same layout as Georgian)
All forms on one card, labelled:
1. **Capital and small letter.** Unlike Georgian, Armenian has upper and lower case: Ա ա, Բ բ…
2. **Several printed fonts** (sans, serif, a sign-style font)
3. **Handwritten / cursive.** Use an open-licensed handwriting font, or simple SVG drawings.
4. **Historical scripts** (labelled as historical forms, as in Georgian): **Erkatagir** (the
   "iron letters", the medieval capitals on churches and khachkars), **Bolorgir** (rounded
   minuscule), **Notrgir** (notary cursive). Find open-licensed fonts or draw them as SVG.
   Verify that the shapes are authentic.
- Plus the letter name, its Eastern and Western sound, IPA, sound-alikes, the letter's **numeric
  value** (Armenian letters were also numbers: Ա = 1, Բ = 2…, a fun fact), example words, and audio.

### Letter reference (verify every row)

| Letter | Name | Eastern IPA | Western IPA | EN (Eastern) | RU (Eastern) |
|---|---|---|---|---|---|
| Ա ա | ayb | ɑ | ɑ | a | а |
| Բ բ | ben | b | pʰ | b | б |
| Գ գ | gim | ɡ | kʰ | g | г |
| Դ դ | da | d | tʰ | d | д |
| Ե ե | yech | ɛ / jɛ (at the start) | ɛ / jɛ | e / ye | э / е |
| Զ զ | za | z | z | z | з |
| Է է | e | ɛ | ɛ | e | э |
| Ը ը | yet (ət) | ə | ə | uh | ы / э (краткое, нейтральное) |
| Թ թ | to | tʰ | tʰ | t | т |
| Ժ ժ | zhe | ʒ | ʒ | zh | ж |
| Ի ի | ini | i | i | ee | и |
| Լ լ | lyun | l | l | l | л |
| Խ խ | khe | χ | χ | kh | х |
| Ծ ծ | tsa | t͡s (unaspirated) | d͡z | ts | ц (без придыхания) |
| Կ կ | ken | k (unaspirated) | ɡ | k | к (без придыхания) |
| Հ հ | ho | h | h | h | һ (лёгкое х) |
| Ձ ձ | dza | d͡z | t͡sʰ | dz | дз |
| Ղ ղ | ghat | ʁ | ʁ | gh | гх (гортанное, как франц. r) |
| Ճ ճ | che | t͡ʃ (unaspirated) | d͡ʒ | ch | ч (без придыхания) |
| Մ մ | men | m | m | m | м |
| Յ յ | hi | j | j / h (at the start) | y | й |
| Ն ն | nu | n | n | n | н |
| Շ շ | sha | ʃ | ʃ | sh | ш |
| Ո ո | vo | ɔ / vɔ (at the start) | ɔ / vɔ | o / vo | о / во |
| Չ չ | cha | t͡ʃʰ | t͡ʃʰ | ch | ч |
| Պ պ | pe | p (unaspirated) | b | p | п (без придыхания) |
| Ջ ջ | je | d͡ʒ | t͡ʃʰ | j | дж |
| Ռ ռ | ra | r (trilled) | r | rr | р (раскатистое) |
| Ս ս | se | s | s | s | с |
| Վ վ | vev | v | v | v | в |
| Տ տ | tyun | t (unaspirated) | d | t | т (без придыхания) |
| Ր ր | re | ɾ | ɾ | r (tap) | р (одно касание) |
| Ց ց | tso | t͡sʰ | t͡sʰ | ts | ц |
| Ւ ւ | hyun | (used in ու and old spellings) | v | | |
| Փ փ | pyur | pʰ | pʰ | p | п |
| Ք ք | ke | kʰ | kʰ | k | к |
| Օ օ | o | ɔ | ɔ | o | о |
| Ֆ ֆ | fe | f | f | f | ф |
| ու | (u) | u | u | oo | у |
| և | yev | jɛv / ɛv | jɛv | yev | ев |

**Like Georgian, Eastern Armenian has three-way consonant sets:** voiced / plain unaspirated
(sometimes ejective-like) / aspirated: բ–պ–փ, դ–տ–թ, գ–կ–ք, ձ–ծ–ց, ջ–ճ–չ. In Western Armenian
the first two columns swap. Use the Georgian ejective convention (apostrophe) only if a
native-speaker check confirms it. Otherwise write the unaspirated stops plainly and note "без
придыхания" in Russian.

### 📘 Reading tips deck
1. **Mostly phonetic**, with a few rules below. The biggest exception: in many words written
   voiced **բ դ գ ջ** are read as breathy **փ թ ք չ** (երբ = "yerp", արդեն = "arten", զուգարան =
   "zukaran", աջ = "ach")
2. **The hidden ը sound:** many words have an unwritten "ə" between consonants (մկրատ =
   "mkrat" → "məkrat"; գրել → "gərel"; խնդրեմ → "khəntrem"). The key reading rule.
3. **ե and ո at the start of a word:** "ye-" and "vo-" (Երևան = Yerevan, ոսկի = "voski"; exception: ով "who" = "ov")
4. **ու = u**, and **և = yev** (and the word "և" = "and")
5. **The three-way consonant sets** (as in Georgian), with minimal pairs
6. **Eastern vs Western consonant swaps:** a comparison card (Petros / Bedros…)
7. **Stress:** almost always on the **last syllable** (except the hidden-ը syllable). Second
   exception: ordinals in **-երորդ**, from "fifth" up, are stressed **before** the ending
   (հինգերորդ = "HIN-ge-rort"); so are a few common adverbs (գրեթե = "gə-RE-te")
8. **Punctuation:** **։** is the full stop, **՞** marks a question (placed over the stressed
   vowel), **՜** an exclamation, **՝** a comma-like pause
9. **Look-alike letters** (ո/ռ/ղ, ի/ւ/ս/ն, դ/գ/զ). Describe the shapes from the app's own fonts; capital
   Ս looks like Latin U, Տ like Latin S

### Decisions made while building (Phase 12)

- **Western Armenian is a partial variant** (`"partial": true` in the config, master plan §12):
  for now it appears only on the letter cards (the "In other variants" row) and the reading-tip
  examples, and it can't be the main variant. Western words and phrases need their own spelling
  and grammar, so they wait for a native speaker. Western rows have no 🔊 (no Western voice).
- **Historical scripts and handwriting are postponed.** No trustworthy open-licensed fonts were
  found for Erkatagir, Bolorgir or Notrgir, and invented shapes would break the accuracy rule. The
  card shows the capital and small letter (Noto Sans Armenian), **Serif print** (Noto Serif
  Armenian) and **Sign style** (Handjet, a display font for screens and signs).
- **Letter names** use the Eastern pronunciation (ayb, ben, gim… hi, vyun). Յ is **hi** (հի) today in both
  variants; յի "yi" is the old name. The doubt on վյուն / հյուն is noted on the card.
- **Readings** come from one set of rules (a helper outside the app):
  - the hidden ը is written into the pronunciation, in all three readings: մկրատ → мык-ра́т
    (/məkˈɾɑt/). Before an initial ս / շ / զ + պ տ կ բ դ գ it may come first: սպիտակ → ыс-пи-та́к
    (optional, often dropped today). Its place inside a word isn't predictable: look it up
    (տասնմեկ → тас-ны-мэ́к, փետրվար → пэ-тыр-ва́р, իննսուն → ин-ны-су́н, but երկրորդ → ерк-ро́рт);
  - **բ դ գ ջ are not always voiced:** in many words they are read as breathy փ թ ք չ, and the
    spelling doesn't show it (երբ → ерп, արդեն → ар-тэ́н, խնդրեմ → хын-трэ́м, օգնել → ок-нэ́л, շաբաթ
    → ша-па́т, աջ → ач; but դանդաղ → дан-да́гх, հաջող → һа-джо́гх). **Look up every word with one of
    these letters** in Wiktionary (Eastern Armenian) before writing its reading; forms follow
    their base word (օգնեցեք like օգնել);
  - ղ before a voiceless consonant is "х": զեղչ → зэхч, կողքին → кох-ки́н;
  - stress on the last syllable of each word, unless its vowel is ը (տասը → та́-сы). Ordinals in
    -երորդ (5th and up) are stressed before the ending, and the final դ is a breathy т:
    հինգերորդ → һи́н-гэ-рорт; 2nd–4th end in a stressed -ро́рт (երրորդ → ер-ро́рт);
  - initial ե = "е" (je), initial ո = "во" (vo), except ով and the forms of "to be" (եմ = эм…);
    և = "ев" at the start, "эв" inside a word; ու = "у"; n before գ / կ / ք = ŋ;
  - Russian: հ = "һ" (a light h, not "х"), ղ = "гх", ը = "ы", է / inner ե = "э";
  - plain (unaspirated) and breathy stops are both written with the plain Russian letter
    (п, т, к, ц, ч); the notes say which is "без придыхания". No apostrophe until a native speaker
    confirms the sound.
- **Numbers:** a number builder for Number practice (`src/numbers.ts`, system `armenian`): tens
  and units are one word (քսանհինգ), երկու and երեք lose their "y" inside a word (քսաներկու =
  кы-са-нэр-ку́), 11–19 are whole words (hidden ը after ն before a
  consonant: տասնմեկ = тас-ны-мэ́к; none before a vowel: տասնութ = тас-ну́т), 100 and 1000 have no
  "one". Prices are in **whole drams** (50–20 000 ֏); luma coins aren't used.
- **Audio:** Azure hy-AM (Anahit, female; Hayk, male), Eastern only. The voice test passed except
  the ligature **և**: the voice skips it (Բարև came out as "bar"), so the audio text writes it as
  **եւ** (`audioReplace` in the config). A ՞ ՛ ՜ at the end of a word made the voice stop as if
  the sentence ended ("Քանի՞ տարեկան ես" sounded like two questions); the audio text leaves those
  marks out. A speech-to-text check of a sample matched everywhere except the letter name վյուն
  (noted on the card).
- **Quiz** is greyed out (`"quiz": false`) until the quiz phase at the end.

---

## 2. Words: Armenian specifics

### Learn First sub-decks
1. **Politeness and basics:** բարև (barev), **բարև ձեզ** (barev dzez, the polite form),
   ողջույն (voghjuyn, read "vokhchuyn"), բարի լույս (bari luys, good morning), ցտեսություն (tstesutyun,
   goodbye), հաջող (hajogh, bye), շնորհակալություն (shnorhakalutyun, thank you) and the
   casual **մերսի** (mersi), այո (ayo) / casual **հա** (ha), ոչ (voch) / casual **չէ** (che),
   լավ (lav, OK / good), and:
   - **խնդրեմ** (khndrem, read "khəntrem"): please / you're welcome / here you are
   - **ներողություն** (neroghutyun): sorry, excuse me
   - **կներեք** (knerek): excuse me (polite, to get attention)
   - **դուք vs դու**: the polite vs informal "you"
   - **պարոն / տիկին**: sir / madam
2. **Signs:** մուտք (entrance), ելք (exit), վթարային ելք (emergency exit), բաց է (open), փակ է
   (closed), հրել (push), քաշել (pull), զուգարան (toilet), դեղատուն (pharmacy), դրամարկղ
   (cash desk), կանգառ (stop), մետրո, արգելվում է (prohibited), զգուշացում / ուշադրություն
   (caution / attention), զեղչ (discount)
3. **Directions:** ձախ (left), աջ (right), ուղիղ (straight), հետ (back), այստեղ (here), այնտեղ
   (there), վերև, ներքև, մոտ, հեռու
4. **Question words and little words:** ինչ (what), որտեղ (where), երբ (when), ինչքան / քանի
   (how much / how many), ով (who), ինչու (why), սա, դա, ես, դուք / դու, և / ու, բայց, չ- (negation)
5. **Essential verbs and needs:** ուզում եմ (I want), կարո՞ղ եմ (can I…?), ունեմ (I have),
   պետք է (need), հասկանում եմ / չեմ հասկանում, խոսել, վճարել, plus ջուր (water), փող / դրամ
   (money / dram), քարտ, կանխիկ, հաշիվ

### Numbers: rule cards
- **Decimal and regular:** մեկ (1), երկու (2), երեք (3) … տասը (10), տասնմեկ (11), քսան (20),
  երեսուն (30), քառասուն (40), հիսուն (50), վաթսուն (60), յոթանասուն (70), ութսուն (80),
  իննսուն (90), հարյուր (100), հազար (1000)
- Compound numbers: քսանհինգ (25), հարյուր երեսունչորս (134)
- **The noun stays singular after a number** (երկու գիրք, two book)
- Money: dram (֏); the "Armenian letters as numbers" fun-fact card

### Grammar notes
- No gender; the definite article is a suffix (-ը / -ն: գիրք → գիրքը)
- Verbs: participle + auxiliary (ուզում եմ = "wanting I-am"). Show this in the breakdown.
- Cases as suffixes. Give the dictionary form and note the common forms.

### Extra category
- 🤝 **Familiar words for a Russian speaker:** shared and borrowed words (Russian loans in casual
  speech, and words Russian has from Armenian, if any are well attested). Verify each one.

### 🎭 Culture
Ararat, khachkar, Vardavar, lavash, the Armenian toast tradition, duduk, Mesrop Mashtots and the
alphabet's history, Matenadaran. Food: lavash, khorovats, dolma, khash, ghapama, gata, harissa,
basturma, Armenian brandy…

---

## 3. Phrases: Learn First examples
- Բարև ձեզ / Hello (polite) · Շնորհակալություն / Thank you · Չեմ հասկանում / I don't understand
- Ի՞նչ արժե / Ինչքա՞ն արժե / How much is it?
- Հաշիվը, խնդրեմ / The bill, please
- Որտե՞ղ է … / Where is…?
- Անգլերեն / ռուսերեն խոսու՞մ եք / Do you speak English / Russian?
- Օգնեցե՛ք / Help!, Կարո՞ղ եմ քարտով վճարել / Can I pay by card?

## 4. Fonts
Bundle Noto Sans Armenian / Noto Serif Armenian (verify the coverage of Unicode U+0530–U+058F and
the ligatures U+FB13–U+FB17). Historical scripts need special fonts or SVGs (see the letter card).

## 5. Audio
Azure hy-AM (Eastern). Voice test words: Երևան, շնորհակալություն, պանիր, փող, բարև, մկրատ, ոսկի, և.
