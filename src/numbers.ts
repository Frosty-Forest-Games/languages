// Number practice: builds random numbers (and prices) from a language's number pieces
// (data/<lang>/number-parts.json) and turns them into cards. The words are data; only the
// grammar of putting them together lives here, one builder per counting system.
import type { LangCode, TextWithMeaning, WordCard } from './types';
import { seededRandom } from './random.ts'; // .ts: also run by scripts/check-data.ts under plain Node

export const PRACTICE_DECK = 'numbers-practice';

/**
 * A practice sub-deck: "numbers-practice" (everyday numbers and prices), or "numbers-practice-50-99"
 * for a range only (Danish: the tens that count in twenties). Returns the range, or null for the plain deck.
 */
export function practiceRange(deckId: string): [number, number] | null | undefined {
  if (deckId === PRACTICE_DECK) return null;
  const m = deckId.match(/^numbers-practice-(\d+)-(\d+)$/);
  return m ? [Number(m[1]), Number(m[2])] : undefined;
}

export const isPracticeDeck = (deckId: string) => practiceRange(deckId) !== undefined;

export interface NumberPiece {
  text: string;
  ipa: string;
  soundEn: string;
  /**
   * Georgian: without stress marks; the app puts the stress on the first syllable of each word.
   * Polish: with the stress already marked, exactly as on the number cards.
   */
  soundRu: string;
  /** What the piece means, for the word-by-word list. */
  ru: string;
  /** English label in the word-by-word list (money words; numbers use their value). */
  en?: string;
}

export interface GeorgianParts {
  system: 'georgian';
  units: NumberPiece[];
  twenties: Record<string, { full: NumberPiece; joined: NumberPiece }>;
  hundreds: Record<string, { full: NumberPiece; short: NumberPiece }>;
  thousand: { full: NumberPiece; short: NumberPiece };
  money: { sign: string; major: NumberPiece; minor: NumberPiece; and: NumberPiece };
}

/** A Polish noun after a number: 1 → one, 2–4 (but not 12–14) → few, everything else → many. */
export interface PluralForms {
  one: NumberPiece;
  few: NumberPiece;
  many: NumberPiece;
}

export interface PolishParts {
  system: 'polish';
  units: NumberPiece[];
  tens: Record<string, NumberPiece>;
  hundreds: Record<string, NumberPiece>;
  thousand: PluralForms;
  money: { sign: string; decimal: string; major: PluralForms; minor: PluralForms };
}

/** How a French number word sounds in one position. */
export interface NumberSound {
  ipa: string;
  soundEn: string;
  soundRu: string;
  /** Portuguese: this variant spells the piece differently (dezasseis in Portugal, dezesseis in Brazil). */
  text?: string;
}

export interface FrenchPiece extends NumberPiece {
  /** Before a consonant the last sound goes quiet: six → si, dix → di, huit → hui (six cents, dix mille). */
  beforeConsonant?: NumberSound;
  /** The liaison sound before a vowel: deux euros → dø-zø-ʁo, vingt et un → vɛ̃-te œ̃. */
  link?: NumberSound;
  /** Starts with a vowel that takes liaison (et, euros). Number words never do: cent un, cent huit. */
  vowel?: boolean;
}

export interface FrenchParts {
  system: 'french';
  /** 0 to 19 (dix-sept, dix-huit, dix-neuf are single pieces). */
  units: FrenchPiece[];
  /** 20, 30, 40, 50, 60 said on their own or before "et". */
  tens: Record<string, FrenchPiece>;
  /** vingt in 22–29, where its t is said (vingt-deux). */
  vingtJoined: FrenchPiece;
  /** 80 at the end of a number (quatre-vingts), and in 81–99 or before mille (quatre-vingt). */
  quatreVingts: FrenchPiece;
  quatreVingt: FrenchPiece;
  and: FrenchPiece;
  /** cent; cents when multiplied and at the end (deux cents, but deux cent un, deux cent mille). */
  hundred: FrenchPiece;
  hundreds: FrenchPiece;
  thousand: FrenchPiece;
  money: { sign: string; decimal: string; major: { one: FrenchPiece; many: FrenchPiece }; minor: { one: FrenchPiece; many: FrenchPiece } };
}

/** A Spanish number word: the same spelling everywhere, a different sound in each regional variant. */
export interface SpanishPiece {
  text: string;
  ru: string;
  en?: string;
  /** How it sounds in each variant (es, mx, car, and, rio, cl), stress marked, as on the cards. */
  sounds: Record<string, NumberSound>;
}

/** How prices are written and said in one variant. */
export interface SpanishMoney {
  /** "€" after the amount (2,50 €) or "$" before it ($2.50). */
  sign: string;
  signBefore?: boolean;
  /** Decimal mark: "," (3,5) or "." (3.5). */
  decimal: string;
  /** Thousands mark in a price: "." ($2.500) or "," ($2,500). */
  group: string;
  major: { one: SpanishPiece; many: SpanishPiece };
  /** The small coins, when the country still uses them. */
  minor?: { one: SpanishPiece; many: SpanishPiece };
  /** "con" between the two: dos euros con cincuenta. */
  and?: SpanishPiece;
  /** Say the small-coin word after a whole amount too: dos pesos con cincuenta centavos (but dos euros con cincuenta). */
  minorAfterMajor?: boolean;
  /**
   * Where small coins aren't used and prices run into thousands (Colombia, Argentina, Chile), a
   * practice price of 2,50 becomes $2.500: major × scale + minor × scale / 100.
   */
  scale?: number;
}

export interface SpanishParts {
  system: 'spanish';
  /** 0 to 29: up to veintinueve every number is one word. */
  units: SpanishPiece[];
  /** 1 and 21 before a noun or "mil": un, veintiún (un euro, veintiún mil). */
  un: SpanishPiece;
  veintiun: SpanishPiece;
  /** 30, 40… 90. */
  tens: Record<string, SpanishPiece>;
  /** "y" between tens and units from 31 on: treinta y uno. */
  and: SpanishPiece;
  /** cien: exactly 100 (and cien mil). */
  hundred: SpanishPiece;
  /** 100 = ciento (in 101–199), 200 doscientos … 900 novecientos. */
  hundreds: Record<string, SpanishPiece>;
  thousand: SpanishPiece;
  /** Money per variant. */
  money: Record<string, SpanishMoney>;
}

/**
 * An Armenian number word. Sounds have no stress marks; syllables are split with "-" ("." in the
 * IPA), so the app can join the words and put the stress on the last syllable of each word.
 */
export interface ArmenianPiece extends NumberPiece {
  /** How a unit sounds glued after a ten (քսան|երկու): երկու and երեք lose their "y" inside a word. */
  joined?: NumberSound;
}

export interface ArmenianParts {
  system: 'armenian';
  /** 0 to 19 (11–19 are whole words: տասնմեկ…). */
  units: ArmenianPiece[];
  /** 20, 30 … 90; a unit is glued on as one word (քսանհինգ). */
  tens: Record<string, ArmenianPiece>;
  /** հարյուր: 100 alone, 200 = երկու հարյուր. */
  hundred: ArmenianPiece;
  /** հազար: 1000 alone, 2000 = երկու հազար. */
  thousand: ArmenianPiece;
  /** Whole drams only; the noun stays singular (հինգ դրամ). */
  money: { sign: string; major: ArmenianPiece };
}

/** Swedish: every piece has its stress marked; a number under a million is written as one word. */
export interface SwedishParts {
  system: 'swedish';
  /** 0 to 19. */
  units: NumberPiece[];
  /** 20, 30 … 90. */
  tens: Record<string, NumberPiece>;
  /** hundra: 100 alone (no "ett"), 200 = tvåhundra. */
  hundred: NumberPiece;
  /** tusen: 1000 alone, 2000 = tvåtusen. */
  thousand: NumberPiece;
  /** 2,50 kr = två kronor och femtio öre (1 krona). */
  money: {
    sign: string;
    decimal: string;
    major: { one: NumberPiece; many: NumberPiece };
    /** "en" (not "ett") before krona, which is an en-word: en krona. */
    oneMajor: NumberPiece;
    minor: NumberPiece;
    and: NumberPiece;
  };
}

/**
 * Norwegian and Danish: a number under 100 is one word (Norwegian tjuefem, tens first; Danish
 * femogtyve, units first with "og"); hundreds and thousands are separate words, with "og" before
 * the last part under 100 (hundre og tjue, to tusen og fem). Pieces carry their own stress marks.
 */
export interface NordicParts {
  system: 'nordic';
  /** Danish: the unit comes first, joined by "og" (5 + og + 20 = femogtyve). */
  unitsFirst?: boolean;
  /** 0 to 19. */
  units: NumberPiece[];
  /** 20, 30 … 90. */
  tens: Record<string, NumberPiece>;
  /** hundre / hundrede: 100 alone, 200 = to hundre. */
  hundred: NumberPiece;
  /** tusen / tusind: 1000 alone, 2000 = to tusen. */
  thousand: NumberPiece;
  /** og: before the last part (hundre og fem), and inside Danish 21–99. */
  and: NumberPiece;
  /** 2,50 kr = to kroner og femti øre (1 = én krone). */
  money: {
    sign: string;
    decimal: string;
    major: { one: NumberPiece; many: NumberPiece };
    /** The word for 1 before krone (a common-gender word): en / én. */
    oneMajor: NumberPiece;
    minor: NumberPiece;
  };
}

/**
 * Turkish: every part is a separate word, tens before units (yirmi beş); 100 and 1000 take no
 * "bir" (yüz, bin), 200 = iki yüz. Pieces carry their own stress marks.
 */
export interface TurkishParts {
  system: 'turkish';
  /** 0 to 9. */
  units: NumberPiece[];
  /** 10, 20 … 90. */
  tens: Record<string, NumberPiece>;
  /** yüz: 100 alone, 200 = iki yüz. */
  hundred: NumberPiece;
  /** bin: 1000 alone, 2000 = iki bin. */
  thousand: NumberPiece;
  /** 2,50 ₺ = iki lira elli kuruş; the noun stays singular after a number. */
  money: { sign: string; decimal: string; major: NumberPiece; minor: NumberPiece };
}

/**
 * German: a number under a million is one word; the unit comes before the ten, joined by "und"
 * (einundzwanzig); eins becomes ein inside a number (einundzwanzig, einhundert) but stays eins at
 * the end (hunderteins). Pieces carry their own stress marks.
 */
export interface GermanParts {
  system: 'german';
  /** 0 to 19. */
  units: NumberPiece[];
  /** ein: 1 inside a number. */
  one: NumberPiece;
  /** 20, 30 … 90. */
  tens: Record<string, NumberPiece>;
  /** und: between the unit and the ten. */
  and: NumberPiece;
  /** hundert: 100 alone, 200 = zweihundert. */
  hundred: NumberPiece;
  /** tausend: 1000 alone, 2000 = zweitausend. */
  thousand: NumberPiece;
  /** 2,50 € = zwei Euro fünfzig; under one euro: fünfzig Cent. Euro and Cent don't take a plural. */
  money: { sign: string; decimal: string; major: NumberPiece; minor: NumberPiece };
}

/**
 * Dutch: like German, the unit comes before the ten (eenentwintig) and a number under a thousand is
 * one word; "en" is written "ën" after a unit ending in e (tweeëntwintig, drieëntwintig), and a
 * space follows "duizend" (tweeduizend vijfentwintig). 1 alone is written "één", inside a number "een".
 */
export interface DutchParts {
  system: 'dutch';
  /** 0 to 19 (1 = één, said alone). */
  units: NumberPiece[];
  /** een: 1 inside a number (eenentwintig, honderdeen). */
  one: NumberPiece;
  /** 20, 30 … 90. */
  tens: Record<string, NumberPiece>;
  /** en: between the unit and the ten. */
  and: NumberPiece;
  /** ën: the same "en" after a unit ending in e (twee, drie). */
  andAfterE: NumberPiece;
  /** 2 to 6 and 8 before honderd, where they are stressed: TWEE-honderd (zeven and negen always carry their stress). */
  beforeHundred: Record<string, NumberPiece>;
  /** honderd: 100 alone and in 101 to 199. */
  hundred: NumberPiece;
  /** honderd after 2 to 9, with the weaker stress: 200 = TWEE-honderd. */
  hundredAfterUnit: NumberPiece;
  /** duizend: 1000 alone, 2000 = tweeduizend; a space after it. */
  thousand: NumberPiece;
  /** € 2,50 = twee euro vijftig; under one euro: vijftig cent. Euro and cent don't take a plural. */
  money: { sign: string; signBefore?: boolean; decimal: string; major: NumberPiece; minor: NumberPiece };
}

/**
 * Portuguese: separate words joined by "e" (vinte e um, cento e três, mil e quinhentos). Every piece
 * has its sound in each variant (br, pt), and its own spelling where they differ (16, 17, 19).
 */
export interface PortugueseParts {
  system: 'portuguese';
  /** 0 to 19, the masculine forms (um, dois) used for counting. */
  units: SpanishPiece[];
  /** 20, 30… 90. */
  tens: Record<string, SpanishPiece>;
  /** "e" between the parts. */
  and: SpanishPiece;
  /** cem: exactly 100. */
  hundred: SpanishPiece;
  /** 100 = cento (in 101–199), 200 duzentos … 900 novecentos. */
  hundreds: Record<string, SpanishPiece>;
  thousand: SpanishPiece;
  /** Money per variant: reais and centavos in Brazil, euros and cêntimos in Portugal. */
  money: Record<string, PortugueseMoney>;
}

export interface PortugueseMoney {
  /** "R$ " before the amount (R$ 2,50) or "€" after it (2,50 €). */
  sign: string;
  signBefore?: boolean;
  decimal: string;
  group: string;
  major: { one: SpanishPiece; many: SpanishPiece };
  minor: { one: SpanishPiece; many: SpanishPiece };
}

export type NumberParts = GeorgianParts | PolishParts | FrenchParts | SpanishParts | ArmenianParts | SwedishParts | NordicParts | TurkishParts | GermanParts | PortugueseParts | DutchParts;

/** One piece of a built number, as it is said, with what it stands for. */
interface Part {
  piece: NumberPiece;
  /** "37", "20 +", "× 1000"… */
  label: string;
  /** Written together with the next piece, as one word (ოცდა + ჩვიდმეტი). */
  glued?: boolean;
}

export interface BuiltNumber {
  text: string;
  ipa: string;
  soundEn: string;
  soundRu: string;
  breakdown: TextWithMeaning[];
  /** Spanish: the same number in each regional variant (prices also differ in wording). */
  variants?: Record<string, VariantNumber>;
}

export interface VariantNumber {
  text: string;
  ipa: string;
  soundEn: string;
  soundRu: string;
  breakdown: TextWithMeaning[];
  /** How the amount is written there (prices only): 2,50 € or $2.50. */
  label?: string;
}

// ---------- Georgian: counting in twenties ----------

function georgian(n: number, p: GeorgianParts): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  if (n < 20) return [{ piece: p.units[n], label: String(n) }];
  if (n < 100) {
    const t = Math.floor(n / 20) * 20;
    const r = n % 20;
    const tw = p.twenties[t];
    return r === 0 ? [{ piece: tw.full, label: String(t) }] : [{ piece: tw.joined, label: `${t} +`, glued: true }, { piece: p.units[r], label: String(r) }];
  }
  if (n < 1000) {
    const hd = Math.floor(n / 100) * 100;
    const r = n % 100;
    const hp = p.hundreds[hd];
    return r === 0 ? [{ piece: hp.full, label: String(hd) }] : [{ piece: hp.short, label: String(hd) }, ...georgian(r, p)];
  }
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  const th = r === 0 ? p.thousand.full : p.thousand.short;
  const head: Part[] = k === 1 ? [{ piece: th, label: '1000' }] : [...georgian(k, p), { piece: th, label: '× 1000' }];
  return r === 0 ? head : [...head, ...georgian(r, p)];
}

// ---------- Polish: every number word is separate; the noun after it changes ----------

/** Which form a noun takes after n: 1 złoty, 2 złote, 5 złotych, 12 złotych, 22 złote. */
export function pluralForm(n: number): keyof PluralForms {
  if (n === 1) return 'one';
  const last = n % 10;
  const lastTwo = n % 100;
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? 'few' : 'many';
}

function polish(n: number, p: PolishParts): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  if (n < 20) return [{ piece: p.units[n], label: String(n) }];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    return [{ piece: p.tens[t], label: String(t) }, ...(r ? polish(r, p) : [])];
  }
  if (n < 1000) {
    const hd = Math.floor(n / 100) * 100;
    const r = n % 100;
    return [{ piece: p.hundreds[hd], label: String(hd) }, ...(r ? polish(r, p) : [])];
  }
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  // 1000 is just "tysiąc"; otherwise the number of thousands, then tysiąc / tysiące / tysięcy.
  const th = p.thousand[pluralForm(k)];
  const head: Part[] = k === 1 ? [{ piece: th, label: '1000' }] : [...polish(k, p), { piece: th, label: th.en ?? '× 1000' }];
  return r ? [...head, ...polish(r, p)] : head;
}

// ---------- Armenian: decimal; tens and units are one word ----------

function armenian(n: number, p: ArmenianParts): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  if (n < 20) return [{ piece: p.units[n], label: String(n) }];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    const ten: Part = { piece: p.tens[t], label: String(t) };
    if (!r) return [ten];
    const u = p.units[r];
    return [{ ...ten, label: `${t} +`, glued: true }, { piece: u.joined ? { ...u, ...u.joined } : u, label: String(r) }];
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const r = n % 100;
    const head: Part[] = h === 1 ? [{ piece: p.hundred, label: '100' }] : [...armenian(h, p), { piece: p.hundred, label: '× 100' }];
    return r ? [...head, ...armenian(r, p)] : head;
  }
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  const head: Part[] = k === 1 ? [{ piece: p.thousand, label: '1000' }] : [...armenian(k, p), { piece: p.thousand, label: '× 1000' }];
  return r ? [...head, ...armenian(r, p)] : head;
}

const HY_VOWEL = /[аэиоуыеёюяaeiouɑɛɔəɐ]/i;

/** Glues two syllable chains into one word; a final consonant moves on to a vowel that follows (քսան|ութ → kʰə.sɑ.nutʰ). */
function glue(a: string, b: string, sep: string): string {
  const last = a.slice(-1);
  if (HY_VOWEL.test(b[0]) && /\p{L}/u.test(last) && !HY_VOWEL.test(last) && last !== 'ʰ') return a.slice(0, -1) + sep + last + b;
  return a + sep + b;
}

/**
 * Armenian stress: the last syllable of each word, unless its vowel is the schwa (ը); then the one
 * before. The same syllable is marked in all three readings.
 */
function stressArmenian(ipa: string, en: string, ru: string): { ipa: string; en: string; ru: string } {
  const iw = ipa.split(' '), ew = en.split(' '), rw = ru.split(' ');
  iw.forEach((w, k) => {
    const is = w.split('.'), es = ew[k].split('-'), rs = rw[k].split('-');
    if (is.length < 2) return;
    let st = is.length - 1;
    if (is[st].includes('ə')) st -= 1;
    is[st] = `ˈ${is[st]}`;
    es[st] = es[st].toUpperCase();
    rs[st] = rs[st].replace(/[аэиоуыеёюя]/, (v) => `${v}\u0301`);
    iw[k] = is.join('.').replace('.ˈ', 'ˈ');
    ew[k] = es.join('-');
    rw[k] = rs.join('-');
  });
  return { ipa: iw.join(' '), en: ew.join(' '), ru: rw.join(' ') };
}

function assembleArmenian(parts: Part[]): BuiltNumber {
  let text = '', ipa = '', en = '', ru = '';
  parts.forEach((part, i) => {
    const glued = i > 0 && parts[i - 1].glued;
    const p = part.piece;
    if (i === 0) { text = p.text; ipa = p.ipa; en = p.soundEn; ru = p.soundRu; return; }
    text += (glued ? '' : ' ') + p.text;
    ipa = glued ? glue(ipa, p.ipa, '.') : `${ipa} ${p.ipa}`;
    en = glued ? glue(en, p.soundEn, '-') : `${en} ${p.soundEn}`;
    ru = glued ? glue(ru, p.soundRu, '-') : `${ru} ${p.soundRu}`;
  });
  const s = stressArmenian(ipa, en, ru);
  return {
    text,
    ipa: `/${s.ipa}/`,
    soundEn: s.en,
    soundRu: s.ru,
    breakdown: parts.map((part) => ({ text: part.piece.text, soundRu: stressArmenian(part.piece.ipa, part.piece.soundEn, part.piece.soundRu).ru, en: part.label, ru: part.piece.ru })),
  };
}

// ---------- Swedish: tens before units, all in one word ----------

function swedishPieces(n: number, p: SwedishParts): Part[] {
  if (n < 20) return [{ piece: p.units[n], label: String(n) }];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    return [{ piece: p.tens[t], label: String(t) }, ...(r ? swedishPieces(r, p) : [])];
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const r = n % 100;
    const head: Part[] = h === 1 ? [{ piece: p.hundred, label: '100' }] : [...swedishPieces(h, p), { piece: p.hundred, label: '× 100' }];
    return r ? [...head, ...swedishPieces(r, p)] : head;
  }
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  const head: Part[] = k === 1 ? [{ piece: p.thousand, label: '1000' }] : [...swedishPieces(k, p), { piece: p.thousand, label: '× 1000' }];
  return r ? [...head, ...swedishPieces(r, p)] : head;
}

/** One written word: every piece glued to the next (tjugo|fem → tjugofem). */
function swedish(n: number, p: SwedishParts): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  const parts = swedishPieces(n, p);
  return parts.map((part, i) => ({ ...part, glued: i < parts.length - 1 }));
}

// ---------- Norwegian and Danish ----------

/** 0–99 as one word: tjue|fem (Norwegian), fem|og|tyve (Danish). */
function nordicSmall(n: number, p: NordicParts): Part[] {
  if (n < 20) return [{ piece: p.units[n], label: String(n) }];
  const t = Math.floor(n / 10) * 10;
  const r = n % 10;
  const tens: Part = { piece: p.tens[t], label: String(t) };
  if (!r) return [tens];
  const unit: Part = { piece: p.units[r], label: String(r) };
  const list = p.unitsFirst ? [unit, { piece: p.and, label: '+' }, tens] : [tens, unit];
  return list.map((part, i) => ({ ...part, glued: i < list.length - 1 }));
}

/** "og" and the last part under 100, when something big came before it. */
function nordicRest(r: number, p: NordicParts): Part[] {
  if (!r) return [];
  if (r < 100) return [{ piece: p.and, label: p.and.en ?? '+' }, ...nordicSmall(r, p)];
  return nordic(r, p);
}

function nordic(n: number, p: NordicParts): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  if (n < 100) return nordicSmall(n, p);
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const head: Part[] = h === 1 ? [{ piece: p.hundred, label: '100' }] : [...nordicSmall(h, p), { piece: p.hundred, label: '× 100' }];
    return [...head, ...nordicRest(n % 100, p)];
  }
  const k = Math.floor(n / 1000);
  const head: Part[] = k === 1 ? [{ piece: p.thousand, label: '1000' }] : [...nordic(k, p), { piece: p.thousand, label: '× 1000' }];
  return [...head, ...nordicRest(n % 1000, p)];
}

// ---------- Turkish: separate words, no "bir" before yüz and bin ----------

function turkish(n: number, p: TurkishParts): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  if (n < 10) return [{ piece: p.units[n], label: String(n) }];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    return [{ piece: p.tens[t], label: String(t) }, ...(r ? [{ piece: p.units[r], label: String(r) }] : [])];
  }
  const rest = (r: number) => (r ? turkish(r, p) : []);
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const head: Part[] = h === 1 ? [{ piece: p.hundred, label: '100' }] : [...turkish(h, p), { piece: p.hundred, label: '× 100' }];
    return [...head, ...rest(n % 100)];
  }
  const k = Math.floor(n / 1000);
  const head: Part[] = k === 1 ? [{ piece: p.thousand, label: '1000' }] : [...turkish(k, p), { piece: p.thousand, label: '× 1000' }];
  return [...head, ...rest(n % 1000)];
}

// ---------- German: units before tens, all in one word ----------

/** `last`: the number ends here, so 1 is "eins"; inside a number (before und, hundert, tausend) it's "ein". */
function germanPieces(n: number, p: GermanParts, last: boolean): Part[] {
  const one = (): Part => ({ piece: last ? p.units[1] : p.one, label: '1' });
  if (n === 1) return [one()];
  if (n < 20) return [{ piece: p.units[n], label: String(n) }];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    const tens: Part = { piece: p.tens[t], label: String(t) };
    if (!r) return [tens];
    return [r === 1 ? { piece: p.one, label: '1' } : { piece: p.units[r], label: String(r) }, { piece: p.and, label: '+' }, tens];
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const r = n % 100;
    const head: Part[] = [...(h === 1 ? [] : germanPieces(h, p, false)), { piece: p.hundred, label: h === 1 ? '100' : '× 100' }];
    return r ? [...head, ...germanPieces(r, p, last)] : head;
  }
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  const head: Part[] = [...(k === 1 ? [] : germanPieces(k, p, false)), { piece: p.thousand, label: k === 1 ? '1000' : '× 1000' }];
  // 1100: tausendeinhundert ("ein" before hundert after a thousand).
  const rest = r >= 100 && r < 200 ? [{ piece: p.one, label: '1' }, ...germanPieces(r, p, last).map((x, i) => (i === 0 ? { ...x, label: '× 100' } : x))] : r ? germanPieces(r, p, last) : [];
  return [...head, ...rest];
}

/** One written word: every piece glued to the next (ein|und|zwanzig → einundzwanzig). */
function german(n: number, p: GermanParts, last = true): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  const parts = germanPieces(n, p, last);
  return parts.map((part, i) => ({ ...part, glued: i < parts.length - 1 }));
}

// ---------- Dutch: units before tens; one word below a thousand, a space after duizend ----------

function dutchBelow1000(n: number, p: DutchParts): Part[] {
  if (n === 1) return [{ piece: p.one, label: '1' }];
  if (n < 20) return [{ piece: p.units[n], label: String(n) }];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    const tens: Part = { piece: p.tens[t], label: String(t) };
    if (!r) return [tens];
    const unit: Part = r === 1 ? { piece: p.one, label: '1' } : { piece: p.units[r], label: String(r) };
    const and = unit.piece.text.endsWith('e') ? p.andAfterE : p.and;
    return [unit, { piece: and, label: '+' }, tens];
  }
  const h = Math.floor(n / 100);
  const r = n % 100;
  const head: Part[] = h === 1
    ? [{ piece: p.hundred, label: '100' }]
    : [{ piece: p.beforeHundred[h] ?? p.units[h], label: String(h) }, { piece: p.hundredAfterUnit, label: '× 100' }];
  return r ? [...head, ...dutchBelow1000(r, p)] : head;
}

/** Each group glued into one word (twee|ën|twintig); a space after duizend. */
function dutch(n: number, p: DutchParts): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  if (n === 1) return [{ piece: p.units[1], label: '1' }];
  if (n === 0) return [{ piece: p.units[0], label: '0' }];
  const glue = (parts: Part[]) => parts.map((part, i) => ({ ...part, glued: i < parts.length - 1 }));
  if (n < 1000) return glue(dutchBelow1000(n, p));
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  const head = glue([...(k === 1 ? [] : dutchBelow1000(k, p)), { piece: p.thousand, label: k === 1 ? '1000' : '× 1000' }]);
  return r ? [...head.map((x, i) => (i === head.length - 1 ? { ...x, glued: false } : x)), ...glue(dutchBelow1000(r, p))] : head;
}

// ---------- French: 70 = 60 + 10, 80 = 4 × 20; sounds change with what follows ----------

/** `end`: the number ends here, so cent and quatre-vingt take their plural -s (deux cents, but deux cent mille). */
function french(n: number, p: FrenchParts, end = true): Part[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  const unit = (k: number): Part => ({ piece: p.units[k], label: String(k) });
  const and: Part = { piece: p.and, label: p.and.en ?? '+' };
  if (n < 20) return [unit(n)];
  if (n < 70) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    if (r === 0) return [{ piece: p.tens[t], label: String(t) }];
    if (r === 1) return [{ piece: p.tens[t], label: String(t) }, and, unit(1)];
    return [{ piece: t === 20 ? p.vingtJoined : p.tens[t], label: String(t), glued: true }, unit(r)];
  }
  if (n < 80) {
    const sixty: Part = { piece: p.tens[60], label: '60' };
    return n === 71 ? [sixty, and, unit(11)] : [{ ...sixty, glued: true }, unit(n - 60)];
  }
  if (n < 100) {
    if (n === 80) return [{ piece: end ? p.quatreVingts : p.quatreVingt, label: '4 × 20' }];
    return [{ piece: p.quatreVingt, label: '4 × 20', glued: true }, unit(n - 80)];
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const r = n % 100;
    const head: Part[] = h === 1 ? [{ piece: p.hundred, label: '100' }] : [unit(h), { piece: r === 0 && end ? p.hundreds : p.hundred, label: '× 100' }];
    return r ? [...head, ...french(r, p, end)] : head;
  }
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  const head: Part[] = k === 1 ? [{ piece: p.thousand, label: '1000' }] : [...french(k, p, false), { piece: p.thousand, label: '× 1000' }];
  return r ? [...head, ...french(r, p, end)] : head;
}

/** French stress: on the last syllable of the whole group, when it has more than one. */
export function stressLast(reading: string): string {
  const chunks = reading.split(/([-\s]+)/);
  const syllables = chunks.filter((c, i) => i % 2 === 0 && RU_VOWELS.test(c));
  if (syllables.length < 2) return reading;
  for (let i = chunks.length - 1; i >= 0; i -= 2) {
    if (!RU_VOWELS.test(chunks[i])) continue;
    const last = [...chunks[i]].map((ch, j) => (RU_VOWELS.test(ch) ? j : -1)).filter((j) => j >= 0).pop()!;
    const letters = [...chunks[i]];
    letters.splice(last + 1, 0, '\u0301');
    chunks[i] = letters.join('');
    break;
  }
  return chunks.join('');
}

/** The same in the English sound-alike: the last syllable in capitals. */
export function stressLastEn(reading: string): string {
  const chunks = reading.split(/([-\s]+)/);
  if (chunks.filter((c, i) => i % 2 === 0 && /[a-z]/i.test(c)).length < 2) return reading;
  for (let i = chunks.length - 1; i >= 0; i -= 2) {
    if (/[a-z]/i.test(chunks[i])) {
      chunks[i] = chunks[i].toUpperCase();
      break;
    }
  }
  return chunks.join('');
}

/** Joins French pieces as they are said: the quiet consonants before a consonant, liaison before a vowel. */
function assembleFrench(parts: Part[]): BuiltNumber {
  let text = '';
  let ipa = '';
  let soundEn = '';
  let soundRu = '';
  let linked = false;
  parts.forEach((part, i) => {
    const piece = part.piece as FrenchPiece;
    const next = parts[i + 1]?.piece as FrenchPiece | undefined;
    const joined = i > 0 && parts[i - 1].glued;
    text += (i === 0 ? '' : joined ? '-' : ' ') + piece.text;
    const sep = i === 0 || linked ? '' : joined ? '-' : ' ';
    const ipaSep = i === 0 || linked ? '' : joined ? '.' : ' ';
    let sound: NumberSound = piece;
    linked = false;
    if (next && next.vowel && piece.link) {
      sound = piece.beforeConsonant ?? piece;
      linked = true;
    } else if (next && !next.vowel && piece.beforeConsonant) {
      sound = piece.beforeConsonant;
    }
    ipa += ipaSep + sound.ipa + (linked ? `.${piece.link!.ipa}` : '');
    soundEn += sep + sound.soundEn + (linked ? `-${piece.link!.soundEn}` : '');
    soundRu += sep + sound.soundRu + (linked ? `-${piece.link!.soundRu}` : '');
  });
  return {
    text,
    ipa: `/${ipa}/`,
    soundEn: stressLastEn(soundEn),
    soundRu: stressLast(soundRu),
    breakdown: parts.map((part) => ({ text: part.piece.text, soundRu: stressLast(part.piece.soundRu), en: part.label, ru: part.piece.ru })),
  };
}

/** "97 = 4 × 20 + 17": how a French number from 70 to 99 is put together. Empty for other numbers. */
export function frenchFormula(n: number): string {
  const r = n % 100;
  if (r < 70) return '';
  const terms: string[] = [];
  const k = Math.floor(n / 1000);
  const h = Math.floor((n % 1000) / 100);
  if (k) terms.push(k === 1 ? '1000' : `${k} × 1000`);
  if (h) terms.push(String(h * 100));
  if (r < 80) terms.push('60', String(r - 60));
  else terms.push('4 × 20', ...(r > 80 ? [String(r - 80)] : []));
  return `${n} = ${terms.join(' + ')}`;
}

// ---------- Spanish: one word up to 29, then "y"; un/veintiún before mil and nouns ----------

interface SpanishPart {
  piece: SpanishPiece;
  label: string;
}

/** `short`: the number stands before a noun or "mil", so 1 and 21 lose their ending (un, veintiún, treinta y un). */
function spanish(n: number, p: SpanishParts, short = false): SpanishPart[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  const unit = (k: number): SpanishPart => ({ piece: short && k === 1 ? p.un : short && k === 21 ? p.veintiun : p.units[k], label: String(k) });
  if (n < 30) return [unit(n)];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    const tens: SpanishPart = { piece: p.tens[t], label: String(t) };
    return r ? [tens, { piece: p.and, label: p.and.en ?? '+' }, unit(r)] : [tens];
  }
  if (n < 1000) {
    if (n === 100) return [{ piece: p.hundred, label: '100' }];
    const hd = Math.floor(n / 100) * 100;
    const r = n % 100;
    return [{ piece: p.hundreds[hd], label: String(hd) }, ...(r ? spanish(r, p, short) : [])];
  }
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  const mil: SpanishPart = { piece: p.thousand, label: k === 1 ? '1000' : '× 1000' };
  const head = k === 1 ? [mil] : [...spanish(k, p, true), mil];
  return r ? [...head, ...spanish(r, p, short)] : head;
}

const IPA_STOPS: Record<string, string> = { b: 'β', d: 'ð', ɡ: 'ɣ' };

/** b, d, g stay hard after a pause or a nasal (and d after l); after anything else they soften: treinta y dos = …i ˈðos. */
function softenStart(ipa: string, before: string): string {
  const m = /^(ˈ?)([bdɡ])/.exec(ipa);
  if (!m || !before) return ipa;
  const last = before.replace(/[ˈ.]/g, '').slice(-1);
  if ('mnɲŋ'.includes(last) || (m[2] === 'd' && last === 'l')) return ipa;
  return m[1] + IPA_STOPS[m[2]] + ipa.slice(m[0].length);
}

/** `soften`: Spanish b, d, g soften between words (Portuguese pieces are joined as they are). */
function assembleSpanish(parts: SpanishPart[], variants: string[], soften = true): BuiltNumber {
  const out: Record<string, VariantNumber> = {};
  for (const v of variants) {
    const ipa: string[] = [];
    for (const part of parts) {
      const sound = part.piece.sounds[v];
      ipa.push(soften ? softenStart(sound.ipa, ipa[ipa.length - 1] ?? '') : sound.ipa);
    }
    const text = parts.map((x) => x.piece.sounds[v].text ?? x.piece.text).join(' ');
    out[v] = {
      text,
      ipa: `/${ipa.join(' ')}/`,
      soundEn: parts.map((x) => x.piece.sounds[v].soundEn).join(' '),
      soundRu: parts.map((x) => x.piece.sounds[v].soundRu).join(' '),
      breakdown: parts.map((x) => ({ text: x.piece.sounds[v].text ?? x.piece.text, soundRu: x.piece.sounds[v].soundRu, en: x.label, ru: x.piece.ru })),
    };
  }
  const first = out[variants[0]];
  return { text: first.text, ipa: first.ipa, soundEn: first.soundEn, soundRu: first.soundRu, breakdown: first.breakdown, variants: out };
}

const spanishVariants = (p: SpanishParts | PortugueseParts) => Object.keys(p.units[0].sounds);

// ---------- Portuguese: separate words joined by "e" ----------

function portuguese(n: number, p: PortugueseParts): SpanishPart[] {
  if (!Number.isInteger(n) || n < 0 || n >= 1_000_000) throw new RangeError(`Can't build ${n}`);
  const and: SpanishPart = { piece: p.and, label: p.and.en ?? '+' };
  if (n < 20) return [{ piece: p.units[n], label: String(n) }];
  if (n < 100) {
    const t = Math.floor(n / 10) * 10;
    const r = n % 10;
    const tens: SpanishPart = { piece: p.tens[t], label: String(t) };
    return r ? [tens, and, { piece: p.units[r], label: String(r) }] : [tens];
  }
  if (n < 1000) {
    if (n === 100) return [{ piece: p.hundred, label: '100' }];
    const hd = Math.floor(n / 100) * 100;
    const r = n % 100;
    return [{ piece: p.hundreds[hd], label: String(hd) }, ...(r ? [and, ...portuguese(r, p)] : [])];
  }
  const k = Math.floor(n / 1000);
  const r = n % 1000;
  const mil: SpanishPart = { piece: p.thousand, label: k === 1 ? '1000' : '× 1000' };
  const head = k === 1 ? [mil] : [...portuguese(k, p), mil];
  if (!r) return head;
  // "e" after mil only before a last part under 100 or a round hundred: mil e cem, mil e vinte, but mil duzentos e trinta.
  return [...head, ...(r < 100 || r % 100 === 0 ? [and] : []), ...portuguese(r, p)];
}

/** dois reais e cinquenta centavos, dois euros e cinquenta cêntimos; under one: cinquenta centavos. */
function portuguesePrice(major: number, minor: number, p: PortugueseParts): BuiltNumber {
  const vs = spanishVariants(p);
  const built: Record<string, VariantNumber> = {};
  for (const v of vs) {
    const m = p.money[v];
    const coin = (forms: { one: SpanishPiece; many: SpanishPiece }, n: number): SpanishPart => {
      const piece = n === 1 ? forms.one : forms.many;
      return { piece, label: piece.en ?? '' };
    };
    const list: SpanishPart[] = [];
    if (major) list.push(...portuguese(major, p), coin(m.major, major));
    if (major && minor) list.push({ piece: p.and, label: p.and.en ?? '+' });
    if (minor) list.push(...portuguese(minor, p), coin(m.minor, minor));
    const digits = `${major}${m.decimal}${String(minor).padStart(2, '0')}`;
    const label = m.signBefore ? `${m.sign}${digits}` : `${digits} ${m.sign}`;
    built[v] = { ...assembleSpanish(list, [v], false).variants![v], label };
  }
  const first = built[vs[0]];
  return { text: first.text, ipa: first.ipa, soundEn: first.soundEn, soundRu: first.soundRu, breakdown: first.breakdown, variants: built };
}

/** A Spanish price in each variant: dos euros con cincuenta, dos pesos con cincuenta centavos, dos mil quinientos pesos. */
function spanishPrice(major: number, minor: number, p: SpanishParts): BuiltNumber {
  const vs = spanishVariants(p);
  const built: Record<string, VariantNumber> = {};
  for (const v of vs) {
    const m = p.money[v];
    const coin = (forms: { one: SpanishPiece; many: SpanishPiece }, n: number): SpanishPart => {
      const piece = n === 1 ? forms.one : forms.many;
      return { piece, label: piece.en ?? '' };
    };
    let list: SpanishPart[] = [];
    let label: string;
    if (m.scale || !m.minor) {
      const scale = m.scale ?? 1;
      const amount = major * scale + Math.round((minor * scale) / 100);
      list = [...spanish(amount, p, true), coin(m.major, amount)];
      const digits = amount >= 1000 ? `${Math.floor(amount / 1000)}${m.group}${String(amount % 1000).padStart(3, '0')}` : String(amount);
      label = m.signBefore ? `${m.sign}${digits}` : `${digits} ${m.sign}`;
    } else {
      if (major) list.push(...spanish(major, p, true), coin(m.major, major));
      if (major && minor && m.and) list.push({ piece: m.and, label: m.and.en ?? '+' });
      const coinWord = !major || m.minorAfterMajor; // dos euros con cincuenta: no coin word, so "con uno", not "con un"
      if (minor) list.push(...spanish(minor, p, coinWord), ...(coinWord ? [coin(m.minor, minor)] : []));
      const digits = `${major}${m.decimal}${String(minor).padStart(2, '0')}`;
      label = m.signBefore ? `${m.sign}${digits}` : `${digits} ${m.sign}`;
    }
    built[v] = { ...assembleSpanish(list, [v]).variants![v], label };
  }
  const first = built[vs[0]];
  return { text: first.text, ipa: first.ipa, soundEn: first.soundEn, soundRu: first.soundRu, breakdown: first.breakdown, variants: built };
}

// ---------- Putting the pieces together ----------

const RU_VOWELS = /[аэиоуыеёюя]/i;

/** Marks stress on the first syllable of every word that has more than one ("о-ри" → "о́-ри"). */
export function stressRu(reading: string): string {
  return reading.split(' ').map((w) => (w.includes('-') ? w.replace(RU_VOWELS, (v) => `${v}́`) : w)).join(' ');
}

/** The same in the English sound-alike: the first syllable in capitals ("oh-ree" → "OH-ree"). */
export function stressEn(reading: string): string {
  return reading.split(' ').map((w) => (w.includes('-') ? w.replace(/^[^-]+/, (s) => s.toUpperCase()) : w)).join(' ');
}

/** Georgian pieces get their stress here; Polish pieces already have it. */
function assemble(parts: Part[], addStress: boolean): BuiltNumber {
  const ru = addStress ? stressRu : (r: string) => r;
  const en = addStress ? stressEn : (r: string) => r;
  let text = '';
  let ipa = '';
  let soundEn = '';
  let soundRu = '';
  parts.forEach((part, i) => {
    const sep = i === 0 ? '' : parts[i - 1].glued ? null : ' ';
    text += (sep ?? '') + part.piece.text;
    ipa += (sep ?? '') + part.piece.ipa;
    soundEn += (sep ?? '-') + part.piece.soundEn;
    soundRu += (sep ?? '-') + part.piece.soundRu;
  });
  return {
    text,
    ipa: `/${ipa}/`,
    soundEn: en(soundEn),
    soundRu: ru(soundRu),
    breakdown: parts.map((part) => ({ text: part.piece.text, soundRu: ru(part.piece.soundRu), en: part.label, ru: part.piece.ru })),
  };
}

export function buildNumber(n: number, parts: NumberParts): BuiltNumber {
  if (parts.system === 'spanish') return assembleSpanish(spanish(n, parts), spanishVariants(parts));
  if (parts.system === 'portuguese') return assembleSpanish(portuguese(n, parts), spanishVariants(parts), false);
  if (parts.system === 'french') return assembleFrench(french(n, parts));
  if (parts.system === 'polish') return assemble(polish(n, parts), false);
  if (parts.system === 'armenian') return assembleArmenian(armenian(n, parts));
  if (parts.system === 'swedish') return assemble(swedish(n, parts), false);
  if (parts.system === 'nordic') return assemble(nordic(n, parts), false);
  if (parts.system === 'turkish') return assemble(turkish(n, parts), false);
  if (parts.system === 'german') return assemble(german(n, parts), false);
  if (parts.system === 'dutch') return assemble(dutch(n, parts), false);
  return assemble(georgian(n, parts), true);
}

/**
 * A price, e.g. 2 lari and 20 tetri, or 2 złote 20 groszy. Whole amounts leave the small coins
 * out; under 1, only the small coins.
 */
export function buildPrice(major: number, minor: number, parts: NumberParts): BuiltNumber {
  if (parts.system === 'spanish') return spanishPrice(major, minor, parts);
  if (parts.system === 'portuguese') return portuguesePrice(major, minor, parts);
  if (parts.system === 'armenian') {
    // Whole drams: հինգ հարյուր դրամ (the small coins, luma, aren't used).
    const m = parts.money.major;
    return assembleArmenian([...armenian(major, parts), { piece: m, label: m.en ?? parts.money.sign }]);
  }
  const list: Part[] = [];
  if (parts.system === 'swedish') {
    // två kronor och femtio öre; under one krona: femtio öre
    const m = parts.money;
    if (major) {
      const word = major === 1 ? m.major.one : m.major.many;
      list.push(...(major === 1 ? [{ piece: m.oneMajor, label: '1' }] : swedish(major, parts)), { piece: word, label: word.en ?? m.sign });
    }
    if (major && minor) list.push({ piece: m.and, label: m.and.en ?? '+' });
    if (minor) list.push(...swedish(minor, parts), { piece: m.minor, label: m.minor.en ?? '' });
    return assemble(list, false);
  }
  if (parts.system === 'nordic') {
    // to kroner og femti øre; 1: én krone; under one krone: femti øre
    const m = parts.money;
    if (major) {
      const word = major === 1 ? m.major.one : m.major.many;
      list.push(...(major === 1 ? [{ piece: m.oneMajor, label: '1' }] : nordic(major, parts)), { piece: word, label: word.en ?? m.sign });
    }
    if (major && minor) list.push({ piece: parts.and, label: parts.and.en ?? '+' });
    if (minor) list.push(...nordic(minor, parts), { piece: m.minor, label: m.minor.en ?? '' });
    return assemble(list, false);
  }
  if (parts.system === 'german') {
    // zwei Euro fünfzig; 1 €: ein Euro; under one euro: fünfzig Cent
    const m = parts.money;
    if (major) list.push(...german(major, parts, false), { piece: m.major, label: m.major.en ?? m.sign });
    if (minor) list.push(...german(minor, parts), ...(major ? [] : [{ piece: m.minor, label: m.minor.en ?? '' }]));
    return assemble(list, false);
  }
  if (parts.system === 'dutch') {
    // twee euro vijftig; € 1: één euro; under one euro: vijftig cent
    const m = parts.money;
    if (major) list.push(...dutch(major, parts), { piece: m.major, label: m.major.en ?? m.sign });
    if (minor) list.push(...dutch(minor, parts), ...(major ? [] : [{ piece: m.minor, label: m.minor.en ?? '' }]));
    return assemble(list, false);
  }
  if (parts.system === 'turkish') {
    // iki lira elli kuruş; under one lira: elli kuruş
    const m = parts.money;
    if (major) list.push(...turkish(major, parts), { piece: m.major, label: m.major.en ?? m.sign });
    if (minor) list.push(...turkish(minor, parts), { piece: m.minor, label: m.minor.en ?? '' });
    return assemble(list, false);
  }
  if (parts.system === 'french') {
    // deux euros cinquante; under one euro: cinquante centimes
    const m = parts.money;
    const word = (forms: { one: FrenchPiece; many: FrenchPiece }, n: number): Part => {
      const piece = n === 1 ? forms.one : forms.many;
      return { piece, label: piece.en ?? '' };
    };
    if (major) list.push(...french(major, parts), word(m.major, major));
    if (minor) list.push(...french(minor, parts), ...(major ? [] : [word(m.minor, minor)]));
    return assembleFrench(list);
  }
  if (parts.system === 'polish') {
    const m = parts.money;
    const coin = (n: number, forms: PluralForms) => {
      const piece = forms[pluralForm(n)];
      list.push(...polish(n, parts), { piece, label: piece.en ?? '' });
    };
    if (major) coin(major, m.major);
    if (minor) coin(minor, m.minor);
    return assemble(list, false);
  }
  const m = parts.money;
  if (major) list.push(...georgian(major, parts), { piece: m.major, label: m.major.en ?? m.sign });
  if (major && minor) list.push({ piece: m.and, label: m.and.en ?? '+' });
  if (minor) list.push(...georgian(minor, parts), { piece: m.minor, label: m.minor.en ?? '' });
  return assemble(list, true);
}

/** "1987 = 1000 + 900 + 4 × 20 + 7": how a Georgian number splits into the pieces that are said. */
export function formula(n: number): string {
  const terms: string[] = [];
  let rest = n;
  if (rest >= 1000) {
    const k = Math.floor(rest / 1000);
    terms.push(k === 1 ? '1000' : `${k} × 1000`);
    rest %= 1000;
  }
  if (rest >= 100) {
    terms.push(String(Math.floor(rest / 100) * 100));
    rest %= 100;
  }
  if (rest >= 20) {
    const t = Math.floor(rest / 20);
    terms.push(t === 1 ? '20' : `${t} × 20`);
    rest %= 20;
  }
  if (rest || !terms.length) terms.push(String(rest));
  return terms.length > 1 ? `${n} = ${terms.join(' + ')}` : '';
}

// ---------- The practice deck ----------

const grouped = (n: number) => (n >= 10_000 ? n.toLocaleString('en-US') : String(n));

function practiceCard(lang: LangCode, id: string, label: string, built: BuiltNumber, context?: string): WordCard {
  const card: WordCard = {
    id,
    kind: 'word',
    lang,
    section: 'words',
    text: built.text,
    en: label,
    ru: '',
    ipa: built.ipa,
    soundEn: built.soundEn,
    soundRu: built.soundRu,
    breakdown: built.breakdown,
    context,
    categories: [PRACTICE_DECK],
    verified: false,
    generated: true,
  };
  if (built.variants) {
    card.variants = Object.fromEntries(Object.entries(built.variants).map(([v, b]) => [
      v,
      { text: b.text, ipa: b.ipa, soundEn: b.soundEn, soundRu: b.soundRu, breakdown: b.breakdown, ...(b.label ? { en: b.label } : {}) },
    ]));
  }
  return card;
}

/**
 * A set of random numbers and prices to practise with, the same for the same seed. Mostly
 * everyday sizes: a few under 20, many 21–99 (where the twenties matter), hundreds, years, prices.
 */
export function practiceCards(parts: NumberParts, lang: LangCode, seed: number, count = 40, range: [number, number] | null = null): WordCard[] {
  const rng = seededRandom(seed);
  const int = (lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));
  if (range) count = Math.min(count, range[1] - range[0] + 1);
  const kinds: [weight: number, make: () => number | [number, number]][] = range ? [[1, () => int(range[0], range[1])]] : [
    [3, () => int(0, 20)],
    [11, () => int(21, 99)],
    [7, () => int(100, 999)],
    [5, () => int(1900, 2030)],
    [3, () => int(1000, 99_999)],
    // Prices: tetri, grosze and cents for most; whole drams (50 to 20 000) for Armenian.
    [5, () => (parts.system === 'armenian' ? [pickDram(rng), 0] : [int(0, 60), pick10(rng)])],
  ];
  const total = kinds.reduce((s, [w]) => s + w, 0);
  const seen = new Set<string>();
  const cards: WordCard[] = [];
  for (let tries = 0; cards.length < count && tries < count * 20; tries++) {
    let r = rng() * total;
    const make = kinds.find(([w]) => (r -= w) < 0)?.[1] ?? kinds[0][1];
    const v = make();
    if (Array.isArray(v)) {
      const [major, minor] = v;
      if (!major && !minor) continue;
      const id = `practice-price-${major}-${minor}`;
      if (seen.has(id)) continue;
      seen.add(id);
      const built = buildPrice(major, minor, parts);
      const label = parts.system === 'spanish' || parts.system === 'portuguese'
        ? built.variants![Object.keys(built.variants!)[0]].label!
        : parts.system === 'armenian' ? `${major} ${parts.money.sign}`
        : parts.system === 'dutch' && parts.money.signBefore ? `${parts.money.sign} ${major}${parts.money.decimal}${String(minor).padStart(2, '0')}`
        : `${major}${parts.system === 'georgian' ? '.' : parts.money.decimal}${String(minor).padStart(2, '0')} ${parts.money.sign}`;
      cards.push(practiceCard(lang, id, label, built));
    } else {
      const id = `practice-${v}`;
      if (seen.has(id)) continue;
      seen.add(id);
      const context = (parts.system === 'georgian' ? formula(v) : parts.system === 'french' ? frenchFormula(v) : '') || undefined;
      const card = practiceCard(lang, id, grouped(v), buildNumber(v, parts), context);
      // Spanish thousands: 12.345 in Spain and the south, 12,345 in Mexico and the Caribbean (Portuguese: 12.345).
      if ((parts.system === 'spanish' || parts.system === 'portuguese') && v >= 10_000 && card.variants)
        for (const [code, data] of Object.entries(card.variants)) data.en = grouped(v).replace(',', parts.money[code]?.group ?? ',');
      cards.push(card);
    }
  }
  return cards;
}

/** Small coins (tetri, grosze): usually a round amount (10, 20, 50…), sometimes none. */
function pick10(rng: () => number): number {
  const options = [0, 0, 10, 20, 30, 40, 50, 50, 60, 70, 80, 90, 5, 25, 75, 95];
  return options[Math.floor(rng() * options.length)];
}

/** Armenian prices: everyday amounts in drams, round to 50 or 100 (1 dram is far too small to see). */
function pickDram(rng: () => number): number {
  const options = [50, 100, 150, 200, 250, 300, 350, 400, 500, 600, 700, 800, 900, 1000, 1200, 1500, 1800, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 6000, 7500, 8000, 10000, 12000, 15000, 20000];
  return options[Math.floor(rng() * options.length)];
}
