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
  /** Reading without stress marks; the stress is added on the first syllable of each word. */
  soundRu: string;
  /** What the piece means, for the word-by-word list. */
  ru: string;
  /** English label in the word-by-word list (money words; numbers use their value). */
  en?: string;
}

export interface NumberParts {
  system: 'georgian';
  units: NumberPiece[];
  twenties: Record<string, { full: NumberPiece; joined: NumberPiece }>;
  hundreds: Record<string, { full: NumberPiece; short: NumberPiece }>;
  thousand: { full: NumberPiece; short: NumberPiece };
  money: { sign: string; major: NumberPiece; minor: NumberPiece; and: NumberPiece };
}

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

function georgian(n: number, p: NumberParts): Part[] {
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

function assemble(parts: Part[]): BuiltNumber {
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
    soundEn: stressEn(soundEn),
    soundRu: stressRu(soundRu),
    breakdown: parts.map((part) => ({ text: part.piece.text, soundRu: stressRu(part.piece.soundRu), en: part.label, ru: part.piece.ru })),
  };
}

export function buildNumber(n: number, parts: NumberParts): BuiltNumber {
  return assemble(georgian(n, parts));
}

/** A price, e.g. 2 lari and 20 tetri. Whole amounts leave the small coins out; under 1, only the small coins. */
export function buildPrice(lari: number, tetri: number, parts: NumberParts): BuiltNumber {
  const m = parts.money;
  const list: Part[] = [];
  if (lari) list.push(...georgian(lari, parts), { piece: m.major, label: m.major.en ?? m.sign });
  if (lari && tetri) list.push({ piece: m.and, label: m.and.en ?? '+' });
  if (tetri) list.push(...georgian(tetri, parts), { piece: m.minor, label: m.minor.en ?? '' });
  return assemble(list);
}

/** "1987 = 1000 + 900 + 4 × 20 + 7": how a number splits into the pieces that are said. */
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
      const [lari, tetri] = v;
      if (!lari && !tetri) continue;
      const id = `practice-price-${lari}-${tetri}`;
      if (seen.has(id)) continue;
      seen.add(id);
      cards.push(practiceCard(lang, id, `${lari}.${String(tetri).padStart(2, '0')} ${parts.money.sign}`, buildPrice(lari, tetri, parts)));
    } else {
      const id = `practice-${v}`;
      if (seen.has(id)) continue;
      seen.add(id);
      cards.push(practiceCard(lang, id, grouped(v), buildNumber(v, parts), formula(v) || undefined));
    }
  }
  return cards;
}

/** Tetri: usually a round amount (10, 20, 50…), sometimes none. */
function pick10(rng: () => number): number {
  const options = [0, 0, 10, 20, 30, 40, 50, 50, 60, 70, 80, 90, 5, 25, 75, 95];
  return options[Math.floor(rng() * options.length)];
}
