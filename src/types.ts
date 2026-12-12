// Shapes of the config and content files in data/. See docs/00-APP-PLAN.md §4 for the fields.

export type LangCode = 'ka' | 'pl' | 'fr' | 'es' | 'hy' | 'sv' | 'no' | 'da' | 'tr' | 'de' | 'pt' | 'nl' | 'en';
export type SectionId = 'letters' | 'reading' | 'words' | 'phrases';
export type Mode = 'learn' | 'test' | 'quiz';
export type Gender = 'm' | 'f' | 'n';

// ---------- Language config (data/<lang>/config.json) ----------

export interface SubdeckDef {
  id: string;
  name: string;
  icon?: string;
}

export interface CategoryDef {
  id: string;
  name: string;
  icon: string;
  pinned?: boolean;
  subdecks?: SubdeckDef[];
  /** A language's own new category: placed right after this category (otherwise at the end). */
  after?: string;
  /** The name of its "All" deck, when not just "All" (🙋 About me: "All about me"). */
  allName?: string;
}

/** English "General" / "Specialist" tiles: each opens a grid of decks, optionally under sub-headings. */
export interface DeckGroup {
  id: string;
  name: string;
  icon: string;
  subtitle?: string;
  headings: { title?: string; categories: string[] }[];
}

export interface SectionConfig {
  id: SectionId;
  name: string;
  icon: string;
  layout: 'standard' | 'letters' | 'reading' | 'english';
  learnFirst?: { title: string; subtitle: string; decks: SubdeckDef[] };
  /** Name of a list in data/_shared/categories.json to start from. */
  sharedCategories?: string;
  /** Language-specific categories. Same id as a shared one = replaces it; new id = added at the end. */
  categories?: CategoryDef[];
  groups?: DeckGroup[];
  wordOfTheDay?: boolean;
}

export interface Voices {
  female: string;
  male: string;
}

export interface VariantDef {
  code: string;
  name: string;
  flag: string;
  regions: string;
  /** Its own voice, if a text-to-speech service has one (Western Armenian has none). */
  voices?: Voices;
  /**
   * Only some cards have this variant's data yet (Western Armenian: letters and reading tips). It
   * appears only on cards that have it, and can't be the main variant.
   */
  partial?: boolean;
}

export interface LangConfig {
  code: LangCode;
  name: string;
  nativeName: string;
  flag: string;
  /** A characteristic letter, used as a decoration and as the Letters tab icon. */
  motif: string;
  /** Accent color for light and dark mode. */
  accent: { light: string; dark: string };
  /** Size multiplier for target-language text (Georgian needs it bigger). */
  textScale: number;
  cardKind: 'standard' | 'english';
  sections: SectionConfig[];
  /** Azure voices. Key "default", or accents for English (uk, us, au, ie…). */
  voices: Record<string, Voices>;
  /** English regions that aren't accents in Settings (ca, nz, za, scot…): their own voices, or the accent they borrow. */
  regionVoices?: Record<string, Voices | string>;
  /** Regions named on "Also said" variants (German: at, ch): a flag and a name for the small tag. */
  regions?: Record<string, { name: string; flag: string }>;
  variants?: VariantDef[];
  defaultVariants?: { show: string[]; main: string };
  /**
   * Languages with variants: the one variant that has audio for now (docs/05b-spanish-audio.md,
   * Phase A). Other variants play this recording where they say the same word, and their own 🔊
   * buttons appear only once their own files exist.
   */
  audioStandard?: string;
  /** Variants whose voice passed the voice test: they get their own files where they say a word differently. */
  audioVariants?: string[];
  /** Audio only: spellings the voice reads wrongly, sent differently (Armenian "և" → "եւ"). */
  audioReplace?: Record<string, string>;
  /**
   * false: Quiz mode isn't built for this language yet (all quiz work comes last, see the plan §10).
   * The Quiz button is greyed out and the Quiz shortcuts are hidden.
   */
  quiz?: boolean;
  /**
   * 🔗 Sister languages (§13): languages with the same group ("scandinavian") show each other's word
   * on cards that share a `concept`.
   */
  sisters?: string;
  /**
   * Special signs in the Russian / English readings (Danish ð and ˀ, Spanish θ, Georgian ' …) and what
   * each means, in Russian (a note: foreign words as {{word|reading|meaning}}). A card whose readings
   * use a sign shows it in a small "Signs in the readings" key.
   */
  readingSigns?: Record<string, string>;
  /** Verb tables (the 📖 Forms panel): persons, pronouns and tense names. Only languages with verb cards. */
  conjugation?: ConjugationConfig;
}

// ---------- Verbs: the 📖 Forms panel (docs/00-APP-PLAN.md §16) ----------

/** A word in a table label, with how to read it. */
export interface ReadWord {
  text: string;
  soundRu: string;
}

export interface ConjugationConfig {
  /** The table rows, in order: an id ("1sg") and its English and Russian label ("I" / "я"). */
  persons: { id: string; en: string; ru: string }[];
  /**
   * Pronoun sets, person id → pronoun. "default" is used unless a tense names another set
   * (Georgian "dat" for upside-down verbs: მას; "erg" for the past of most verbs: მან).
   */
  pronouns: Record<string, Record<string, ReadWord>>;
  /**
   * The forms already start with their pronoun (French "j'ai", "nous avons": the pronoun changes the
   * sound), so the table doesn't show the pronoun again; the row keeps its small "I · я" label.
   */
  pronounsInForms?: boolean;
  /**
   * Every tense the language can show, in order. The ones without `more` are the tabs; the ones
   * with `more` sit under "More tenses ▾". A tense appears only on verbs that have its forms.
   */
  tenses: { id: string; name: string; ru: string; more?: boolean }[];
  /** The small tag on a verb card ("regular", "upside-down"…): its label and a Russian explanation. */
  tags?: Record<string, { name: string; ru: string }>;
}

/** One cell of a verb table: "ვწერ · I write · я пишу". */
export interface VerbForm {
  text: string;
  soundEn: string;
  soundRu: string;
  ipa?: string;
  en: string;
  ru: string;
  /** What the recording says when it differs from `text` (Polish "robiłem / robiłam" is said "robiłem, robiłam"). */
  say?: string;
}

/** One tense of a verb: a form per person, an optional pronoun set, and one Russian line about the pattern. */
export interface VerbTense {
  forms: Record<string, VerbForm>;
  pronouns?: string;
  note?: string;
}

// ---------- Cards (data/<lang>/<section>/*.json, each file is an array of cards) ----------

/** One "Also said" variant of a phrase: "პარკი?" for "პარკი გინდათ?" (Do you need a bag?). */
export interface AlsoSaid {
  text: string;
  soundEn: string;
  soundRu: string;
  ipa?: string;
  /** In Russian, like `context` ("коротко, на кассе"). */
  note?: string;
  /** audio/<lang>/phrases/<card id>.also-1.mp3 */
  audio?: string;
  /** Said in one region only (German: "at" Austria, "ch" Switzerland): a key of the config's `regions`. Its audio uses that region's voice. */
  region?: string;
}

/** One sentence of a 📜 story card. */
export interface StorySentence {
  text: string;
  ipa: string;
  soundEn: string;
  soundRu: string;
  en: string;
  ru: string;
  breakdown?: TextWithMeaning[];
  audio?: string;
}

/** Audio is a path ("audio/ka/words/x.mp3") or, for Spanish, one path per variant. */
export type AudioRef = string | Record<string, string>;

export interface TextWithMeaning {
  text: string;
  /** How to read it (Russian sound-alike). Required for breakdown words and examples. */
  soundRu?: string;
  en: string;
  ru: string;
}

export interface WordFields {
  text: string;
  gender?: Gender;
  en: string;
  ru: string;
  ipa: string;
  soundEn: string;
  soundRu: string;
  context?: string;
  notes?: string;
  example?: TextWithMeaning;
  breakdown?: TextWithMeaning[];
  /** Swedish nouns: the en / ett form, the definite form and the plural (en bil · bilen · bilar). */
  forms?: TextWithMeaning[];
  /** Swedish pitch accent, where it matters: 2 = the two-peaked "melody" (marked ♪ in the readings). */
  accent?: 1 | 2;
  /** Danish stød (a short catch in the throat) that tells words apart; marked ˀ in the readings. */
  stod?: boolean;
  /**
   * 🔗 Sister languages: the same id on the cards that mean the same thing in sister languages
   * ("house" on Swedish hus, Norwegian hus and Danish hus). At most one card per language.
   */
  concept?: string;
}

interface CardCommon {
  id: string;
  categories: string[];
  verified: boolean;
  /** A doubt or question about this card's accuracy, for the native-speaker review. */
  doubt?: string;
  /** Made by the app (Number practice), not read from a data file: it can't be archived. */
  generated?: boolean;
}

export interface RawWordCard extends CardCommon, Partial<WordFields> {
  /**
   * "verb": the card shows the verbal noun, a tag and the 📖 Forms button.
   * "story": a 📜 story card, a short paragraph of `sentences` (plan §19).
   */
  type?: 'verb' | 'story';
  /** 🙋 About me cards: 1 "In one sentence", 2 "A bit more", 3 "The full story" (📜 story cards). */
  level?: 1 | 2 | 3;
  /**
   * 📜 Story cards: the paragraph, sentence by sentence. Each sentence has its own readings, meaning,
   * breakdown and audio (audio/<lang>/phrases/<card id>.s1.mp3…). The card's `text` is the sentences
   * joined, its `audio` the whole paragraph, and its `en` / `ru` the story's title.
   */
  sentences?: StorySentence[];
  /** Verbs: the dictionary form (Georgian has no infinitive: the verbal noun წერა "writing"). */
  noun?: ReadWord & { soundEn?: string; en: string; ru: string };
  /** Verbs: a key of the config's conjugation.tags ("regular", "irregular", "upside-down"). */
  verbTag?: string;
  /** Verbs: tense id (from the config) → its forms. Audio for a form: audio/<lang>/verbs/<card id>/<tense>-<person>.mp3 */
  tenses?: Record<string, VerbTense>;
  learnFirst?: { deck: string; order: number };
  audio?: AudioRef;
  /** A phrase you'll mostly HEAR (what a cashier or driver says to you): the card shows a 👂 tag. */
  heard?: boolean;
  /** Other ways people say the same thing (shorter, casual), shown under "Also said" with their own audio. */
  alsoSaid?: AlsoSaid[];
  /** Spanish: per-variant fields. Missing fields fall back to the shared ones above. */
  variants?: Record<string, Partial<WordFields>>;
  /** Spanish: the card exists only in these variants. */
  onlyIn?: string[];
}

export interface LetterExample extends TextWithMeaning {
  ipa?: string;
}

export interface RawLetterCard extends CardCommon {
  /**
   * Georgian: the Mkhedruli letter (Mtavruli, Asomtavruli and Nuskhuri are worked out from it).
   * Armenian: the small letter.
   */
  letter: string;
  /** Armenian: the capital letter (Ա for ա; Ու for ու; Եվ for և). */
  capital?: string;
  /** Armenian: the letter's value as a number in the old Armenian numerals (Ա = 1, Ժ = 10…). */
  value?: number;
  /** Languages with variants (Armenian Western): how the letter sounds there, when different. */
  variants?: Record<string, { ipa?: string; soundEn?: string; soundRu?: string; notes?: string }>;
  name: string;
  ipa: string;
  soundEn: string;
  soundRu: string;
  examples: LetterExample[];
  context?: string;
  /** Letters that beginners confuse with this one (used for plausible quiz answers). */
  lookalikes?: string[];
  /** True when serif fonts print this letter in a noticeably different shape (ტ, წ, ჯ). */
  printVariant?: boolean;
  /** Path to an SVG of the handwritten form (Phase 3). */
  handwritten?: string;
  audio?: string;
}

export interface ReadingExample extends TextWithMeaning {
  ipa: string;
  soundRu: string;
  audio?: AudioRef;
  /** Spanish: per-variant pronunciation. */
  variants?: Record<string, { ipa?: string; soundRu?: string }>;
}

export interface RawReadingCard extends CardCommon {
  /** The spelling taught, e.g. "cz", "rz / ż". Optional for general tip cards. */
  pattern?: string;
  title: string;
  ipa?: string;
  soundEn?: string;
  soundRu?: string;
  rule: string;
  examples: ReadingExample[];
  exceptions?: string[];
  audio?: AudioRef;
}

export interface RawEnglishCard extends CardCommon {
  text: string;
  pos: string;
  /** One IPA, or one per accent: { uk, us }, or the card's own region for regional phrases ({ au }, { ie }…). */
  ipa: string | Partial<Record<string, string>>;
  definition: string;
  ru: string;
  example?: string | string[];
  notes?: string;
  origin?: string;
  related?: string[];
  region?: string;
  diagram?: { deck: string; highlight: string };
  audio?: string;
}

/** Added by the loader to every card. */
interface Loaded {
  lang: LangCode;
  section: SectionId;
}

export type WordCard = RawWordCard & Loaded & { kind: 'word' };
export type LetterCard = RawLetterCard & Loaded & { kind: 'letter' };
export type ReadingCard = RawReadingCard & Loaded & { kind: 'reading' };
export type EnglishCard = RawEnglishCard & Loaded & { kind: 'english' };
export type Card = WordCard | LetterCard | ReadingCard | EnglishCard;
