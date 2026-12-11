// Loads language configs and card files from data/, and finds audio files in audio/.
import type { Card, CategoryDef, LangCode, LangConfig, SectionConfig, SectionId } from './types';
import sharedCategories from '../data/_shared/categories.json';
import { isPracticeDeck, practiceCards, practiceRange, type NumberParts } from './numbers';
import { getGeneral, getLangChoice, getLangSettings } from './storage';
import { loadDiagrams } from './diagrams';
import { conceptIndex, sisterCodes, sisterWords, type ConceptIndex, type SisterWord } from './sisters';

// Configs are small and needed at start-up (language switcher), so they load right away.
const configFiles = import.meta.glob<LangConfig>('../data/*/config.json', { eager: true, import: 'default' });
// Card files load lazily, one language at a time: data/<lang>/<section>/<file>.json
const cardFiles = import.meta.glob<unknown[]>('../data/*/*/*.json', { import: 'default' });
// The pieces Number practice builds numbers from, for languages that have them.
const numberPartFiles = import.meta.glob<NumberParts>('../data/*/number-parts.json', { import: 'default' });
// Every MP3 in audio/ becomes a URL. A card whose audio file is missing simply has no audio button.
const audioFiles = import.meta.glob<string>('../audio/**/*.mp3', { eager: true, query: '?url', import: 'default' });

export const LANG_ORDER: LangCode[] = ['ka', 'pl', 'fr', 'es', 'hy', 'sv', 'no', 'da', 'tr', 'de', 'pt', 'nl', 'en'];

export const configs = Object.fromEntries(
  Object.values(configFiles).map((c) => [c.code, c]),
) as Record<LangCode, LangConfig>;

export interface SectionData {
  config: SectionConfig;
  categories: CategoryDef[];
  cards: Card[];
  /** Number practice: makes a set of number cards for a seed and practice deck. Only when the language has number pieces. */
  practice?: (seed: number, deckId: string) => Card[];
}

export interface LangData {
  config: LangConfig;
  cards: Card[];
  byId: Map<string, Card>;
  sections: Partial<Record<SectionId, SectionData>>;
}

/**
 * Shared categories first; a language category with the same id replaces it, a new id is added at
 * the end (or right after the category named in its "after").
 */
export function mergeCategories(section: SectionConfig, shared: Record<string, CategoryDef[]> = sharedCategories): CategoryDef[] {
  const base = section.sharedCategories ? (shared[section.sharedCategories] ?? []) : [];
  const own = section.categories ?? [];
  const merged = base.map((c) => own.find((o) => o.id === c.id) ?? c);
  for (const c of own) {
    if (merged.some((m) => m.id === c.id)) continue;
    const at = c.after ? merged.findIndex((m) => m.id === c.after) : -1;
    if (at === -1) merged.push(c);
    else merged.splice(at + 1, 0, c);
  }
  return merged;
}

function kindOf(config: LangConfig, raw: Record<string, unknown>): Card['kind'] {
  if (config.cardKind === 'english') return 'english';
  if ('letter' in raw) return 'letter';
  if ('rule' in raw) return 'reading';
  return 'word';
}

/** Builds a language's data from its loaded files. Files are taken in path order. */
export function buildLangData(config: LangConfig, files: { section: SectionId; cards: unknown[] }[], numberParts?: NumberParts): LangData {
  const cards: Card[] = [];
  const byId = new Map<string, Card>();
  const sections: LangData['sections'] = {};
  for (const s of config.sections) {
    const categories = mergeCategories(s);
    const practice = categories.some((c) => c.subdecks?.some((d) => isPracticeDeck(d.id)));
    sections[s.id] = {
      config: s,
      categories,
      cards: [],
      practice: practice && numberParts ? (seed, deckId) => practiceCards(numberParts, config.code, seed, 40, practiceRange(deckId) ?? null) : undefined,
    };
  }

  for (const file of files) {
    const section = sections[file.section];
    if (!section) continue;
    for (const raw of file.cards as Record<string, unknown>[]) {
      const card = { ...raw, lang: config.code, section: file.section, kind: kindOf(config, raw) } as Card;
      card.categories ??= [];
      if (byId.has(card.id)) {
        console.warn(`Duplicate card id "${card.id}" in ${config.code}/${file.section}; skipped.`);
        continue;
      }
      byId.set(card.id, card);
      cards.push(card);
      section.cards.push(card);
    }
  }
  return { config, cards, byId, sections };
}

const loaded = new Map<LangCode, Promise<LangData>>();

export function loadLanguage(code: LangCode): Promise<LangData> {
  let p = loaded.get(code);
  if (!p) {
    p = (async () => {
      const prefix = `../data/${code}/`;
      const paths = Object.keys(cardFiles).filter((k) => k.startsWith(prefix)).sort();
      const files = await Promise.all(
        paths.map(async (path) => ({
          section: path.slice(prefix.length).split('/')[0] as SectionId,
          cards: await cardFiles[path](),
        })),
      );
      const parts = numberPartFiles[`${prefix}number-parts.json`];
      await loadDiagrams(code);
      return buildLangData(configs[code], files, parts ? await parts() : undefined);
    })();
    loaded.set(code, p);
  }
  return p;
}

// ---------- 🔗 Sister languages (§13) ----------

const conceptIndexes: Partial<Record<LangCode, ConceptIndex>> = {};

/**
 * Loads the sister languages of a language (Swedish, Norwegian, Danish), so its cards can show the
 * same word in them. A sister that fails to load is skipped: the cards then just don't show it.
 */
export async function loadSisters(code: LangCode): Promise<void> {
  await Promise.all(
    sisterCodes(code, configs, LANG_ORDER).map(async (c) => {
      if (conceptIndexes[c]) return;
      try {
        conceptIndexes[c] = conceptIndex((await loadLanguage(c)).cards);
      } catch {
        /* skipped */
      }
    }),
  );
}

/** The card's word in its sister languages that are switched on, in the user's language order. */
export function sistersOf(card: Card): SisterWord[] {
  const { all, active } = myLanguages();
  return sisterWords(card, sisterCodes(card.lang, configs, all), active, conceptIndexes);
}

/**
 * URL of an audio file, or undefined when the file doesn't exist (then the button is hidden).
 * The data names the female-voice file (x.mp3); with the male voice chosen in Settings, x.male.mp3
 * is played when it exists. English: with another accent chosen (US, AU, IE), x.us.mp3 is played
 * when it exists (regional phrases have only their own region's voice).
 */
export function audioUrl(path: string | undefined): string | undefined {
  const src = audioSource(path);
  return src ? audioFiles[`../${src}`] : undefined;
}

/**
 * The file that would actually play for an audio path, with the voice and accent chosen in
 * Settings ("audio/es/words/x.es.male.mp3"), or undefined when there is none. Used by 🚩 Report audio.
 */
export function audioSource(path: string | undefined): string | undefined {
  if (!path) return undefined;
  const file = `../${path.replace(/^\/+/, '')}`;
  const male = getGeneral().voice === 'male';
  const tries: string[] = [];
  const accent = file.startsWith('../audio/en/') ? getLangSettings('en').accent : undefined;
  const firstAccent = configs.en ? Object.keys(configs.en.voices)[0] : undefined;
  if (accent && accent !== firstAccent) {
    const a = file.replace(/\.mp3$/, `.${accent}.mp3`);
    if (male) tries.push(a.replace(/\.mp3$/, '.male.mp3'));
    tries.push(a);
  }
  if (male) tries.push(file.replace(/\.mp3$/, '.male.mp3'));
  tries.push(file);
  const found = tries.find((t) => audioFiles[t]);
  return found?.slice(3);
}

/**
 * The languages in the user's order (Settings → My languages), and which are switched on. A language
 * the user hasn't placed yet (one added in an update) comes at the end, switched on. At least one
 * language is always on.
 */
export function myLanguages(): { all: LangCode[]; active: LangCode[] } {
  const { order, off } = getLangChoice();
  const all = [...order.filter((c) => LANG_ORDER.includes(c)), ...LANG_ORDER.filter((c) => !order.includes(c))];
  const active = all.filter((c) => !off.includes(c));
  return { all, active: active.length ? active : [all[0]] };
}
