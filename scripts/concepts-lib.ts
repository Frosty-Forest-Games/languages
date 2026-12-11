// Shared helpers for the concept backbone (docs/TASK-fill-all-languages.md §2).
// A concept id names one meaning across languages ("how-much-is-it", "to-go", "n21").
// Georgian is the reference language: data/concepts.json lists its words, verbs and phrases.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const DATA = new URL('../data/', import.meta.url).pathname;
export const CONCEPTS_FILE = join(DATA, 'concepts.json');

export type Raw = Record<string, unknown>;

export interface LoadedCard {
  card: Raw;
  /** words / phrases */
  section: string;
  /** data/<lang>/<section>/<file> */
  file: string;
}

/** Every word, verb and phrase card of a language (no letters, no rule cards). */
export function loadCards(lang: string): LoadedCard[] {
  const out: LoadedCard[] = [];
  for (const section of ['words', 'phrases']) {
    const dir = join(DATA, lang, section);
    if (!statSync(dir, { throwIfNoEntry: false })?.isDirectory()) continue;
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
      const file = join(dir, f);
      const cards = JSON.parse(readFileSync(file, 'utf8')) as Raw[];
      for (const card of cards) if (isConceptCard(card)) out.push({ card, section, file });
    }
  }
  return out;
}

/** Word and phrase cards; rule cards ("title") and letters have no concept. */
export function isConceptCard(c: Raw): boolean {
  return typeof c.text === 'string' && !('rule' in c) && !('letter' in c);
}

/** "I don’t understand (it)" → "i-dont-understand-it". */
export function slug(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'"“”«»]/g, '')
    .replace(/…/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** The first meaning, without notes in brackets: "Bag (plastic); park" → "bag". */
export function mainMeaning(en: string, word = false): string {
  // Words also stop at a comma ("City, town" → "city"); phrases keep it ("No, thank you").
  const plain = en.replace(/\([^)]*\)/g, ' ');
  const first = plain.split(word ? /\s*[;/,]\s*/ : /\s*[;/]\s*/)[0];
  return slug(first) || slug(en);
}

export type ConceptType = 'word' | 'verb' | 'phrase';

export function conceptType(c: Raw, section: string): ConceptType {
  if (c.type === 'verb') return 'verb';
  return section === 'phrases' ? 'phrase' : 'word';
}

export interface Concept {
  id: string;
  type: ConceptType;
  en: string;
  ru: string;
  /** The Georgian card's first category; `categories` has them all. */
  category: string;
  categories: string[];
  /** 👂 a phrase you hear (a cashier's or driver's question). */
  heard?: true;
  /** Only in Georgia: don't translate it, replace it with a local equivalent or drop it. */
  local?: 'georgia';
  /** The Georgian card id. */
  ka: string;
}

export interface ConceptFile {
  about: string;
  source: 'ka';
  count: number;
  concepts: Concept[];
}
