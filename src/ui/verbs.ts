// Verb cards: the verbal noun and tag under the big word, and the 📖 Forms panel (a bottom sheet
// with a tab per tense and a row per person). Shared by every language that has "conjugation" in its config.
import type { ConjugationConfig, WordCard } from '../types';
import { verbTables, type VerbTable } from '../verbs';
import { audioUrl } from '../data';
import { play } from './audio';
import { h, sheet } from './dom';

type Rich = (text: string | undefined, lang: string, cls?: string) => HTMLElement | null;

/** Under the big word: "წერა · to write · писать", a small tag, and the 📖 Forms button. */
export function verbHero(card: WordCard, conj: ConjugationConfig | undefined, rich: Rich): HTMLElement {
  const n = card.noun;
  const tag = card.verbTag ? conj?.tags?.[card.verbTag] : undefined;
  const tables = conj ? verbTables(card, conj) : null;
  const hasForms = !!tables && (tables.main.length > 0 || tables.more.length > 0);
  return h('div', { class: 'verb-hero' },
    n && h('div', { class: 'verb-noun' },
      h('span', { class: 'target small', lang: card.lang }, n.text),
      h('span', { class: 'reading-inline', lang: 'ru' }, n.soundRu),
      h('span', { class: 'verb-noun-meaning' }, n.en, ' · ', h('span', { lang: 'ru' }, n.ru))),
    (tag || hasForms) && h('div', { class: 'verb-actions' },
      tag && h('span', { class: `tag-pill verb-tag tag-${card.verbTag}`, title: tag.ru, lang: 'en' }, tag.name),
      hasForms && h('button', {
        class: 'btn forms-btn',
        onclick: (e: Event) => { e.stopPropagation(); openForms(card, conj!, rich); },
      }, '📖 Forms')));
}

function table(card: WordCard, t: VerbTable, rich: Rich): HTMLElement {
  return h('div', { class: 'verb-table' },
    h('ul', { class: 'verb-rows' }, t.rows.map((r) => {
      const can = !!audioUrl(r.audio);
      return h('li', null, h(can ? 'button' : 'div', {
        class: 'verb-row',
        'aria-label': can ? `Play: ${r.form.text}, ${r.form.en}` : undefined,
        onclick: can ? () => play(r.audio) : undefined,
      },
        h('span', { class: 'verb-person' },
          r.pronoun && h('span', { class: 'target small', lang: card.lang }, r.pronoun.text),
          r.pronoun && h('span', { class: 'reading-inline', lang: 'ru' }, r.pronoun.soundRu),
          h('small', null, r.en, ' · ', h('span', { lang: 'ru' }, r.ru))),
        h('span', { class: 'verb-form' },
          h('span', { class: 'target small', lang: card.lang }, r.form.text, can && h('span', { class: 'verb-play', 'aria-hidden': 'true' }, ' 🔊')),
          h('span', { class: 'verb-sounds' },
            h('span', { class: 'reading-inline', lang: 'ru' }, r.form.soundRu),
            h('span', { class: 'verb-sound-en' }, r.form.soundEn)),
          h('span', { class: 'verb-meaning' }, r.form.en, ' · ', h('span', { lang: 'ru' }, r.form.ru)))));
    })),
    rich(t.note, card.lang, 'verb-note'));
}

/** The 📖 Forms sheet: tabs for the main tenses, then "More tenses ▾" (collapsed). */
export function openForms(card: WordCard, conj: ConjugationConfig, rich: Rich): () => void {
  const { main, more, later } = verbTables(card, conj);
  let current = 0;
  const panel = h('div', { class: 'verb-panel', role: 'tabpanel' });
  const tabs = main.map((t, i) =>
    h('button', { role: 'tab', class: i === 0 ? 'on' : '', 'aria-selected': String(i === 0), onclick: () => select(i) }, t.name));
  function select(i: number) {
    current = i;
    tabs.forEach((b, j) => {
      b.classList.toggle('on', j === current);
      b.setAttribute('aria-selected', String(j === current));
    });
    panel.replaceChildren(table(card, main[current], rich));
  }
  if (main.length) select(0);
  const body = h('div', { class: 'verb-sheet' },
    h('div', { class: 'verb-title' },
      h('span', { class: 'target', lang: card.lang }, card.text),
      card.noun && h('span', { class: 'verb-noun-meaning' }, card.noun.en)),
    main.length > 1 && h('div', { class: 'segmented verb-tabs', role: 'tablist' }, tabs),
    main.length > 0 && panel,
    h('details', { class: 'more-tenses' },
      h('summary', null, 'More tenses'),
      more.map((t) => h('section', null, h('h3', null, t.name, ' · ', h('span', { lang: 'ru' }, t.ru)), table(card, t, rich))),
      later.length > 0 && h('p', { class: 'hint' }, `${later.join(', ')}: coming later.`)));
  return sheet(`📖 Forms`, body, undefined, 'forms-sheet');
}
