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
  - **Never** link a singular noun to the adjective after it: un virement instantané
    эⁿ вир-маⁿ эⁿс-таⁿ-та-нэ́ (not «маⁿ-тэⁿс»), le constat amiable лё коⁿс-та а-мья́бль. The same in notes.
  - **"on" stays nasal** when it links, and so do un, en, bien, rien: keep the ⁿ and add the «н»: on est оⁿ-нэ́,
    on y va оⁿ-ни-ва́ (not «о-нэ́»).
  - **bon and adjectives in -ain, -ein, -ien, -yen lose the nasal** before a noun that starts with a vowel, and
    sound like the feminine: bon appétit бо-на-пэ-ти́, prochain arrêt про-шэ-на-рэ́ (not «про-шэⁿ-на-рэ́»).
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
- **When it is NOT nasal:** before a vowel or a double n/m (bon vs bonne, an vs année, fin vs fine).
  "Ennemi" (эн-ми́) follows this rule. The exception is the prefix en- / em-, which stays nasal before
  n / m: emmener, ennui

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
- Plural -s / -x are silent: the plural is **usually** heard only in the article (but le cheval / les chevaux)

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
   je comprends / je ne comprends pas, je parle, je paie, je peux, plus l'eau, l'argent, la carte,
   le liquide, l'addition (the verbs are verb cards with 📖 Forms since Session A, §6)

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

---

## 6. Verbs (Fill-in Session A, Dec 2026)

Built on the shared verb system (master plan §16). Decisions:

- **The card** shows the "I" form of the present with its pronoun (je parle, j'ai), and small under it
  the infinitive (`noun`: parler · to speak · говорить), the type tag and 📖 Forms.
- **Tabs:** Présent · Passé composé · Futur (the simple future). The note under Futur gives the everyday
  future, aller + infinitive (je vais manger).
- **Every form includes its pronoun** ("j'ai", "nous avons", "il est allé / elle est allée"), because in
  French the pronoun carries the sound: parle, parles and parlent sound the same, and elision (j'),
  liaison (nous‿avons, ils‿ont) and enchaînement (il‿aime) join it to the verb. The config sets
  `"pronounsInForms": true`, so the table doesn't show the pronoun a second time (master plan §16).
- **he / she and they** are one row with both forms: "il parle / elle parle", read and recorded side by
  side (`say`: "il parle, elle parle"), as Polish does with its man / woman past forms.
- **Passé composé** shows avoir or être. Verbs with être show the agreement: "je suis allé(e)",
  "nous sommes allé(e)s", "il est allé / elle est allée"; the recording says the plain form.
- **Liaison after the auxiliary** is shown as in careful speech (il est‿allé, ils sont‿allés); a `doubt`
  note says that everyday speech often leaves it out.
- **Spelling before a / o:** -cer verbs take ç (nous commençons), -ger verbs keep the e (nous mangeons). The
  recording is made from the spelling, so a missing ç is also heard.
- **Tags:** "-er" (parler), "-ir (-iss-)" (finir), "-re" (attendre), "irregular".
- **Readings** come from hand-written IPA (syllables split by dots) with the conventions of §1: one stress
  mark per group on its last syllable, ⁿ for nasal vowels, ё for the weak e.
- The Learn First verbs (j'ai, je comprends, je parle, je peux, je cherche, je vais, and payer, manger,
  boire, acheter) became verb cards with tables; their ids and places stay. The four that were
  infinitives now show the "I" form like the others: je paie, je mange, je bois, j'achète.
  "Je voudrais", "il me faut" and "j'ai besoin de" stay word cards.
- 20 new verbs in `words/verbs.json` (ids `v-be`, `v-come`…, with the Georgian concept ids): être, venir,
  faire, donner, prendre, voir, habiter, travailler, aimer, attendre, lire, écrire, dormir, ouvrir,
  fermer, aider, vouloir, savoir, finir, dire. The 📘 "How French verbs work" deck (6 rule cards) is in
  `words/verbs-how.json`.
- Session C adds the remaining ~30 verbs (find, sit, stand, call, ask, answer, learn, sell, bring, begin,
  cook, wash, put on, forget, remember, think, listen, watch, play, return, send, arrive, run, walk,
  leave, sign…).

## 7. Fill-in Session B (Dec 2026)

- **Concepts:** the French cards made before the concept backbone were linked by hand to their Georgian
  concept ids (319 cards), so `npm run missing-concepts -- --lang fr` is now accurate.
- **274 new cards, all `"verified": false`, with audio (both voices):** Learn First check 34, describing
  words 37, connecting words 16, City 11, Read it in the wild 26, Transport 26, Shopping 8, Supermarket
  and labels 23, Restaurant 18, Reading a French menu 13, International words 29, Small talk phrases 33.
- **Learn First check:** new words: le passage piéton, le centre-ville, ce / cette, on peut ?, aidez-moi,
  donnez-moi…, attendez, l'euro (in place of Georgia's lari), le prix, le taxi, j'ai faim, j'ai soif,
  la nourriture, merci beaucoup, ce n'est pas grave, ouais, bien, entrée interdite, interdit de fumer,
  l'hôpital, le métro, la station, la pause déjeuner, le distributeur, le bureau de change, la police.
  New phrases: J'ai compris, De l'eau s'il vous plaît, Je ne veux pas ça, J'ai besoin d'aide, Oui s'il
  vous plaît (with the "Merci = no thanks" trap), Je ne parle pas bien français, Comment on dit ça en
  français ?, Vous pouvez me l'écrire ? Moved into Learn First: encore, maintenant, plus tard, je veux,
  je sais.
- **New word files:** `city.json`, `describing.json` (adjectives in the masculine, the feminine and
  the before-a-vowel forms in the note), `connecting.json`, `in-the-wild.json`, `transport.json`,
  `shopping.json`, `supermarket.json`, `restaurant.json`, `menu.json`, `international.json`.
  Phrases: `phrases/small-talk.json`.
- **New categories** in the config, as in Polish: 🔗 Connecting words, 🔤 International words,
  🛒 Supermarket and labels, 🪧 Read it in the wild, and ☕ Restaurant with the 📜 "Reading a French
  menu" sub-deck (the national dishes from `food.json` appear there too).
- **Localized, not translated:** Métro, RER, le passe Navigo (official spelling "passe"), composter,
  la correspondance, le quai / la voie, l'aller-retour, la grève, l'amende, le tabac, toutes directions,
  l'arrondissement (the Paris postcode trick), Bât. B on addresses, la boulangerie (always say
  Bonjour), la pause déjeuner, le ticket de caisse (printed only on request since 2023), the plastic
  bag ban, the 1 € trolley coin, milk cap colours, crème fraîche and fromage blanc for сметана and
  творог, bio, le menu vs la carte (a false friend), les entrées (= starters), la formule, le plat du
  jour, la cuisson (saignant / à point / bien cuit), service compris and le pourboire, un café = an
  espresso, un demi, l'apéro, la terrasse, la galette, un grec (kebab), la bise, on se tutoie ?,
  bon week-end !, Bon courage !
- **International words** show the surprises for a Russian speaker: the stress on the last syllable
  (taxi, photo, hôtel, musique), silent endings (sport, concert, chocolat), pizza = «пидза», bus =
  «бюс», and the words French doesn't share: l'ordinateur, l'essence, le bureau, la visite guidée,
  la fac.
- **One card for two concepts:** "la place" carries the concept *seat* and says "square" in its note
  (the Georgian *square* concept is left without a French card).
- **Skipped on purpose:** warm (no one word: "il fait doux", "tiède", in the note of "chaud"), salads as a
  menu section (the salade card covers it), café as a place (the café card), kefir, "produced on"
  (rare on French labels), calling a taxi, good morning (French says bonjour), and the Georgian polite
  doubles (yes, please, thank you, hello in reply), which French doesn't have.
- **Doubts to check with a native speaker:** "Je crée des casse-têtes" for "I'm a puzzle designer" (the
  card has a `doubt` note); the liaison in "pas encore" (both ways are said).

## 8. Fill-in Session C (Dec 2026)

- **426 new cards, all `"verified": false`, with audio (both voices):** verbs 27, Home and bills 40,
  household words (Home deck) 34, Bank 21, Offices and documents 42, Places 11, Health 22,
  Emergencies 9, Body 31, People 19, Feelings 15, Culture 13, Clothes 23, Weather and nature 26,
  Animals 27, Work and study 24, Tech 20, Time 9, Food 9, Colors 1 (bleu clair), Ordinals 1 (millième),
  menu 1 (les salades), International 1 (le café as a place).
- **Verbs:** 27 more 📖 Forms tables, among them the reflexive verbs s'asseoir, se souvenir and se
  promener (their forms carry both pronouns: je m'assieds, je me suis assis(e)), plus partir and devoir,
  which have no Georgian concept. Mettre carries the concept *to wear*.
- **New word files:** `home-bills.json`, `household.json`, `bank.json`, `documents.json`, `places.json`,
  `health.json`, `emergencies.json`, `body.json`, `people.json`, `feelings.json`, `culture.json`,
  `clothes.json`, `weather.json`, `animals.json`, `work.json`, `tech.json`.
- **New decks in the config:** 🔑 Home and bills (after Home), 🏦 Bank, 🏛 Offices and documents
  (after Places). The greyed-out decks Home, Body, Clothes, Weather, Animals, Work and Tech now have cards.
- **Localized, not translated:** le bail, l'état des lieux, les charges, la CAF, le gardien,
  l'interphone, le rez-de-chaussée (floor 0); le RIB, la carte bleue, le livret A, le chèque; la
  préfecture, la mairie, le titre de séjour, la carte de séjour / de résident, le récépissé, le timbre
  fiscal, les impôts; la carte Vitale, la mutuelle, le médecin traitant, la pharmacie de garde, les
  urgences; Noël, Pâques, le 14 Juillet, la galette des rois, la Toussaint (no chrysanthemums as a
  gift), les vacances (August closures); la météo with the vigilance colours; le CV and "le résumé"
  as a false friend, le SMIC, la fiche de paie; phone numbers read in pairs.
- **Offices** came out bigger than "light" (42 cards): residence papers matter for a Russian speaker
  living in France, so they were kept.
- **One card for two concepts:** la fille = *daughter* (the note says "girl"); le temps has two cards
  (weather, time), because both concepts are common.
- **Skipped on purpose:** to stand (French says "je suis debout", in the note of s'asseoir), son or
  daughter, girl (in la fille), in the morning / in the evening / at night (le matin, le soir, la nuit
  already mean both), the day of the month (the note of "la date" gives "On est le combien ?"), warm
  and good morning (see §7). Salads and café as a place, skipped in Session B, were added after all.
- **Doubts to check with a native speaker:** all 📖 Forms tables (as in Session A); "l'enseignant" for
  *lecturer* (the card has a `doubt` note).
- **Audio:** card texts with " / " (je suis content / contente) get a spoken `say` text, so the voice
  doesn't read the slash; three older cards (ce / cette, quel, je suis perdu) were fixed the same way.

## 9. Fill-in Session D (Dec 2026)

- **239 new phrases, all `"verified": false`, with audio (both voices, "Also said" versions too):**
  Restaurant 17, Shopping 18, Supermarket 17, Transport 18, Time and numbers 15, Queues 8, Home,
  landlord and repairs 21, Bank 15, Offices and documents 27, Doctor 19, Emergencies 10, Culture 13,
  Everyday expressions 19, Phone 22. Every Georgian phrase concept now has a French card.
- **New phrase decks in the config**, as in Polish: 🏠 Home, landlord and repairs (the shared "hotel"
  deck renamed), 🛒 Supermarket, 🏦 Bank and money, 🏛 Offices and documents, 🧍 Queues.
- **New phrase files:** `restaurant.json`, `shopping.json`, `supermarket.json`, `transport.json`,
  `queues.json`, `home.json`, `bank.json`, `documents.json`, `doctor.json`, `emergencies.json`,
  `culture.json`, `everyday.json`, `phone.json`; time and numbers went into `numbers-time.json`.
- **👂 Heard phrases, localized:** Vous avez choisi ? / Je vous écoute, Et comme boisson ?, Ça a été ?,
  Et avec ceci ?, Vous voulez le ticket ?, Carte ou espèces ?, Vous n'avez pas plus petit ?, la carte de
  fidélité, Au suivant !, C'est de la part de qui ?, Qu'est-ce qui vous amène ?, Vous avez votre carte
  Vitale ?, Prenez un ticket, Attendez qu'on appelle votre numéro, C'est la pause déjeuner, Cul sec !,
  Servez-vous !
- **Adapted to France:** no "who's last?" in queues (people just join the end: "C'est la fin de la
  queue ?"); a sworn translator (traduction assermentée) in place of a notary; the residence permit
  applied for online (ANEF); the duty pharmacy and 3237; 15 / 18 / 112; Doctolib; the deposit returned
  within one or two months; the lease that renews itself; notice before moving out; WhatsApp in place of
  Telegram; cheese bought in grams ("Deux cents grammes de comté") for "half a kilo of cheese"; Lyon and
  Montmartre in place of Batumi and Vake; Orthodox Easter greetings with "Joyeuses Pâques" as the
  usual French one.
- **Gendered phrases:** the main text is the man's form and the woman's form is an "Also said" item
  (Je suis végétarien / végétarienne, fatigué / fatiguée), so no card text needs a slash.
- **Doubts to check with a native speaker** (each card has a `doubt` note): Wero as the name of the
  phone-number transfer system, the language level needed for citizenship, and which Orthodox Easter
  reply is more usual in France.
