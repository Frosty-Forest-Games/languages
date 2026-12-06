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
   water, money, card, cash, the bill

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
- Verbs are complex. Give the most useful form (for example "I want" მინდა) and explain in context.
- Cases show up as word endings (for example -ში "in", -ზე "on"). Mention these when they are useful.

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
