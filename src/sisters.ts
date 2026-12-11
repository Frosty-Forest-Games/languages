// 🔗 Sister languages (docs/00-APP-PLAN.md §13): the same word in closely related languages.
// Languages with the same "sisters" group in their config (Swedish, Norwegian, Danish) link their
// cards through a shared "concept" id. A card shows its sisters when at least one other language of
// its group is switched on in Settings → My languages.
import type { Card, LangCode, LangConfig, WordCard } from './types';

/** concept → card, for one language. */
export type ConceptIndex = Map<string, WordCard>;

export function conceptIndex(cards: Card[]): ConceptIndex {
  const index: ConceptIndex = new Map();
  for (const c of cards) if (c.kind === 'word' && c.concept && !index.has(c.concept)) index.set(c.concept, c);
  return index;
}

/** The other languages in a language's sister group, in menu order. */
export function sisterCodes(code: LangCode, configs: Partial<Record<LangCode, LangConfig>>, order: LangCode[]): LangCode[] {
  const group = configs[code]?.sisters;
  if (!group) return [];
  return order.filter((c) => c !== code && configs[c]?.sisters === group);
}

export interface SisterWord {
  lang: LangCode;
  card: WordCard;
}

/**
 * The card's word in its sister languages that are switched on, in menu order. Empty when the card
 * has no concept, no sister language is on, or no sister has a card for the concept.
 */
export function sisterWords(card: Card, sisters: LangCode[], active: LangCode[], indexes: Partial<Record<LangCode, ConceptIndex>>): SisterWord[] {
  if (card.kind !== 'word' || !card.concept) return [];
  const out: SisterWord[] = [];
  for (const lang of sisters) {
    if (!active.includes(lang)) continue;
    const match = indexes[lang]?.get(card.concept);
    if (match) out.push({ lang, card: match });
  }
  return out;
}
