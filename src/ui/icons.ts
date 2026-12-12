// Line icons for the interface (content like category emoji stays as it is).
import type { LangCode } from '../types';

const PATHS = {
  back: '<path d="M15 18l-6-6 6-6"/>',
  next: '<path d="M9 18l6-6-6-6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  settings: '<path d="M3 6h11M18 6h3M3 12h4M11 12h10M3 18h13M20 18h1"/><circle cx="16" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
  shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  ordered: '<path d="M10 6h11M10 12h11M10 18h11M4 4.5h1.5V9M4 9h3M7 19H4.2c0-1.2 2.8-1.7 2.8-3.2 0-.8-.7-1.3-1.5-1.3S4.2 15 4.2 15.6"/>',
  audio: '<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  sound: '<path d="M3 10v4M7 7v10M11 4v16M15 8v8M19 6v12"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="4.5"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  quiz: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  pin: '<path d="M9 3h6l-1 6 3.5 3.5V15h-11v-2.5L10 9z"/><path d="M12 15v6"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
} as const;

export type IconName = keyof typeof PATHS;

/** A line icon; `filled` fills it in (a starred ⭐, a card in a 📌 pack). */
export function icon(name: IconName, size = 22, filled = false): SVGSVGElement {
  const t = document.createElement('template');
  t.innerHTML = `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;
  return t.content.firstElementChild as SVGSVGElement;
}

// Simple round flags, drawn on a square so nothing important is cut off by the circle.
// (Drawn rather than emoji, because Windows can't show flag emoji.)
const FLAGS: Record<LangCode, string> = {
  ka: '<rect width="20" height="20" fill="#fff"/><path d="M8.6 0h2.8v20H8.6zM0 8.6h20v2.8H0z" fill="#e8112d"/>'
    + [[4.3, 4.3], [15.7, 4.3], [4.3, 15.7], [15.7, 15.7]].map(([x, y]) => `<path d="M${x - 0.55} ${y - 1.9}h1.1v3.8h-1.1zM${x - 1.9} ${y - 0.55}h3.8v1.1h-3.8z" fill="#e8112d"/>`).join(''),
  pl: '<rect width="20" height="20" fill="#fff"/><rect y="10" width="20" height="10" fill="#dc143c"/>',
  fr: '<rect width="20" height="20" fill="#fff"/><rect width="6.7" height="20" fill="#002654"/><rect x="13.3" width="6.7" height="20" fill="#ce1126"/>',
  es: '<rect width="20" height="20" fill="#aa151b"/><rect y="5" width="20" height="10" fill="#f1bf00"/>',
  no: '<rect width="20" height="20" fill="#ba0c2f"/><rect x="4.6" width="5" height="20" fill="#fff"/><rect y="7.5" width="20" height="5" fill="#fff"/><rect x="5.85" width="2.5" height="20" fill="#00205b"/><rect y="8.75" width="20" height="2.5" fill="#00205b"/>',
  da: '<rect width="20" height="20" fill="#c8102e"/><rect x="5.4" width="2.8" height="20" fill="#fff"/><rect y="8.6" width="20" height="2.8" fill="#fff"/>',
  sv: '<rect width="20" height="20" fill="#006aa7"/><rect x="5.5" width="3.2" height="20" fill="#fecc02"/><rect y="8.4" width="20" height="3.2" fill="#fecc02"/>',
  tr: '<rect width="20" height="20" fill="#e30a17"/><circle cx="7.6" cy="10" r="5" fill="#fff"/><circle cx="8.85" cy="10" r="4" fill="#e30a17"/><path d="M10.80 10.00L12.21 9.50L12.25 8.00L13.16 9.19L14.60 8.77L13.75 10.00L14.60 11.23L13.16 10.81L12.25 12.00L12.21 10.50z" fill="#fff"/>',
  de: '<rect width="20" height="6.67" fill="#000"/><rect y="6.67" width="20" height="6.67" fill="#dd0000"/><rect y="13.33" width="20" height="6.67" fill="#ffce00"/>',
  pt: '<rect width="20" height="20" fill="#da291c"/><rect width="8" height="20" fill="#046a38"/><circle cx="8" cy="10" r="3.4" fill="none" stroke="#ffe000" stroke-width="1.2"/><path d="M6.6 8.4h2.8v2.4a1.4 1.4 0 0 1-2.8 0z" fill="#da291c" stroke="#fff" stroke-width="0.5"/>',
  nl: '<rect width="20" height="6.67" fill="#ae1c28"/><rect y="6.67" width="20" height="6.67" fill="#fff"/><rect y="13.33" width="20" height="6.67" fill="#21468b"/>',
  hy: '<rect width="20" height="20" fill="#f2a800"/><rect width="20" height="13.4" fill="#0033a0"/><rect width="20" height="6.7" fill="#d90012"/>',
  en: '<rect width="20" height="20" fill="#012169"/><path d="M0 0l20 20M20 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l20 20M20 0L0 20" stroke="#c8102e" stroke-width="1.5"/><path d="M10 0v20M0 10h20" stroke="#fff" stroke-width="5.5"/><path d="M10 0v20M0 10h20" stroke="#c8102e" stroke-width="3.2"/>',
};

export function flag(code: LangCode, size = 28): HTMLElement {
  const span = document.createElement('span');
  span.className = 'flag-round';
  span.style.width = span.style.height = `${size}px`;
  span.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true">${FLAGS[code]}</svg>`;
  return span;
}
