# 🇫🇷 French: Content Specification

> Read `00-APP-PLAN.md` first. This file covers only what is specific to French.

**Sections:** 🗣 Reading · 📖 Words · 💬 Phrases (no alphabet section; the owner knows the Latin alphabet)
**Card fields:** the standard word/phrase card (master plan §4.1). **Every noun is shown with its
definite article** (le / la / l' / les) **and a `gender` field** (m / f), shown as a badge, so the
gender is always visible, even for l' words. `context` is in Russian.

---

## 1. Pronunciation conventions (use consistently in `soundEn` / `soundRu`)

- **Nasal vowels:** write them with a small ⁿ after the vowel, in both sound-alikes, for example
  bonjour → `bohⁿ-ZHOOR` / `боⁿ-жу́р`. This tells the reader not to pronounce a full "n".
  - an / en / am / em → `ahⁿ` / `аⁿ`
  - on / om → `ohⁿ` / `оⁿ`
  - in / ain / ein / im / un → `aⁿ` (as in "bag") / `эⁿ`
- **u [y]:** `ü` / `ю` (round your lips for "oo" and say "ee"; like «ю» without the «й»)
- **eu / œu [ø, œ]:** `uh` (lips rounded) / `ё` (without the «й»)
- **French R [ʁ]:** `r` / `р`. Explain once in the Reading section that it's a throaty,
  gargled R, never rolled.
- **é** → `ay` / `э`; **è / ê** → `eh` / `э` (more open)
- **Stress** falls on the **last syllable of a word or phrase**, and it's light. Mark it with CAPS
  in `soundEn` and with ´ in `soundRu`.
- **Phrases:** show the liaisons and dropped sounds as they're actually spoken, for example
  les amis → `lay-za-MEE` / `ле-за-ми́`.

**Decided in Phase 8** (keep these the same in every card):
- **Stress mark:** one per phrase group, on its last syllable, and only when the group has more than
  one syllable: `мэр-си бо-ку́`, `ла-ди-сьо́ⁿ, силь ву плэ́`, but `дё`, `труа`. Commas, `/`, `?` and `…`
  start a new group. The generator scripts write readings without stress and add it by this rule;
  `src/numbers.ts` (`stressLast`) does the same for numbers.
- **Weak e [ə]** = `ё` / `uh` (je жё, le лё, petit пё-ти). **ui [ɥi]** = `юи` (huit юит, nuit нюи).
  **oi** = `уа`, **oin** = `уэⁿ`, **ien** = `ьэⁿ`, **-ill-** = `й`, **gn** = `нь`.
- **IPA** uses syllable dots and no stress mark (`/bɔ̃.ʒuʁ/`).
- **Days and months** are written without an article (lundi, janvier: they are used without one,
  "lundi" = on Monday), with `gender: "m"`. Seasons keep it (le printemps, l'été).
- **Liaison in readings:** the linking consonant moves to the next syllable (deux euros дё-зё-ро́,
  vingt et un вэⁿ-тэ э́ⁿ).
- **Numbers:** Number practice builds French numbers from `data/fr/number-parts.json` (see master
  plan §11): 70 = soixante-dix, 80 = quatre-vingts, et in 21–71, the plural -s of cents and
  quatre-vingts only at the end, traditional hyphens, and sound changes (six cents си саⁿ, six euros
  си-зё-ро). Prices: deux euros cinquante; under one euro, cinquante centimes.

---

## 2. 🗣 Reading section

It uses Reading cards (master plan §4.3). Each card has the sound explanation, a rule in Russian,
**3–6 example words with audio**, and exceptions. Decks (in this order), plus "All sounds and rules"
(the start row picks the order, §14):

### 1. Vowel combinations
ou [u] · oi [wa] · ai / ei [ɛ] · au / eau [o] · eu / œu [ø / œ] · ui [ɥi] · oy / ay (before a vowel) · u [y] vs ou [u]

### 2. Nasal sounds
an / am / en / em · on / om · in / im / ain / ein / yn / un · ien [jɛ̃] · oin [wɛ̃]
- **When it is NOT nasal:** before a vowel or a double n/m (bon vs bonne, an vs année, fin vs fine)

### 3. Consonant combinations
ch [ʃ] · gn [ɲ] · ph [f] · th [t] · qu [k] · gu [ɡ] · **ill / -ail / -eil / -euil / -ouil [j]**
(fille, travail, soleil, feuille; exceptions: ville, mille, tranquille)

### 4. Letters that change their sound
- **c:** before e/i/y = s, before a/o/u = k; ç = s
- **g:** before e/i/y = zh, before a/o/u = g; ge before a/o (mangeons)
- **s:** between vowels = z (rose); ss = s (russe)
- **x:** ks / gz / s / z / silent (taxi, examen, six, dixième, prix)
- **t in -tion** = s (nation), but not after s (question)
- **h:** always silent; h muet vs h aspiré (l'homme vs le héros) and how it affects liaison
- **y:** as a vowel, and between vowels (crayon = cray-yon)

### 5. Accents
é · è · ê · ë (tréma: Noël, maïs) · à / ù (no change in sound) · â / î / ô / û · **e without an
accent**: silent e, the "uh" sound, and è before a double consonant (belle)

### 6. Silent letters
- Final consonants are usually silent. The **CaReFuL** rule: c, r, f, l at the end are often
  pronounced (sac, bonjour, neuf, sel). Exceptions: -er verbs, tabac, clef…
- The final e is silent
- **-ent in verbs is silent** (ils parlent = il parle)
- -er / -ez / -et endings → [e] / [ɛ]
- Plural -s / -x are silent

### 7. Linking words
- **Liaison:** les amis, vous avez, petit ami. When it's required, optional and forbidden
  (never after "et", never before an h aspiré)
- **Élision:** l', j', c', d', qu', n'
- **Enchaînement:** "il a" → i-la

### 8. Rhythm and real speech
- Stress on the last syllable of the phrase
- The dropped e in casual speech: je ne sais pas → "chais pas", petit → "p'tit", tu es → "t'es"
- Dropping "ne" in spoken negatives

**Test mode** shows an example word without highlighting. **Quiz mode:** word → pick the correct
pronunciation; pattern → pick a word that contains that sound; 🔊 → pick the spelling; and
"silent or not?" questions.

---

## 3. Words: French specifics

### Learn First sub-decks
1. **Politeness and basics:** bonjour, bonsoir, salut (informal), au revoir, bonne journée,
   merci, s'il vous plaît / s'il te plaît, oui, non, d'accord, and the forms of "excuse me":
   - **excusez-moi:** to get attention, interrupt, or ask a question
   - **pardon:** to get past someone, after a small bump, or "pardon?" when you didn't hear
   - **désolé(e):** "I'm sorry", a real apology
   - **monsieur / madame:** always add these. Cultural tip: say "Bonjour, madame" when you enter
     a shop; skipping bonjour is considered rude.
   - **tu vs vous**
2. **Signs:** entrée, sortie, ouvert, fermé, poussez, tirez, toilettes / WC, sortie de secours,
   interdit / défense de…, caisse, pharmacie (the green cross), arrêt, gare, soldes, complet,
   libre / occupé, accueil, péage
3. **Directions:** à gauche, à droite, tout droit, en face, derrière, ici, là, près, loin, en haut, en bas
4. **Question words and little words:** quoi / qu'est-ce que, où, quand, combien, qui,
   pourquoi, ça, ce, je, vous, et, mais, ne… pas
5. **Essential verbs and needs:** je voudrais (the polite "I'd like"), j'ai, il me faut,
   je comprends / je ne comprends pas, je parle, payer, je peux, plus l'eau, l'argent, la carte,
   le liquide, l'addition

### Numbers: rule cards
- 70 = soixante-dix (sixty-ten), 80 = quatre-vingts (four-twenties), 90 = quatre-vingt-dix
- 21, 31, 41… use **"et un"**. 81 and 91 don't (quatre-vingt-un).
- Hyphen and plural -s rules (quatre-vingts but quatre-vingt-trois; deux cents but deux cent un)
- **Pronunciation changes:** six, dix, huit, cinq change their sound before a consonant, before a
  vowel, and when said on their own. Show examples with audio.
- Belgian / Swiss: septante, nonante (Swiss: huitante)
- Prices (euros, centimes), years, phone numbers (said in pairs: 06 12 34 56 78)
- Done in Phase 8 as 9 rule cards (`data/fr/words/numbers-more.json`).

### Grammar notes for `context`
- Always show the gender, with the article
- Plurals; verb forms (give the infinitive plus the most useful form)
- Liaison and élision as they affect that word

### Extra category: ⚠️ False friends (EN–FR)
librairie (bookshop), actuellement (currently), blesser (to injure), préservatif (condom),
assister à (to attend), sensible (sensitive), and similar. This is very useful for an English speaker.

### 🎭 Culture category
La bise, l'apéro, the bonjour etiquette, 14 juillet, boulangerie culture. National dishes for the
Food category: croissant, baguette, croque-monsieur, quiche, ratatouille, crêpe…

### 🍽 Food and 🌈 Colors (Phase 11)
Nouns are given with their article (le, la, l', un, une). Colors are given in the masculine, with the
feminine in `context` where it differs. The colour "orange" has the id `orange-couleur`.

---

## 4. Phrases: Learn First examples
- Bonjour / Hello · Merci / Thank you · Je ne comprends pas / I don't understand
- C'est combien ? / How much is it?
- L'addition, s'il vous plaît / The bill, please
- Où est… ? / Where is…?
- Vous parlez anglais / russe ? / Do you speak English / Russian?
- Au secours !, Je peux payer par carte ?, Plus lentement, s'il vous plaît, Vous pouvez répéter ?

---

## 5. Example data

```json
{
  "id": "excusez-moi",
  "text": "excusez-moi",
  "en": "Excuse me",
  "ru": "Извините",
  "ipa": "/ɛk.sky.ze mwa/",
  "soundEn": "ex-kü-ZAY MWAH",
  "soundRu": "экс-кю-зэ́ муа́",
  "context": "Чтобы привлечь внимание, обратиться с вопросом или перебить. Чтобы пройти мимо кого-то, чаще говорят «pardon». Для настоящего извинения — «désolé(e)». С друзьями: «excuse-moi».",
  "categories": ["politeness"],
  "learnFirst": { "deck": "politeness", "order": 8 },
  "audio": "audio/fr/words/excusez-moi.mp3",
  "verified": false
}
```

Reading card:

```json
{
  "id": "ill",
  "pattern": "ill",
  "title": "ILL: the 'y' sound",
  "ipa": "/j/",
  "soundEn": "like 'y' in 'yes'",
  "soundRu": "как «й»",
  "rule": "После гласной -ill-, -il на конце (travail, soleil) и чаще всего после согласной (fille) читается как «й». Исключения, где читается «ил»: ville, mille, tranquille и их производные.",
  "examples": [
    { "text": "la fille", "ipa": "/fij/", "soundRu": "фий", "en": "girl / daughter", "ru": "девочка / дочь", "audio": "audio/fr/reading/fille.mp3" },
    { "text": "le travail", "ipa": "/tʁa.vaj/", "soundRu": "тра-ва́й", "en": "work", "ru": "работа", "audio": "audio/fr/reading/travail.mp3" },
    { "text": "le soleil", "ipa": "/sɔ.lɛj/", "soundRu": "со-ле́й", "en": "sun", "ru": "солнце", "audio": "audio/fr/reading/soleil.mp3" }
  ],
  "exceptions": ["la ville", "mille", "tranquille"],
  "audio": "audio/fr/reading/ill.mp3",
  "verified": false
}
```
