# TASK: Georgian phrases, the useful ones first

> **For Claude Code:** the expansion task (`TASK-georgian-expansion.md`) added lots of words but
> few phrases. This task fills the **Phrases** section for Georgian. Do **one session at a time** (§4).
> Read `CLAUDE.md`, `docs/00-APP-PLAN.md` and `docs/01-georgian.md` first.
>
> Keep the existing names and rules (📦 Archive / Restore, the start row, Star / Pack, `cards.<lang>.…` keys).

---

## 1. Rules for every phrase

- **Useful first:** short, real sentences the owner will actually say or hear while living in
  Tbilisi. No textbook filler ("The cat is on the table").
- **Polite form by default** (თქვენ). Where the casual form (შენ) is common, mention it in the
  Russian `context` ("с друзьями: …").
- Every phrase has the usual fields (text, en, ru, ipa, soundEn, soundRu, context in Russian,
  audio, `verified: false`) **plus a word-by-word `breakdown`**.
- Where a phrase has a slot ("Where is ___?"), make the phrase with one realistic example, and
  explain in `context` how to swap the word in.
- **Realistic, not textbook, with both versions.** Many phrases are said two ways in real life: a **full** version that people actually use ("Do you need a bag?") and a **short casual** one ("Bag?"). Both must be realistic; skip formal lines nobody says aloud.
  - The card shows the **full version as the main text**, plus an **"Also said:"** list of shorter or casual variants (usually 1–3). Each variant has its Georgian text, `soundEn`, `soundRu`, a short note ("short, casual", "younger people", "in shops") and its own audio.
  - Data: an optional `alsoSaid` array on the phrase card. Build the "Also said" block in shared code, so other languages can use it too.
  - Test and Quiz: show the main version. Optionally, a 👂 quiz question can play a random variant ("What did they ask?").
  - Use this wherever there's a common real-life short form, especially for 👂 heard phrases (shops, taxis, queues, offices).
- **Phrases you'll HEAR matter too** (what the cashier, driver, operator or landlord says to you).
  Tag them `"heard": true` and show a small 👂 marker on the card, so the owner learns to recognise them.
- **Avoid duplicates.** First list the existing Georgian phrases per category (a table with
  counts), and don't add a phrase that already exists. Reuse existing cards by adding categories.
- If a phrase sounds unnatural in Georgian, rephrase it the way Georgians actually say it, or skip
  it and list it in the report.
- **Optional, only if cheap:** in a phrase's breakdown, a word that exists as a card (especially
  a verb) can be tapped to open that card.

---

## 2. Phrase lists (concepts, in order of usefulness within each category)

### ⭐ Learn First phrases (check these exist; add what's missing)
Hello · Thank you very much · Sorry / excuse me · Yes, please · No, thank you · I don't understand ·
I don't speak Georgian well · Do you speak English / Russian? · Please speak slowly · Repeat, please ·
How much is it? · Where is the toilet? · Where is ___? · I want ___ · Can I pay by card? · Help! ·
What is this? · How do you say ___ in Georgian? · Write it down, please · OK / alright · No problem

### 💬 Small talk
How are you? · Fine, thanks. And you? · What's your name? · My name is ___ · Nice to meet you ·
Where are you from? · I'm from ___ · I live in Tbilisi · I've lived here for ___ · I'm learning
Georgian · Georgian is difficult but beautiful · Do you live nearby? · What do you do (for work)? ·
I'm a puzzle designer · It's hot / cold today · What a beautiful day · Good luck! · Congratulations! ·
Happy birthday! · See you tomorrow · Take care · 👂 Where did you learn Georgian? · 👂 You speak well!

### 🛒 Shop, supermarket and market
Do you have ___? · How much does a kilo cost? · Give me half a kilo, please · This one / that one ·
A bit more / a bit less · That's all · Is it fresh? · Too expensive · Can you give a discount? ·
I'll take it · Do you have a bag? · I don't need a bag · Card or cash? · 👂 Do you need a bag? ·
👂 Anything else? · 👂 Do you have a loyalty card? · 👂 Do you have change / small money? ·
👂 Your receipt · Can I try it on? · Do you have a bigger / smaller size? · 👂 **Which bank's card, TBC or Bank of Georgia?** (cashiers ask this because the two banks have separate card terminals; use the phrasing cashiers really use, which may be short, like "TBC or Bank of Georgia?", and explain this in `context`) · Bank of Georgia / TBC (as the answer) · It's a foreign card

### ☕ Restaurant and café
A table for two, please · Can I see the menu? · What do you recommend? · I'll have ___ ·
Not spicy, please · Without ___ · What is in this dish? · Still / sparkling water · One more, please ·
Very tasty! · The bill, please · Can we pay separately? · Takeaway, please · Is the tip included? ·
👂 What would you like? · 👂 Anything to drink? · 👂 Enjoy your meal (გემრიელად) · 👂 Is everything OK?

### 🚕 Transport and taxi
Take me to ___ · Stop here, please · How much to ___? · Does this marshrutka go to ___? · Which
bus goes to ___? · Where is the metro? · Where do I get off? · Next stop, please (to the marshrutka
driver) · How long does it take? · Please turn left / right · Straight ahead · Wait here, please ·
I'm getting off · Where do I top up my metro card? · 👂 Where to? · 👂 Get in · 👂 We've arrived

### 🏠 Home, landlord and repairs
The ___ is broken · There's no hot water · There's no electricity / gas · The water is leaking ·
The internet isn't working · Can you send a plumber / electrician? · When can you come? · How much
is the rent? · When do I pay? · Is the deposit returned? · Are utilities included? · Where do I pay
the bills? · I'd like to extend the contract · I'm moving out on ___ · 👂 I'll come tomorrow ·
👂 Who is it? · 👂 Pay through the terminal / app

### 🏦 Bank and money
I want to open an account · I want to withdraw / transfer money · What's the exchange rate? · I want
to exchange dollars / euros · The ATM took my card · My card is blocked · What's the commission? ·
Can I pay by transfer? · 👂 Take a queue ticket · 👂 Your passport, please · 👂 Sign here · 👂 Enter your PIN

### 🏛 Documents and Public Service Hall
I want to apply for ___ (a residence permit / compatriot status / citizenship) · What documents do I
need? · Do I need a notarized translation? · Where do I get a queue ticket? · Which window? · How
much is the fee? · Where do I pay? · When will it be ready? · How do I find out the decision? · Can
I extend it? · Here is my passport · I don't understand, can you explain simply? · Can I speak
Russian / English? · 👂 Take a number · 👂 Wait for your number · 👂 Fill in this form · 👂 You need
a copy / translation · 👂 Come back in ___ days · 👂 It's not ready yet · 👂 It's ready, you can pick it up · 📩 the typical **SMS notification** wording ("your document is ready" and similar), as a reading card; status updates usually arrive by SMS, not spoken

### 💊 Doctor and pharmacy
I feel bad · It hurts here · I have a headache / stomach ache / sore throat · I have a fever · I'm
allergic to ___ · I need a doctor · Do you have something for ___? · Do I need a prescription? · How
many times a day? · Before or after food? · I want to make an appointment · Do you have insurance? ·
👂 What's bothering you? · 👂 Take one tablet three times a day · 👂 Is there a duty pharmacy nearby?

### 🚨 Emergencies
Help! · Call the police / an ambulance! · There's been an accident · I'm lost · My ___ was stolen ·
Where is the hospital? · It's urgent · I need help · Fire! · Careful! · 👂 What happened? · 👂 Stay calm

### 📱 Phone and messages
Hello? (answering the phone) · Can you hear me? · I'll call you back · I can't talk now · Send me
the address · What's your number? · Write to me on WhatsApp / Telegram · The connection is bad ·
👂 Who's calling? · 👂 Wrong number · 👂 Your code is ___ (SMS)

### 🕐 Numbers and time
What time is it? · It's ___ o'clock / half past ___ · When? · At what time does it open / close? ·
Today / tomorrow / yesterday · On Monday · In ___ minutes · I'm late, sorry · I'll be there in 10
minutes · What's the date today? · How old are you? · I'm ___ years old · 👂 We're closed for lunch ·
👂 Open from ___ to ___

### 🎭 Culture and the supra
Cheers! (გაუმარჯოს) · To your health · To our friendship · Thank you for the hospitality · Everything
was delicious · I can't drink any more · Just a little · 👂 Drink to the bottom! · 👂 Eat, eat! · 👂 You're
our guest

### 🧍 Queues
Who's last (in the queue)? · I'm after you · Are you in the queue? · Is this the queue for ___? · I was here first / it's my turn · Go ahead · 👂 You're after me · 👂 Who's last? · 👂 Next!

### 💬 Everyday expressions and reactions
Really? · Of course · I don't know · I think so · It doesn't matter · Wait a moment · Let's go ·
Come in · Go ahead / after you · Don't worry · It's fine · Great! · What a pity · Seriously? · Exactly ·
God willing · 👂 Come on! (მოდი / აბა) · 👂 What's up?

---

## 3. Audio
At the end of each session, generate audio for the new phrases, using the existing audio script and rules.

## 4. Sessions (do ONE per session)
1. **Session 1:** the starting-count table + the 👂 "heard" marker + ⭐ Learn First + 💬 Small talk + 🛒 Shop + ☕ Restaurant
2. **Session 2:** 🚕 Transport + 🏠 Home + 🏦 Bank + 🏛 Documents
3. **Session 3:** 💊 Doctor + 🚨 Emergencies + 📱 Phone + 🕐 Numbers and time + 🎭 Culture + 🧍 Queues + 💬 Everyday expressions

At the end of each session: update `docs/01-georgian.md`, show a short summary (phrases added per
category), tell the owner how to check it on his phone, and commit.
