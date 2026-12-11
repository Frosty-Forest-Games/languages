// Verb tables for the 📖 Forms panel, worked out from a verb card and its language's config
// ("conjugation"). Shared by every language: the persons, pronouns and tense names come from the config,
// the forms from the card. A new tense needs only data: add it to the config's tenses and to the cards.
import type { ConjugationConfig, ReadWord, VerbForm, WordCard } from './types';

export interface VerbRow {
  person: string;
  /** "I" / "я" from the config. */
  en: string;
  ru: string;
  pronoun?: ReadWord;
  form: VerbForm;
  /** Where this form's recording would be. The panel shows 🔊 only once the file exists. */
  audio: string;
}

export interface VerbTable {
  id: string;
  name: string;
  ru: string;
  note?: string;
  rows: VerbRow[];
}

export interface VerbTables {
  /** The tabs (Present, Future, Past…), only the ones this verb has forms for. */
  main: VerbTable[];
  /** The tenses under "More tenses ▾" that this verb has forms for. */
  more: VerbTable[];
  /** Names of the "More tenses" that this verb doesn't have yet (shown as "coming later"). */
  later: string[];
}

export const isVerb = (card: WordCard): boolean => card.type === 'verb' && !!card.tenses;

/** The recording of one form: audio/ka/verbs/v-write/past-1sg.mp3 */
export function verbFormAudio(card: WordCard, tense: string, person: string): string {
  return `audio/${card.lang}/verbs/${card.id}/${tense}-${person}.mp3`;
}

export function verbTables(card: WordCard, conj: ConjugationConfig): VerbTables {
  const out: VerbTables = { main: [], more: [], later: [] };
  for (const t of conj.tenses) {
    const data = card.tenses?.[t.id];
    if (!data) {
      if (t.more) out.later.push(t.name);
      continue;
    }
    const pronouns = conj.pronouns[data.pronouns ?? 'default'] ?? conj.pronouns.default ?? {};
    const rows = conj.persons
      .filter((p) => data.forms[p.id])
      .map((p) => ({ person: p.id, en: p.en, ru: p.ru, pronoun: conj.pronounsInForms ? undefined : pronouns[p.id], form: data.forms[p.id], audio: verbFormAudio(card, t.id, p.id) }));
    (t.more ? out.more : out.main).push({ id: t.id, name: t.name, ru: t.ru, note: data.note, rows });
  }
  return out;
}
