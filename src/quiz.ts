// Quiz questions: 4 options, wrong answers taken from the same deck where possible
// and preferring cards from the same category (or look-alike letters).
import type { Card, EnglishCard, LangConfig, LetterCard, ReadingCard, ReadingExample, WordCard } from './types';
import type { VariantChoice } from './storage';
import { formsOf, glyphFor, type LetterForm } from './letters';
import { pick, shuffle } from './random';
import { resolveExample, resolveWord, mainVariantFor, shownVariantsFor } from './variants';
import { hasDiagram } from './diagrams';

export type QuizType =
  | 'text-meaning'
  | 'meaning-text'
  | 'listen-text'
  | 'variant-word'
  | 'which-variant'
  | 'glyph-sound'
  | 'listen-letter'
  | 'same-letter'
  | 'word-sound'
  | 'pattern-word'
  | 'listen-spelling'
  | 'reading-variant'
  | 'definition-word'
  | 'word-definition'
  | 'diagram-part';

export const QUIZ_TYPES: Record<QuizType, { label: string; kind: Card['kind']; variantsOnly?: boolean; variantAudio?: boolean }> = {
  'text-meaning': { label: 'Word → pick the meaning', kind: 'word' },
  'meaning-text': { label: 'Meaning → pick the word', kind: 'word' },
  'listen-text': { label: '🔊 Listen → pick the word', kind: 'word' },
  'variant-word': { label: '🌎 "How do they say it in…?"', kind: 'word', variantsOnly: true },
  'which-variant': { label: '🌎 🔊 "Which variant is this?"', kind: 'word', variantsOnly: true, variantAudio: true },
  'glyph-sound': { label: 'Letter (any form) → pick its sound', kind: 'letter' },
  'listen-letter': { label: '🔊 Sound → pick the letter', kind: 'letter' },
  'same-letter': { label: 'Letter → pick its church-script form', kind: 'letter' },
  'word-sound': { label: 'Word → pick the pronunciation', kind: 'reading' },
  'pattern-word': { label: 'Sound → pick the word that has it', kind: 'reading' },
  'listen-spelling': { label: '🔊 Listen → pick the spelling', kind: 'reading' },
  'reading-variant': { label: '🌎 🔊 Reading: "Which variant is this?"', kind: 'reading', variantsOnly: true, variantAudio: true },
  'definition-word': { label: 'Definition → pick the word', kind: 'english' },
  'word-definition': { label: 'Word → pick the definition', kind: 'english' },
  'diagram-part': { label: 'Diagram: highlighted part → pick its name', kind: 'english' },
};

/** Whether a language has Quiz mode yet (config "quiz": false = it comes later). */
export const quizOn = (config: LangConfig): boolean => config.quiz !== false;

/** The question types that make sense for a language (shown in Settings). */
export function quizTypesFor(config: LangConfig): QuizType[] {
  const kinds = new Set<Card['kind']>();
  if (config.cardKind === 'english') kinds.add('english');
  else kinds.add('word');
  for (const s of config.sections) {
    if (s.layout === 'letters') kinds.add('letter').add('reading');
    if (s.layout === 'reading') kinds.add('reading');
  }
  return (Object.keys(QUIZ_TYPES) as QuizType[]).filter(
    (t) => kinds.has(QUIZ_TYPES[t].kind) && (!QUIZ_TYPES[t].variantsOnly || !!config.variants?.length)
      // "Which variant is this?" needs every variant's own audio: off while there is one standard voice.
      && !(QUIZ_TYPES[t].variantAudio && config.audioStandard),
  );
}

export type Prompt =
  | { kind: 'text'; text: string; target: boolean; hint: string; sub?: string }
  | { kind: 'audio'; src: string; hint: string }
  | { kind: 'glyph'; letter: string; form: LetterForm; hint: string }
  | { kind: 'diagram'; lang: string; deck: string; highlight: string; hint: string };

export interface Option {
  label: string;
  /** Show in the target language's font (e.g. Georgian). */
  target?: boolean;
  /** Georgian letter form to draw the label with. */
  form?: LetterForm;
  sub?: string;
  /** Shown after answering, for options in the language being learned: how to read it and what it means. */
  reveal?: string;
}

export interface Question {
  card: Card;
  type: QuizType;
  prompt: Prompt;
  options: Option[];
  correct: number;
}

export interface QuizEnv {
  /** Active cards in the deck being quizzed. */
  pool: Card[];
  /** All active cards in the section, used when the deck is too small for wrong answers. */
  wider: Card[];
  enabled: (t: QuizType) => boolean;
  variants: VariantChoice | null;
  variantInfo: Record<string, { flag: string; name: string }>;
  /** Returns the playable URL of an audio path, or undefined if there is no file. */
  audio: (path: string | undefined) => string | undefined;
  rng: () => number;
}

const norm = (s: string) => s.trim().toLowerCase();

/**
 * Picks up to `n` wrong answers. Candidates from the deck come first, then the rest of the section;
 * within each, cards sharing more categories (or listed as look-alikes) come first.
 */
function distractors(
  card: Card,
  env: QuizEnv,
  value: (c: Card) => Option | undefined,
  correct: string,
  n = 3,
  extraScore: (c: Card) => number = () => 0,
): Option[] {
  const seen = new Set([norm(correct)]);
  const out: Option[] = [];
  for (const group of [env.pool, env.wider]) {
    const ranked = shuffle(group.filter((c) => c !== card && c.kind === card.kind && !isStory(c)), env.rng)
      .map((c) => ({ c, s: c.categories.filter((x) => card.categories.includes(x)).length + extraScore(c) }))
      .sort((a, b) => b.s - a.s);
    for (const { c } of ranked) {
      const v = value(c);
      if (!v?.label || seen.has(norm(v.label))) continue;
      seen.add(norm(v.label));
      out.push(v);
      if (out.length === n) return out;
    }
  }
  return out;
}

function build(card: Card, type: QuizType, prompt: Prompt, right: Option, wrong: Option[], env: QuizEnv): Question | null {
  if (wrong.length < 1) return null;
  const options = shuffle([right, ...wrong], env.rng);
  return { card, type, prompt, options, correct: options.indexOf(right) };
}

// ---------- Word / phrase cards ----------

const glossOf = (r: { soundRu?: string; ru?: string }) => [r.soundRu, r.ru].filter(Boolean).join(' · ') || undefined;

/** A card's word as a quiz option (in the given variant, or the main one), with its reading and meaning for after answering. */
function wordOption(card: Card, env: QuizEnv, target: boolean, variant?: string): Option | undefined {
  if (card.kind !== 'word') return undefined;
  const r = resolveWord(card, variant ?? mainVariantFor(card, env.variants));
  return r.text ? { label: r.text, target, reveal: glossOf(r) } : undefined;
}

function wordQuestion(card: WordCard, type: QuizType, env: QuizEnv): Question | null {
  const main = mainVariantFor(card, env.variants);
  const w = resolveWord(card, main);
  const target = card.lang === 'ka';
  switch (type) {
    case 'text-meaning': {
      const wrong = distractors(card, env, (c) => (c.kind === 'word' && c.en ? { label: c.en } : undefined), w.en);
      return build(card, type, { kind: 'text', text: w.text, target, hint: 'What does it mean?' }, { label: w.en }, wrong, env);
    }
    case 'meaning-text': {
      const wrong = distractors(card, env, (c) => wordOption(c, env, target), w.text);
      return build(card, type, { kind: 'text', text: w.en, target: false, hint: 'How do you say it?', sub: w.ru }, wordOption(card, env, target)!, wrong, env);
    }
    case 'listen-text': {
      const src = env.audio(w.audio);
      if (!src) return null;
      const wrong = distractors(card, env, (c) => wordOption(c, env, target), w.text);
      return build(card, type, { kind: 'audio', src, hint: 'Which word do you hear?' }, wordOption(card, env, target)!, wrong, env);
    }
    case 'variant-word': {
      if (!env.variants || env.variants.show.length < 2) return null;
      const shown = shownVariantsFor(card, env.variants);
      const all = card.onlyIn ?? Object.keys(env.variantInfo);
      const texts = new Set(all.map((v) => resolveWord(card, v).text));
      if (texts.size < 2) return null; // same word everywhere: nothing to ask
      const others = shown.filter((v) => v !== main);
      if (!others.length) return null;
      const v = pick(others, env.rng);
      const right = resolveWord(card, v).text;
      // Best wrong answers: this concept's word in the other variants; then other cards in that variant.
      const sameConcept = all.map((x) => wordOption(card, env, target, x)!).filter((o, i, list) =>
        norm(o.label) !== norm(right) && list.findIndex((p) => norm(p.label) === norm(o.label)) === i);
      const more = distractors(card, env, (c) => wordOption(c, env, target, v), right, 3)
        .filter((o) => !sameConcept.some((p) => norm(p.label) === norm(o.label)));
      const wrong = [...sameConcept, ...more].slice(0, 3);
      const info = env.variantInfo[v];
      return build(
        card,
        type,
        { kind: 'text', text: `How do you say “${w.en}” in ${info.flag} ${info.name}?`, target: false, hint: 'Pick the word' },
        wordOption(card, env, target, v)!,
        wrong,
        env,
      );
    }
    case 'which-variant': {
      if (!env.variants || env.variants.show.length < 2) return null;
      const shown = shownVariantsFor(card, env.variants).filter((v) => env.audio(resolveWord(card, v).audio));
      if (!shown.length) return null;
      const v = pick(shown, env.rng);
      const src = env.audio(resolveWord(card, v).audio)!;
      const label = (code: string) => `${env.variantInfo[code].flag} ${env.variantInfo[code].name}`;
      const wrong = shuffle(env.variants.show.filter((x) => x !== v), env.rng).slice(0, 3).map((x) => ({ label: label(x) }));
      return build(card, type, { kind: 'audio', src, hint: 'Which variant is this?' }, { label: label(v) }, wrong, env);
    }
    default:
      return null;
  }
}

// ---------- Georgian letters ----------

const CHURCH_SCRIPTS: LetterForm[] = ['asomtavruli', 'nuskhuri'];

function letterQuestion(card: LetterCard, type: QuizType, env: QuizEnv): Question | null {
  const lookalike = (c: Card) => (c.kind === 'letter' && card.lookalikes?.includes(c.letter) ? 5 : 0);
  const sound = (c: Card) => (c.kind === 'letter' ? `${c.name} · ${c.soundRu}` : undefined);
  const soundOption = (c: Card): Option | undefined => (c.kind === 'letter' ? { label: sound(c)! } : undefined);
  const letterOption = (c: Card, form?: LetterForm): Option | undefined => (c.kind === 'letter'
    ? { label: form ? glyphFor(c.letter, form) : c.letter, form, target: !form, reveal: form ? `${c.letter} · ${sound(c)}` : sound(c) }
    : undefined);
  switch (type) {
    case 'glyph-sound': {
      const form = pick(formsOf(card).filter((f) => f !== 'handwritten'), env.rng);
      const wrong = distractors(card, env, soundOption, sound(card)!, 3, lookalike);
      return build(card, type, { kind: 'glyph', letter: card.letter, form, hint: 'Which letter is this?' }, soundOption(card)!, wrong, env);
    }
    case 'listen-letter': {
      const src = env.audio(card.audio);
      if (!src) return null;
      const wrong = distractors(card, env, (c) => letterOption(c), card.letter, 3, lookalike);
      return build(card, type, { kind: 'audio', src, hint: 'Which letter do you hear?' }, letterOption(card)!, wrong, env);
    }
    case 'same-letter': {
      const form = pick(CHURCH_SCRIPTS, env.rng);
      const right = letterOption(card, form)!;
      const wrong = distractors(card, env, (c) => letterOption(c, form), right.label, 3, lookalike);
      return build(
        card,
        type,
        { kind: 'glyph', letter: card.letter, form: 'modern', hint: 'Which is the same letter in the church script?' },
        right,
        wrong,
        env,
      );
    }
    default:
      return null;
  }
}

// ---------- Reading cards ----------

function patternParts(pattern: string | undefined): string[] {
  return (pattern ?? '').split('/').map((p) => p.trim().toLowerCase()).filter(Boolean);
}

function readingQuestion(card: ReadingCard, type: QuizType, env: QuizEnv): Question | null {
  if (!card.examples.length) return null;
  const main = env.variants?.main;
  const ex = pick(card.examples, env.rng);
  const r = resolveExample(ex, main);
  const target = card.lang === 'ka';
  const otherExamples = (c: Card) => (c.kind === 'reading' && c !== card ? c.examples : []);
  const exampleOption = (e: ReadingExample): Option => ({ label: e.text, target, reveal: glossOf({ soundRu: resolveExample(e, main).soundRu, ru: e.ru }) });
  switch (type) {
    case 'word-sound': {
      const wrong = distractors(card, env, (c) => {
        const e = otherExamples(c);
        if (!e.length) return undefined;
        const other = pick(e, env.rng);
        return { label: resolveExample(other, main).soundRu, reveal: other.text };
      }, r.soundRu);
      return build(card, type, { kind: 'text', text: ex.text, target, hint: 'How is it pronounced?' }, { label: r.soundRu, sub: r.ipa }, wrong, env);
    }
    case 'pattern-word': {
      const parts = patternParts(card.pattern);
      if (!parts.length) return null;
      const has = (t: string) => parts.some((p) => t.toLowerCase().includes(p));
      const wrong = distractors(card, env, (c) => {
        const e = otherExamples(c).find((x) => !has(x.text));
        return e && exampleOption(e);
      }, ex.text);
      return build(
        card,
        type,
        { kind: 'text', text: card.pattern!, target, hint: 'Which word has this sound?', sub: card.ipa },
        exampleOption(ex),
        wrong,
        env,
      );
    }
    case 'listen-spelling': {
      const src = env.audio(r.audio);
      if (!src) return null;
      const wrong = distractors(card, env, (c) => {
        const e = otherExamples(c);
        return e.length ? exampleOption(pick(e, env.rng)) : undefined;
      }, ex.text);
      return build(card, type, { kind: 'audio', src, hint: 'Which word do you hear?' }, exampleOption(ex), wrong, env);
    }
    case 'reading-variant': {
      // An example word in one selected variant's voice; prefer words that sound different by variant.
      if (!env.variants || env.variants.show.length < 2) return null;
      const show = env.variants.show;
      const voiced = (e: ReadingExample) => show.filter((v) => env.audio(resolveExample(e, v).audio));
      const usable = card.examples.filter((e) => voiced(e).length >= 2);
      if (!usable.length) return null;
      const differing = usable.filter((e) => e.variants && Object.keys(e.variants).some((v) => show.includes(v)));
      const e = pick(differing.length ? differing : usable, env.rng);
      const v = pick(voiced(e), env.rng);
      const own = resolveExample(e, v);
      const label = (code: string) => `${env.variantInfo[code].flag} ${env.variantInfo[code].name}`;
      const wrong = shuffle(show.filter((x) => x !== v), env.rng).slice(0, 3).map((x) => ({ label: label(x) }));
      return build(
        card,
        type,
        { kind: 'audio', src: env.audio(own.audio)!, hint: `Which variant is this? (${e.text})` },
        { label: label(v), reveal: `${own.ipa} · ${own.soundRu}` },
        wrong,
        env,
      );
    }
    default:
      return null;
  }
}

// ---------- English cards ----------

function englishQuestion(card: EnglishCard, type: QuizType, env: QuizEnv): Question | null {
  switch (type) {
    case 'definition-word': {
      const wrong = distractors(card, env, (c) => (c.kind === 'english' ? { label: c.text, reveal: c.ru } : undefined), card.text);
      return build(card, type, { kind: 'text', text: card.definition, target: false, hint: 'Which word is this?' }, { label: card.text, reveal: card.ru }, wrong, env);
    }
    case 'word-definition': {
      const wrong = distractors(card, env, (c) => (c.kind === 'english' ? { label: c.definition, reveal: c.text } : undefined), card.definition);
      return build(card, type, { kind: 'text', text: card.text, target: false, hint: 'What does it mean?' }, { label: card.definition }, wrong, env);
    }
    case 'diagram-part': {
      // Other parts of the same drawing make the best wrong answers.
      const d = card.diagram;
      if (!d || !hasDiagram(card.lang, d.deck)) return null;
      const wrong = distractors(card, env, (c) => (c.kind === 'english' && c.diagram?.deck === d.deck && c.diagram.highlight !== d.highlight ? { label: c.text, reveal: c.definition } : undefined), card.text);
      return build(card, type, { kind: 'diagram', lang: card.lang, deck: d.deck, highlight: d.highlight, hint: 'Which part is highlighted?' }, { label: card.text, reveal: card.definition }, wrong, env);
    }
    default:
      return null;
  }
}

/** One question about a card, using a random enabled type that works for it. */
/** 📜 Story cards are too long for a quiz question: the quiz skips them (and never uses them as wrong answers). */
export const isStory = (card: Card): boolean => card.kind === 'word' && card.type === 'story';

export function makeQuestion(card: Card, env: QuizEnv): Question | null {
  if (isStory(card)) return null;
  const types = shuffle(
    (Object.keys(QUIZ_TYPES) as QuizType[]).filter((t) => QUIZ_TYPES[t].kind === card.kind && env.enabled(t)),
    env.rng,
  );
  for (const t of types) {
    const q =
      card.kind === 'word' ? wordQuestion(card, t, env)
      : card.kind === 'letter' ? letterQuestion(card, t, env)
      : card.kind === 'reading' ? readingQuestion(card, t, env)
      : englishQuestion(card, t, env);
    if (q) return q;
  }
  return null;
}

/** A round of up to `length` questions, each about a different card. */
export function makeRound(cards: Card[], env: QuizEnv, length: number): Question[] {
  const out: Question[] = [];
  for (const card of shuffle(cards, env.rng)) {
    const q = makeQuestion(card, env);
    if (q) out.push(q);
    if (out.length >= length) break;
  }
  return out;
}
