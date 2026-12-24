# 🇪🇸 Spanish: Content Specification

> Read `00-APP-PLAN.md` first. This file covers only what is specific to Spanish.
> **Spanish is special: it has 6 regional variants**, and the user chooses which ones to see.
> This affects the card layout, the data format, audio and quizzes.

**Sections:** 🗣 Reading · 📖 Words · 💬 Phrases (no alphabet section)
**Card fields:** the standard word/phrase card (master plan §4.1), **plus per-variant data**
(see §2). Nouns are always shown with their article (el / la, un / una). `context` is in Russian.

---

## 1. The 6 variants

| Code | Variant | Countries / regions | Key features |
|---|---|---|---|
| `es` | 🇪🇸 **Spain** | Spain (standard Peninsular) | "th" [θ] for z and c+e/i (distinción); harsh j [x]; **vosotros**; perfect tense for today's events ("hoy he comido") |
| `mx` | 🇲🇽 **Mexico and Central America** | Mexico, Guatemala, Honduras, El Salvador, Nicaragua… | seseo (z = s); clear consonants, weakened unstressed vowels; ustedes; lots of unique vocabulary ("ahorita", "¿mande?") |
| `car` | 🌴 **Caribbean** | Cuba, Puerto Rico, Dominican Republic, coastal Venezuela and Colombia | fast; s at the end of a syllable becomes h or disappears ("ehtá"); l/r swapping ("puelto"); swallowed d ("cansao") |
| `and` | 🏔 **Andean** | inland Colombia, Peru, Ecuador, Bolivia | very clear and slow; consonants kept; frequent "usted" (Bogotá even between friends) |
| `rio` | 🧉 **Rioplatense** | Argentina and Uruguay | ll/y → "sh" [ʃ] or "zh" [ʒ] (sheísmo/zheísmo); **voseo** ("vos tenés"); s before a consonant is normally a soft h; Italian-like melody; lunfardo slang. Note Argentina–Uruguay differences (for example, parts of Uruguay mix tú and vos) in the card's notes. |
| `cl` | 🇨🇱 **Chile** | Chile | very fast; s aspirated or dropped; "ch" sometimes softer [ʃ]; verb voseo in casual speech ("¿cómo estái?"); unique slang ("po", "¿cachái?", "weón") |

Notes for content: **Andalusian and Canary Spanish** (south of Spain) sound closer to Latin
American and Caribbean Spanish (aspirated s; seseo in the Canaries and in only **part** of Andalusia,
such as the cities of Seville and Córdoba). Other parts of Andalusia have ceceo (everything "th") or
keep s and z apart, as in Madrid. Mention this in the Reading section, but they don't need their own
variant.

---

## 2. ⚙️ Variant settings (the key feature)

Spanish gets its own settings block, reached from the ⚙️ icon (and a quick 🌎 button on the
Spanish deck screen):

```
SPANISH VARIANTS
Show:      [✓] 🇪🇸 Spain        [✓] 🇲🇽 Mexico
           [ ] 🌴 Caribbean    [ ] 🏔 Andean
           [ ] 🧉 Rioplatense  [ ] 🇨🇱 Chile
           [Select all]  [Only one]

Main variant:  🇪🇸 Spain ▾     (must be one of the shown variants)
```

- **Show** is a multi-select from 1 to 6 variants. At least one must stay selected.
- **Main variant** is the one shown big at the top of each card, used for quiz questions and
  for audio autoplay. If the user deselects the current main variant, the first remaining
  selected variant becomes the main one.
- Common presets: **one variant only** (for example just Mexico), **two to compare** (for
  example Spain + Mexico), or **all 6**.
- The settings are saved, and apply to all Spanish decks.

### Card layout with variants

**One variant selected:** the card looks like any other language's card, using that variant's
text, pronunciation, audio and notes.

**Several variants selected:** the main variant is shown in full at the top. Below it, a
**🌎 Variants** comparison block shows one compact row per other selected variant:

```
┌──────────────────────────────────────┐
│ 🇪🇸  el autobús                    🔊 │  ← main variant, full card
│      /aw.toˈβus/ · ow-toh-BOOS       │
│      bus · автобус                   │
│ ──────────── 🌎 Variants ─────────── │
│ 🇲🇽  el camión      ka-MYOHN       🔊 │
│ 🌴  la guagua      GWAH-gwah      🔊 │
│ 🧉  el colectivo   koh-lek-TEE-voh 🔊 │
│ (tap a row for that variant's IPA, Russian sound-alike and notes)
└──────────────────────────────────────┘
```

- Each row shows the variant's word (**highlighted when it's a different word**), its
  sound-alike and an audio button. Tap a row to expand its IPA, Russian sound-alike and notes.
- If the word is the **same** in every selected variant but pronounced differently (for example
  "calle", "gracias"), the rows show only the pronunciation differences with audio.
- If everything is identical in all selected variants, show one small line: "✓ Same in all
  selected variants." Audio still comes from each variant's voice when the user taps it.
- **Variant-only cards** (slang, regional words that only exist in some variants) have a
  `onlyIn` list. They are **hidden** if none of their variants are selected.

### Quiz with variants
- Normal questions use the **main variant**.
- When 2 or more variants are selected, extra question types become available:
  - 🔊 **"Which variant is this?"**: play the audio of a random selected variant and pick its flag
  - **"How do they say it in…?"**: "How do you say 'bus' in 🇲🇽?" → pick from 4 options
- Settings can turn these extra types on or off.

---

## 3. Data format

Each card is **one concept** with a shared core plus a `variants` object. A variant only needs
the fields that differ, and anything missing falls back to the shared core.

```json
{
  "id": "bus",
  "en": "bus",
  "ru": "автобус",
  "categories": ["transport", "regional-words"],
  "context": "Одно из самых «разных» слов в испанском: в каждой стране своё. В Мексике camión — это и автобус, и грузовик.",
  "variants": {
    "es":  { "text": "el autobús",   "ipa": "/el aw.toˈβus/",  "soundEn": "el ow-toh-BOOS",       "soundRu": "эль ау-то-бу́с" },
    "mx":  { "text": "el camión",    "ipa": "/el kaˈmjon/",    "soundEn": "el kah-MYOHN",         "soundRu": "эль ка-мьо́н" },
    "car": { "text": "la guagua",    "ipa": "/la ˈɣwa.ɣwa/",   "soundEn": "lah GWAH-gwah",        "soundRu": "ла гуа́-гуа", "notes": "Также на Канарских островах." },
    "and": { "text": "el bus",       "ipa": "/el bus/",        "soundEn": "el boos",              "soundRu": "эль бус", "notes": "В Колумбии также buseta; в Перу — micro, combi." },
    "rio": { "text": "el colectivo", "ipa": "/el ko.lek.ˈti.βo/", "soundEn": "el koh-lek-TEE-voh", "soundRu": "эль ко-лек-ти́-во", "notes": "В Уругвае чаще ómnibus." },
    "cl":  { "text": "la micro",     "ipa": "/la ˈmi.kɾo/",    "soundEn": "lah MEE-kroh",         "soundRu": "ла ми́-кро" }
  },
  "audio": {
    "es": "audio/es/words/bus.es.mp3", "mx": "audio/es/words/bus.mx.mp3", "car": "audio/es/words/bus.car.mp3",
    "and": "audio/es/words/bus.and.mp3", "rio": "audio/es/words/bus.rio.mp3", "cl": "audio/es/words/bus.cl.mp3"
  },
  "verified": false
}
```

A word that is the same everywhere but pronounced differently:

```json
{
  "id": "calle",
  "text": "la calle",
  "en": "street",
  "ru": "улица",
  "categories": ["city"],
  "variants": {
    "es":  { "ipa": "/la ˈka.ʝe/",  "soundEn": "lah KAH-yeh",  "soundRu": "ла ка́-йе" },
    "mx":  { "ipa": "/la ˈka.ʝe/",  "soundEn": "lah KAH-yeh",  "soundRu": "ла ка́-йе" },
    "car": { "ipa": "/la ˈka.ʝe/",  "soundEn": "lah KAH-yeh",  "soundRu": "ла ка́-йе" },
    "and": { "ipa": "/la ˈka.ʝe/",  "soundEn": "lah KAH-yeh",  "soundRu": "ла ка́-йе", "notes": "В части Анд (Боливия, Парагвай, горы Перу) ll ещё отличают от y: «ка́-лье»." },
    "rio": { "ipa": "/la ˈka.ʃe/",  "soundEn": "lah KAH-sheh", "soundRu": "ла ка́-ше" },
    "cl":  { "ipa": "/la ˈka.ʝe/",  "soundEn": "lah KAH-yeh",  "soundRu": "ла ка́-йе" }
  },
  "audio": { "es": "audio/es/words/calle.es.mp3", "...": "one per variant" },
  "verified": false
}
```

A variant-only card (slang):

```json
{
  "id": "che",
  "text": "che",
  "en": "hey / mate (calling someone)",
  "ru": "эй / слушай",
  "onlyIn": ["rio"],
  "categories": ["slang"],
  "variants": { "rio": { "ipa": "/tʃe/", "soundEn": "cheh", "soundRu": "че" } },
  "context": "Типичное аргентинское и уругвайское обращение. Отсюда прозвище Че Гевары.",
  "audio": { "rio": "audio/es/phrases/che.rio.mp3" },
  "verified": false
}
```

---

## 4. Pronunciation conventions (use consistently)

| Sound | Where | IPA | EN | RU |
|---|---|---|---|---|
| z, c+e/i | 🇪🇸 | θ | th (think) | θ (как англ. th) |
| z, c+e/i | all others | s | s | с |
| ll, y | most | ʝ / j | y | й |
| ll, y | 🧉 | ʃ (or ʒ) | sh (or zh) | ш (или ж) |
| j, g+e/i | 🇪🇸 | x | kh (harsh) | х (жёсткое) |
| j, g+e/i | Latin America | h / x | h (soft) | х (мягкое) |
| s at the end of a syllable | 🌴 🇨🇱 (🧉: normal before a consonant, but said only in the `aspirated-s` note, not in the readings) | h / dropped | h / dropped | х (лёгкое) / не произносится |
| r (single, between vowels) | all | ɾ | quick tap "r" | р (одно касание) |
| rr, r at the start of a word | all | r | rolled r | рр (раскатистое) |
| b / v | all | b / β | b (soft between vowels) | б (мягкое между гласными) |
| d between vowels | all (dropped in 🌴 and casual 🇪🇸) | ð | soft "th" (this) | д (очень мягкое) |
| ch | most; softer in 🇨🇱 | tʃ / ʃ | ch | ч (твёрдое) |
| ñ | all | ɲ | ny (canyon) | нь |

- **Stress:** CAPS in `soundEn`, ´ in `soundRu`. Spanish stress is clear and important.
- **Vowels** are always pure and short: a, e, i, o, u = а, э, и, о, у. Never reduce them like
  Russian unstressed "о" → "а".

### Decisions made while building (Phase 9)

All readings come from one set of spelling rules, so the six variants stay consistent (the helper
lives outside the app; a native speaker should still check the cards). The rules:

- **Which variant does what:** 🇪🇸 θ and a harsh j [x]; all others s. 🧉 ll and y = ʃ "ш". 🌴 j = [h]
  (written х in Russian, h in English). 🌴 and 🇨🇱: s at the end of a syllable = [h] "х", and the k of
  x before it drops (extranjero → эх-тран-хэ́-ро). 🌴 only: -ado → -ao (cansado → кан-са́-о). 🏔 uses the
  Bogotá sound (yeísmo, like the Colombian voice); the Andean ll "ль" is mentioned in notes only.
  (Confirmed by the owner, December 2026: most Andean speakers, in Bogotá, Lima, Quito and on the
  coast, say ll like y; ʎ "ль" survives only in parts of the Bolivian and Peruvian highlands and in
  Paraguay, so "й" is the more useful reading for a learner.)
  Caribbean l for r is shown only on the comparison card (fixed readings), not on ordinary cards.
- **Russian:** e = э after hard consonants (дэ, тэ, сэ), but ле, че, ше, йе; ñ and i/u-glides use ь +
  я, е, о, ю (нья, ньо, бье́н, мьо́н, сью); ll/y + a, u = я, ю (я́-бэ, ю́-бья); l before a consonant or at
  the end = ль (эль, аль-ка́ль-дэ); n before b, p, m = м inside a word (там-бье́н). rr and a word-initial r
  = рр. Monosyllables get no stress mark.
- **English:** e = "e" before a consonant in the same syllable (el, KWEN-tah), otherwise "eh"
  (also before r: pehr-DOHN); b and v are both "b"; θ = th; j = kh (Spain) or h; ai = "eye" at the
  start of a word, "ai" after a consonant (bai-LAHR); an aspirated s is not written (GRAH-syah).
- **IPA:** syllables with dots, ˈ before the stressed syllable; b d g → β ð ɣ after a vowel or
  r/s/l (but d stays after l, also when that l is a Caribbean r: verdad 🌴 /belˈda/),
  also across words; n → m before b/p/m and ŋ before k/g/x.
- **Notes** (`{{word|reading|meaning}}`) use the Latin American seseo reading, unless the word belongs
  to one variant (then that variant's reading, e.g. {{zumo|θу́-мо|сок}}; {{el sheísmo|эль ше-и́с-мо|шеи́смо}}
  has "ш", the sound it names).
- **Voseo:** when a card's phrase uses the tú form, 🧉 gets its own `text` and readings with the vos form
  (¿Cómo te llamás?, ¿Cuántos años tenés?), not only a note.
- **Gender:** a variant whose word has another gender than the card needs its own `gender`
  (la parada, but el paradero in 🏔 and 🇨🇱).
- **Card data:** when the word is the same everywhere, the card has the shared `text` and the reading
  most variants share; `variants` holds only the readings that differ. When the word differs, every
  variant has its own `text` and reading. Every card had audio for all six variants (or its
  `onlyIn` variants) until Phase 10b, which moved Spanish to one standard voice (see
  `05b-spanish-audio.md`). Word-by-word lists (`breakdown`) are per variant where the reading differs.
- **Reading examples** have the shared reading plus the variants that sound different (audio: see
  `05b-spanish-audio.md`). Examples that exist in one variant only (Chilean "¿cómo estái?") carry only that
  variant's audio.
- **Numbers:** the Number practice builder makes every number in all six variants; money is per
  variant: 🇪🇸 euros and céntimos, decimal comma (dos euros con cincuenta, 2,50 €); 🇲🇽 🌴 pesos and
  centavos, decimal point ($2.50); 🏔 🧉 🇨🇱 whole pesos in thousands, no small coins ($2.500).

### Decisions made while building (Phase 11)

- **Food:** where the everyday word differs, the card has a `text` per variant and the
  🌎 Same thing, different words category (patata / papa, fresa / frutilla, melocotón / durazno,
  aguacate / palta, judías / frijoles / porotos, zumo / jugo, maíz / elote / choclo…). Doubts are
  noted where the choice for a variant is uncertain (Cuban words for 🌴, which word to show for 🏔,
  pepper names, steak doneness).
- **National dishes** are `onlyIn` their region, so they appear only when that variant is turned on:
  🇪🇸 paella, tortilla, gazpacho; 🇲🇽 tacos, mole, pozole, guacamole; 🌴 ropa vieja, tostones,
  mofongo; 🏔 ceviche, arepa (also 🌴), ajiaco, bandeja paisa; 🧉 asado (also 🇨🇱), dulce de leche,
  milanesa, chimichurri; 🇨🇱 pastel de choclo, empanada de pino, completo, cazuela. Drinks follow the
  same rule (mate 🧉, horchata 🇪🇸 🇲🇽).
- **Colors:** regional words as variant texts: celeste (light blue, 🧉 🇨🇱), morado / violeta,
  marrón / café / carmelita (🌴).

---

## 5. 🗣 Reading section

Spanish is **almost fully phonetic**, so this section is shorter than French. Reading cards
(master plan §4.3) show **per-variant audio for every example word**, using the selected variants.

### 1. Letters and combinations
ñ · ll · y · ch · rr vs r · h (always silent) · j · g (ga/go/gu vs ge/gi) · gu / gü (guerra vs
pingüino) · qu (que, qui) · c (ca/co/cu vs ce/ci) · z · b = v · x (México = Méjico, taxi,
Xochimilco)

### 2. Stress and accent marks
- The three stress rules (ending in a vowel / n / s → second-to-last syllable; otherwise the last syllable)
- The written accent (á é í ó ú) breaks the rule
- Accents that change meaning: si / sí, tu / tú, el / él, mas / más, que / qué
- Melody of questions: the voice rises at the end in yes/no questions (¿Está lejos?), but usually falls
  in questions with a question word (¿Dónde está?)

### 3. How the variants sound (a comparison deck)
One card per feature. Each card has the **same example words played in each variant**:
- **Distinción vs seseo:** "th" vs "s" (cerveza, gracias, zapato)
- **Yeísmo vs sheísmo:** ll/y as "y" vs "sh" (calle, yo, pollo, playa). Andean ll in some areas.
- **Aspirated or dropped s:** Caribbean, Chile, Andalusia ("¿cómo estás?" → "¿cómo ehtá?"); in
  Argentina and Uruguay it is the norm before a consonant
- **The j sound:** harsh Spain vs soft Latin America
- **Caribbean l/r and dropped d:** "puerta" → "puelta", "cansado" → "cansao"
- **Chilean speed and swallowed endings:** "¿cómo estái, po?"
- **Melody / intonation:** Rioplatense (Italian-like), Mexican (sing-song), Spain (flatter)

**Test mode:** shows an example word. **Quiz mode:** word → pick the pronunciation; and with
2+ variants selected, 🔊 → "which variant is this?"

---

## 6. Words: Spanish specifics

### Learn First sub-decks (with the variant differences marked)
1. **Politeness and basics:** hola, buenos días / buenas tardes / buenas noches, adiós, chao
   (common in Latin America), gracias, por favor, sí, no, and:
   - **"OK" differs a lot:** vale (🇪🇸), órale / sale / va (🇲🇽), dale (🧉, widespread), listo (🏔), ya (🇨🇱)…
   - **The forms of "excuse me":**
     - **perdón / perdona / perdone:** sorry, excuse me
     - **disculpe / disculpa:** to get attention or ask something
     - **con permiso:** to get past someone (very common in Latin America)
     - **lo siento:** a real apology
     - **¿mande?:** "pardon?" in 🇲🇽 (show the equivalents in the other variants, for example ¿cómo? / ¿perdón?)
   - **tú / usted / vos:** when to use which, by variant (vosotros vs ustedes for "you all")
   - **señor / señora / señorita**
2. **Signs:** abierto, cerrado, entrada, salida, empuje / **tire (🇪🇸) vs jale (🇲🇽 and much of
   Latin America)**, baños / servicios / aseos (🇪🇸), damas / caballeros, farmacia, caja,
   prohibido el paso, salida de emergencia, la parada / el paradero (🇨🇱 🏔), ofertas, ocupado / libre
3. **Directions:** a la izquierda, a la derecha, **todo recto (🇪🇸) vs derecho / todo derecho
   (Latin America)**, aquí / acá, allí / allá, cerca, lejos, arriba, abajo
4. **Question words and little words:** qué, dónde, cuándo, cuánto, quién, por qué, esto, eso, yo, tú / vos, y, pero, no
5. **Essential verbs and needs:** quiero, quisiera (polite), tengo, necesito, entiendo / no
   entiendo, hablo, pagar, puedo, plus el agua, el dinero / la plata (Latin America), la tarjeta,
   el efectivo, la cuenta. A cash machine is el cajero automático, or el cajero for short, in every variant.

### Numbers: rule cards
- 16–29 are one word (dieciséis, veintiuno, veintitrés). From 31 on, they use **y** (treinta y uno).
- **Floors:** in Spain, Mexico, Argentina and Uruguay the ground floor is la planta baja and el primer
  piso is the floor above it (Russian второй этаж). In Chile, Colombia, Ecuador and Peru el primer piso
  is the ground floor (первый этаж). Never translate a floor number without saying this.
- cien vs ciento; irregular hundreds (quinientos, setecientos, novecientos); mil, un millón
- **Decimal comma vs point:** 🇪🇸 🧉 🇨🇱 use 3,5. 🇲🇽 and parts of the Caribbean use 3.5.
- **Money:** euro (🇪🇸), peso (🇲🇽 🇦🇷 🇺🇾 🇨🇱 🇨🇴 🇨🇺…), sol (🇵🇪), boliviano, colón… and slang
  (lucas 🇨🇱, varos 🇲🇽, pavos 🇪🇸)

### Time: notes
- "Son las tres", "es la una"; "menos cuarto" (🇪🇸) vs "cuarto para las…" (🇲🇽 and others)
- Days and months are written in lowercase
- **ahorita** (🇲🇽: "right now" / "in a while", deliberately vague), "ahora mismo"
- 24-hour vs 12-hour habits; mealtimes and the siesta (🇪🇸)

### Grammar notes for `context`
- Gender and articles always shown
- **Verb forms per variant:** tú tienes / vos tenés / usted tiene; vosotros tenéis (🇪🇸 only)
- Preterite vs perfect: "hoy comí" (Latin America) vs "hoy he comido" (🇪🇸)
- ser vs estar notes where useful

### Extra categories (added to the shared category grid)
- 🌎 **Same thing, different words:** concept cards that show their variants (bus, car: coche /
  carro / auto, juice: zumo / jugo, cool: guay / chido / chévere / bacán / copado, computer:
  ordenador / computadora, phone: móvil / celular, apartment: piso / departamento / apartamento,
  avocado: aguacate / palta, beans: judías / frijoles / porotos, straw: pajita / popote / pitillo /
  bombilla…)
- ⚠️ **Careful: regional meanings.** These are innocent words in one country that are rude or
  odd in another (for example, coger is fine in Spain but vulgar in Mexico and Argentina). Keep
  the explanations short and tasteful; the aim is to avoid embarrassment.
- ⚠️ **False friends (RU / EN–ES):** embarazada (pregnant), constipado (has a cold), éxito
  (success), carpeta (folder), exquisito, molestar, librería…
- 🎭 **Culture:** a sub-deck for each variant: tapas, siesta, la Tomatina (🇪🇸); Día de Muertos,
  tacos (🇲🇽); mate, asado, tango (🧉); salsa, son (🌴); empanadas, once (🇨🇱); arepas, ceviche,
  Inti Raymi (🏔)…
- 🍽 **Food**, national dishes sub-deck: grouped by variant

Cards in the shared categories (food, body, home…) use the `variants` object only where a variant
differs. Many words are identical everywhere, apart from pronunciation.

---

## 7. Phrases: Spanish specifics

**Learn First examples:**
- Hola / Hello · Gracias / Thank you · No entiendo / I don't understand
- ¿Cuánto cuesta? / How much is it?
- La cuenta, por favor / The bill, please
- ¿Dónde está…? / Where is…?
- ¿Habla inglés / ruso? (vos: ¿Hablás…?) / Do you speak English / Russian?
- ¡Ayuda!, ¿Puedo pagar con tarjeta?, Más despacio, por favor, ¿Puede repetir?

**Extra phrase category: 🗣 Regional slang and expressions**, with a sub-deck per variant.
These are `onlyIn` cards, so they show only when their variant is selected. For example:
- 🇪🇸 ¡Qué guay!, tío / tía, ¡Vale!, flipar, mola
- 🇲🇽 ¿Qué onda? (also 🧉 and 🇨🇱), ¡Qué padre!, güey, no manches, chido
- 🌴 ¿Qué es lo que hay?, chévere, asere (🇨🇺), wepa (🇵🇷)
- 🏔 ¡Qué chévere!, parcero (🇨🇴), bacán (🇵🇪), ¿Qué más?
- 🧉 che, boludo (friendly vs insulting!), ¡Qué copado!, laburo, re-
- 🇨🇱 ¿cachái? (with the accent; "cachai" is a misspelling), po, bacán, al tiro, weón (friendly vs insulting!)

Mark the register carefully (friendly / rude / vulgar) in `context`.

---

## 8. Audio

**See `05b-spanish-audio.md`.** It replaces this section and covers the diagnosis of the
"all variants sound the same" problem, the single-voice start, voice testing, and the phased
rollout of variant audio.

---

## 9. Build steps for Spanish

- [x] The variant settings, the comparison card layout, the `variants` data format with
  fallback, the variant quiz types (also for reading examples; "Which variant is this?" is switched
  off until variant audio returns)
- [x] Reading section, including the variant comparison deck
- [x] Learn First words and phrases
- [x] Numbers and Time
- [ ] The "Same thing, different words" category and regional slang
- [ ] The remaining categories, a few at a time
