// Works out which cards are in a deck. Deck keys:
//   random        every card in the section ("All words"; Letters: the alphabet), shuffled at first
//   all           every card in the section, deck by deck (Reading: "All sounds and rules")
//   lf            Learn First, all sub-decks in order;  lf.<id>  one Learn First sub-deck
//   cat.<id>      a category (with all its sub-decks) or a single sub-deck
//   wotd          English word of the day
// 📌 Packs are decks of the whole language, not of one section: see getPackDeck.
import type { Card, CategoryDef, SectionId, SubdeckDef } from './types';
import type { LangData, SectionData } from './data';
import { isPracticeDeck } from './numbers';
import { STARRED, resolveIds } from './packs';
import type { Pack } from './storage';

export interface Deck {
  key: string;
  title: string;
  icon: string;
  cards: Card[];
  shuffleDefault: boolean;
  /** Number practice: the cards are made by the app, a new set for each seed. */
  generate?: (seed: number) => Card[];
  /**
   * ⭐ Starred or a 📌 personal pack. Both show variant-only cards whose variant is hidden (with a
   * note). A personal pack also keeps archived cards (with a 📦 mark); Starred leaves them out, as
   * every other deck does.
   */
  pack?: 'starred' | 'own' | 'search';
  /** A condition checked each time the deck is drawn (⭐ Starred: the card is still starred). */
  keep?: (card: Card) => boolean;
  /**
   * 🙋 About me: the levels its cards have (1 "In one sentence", 2 "A bit more", 3 "The full story").
   * The cards are sorted level by level, and the start row shows the Level chips.
   */
  levels?: number[];
}

export interface MenuItem {
  key: string;
  title: string;
  icon: string;
  cards: Card[];
}

export interface Menu {
  title: string;
  icon: string;
  items: MenuItem[];
}

/** Hides cards that don't apply (Spanish variant-only cards whose variants are all hidden). */
export type Visible = (card: Card) => boolean;

export function findCategory(section: SectionData, id: string): { cat: CategoryDef; sub?: SubdeckDef } | undefined {
  for (const cat of section.categories) {
    if (cat.id === id) return { cat };
    const sub = cat.subdecks?.find((s) => s.id === id);
    if (sub) return { cat, sub };
  }
  return undefined;
}

/** Cards whose first category is the deck's come first, then those that are only also in it (file order kept). */
function mainFirst(cards: Card[], ids: Set<string>): Card[] {
  const main = cards.filter((c) => ids.has(c.categories[0]));
  return main.length === cards.length ? cards : [...main, ...cards.filter((c) => !ids.has(c.categories[0]))];
}

export function categoryCards(section: SectionData, cat: CategoryDef, visible: Visible): Card[] {
  const ids = new Set([cat.id, ...(cat.subdecks ?? []).map((s) => s.id)]);
  return mainFirst(section.cards.filter((c) => visible(c) && c.categories.some((x) => ids.has(x))), ids);
}

function subdeckCards(section: SectionData, id: string, visible: Visible): Card[] {
  if (isPracticeDeck(id) && section.practice) return section.practice(1, id);
  return mainFirst(section.cards.filter((c) => visible(c) && c.categories.includes(id)), new Set([id]));
}

export function learnFirstCards(section: SectionData, visible: Visible, subdeck?: string): Card[] {
  const decks = section.config.learnFirst?.decks.map((d) => d.id) ?? [];
  const rank = (c: Card) => {
    const lf = c.kind === 'word' ? c.learnFirst : undefined;
    if (!lf) return null;
    const d = decks.indexOf(lf.deck);
    return [d === -1 ? decks.length : d, lf.order] as const;
  };
  return section.cards
    .filter((c) => visible(c) && rank(c) !== null && (!subdeck || (c.kind === 'word' && c.learnFirst?.deck === subdeck)))
    .sort((a, b) => {
      const ra = rank(a)!;
      const rb = rank(b)!;
      return ra[0] - rb[0] || ra[1] - rb[1];
    });
}

/** Every card in the section in its natural order (Reading: deck by deck, in config order). */
export function sectionCards(section: SectionData, visible: Visible): Card[] {
  if (section.config.layout !== 'reading') return section.cards.filter(visible);
  const out: Card[] = [];
  for (const cat of section.categories) for (const c of categoryCards(section, cat, visible)) if (!out.includes(c)) out.push(c);
  for (const c of section.cards) if (visible(c) && !out.includes(c)) out.push(c);
  return out;
}

export function wordOfTheDay(section: SectionData, visible: Visible, today = new Date()): Card | undefined {
  const cards = section.cards.filter(visible);
  if (!cards.length) return undefined;
  const day = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86_400_000);
  return cards[day % cards.length];
}

/** The name of a whole-section deck. (The start row sets the order, so the name doesn't say it.) */
function allTitle(section: SectionData): string {
  const layout = section.config.layout;
  if (layout === 'letters') return 'The alphabet';
  if (layout === 'reading') return 'All sounds and rules';
  return section.config.id === 'phrases' ? 'All phrases' : 'All words';
}

export function getDeck(data: LangData, sectionId: SectionId, key: string, visible: Visible): Deck | null {
  const section = data.sections[sectionId];
  if (!section) return null;
  const layout = section.config.layout;

  if (key === 'random') {
    const cards = layout === 'letters' ? section.cards.filter((c) => visible(c) && c.kind === 'letter') : sectionCards(section, visible);
    return { key, title: allTitle(section), icon: '📚', cards, shuffleDefault: true };
  }
  if (key === 'all') {
    return { key, title: allTitle(section), icon: '📚', cards: sectionCards(section, visible), shuffleDefault: false };
  }
  if (key === 'wotd') {
    const card = wordOfTheDay(section, visible);
    return { key, title: 'Word of the day', icon: '✨', cards: card ? [card] : [], shuffleDefault: false };
  }
  if (key === 'lf' || key.startsWith('lf.')) {
    const lf = section.config.learnFirst;
    if (!lf) return null;
    const sub = key.startsWith('lf.') ? key.slice(3) : undefined;
    const def = sub ? lf.decks.find((d) => d.id === sub) : undefined;
    if (sub && !def) return null;
    return {
      key,
      title: def ? def.name : lf.title,
      icon: def?.icon ?? '⭐',
      cards: learnFirstCards(section, visible, sub),
      shuffleDefault: false,
    };
  }
  if (key.startsWith('cat.')) {
    const found = findCategory(section, key.slice(4));
    if (!found) return null;
    const { cat, sub } = found;
    const practice = section.practice;
    const generate = sub && isPracticeDeck(sub.id) && practice ? (seed: number) => practice(seed, sub.id) : undefined;
    const { cards, levels } = byLevel(sub ? subdeckCards(section, sub.id, visible) : categoryCards(section, cat, visible));
    return {
      key,
      title: sub ? `${cat.name}: ${sub.name}` : (cat.allName ?? cat.name),
      icon: sub?.icon ?? cat.icon,
      cards,
      shuffleDefault: !!generate,
      generate,
      levels,
    };
  }
  return null;
}

/** A card's level (🙋 About me cards; a card without one counts as level 1). */
export function cardLevel(card: Card): number {
  return (card.kind === 'word' && card.level) || 1;
}

/** Sorts a deck's cards level 1 → 2 → 3 (file order kept within a level), when any card has a level. */
export function byLevel(cards: Card[]): { cards: Card[]; levels?: number[] } {
  if (!cards.some((c) => c.kind === 'word' && c.level)) return { cards };
  const sorted = cards.map((c, i) => [c, i] as const).sort((a, b) => cardLevel(a[0]) - cardLevel(b[0]) || a[1] - b[1]).map((x) => x[0]);
  return { cards: sorted, levels: [...new Set(sorted.map(cardLevel))] };
}

/** A screen listing sub-decks, with "All" at the top: Learn First, or a category that has sub-decks. */
export function getMenu(data: LangData, sectionId: SectionId, key: string, visible: Visible): Menu | null {
  const section = data.sections[sectionId];
  if (!section) return null;
  if (key === 'lf') {
    const lf = section.config.learnFirst;
    if (!lf) return null;
    return {
      title: lf.title,
      icon: '⭐',
      items: [
        { key: 'lf', title: allTitle(section), icon: '📚', cards: learnFirstCards(section, visible) },
        ...lf.decks.map((d, i) => ({
          key: `lf.${d.id}`,
          title: `${i + 1}. ${d.name}`,
          icon: d.icon ?? '•',
          cards: learnFirstCards(section, visible, d.id),
        })),
      ],
    };
  }
  if (key.startsWith('cat.')) {
    const found = findCategory(section, key.slice(4));
    if (!found || found.sub || !found.cat.subdecks?.length) return null;
    const { cat } = found;
    return {
      title: cat.name,
      icon: cat.icon,
      items: [
        { key: `cat.${cat.id}`, title: cat.allName ?? 'All', icon: '📚', cards: categoryCards(section, cat, visible) },
        ...cat.subdecks!.map((s) => ({
          key: `cat.${s.id}`,
          title: s.name,
          icon: s.icon ?? cat.icon,
          cards: subdeckCards(section, s.id, visible),
        })),
      ],
    };
  }
  return null;
}

/**
 * ⭐ Starred (key "starred") or a 📌 personal pack (key = its id) as a deck. Cards whose id no longer
 * exists (renamed or removed from the data) are skipped quietly and logged to the console.
 */
export function getPackDeck(data: LangData, key: string, starred: string[], packs: Pack[], isStarred: (id: string) => boolean): Deck | null {
  const pack = key === STARRED ? undefined : packs.find((p) => p.id === key);
  if (key !== STARRED && !pack) return null;
  const { cards, missing } = resolveIds(data.byId, pack ? pack.cardIds : starred);
  if (missing.length) console.warn(`${data.config.code} ${pack ? `pack "${pack.name}"` : 'starred cards'}: skipped ids that no longer exist:`, missing);
  return pack
    ? { key, title: pack.name, icon: '📌', cards, shuffleDefault: false, pack: 'own' }
    : { key, title: 'Starred', icon: '⭐', cards, shuffleDefault: false, pack: 'starred', keep: (c) => isStarred(c.id) };
}
