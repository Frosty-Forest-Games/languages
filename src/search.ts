// 🔍 Search (docs/TASK-search-and-about-me.md, Part 1): a small index of one language's cards, and
// the matching. Case, accents and diacritics are ignored ("zolty" finds "żółty", "cafe" finds "café").
import type { Card } from './types';
import type { Pack } from './storage';

/** Which part of a card a text comes from: the card's own text ranks above its translation. */
type FieldKind = 'target' | 'example' | 'meaning';

interface Field {
  norm: string;
  kind: FieldKind;
  /** The text as written, shown under a result when it isn't the card's main text ("წავედი"). */
  raw: string;
}

export interface IndexEntry {
  card: Card;
  /** Position in the language's files, to keep ties in a stable order. */
  order: number;
  fields: Field[];
}

export type SearchIndex = IndexEntry[];

export interface Hit {
  card: Card;
  score: number;
  /** The text that matched, when it isn't the card's main text: a verb form, an "Also said" variant. */
  via?: string;
}

// Letters that don't come apart into a base letter and a mark.
const FOLD: Record<string, string> = { ł: 'l', ø: 'o', æ: 'ae', œ: 'oe', ß: 'ss', đ: 'd', ð: 'd', þ: 'th', ı: 'i', ħ: 'h' };

/** Lower case, no accents or marks, apostrophes dropped, other punctuation as spaces. */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[łøæœßđðþıħ]/g, (ch) => FOLD[ch])
    .replace(/['’ʼ`´]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** Notes markup {{word|reading|meaning}} → word. */
const plain = (s: string): string => s.replace(/\{\{([^|}]+)[^}]*\}\}/g, '$1');

function fieldsOf(card: Card): { main: string; fields: { text: string; kind: FieldKind }[] } {
  const out: { text: string; kind: FieldKind }[] = [];
  const t = (text: string | undefined) => text && out.push({ text, kind: 'target' });
  const m = (text: string | undefined) => text && out.push({ text: plain(text), kind: 'meaning' });
  /** An example word on a letter or reading-rule card: found, but after the word's own card. */
  const x = (text: string | undefined) => text && out.push({ text, kind: 'example' });
  switch (card.kind) {
    case 'word': {
      t(card.text);
      m(card.en);
      m(card.ru);
      for (const v of Object.values(card.variants ?? {})) {
        t(v.text);
        m(v.en);
        m(v.ru);
      }
      if (card.noun) {
        t(card.noun.text);
        m(card.noun.en);
        m(card.noun.ru);
      }
      for (const a of card.alsoSaid ?? []) t(a.text);
      for (const tense of Object.values(card.tenses ?? {})) for (const f of Object.values(tense.forms)) t(f.text);
      for (const f of card.forms ?? []) t(f.text);
      // 📜 Story cards: each sentence and its meaning.
      for (const st of card.sentences ?? []) {
        t(st.text);
        m(st.en);
        m(st.ru);
      }
      return { main: card.text ?? '', fields: out };
    }
    case 'letter':
      t(card.letter);
      t(card.capital);
      m(card.name);
      for (const e of card.examples) {
        x(e.text);
        m(e.en);
        m(e.ru);
      }
      return { main: card.letter, fields: out };
    case 'reading':
      t(card.pattern);
      m(card.title);
      for (const e of card.examples) {
        x(e.text);
        m(e.en);
        m(e.ru);
      }
      return { main: card.pattern ?? card.title, fields: out };
    case 'english':
      t(card.text);
      m(card.definition);
      m(card.ru);
      for (const e of [card.example ?? []].flat()) t(e);
      return { main: card.text, fields: out };
  }
}

/** Builds the index once per language load. Generated cards (Number practice) are never in it. */
export function buildIndex(cards: Card[]): SearchIndex {
  return cards.filter((c) => !c.generated).map((card, order) => {
    const { main, fields } = fieldsOf(card);
    const seen = new Set<string>();
    const mainNorm = normalize(main);
    const out: Field[] = [];
    for (const f of fields) {
      const norm = normalize(f.text);
      if (!norm || seen.has(`${f.kind}:${norm}`)) continue;
      seen.add(`${f.kind}:${norm}`);
      out.push({ norm, kind: f.kind, raw: norm === mainNorm ? '' : f.text });
    }
    return { card, order, fields: out };
  });
}

/** 0 exact · 1 the text starts with it · 2 a word starts with it · 3 somewhere inside · -1 no match. */
export function matchRank(norm: string, q: string): number {
  if (norm === q) return 0;
  if (norm.startsWith(q)) return 1;
  const at = norm.indexOf(q);
  if (at === -1) return -1;
  return norm.lastIndexOf(` ${q}`) !== -1 ? 2 : 3;
}

/**
 * The cards matching a query, best first: exact matches, then matches at the start of a word, the
 * card's own text before its translation; ties keep the shorter text, then file order.
 */
export function search(index: SearchIndex, query: string, keep: (card: Card) => boolean = () => true): Hit[] {
  const q = normalize(query);
  if (!q) return [];
  const hits: (Hit & { order: number; len: number })[] = [];
  for (const e of index) {
    if (!keep(e.card)) continue;
    let best = -1;
    let via: string | undefined;
    let len = 0;
    for (const f of e.fields) {
      const r = matchRank(f.norm, q);
      if (r === -1) continue;
      const score = r * 3 + (f.kind === 'target' ? 0 : f.kind === 'example' ? 1 : 2);
      if (best === -1 || score < best || (score === best && f.norm.length < len)) {
        best = score;
        via = f.kind === 'target' && f.raw ? f.raw : undefined;
        len = f.norm.length;
      }
    }
    if (best !== -1) hits.push({ card: e.card, score: best, via, order: e.order, len });
  }
  hits.sort((a, b) => a.score - b.score || a.len - b.len || a.order - b.order);
  return hits.map(({ card, score, via }) => ({ card, score, via }));
}

/** The user's own 📌 packs whose name matches. */
export function searchPacks(packs: Pack[], query: string): Pack[] {
  const q = normalize(query);
  if (!q) return [];
  return packs
    .map((p) => ({ p, r: matchRank(normalize(p.name), q) }))
    .filter((x) => x.r !== -1)
    .sort((a, b) => a.r - b.r)
    .map((x) => x.p);
}
