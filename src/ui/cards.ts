// How each kind of card looks: the full card (Learn mode, or after Reveal) and the front (Test mode).
import type { Card, EnglishCard, LangConfig, LetterCard, ReadingCard, WordCard } from '../types';
import type { VariantChoice } from '../storage';
import { FORM_LABELS, glyphFor, letterForms, type LetterForm } from '../georgian';
import { mainVariantFor, resolveExample, resolveWord, sameWord, shownVariantsFor, type ResolvedWord } from '../variants';
import { audioButton } from './audio';
import { h, type Child } from './dom';

export interface CardCtx {
  config: LangConfig;
  variants: VariantChoice | null;
}

/** What Test mode shows for a card; picked once per card so it doesn't change on re-render. */
export interface Face {
  form?: LetterForm;
  example?: number;
}

const GENDER_NAMES = { m: 'masculine', f: 'feminine', n: 'neuter' } as const;

function target(card: Card, text: string, cls = 'target'): HTMLElement {
  return h('div', { class: cls, lang: card.lang }, text);
}

function genderBadge(g: ResolvedWord['gender']): Child {
  return g ? h('span', { class: `gender gender-${g}`, title: GENDER_NAMES[g] }, g) : null;
}

function sounds(soundEn?: string, soundRu?: string, ipa?: string): HTMLElement | null {
  if (!soundEn && !soundRu && !ipa) return null;
  return h(
    'div',
    { class: 'pron' },
    ipa && h('div', { class: 'ipa' }, ipa),
    soundEn && h('div', { class: 'sound' }, h('span', { class: 'tag' }, 'EN'), soundEn),
    soundRu && h('div', { class: 'sound', lang: 'ru' }, h('span', { class: 'tag' }, 'RU'), soundRu),
  );
}

function block(label: string, ...content: Child[]): HTMLElement {
  return h('section', { class: 'block' }, h('h3', null, label), ...content);
}

function footer(card: Card, extra?: string): HTMLElement | null {
  if (card.verified && !card.doubt && !extra) return null;
  return h(
    'footer',
    { class: 'card-foot' },
    !card.verified && h('span', { class: 'unverified', title: 'Not yet checked by a native speaker' }, '⚠ unverified'),
    card.doubt && h('p', { class: 'doubt', lang: 'ru' }, card.doubt),
  );
}

/** Wraps every occurrence of the pattern (e.g. "rz / ż") in <mark>. */
export function highlighted(text: string, pattern: string | undefined): Child[] {
  const parts = (pattern ?? '').split('/').map((p) => p.trim()).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!parts.length) return [text];
  const re = new RegExp(`(${parts.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(re).map((piece, i) => (i % 2 === 1 ? h('mark', null, piece) : piece));
}

// ---------- Word / phrase card ----------

function variantBlock(card: WordCard, ctx: CardCtx, main: ResolvedWord): HTMLElement | null {
  const codes = shownVariantsFor(card, ctx.variants);
  if (codes.length < 2) return null;
  const info = Object.fromEntries((ctx.config.variants ?? []).map((v) => [v.code, v]));
  const all = codes.map((c) => resolveWord(card, c));
  const others = all.slice(1);
  if (others.every((o) => sameWord(o, main))) {
    return h('div', { class: 'variants same' }, '✓ Same in all selected variants');
  }
  const sameText = all.every((r) => r.text === main.text);
  return h(
    'section',
    { class: 'variants' },
    h('h3', null, '🌎 Variants'),
    others.map((r) => {
      const details = h(
        'div',
        { class: 'variant-details', hidden: true },
        r.ipa && h('div', { class: 'ipa' }, r.ipa),
        r.soundRu && h('div', { class: 'sound', lang: 'ru' }, h('span', { class: 'tag' }, 'RU'), r.soundRu),
        r.notes && h('p', { class: 'note', lang: 'ru' }, r.notes),
      );
      const differs = r.text !== main.text;
      return h(
        'div',
        { class: 'variant-row' },
        h(
          'button',
          {
            class: 'variant-main',
            'aria-expanded': 'false',
            onclick: (e: Event) => {
              const btn = e.currentTarget as HTMLElement;
              details.hidden = !details.hidden;
              btn.setAttribute('aria-expanded', String(!details.hidden));
            },
          },
          h('span', { class: 'flag', title: info[r.variant!]?.name }, info[r.variant!]?.flag ?? r.variant),
          sameText
            ? h('span', { class: 'variant-sound' }, r.soundEn, sameWord(r, main) && h('span', { class: 'same-as' }, ' = same'))
            : [h('span', { class: differs ? 'variant-text differs' : 'variant-text' }, genderBadge(r.gender), r.text), h('span', { class: 'variant-sound' }, r.soundEn)],
        ),
        audioButton(r.audio),
        details,
      );
    }),
    h('p', { class: 'hint' }, 'Tap a row for its IPA, Russian sound-alike and notes.'),
  );
}

function wordFull(card: WordCard, ctx: CardCtx): HTMLElement {
  const v = mainVariantFor(card, ctx.variants);
  const w = resolveWord(card, v);
  const flag = v && ctx.config.variants?.find((x) => x.code === v)?.flag;
  return h(
    'article',
    { class: 'card word' },
    h('div', { class: 'card-head' }, flag && h('span', { class: 'flag' }, flag), target(card, w.text, 'target big'), genderBadge(w.gender)),
    sounds(w.soundEn, w.soundRu, w.ipa),
    h('div', { class: 'meaning' }, h('div', { class: 'en' }, w.en), h('div', { class: 'ru', lang: 'ru' }, w.ru)),
    w.notes && h('p', { class: 'note', lang: 'ru' }, w.notes),
    variantBlock(card, ctx, w),
    w.breakdown?.length &&
      block('Word by word', h('ul', { class: 'breakdown' }, w.breakdown.map((b) =>
        h('li', null, target(card, b.text, 'target small'), h('span', null, b.en), h('span', { lang: 'ru' }, b.ru))))),
    w.example && block('Example', target(card, w.example.text, 'target small'), h('div', null, w.example.en), h('div', { lang: 'ru' }, w.example.ru)),
    w.context && block('Usage', h('p', { lang: 'ru' }, w.context)),
    footer(card),
  );
}

// ---------- Georgian letter card ----------

function glyph(letter: string, form: LetterForm, cls = 'glyph'): HTMLElement {
  return h('span', { class: `${cls} form-${form}`, lang: 'ka' }, glyphFor(letter, form));
}

function formBox(letter: string, form: LetterForm, label: string): HTMLElement {
  return h('figure', { class: 'form-box' }, glyph(letter, form), h('figcaption', null, label));
}

function letterFull(card: LetterCard): HTMLElement {
  const forms = letterForms(card.letter);
  return h(
    'article',
    { class: 'card letter' },
    h('div', { class: 'glyph-hero', lang: 'ka' }, card.letter),
    h('div', { class: 'letter-name' }, h('strong', null, card.name), ' · ', card.ipa),
    sounds(card.soundEn, card.soundRu),
    forms &&
      h(
        'section',
        { class: 'forms' },
        h('h3', null, 'Printed'),
        h('div', { class: 'form-row' }, formBox(card.letter, 'sans', 'Sans'), formBox(card.letter, 'serif', 'Serif'), formBox(card.letter, 'sign', 'Sign style')),
        h('h3', null, 'Capital (Mtavruli)'),
        h('div', { class: 'form-row' }, formBox(card.letter, 'mtavruli', 'Mtavruli')),
        h('p', { class: 'hint' }, 'Used on shop signs and headings, in ALL CAPS.'),
        card.handwritten && [h('h3', null, 'Handwritten'), h('div', { class: 'form-row' }, h('img', { class: 'handwritten', src: card.handwritten, alt: `${card.letter} handwritten` }))],
        h('h3', null, 'Historical forms'),
        h('div', { class: 'form-row' }, formBox(card.letter, 'asomtavruli', 'Asomtavruli'), formBox(card.letter, 'nuskhuri', 'Nuskhuri')),
        h('p', { class: 'hint' }, 'Old church scripts. You see them on churches, icons and monuments.'),
      ),
    card.examples.length &&
      block('Examples', h('ul', { class: 'examples' }, card.examples.map((e) =>
        h('li', null, target(card, e.text, 'target small'), e.ipa && h('span', { class: 'ipa' }, e.ipa), h('span', null, e.en), h('span', { lang: 'ru' }, e.ru))))),
    card.context && block('Notes', h('p', { lang: 'ru' }, card.context)),
    footer(card),
  );
}

// ---------- Reading card ----------

function readingFull(card: ReadingCard, ctx: CardCtx): HTMLElement {
  const shown = ctx.variants?.show ?? [];
  const main = ctx.variants?.main;
  const info = Object.fromEntries((ctx.config.variants ?? []).map((v) => [v.code, v]));
  return h(
    'article',
    { class: 'card reading' },
    h('div', { class: 'card-head' }, card.pattern && target(card, card.pattern, 'target big pattern')),
    h('h2', { class: 'reading-title' }, card.title),
    sounds(card.soundEn, card.soundRu, card.ipa),
    block('Rule', h('p', { lang: 'ru' }, card.rule)),
    block(
      'Examples',
      h('ul', { class: 'examples' }, card.examples.map((e) => {
        const r = resolveExample(e, main);
        const variantRows = shown.length > 1 && e.variants
          ? shown.filter((v) => v !== main).map((v) => ({ v, r: resolveExample(e, v) })).filter((x) => x.r.ipa !== r.ipa)
          : [];
        return h(
          'li',
          null,
          h('div', { class: 'example-head' }, h('span', { class: 'target small', lang: card.lang }, highlighted(e.text, card.pattern)), audioButton(r.audio)),
          h('div', { class: 'example-pron' }, h('span', { class: 'ipa' }, r.ipa), h('span', { lang: 'ru' }, r.soundRu)),
          h('div', { class: 'example-meaning' }, e.en, ' · ', h('span', { lang: 'ru' }, e.ru)),
          variantRows.map(({ v, r: vr }) =>
            h('div', { class: 'example-variant' }, h('span', { class: 'flag' }, info[v]?.flag ?? v), h('span', { class: 'ipa' }, vr.ipa), h('span', { lang: 'ru' }, vr.soundRu), audioButton(vr.audio))),
        );
      })),
    ),
    card.exceptions?.length && block('Exceptions', h('p', { class: 'exceptions', lang: card.lang }, card.exceptions.join(' · '))),
    footer(card),
  );
}

// ---------- English card ----------

function englishFull(card: EnglishCard): HTMLElement {
  const ipa = typeof card.ipa === 'string' ? { uk: card.ipa } : card.ipa;
  const examples = typeof card.example === 'string' ? [card.example] : (card.example ?? []);
  return h(
    'article',
    { class: 'card english' },
    h('div', { class: 'card-head' }, h('div', { class: 'target big' }, card.text)),
    h('div', { class: 'chips' }, h('span', { class: 'chip' }, card.pos), card.region && h('span', { class: 'chip' }, card.region.toUpperCase())),
    h('div', { class: 'pron' },
      ipa.uk && h('div', { class: 'ipa' }, h('span', { class: 'tag' }, 'UK'), ipa.uk),
      ipa.us && ipa.us !== ipa.uk && h('div', { class: 'ipa' }, h('span', { class: 'tag' }, 'US'), ipa.us)),
    h('p', { class: 'definition' }, card.definition),
    h('div', { class: 'meaning' }, h('div', { class: 'ru', lang: 'ru' }, card.ru)),
    examples.length && block('Example', examples.map((e) => h('p', { class: 'example' }, e))),
    card.notes && block('Notes', h('p', null, card.notes)),
    card.origin && block('Origin', h('p', null, card.origin)),
    card.related?.length && block('Related', h('div', { class: 'chips' }, card.related.map((r) => h('span', { class: 'chip' }, r)))),
    footer(card),
  );
}

export function renderFull(card: Card, ctx: CardCtx): HTMLElement {
  switch (card.kind) {
    case 'word': return wordFull(card, ctx);
    case 'letter': return letterFull(card);
    case 'reading': return readingFull(card, ctx);
    case 'english': return englishFull(card);
  }
}

// ---------- Test mode: the front of the card ----------

const TEST_FORMS: LetterForm[] = ['sans', 'serif', 'sign', 'mtavruli', 'asomtavruli', 'nuskhuri'];

export function pickFace(card: Card): Face {
  if (card.kind === 'letter') {
    const forms: LetterForm[] = card.handwritten ? [...TEST_FORMS, 'handwritten'] : TEST_FORMS;
    return { form: forms[Math.floor(Math.random() * forms.length)] };
  }
  if (card.kind === 'reading') return { example: Math.floor(Math.random() * Math.max(1, card.examples.length)) };
  return {};
}

export function renderFront(card: Card, ctx: CardCtx, face: Face): HTMLElement {
  let main: Child;
  let hint = 'Read it or recall it, then tap Reveal.';
  switch (card.kind) {
    case 'word': {
      const v = mainVariantFor(card, ctx.variants);
      const flag = v && (ctx.config.variants?.length ?? 0) > 0 && (ctx.variants?.show.length ?? 0) > 1 ? ctx.config.variants?.find((x) => x.code === v)?.flag : undefined;
      main = [flag && h('span', { class: 'flag' }, flag), target(card, resolveWord(card, v).text, 'target huge')];
      break;
    }
    case 'letter':
      main = h('div', { class: 'glyph-hero' },
        face.form === 'handwritten' && card.handwritten
          ? h('img', { class: 'handwritten', src: card.handwritten, alt: 'handwritten letter' })
          : glyph(card.letter, face.form ?? 'sans', 'glyph'));
      hint = 'Name the letter or its sound, then tap Reveal.';
      break;
    case 'reading': {
      const ex = card.examples[face.example ?? 0];
      main = ex ? target(card, ex.text, 'target huge') : target(card, card.title, 'target huge');
      hint = 'Read it aloud, then tap Reveal.';
      break;
    }
    case 'english':
      main = [h('div', { class: 'target huge' }, card.text), h('div', { class: 'chips' }, h('span', { class: 'chip' }, card.pos))];
      hint = 'Recall the meaning, then tap Reveal.';
      break;
  }
  return h('article', { class: 'card front' }, h('div', { class: 'front-main' }, main), h('p', { class: 'hint' }, hint));
}

/** A note shown after Reveal in Test mode, e.g. which letter form was shown. */
export function faceNote(card: Card, face: Face): string | null {
  if (card.kind === 'letter' && face.form) return `You saw: ${FORM_LABELS[face.form]}`;
  return null;
}

/** The audio for the card's 🔊 button in the bottom bar. */
export function cardAudio(card: Card, ctx: CardCtx): string | undefined {
  if (card.kind === 'word') return resolveWord(card, mainVariantFor(card, ctx.variants)).audio;
  if (card.kind === 'reading') return typeof card.audio === 'string' ? card.audio : card.audio?.[ctx.variants?.main ?? ''];
  return card.audio;
}

/** One-line summary for lists (Archive). */
export function cardSummary(card: Card, ctx: CardCtx): { text: string; sub: string } {
  switch (card.kind) {
    case 'word': {
      const w = resolveWord(card, mainVariantFor(card, ctx.variants));
      return { text: w.text, sub: w.en };
    }
    case 'letter': return { text: card.letter, sub: `${card.name} · ${card.soundEn}` };
    case 'reading': return { text: card.pattern ?? '📘', sub: card.title };
    case 'english': return { text: card.text, sub: card.definition };
  }
}
