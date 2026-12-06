// Line drawings for English specialist decks (data/<lang>/diagrams/<deck>.svg). Every part that a
// card can point at is an element with data-part="<name>"; a card's diagram highlights its part.
import { h } from './ui/dom';

const files = import.meta.glob<string>('../data/*/diagrams/*.svg', { query: '?raw', import: 'default' });
const loaded = new Map<string, string>();

/** Loads a language's diagrams (called when the language loads). */
export async function loadDiagrams(lang: string): Promise<void> {
  const prefix = `../data/${lang}/diagrams/`;
  await Promise.all(Object.keys(files).filter((k) => k.startsWith(prefix)).map(async (k) => {
    loaded.set(`${lang}/${k.slice(prefix.length, -4)}`, await files[k]());
  }));
}

export function hasDiagram(lang: string, deck: string): boolean {
  return loaded.has(`${lang}/${deck}`);
}

/** The drawing with one part highlighted, or null when the diagram isn't there. */
export function diagramView(lang: string, deck: string, highlight: string, label?: string): HTMLElement | null {
  const svg = loaded.get(`${lang}/${deck}`);
  if (!svg) return null;
  const box = h('figure', { class: 'diagram', 'aria-label': label ?? `Diagram: ${highlight}` });
  box.innerHTML = svg; // our own files from the repository
  for (const el of box.querySelectorAll(`[data-part="${CSS.escape(highlight)}"]`)) el.classList.add('hl');
  return box;
}
