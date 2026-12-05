// The Archive tab: cards taken out of the decks, with Restore.
import type { Card, SectionId } from '../types';
import { findCategory } from '../decks';
import { getArchive, restoreAll, restoreCard } from '../storage';
import type { Ctx } from './app';
import { cardSummary } from './cards';
import { buzz, h, toast } from './dom';
import type { Screen } from './home';

export function archiveScreen(ctx: Ctx): Screen {
  const lang = ctx.config.code;
  let sectionFilter: SectionId | '' = '';
  let categoryFilter = '';
  const root = h('div', { class: 'archive' });
  const head = h('header', { class: 'page-head' }, h('h1', null, 'Archive'), h('p', null, 'Cards you took out of your decks'));

  const categoryName = (card: Card, id: string): string => {
    const sec = ctx.data.sections[card.section];
    const found = sec && findCategory(sec, id);
    if (!found) return id;
    return found.sub ? `${found.cat.name}: ${found.sub.name}` : found.cat.name;
  };

  function draw() {
    const ids = getArchive(lang);
    const cards = ids.map((id) => ctx.data.byId.get(id)).filter((c): c is Card => !!c).reverse(); // newest first
    if (!cards.length) {
      root.replaceChildren(head, h('div', { class: 'empty-state' },
        h('p', { class: 'big-emoji' }, '📦'),
        h('p', null, 'Nothing archived yet.'),
        h('p', { class: 'hint' }, 'Tap 📦 Archive on any card to take it out of your decks. It will wait here until you restore it.')));
      return;
    }
    const sections = ctx.config.sections.filter((s) => cards.some((c) => c.section === s.id));
    if (sectionFilter && !sections.some((s) => s.id === sectionFilter)) sectionFilter = '';
    const inSection = cards.filter((c) => !sectionFilter || c.section === sectionFilter);
    const catIds = [...new Set(inSection.flatMap((c) => c.categories))];
    if (categoryFilter && !catIds.includes(categoryFilter)) categoryFilter = '';
    const shown = inSection.filter((c) => !categoryFilter || c.categories.includes(categoryFilter));

    root.replaceChildren(head, 
      h('div', { class: 'filters' },
        h('select', { 'aria-label': 'Section', onchange: (e: Event) => { sectionFilter = (e.target as HTMLSelectElement).value as SectionId | ''; categoryFilter = ''; draw(); } },
          h('option', { value: '' }, 'All sections'),
          sections.map((s) => h('option', { value: s.id, selected: s.id === sectionFilter }, `${s.icon} ${s.name}`))),
        h('select', { 'aria-label': 'Category', onchange: (e: Event) => { categoryFilter = (e.target as HTMLSelectElement).value; draw(); } },
          h('option', { value: '' }, 'All categories'),
          catIds.map((id) => h('option', { value: id, selected: id === categoryFilter }, categoryName(inSection.find((c) => c.categories.includes(id))!, id))))),
      h('p', { class: 'deck-status' }, `${shown.length} of ${cards.length} archived cards`),
      h('ul', { class: 'archive-list' }, shown.map((card) => {
        const s = cardSummary(card, ctx);
        const sec = ctx.config.sections.find((x) => x.id === card.section);
        return h('li', { class: 'archive-item' },
          h('div', { class: 'archive-text' },
            h('span', { class: 'target small', lang: card.lang }, s.text),
            h('span', { class: 'archive-sub' }, s.sub),
            h('span', { class: 'archive-where' }, [sec ? `${sec.icon} ${sec.name}` : '', ...card.categories.slice(0, 2).map((id) => categoryName(card, id))].filter(Boolean).join(' · '))),
          h('button', { class: 'btn small', onclick: () => {
            restoreCard(lang, card.id);
            ctx.archived.delete(card.id);
            buzz();
            toast(`Restored “${s.text}”`);
            draw();
          } }, 'Restore'));
      })),
      h('button', { class: 'btn danger', onclick: () => {
        if (!confirm(`Restore all ${cards.length} archived ${ctx.config.name} cards to your decks?`)) return;
        restoreAll(lang);
        ctx.archived.clear();
        toast('All cards restored');
        draw();
      } }, 'Restore all'),
    );
  }

  draw();
  return { body: root };
}
