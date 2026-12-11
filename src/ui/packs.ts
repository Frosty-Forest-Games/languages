// 📌 My packs: the tab with ⭐ Starred and the user's own packs, the "Add to a pack" sheet behind every
// card's 📌 button, and the pack editor (rename, remove cards, delete). Shared by every language.
import type { Card } from '../types';
import { STARRED, createPack, deletePack, nextPackName, removeFromPack, renamePack, resolveIds, togglePackCard } from '../packs';
import { getPacks, getStarred, setPacks } from '../storage';
import { packHash, type Ctx } from './app';
import { cardSummary } from './cards';
import { buzz, h, sheet, toast } from './dom';
import type { Screen } from './home';
import { icon } from './icons';

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

/** The section a card comes from, for lists: "📖 Words". */
function where(ctx: Ctx, card: Card): string {
  const sec = ctx.config.sections.find((s) => s.id === card.section);
  return sec ? `${sec.icon} ${sec.name}` : '';
}

/** The marks a card carries in lists: ⭐ starred, 📦 archived. */
function marks(ctx: Ctx, card: Card): HTMLElement | null {
  const m = [ctx.starred.has(card.id) && '⭐', ctx.archived.has(card.id) && '📦'].filter(Boolean).join(' ');
  return m ? h('span', { class: 'list-marks', 'aria-label': [ctx.starred.has(card.id) && 'starred', ctx.archived.has(card.id) && 'archived'].filter(Boolean).join(', ') }, m) : null;
}

/** A name box with a button, used to make and to rename a pack. */
function nameForm(placeholder: string, value: string, button: string, submit: (name: string) => void): HTMLFormElement {
  const input = h('input', { type: 'text', class: 'text-input', placeholder, value, maxlength: 40, 'aria-label': 'Pack name', enterkeyhint: 'done' });
  return h('form', { class: 'name-form', onsubmit: (e: Event) => { e.preventDefault(); submit(input.value); } },
    input, h('button', { class: 'btn small primary', type: 'submit' }, button));
}

/** 📌 on a card: make a new pack with the card in it, or tick the packs it should be in. */
export function pinSheet(ctx: Ctx, card: Card, onClose: () => void): void {
  const lang = ctx.config.code;
  const body = h('div', { class: 'pin-sheet' });
  const s = cardSummary(card, ctx);
  const draw = () => {
    const packs = getPacks(lang);
    body.replaceChildren(
      h('p', { class: 'pin-card' }, h('span', { class: 'target small', lang: card.lang }, s.text), ' ', h('span', { class: 'archive-sub' }, s.sub)),
      nameForm(`Name (empty = ${nextPackName(packs)})`, '', '＋ New pack', (name) => {
        const r = createPack(getPacks(lang), name, card.id);
        setPacks(lang, r.packs);
        buzz();
        toast(`Added to “${r.pack.name}”`, undefined, 2000);
        draw();
      }),
      packs.length
        ? h('ul', { class: 'pack-checks' }, packs.map((p) => h('li', null,
            h('label', { class: 'pack-check' },
              h('input', {
                type: 'checkbox',
                checked: p.cardIds.includes(card.id),
                onchange: () => {
                  setPacks(lang, togglePackCard(getPacks(lang), p.id, card.id));
                  buzz();
                  draw();
                },
              }),
              h('span', { class: 'pack-check-name' }, p.name),
              h('span', { class: 'pack-check-count' }, plural(p.cardIds.length, 'card'))))))
        : h('p', { class: 'hint' }, 'No packs yet. Make one above: this card goes straight into it.'),
    );
  };
  draw();
  sheet('Add to a pack', body, onClose);
}

/** ✏️ A pack's list view: rename it, remove single cards (✕), or delete it. `onClose(true)` when it was deleted. */
export function editPackSheet(ctx: Ctx, packId: string, onClose: (deleted: boolean) => void): void {
  const lang = ctx.config.code;
  const body = h('div', { class: 'pack-edit' });
  let deleted = false;
  let close = () => {};
  const draw = () => {
    const pack = getPacks(lang).find((p) => p.id === packId);
    if (!pack) return;
    const { cards } = resolveIds(ctx.data.byId, pack.cardIds);
    body.replaceChildren(
      nameForm('Pack name', pack.name, '✏️ Rename', (name) => {
        if (!name.trim() || name.trim() === pack.name) return;
        setPacks(lang, renamePack(getPacks(lang), packId, name));
        buzz();
        toast(`Renamed to “${name.trim()}”`, undefined, 2000);
        draw();
      }),
      h('p', { class: 'deck-status' }, plural(cards.length, 'card')),
      cards.length
        ? h('ul', { class: 'archive-list pack-list' }, cards.map((card) => {
            const s = cardSummary(card, ctx);
            return h('li', { class: `archive-item ${ctx.starred.has(card.id) ? 'is-starred' : ''}` },
              h('div', { class: 'archive-text' },
                h('span', { class: 'target small', lang: card.lang }, s.text, ' ', marks(ctx, card)),
                h('span', { class: 'archive-sub' }, s.sub),
                h('span', { class: 'archive-where' }, where(ctx, card))),
              h('button', {
                class: 'icon-btn remove-btn',
                'aria-label': `Remove “${s.text}” from this pack`,
                onclick: () => {
                  setPacks(lang, removeFromPack(getPacks(lang), packId, card.id));
                  buzz();
                  draw();
                },
              }, icon('close', 20)));
          }))
        : h('p', { class: 'hint' }, 'Empty. Tap 📌 Pack on any card to add it here.'),
      h('button', {
        class: 'btn danger',
        onclick: () => {
          if (!confirm(`Delete the pack “${pack.name}”?\n\nThe cards stay in their decks, with their stars.`)) return;
          setPacks(lang, deletePack(getPacks(lang), packId));
          deleted = true;
          buzz(15);
          toast(`Deleted “${pack.name}”`);
          close();
        },
      }, icon('trash', 18), ' Delete pack'),
    );
  };
  draw();
  close = sheet('Edit pack', body, () => onClose(deleted));
}

/** ＋ New pack from the My packs tab (empty; fill it with 📌 on any card). */
function newPackSheet(ctx: Ctx): void {
  const lang = ctx.config.code;
  const close = sheet('New pack', h('div', { class: 'pin-sheet' },
    nameForm(`Name (empty = ${nextPackName(getPacks(lang))})`, '', '＋ Make', (name) => {
      const r = createPack(getPacks(lang), name);
      setPacks(lang, r.packs);
      buzz();
      toast(`Made “${r.pack.name}”. Tap 📌 Pack on any card to fill it.`);
      close();
    }),
    h('p', { class: 'hint' }, 'Then tap 📌 Pack on any card to put it in.')), () => ctx.refresh());
}

interface RowOpts {
  emoji: string;
  title: string;
  sub: string;
  count: number;
  href: string;
  edit?: () => void;
  cls?: string;
}

function packRow(ctx: Ctx, o: RowOpts): HTMLElement {
  return h('div', { class: `tile row pack-row ${o.cls ?? ''} ${o.count ? '' : 'empty'}` },
    h('button', { class: 'tile-main', onclick: () => (o.count ? ctx.go(o.href) : toast('This pack is empty. Tap 📌 Pack on any card to add it here.')) },
      h('span', { class: 'tile-emoji', 'aria-hidden': 'true' }, o.emoji),
      h('span', { class: 'tile-text' }, h('span', { class: 'tile-title' }, o.title), h('span', { class: 'tile-sub' }, o.sub)),
      h('span', { class: 'tile-count' }, String(o.count))),
    o.edit && h('button', { class: 'tile-edit', 'aria-label': `Edit “${o.title}”: rename, remove cards, delete`, onclick: o.edit }, icon('edit', 18)));
}

/** The 📌 My packs tab: ⭐ Starred (when there are any), then the user's packs. */
export function packsScreen(ctx: Ctx): Screen {
  const lang = ctx.config.code;
  const starred = resolveIds(ctx.data.byId, getStarred(lang)).cards;
  const starredActive = starred.filter((c) => !ctx.archived.has(c.id));
  const packs = getPacks(lang);
  const body = h('div', { class: 'home' },
    h('header', { class: 'page-head' }, h('h1', null, 'My packs'), h('p', null, `Your own stacks of cards from anywhere in ${ctx.config.name}`)),
    // Hidden while empty. Archived cards keep their star but aren't in ⭐ Starred, so they don't count.
    starredActive.length > 0 && packRow(ctx, {
      emoji: '⭐',
      title: 'Starred',
      sub: `Every card you starred${starred.length > starredActive.length ? ` · ${starred.length - starredActive.length} archived` : ''}`,
      count: starredActive.length,
      href: packHash(lang, STARRED),
      cls: 'starred-row',
    }),
    h('h2', { class: 'section-title' }, '📌 My packs'),
    packs.length
      ? h('div', { class: 'list' }, packs.map((p) => {
          const { cards } = resolveIds(ctx.data.byId, p.cardIds);
          const archived = cards.filter((c) => ctx.archived.has(c.id)).length;
          return packRow(ctx, {
            emoji: '📌',
            title: p.name,
            sub: `${plural(cards.length, 'card')}${archived ? ` · ${archived} archived` : ''}`,
            count: cards.length,
            href: packHash(lang, p.id),
            edit: () => editPackSheet(ctx, p.id, () => ctx.refresh()),
          });
        }))
      : h('div', { class: 'empty-state small' },
          h('p', null, 'No packs yet.'),
          h('p', { class: 'hint' }, 'Tap 📌 Pack on any card to put it in a pack. A pack can mix cards from every section.')),
    h('button', { class: 'btn new-pack-btn', onclick: () => newPackSheet(ctx) }, '＋ New pack'),
  );
  return { body };
}
