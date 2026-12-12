// 🔍 The search screen: one language, every deck, live as you type. Tapping a result opens the card
// on its own (#/<lang>/search/card/<id>), with all the usual buttons; Back comes here with the query kept.
import type { Card, SectionId } from '../types';
import type { LangData } from '../data';
import { findCategory } from '../decks';
import { isVerb } from '../verbs';
import { inAnyPack } from '../packs';
import { buildIndex, search, searchPacks, type Hit, type SearchIndex } from '../search';
import { getPacks } from '../storage';
import { packHash, sectionHash, type Ctx, type Route } from './app';
import { cardSummary } from './cards';
import { h } from './dom';
import type { Screen } from './home';
import { icon } from './icons';

type Filter = 'all' | SectionId;

/** Kept while the app is open, so Back from a card shows the same results. */
const state = { query: '', filter: 'all' as Filter, back: '', lang: '' };

const indexes = new WeakMap<LangData, SearchIndex>();
function indexFor(data: LangData): SearchIndex {
  let ix = indexes.get(data);
  if (!ix) {
    ix = buildIndex(data.cards);
    indexes.set(data, ix);
  }
  return ix;
}

export const searchHash = (lang: string) => `#/${lang}/search`;
export const foundHash = (lang: string, id: string) => `#/${lang}/search/card/${encodeURIComponent(id)}`;

/**
 * Called by the 🔍 button: remembers where search was opened from (for Back), and starts on that
 * tab's filter (Words, Phrases, Letters, Reading). A new language starts with an empty query.
 */
export function openSearch(ctx: Ctx, route: Route, from: string): string {
  const lang = ctx.config.code;
  if (state.lang !== lang) {
    state.query = '';
    state.lang = lang;
  }
  if (!/\/search(\/|$)/.test(from)) state.back = from; // from a search result: keep the first Back
  const section = 'section' in route ? route.section : undefined;
  state.filter = section && ctx.config.sections.some((s) => s.id === section) ? section : 'all';
  return searchHash(lang);
}

const LIMIT = 60;

/** The small type icon: word, verb, phrase, story, letter, reading rule. */
function typeOf(card: Card): { icon: string; name: string } {
  if (card.kind === 'letter') return { icon: '🔠', name: 'Letter' };
  if (card.kind === 'reading') return { icon: '🔈', name: 'Reading' };
  if (card.kind === 'word' && (card as { type?: string }).type === 'story') return { icon: '📜', name: 'Story' };
  if (card.kind === 'word' && isVerb(card)) return { icon: '📖', name: 'Verb' };
  if (card.section === 'phrases') return { icon: '💬', name: 'Phrase' };
  return { icon: '🔤', name: 'Word' };
}

function categoryName(ctx: Ctx, card: Card): string {
  const sec = ctx.data.sections[card.section];
  for (const id of card.categories) {
    const found = sec && findCategory(sec, id);
    if (found) return found.sub ? `${found.cat.name}: ${found.sub.name}` : found.cat.name;
  }
  if (card.kind === 'word' && card.learnFirst) return sec?.config.learnFirst?.title ?? 'Learn first';
  return sec?.config.name ?? '';
}

function meaningOf(ctx: Ctx, card: Card): string {
  if (card.kind === 'word') return [card.en, card.ru].filter(Boolean).join(' · ');
  if (card.kind === 'english') return card.ru;
  return cardSummary(card, ctx).sub;
}

export function searchScreen(ctx: Ctx): Screen {
  const lang = ctx.config.code;
  if (state.lang !== lang) {
    state.query = '';
    state.filter = 'all';
    state.lang = lang;
  }
  if (state.filter !== 'all' && !ctx.config.sections.some((s) => s.id === state.filter)) state.filter = 'all';
  const index = indexFor(ctx.data);
  const packs = getPacks(lang);
  let shown = LIMIT;

  const input = h('input', {
    type: 'search',
    class: 'text-input search-input',
    placeholder: `Search ${ctx.config.name}, English or Russian`,
    value: state.query,
    'aria-label': 'Search',
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    enterkeyhint: 'search',
    oninput: () => {
      state.query = input.value;
      shown = LIMIT;
      drawResults();
    },
    onkeydown: (e: KeyboardEvent) => {
      if (e.key === 'Enter') input.blur(); // closes the phone keyboard to see the results
    },
  });
  const clear = h('button', {
    class: 'icon-btn search-clear',
    'aria-label': 'Clear the search',
    onclick: () => {
      input.value = '';
      state.query = '';
      drawResults();
      input.focus();
    },
  }, icon('close', 20));

  const filters = h('div', { class: 'segmented search-filters', role: 'tablist' });
  const results = h('div', { class: 'search-results' });

  function drawFilters() {
    const tabs: { id: Filter; name: string }[] = [{ id: 'all', name: 'All' }, ...ctx.config.sections.map((s) => ({ id: s.id as Filter, name: s.name }))];
    filters.replaceChildren(...tabs.map((t) => h('button', {
      role: 'tab',
      'aria-selected': String(state.filter === t.id),
      class: state.filter === t.id ? 'on' : '',
      onclick: () => {
        state.filter = t.id;
        shown = LIMIT;
        drawFilters();
        drawResults();
      },
    }, t.name)));
  }

  function resultRow(hit: Hit): HTMLElement {
    const card = hit.card;
    const s = cardSummary(card, ctx);
    const type = typeOf(card);
    const marks = [
      ctx.starred.has(card.id) && '⭐',
      inAnyPack(packs, card.id) && '📌',
      ctx.archived.has(card.id) && '📦',
    ].filter(Boolean).join(' ');
    return h('li', null, h('button', { class: `search-item ${ctx.archived.has(card.id) ? 'is-archived' : ''}`, onclick: () => ctx.go(foundHash(lang, card.id)) },
      h('span', { class: 'search-type', title: type.name, 'aria-label': type.name }, type.icon),
      h('span', { class: 'search-text' },
        h('span', { class: 'target small', lang: card.lang }, s.text),
        hit.via && h('span', { class: 'search-via', lang: card.lang }, `→ ${hit.via}`),
        h('span', { class: 'search-meaning' }, meaningOf(ctx, card)),
        h('span', { class: 'search-where' }, categoryName(ctx, card))),
      marks && h('span', { class: 'search-marks' }, marks)));
  }

  function drawResults() {
    clear.hidden = !state.query;
    const q = state.query.trim();
    if (!q) {
      results.replaceChildren(h('p', { class: 'hint search-hint' }, 'Type a word in any of the three languages. Accents don’t matter: “cafe” finds “café”.'));
      return;
    }
    const hits = search(index, q, (c) => ctx.visible(c) && (state.filter === 'all' || c.section === state.filter));
    const packHits = state.filter === 'all' ? searchPacks(packs, q) : [];
    if (!hits.length && !packHits.length) {
      results.replaceChildren(h('div', { class: 'empty-state search-empty' }, h('p', { class: 'big-emoji' }, '🔍'), h('p', null, 'No results')));
      return;
    }
    results.replaceChildren(
      h('p', { class: 'deck-status' }, `${hits.length} ${hits.length === 1 ? 'card' : 'cards'}${packHits.length ? ` · ${packHits.length} ${packHits.length === 1 ? 'pack' : 'packs'}` : ''}`),
      h('ul', { class: 'search-list' },
        packHits.map((p) => h('li', null, h('button', { class: 'search-item', onclick: () => ctx.go(packHash(lang, p.id)) },
          h('span', { class: 'search-type', title: 'My pack' }, '📌'),
          h('span', { class: 'search-text' },
            h('span', { class: 'search-pack' }, p.name),
            h('span', { class: 'search-where' }, `My pack · ${p.cardIds.length} ${p.cardIds.length === 1 ? 'card' : 'cards'}`))))),
        hits.slice(0, shown).map(resultRow)),
      hits.length > shown ? h('button', { class: 'btn', onclick: () => { shown += LIMIT; drawResults(); } }, `Show more (${hits.length - shown} left)`) : '',
    );
  }

  drawFilters();
  drawResults();
  const body = h('div', { class: 'search' },
    h('div', { class: 'search-box' }, icon('search', 20), input, clear),
    filters,
    results);

  return {
    title: 'Search',
    back: state.back || sectionHash(lang, ctx.config.sections[0].id),
    body,
    hideTabs: true,
    // Keyboard ready. Coming back from a card, the query is kept and the keyboard stays closed.
    mounted: () => {
      if (!state.query) input.focus();
    },
  };
}
