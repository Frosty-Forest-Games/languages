# TASK: Bigger Georgian (verbs, new categories, fuller existing categories)

> **For Claude Code:** Georgian is the owner's priority language. **No new languages for now.**
> This task is done over **several short sessions** (see §6), so do only the session the owner asks
> for. Read `CLAUDE.md`, `docs/00-APP-PLAN.md` and `docs/01-georgian.md` first.
>
> Existing names and rules to keep: the card button is **📦 Archive** (on archived cards it becomes
> Restore); the bottom row is back · sound · Next/Reveal · Star · Pack · Archive; the deck start row
> is In order / Random / ⭐ only; storage keys are `cards.<lang>.…`. Don't rename any of these.
>
> **Accuracy:** the English lists below are **concepts**. Write the correct Georgian yourself, and
> mark every card `verified: false`. If a concept has no natural Georgian equivalent, or you're
> unsure, skip it and list it in your report. Avoid duplicates: a word that fits several
> categories is **one card with several categories**.

---

## 1. The verb system ("verb mechanics")

### Background (explain it this simply on the grammar cards)
- Georgian has **no infinitive**. The dictionary form is a verbal noun (წერა = "writing").
- Verbs agree with the **subject and the object** (მიყვარხარ = "I love you").
- Tenses ("screeves") come in 3 series, about 11 in total. Start with **3: Present, Future, Past (aorist)**.
- **"Upside-down" (indirect) verbs:** მინდა "I want", მიყვარს "I love", მაქვს "I have" (literally
  "to me it is…"). Present them as normal "I want", with a note.
- In the Past, the subject's ending changes (კაცი წერს → კაცმა დაწერა). Mention this on the grammar cards only.

### Verb card: the quick view
- **Big: the "I" form, present tense** (ვწერ), with its sound-alikes and "I write / я пишу"
- **Small, underneath:** the verbal noun + "to write" (წერა · to write · писать)
- **A small tag:** `regular` / `irregular` / `upside-down`
- Everything else on the card works as usual (Star, Pack, Archive, audio, Test, Quiz).

### The 📖 Forms panel
- A **📖 Forms** button on verb cards opens a **bottom sheet** (it slides up, and swipe down or ✕ closes it).
- **Tabs:** Present · Future · Past. Each tab is a table of **6 rows**: მე / შენ / ის / ჩვენ /
  თქვენ / ისინი (I / you / he-she / we / you all / they). Each row has: the Georgian form, `soundEn`,
  `soundRu`, and a short EN / RU translation ("I wrote / я написал").
- **Tap a row** to hear it, once audio exists for that form. Otherwise no 🔊.
- **One line under each table**, in Russian, explaining the pattern (for example "Будущее = და + настоящее").
- **"More tenses ▾"** is collapsed. It's empty for now, but the data format must allow adding
  Imperfect, Perfect, Conditional, Optative, Imperative later without code changes.
- **Build the panel in shared code, driven by data,** so other languages can reuse it later for
  their own conjugation tables (with their own pronouns and tenses from the language config).

### Data format (suggested)
```json
{
  "id": "v-write",
  "type": "verb",
  "text": "ვწერ",
  "noun": { "text": "წერა", "en": "to write / writing", "ru": "писать / письмо" },
  "verbTag": "regular",
  "en": "I write", "ru": "я пишу",
  "ipa": "…", "soundEn": "…", "soundRu": "…",
  "forms": {
    "present": { "1sg": {"text":"ვწერ","soundEn":"…","soundRu":"…","en":"I write","ru":"я пишу"}, "2sg": {…}, "3sg": {…}, "1pl": {…}, "2pl": {…}, "3pl": {…} },
    "future":  { … },
    "past":    { … }
  },
  "formsNote": { "future": "Будущее = და + настоящее" },
  "categories": ["verbs"],
  "verified": false
}
```
The existing ~12 verb cards get converted to this format, keeping their ids.

### 📘 "How Georgian verbs work" (a small rule-card deck inside the Verbs category)
6–8 short cards in plain Russian, with examples and audio: person markers (ვ- / -თ…) · the future
prefixes (და-, გა-, მო-, შე-, წა-…) · upside-down verbs · "have" for people vs things (მყავს / მაქვს)
· the 3 tenses side by side for one verb · going and coming (მივდივარ / მოვდივარ: the direction prefixes)

### Verb list (concepts, in order of usefulness)
**Batch 1 (the first 20):** to be, to have (a thing), to have (a person / animal), to want, to go,
to come, to do / make, to give, to take, to eat, to drink, to see, to say / tell, to know, to
understand, to speak, to buy, to pay, to live, to work
**Batch 2:** to love / like, can / be able, to need, to wait, to look for, to find, to read, to
write, to sleep, to sit, to stand, to open, to close, to call (phone), to ask, to answer, to help,
to learn, to sell, to bring
**Batch 3:** to begin, to finish, to cook, to wash, to wear / put on, to remember, to forget,
to think, to hear, to listen, to watch, to play, to run, to walk, to drive, to arrive, to leave,
to return, to send, to sign (a document)

---

## 2. Fix odd placements (quick audit)
- **Toilet** belongs in Signs / Learn First and in **Home**, not mainly in Places. Remove it from Places, unless Places is about "where to find things in the city".
- **Wine** stays in Culture, and also goes into **Food and drink** and **Restaurant**.
- Report any other card that looks misplaced, and fix the obvious ones.

---

## 3. New categories

Targets are rough. Better 25 good words than 60 padded ones. Each category also gets **10–15
phrases** in the matching phrase category where useful.

| Category | Target | Contents (concepts) |
|---|---|---|
| 🏃 **Verbs** | 20 → 60 (by batch) | see §1 |
| 🔤 **International words** ("words you already know") | 40 | Words Georgian shares with Russian / English, so you can practise **reading** the script and check yourself: taxi, bank, metro, café, pizza, telephone, internet, doctor, hotel, passport, minute, problem, idea, music, theatre, museum, university, film, football, chocolate, banana, tomato… In Learn mode, show the Georgian big. In Test mode, the user reads it and guesses. |
| 🪧 **Read it in the wild** | 40 | Real signs and labels: **Tbilisi metro station names**, street-name words (street, avenue, square, lane, district, building, entrance, floor, apartment), common shop-front words (pharmacy, bakery, market, hairdresser, exchange, repair, hardware, florist), door and building signs (open / closed, lunch break, working hours, no smoking, parking, private, reception, information) |
| 🛒 **Supermarket and labels** | 35 | milk, kefir, matsoni, cheese, butter, eggs, bread, flour, sugar, salt, oil, rice, buckwheat, meat, chicken, sausage, fish; label words: best before, produced on, ingredients, weight, kg / g / litre, fat %, price, per kilo, discount, new, natural, gluten-free; checkout: bag, receipt, card, cash, loyalty card |
| 🏠 **Home and bills** | 40 | apartment, room, kitchen, bathroom, balcony, key, door, window, floor, landlord, tenant, rent, deposit, contract, bill, electricity, gas, water, hot water, heating, internet, meter, payment terminal (the "pay box"), neighbour, building manager; problems: broken, leaking, no electricity, no hot water, plumber, electrician, repairs |
| 🏦 **Bank and money** | 30 | bank, account, card, ATM, PIN, balance, transfer, cash withdrawal, deposit, currency exchange, rate, lari, tetri, dollar, euro, commission / fee, loan, branch, operator, queue ticket; ATM screen words: insert card, enter PIN, amount, receipt, confirm, cancel |
| 🏛 **Documents and Public Service Hall** | 40 | **Public Service Hall** (Justice House) words for the owner's real processes: **compatriot status**, **residence permit** (temporary / permanent), **citizenship**, application, form, document, passport, ID card, birth certificate, photo, copy, notary, notarized, translation, apostille, signature, fee / state fee, payment receipt, deadline, decision, approved, refused, extension, appointment, window / desk number, queue ticket, operator, registration, address, date of birth, citizenship (nationality), marital status, Revenue Service, House of Justice. **Plus how to write your own name and address in Georgian script** (as 2–3 practice cards: the user's name pattern, a typical address). |
| 💬 **Small talk** | 30 | how are you, fine, and you, where are you from, I'm from…, I live in Tbilisi, how long, I'm learning Georgian, a little, slowly please, what's your name, nice to meet you, the weather, it's hot / cold, beautiful, delicious, congratulations, happy birthday, good luck, see you |
| 🔗 **Connecting words** | 30 | and, or, but, because, so, if, when, then, also, too, only, already, still, yet, again, maybe, of course, for example, before, after, while, although, that (conjunction), which, like / as, very, a bit, almost, exactly |
| 🎨 **Describing words** | 50 | opposite pairs: big / small, good / bad, new / old, young / old, hot / cold, warm / cool, cheap / expensive, fast / slow, easy / difficult, open / closed, full / empty, clean / dirty, long / short, tall / short, heavy / light, early / late, near / far, right / wrong, tasty, beautiful, interesting, boring, tired, busy, free, ready, important, possible / impossible |

---

## 4. Fill in the existing categories

First **list every Georgian category with its current card count** (a table), so the owner sees the
starting point. Then fill them to these rough targets:

| Category | Target | Add (concepts) |
|---|---|---|
| ☕ **Restaurant and café** | 40 | **a "Reading a Georgian menu" sub-deck:** the menu sections (salads, cold / hot dishes, soups, grill, bakery, drinks, desserts), khinkali, the khachapuri types (Imeruli, Megruli, Adjaruli, Penovani), mtsvadi, lobio, pkhali, badrijani, chakapuli, ojakhuri, mchadi, churchkhela, tklapi, kharcho, satsivi, chashushuli; **service words:** table for two, menu, waiter, order, the bill, tip, takeaway, spicy / not spicy, without, with, vegetarian, water (still / sparkling), tea, coffee, wine (red / white, a glass / bottle), beer, lemonade |
| 🛒 **Shopping and money** | 30 | price, how much, cheap, expensive, size, try on, fitting room, receipt, exchange, return, open / closed, market, shop, mall, bargain / discount, too expensive, give me…, this one, that one |
| 🚕 **Transport** | 35 | marshrutka, bus, metro, taxi (the Bolt / Yandex words), train, station, airport, ticket, metro card, top up, stop, next stop, here please, turn, straight, left / right, driver, seat, luggage, how long, how much to… |
| 🏙 **City and directions** | 30 | street, square, bridge, river, corner, crossing, traffic light, building, north / south / east / west, near, far, next to, opposite, behind, in front of, between, map, address |
| 🏛 **Places** | 30 | hospital, clinic, school, university, church, museum, park, embassy, police station, post office, library, gym, hotel, hairdresser, market, mall, cinema, theatre |
| 💊 **Health and pharmacy** | 30 | pain, headache, stomach ache, fever, cold, cough, sore throat, allergy, medicine, tablet, prescription, doctor, dentist, appointment, insurance, it hurts here, I feel bad / better, plaster, bandage, painkiller, antibiotic |
| 👪 **People and family** | 30 | mother, father, parents, son, daughter, child, brother, sister, grandmother, grandfather, husband, wife, friend, neighbour, man, woman, boy, girl, colleague, guest, relative |
| 😊 **Feelings and personality** | 25 | happy, sad, tired, angry, afraid, bored, surprised, worried, calm, kind, funny, smart, lazy, friendly, shy, proud, I like it, I don't like it |
| 🚨 **Emergencies and safety** | 20 | help, police, ambulance, fire, fire brigade, 112, accident, danger, careful, thief, lost, stolen, I'm lost, call…, I need a doctor, where is the hospital |
| 🎭 **Culture** | 30 | supra, tamada, toast, gaumarjos, qvevri, wine, chacha, polyphonic singing, Georgian dance, church, icon, cross (St Nino's cross), Easter, New Year, Christmas (7 Jan), Giorgoba, Tbilisoba, Mtskheta, Svaneti, alphabet, poem (Rustaveli), hospitality, guest is from God |
| **Greyed-out categories** (make them all active) | | |
| 🏠 Home and household | 35 | furniture, bed, table, chair, sofa, wardrobe, fridge, stove, oven, washing machine, dishes, cup, plate, spoon, fork, knife, pan, towel, soap, shampoo, toilet paper, light, lamp, socket, rubbish / trash |
| 🫀 Body | 30 | head, face, eye, ear, nose, mouth, tooth, hair, neck, shoulder, arm, hand, finger, back, chest, stomach, leg, knee, foot, heart, skin, blood |
| 👕 Clothes | 25 | shirt, T-shirt, trousers, jeans, dress, skirt, jacket, coat, sweater, shoes, boots, sneakers, socks, hat, scarf, gloves, belt, bag, glasses, size, small / big |
| 🌦 Weather and nature | 30 | weather, sun, rain, snow, wind, cloud, hot, cold, warm, sunny, rainy, forecast, temperature, mountain, river, lake, sea, forest, tree, flower, grass, stone, sky, earth, season names |
| 💼 Work and study | 25 | work, job, office, boss, colleague, meeting, salary, contract, holiday / vacation, day off, computer, email, school, university, student, teacher, lesson, homework, exam, to study |
| 🐾 Animals | 25 | dog, cat, bird, horse, cow, sheep, pig, chicken, goat, fish, mouse, bear, wolf, fox, rabbit, snake, bee, fly, mosquito, stray dog (common in Tbilisi) |
| 📱 Phone and tech | 25 | phone, smartphone, charger, battery, internet, Wi-Fi, password, SIM card, top up balance, message, call, missed call, app, photo, screen, computer, laptop, code (SMS code), "the internet isn't working" |

---

## 5. Audio
At the end of each session, generate audio for the new cards (main form only), using the existing
audio script and rules. Verb-table rows get audio in a later session.

---

## 6. Sessions (do ONE per session; the owner will say which)

1. **Session 1:** the verb system (§1: data format, card quick view, the 📖 Forms panel, convert
   the existing verbs) + **Verb batch 1** + the rule-card deck. Test in Georgian only.
2. **Session 2:** fix placements (§2) + the starting-count table (§4) + 🔗 Connecting words + 🎨 Describing words
3. **Session 3:** 🏛 Documents and Public Service Hall + 🏦 Bank and money + 🏠 Home and bills
4. **Session 4:** 🔤 International words + 🪧 Read it in the wild + 🛒 Supermarket and labels
5. **Session 5:** Verb batch 2 + 💬 Small talk + ☕ Restaurant (with the menu sub-deck)
6. **Session 6:** the remaining existing categories (§4, top half)
7. **Session 7:** the greyed-out categories (§4, bottom half)
8. **Session 8:** Verb batch 3 + audio for the verb tables

At the end of every session: update `docs/01-georgian.md` (the categories and verb system), show the
owner a short summary (cards added per category), tell him how to check it on his phone, and commit.
