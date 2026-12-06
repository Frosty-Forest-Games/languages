// "Cards to check": every card not yet checked by a native speaker, with the doubts noted in the
// data. The list can be copied or shared as text, to send to someone who speaks the language.
import type { Card, SectionId } from '../types';
import { findCategory } from '../decks';
import { reviewText, type ReviewGroup } from '../review';
import type { Ctx } from './app';
import { cardSummary, renderFull, rich } from './cards';
import { buzz, h, sheet, toast } from './dom';
import type { Screen } from './home';

/** The deck a card is listed under: its Learn First deck, else its first category. */
function groupName(ctx: Ctx, card: Card): string {
  const sec = ctx.data.sections[card.section];
  const secName = ctx.config.sections.find((s) => s.id === card.section)?.name ?? card.section;
  const lf = 'learnFirst' in card ? card.learnFirst : undefined;
  if (lf && sec?.config.learnFirst) {
    const d = sec.config.learnFirst.decks.find((x) => x.id === lf.deck);
    return `${secName} · ${sec.config.learnFirst.title}${d && sec.config.learnFirst.decks.length > 1 ? `: ${d.name}` : ''}`;
  }
  const id = card.categories[0];
  const found = sec && id ? findCategory(sec, id) : undefined;
  if (!found) return secName;
  return `${secName} · ${found.sub ? `${found.cat.name}: ${found.sub.name}` : found.cat.name}`;
}

export function checkScreen(ctx: Ctx, back: string): Screen {
  const config = ctx.config;
  let sectionFilter: SectionId | '' = '';
  let onlyDoubts = false;
  const root = h('div', { class: 'archive check' });
  const all = ctx.data.cards.filter((c) => !c.verified && !c.generated);

  function groups(cards: Card[]): ReviewGroup[] {
    const map = new Map<string, Card[]>();
    for (const c of cards) {
      const g = groupName(ctx, c);
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(c);
    }
    return [...map].map(([title, list]) => ({ title, cards: list }));
  }

  function draw() {
    const head = h('header', { class: 'page-head' },
      h('p', null, `${config.name} cards not yet checked by a native speaker. Copy the list and send it to someone who speaks the language.`));
    if (!all.length) {
      root.replaceChildren(head, h('div', { class: 'empty-state' }, h('p', { class: 'big-emoji' }, '✅'), h('p', null, 'Every card has been checked.')));
      return;
    }
    const sections = config.sections.filter((s) => all.some((c) => c.section === s.id));
    const shown = all.filter((c) => (!sectionFilter || c.section === sectionFilter) && (!onlyDoubts || c.doubt));
    const doubts = shown.filter((c) => c.doubt).length;
    const gs = groups(shown);
    const text = () => reviewText(`${config.flag} ${config.name}: ${shown.length} cards to check${onlyDoubts ? ' (only those with a question)' : ''}`, gs, config.variants ?? []);

    const copy = async () => {
      try {
        await navigator.clipboard.writeText(text());
        buzz();
        toast(`Copied ${shown.length} cards. Paste them into a message or email.`);
      } catch {
        toast("Couldn't copy on this device. Try Share instead.");
      }
    };
    const share = async () => {
      try { await navigator.share({ title: `${config.name}: cards to check`, text: text() }); } catch { /* closed */ }
    };

    root.replaceChildren(head,
      h('div', { class: 'filters' },
        h('select', { 'aria-label': 'Section', onchange: (e: Event) => { sectionFilter = (e.target as HTMLSelectElement).value as SectionId | ''; draw(); } },
          h('option', { value: '' }, 'All sections'),
          sections.map((s) => h('option', { value: s.id, selected: s.id === sectionFilter }, `${s.icon} ${s.name}`)))),
      h('label', { class: 'toggle-row' },
        h('span', { class: 'toggle-text' }, 'Only cards with a question', h('small', null, 'Cards where something is uncertain and noted.')),
        h('input', { type: 'checkbox', class: 'switch', checked: onlyDoubts, onchange: (e: Event) => { onlyDoubts = (e.target as HTMLInputElement).checked; draw(); } })),
      h('p', { class: 'deck-status' }, `${shown.length} cards · ${doubts} with a question`),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn primary', onclick: copy }, 'Copy list'),
        'share' in navigator && h('button', { class: 'btn', onclick: share }, 'Share')),
      ...gs.flatMap((g) => [
        h('h3', { class: 'group-title' }, `${g.title} (${g.cards.length})`),
        h('ul', { class: 'archive-list' }, g.cards.map((card) => {
          const s = cardSummary(card, ctx);
          return h('li', { class: 'archive-item check-item', role: 'button', tabindex: 0, onclick: () => sheet(s.text, h('div', { class: 'sheet-card' }, renderFull(card, ctx))) },
            h('div', { class: 'archive-text' },
              h('span', { class: 'target small', lang: card.lang }, s.text),
              h('span', { class: 'archive-sub' }, s.sub),
              card.doubt && rich(card.doubt, card.lang, 'doubt')));
        })),
      ]),
    );
  }

  draw();
  return { title: 'Cards to check', back, body: root, hideTabs: true };
}
