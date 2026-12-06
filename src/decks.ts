// Works out which cards are in a deck. Deck keys:
//   random        every card in the section, shuffled (Letters: the alphabet)
//   all           every card in the section, in order (Reading: deck by deck)
//   lf            Learn First, all sub-decks in order;  lf.<id>  one Learn First sub-deck
//   cat.<id>      a category (with all its sub-decks) or a single sub-deck
//   wotd          English word of the day
import type { Card, CategoryDef, SectionId, SubdeckDef } from './types';
import type { LangData, SectionData } from './data';
import { PRACTICE_DECK } from './numbers';

export interface Deck {
  key: string;
  title: string;
  icon: string;
  cards: Card[];
  shuffleDefault: boolean;
  /** Number practice: the cards are made by the app, a new set for each seed. */
  generate?: (seed: number) => Card[];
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

export function categoryCards(section: SectionData, cat: CategoryDef, visible: Visible): Card[] {
  const ids = new Set([cat.id, ...(cat.subdecks ?? []).map((s) => s.id)]);
  return section.cards.filter((c) => visible(c) && c.categories.some((x) => ids.has(x)));
}

function subdeckCards(section: SectionData, id: string, visible: Visible): Card[] {
  if (id === PRACTICE_DECK && section.practice) return section.practice(1);
  return section.cards.filter((c) => visible(c) && c.categories.includes(id));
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

export function getDeck(data: LangData, sectionId: SectionId, key: string, visible: Visible): Deck | null {
  const section = data.sections[sectionId];
  if (!section) return null;
  const layout = section.config.layout;

  if (key === 'random') {
    const cards = layout === 'letters' ? section.cards.filter((c) => visible(c) && c.kind === 'letter') : sectionCards(section, visible);
    return { key, title: layout === 'letters' ? 'Alphabet, random' : 'Random', icon: '🎲', cards, shuffleDefault: true };
  }
  if (key === 'all') {
    return { key, title: 'All, in order', icon: '📚', cards: sectionCards(section, visible), shuffleDefault: false };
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
    const generate = sub?.id === PRACTICE_DECK ? section.practice : undefined;
    return {
      key,
      title: sub ? `${cat.name}: ${sub.name}` : cat.name,
      icon: sub?.icon ?? cat.icon,
      cards: sub ? subdeckCards(section, sub.id, visible) : categoryCards(section, cat, visible),
      shuffleDefault: !!generate,
      generate,
    };
  }
  return null;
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
        { key: 'lf', title: 'All, in order', icon: '📚', cards: learnFirstCards(section, visible) },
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
        { key: `cat.${cat.id}`, title: 'All', icon: '📚', cards: categoryCards(section, cat, visible) },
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
