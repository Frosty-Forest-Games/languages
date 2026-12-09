// The forms a letter card shows, for the languages with their own alphabet.
//
// Georgian: four scripts. Unicode lays them out in the same order, so the other forms of a modern
// (Mkhedruli) letter can be worked out from its code point.
// Armenian: capital and small letters (the card stores both), shown in three printed styles: sans
// (the app's Armenian font), serif and a sign-style display font. The historical scripts
// (Erkatagir, Bolorgir, Notrgir) and handwriting wait for trustworthy open fonts or drawings.

const MKHEDRULI_FIRST = 0x10d0; // ა
const MKHEDRULI_LAST = 0x10f0; // ჰ
const MTAVRULI_FIRST = 0x1c90; // Ა (capitals, used on signs and headings)
const ASOMTAVRULI_FIRST = 0x10a0; // Ⴀ (old church capitals)
const NUSKHURI_FIRST = 0x2d00; // ⴀ (old church lowercase)

// Only forms whose shape really differs are shown. In the bundled fonts, the printed letter looks
// the same in sans, serif and bold for 30 of 33 letters, and Mtavruli (capitals) is the same shape
// drawn at one even height, so neither gets its own box. Letters whose serif print shape does
// differ (ტ, წ, ჯ) set "printVariant": true in their data.
export type LetterForm = 'modern' | 'print' | 'asomtavruli' | 'nuskhuri' | 'handwritten' | 'capital' | 'serif' | 'sign';

export const FORM_LABELS: Record<LetterForm, string> = {
  modern: 'Modern letter',
  print: 'Print variant',
  asomtavruli: 'Asomtavruli (church capitals)',
  nuskhuri: 'Nuskhuri (church small letters)',
  handwritten: 'Handwritten',
  capital: 'Capital letter',
  serif: 'Serif print',
  sign: 'Sign style',
};

/** The bits of a letter card that decide its forms. */
export interface LetterShape { letter?: string; capital?: string; printVariant?: boolean; handwritten?: string }

/** The forms a letter card has, in display order. A card with a capital is Armenian-style. */
export function formsOf(card: LetterShape): LetterForm[] {
  if (card.capital) return ['modern', 'capital', 'serif', 'sign', ...(card.handwritten ? (['handwritten'] as const) : [])];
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

/**
 * The character to show for a letter in a given form. Modern, print, serif and sign differ only by
 * font; a capital is stored on the card (Armenian ու → Ու, և → Եվ can't be worked out).
 */
export function glyphFor(letter: string, form: LetterForm, capital?: string): string {
  if (form === 'capital') return capital ?? letter.toUpperCase();
  const f = letterForms(letter);
  if (!f) return letter;
  if (form === 'asomtavruli') return f.asomtavruli;
  if (form === 'nuskhuri') return f.nuskhuri;
  return f.mkhedruli;
}
