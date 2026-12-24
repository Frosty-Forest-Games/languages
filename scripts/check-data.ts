// Checks every data file for mistakes: run with `npm run check-data`.
// It reports problems and lists how many cards still need checking by a native speaker.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parseRich } from '../src/rich.ts';
import { buildNumber, type NumberParts, type NumberPiece, type PluralForms, type SpanishPiece } from '../src/numbers.ts';

const ROOT = new URL('../data/', import.meta.url).pathname;
const problems: string[] = [];
const warn = (where: string, msg: string) => problems.push(`${where}: ${msg}`);

const shared = JSON.parse(readFileSync(join(ROOT, '_shared/categories.json'), 'utf8')) as Record<string, { id: string; subdecks?: { id: string }[] }[]>;

interface Section {
  id: string;
  layout: string;
  sharedCategories?: string;
  categories?: { id: string; subdecks?: { id: string }[]; after?: string }[];
  learnFirst?: { decks: { id: string }[] };
  groups?: { headings: { categories: string[] }[] }[];
}

// ---------- Foreign words in notes must come with a reading and a meaning ----------

// Letters of the language being learned, as they could appear in a Russian note.
const FOREIGN: Record<string, RegExp> = {
  ka: /[\u10A0-\u10FF\u1C90-\u1CBF\u2D00-\u2D2F]+/,
  pl: /[A-Za-zÀ-ÖØ-öø-ž]+/, // × and ÷ sit in this range but are not letters
  fr: /[A-Za-zÀ-ÖØ-öø-ž]+/,
  es: /[A-Za-zÀ-ÖØ-öø-ž]+/,
  hy: /[\u0531-\u0587\uFB13-\uFB17]+/,
  sv: /[A-Za-zÀ-ÖØ-öø-ž]+/,
  no: /[A-Za-zÀ-ÖØ-öø-ž]+/,
  da: /[A-Za-zÀ-ÖØ-öø-ž]+/,
  tr: /[A-Za-zÀ-ÖØ-öø-ž]+/, // ğ ı İ ş are inside À-ž
  de: /[A-Za-zÀ-ÖØ-öø-ž]+/,
  pt: /[A-Za-zÀ-ÖØ-öø-ž]+/,
  nl: /[A-Za-zÀ-ÖØ-öø-ž]+/,
};
const NOTE_FIELDS = ['context', 'rule', 'notes', 'doubt'];

/** Checks one note: foreign words only inside {{…|reading|meaning}}. */
function checkNote(at: string, lang: string, text: unknown, field: string): void {
  const foreign = FOREIGN[lang];
  if (!foreign || typeof text !== 'string') return;
  for (const part of parseRich(text)) {
    if (part.kind === 'text' && /[{}]/.test(part.text)) warn(at, `${field}: a broken {{ … }} (check the braces) near "${part.text.trim().slice(0, 40)}"`);
    if (part.kind === 'text') {
      const plain = part.text.replace(/\/[^/\s][^/]*\/|\[[^\]]*\]/g, ''); // IPA in /…/ or […] is fine
      const m = plain.match(foreign);
      if (m) warn(at, `${field}: "${m[0]}" needs a reading and meaning: write {{${m[0]}|reading|meaning}}`);
    } else if (part.kind === 'mention') {
      if (!part.text) warn(at, `${field}: an empty {{…}}`);
      if (!part.reading) warn(at, `${field}: {{${part.text}}} needs a reading: {{${part.text}|reading|meaning}}`);
      const letters = part.text.replace(/[^\p{L}]/gu, '').length;
      if (letters > 3 && !part.meaning) warn(at, `${field}: {{${part.text}|${part.reading}}} is a word, so it needs a meaning too`);
    }
  }
}

function checkNotes(at: string, lang: string, obj: Record<string, unknown>): void {
  for (const f of NOTE_FIELDS) checkNote(at, lang, obj[f], f);
  for (const e of (obj.exceptions as unknown[] | undefined) ?? []) checkNote(at, lang, e, 'exceptions');
}

// ---------- 📜 Story cards (plan §19) ----------
function checkStory(at: string, c: Record<string, unknown>): void {
  const list = c.sentences as Record<string, unknown>[] | undefined;
  if (!Array.isArray(list) || list.length < 2) return void warn(at, 'a story card needs "sentences": a list of at least 2');
  for (const [i, st] of list.entries()) {
    const where = `${at} sentence ${i + 1}`;
    for (const f of ['text', 'ipa', 'soundEn', 'soundRu', 'en', 'ru']) if (!st[f]) warn(where, `missing "${f}"`);
    for (const b of (st.breakdown as Record<string, unknown>[] | undefined) ?? [])
      if (!b.soundRu) warn(where, `breakdown word "${b.text}" needs "soundRu" (how to read it)`);
    if (st.audio !== undefined && (typeof st.audio !== 'string' || !st.audio.endsWith('.mp3'))) warn(where, 'audio must be an .mp3 path');
  }
  const joined = list.map((st) => st.text).join(' ');
  if (c.text !== joined) warn(at, 'a story card\'s "text" must be its sentences joined with spaces (search and Test mode show it)');
  if (c.level !== undefined && c.level !== 3) warn(at, 'story cards are level 3 ("The full story")');
}

// ---------- Diagrams (English): data/<lang>/diagrams/<deck>.svg, parts marked data-part="…" ----------
const diagramCache = new Map<string, Set<string> | null>();
function diagramParts(lang: string, deck: string): Set<string> | null {
  const key = `${lang}/${deck}`;
  if (!diagramCache.has(key)) {
    let parts: Set<string> | null = null;
    try {
      const svg = readFileSync(join(ROOT, lang, 'diagrams', `${deck}.svg`), 'utf8');
      parts = new Set([...svg.matchAll(/data-part="([^"]+)"/g)].map((m) => m[1]));
    } catch { /* no drawing */ }
    diagramCache.set(key, parts);
  }
  return diagramCache.get(key)!;
}

// ---------- Verbs: the 📖 Forms panel (plan §16) ----------
interface Conjugation {
  persons?: { id: string; en?: string; ru?: string }[];
  pronouns?: Record<string, Record<string, { text?: string; soundRu?: string }>>;
  tenses?: { id: string; name?: string; ru?: string; more?: boolean }[];
  tags?: Record<string, { name?: string; ru?: string }>;
}

function checkConjugationConfig(lang: string, conj: Conjugation | undefined): void {
  if (!conj) return;
  const at = `${lang}/config.json conjugation`;
  const persons = (conj.persons ?? []).map((p) => p.id);
  if (!persons.length) warn(at, 'needs "persons"');
  for (const p of conj.persons ?? []) if (!p.en || !p.ru) warn(at, `person "${p.id}" needs "en" and "ru"`);
  if (!conj.pronouns?.default) warn(at, 'needs a "default" pronoun set');
  for (const [set, list] of Object.entries(conj.pronouns ?? {}))
    for (const p of persons) if (!list[p]?.text || !list[p]?.soundRu) warn(at, `pronoun set "${set}" needs "${p}" with "text" and "soundRu"`);
  if (!conj.tenses?.length) warn(at, 'needs "tenses"');
  for (const t of conj.tenses ?? []) if (!t.id || !t.name || !t.ru) warn(at, 'every tense needs "id", "name" and "ru"');
}

function checkVerb(at: string, lang: string, c: Record<string, unknown>, conj: Conjugation | undefined): void {
  if (c.type !== 'verb') return void warn(at, '"tenses" belong on verb cards: add "type": "verb"');
  if (!conj) return void warn(at, 'is a verb, but the config has no "conjugation"');
  const noun = c.noun as Record<string, unknown> | undefined;
  if (noun && (!noun.text || !noun.soundRu || !noun.en || !noun.ru)) warn(at, 'noun needs "text", "soundRu", "en" and "ru"');
  if (c.verbTag !== undefined && !conj.tags?.[String(c.verbTag)]) warn(at, `unknown verbTag "${c.verbTag}"`);
  const tenses = c.tenses as Record<string, { forms?: Record<string, Record<string, unknown>>; pronouns?: string; note?: string }> | undefined;
  if (!tenses || !Object.keys(tenses).length) return void warn(at, 'a verb needs "tenses"');
  const known = new Set((conj.tenses ?? []).map((t) => t.id));
  const persons = (conj.persons ?? []).map((p) => p.id);
  for (const [id, t] of Object.entries(tenses)) {
    const where = `${at} ${id}`;
    if (!known.has(id)) warn(where, `unknown tense: add "${id}" to the config's conjugation tenses`);
    if (t.pronouns !== undefined && !conj.pronouns?.[t.pronouns]) warn(where, `unknown pronoun set "${t.pronouns}"`);
    checkNote(where, lang, t.note, 'note');
    for (const p of Object.keys(t.forms ?? {})) if (!persons.includes(p)) warn(where, `unknown person "${p}"`);
    for (const p of persons) {
      const f = t.forms?.[p];
      if (!f) warn(where, `no form for "${p}"`);
      else for (const k of ['text', 'soundEn', 'soundRu', 'en', 'ru']) if (!f[k]) warn(where, `${p}: missing "${k}"`);
    }
  }
}

let total = 0;
let unverified = 0;
/** 🔗 Sister languages: group → concept → language → where the card is. */
const concepts = new Map<string, Map<string, Map<string, string>>>();
/** language → concept → where the card is (one card per concept in a language). */
const langConcepts = new Map<string, Map<string, string>>();

for (const lang of readdirSync(ROOT).filter((d) => !d.startsWith('_') && statSync(join(ROOT, d)).isDirectory())) {
  const config = JSON.parse(readFileSync(join(ROOT, lang, 'config.json'), 'utf8')) as {
    code: string; cardKind: string; sections: Section[]; variants?: { code: string }[];
    voices?: Record<string, unknown>; regionVoices?: Record<string, unknown>; regions?: Record<string, unknown>; sisters?: string;
    conjugation?: Conjugation; readingSigns?: Record<string, string>;
  };
  checkConjugationConfig(lang, config.conjugation);
  for (const [sign, text] of Object.entries(config.readingSigns ?? {})) checkNote(`${lang}/config.json readingSigns "${sign}"`, lang, text, 'explanation');
  if (config.code !== lang) warn(`${lang}/config.json`, `code "${config.code}" doesn't match the folder name`);
  const variantCodes = new Set((config.variants ?? []).map((v) => v.code));
  // English regions: the accents in "voices" plus the extra voices in "regionVoices".
  const regionCodes = new Set([...Object.keys(config.voices ?? {}), ...Object.keys(config.regionVoices ?? {})].filter((r) => r !== 'default'));
  const ids = new Map<string, string>();
  // Number words written on cards ("37" → ოცდაჩვიდმეტი), to compare with what Number practice builds.
  const numberWords: { at: string; n: number; text: string; soundRu: string; variants?: Record<string, { soundRu?: string; text?: string }> }[] = [];
  // One audio file says one text: two different texts must not share a path (kâr / kar → kar.mp3).
  // Capitals may share (Georgian ᲗᲑᲘᲚᲘᲡᲘ / თბილისი sound the same).
  const audioTexts = new Map<string, { at: string; text: string }>();
  const sameAudio = (at: string, audio: unknown, text: unknown) => {
    if (typeof audio !== 'string' || typeof text !== 'string') return;
    const seen = audioTexts.get(audio);
    if (!seen) audioTexts.set(audio, { at, text });
    else if (seen.text.toLowerCase() !== text.toLowerCase()) warn(at, `"${text}" uses the audio file ${audio}, which already says "${seen.text}" (${seen.at})`);
  };
  const asNumber = (en: unknown) => (typeof en === 'string' && /^\d{1,3}(,\d{3})*$|^\d+$/.test(en) ? Number(en.replace(/,/g, '')) : null);

  for (const section of config.sections) {
    const cats = [...(section.sharedCategories ? shared[section.sharedCategories] ?? [] : []), ...(section.categories ?? [])];
    const catIds = new Set(cats.flatMap((c) => [c.id, ...(c.subdecks ?? []).map((s) => s.id)]));
    const lfDecks = new Set((section.learnFirst?.decks ?? []).map((d) => d.id));
    for (const c of section.categories ?? [])
      if (c.after && !cats.some((x) => x.id === c.after)) warn(`${lang}/config.json`, `category "${c.id}" comes after "${c.after}", which doesn't exist`);
    for (const g of section.groups ?? []) for (const hd of g.headings) for (const id of hd.categories)
      if (!catIds.has(id)) warn(`${lang}/config.json`, `group lists unknown category "${id}"`);

    const dir = join(ROOT, lang, section.id);
    let files: string[] = [];
    try { files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort(); } catch { /* no cards yet */ }
    for (const file of files) {
      const where = `${lang}/${section.id}/${file}`;
      let cards: Record<string, unknown>[];
      try {
        cards = JSON.parse(readFileSync(join(dir, file), 'utf8'));
      } catch (e) {
        warn(where, `not valid JSON (${(e as Error).message})`);
        continue;
      }
      if (!Array.isArray(cards)) { warn(where, 'must be a list [ … ] of cards'); continue; }
      for (const c of cards) {
        const id = String(c.id ?? '');
        const at = `${where} "${id || '?'}"`;
        total++;
        if (!id) warn(at, 'missing id');
        // ⭐ stars and 📌 packs remember cards by id: ids must be simple, unique in the language, and never renamed.
        else if (!/^[a-z0-9][a-z0-9._-]*$/.test(id)) warn(at, 'id must be lowercase letters, digits, ".", "_" or "-" (stars and packs store it)');
        else if (ids.has(id)) warn(at, `duplicate id (also in ${ids.get(id)})`);
        else ids.set(id, where);
        if (typeof c.verified !== 'boolean') warn(at, 'missing "verified": true/false');
        if (c.verified !== true) unverified++;
        const categories = (c.categories ?? []) as string[];
        if (!Array.isArray(categories)) warn(at, '"categories" must be a list');
        for (const cat of categories) if (!catIds.has(cat)) warn(at, `unknown category "${cat}"`);
        const lf = c.learnFirst as { deck?: string; order?: number } | undefined;
        if (lf && (!lf.deck || !lfDecks.has(lf.deck)) && lfDecks.size) warn(at, `unknown Learn First deck "${lf.deck}"`);
        if (lf && typeof lf.order !== 'number') warn(at, 'learnFirst needs a number "order"');
        if (!categories.length && !lf) warn(at, 'is in no category and not in Learn First, so no deck will show it');

        checkNotes(at, lang, c);
        sameAudio(at, c.audio, c.text);
        for (const e of (c.examples as Record<string, unknown>[] | undefined) ?? []) sameAudio(`${at} example`, e.audio, e.text);
        if (categories.some((x) => x.startsWith('numbers-'))) {
          const n = asNumber(c.en);
          if (n !== null) numberWords.push({ at, n, text: String(c.text), soundRu: String(c.soundRu), variants: c.variants as Record<string, { soundRu?: string; text?: string }> | undefined });
          for (const e of (c.examples as Record<string, unknown>[] | undefined) ?? []) {
            const m = asNumber(e.en);
            if (m !== null) numberWords.push({ at: `${at} example "${e.text}"`, n: m, text: String(e.text), soundRu: String(e.soundRu), variants: e.variants as Record<string, { soundRu?: string; text?: string }> | undefined });
          }
        }
        for (const [v, data] of Object.entries((c.variants ?? {}) as Record<string, Record<string, unknown>>)) checkNotes(`${at} (${v})`, lang, data);
        if (config.cardKind !== 'english') {
          for (const b of (c.breakdown as Record<string, unknown>[] | undefined) ?? [])
            if (!b.soundRu) warn(at, `breakdown word "${b.text}" needs "soundRu" (how to read it)`);
          if (c.heard !== undefined && c.heard !== true) warn(at, 'heard must be true (or left out)');
          if (c.alsoSaid !== undefined && !Array.isArray(c.alsoSaid)) warn(at, 'alsoSaid must be a list');
          for (const [i, a] of ((Array.isArray(c.alsoSaid) ? c.alsoSaid : []) as Record<string, unknown>[]).entries()) {
            for (const f of ['text', 'soundEn', 'soundRu']) if (!a[f]) warn(at, `also said "${a.text ?? i + 1}": missing "${f}"`);
            if (a.audio !== undefined && (typeof a.audio !== 'string' || !a.audio.endsWith('.mp3'))) warn(at, `also said "${a.text}": audio must be an .mp3 path`);
            if (a.text && a.text === c.text) warn(at, `also said "${a.text}" is the same as the card's own text`);
            if (a.region !== undefined && !config.regions?.[String(a.region)]) warn(at, `also said "${a.text}": region "${a.region}" is not in the config's "regions"`);
            checkNote(`${at} also said "${a.text}"`, lang, a.note, 'note');
          }
          for (const f of (c.forms as Record<string, unknown>[] | undefined) ?? [])
            if (!f.text || !f.soundRu || !f.en || !f.ru) warn(at, `form "${f.text}" needs "text", "soundRu", "en" and "ru"`);
          if (c.accent !== undefined && c.accent !== 1 && c.accent !== 2) warn(at, 'accent must be 1 or 2');
          if (c.stod !== undefined && c.stod !== true) warn(at, 'stod must be true (or left out)');
          if (c.stod && !String(c.soundRu ?? '').includes('ˀ')) warn(at, 'a word with stød shows ˀ in its readings');
          if (c.concept !== undefined) {
            const concept = String(c.concept);
            if (!/^[a-z0-9][a-z0-9._-]*$/.test(concept)) warn(at, 'concept must be lowercase letters, digits, ".", "_" or "-"');
            if ('rule' in c || 'letter' in c) warn(at, 'only word and phrase cards can have a concept');
            else {
              // One card per concept in a language (concepts are shared ids: data/concepts.json, master plan §13).
              const mine = langConcepts.get(lang) ?? new Map<string, string>();
              langConcepts.set(lang, mine);
              if (mine.has(concept)) warn(at, `concept "${concept}" is already on ${mine.get(concept)} (one card per language)`);
              else mine.set(concept, at);
              // Sister languages link their cards through it.
              if (config.sisters) {
                const group = concepts.get(config.sisters) ?? new Map<string, Map<string, string>>();
                concepts.set(config.sisters, group);
                const langs = group.get(concept) ?? new Map<string, string>();
                group.set(concept, langs);
                langs.set(lang, at);
              }
            }
          }
          for (const e of ('letter' in c ? (c.examples as Record<string, unknown>[] | undefined) ?? [] : []))
            if (!e.soundRu) warn(at, `example "${e.text}" needs "soundRu" (how to read it)`);
          if ((c.type !== undefined && c.type !== 'story') || c.tenses !== undefined) checkVerb(at, lang, c, config.conjugation);
          // 🙋 About me levels and 📜 story cards (plan §19).
          if (c.level !== undefined && ![1, 2, 3].includes(c.level as number)) warn(at, 'level must be 1, 2 or 3');
          if (c.type === 'story') checkStory(at, c);
          else if (c.sentences !== undefined) warn(at, '"sentences" belong on story cards: add "type": "story"');
          const ex = c.example as Record<string, unknown> | undefined;
          if (ex && typeof ex === 'object' && !ex.soundRu) warn(at, 'example needs "soundRu" (how to read it)');
        }

        const need = (fields: string[]) => { for (const f of fields) if (c[f] === undefined || c[f] === '') warn(at, `missing "${f}"`); };
        if (config.cardKind === 'english') {
          need(['text', 'pos', 'ipa', 'definition', 'ru']);
          const d = c.diagram as { deck?: string; highlight?: string } | undefined;
          if (d) {
            const parts = diagramParts(lang, String(d.deck));
            if (!parts) warn(at, `diagram "${d.deck}" has no drawing: add data/${lang}/diagrams/${d.deck}.svg`);
            else if (!d.highlight || !parts.has(d.highlight)) warn(at, `diagram "${d.deck}" has no part data-part="${d.highlight}" to highlight`);
          }
          if (c.region !== undefined && !regionCodes.has(String(c.region))) warn(at, `unknown region "${c.region}"`);
        }
        else if ('letter' in c) need(['letter', 'name', 'ipa', 'soundEn', 'soundRu', 'examples']);
        else if ('rule' in c) need(['title', 'rule', 'examples']);
        else {
          const variants = c.variants as Record<string, Record<string, unknown>> | undefined;
          need(['en', 'ru']);
          for (const v of Object.keys(variants ?? {})) if (!variantCodes.has(v)) warn(at, `unknown variant "${v}"`);
          for (const v of (c.onlyIn as string[] | undefined) ?? []) if (!variantCodes.has(v)) warn(at, `unknown variant "${v}" in onlyIn`);
          // Every field must exist either on the card or in every variant that applies.
          const applies = (c.onlyIn as string[] | undefined) ?? (variants ? [...variantCodes] : []);
          for (const f of c.type === 'story' ? ['text'] : ['text', 'ipa', 'soundEn', 'soundRu']) {
            if (c[f] !== undefined) continue;
            if (!applies.length) warn(at, `missing "${f}"`);
            else for (const v of applies) if (variants?.[v]?.[f] === undefined) warn(at, `missing "${f}" (not on the card, nor in variant "${v}")`);
          }
          if (c.gender !== undefined && !['m', 'f', 'n'].includes(String(c.gender))) warn(at, 'gender must be "m", "f" or "n"');
        }
      }
    }
  }

  // ---------- Number practice pieces ----------
  let parts: NumberParts | undefined;
  try {
    parts = JSON.parse(readFileSync(join(ROOT, lang, 'number-parts.json'), 'utf8'));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') warn(`${lang}/number-parts.json`, `not valid JSON (${(e as Error).message})`);
  }
  if (parts?.system === 'portuguese') {
    // Portuguese pieces, like Spanish ones, carry a sound (and maybe a spelling) for every variant.
    const where = `${lang}/number-parts.json`;
    const p = parts;
    const codes = (config.variants ?? []).map((v) => v.code);
    const pieces: [string, SpanishPiece | undefined][] = [
      ...p.units.map((x, i): [string, SpanishPiece] => [String(i), x]),
      ['e', p.and], ['cem', p.hundred], ['mil', p.thousand],
      ...[20, 30, 40, 50, 60, 70, 80, 90].map((t): [string, SpanishPiece | undefined] => [String(t), p.tens[t]]),
      ...[100, 200, 300, 400, 500, 600, 700, 800, 900].map((h): [string, SpanishPiece | undefined] => [String(h), p.hundreds[h]]),
      ...codes.flatMap((v): [string, SpanishPiece | undefined][] => {
        const m = p.money[v];
        if (!m) { warn(where, `money: no entry for variant "${v}"`); return []; }
        return [[`${v} money major one`, m.major?.one], [`${v} money major many`, m.major?.many],
          [`${v} money minor one`, m.minor?.one], [`${v} money minor many`, m.minor?.many]];
      }),
    ];
    if (p.units.length !== 20) warn(where, `"units" must list 0 to 19 (has ${p.units.length})`);
    for (const [name, piece] of pieces) {
      if (!piece?.text || !piece.ru) warn(where, `${name}: missing "text" or "ru"`);
      for (const v of codes) for (const f of ['ipa', 'soundEn', 'soundRu'] as const)
        if (!piece?.sounds?.[v]?.[f]) warn(where, `${name}: missing "${f}" for variant "${v}"`);
    }
    for (const w of numberWords) {
      if (w.n >= 1_000_000) continue;
      const built = buildNumber(w.n, p);
      for (const v of codes) {
        const text = w.variants?.[v]?.text ?? w.text;
        const card = w.variants?.[v]?.soundRu ?? w.soundRu;
        const b = built.variants![v];
        if (b.text !== text) warn(w.at, `Number practice builds ${w.n} in "${v}" as "${b.text}", but the card says "${text}"`);
        else if (b.soundRu !== card) warn(w.at, `Number practice reads ${w.n} in "${v}" as "${b.soundRu}", but the card says "${card}"`);
      }
    }
  } else if (parts?.system === 'spanish') {
    // Spanish pieces carry a sound for every variant; numbers are compared variant by variant.
    const where = `${lang}/number-parts.json`;
    const p = parts;
    const codes = (config.variants ?? []).map((v) => v.code);
    const pieces: [string, SpanishPiece | undefined][] = [
      ...p.units.map((x, i): [string, SpanishPiece] => [String(i), x]),
      ['un', p.un], ['veintiún', p.veintiun], ['y', p.and], ['cien', p.hundred], ['mil', p.thousand],
      ...[30, 40, 50, 60, 70, 80, 90].map((t): [string, SpanishPiece | undefined] => [String(t), p.tens[t]]),
      ...[100, 200, 300, 400, 500, 600, 700, 800, 900].map((h): [string, SpanishPiece | undefined] => [String(h), p.hundreds[h]]),
      ...codes.flatMap((v): [string, SpanishPiece | undefined][] => {
        const m = p.money[v];
        if (!m) { warn(where, `money: no entry for variant "${v}"`); return []; }
        return [[`${v} money major one`, m.major?.one], [`${v} money major many`, m.major?.many],
          ...(m.minor ? [[`${v} money minor one`, m.minor.one], [`${v} money minor many`, m.minor.many]] as [string, SpanishPiece][] : []),
          ...(m.and ? [[`${v} money "con"`, m.and]] as [string, SpanishPiece][] : [])];
      }),
    ];
    if (p.units.length !== 30) warn(where, `"units" must list 0 to 29 (has ${p.units.length})`);
    for (const [name, piece] of pieces) {
      if (!piece?.text || !piece.ru) warn(where, `${name}: missing "text" or "ru"`);
      for (const v of codes) for (const f of ['ipa', 'soundEn', 'soundRu'] as const)
        if (!piece?.sounds?.[v]?.[f]) warn(where, `${name}: missing "${f}" for variant "${v}"`);
    }
    for (const w of numberWords) {
      if (w.n >= 1_000_000) continue;
      const built = buildNumber(w.n, p);
      if (built.text !== w.text) { warn(w.at, `Number practice builds ${w.n} as "${built.text}", but the card says "${w.text}"`); continue; }
      for (const v of codes) {
        const card = w.variants?.[v]?.soundRu ?? w.soundRu;
        const b = built.variants![v].soundRu;
        if (b !== card) warn(w.at, `Number practice reads ${w.n} in "${v}" as "${b}", but the card says "${card}"`);
      }
    }
  } else if (parts) {
    const where = `${lang}/number-parts.json`;
    const units = parts.units.map((p, i): [string, NumberPiece] => [String(i), p]);
    const forms = (name: string, f: PluralForms | undefined): [string, NumberPiece | undefined][] =>
      (['one', 'few', 'many'] as const).map((k) => [`${name} (${k})`, f?.[k]]);
    let pieces: [string, NumberPiece | undefined][];
    if (parts.system === 'polish') {
      const tens = [20, 30, 40, 50, 60, 70, 80, 90].map((t): [string, NumberPiece | undefined] => [String(t), parts.tens[t]]);
      const hundreds = [100, 200, 300, 400, 500, 600, 700, 800, 900].map((h): [string, NumberPiece | undefined] => [String(h), parts.hundreds[h]]);
      pieces = [...units, ...tens, ...hundreds, ...forms('1000', parts.thousand), ...forms('money major', parts.money.major), ...forms('money minor', parts.money.minor)];
    } else if (parts.system === 'french') {
      const p = parts;
      pieces = [
        ...units,
        ...[20, 30, 40, 50, 60].map((t): [string, NumberPiece | undefined] => [String(t), p.tens[t]]),
        ['vingt (22–29)', p.vingtJoined], ['quatre-vingts', p.quatreVingts], ['quatre-vingt', p.quatreVingt], ['et', p.and],
        ['cent', p.hundred], ['cents', p.hundreds], ['mille', p.thousand],
        ['euro', p.money.major.one], ['euros', p.money.major.many], ['centime', p.money.minor.one], ['centimes', p.money.minor.many],
      ];
    } else if (parts.system === 'swedish') {
      const p = parts;
      pieces = [
        ...units,
        ...[20, 30, 40, 50, 60, 70, 80, 90].map((t): [string, NumberPiece | undefined] => [String(t), p.tens[t]]),
        ['100', p.hundred], ['1000', p.thousand], ['en (krona)', p.money.oneMajor], ['krona', p.money.major.one], ['kronor', p.money.major.many],
        ['öre', p.money.minor], ['och', p.money.and],
      ];
    } else if (parts.system === 'nordic') {
      const p = parts;
      pieces = [
        ...units,
        ...[20, 30, 40, 50, 60, 70, 80, 90].map((t): [string, NumberPiece | undefined] => [String(t), p.tens[t]]),
        ['100', p.hundred], ['1000', p.thousand], ['og', p.and], ['1 (krone)', p.money.oneMajor], ['krone', p.money.major.one],
        ['kroner', p.money.major.many], ['øre', p.money.minor],
      ];
    } else if (parts.system === 'german') {
      const p = parts;
      pieces = [
        ...units,
        ...[20, 30, 40, 50, 60, 70, 80, 90].map((t): [string, NumberPiece | undefined] => [String(t), p.tens[t]]),
        ['ein', p.one], ['und', p.and], ['100', p.hundred], ['1000', p.thousand], ['money major', p.money.major], ['money minor', p.money.minor],
      ];
    } else if (parts.system === 'dutch') {
      const p = parts;
      pieces = [
        ...units,
        ...[20, 30, 40, 50, 60, 70, 80, 90].map((t): [string, NumberPiece | undefined] => [String(t), p.tens[t]]),
        ['een', p.one], ['en', p.and], ['ën', p.andAfterE],
        ...[2, 3, 4, 5, 6, 8].map((d): [string, NumberPiece | undefined] => [`${d} before honderd`, p.beforeHundred?.[d]]),
        ['100', p.hundred], ['× 100', p.hundredAfterUnit], ['1000', p.thousand], ['money major', p.money.major], ['money minor', p.money.minor],
      ];
    } else if (parts.system === 'turkish') {
      const p = parts;
      pieces = [
        ...units,
        ...[10, 20, 30, 40, 50, 60, 70, 80, 90].map((t): [string, NumberPiece | undefined] => [String(t), p.tens[t]]),
        ['100', p.hundred], ['1000', p.thousand], ['money major', p.money.major], ['money minor', p.money.minor],
      ];
    } else if (parts.system === 'armenian') {
      const p = parts;
      pieces = [
        ...units,
        ...[20, 30, 40, 50, 60, 70, 80, 90].map((t): [string, NumberPiece | undefined] => [String(t), p.tens[t]]),
        ['100', p.hundred], ['1000', p.thousand], ['money', p.money.major],
      ];
    } else {
      pieces = [
        ...units,
        ...Object.entries(parts.twenties).flatMap(([k, v]): [string, NumberPiece][] => [[k, v.full], [`${k} joined`, v.joined]]),
        ...Object.entries(parts.hundreds).flatMap(([k, v]): [string, NumberPiece][] => [[k, v.full], [`${k} short`, v.short]]),
        ['1000', parts.thousand.full], ['1000 short', parts.thousand.short],
        ['money major', parts.money.major], ['money minor', parts.money.minor], ['money and', parts.money.and],
      ];
    }
    const unitCount = parts.system === 'turkish' ? 10 : 20;
    if (parts.units.length !== unitCount) warn(where, `"units" must list 0 to ${unitCount - 1} (has ${parts.units.length})`);
    for (const [name, p] of pieces)
      for (const f of ['text', 'ipa', 'soundEn', 'soundRu', 'ru'] as const) if (!p?.[f]) warn(where, `${name}: missing "${f}"`);
    // The practice deck must say numbers exactly as the cards do.
    for (const w of numberWords) {
      if (w.n >= 1_000_000) continue;
      const built = buildNumber(w.n, parts);
      if (built.text !== w.text) warn(w.at, `Number practice builds ${w.n} as "${built.text}", but the card says "${w.text}"`);
      else if (built.soundRu !== w.soundRu) warn(w.at, `Number practice reads ${w.n} as "${built.soundRu}", but the card says "${w.soundRu}"`);
    }
  }
}

// A concept links cards across sister languages, so it needs a card in at least two of them.
for (const group of concepts.values())
  for (const [concept, langs] of group)
    if (langs.size < 2) warn([...langs.values()][0], `concept "${concept}" has no card in any sister language`);

if (problems.length) {
  console.log(`❌ ${problems.length} problem(s):\n`);
  for (const p of problems) console.log(`  • ${p}`);
} else {
  console.log('✅ No problems found.');
}
console.log(`\n${total} cards in total, ${unverified} not yet checked by a native speaker.`);
process.exit(problems.length ? 1 : 0);
