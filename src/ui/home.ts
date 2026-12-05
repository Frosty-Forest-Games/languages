// The home screen of each tab, the English General/Specialist grids, and sub-deck lists.
import type { Card, CategoryDef, SectionId } from '../types';
import type { SectionData } from '../data';
import { categoryCards, getMenu, learnFirstCards, sectionCards, wordOfTheDay } from '../decks';
import { deckHash, groupHash, menuHash, sectionHash, type Ctx } from './app';
import { cardSummary } from './cards';
import { h, toast } from './dom';

export interface Screen {
  title?: string;
  back?: string;
  body: HTMLElement;
  hideTabs?: boolean;
  actions?: HTMLElement | null;
  /** Runs after the screen is on the page. */
  mounted?: () => void;
  /** Runs when leaving the screen. */
  unmount?: () => void;
}

function counts(ctx: Ctx, cards: Card[]): { active: number; archived: number } {
  let active = 0;
  let archived = 0;
  for (const c of cards) {
    if (ctx.archived.has(c.id)) archived++;
    else if (ctx.visible(c)) active++;
  }
  return { active, archived };
}

function countLabel(n: { active: number; archived: number }): string {
  return n.archived ? `${n.active} · ${n.archived} archived` : String(n.active);
}

interface TileOpts {
  icon: string;
  title: string;
  cards: Card[];
  href: string;
  quizHref?: string;
  cls?: string;
  subtitle?: string;
}

function tile(ctx: Ctx, o: TileOpts): HTMLElement {
  const n = counts(ctx, o.cards);
  const empty = n.active + n.archived === 0;
  const open = () => (empty ? toast('No cards here yet.') : ctx.go(o.href));
  return h(
    'div',
    { class: `tile ${o.cls ?? ''} ${empty ? 'empty' : ''}` },
    h(
      'button',
      { class: 'tile-main', onclick: open },
      h('span', { class: 'tile-icon', 'aria-hidden': 'true' }, o.icon),
      h('span', { class: 'tile-text' }, h('span', { class: 'tile-title' }, o.title), o.subtitle && h('span', { class: 'tile-sub' }, o.subtitle)),
      h('span', { class: 'tile-count' }, empty ? '–' : countLabel(n)),
    ),
    o.quizHref && n.active > 1 && h('button', { class: 'quiz-chip', onclick: () => ctx.go(o.quizHref!) }, 'Quiz'),
  );
}

function hero(ctx: Ctx, o: TileOpts): HTMLElement {
  return tile(ctx, { ...o, cls: `hero ${o.cls ?? ''}` });
}

function categoryTile(ctx: Ctx, section: SectionData, cat: CategoryDef): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  const hasSubs = !!cat.subdecks?.length;
  return tile(ctx, {
    icon: cat.icon,
    title: cat.name,
    cards: categoryCards(section, cat, ctx.visible),
    href: hasSubs ? menuHash(lang, sid, `cat.${cat.id}`) : deckHash(lang, sid, `cat.${cat.id}`),
    quizHref: deckHash(lang, sid, `cat.${cat.id}`, true),
    cls: cat.pinned ? 'pinned' : '',
  });
}

function categoryGrid(ctx: Ctx, section: SectionData, cats: CategoryDef[]): HTMLElement[] {
  const pinned = cats.filter((c) => c.pinned);
  const rest = cats.filter((c) => !c.pinned);
  return [
    pinned.length ? h('div', { class: 'grid pinned-grid' }, pinned.map((c) => categoryTile(ctx, section, c))) : null,
    h('div', { class: 'grid' }, rest.map((c) => categoryTile(ctx, section, c))),
  ].filter(Boolean) as HTMLElement[];
}

function standardHome(ctx: Ctx, section: SectionData): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  const lf = section.config.learnFirst;
  const unit = sid === 'phrases' ? 'phrase' : 'word';
  return h(
    'div',
    { class: 'home' },
    lf && hero(ctx, {
      icon: '⭐',
      title: lf.title.toUpperCase(),
      subtitle: lf.subtitle,
      cards: learnFirstCards(section, ctx.visible),
      href: lf.decks.length > 1 ? menuHash(lang, sid, 'lf') : deckHash(lang, sid, 'lf'),
      quizHref: deckHash(lang, sid, 'lf', true),
      cls: 'learn-first',
    }),
    hero(ctx, {
      icon: '🎲',
      title: 'RANDOM',
      subtitle: `Every ${unit} in ${ctx.config.name}, shuffled`,
      cards: section.cards,
      href: deckHash(lang, sid, 'random'),
      quizHref: deckHash(lang, sid, 'random', true),
    }),
    h('h2', { class: 'section-title' }, 'Categories'),
    categoryGrid(ctx, section, section.categories),
  );
}

function lettersHome(ctx: Ctx, section: SectionData): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  const alphabet = section.categories.find((c) => c.id === 'alphabet');
  const letters = section.cards.filter((c) => c.kind === 'letter');
  const first = letters[0]?.kind === 'letter' ? letters[0].letter : '';
  const last = letters.at(-1)?.kind === 'letter' ? (letters.at(-1) as { letter: string }).letter : '';
  return h(
    'div',
    { class: 'home' },
    alphabet && hero(ctx, {
      icon: '🔤',
      title: 'IN ORDER',
      subtitle: first ? `The alphabet, ${first} → ${last}` : 'The alphabet',
      cards: letters,
      href: deckHash(lang, sid, 'cat.alphabet'),
      quizHref: deckHash(lang, sid, 'cat.alphabet', true),
      cls: 'learn-first',
    }),
    hero(ctx, { icon: '🎲', title: 'RANDOM', subtitle: 'The alphabet, shuffled', cards: letters, href: deckHash(lang, sid, 'random'), quizHref: deckHash(lang, sid, 'random', true) }),
    h('div', { class: 'grid' }, section.categories.filter((c) => c.id !== 'alphabet').map((c) => categoryTile(ctx, section, c))),
  );
}

function readingHome(ctx: Ctx, section: SectionData): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  const all = sectionCards(section, ctx.visible);
  return h(
    'div',
    { class: 'home' },
    hero(ctx, { icon: '📚', title: 'ALL, IN ORDER', subtitle: 'Every sound and rule, deck by deck', cards: all, href: deckHash(lang, sid, 'all'), quizHref: deckHash(lang, sid, 'all', true), cls: 'learn-first' }),
    hero(ctx, { icon: '🎲', title: 'ALL, RANDOM', subtitle: 'Every sound and rule, shuffled', cards: all, href: deckHash(lang, sid, 'random') }),
    h('h2', { class: 'section-title' }, 'Decks'),
    h('div', { class: 'grid' }, section.categories.map((c) => categoryTile(ctx, section, c))),
  );
}

function englishHome(ctx: Ctx, section: SectionData): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  const wotd = section.config.wordOfTheDay ? wordOfTheDay(section, ctx.visible) : undefined;
  const unit = sid === 'phrases' ? 'phrase' : 'word';
  return h(
    'div',
    { class: 'home' },
    wotd &&
      h('button', { class: 'wotd', onclick: () => ctx.go(deckHash(lang, sid, 'wotd')) },
        h('span', { class: 'wotd-label' }, '✨ Word of the day'),
        h('span', { class: 'wotd-word' }, cardSummary(wotd, ctx).text),
        h('span', { class: 'wotd-def' }, cardSummary(wotd, ctx).sub)),
    hero(ctx, { icon: '🎲', title: 'RANDOM', subtitle: `Every English ${unit}, shuffled`, cards: section.cards, href: deckHash(lang, sid, 'random'), quizHref: deckHash(lang, sid, 'random', true) }),
    section.config.groups?.length
      ? h('div', { class: 'grid groups' }, section.config.groups.map((g) => {
          const ids = new Set(g.headings.flatMap((hd) => hd.categories));
          const cards = section.cards.filter((c) => c.categories.some((x) => ids.has(x)));
          return tile(ctx, { icon: g.icon, title: g.name, subtitle: g.subtitle, cards, href: groupHash(lang, sid, g.id), cls: 'group-tile' });
        }))
      : [h('h2', { class: 'section-title' }, 'Categories'), ...categoryGrid(ctx, section, section.categories)],
  );
}

export function sectionScreen(ctx: Ctx, sid: SectionId): Screen {
  const section = ctx.data.sections[sid]!;
  const body =
    section.config.layout === 'letters' ? lettersHome(ctx, section)
    : section.config.layout === 'reading' ? readingHome(ctx, section)
    : section.config.layout === 'english' ? englishHome(ctx, section)
    : standardHome(ctx, section);
  return { body };
}

export function groupScreen(ctx: Ctx, sid: SectionId, groupId: string): Screen | null {
  const section = ctx.data.sections[sid];
  const group = section?.config.groups?.find((g) => g.id === groupId);
  if (!section || !group) return null;
  return {
    title: `${group.icon} ${group.name}`,
    back: sectionHash(ctx.config.code, sid),
    body: h('div', { class: 'home' }, group.headings.map((hd) => [
      hd.title && h('h2', { class: 'section-title' }, hd.title),
      h('div', { class: 'grid' }, hd.categories.map((id) => section.categories.find((c) => c.id === id)).filter((c): c is CategoryDef => !!c).map((c) => categoryTile(ctx, section, c))),
    ])),
  };
}

export function menuScreen(ctx: Ctx, sid: SectionId, key: string): Screen | null {
  const menu = getMenu(ctx.data, sid, key, ctx.visible);
  if (!menu) return null;
  const lang = ctx.config.code;
  const section = ctx.data.sections[sid]!;
  const group = section.config.groups?.find((g) => g.headings.some((hd) => hd.categories.includes(key.slice(4))));
  return {
    title: `${menu.icon} ${menu.title}`,
    back: group ? groupHash(lang, sid, group.id) : sectionHash(lang, sid),
    body: h('div', { class: 'home' }, h('div', { class: 'list' }, menu.items.map((it, i) =>
      tile(ctx, { icon: it.icon, title: it.title, cards: it.cards, href: deckHash(lang, sid, it.key), quizHref: deckHash(lang, sid, it.key, true), cls: i === 0 ? 'row all' : 'row' })))),
  };
}

