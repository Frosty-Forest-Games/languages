// Number practice: builds random numbers (and prices) from a language's number pieces
// (data/<lang>/number-parts.json) and turns them into cards. The words are data; only the
// grammar of putting them together lives here, one builder per counting system.
import type { LangCode, TextWithMeaning, WordCard } from './types';
import { seededRandom } from './random.ts'; // .ts: also run by scripts/check-data.ts under plain Node

export const PRACTICE_DECK = 'numbers-practice';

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

export type NumberParts = GeorgianParts | PolishParts;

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

function numberParts(n: number, parts: NumberParts): Part[] {
  return parts.system === 'polish' ? polish(n, parts) : georgian(n, parts);
}

export function buildNumber(n: number, parts: NumberParts): BuiltNumber {
  return assemble(numberParts(n, parts), parts.system === 'georgian');
}

/**
 * A price, e.g. 2 lari and 20 tetri, or 2 złote 20 groszy. Whole amounts leave the small coins
 * out; under 1, only the small coins.
 */
export function buildPrice(major: number, minor: number, parts: NumberParts): BuiltNumber {
  const list: Part[] = [];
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
  return {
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
}

/**
 * A set of random numbers and prices to practise with, the same for the same seed. Mostly
 * everyday sizes: a few under 20, many 21–99 (where the twenties matter), hundreds, years, prices.
 */
export function practiceCards(parts: NumberParts, lang: LangCode, seed: number, count = 40): WordCard[] {
  const rng = seededRandom(seed);
  const int = (lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1));
  const kinds: [weight: number, make: () => number | [number, number]][] = [
    [3, () => int(0, 20)],
    [11, () => int(21, 99)],
    [7, () => int(100, 999)],
    [5, () => int(1900, 2030)],
    [3, () => int(1000, 99_999)],
    [5, () => [int(0, 60), pick10(rng)]],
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
      const decimal = parts.system === 'polish' ? parts.money.decimal : '.';
      cards.push(practiceCard(lang, id, `${major}${decimal}${String(minor).padStart(2, '0')} ${parts.money.sign}`, buildPrice(major, minor, parts)));
    } else {
      const id = `practice-${v}`;
      if (seen.has(id)) continue;
      seen.add(id);
      const context = parts.system === 'georgian' ? formula(v) || undefined : undefined;
      cards.push(practiceCard(lang, id, grouped(v), buildNumber(v, parts), context));
    }
  }
  return cards;
}

/** Small coins (tetri, grosze): usually a round amount (10, 20, 50…), sometimes none. */
function pick10(rng: () => number): number {
  const options = [0, 0, 10, 20, 30, 40, 50, 50, 60, 70, 80, 90, 5, 25, 75, 95];
  return options[Math.floor(rng() * options.length)];
}
