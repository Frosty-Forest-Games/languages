// "My languages": which languages appear in the language menu, and in what order (plan §3).
// Drag a row by its handle to move it (or use the arrow keys on the handle); the switch hides or
// shows the language. Saved on every change.
import type { LangCode } from '../types';
import { configs, myLanguages } from '../data';
import { setLangChoice } from '../storage';
import type { Ctx } from './app';
import { buzz, h, toast } from './dom';
import { flag } from './icons';
import type { Screen } from './home';

export function languagesScreen(ctx: Ctx, back: string): Screen {
  const { all, active } = myLanguages();
  const off = new Set<LangCode>(all.filter((c) => !active.includes(c)));
  const list = h('ul', { class: 'my-langs' });

  const order = (): LangCode[] => [...list.children].map((li) => (li as HTMLElement).dataset.code as LangCode);
  const save = () => setLangChoice({ order: order(), off: [...off] });
  const status = h('p', { class: 'deck-status' });
  const count = () => { status.textContent = `${all.length - off.size} of ${all.length} languages in the language menu`; };

  function startDrag(e: PointerEvent, li: HTMLElement) {
    e.preventDefault();
    li.classList.add('dragging');
    // Listen on the whole page: moving the row in the list would end a pointer capture on the handle.
    const id = e.pointerId;
    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== id) return;
      const others = [...list.children].filter((x) => x !== li) as HTMLElement[];
      const before = others.find((x) => { const r = x.getBoundingClientRect(); return ev.clientY < r.top + r.height / 2; });
      if (before !== li.nextElementSibling) { list.insertBefore(li, before ?? null); buzz(5); }
    };
    const end = (ev: PointerEvent) => {
      if (ev.pointerId !== id) return;
      li.classList.remove('dragging');
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', end);
      document.removeEventListener('pointercancel', end);
      save();
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', end);
    document.addEventListener('pointercancel', end);
  }

  function keyMove(e: KeyboardEvent, li: HTMLElement, handle: HTMLElement) {
    if (e.key === 'ArrowUp' && li.previousElementSibling) list.insertBefore(li, li.previousElementSibling);
    else if (e.key === 'ArrowDown' && li.nextElementSibling) list.insertBefore(li.nextElementSibling, li);
    else return;
    e.preventDefault();
    handle.focus();
    save();
  }

  for (const code of all) {
    const c = configs[code];
    const handle = h('button', { class: 'drag-handle', 'aria-label': `Move ${c.name} (drag, or use the arrow keys)` }, '⠿');
    const sw = h('input', {
      type: 'checkbox', class: 'switch', checked: !off.has(code), 'aria-label': `Show ${c.name} in the language menu`,
      onchange: (e: Event) => {
        const input = e.target as HTMLInputElement;
        if (!input.checked && all.length - off.size <= 1) {
          input.checked = true;
          toast('Keep at least one language.');
          return;
        }
        if (input.checked) off.delete(code);
        else off.add(code);
        li.classList.toggle('is-off', !input.checked);
        save();
        count();
        buzz();
      },
    });
    const li = h('li', { class: `my-lang ${off.has(code) ? 'is-off' : ''}`, 'data-code': code },
      handle, flag(code, 32),
      h('span', { class: 'lang-names' }, h('strong', null, c.name), h('small', { lang: code }, c.nativeName)),
      sw);
    handle.addEventListener('pointerdown', (e) => startDrag(e as PointerEvent, li));
    handle.addEventListener('keydown', (e) => keyMove(e as KeyboardEvent, li, handle));
    list.append(li);
  }
  count();

  const body = h('div', { class: 'settings' },
    h('header', { class: 'page-head' }, h('p', null, 'Switch on the languages you study. Only those appear in the language menu. Drag ⠿ to change the order.')),
    status,
    list,
    h('p', { class: 'hint about' }, `Currently open: ${ctx.config.flag} ${ctx.config.name}. New languages added later appear switched on.`));
  return { title: 'My languages', back, body, hideTabs: true };
}
