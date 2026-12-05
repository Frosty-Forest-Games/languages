// The four Georgian scripts. Unicode lays them out in the same order, so the other forms
// of a modern (Mkhedruli) letter can be worked out from its code point.

const MKHEDRULI_FIRST = 0x10d0; // ა
const MKHEDRULI_LAST = 0x10f0; // ჰ
const MTAVRULI_FIRST = 0x1c90; // Ა (capitals, used on signs and headings)
const ASOMTAVRULI_FIRST = 0x10a0; // Ⴀ (old church capitals)
const NUSKHURI_FIRST = 0x2d00; // ⴀ (old church lowercase)

// Only forms whose shape really differs are shown. In the bundled fonts, the printed letter looks
// the same in sans, serif and bold for 30 of 33 letters, and Mtavruli (capitals) is the same shape
// drawn at one even height, so neither gets its own box. Letters whose serif print shape does
// differ (ტ, წ, ჯ) set "printVariant": true in their data.
export type LetterForm = 'modern' | 'print' | 'asomtavruli' | 'nuskhuri' | 'handwritten';

export const FORM_LABELS: Record<LetterForm, string> = {
  modern: 'Modern letter',
  print: 'Print variant',
  asomtavruli: 'Asomtavruli (church capitals)',
  nuskhuri: 'Nuskhuri (church small letters)',
  handwritten: 'Handwritten',
};

/** The forms a letter card has, in display order. */
export function formsOf(card: { printVariant?: boolean; handwritten?: string }): LetterForm[] {
  return [
    'modern',
    ...(card.printVariant ? (['print'] as const) : []),
    ...(card.handwritten ? (['handwritten'] as const) : []),
    'asomtavruli',
    'nuskhuri',
  ];
}

export interface LetterForms {
  mkhedruli: string;
  mtavruli: string;
  asomtavruli: string;
  nuskhuri: string;
}

export function letterForms(letter: string): LetterForms | null {
  const cp = letter.codePointAt(0);
  if (cp === undefined || cp < MKHEDRULI_FIRST || cp > MKHEDRULI_LAST) return null;
  const offset = cp - MKHEDRULI_FIRST;
  return {
    mkhedruli: letter,
    mtavruli: String.fromCodePoint(MTAVRULI_FIRST + offset),
    asomtavruli: String.fromCodePoint(ASOMTAVRULI_FIRST + offset),
    nuskhuri: String.fromCodePoint(NUSKHURI_FIRST + offset),
  };
}

/** The character to show for a letter in a given form (modern and print variant differ only by font). */
export function glyphFor(letter: string, form: LetterForm): string {
  const f = letterForms(letter);
  if (!f) return letter;
  if (form === 'asomtavruli') return f.asomtavruli;
  if (form === 'nuskhuri') return f.nuskhuri;
  return f.mkhedruli;
}
