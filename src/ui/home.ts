// The home screen of each tab, the English General/Specialist grids, and sub-deck lists.
import type { Card, CategoryDef, SectionId } from '../types';
import type { SectionData } from '../data';
import { categoryCards, getMenu, learnFirstCards, sectionCards, wordOfTheDay } from '../decks';
import { deckHash, groupHash, menuHash, sectionHash, type Ctx } from './app';
import { cardSummary } from './cards';
import { h, toast, type Child } from './dom';
import { quizOn } from '../quiz';
import { icon, type IconName } from './icons';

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

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

function quizButton(ctx: Ctx, href: string, cls: string, label = true): HTMLElement | null {
  if (!quizOn(ctx.config)) return null;
  return h('button', { class: cls, 'aria-label': 'Start a quiz', onclick: (e: Event) => { e.stopPropagation(); ctx.go(href); } }, icon('quiz', 16), label && h('span', null, 'Quiz'));
}

// ---------- Big feature cards (Learn First, Random…) ----------

interface FeatureOpts {
  icon: IconName;
  title: string;
  subtitle: string;
  cards: Card[];
  href: string;
  quizHref?: string;
  primary?: boolean;
}

function feature(ctx: Ctx, o: FeatureOpts): HTMLElement {
  const n = counts(ctx, o.cards);
  const empty = n.active + n.archived === 0;
  return h(
    'div',
    { class: `feature ${o.primary ? 'primary' : ''} ${empty ? 'empty' : ''}` },
    h(
      'button',
      { class: 'feature-main', onclick: () => (empty ? toast('No cards here yet.') : ctx.go(o.href)) },
      o.primary && h('span', { class: 'feature-motif', lang: ctx.config.code, 'aria-hidden': 'true' }, ctx.config.motif),
      h('span', { class: 'feature-icon' }, icon(o.icon, 24)),
      h('span', { class: 'feature-text' },
        h('span', { class: 'feature-title' }, o.title),
        h('span', { class: 'feature-sub' }, o.subtitle)),
      h('span', { class: 'feature-count' }, empty ? 'Coming soon' : `${plural(n.active, 'card')}${n.archived ? ` · ${n.archived} archived` : ''}`),
    ),
    o.quizHref && n.active > 1 && quizButton(ctx, o.quizHref, 'feature-quiz'),
  );
}

// ---------- Category tiles ----------

interface TileOpts {
  emoji: string;
  title: string;
  subtitle?: string;
  cards: Card[];
  href: string;
  quizHref?: string;
  cls?: string;
}

function tile(ctx: Ctx, o: TileOpts): HTMLElement {
  const n = counts(ctx, o.cards);
  const empty = n.active + n.archived === 0;
  return h(
    'div',
    { class: `tile ${o.cls ?? ''} ${empty ? 'empty' : ''}` },
    h(
      'button',
      { class: 'tile-main', onclick: () => (empty ? toast('No cards here yet.') : ctx.go(o.href)) },
      h('span', { class: 'tile-emoji', 'aria-hidden': 'true' }, o.emoji),
      h('span', { class: 'tile-text' },
        h('span', { class: 'tile-title' }, o.title),
        o.subtitle && h('span', { class: 'tile-sub' }, o.subtitle)),
      h('span', { class: 'tile-count' }, empty ? '—' : String(n.active)),
    ),
    o.quizHref && n.active > 1 && quizButton(ctx, o.quizHref, 'tile-quiz', false),
  );
}

function categoryTile(ctx: Ctx, section: SectionData, cat: CategoryDef): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  return tile(ctx, {
    emoji: cat.icon,
    title: cat.name,
    cards: categoryCards(section, cat, ctx.visible),
    href: cat.subdecks?.length ? menuHash(lang, sid, `cat.${cat.id}`) : deckHash(lang, sid, `cat.${cat.id}`),
    quizHref: deckHash(lang, sid, `cat.${cat.id}`, true),
    cls: cat.pinned ? 'pinned' : '',
  });
}

function categoryGrid(ctx: Ctx, section: SectionData, cats: CategoryDef[]): Child[] {
  const pinned = cats.filter((c) => c.pinned);
  const rest = cats.filter((c) => !c.pinned);
  return [
    pinned.length > 0 && h('div', { class: 'grid pinned-grid' }, pinned.map((c) => categoryTile(ctx, section, c))),
    h('div', { class: 'grid' }, rest.map((c) => categoryTile(ctx, section, c))),
  ];
}

function pageHead(title: string, sub: string): HTMLElement {
  return h('header', { class: 'page-head' }, h('h1', null, title), h('p', null, sub));
}

const sectionTitle = (text: string) => h('h2', { class: 'section-title' }, text);

// ---------- Tab home screens ----------

function standardHome(ctx: Ctx, section: SectionData): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  const lf = section.config.learnFirst;
  const unit = sid === 'phrases' ? 'phrase' : 'word';
  return h(
    'div',
    { class: 'home' },
    pageHead(section.config.name, `${ctx.config.nativeName} · ${plural(section.cards.filter(ctx.visible).length, unit)}`),
    lf && feature(ctx, {
      icon: 'star',
      title: lf.title,
      subtitle: lf.subtitle,
      cards: learnFirstCards(section, ctx.visible),
      href: lf.decks.length > 1 ? menuHash(lang, sid, 'lf') : deckHash(lang, sid, 'lf'),
      quizHref: deckHash(lang, sid, 'lf', true),
      primary: true,
    }),
    feature(ctx, {
      icon: 'dice',
      title: 'Random',
      subtitle: `Every ${unit}, shuffled`,
      cards: section.cards,
      href: deckHash(lang, sid, 'random'),
      quizHref: deckHash(lang, sid, 'random', true),
    }),
    sectionTitle('Categories'),
    categoryGrid(ctx, section, section.categories),
  );
}

function lettersHome(ctx: Ctx, section: SectionData): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  const letters = section.cards.filter((c): c is Extract<Card, { kind: 'letter' }> => c.kind === 'letter');
  const range = letters.length ? `${letters[0].letter} → ${letters.at(-1)!.letter}` : '';
  return h(
    'div',
    { class: 'home' },
    pageHead(section.config.name, `${ctx.config.nativeName} · ${plural(letters.length, 'letter')}`),
    feature(ctx, {
      icon: 'ordered',
      title: 'The alphabet, in order',
      subtitle: range,
      cards: letters,
      href: deckHash(lang, sid, 'cat.alphabet'),
      quizHref: deckHash(lang, sid, 'cat.alphabet', true),
      primary: true,
    }),
    feature(ctx, { icon: 'dice', title: 'Random', subtitle: 'The alphabet, shuffled', cards: letters, href: deckHash(lang, sid, 'random'), quizHref: deckHash(lang, sid, 'random', true) }),
    sectionTitle('More'),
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
    pageHead(section.config.name, `How ${ctx.config.name} sounds · ${plural(all.length, 'rule')}`),
    feature(ctx, { icon: 'ordered', title: 'All, in order', subtitle: 'Every sound and rule, deck by deck', cards: all, href: deckHash(lang, sid, 'all'), quizHref: deckHash(lang, sid, 'all', true), primary: true }),
    feature(ctx, { icon: 'dice', title: 'All, random', subtitle: 'Every sound and rule, shuffled', cards: all, href: deckHash(lang, sid, 'random') }),
    sectionTitle('Decks'),
    h('div', { class: 'grid' }, section.categories.map((c) => categoryTile(ctx, section, c))),
  );
}

function englishHome(ctx: Ctx, section: SectionData): HTMLElement {
  const lang = ctx.config.code;
  const sid = section.config.id;
  const wotd = section.config.wordOfTheDay ? wordOfTheDay(section, ctx.visible) : undefined;
  const unit = sid === 'phrases' ? 'phrase' : 'word';
  const summary = wotd && cardSummary(wotd, ctx);
  return h(
    'div',
    { class: 'home' },
    pageHead(section.config.name, `Rare and precise ${unit}s · ${plural(section.cards.length, unit)}`),
    wotd && summary &&
      h('button', { class: 'wotd', onclick: () => ctx.go(deckHash(lang, sid, 'wotd')) },
        h('span', { class: 'feature-motif', 'aria-hidden': 'true' }, ctx.config.motif),
        h('span', { class: 'wotd-label' }, icon('sparkle', 16), 'Word of the day'),
        h('span', { class: 'wotd-word' }, summary.text),
        h('span', { class: 'wotd-def' }, summary.sub)),
    feature(ctx, { icon: 'dice', title: 'Random', subtitle: `Every ${unit}, shuffled`, cards: section.cards, href: deckHash(lang, sid, 'random'), quizHref: deckHash(lang, sid, 'random', true) }),
    section.config.groups?.length
      ? [sectionTitle('Decks'), h('div', { class: 'grid groups' }, section.config.groups.map((g) => {
          const ids = new Set(g.headings.flatMap((hd) => hd.categories));
          const cards = section.cards.filter((c) => c.categories.some((x) => ids.has(x)));
          return tile(ctx, { emoji: g.icon, title: g.name, subtitle: g.subtitle, cards, href: groupHash(lang, sid, g.id), cls: 'group-tile' });
        }))]
      : [sectionTitle('Categories'), ...categoryGrid(ctx, section, section.categories)],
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
    title: group.name,
    back: sectionHash(ctx.config.code, sid),
    body: h('div', { class: 'home' }, group.headings.map((hd) => [
      hd.title && sectionTitle(hd.title),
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
  const [first, ...rest] = menu.items;
  return {
    title: menu.title,
    back: group ? groupHash(lang, sid, group.id) : sectionHash(lang, sid),
    body: h('div', { class: 'home' },
      feature(ctx, { icon: 'layers', title: key === 'lf' ? 'All, in order' : `All ${menu.title.toLowerCase()}`, subtitle: `Every card in ${menu.title}`, cards: first.cards, href: deckHash(lang, sid, first.key), quizHref: deckHash(lang, sid, first.key, true), primary: true }),
      sectionTitle(key === 'lf' ? 'Step by step' : 'Decks'),
      h('div', { class: 'list' }, rest.map((it) =>
        tile(ctx, { emoji: it.icon, title: it.title, cards: it.cards, href: deckHash(lang, sid, it.key), quizHref: deckHash(lang, sid, it.key, true), cls: 'row' })))),
  };
}
