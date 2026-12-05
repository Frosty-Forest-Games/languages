// The four Georgian scripts. Unicode lays them out in the same order, so the other forms
// of a modern (Mkhedruli) letter can be worked out from its code point.

const MKHEDRULI_FIRST = 0x10d0; // ა
const MKHEDRULI_LAST = 0x10f0; // ჰ
const MTAVRULI_FIRST = 0x1c90; // Ა (capitals, used on signs and headings)
const ASOMTAVRULI_FIRST = 0x10a0; // Ⴀ (old church capitals)
const NUSKHURI_FIRST = 0x2d00; // ⴀ (old church lowercase)

export type LetterForm = 'sans' | 'serif' | 'sign' | 'mtavruli' | 'asomtavruli' | 'nuskhuri' | 'handwritten';

export const FORM_LABELS: Record<LetterForm, string> = {
  sans: 'Printed',
  serif: 'Printed (serif)',
  sign: 'Printed (bold, sign style)',
  mtavruli: 'Mtavruli (capital)',
  asomtavruli: 'Asomtavruli (historical)',
  nuskhuri: 'Nuskhuri (historical)',
  handwritten: 'Handwritten',
};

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

/** The character to show for a letter in a given form (the printed forms differ only by font). */
export function glyphFor(letter: string, form: LetterForm): string {
  const f = letterForms(letter);
  if (!f) return letter;
  if (form === 'mtavruli') return f.mtavruli;
  if (form === 'asomtavruli') return f.asomtavruli;
  if (form === 'nuskhuri') return f.nuskhuri;
  return f.mkhedruli;
}
