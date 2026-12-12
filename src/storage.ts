// Everything the app remembers lives in localStorage on the device.
import type { LangCode, LangConfig, Mode } from './types';

const P = 'cards.';

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(P + key);
    return v === null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(P + key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: the app still works, it just won't remember.
  }
}

// ---------- General settings (shared by all languages) ----------

export interface GeneralSettings {
  theme: 'auto' | 'light' | 'dark';
  autoplay: boolean;
  voice: 'female' | 'male';
  roundLength: number;
}

const GENERAL_DEFAULTS: GeneralSettings = { theme: 'auto', autoplay: false, voice: 'female', roundLength: 10 };

export function getGeneral(): GeneralSettings {
  return { ...GENERAL_DEFAULTS, ...read<Partial<GeneralSettings>>('settings', {}) };
}

export function setGeneral(patch: Partial<GeneralSettings>): void {
  write('settings', { ...getGeneral(), ...patch });
}

// ---------- My languages (Settings → My languages) ----------

/** The user's own order of the languages, and the ones switched off (hidden from the language menu). */
export interface LangChoice {
  order: LangCode[];
  off: LangCode[];
}

export function getLangChoice(): LangChoice {
  return read<LangChoice>('languages', { order: [], off: [] });
}

export function setLangChoice(choice: LangChoice): void {
  write('languages', choice);
}

// ---------- Per-language settings ----------

export interface VariantChoice {
  show: string[];
  main: string;
}

export interface LangSettings {
  /** Quiz question types turned off. */
  quizOff: string[];
  /** English: accent for audio (uk, us, au, ie…). */
  accent?: string;
  /** Languages with regional variants: which variants to show, and the main one. */
  variants?: VariantChoice;
}

export function getLangSettings(code: LangCode): LangSettings {
  return { quizOff: [], ...read<Partial<LangSettings>>(`${code}.settings`, {}) };
}

export function setLangSettings(code: LangCode, patch: Partial<LangSettings>): void {
  write(`${code}.settings`, { ...getLangSettings(code), ...patch });
}

/** The variant choice, always valid: at least one known variant, and main is one of them. */
export function getVariants(config: LangConfig): VariantChoice | null {
  if (!config.variants?.length) return null;
  const known = config.variants.map((v) => v.code);
  const saved = getLangSettings(config.code).variants ?? config.defaultVariants ?? { show: [known[0]], main: known[0] };
  const show = known.filter((c) => saved.show.includes(c));
  // A partial variant (only some cards have it) can't be the main one.
  const full = config.variants.filter((v) => !v.partial).map((v) => v.code);
  if (!show.some((c) => full.includes(c))) show.unshift(full[0] ?? known[0]);
  const main = show.includes(saved.main) && full.includes(saved.main) ? saved.main : show.find((c) => full.includes(c))!;
  return { show, main };
}

// ---------- Archive ----------

export function getArchive(code: LangCode): string[] {
  return read<string[]>(`${code}.archive`, []);
}

export function archiveCard(code: LangCode, id: string): void {
  const a = getArchive(code);
  if (!a.includes(id)) write(`${code}.archive`, [...a, id]);
}

export function restoreCard(code: LangCode, id: string): void {
  write(`${code}.archive`, getArchive(code).filter((x) => x !== id));
}

export function restoreAll(code: LangCode): void {
  write(`${code}.archive`, []);
}

// ---------- ⭐ Starred cards (docs/00-APP-PLAN.md §14) ----------

/** The starred card ids of a language, oldest first. */
export function getStarred(code: LangCode): string[] {
  return read<string[]>(`${code}.starred`, []);
}

export function setStarred(code: LangCode, ids: string[]): void {
  write(`${code}.starred`, ids);
}

// ---------- 📌 My packs (docs/00-APP-PLAN.md §14) ----------

export interface Pack {
  id: string;
  name: string;
  /** Card ids (references, never copies), in the order they were added. */
  cardIds: string[];
  /** When it was made (ISO time). */
  createdAt: string;
}

export function getPacks(code: LangCode): Pack[] {
  return read<Pack[]>(`${code}.packs`, []);
}

export function setPacks(code: LangCode, packs: Pack[]): void {
  write(`${code}.packs`, packs);
}

// ---------- 🚩 Reported audio (docs/05b-spanish-audio.md §3) ----------

export interface AudioReport {
  /** The file that played, e.g. "audio/es/words/cerveza.es.male.mp3". */
  file: string;
  /** What it should say. */
  text: string;
  cardId: string;
  /** When it was reported (YYYY-MM-DD). */
  date: string;
}

export function getReports(code: LangCode): AudioReport[] {
  return read<AudioReport[]>(`${code}.reportedAudio`, []);
}

export function reportAudio(code: LangCode, r: AudioReport): void {
  const list = getReports(code).filter((x) => x.file !== r.file);
  write(`${code}.reportedAudio`, [...list, r]);
}

export function unreportAudio(code: LangCode, file: string): void {
  write(`${code}.reportedAudio`, getReports(code).filter((x) => x.file !== file));
}

export function clearReports(code: LangCode): void {
  write(`${code}.reportedAudio`, []);
}

// ---------- Where the user was ----------

export interface DeckState {
  mode: Mode;
  shuffle: boolean;
  seed: number;
  cardId?: string;
  /** "⭐ only": the deck shows only its starred cards. */
  starOnly?: boolean;
  /** 🙋 About me decks: the Level chips picked (none = All). */
  levels?: number[];
}

export function getDeckState(code: LangCode, deckId: string): DeckState | undefined {
  return read<Record<string, DeckState>>(`${code}.decks`, {})[deckId];
}

export function setDeckState(code: LangCode, deckId: string, state: DeckState): void {
  const all = read<Record<string, DeckState>>(`${code}.decks`, {});
  all[deckId] = state;
  write(`${code}.decks`, all);
}

export function getLastRoute(code?: LangCode): string | undefined {
  return read<string | undefined>(code ? `${code}.last` : 'last', undefined);
}

export function setLastRoute(hash: string, code: LangCode): void {
  write('last', hash);
  write(`${code}.last`, hash);
}
