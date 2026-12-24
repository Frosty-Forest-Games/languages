# 🇬🇧 English: Content Specification

> Read `00-APP-PLAN.md` first. This file covers only what is specific to English.

The owner is **fluent in English**. The English side is not for learning the language. It's
for **growing vocabulary**: rare, precise, specialist and unusual words, plus idioms, slang and
regional expressions whose meaning isn't obvious from the individual words.

**Sections:** 📖 Words · 💬 Phrases (no alphabet, no reading section, no Learn First)

---

## 1. The English card

| Field | Description |
|---|---|
| `text` | the word or phrase |
| `pos` | part of speech (noun, verb, adjective…) |
| `ipa` | IPA. Give both UK and US if they differ, for example `{ "uk": "…", "us": "…" }` |
| `definition` | a clear, short definition **in English** |
| `ru` | Russian translation or equivalent. For idioms, give the closest Russian idiom if there is one. |
| `example` | 1–2 natural example sentences |
| `notes` | **in English:** usage, register (formal / informal / slang / dated / literary), region (UK / US / AU…), connotation, things it's confused with |
| `origin` | optional fun etymology or origin story, kept short |
| `related` | optional synonyms / related words |
| `region` | optional tag: `uk`, `us`, `us-south`, `au`, `ie`, `scot`, `ca`, `nz`, `za` (check-data refuses others) |
| `diagram` | optional, specialist decks only (see §2) |
| `categories`, `audio`, `verified` | as in the master plan |

There are no sound-alikes; IPA plus audio is enough.

**Modes:**
- **Learn:** everything visible.
- **Test:** shows the word or phrase only. The user recalls the meaning, then taps Reveal.
- **Quiz:** definition → pick the word; word → pick the definition; and for decks with diagrams,
  a highlighted part → pick its name.

---

## 2. 📖 Words tab

```
┌─────────────────────────────┐
│ ✨ WORD OF THE DAY          │  ← optional small card, a different word each day
└─────────────────────────────┘
┌─────────────────────────────┐
│ 📚 ALL WORDS                │  ← every English word (shuffled at first)
└─────────────────────────────┘
 [🌐 General]   [🔬 Specialist]  ← two big tiles, each opens a grid of decks
```

### 🌐 General (broad vocabulary themes)

| Deck | Examples / contents |
|---|---|
| 🏷 **Things you didn't know had a name** | aglet, philtrum, petrichor, tittle, ferrule, lunula, glabella, purlicue |
| ✨ **Rare and beautiful words** | sonder, susurrus, halcyon, vellichor, apricity |
| 🏃 **Precise verbs** | saunter, trudge, amble, scurry, loiter, rummage, squint, glean |
| 🎨 **Rich adjectives** | ebullient, laconic, garish, ramshackle, pensive |
| 😶 **Emotions and states of mind** | wistful, chagrin, ennui, schadenfreude, smug |
| 🧑 **Character and personality** | obsequious, curmudgeon, gregarious, fastidious |
| 👤 **Describing appearance** | gaunt, wiry, dishevelled, ruddy, gangly |
| 🔊 **Sounds** | creak, rustle, clatter, thud, whir, squelch |
| 🚶 **Movement and ways of walking** | lope, shamble, mince, stride, waddle |
| 💡 **Light, color and texture** | glint, shimmer, iridescent, matte, mottled |
| 🗣 **Ways of speaking** | mumble, drawl, babble, retort, quip, mutter |
| 🧠 **Thinking and arguing** | fallacy, caveat, premise, tangential, moot |
| 🏞 **Landscape and nature** | knoll, gully, copse, estuary, moor, scree |
| 🍋 **Taste and food words** | tangy, umami, cloying, astringent, piquant |
| 🔀 **Commonly confused words** | affect/effect, discreet/discrete, flout/flaunt, imply/infer |
| 🎓 **Formal and academic** | albeit, ubiquitous, paradigm, juxtapose |
| 🗡 **Witty insults and compliments** | nincompoop, sycophant, raconteur, savant |

### 🔬 Specialist (highly specific vocabulary)

Each deck covers the **names of parts, tools and terms** for one object, topic or profession.
The deck grid is grouped under sub-headings:

**🔧 Objects**
Knife · Car · Bicycle · Shoe · Clothing parts (sewing) · Kitchen tools · Workshop tools · Furniture ·
Guitar · Clock and watch · Umbrella, lock, key and other everyday objects · Jewelry and gems · Book

**🫀 Body**
Detailed anatomy · Face and head · Hands and feet · Hair and beards · Bones · Organs

**🌿 Nature**
Trees and leaves · Flowers · Birds · Clouds and weather phenomena · Landforms and geology ·
Ocean and coast · Insects · Horses (anatomy and tack)

**🏛 Places and buildings**
House and construction · Architecture · Castle and medieval · Church and cathedral · Ship and
sailing · Railway · Airport and aircraft · Theatre

**💼 Professions and fields**
Law and courtroom · Medicine and hospital · Finance and money · Cooking techniques · Music
theory · Painting and art · Typography and printing · Photography and film · Computers and
networking · Military ranks · Plumbing and electrics · Sewing and textiles · Trades and job
titles (cooper, farrier, chandler…)

**Diagrams:** where it helps (knife, car, shoe, bicycle, body, castle, ship, guitar, flower,
tree…), the deck has a **simple SVG diagram**. Each card highlights its part on the diagram.
Claude Code draws these as clean line drawings. Quiz mode can use them ("which part is highlighted?").

For example, the Knife deck: blade, edge, point, tip, spine, belly, heel, choil, bolster, tang,
handle / scales, rivets, pommel, ricasso, fuller, guard, bevel.

---

## 3. 💬 Phrases tab

```
 📚 ALL WORDS
 CATEGORIES grid
```

| Category | Contents |
|---|---|
| 🎭 **Idioms** | "bite the bullet", "a red herring", "the elephant in the room". Each has its meaning, an example, and the origin where it's interesting. |
| 🔗 **Phrasal verbs** | the tricky ones whose meaning isn't obvious: put up with, come across, fob off, egg on, peter out |
| 💬 **Turns of phrase** | expressions that don't translate word by word: "I could do with…", "fair enough", "it's not my cup of tea", "you can say that again" |
| 🛹 **Slang** | modern and established informal slang, with the register clearly marked (and age/region if relevant) |
| 🗺 **Regional** | sub-decks: 🇬🇧 British · 🏴 Scottish · 🇮🇪 Irish · 🇺🇸 American · 🤠 US South · 🇨🇦 Canadian · 🇦🇺 Australian · 🇳🇿 New Zealand · 🇿🇦 South African. For example: "taking the mick", "bless your heart", "arvo", "how's the craic?", "eh?". Explain what each actually means; for example, "bless your heart" can be sarcastic. |
| 📜 **Proverbs and sayings** | "don't count your chickens…", "every cloud has a silver lining" |
| 👔 **Formal and business** | "circle back", "touch base", "per my last email" (and what it really means) |
| 🙊 **Euphemisms and understatement** | "not the sharpest tool in the shed", "with all due respect", "quite good" (British understatement) |
| 🎩 **Old-fashioned and literary** | phrases from books and older speech: "by Jove", "in a trice", "hither and thither" |
| 🔄 **UK vs US words** | lift / elevator, flat / apartment, pants / trousers. These are cards with both versions. |

For audio, regional phrases use a voice with the matching accent where available (UK, US, AU, IE, etc.).

---

## 4. Example data

```json
{
  "id": "tang",
  "text": "tang",
  "pos": "noun",
  "ipa": { "uk": "/tæŋ/", "us": "/tæŋ/" },
  "definition": "The part of a knife blade that extends down into the handle.",
  "ru": "хвостовик (клинка)",
  "example": "A full-tang knife is stronger because the metal runs the whole length of the handle.",
  "notes": "'Full tang' vs 'partial tang' is a common quality point in knife reviews. Also means a sharp, strong taste ('a tang of lemon'), which is a different meaning.",
  "related": ["bolster", "scales", "pommel"],
  "categories": ["specialist-knife"],
  "diagram": { "deck": "knife", "highlight": "tang" },
  "audio": "audio/en/words/tang.mp3",
  "verified": false
}
```

```json
{
  "id": "bless-your-heart",
  "text": "bless your heart",
  "pos": "phrase",
  "ipa": { "us": "/ˈblɛs jɚ ˈhɑɹt/" },
  "definition": "Literally a kind expression of sympathy, but often used sarcastically to mean 'you poor fool' or to soften criticism.",
  "ru": "«ну ты даёшь», «бедняжка» (часто с сарказмом)",
  "example": "You drove all the way there without checking if it was open? Well, bless your heart.",
  "notes": "Typical of the American South. Tone decides the meaning: sincere from a grandmother, cutting in gossip.",
  "region": "us-south",
  "categories": ["regional"],
  "audio": "audio/en/phrases/bless-your-heart.mp3",
  "verified": false
}
```

---

## 5. Decisions made while building (Phase 10)

- **Files:** one file per deck, `data/en/words/<deck>.json` and `data/en/phrases/<deck>.json`
  (a card can still sit in more decks through `categories`: saunter is in Precise verbs and Movement).
- **IPA conventions:** slashes, primary stress `ˈ`, secondary `ˌ`. UK: `əʊ`, `ɒ`, `ɑː`, `ɜː`, no
  final r. US: `oʊ`, `ɑː`, `ɜːr`, `ər`. `ɛ` for the vowel in "bed" in both. Phrases are written as
  whole phrases with word stress. `{ "uk", "us" }` always (the US one is hidden when it's the same).
  Regional phrases carry only their region's IPA, `{ "au": "…" }`, and the card shows it as AU,
  IE, SCOT and so on.
- **Commonly confused** and **UK vs US** cards hold both words in one card: `"text": "affect /
  effect"`, examples as a list (one per word), `say` reads both ("affect, effect"). On UK vs US cards
  the UK IPA is the British word and the US IPA is the American word.
- **Diagrams:** `data/en/diagrams/knife.svg` (see the plan, §11). Its parts: blade, edge, point, tip,
  spine, belly, heel, choil, bolster, tang, handle (the Scales card), rivets, pommel, ricasso, fuller,
  guard, bevel. Drawings are simple line art, point to the right, about 400 × 76.
- **Usage notes:** don't write "almost always in…", "usually in…" or "only in…" about a set phrase without data
  (for example Google Books Ngram: the phrase against all uses of the word). Without it, write "often" or "also".
- **Audio:** every non-regional card in UK (main file), US, AU and IE voices, female and male.
  Regional cards in their region's voice only (Scottish uses the UK voice, US South the US voice;
  the dreich card notes this).
- **Doubts** go in a `doubt` field, as in the other languages (purlicue, susurrus, sonder, choil,
  dreich).
- **Phase 11 phrase decks:** Slang (marked UK / US / Gen Z in `notes`), Proverbs (with the Russian
  equivalent proverb in `ru` where one exists), Euphemisms (including British understatement:
  "quite good", "I'll bear it in mind") and Old-fashioned (archaic and jokey words: ere, forsooth,
  toodle-pip).
