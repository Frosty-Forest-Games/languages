import { icon } from './icons';

// A tiny helper to build HTML elements in code: h('button', { class: 'x', onclick }, 'Label').

export type Child = Node | string | number | null | undefined | false | Child[];
type Props = Record<string, unknown> | null | undefined;

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props?: Props, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (props) {
    for (const [key, value] of Object.entries(props)) {
      if (value === undefined || value === null || value === false) continue;
      if (key.startsWith('on') && typeof value === 'function') {
        el.addEventListener(key.slice(2), value as EventListener);
      } else if (key === 'class') {
        el.className = String(value);
      } else if (key === 'style' && typeof value === 'object') {
        Object.assign(el.style, value);
      } else if (key in el && typeof value !== 'string') {
        (el as unknown as Record<string, unknown>)[key] = value;
      } else {
        el.setAttribute(key, value === true ? '' : String(value));
      }
    }
  }
  append(el, children);
  return el;
}

export function append(el: Node, children: Child[]): void {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    if (Array.isArray(c)) append(el, c);
    else el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
  }
}

/** Light haptic feedback where the phone supports it. */
export function buzz(ms = 8): void {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* not supported */
  }
}

let toastTimer: number | undefined;

/** A short message at the bottom of the screen, with an optional action (e.g. Undo). */
export function toast(message: string, action?: { label: string; run: () => void }, ms = 4000): void {
  document.querySelector('.toast')?.remove();
  window.clearTimeout(toastTimer);
  const el = h(
    'div',
    { class: 'toast', role: 'status' },
    h('span', null, message),
    action &&
      h('button', {
        class: 'toast-action',
        onclick: () => {
          el.remove();
          action.run();
        },
      }, action.label),
  );
  document.body.appendChild(el);
  toastTimer = window.setTimeout(() => el.remove(), ms);
}

/**
 * A sheet that slides up from the bottom. ✕, a tap outside, Escape or a swipe down closes it.
 * Returns a function that closes it.
 */
export function sheet(title: string, body: Node, onClose?: () => void, cls = ''): () => void {
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    backdrop.remove();
    document.removeEventListener('keydown', onKey);
    onClose?.();
  };
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
  const panel = h('div', { class: `sheet ${cls}`.trim(), role: 'dialog', 'aria-label': title },
    h('div', { class: 'sheet-grabber', 'aria-hidden': 'true' }),
    h('div', { class: 'sheet-head' }, h('h2', null, title), h('button', { class: 'icon-btn', 'aria-label': 'Close', onclick: close }, icon('close', 22))),
    body,
  );
  const backdrop = h('div', { class: 'sheet-backdrop', onclick: (e: Event) => e.target === backdrop && close() }, panel);
  swipeDownToClose(panel, close);
  document.addEventListener('keydown', onKey);
  document.body.appendChild(backdrop);
  return close;
}

/** Drag the sheet down from its top (when it isn't scrolled) to close it. */
function swipeDownToClose(panel: HTMLElement, close: () => void): void {
  let y0: number | null = null;
  let dy = 0;
  panel.addEventListener('touchstart', (e) => {
    y0 = panel.scrollTop <= 0 ? e.touches[0].clientY : null;
    dy = 0;
  }, { passive: true });
  panel.addEventListener('touchmove', (e) => {
    if (y0 === null) return;
    dy = e.touches[0].clientY - y0;
    if (dy < 0) { y0 = null; panel.style.transform = ''; return; }
    panel.style.transition = 'none';
    panel.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  panel.addEventListener('touchend', () => {
    if (y0 === null) return;
    y0 = null;
    panel.style.transition = 'transform 160ms ease-out';
    if (dy > 90) close();
    else panel.style.transform = '';
  });
}
