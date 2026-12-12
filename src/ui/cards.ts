// How each kind of card looks: the full card (Learn mode, or after Reveal) and the front (Test mode).
import type { Card, EnglishCard, LangConfig, LetterCard, ReadingCard, WordCard } from '../types';
import { reportAudio, unreportAudio, type VariantChoice } from '../storage';
import { FORM_LABELS, formsOf, glyphFor, type LetterForm } from '../letters';
import { mainVariantFor, resolveExample, resolveWord, sameWord, shownVariantsFor, type ResolvedWord } from '../variants';
import { parseRich } from '../rich';
import { audioButton, play, playAll } from './audio';
import { audioSource, audioUrl, configs, sistersOf } from '../data';
import { flag } from './icons';
import { diagramView } from '../diagrams';
import { isVerb } from '../verbs';
import { signsIn } from '../signs';
import { verbHero } from './verbs';
import { buzz, h, sheet, toast, type Child } from './dom';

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

function chip(label: string | null, value: string, cls = ''): HTMLElement {
  return h('span', { class: `pchip ${cls}` }, label && h('span', { class: 'pchip-label' }, label), h('span', { class: 'pchip-value' }, value));
}

/** Pronunciation: IPA, then the English and Russian sound-alikes. */
function pron(ipa?: string, soundEn?: string, soundRu?: string): HTMLElement | null {
  if (!ipa && !soundEn && !soundRu) return null;
  return h('div', { class: 'pron' },
    ipa && chip(null, ipa, 'ipa'),
    soundEn && chip('EN', soundEn),
    soundRu && h('span', { lang: 'ru' }, chip('RU', soundRu)));
}

/**
 * A note in Russian. Foreign words in it ({{word|reading|meaning}}) are shown in the language's
 * font, followed by how to read them and what they mean.
 */
export function rich(text: string | undefined, lang: string, cls?: string): HTMLElement | null {
  if (!text) return null;
  return h('p', { class: cls, lang: 'ru' }, parseRich(text).map((p) => {
    if (p.kind === 'text') return p.text;
    if (p.kind === 'english') return h('span', { lang: 'en' }, p.text);
    return h('span', { class: 'mention' },
      h('span', { class: 'mention-text', lang }, p.text),
      ' ',
      h('span', { class: 'mention-gloss' }, '(', h('span', { class: 'mention-reading' }, p.reading), p.meaning && ` · ${p.meaning}`, ')'));
  }));
}

function detail(label: string, ...content: Child[]): HTMLElement {
  return h('section', { class: 'detail' }, h('h3', null, label), ...content);
}

function footer(card: Card, ctx: CardCtx): HTMLElement | null {
  const items = audioItems(card, ctx);
  if (card.verified && !card.doubt && !items.length) return null;
  return h('footer', { class: 'card-foot' },
    !card.verified && h('span', { class: 'unverified', title: 'Not yet checked by a native speaker' }, 'Not yet checked by a native speaker'),
    rich(card.doubt, card.lang, 'doubt'),
    items.length > 0 && h('button', { class: 'report-link', onclick: (e: Event) => { e.stopPropagation(); reportFlow(card, ctx, items); } }, '🚩 Report audio'));
}

// ---------- 🚩 Report audio (docs/05b-spanish-audio.md §3) ----------

interface AudioItem { label: string; path: string }

/** Every recording this card can play, with what it says. */
function audioItems(card: Card, ctx: CardCtx): AudioItem[] {
  const items: AudioItem[] = [];
  const add = (label: string, path: string | undefined) => {
    if (path && audioSource(path) && !items.some((i) => i.path === path)) items.push({ label, path });
  };
  switch (card.kind) {
    case 'word': {
      const v = mainVariantFor(card, ctx.variants);
      add(resolveWord(card, v).text, wordAudioFor(card, v, ctx).path);
      for (const o of shownVariantsFor(card, ctx.variants)) add(resolveWord(card, o).text, resolveWord(card, o).audio);
      for (const a of card.alsoSaid ?? []) add(a.text, a.audio);
      for (const x of card.sentences ?? []) add(x.text, x.audio);
      break;
    }
    case 'letter': add(card.letter, card.audio); break;
    case 'reading':
      add(card.pattern ?? card.title, cardAudio(card, ctx));
      for (const e of card.examples) {
        add(e.text, exampleAudio(e, ctx));
        for (const v of ctx.variants?.show ?? []) add(e.text, resolveExample(e, v).audio);
      }
      break;
    case 'english': add(card.text, card.audio); break;
  }
  return items;
}

function report(card: Card, ctx: CardCtx, item: AudioItem): void {
  const file = audioSource(item.path)!;
  const code = ctx.config.code;
  reportAudio(code, { file, text: item.label, cardId: card.id, date: new Date().toISOString().slice(0, 10) });
  buzz();
  toast('Reported. The list is in Settings → Reported audio.', { label: 'Undo', run: () => unreportAudio(code, file) });
}

function reportFlow(card: Card, ctx: CardCtx, items: AudioItem[]): void {
  if (items.length === 1) return report(card, ctx, items[0]);
  const close = sheet('Which recording sounds wrong?', h('ul', { class: 'report-list' }, items.map((it) =>
    h('li', null,
      audioButton(it.path),
      h('span', { class: 'target small', lang: card.lang }, it.label),
      h('small', { class: 'report-file' }, audioSource(it.path)!.split('/').pop()),
      h('button', { class: 'btn', onclick: () => { close(); report(card, ctx, it); } }, '🚩 Report')))));
}

// ---------- One standard voice (docs/05b-spanish-audio.md, Phase A) ----------

/**
 * The recording for a word in a variant: its own file if there is one; otherwise, while the language
 * has one standard voice (config.audioStandard), the standard's recording when it says the same word.
 */
function wordAudioFor(card: WordCard, variant: string | undefined, ctx: CardCtx): { path?: string; standard?: boolean } {
  const own = resolveWord(card, variant);
  if (audioUrl(own.audio)) return { path: own.audio };
  const std = ctx.config.audioStandard;
  if (!std || !variant || variant === std || (card.onlyIn && !card.onlyIn.includes(std))) return {};
  const s = resolveWord(card, std);
  return s.text === own.text && audioUrl(s.audio) ? { path: s.audio, standard: true } : {};
}

/** A reading example plays the standard's recording only where it sounds the same (the sound is the point here). */
function exampleAudio(e: ReadingCard['examples'][number], ctx: CardCtx): string | undefined {
  const own = resolveExample(e, ctx.variants?.main);
  const std = ctx.config.audioStandard;
  if (audioUrl(own.audio) || !std) return own.audio;
  const s = resolveExample(e, std);
  return s.ipa === own.ipa ? s.audio : undefined;
}

/** "🔊 Audio: Spanish from Spain", when the main variant isn't the one with audio. */
function audioNote(ctx: CardCtx): HTMLElement | null {
  const std = ctx.config.audioStandard;
  if (!std || !ctx.variants || ctx.variants.main === std) return null;
  const name = ctx.config.variants?.find((v) => v.code === std)?.name ?? std;
  return h('p', { class: 'audio-note' }, `🔊 Audio: ${ctx.config.name} from ${name}`);
}

/** Wraps every occurrence of the pattern (e.g. "rz / ż") in <mark>. */
export function highlighted(text: string, pattern: string | undefined): Child[] {
  const parts = (pattern ?? '').split('/').map((p) => p.trim()).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!parts.length) return [text];
  const re = new RegExp(`(${parts.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(re).map((piece, i) => (i % 2 === 1 ? h('mark', null, piece) : piece));
}

const variantInfo = (ctx: CardCtx) => Object.fromEntries((ctx.config.variants ?? []).map((v) => [v.code, v]));

// ---------- Word / phrase card ----------

/** The shown variants that apply to this card: a partial variant (Western Armenian) only where the card has its data. */
function cardVariants(card: WordCard, ctx: CardCtx): string[] {
  const partial = new Set((ctx.config.variants ?? []).filter((v) => v.partial).map((v) => v.code));
  return shownVariantsFor(card, ctx.variants).filter((v) => !partial.has(v) || card.variants?.[v] || card.onlyIn?.includes(v));
}

function variantBlock(card: WordCard, ctx: CardCtx, main: ResolvedWord): HTMLElement | null {
  const codes = cardVariants(card, ctx);
  if (codes.length < 2) return null;
  const info = variantInfo(ctx);
  const all = codes.map((c) => resolveWord(card, c));
  const others = all.slice(1);
  if (others.every((o) => sameWord(o, main))) {
    return h('div', { class: 'variants same' }, '✓ Same in all selected variants');
  }
  const sameText = all.every((r) => r.text === main.text);
  return h(
    'section',
    { class: 'variants' },
    h('h3', null, 'In other variants'),
    others.map((r) => {
      const details = h('div', { class: 'variant-details', hidden: true },
        r.ipa && chip(null, r.ipa, 'ipa'),
        r.soundRu && h('span', { lang: 'ru' }, chip('RU', r.soundRu)),
        rich(r.notes, card.lang, 'note'));
      const differs = r.text !== main.text;
      // A different meaning label (a price written $2.50 instead of 2,50 €) is shown next to the word.
      const label = r.en && r.en !== main.en ? h('span', { class: 'variant-label' }, r.en) : null;
      return h(
        'div',
        { class: 'variant-row' },
        h(
          'button',
          {
            class: 'variant-main',
            'aria-expanded': 'false',
            onclick: (e: Event) => {
              details.hidden = !details.hidden;
              (e.currentTarget as HTMLElement).setAttribute('aria-expanded', String(!details.hidden));
            },
          },
          h('span', { class: 'vflag', title: info[r.variant!]?.name }, info[r.variant!]?.flag ?? r.variant),
          sameText
            ? h('span', { class: 'variant-sound' }, r.soundEn, sameWord(r, main) && h('span', { class: 'same-as' }, ' · same'))
            : [h('span', { class: differs ? 'variant-text differs' : 'variant-text' }, r.text, genderBadge(r.gender)), label, h('span', { class: 'variant-sound' }, r.soundEn)],
        ),
        audioButton(r.audio),
        details,
      );
    }),
  );
}

/** 🔗 The same word in the sister languages that are switched on (§13). Tap one to hear it. */
function sisterRow(card: WordCard): HTMLElement | null {
  const sisters = sistersOf(card);
  if (!sisters.length) return null;
  return h('section', { class: 'detail sisters' },
    h('h3', null, '🔗 Sister languages'),
    h('ul', { class: 'sister-list' }, sisters.map(({ lang, card: s }) => {
      const path = typeof s.audio === 'string' ? s.audio : undefined;
      const can = !!audioUrl(path);
      const name = configs[lang]?.name ?? lang;
      return h('li', null, h(can ? 'button' : 'div', {
        class: 'sister',
        'aria-label': can ? `Play ${name}: ${s.text}` : `${name}: ${s.text}`,
        onclick: can ? (e: Event) => { e.stopPropagation(); play(path); } : undefined,
      },
        flag(lang, 22),
        h('span', { class: 'target small', lang }, s.text),
        s.soundRu && h('span', { class: 'reading-inline', lang: 'ru' }, s.soundRu),
        can && h('span', { class: 'sister-play', 'aria-hidden': 'true' }, '🔊')));
    })));
}

/** 👂 on a phrase you'll mostly hear (what the cashier or driver says), so you learn to recognise it. */
function heardTag(card: WordCard): HTMLElement | null {
  return card.heard ? h('span', { class: 'heard-tag', title: 'You’ll hear this: learn to recognise it' }, '👂 You’ll hear this') : null;
}

/** A small 🇦🇹 Austria tag for a region named on an "Also said" variant. */
function regionTag(code: string, config: LangConfig): HTMLElement {
  const r = config.regions?.[code];
  return h('span', { class: 'region-tag' }, r ? `${r.flag} ${r.name}` : code.toUpperCase());
}

/** The regions a card's "Also said" variants come from, as tags at the top of the card. */
function regionTags(card: WordCard, config: LangConfig): HTMLElement | null {
  const codes = [...new Set((card.alsoSaid ?? []).map((a) => a.region).filter((r): r is string => !!r))];
  return codes.length ? h('div', { class: 'region-tags' }, codes.map((c) => regionTag(c, config))) : null;
}

/** "Also said": shorter or casual ways to say the same thing (or a region's own word), each with its reading, a note and audio. */
function alsoSaidBlock(card: WordCard, config: LangConfig): HTMLElement | null {
  if (!card.alsoSaid?.length) return null;
  return detail('Also said', h('ul', { class: 'examples reading-examples also-said' }, card.alsoSaid.map((a) =>
    h('li', null,
      a.region && regionTag(a.region, config),
      h('div', { class: 'example-head' }, target(card, a.text, 'target small'), audioButton(a.audio)),
      h('div', { class: 'example-pron' }, h('span', { lang: 'ru' }, a.soundRu), h('span', { class: 'also-sound-en' }, a.soundEn)),
      rich(a.note, card.lang, 'also-note')))));
}

// ---------- 🙋 About me: levels and 📜 story cards (plan §19) ----------

export const LEVEL_NAMES: Record<number, string> = { 1: 'In one sentence', 2: 'A bit more', 3: 'The full story' };

/** A small "Level 2 · A bit more" tag on About me phrases (the words are all level 1: no tag). */
function levelTag(card: WordCard): HTMLElement | null {
  return card.level && card.section === 'phrases' ? h('span', { class: 'level-tag' }, `Level ${card.level} · ${LEVEL_NAMES[card.level]}`) : null;
}

function breakdownList(card: WordCard, list: NonNullable<WordCard['breakdown']>): HTMLElement {
  return h('ul', { class: 'breakdown' }, list.map((b) =>
    h('li', null, target(card, b.text, 'target small'), b.soundRu && h('span', { class: 'reading-inline', lang: 'ru' }, b.soundRu), h('span', null, b.en), h('span', { class: 'ru', lang: 'ru' }, b.ru))));
}

/**
 * 📜 A story card: the whole paragraph, each sentence tappable (its readings, meaning, word by word
 * and audio), ▶ Play all, and the translation (collapsible).
 */
function storyFull(card: WordCard, ctx: CardCtx): HTMLElement {
  const sentences = card.sentences ?? [];
  const spans = sentences.map((s, i) => h('span', {
    class: 'story-sentence no-tap', role: 'button', tabindex: '0', lang: card.lang,
    onclick: (e: Event) => { e.stopPropagation(); pick(i, true); },
    onkeydown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); pick(i, true); } },
  }, s.text));
  const panel = h('div', { class: 'story-panel no-tap' }, h('p', { class: 'story-help' }, 'Tap a sentence to see how to read it and what it means.'));
  let picked = -1;
  function mark(i: number) {
    spans.forEach((el, k) => el.classList.toggle('on', k === i));
  }
  function pick(i: number, sound: boolean) {
    picked = i;
    mark(i);
    const s = sentences[i];
    panel.replaceChildren(...[
      h('div', { class: 'example-head' }, h('span', { class: 'story-num' }, `${i + 1} / ${sentences.length}`), target(card, s.text, 'target small'), audioButton(s.audio)),
      pron(s.ipa, s.soundEn, s.soundRu),
      h('div', { class: 'meaning' }, h('div', { class: 'en' }, s.en), h('div', { class: 'ru', lang: 'ru' }, s.ru)),
      s.breakdown?.length ? breakdownList(card, s.breakdown) : null,
    ].filter((x): x is HTMLElement => !!x));
    if (sound) play(s.audio);
  }
  const hasAudio = sentences.some((s) => audioSource(s.audio ?? ''));
  const playBtn = hasAudio ? h('button', {
    class: 'start-btn story-play',
    onclick: (e: Event) => {
      e.stopPropagation();
      playAll(sentences.map((s) => s.audio), (i) => {
        if (i === -1) mark(picked);
        else mark(i);
      });
    },
  }, '▶ Play all') : null;
  return h(
    'article',
    { class: 'card word story' },
    h('div', { class: 'card-hero' },
      h('div', { class: 'tags' }, h('span', { class: 'story-tag' }, '📜 Story'), levelTag(card)),
      h('div', { class: 'meaning' }, h('div', { class: 'en' }, card.en), h('div', { class: 'ru', lang: 'ru' }, card.ru))),
    h('p', { class: 'story-text no-tap' }, spans.flatMap((el, i) => (i ? [' ', el] : [el]))),
    playBtn && h('div', { class: 'story-actions' }, playBtn),
    panel,
    h('details', { class: 'detail story-translation' },
      h('summary', null, 'Translation'),
      h('p', { class: 'en' }, sentences.map((s) => s.en).join(' ')),
      h('p', { class: 'ru', lang: 'ru' }, sentences.map((s) => s.ru).join(' '))),
    rich(card.notes, card.lang, 'note center'),
    card.context && detail('Usage', rich(card.context, card.lang)),
    footer(card, ctx),
  );
}

function wordFull(card: WordCard, ctx: CardCtx): HTMLElement {
  if (card.type === 'story') return storyFull(card, ctx);
  const v = mainVariantFor(card, ctx.variants);
  const w = resolveWord(card, v);
  const vinfo = v ? variantInfo(ctx)[v] : undefined;
  return h(
    'article',
    { class: 'card word' },
    h('div', { class: 'card-hero' },
      vinfo && cardVariants(card, ctx).length > 1 && h('span', { class: 'variant-tag' }, `${vinfo.flag} ${vinfo.name}`),
      heardTag(card),
      levelTag(card),
      regionTags(card, ctx.config),
      h('div', { class: 'headword' }, target(card, w.text, 'target big'), genderBadge(w.gender)),
      pron(w.ipa, w.soundEn, w.soundRu),
      h('div', { class: 'meaning' }, h('div', { class: 'en' }, w.en), h('div', { class: 'ru', lang: 'ru' }, w.ru)),
      isVerb(card) && verbHero(card, ctx.config.conjugation, rich),
      wordAudioFor(card, v, ctx).standard && audioNote(ctx)),
    sisterRow(card),
    rich(w.notes, card.lang, 'note center'),
    variantBlock(card, ctx, w),
    alsoSaidBlock(card, ctx.config),
    card.forms?.length &&
      detail('Forms', h('ul', { class: 'breakdown' }, card.forms.map((b) =>
        h('li', null, target(card, b.text, 'target small'), b.soundRu && h('span', { class: 'reading-inline', lang: 'ru' }, b.soundRu), h('span', null, b.en), h('span', { class: 'ru', lang: 'ru' }, b.ru))))),
    w.breakdown?.length &&
      detail('Word by word', h('ul', { class: 'breakdown' }, w.breakdown.map((b) =>
        h('li', null, target(card, b.text, 'target small'), b.soundRu && h('span', { class: 'reading-inline', lang: 'ru' }, b.soundRu), h('span', null, b.en), h('span', { class: 'ru', lang: 'ru' }, b.ru))))),
    w.example && detail('Example', target(card, w.example.text, 'target small'), w.example.soundRu && h('p', { class: 'reading-inline', lang: 'ru' }, w.example.soundRu), h('p', null, w.example.en), h('p', { class: 'ru', lang: 'ru' }, w.example.ru)),
    w.context && detail('Usage', rich(w.context, card.lang)),
    footer(card, ctx),
  );
}

// ---------- Letter card (Georgian, Armenian) ----------

/** One form of a letter. A card with a capital (Armenian) shows capital and small together where both fit. */
function glyph(card: LetterCard, form: LetterForm, cls = 'glyph', both = false): HTMLElement {
  const text = both && card.capital && form !== 'capital' ? `${card.capital} ${glyphFor(card.letter, form)}` : glyphFor(card.letter, form, card.capital);
  return h('span', { class: `${cls} form-${form}`, lang: card.lang }, text);
}

const FORM_NOTES: Partial<Record<LetterForm, string>> = {
  print: 'How some fonts and signs print it',
  handwritten: 'How people write it',
  asomtavruli: 'Old church capitals',
  nuskhuri: 'Old church small letters',
  serif: 'Books and newspapers',
  sign: 'Display screens and signs',
};

function formTile(card: LetterCard, form: LetterForm): HTMLElement {
  const shape = form === 'handwritten' && card.handwritten
    ? h('img', { class: 'handwritten', src: card.handwritten, alt: `${card.letter}, handwritten` })
    : glyph(card, form, 'glyph', true);
  return h('figure', { class: `form-tile ${form === 'asomtavruli' || form === 'nuskhuri' ? 'church' : ''}` },
    shape,
    h('figcaption', null, h('strong', null, FORM_LABELS[form].split(' (')[0]), h('small', null, FORM_NOTES[form] ?? '')));
}

/** A letter's sound in a variant (Armenian Western), falling back to the card's own (Eastern). */
function letterSound(card: LetterCard, v?: string) {
  const own = (v && card.variants?.[v]) || {};
  return { ipa: own.ipa ?? card.ipa, soundEn: own.soundEn ?? card.soundEn, soundRu: own.soundRu ?? card.soundRu, notes: own.notes };
}

function letterFull(card: LetterCard, ctx: CardCtx): HTMLElement {
  // Armenian: capital and small sit together at the top; the other boxes are printed styles.
  const others = formsOf(card).filter((f) => f !== 'modern' && f !== 'capital');
  const hasChurch = others.some((f) => f === 'asomtavruli' || f === 'nuskhuri');
  const info = variantInfo(ctx);
  const main = ctx.variants?.main;
  const s = letterSound(card, main);
  const rows = (ctx.variants?.show ?? []).filter((v) => v !== main).map((v) => ({ v, r: letterSound(card, v) }))
    .filter(({ r }) => r.ipa !== s.ipa || r.soundRu !== s.soundRu);
  return h(
    'article',
    { class: 'card letter' },
    h('div', { class: 'card-hero' },
      h('div', { class: 'glyph-hero', lang: card.lang }, card.capital ? `${card.capital} ${card.letter}` : card.letter),
      h('div', { class: 'letter-name' }, h('strong', null, card.name)),
      pron(s.ipa, s.soundEn, s.soundRu),
      s.notes && rich(s.notes, card.lang, 'note center'),
      card.value !== undefined && h('p', { class: 'letter-value' }, `Number value: ${card.value.toLocaleString('en')}`)),
    rows.length > 0 && h('section', { class: 'variants' },
      h('h3', null, 'In other variants'),
      rows.map(({ v, r }) => h('div', { class: 'variant-row static' },
        h('span', { class: 'vflag', title: info[v]?.name }, info[v]?.flag ?? v),
        h('span', { class: 'variant-text' }, info[v]?.name ?? v),
        h('span', { class: 'ipa-inline' }, r.ipa),
        h('span', { class: 'variant-sound', lang: 'ru' }, r.soundRu),
        r.notes && rich(r.notes, card.lang, 'note')))),
    others.length > 0 && h('section', { class: 'detail' },
      h('h3', null, card.capital ? 'Printed styles' : 'Other forms of this letter'),
      h('div', { class: 'form-grid' }, others.map((f) => formTile(card, f))),
      hasChurch && h('p', { class: 'hint' }, 'The church scripts are still seen on churches, icons and monuments.')),
    card.examples.length > 0 &&
      detail('Example', h('ul', { class: 'examples' }, card.examples.map((e) =>
        h('li', null, target(card, e.text, 'target small'), e.ipa && h('span', { class: 'ipa-inline' }, e.ipa), e.soundRu && h('span', { class: 'reading-inline', lang: 'ru' }, e.soundRu), h('span', null, e.en), h('span', { class: 'ru', lang: 'ru' }, e.ru))))),
    card.context && detail('Notes', rich(card.context, card.lang)),
    footer(card, ctx),
  );
}

// ---------- Reading card ----------

function readingFull(card: ReadingCard, ctx: CardCtx): HTMLElement {
  const shown = ctx.variants?.show ?? [];
  const main = ctx.variants?.main;
  const info = variantInfo(ctx);
  return h(
    'article',
    { class: 'card reading' },
    h('div', { class: 'card-hero' },
      card.pattern && target(card, card.pattern, 'target big pattern'),
      h('h2', { class: 'reading-title' }, card.title),
      pron(card.ipa && card.ipa !== '—' ? card.ipa : undefined, card.soundEn, card.soundRu),
      audioNote(ctx)),
    detail('Rule', rich(card.rule, card.lang)),
    detail(
      'Examples',
      h('ul', { class: 'examples reading-examples' }, card.examples.map((e) => {
        const r = resolveExample(e, main);
        // Every other selected variant gets a row when it sounds different or has its own recording.
        const variantRows = shown.length > 1
          ? shown.filter((v) => v !== main).map((v) => ({ v, r: resolveExample(e, v) })).filter((x) => x.r.ipa !== r.ipa || (audioUrl(x.r.audio) && x.r.audio !== r.audio))
          : [];
        return h(
          'li',
          null,
          h('div', { class: 'example-head' }, h('span', { class: 'target small', lang: card.lang }, highlighted(e.text, card.pattern)), audioButton(exampleAudio(e, ctx))),
          h('div', { class: 'example-pron' }, h('span', { class: 'ipa-inline' }, r.ipa), h('span', { lang: 'ru' }, r.soundRu)),
          h('div', { class: 'example-meaning' }, e.en, ' · ', h('span', { lang: 'ru' }, e.ru)),
          variantRows.map(({ v, r: vr }) =>
            h('div', { class: 'example-variant' }, h('span', { class: 'vflag' }, info[v]?.flag ?? v), h('span', { class: 'ipa-inline' }, vr.ipa), h('span', { lang: 'ru' }, vr.soundRu), audioButton(vr.audio))),
        );
      })),
    ),
    card.exceptions?.length && detail('Exceptions', h('div', { class: 'exceptions' }, card.exceptions.map((e) => rich(e, card.lang)))),
    footer(card, ctx),
  );
}

// ---------- English card ----------

function englishFull(card: EnglishCard, ctx: CardCtx): HTMLElement {
  const ipa = typeof card.ipa === 'string' ? { uk: card.ipa } : card.ipa;
  const examples = typeof card.example === 'string' ? [card.example] : (card.example ?? []);
  return h(
    'article',
    { class: 'card english' },
    h('div', { class: 'card-hero' },
      h('div', { class: 'tags' }, h('span', { class: 'tag-pill' }, card.pos), card.region && h('span', { class: 'tag-pill' }, card.region.toUpperCase())),
      h('div', { class: 'headword' }, h('div', { class: 'target big' }, card.text)),
      h('div', { class: 'pron' },
        // UK and US (the US one only when it differs), then any regional one (AU, IE, SCOT…).
        Object.entries(ipa).filter(([k, v]) => v && !(k === 'us' && v === ipa.uk)).map(([k, v]) => chip(k.toUpperCase(), v!, 'ipa'))),
      h('p', { class: 'definition' }, card.definition),
      h('div', { class: 'meaning' }, h('div', { class: 'ru', lang: 'ru' }, card.ru)),
      card.diagram && diagramView(card.lang, card.diagram.deck, card.diagram.highlight, `Diagram: ${card.text}`)),
    examples.length > 0 && detail('Example', examples.map((e) => h('p', { class: 'example' }, e))),
    card.notes && detail('Notes', h('p', null, card.notes)),
    card.origin && detail('Origin', h('p', null, card.origin)),
    card.related?.length && detail('Related', h('div', { class: 'tags left' }, card.related.map((r) => h('span', { class: 'tag-pill' }, r)))),
    footer(card, ctx),
  );
}

export function renderFull(card: Card, ctx: CardCtx): HTMLElement {
  const el = (() => {
    switch (card.kind) {
      case 'word': return wordFull(card, ctx);
      case 'letter': return letterFull(card, ctx);
      case 'reading': return readingFull(card, ctx);
      case 'english': return englishFull(card, ctx);
    }
  })();
  // 📜 A story shows its sentences' readings only when one is tapped: count them in from the start.
  const more = card.kind === 'word' ? (card.sentences ?? []).flatMap((x) => [x.soundEn, x.soundRu, ...(x.breakdown ?? []).map((b) => b.soundRu ?? '')]) : [];
  const key = signKey(el, ctx.config, card.lang, more);
  if (key) el.insertBefore(key, el.querySelector(':scope > .card-foot'));
  return el;
}

// ---------- Signs in the readings (ð, ˀ, θ, ' …) ----------

/** The readings shown on a card (sound-alikes, not IPA), where special signs can appear. */
const READING_SELECTOR = '.pchip:not(.ipa) .pchip-value, .reading-inline, .mention-reading, .example-pron > span:not(.ipa-inline), .variant-sound';

/** A small key under the card: the signs its readings use. Tap to see what each means. */
function signKey(el: HTMLElement, config: LangConfig, lang: string, more: string[] = []): HTMLElement | null {
  const texts = [...[...el.querySelectorAll(READING_SELECTOR)].map((e) => e.textContent ?? ''), ...more];
  const found = signsIn(texts, config.readingSigns);
  if (!found.length) return null;
  return h('details', { class: 'sign-key' },
    h('summary', null, h('span', { class: 'sign-key-label' }, 'Signs in the readings:'), ' ', found.map((s) => h('span', { class: 'sign-chip' }, s))),
    h('ul', null, found.map((s) => h('li', null, h('span', { class: 'sign-chip' }, s), rich(config.readingSigns![s], lang)))));
}

// ---------- Test mode: the front of the card ----------

export function pickFace(card: Card): Face {
  if (card.kind === 'letter') {
    const forms = formsOf(card);
    return { form: forms[Math.floor(Math.random() * forms.length)] };
  }
  if (card.kind === 'reading') return { example: Math.floor(Math.random() * Math.max(1, card.examples.length)) };
  return {};
}

export function renderFront(card: Card, ctx: CardCtx, face: Face): HTMLElement {
  let main: Child;
  let hint = 'Read it or recall it, then tap Reveal';
  switch (card.kind) {
    case 'word': {
      const v = mainVariantFor(card, ctx.variants);
      const vinfo = v && cardVariants(card, ctx).length > 1 ? variantInfo(ctx)[v] : undefined;
      if (card.type === 'story') {
        main = [h('span', { class: 'story-tag' }, '📜 Story'), target(card, card.text ?? '', 'target story-text')];
        hint = 'Read the story aloud, then tap Reveal';
        break;
      }
      main = [vinfo && h('span', { class: 'variant-tag' }, `${vinfo.flag} ${vinfo.name}`), heardTag(card), target(card, resolveWord(card, v).text, 'target huge')];
      break;
    }
    case 'letter':
      main = h('div', { class: 'glyph-hero' },
        face.form === 'handwritten' && card.handwritten
          ? h('img', { class: 'handwritten', src: card.handwritten, alt: 'handwritten letter' })
          : glyph(card, face.form ?? 'modern', 'glyph'));
      hint = 'Name the letter or its sound';
      break;
    case 'reading': {
      const ex = card.examples[face.example ?? 0];
      main = target(card, ex ? ex.text : card.title, 'target huge');
      hint = 'Read it aloud, then tap Reveal';
      break;
    }
    case 'english':
      main = [h('div', { class: 'tags' }, h('span', { class: 'tag-pill' }, card.pos)), h('div', { class: 'target huge' }, card.text)];
      hint = 'Recall the meaning, then tap Reveal';
      break;
  }
  return h('article', { class: 'card front' }, h('div', { class: 'front-main' }, main), h('p', { class: 'hint' }, hint));
}

/** A note shown after Reveal in Test mode, e.g. which letter form was shown. */
export function faceNote(card: Card, face: Face): string | null {
  if (card.kind === 'letter' && face.form && face.form !== 'modern') return `You saw: ${FORM_LABELS[face.form]}`;
  return null;
}

/** The audio for the card's 🔊 button in the bottom bar. */
export function cardAudio(card: Card, ctx: CardCtx): string | undefined {
  if (card.kind === 'word') return wordAudioFor(card, mainVariantFor(card, ctx.variants), ctx).path;
  if (card.kind === 'reading') {
    if (typeof card.audio === 'string') return card.audio;
    const own = card.audio?.[ctx.variants?.main ?? ''];
    return audioUrl(own) || !ctx.config.audioStandard ? own : card.audio?.[ctx.config.audioStandard];
  }
  return card.audio;
}

/** One-line summary for lists (Archive). */
export function cardSummary(card: Card, ctx: CardCtx): { text: string; sub: string } {
  switch (card.kind) {
    case 'word': {
      if (card.type === 'story') return { text: `📜 ${card.sentences?.[0]?.text ?? card.text ?? ''} …`, sub: card.en ?? '' };
      const w = resolveWord(card, mainVariantFor(card, ctx.variants));
      return { text: w.text, sub: [w.soundRu, w.en].filter(Boolean).join(' · ') };
    }
    case 'letter': return { text: card.letter, sub: `${card.name} · ${card.soundEn}` };
    case 'reading': return { text: card.pattern ?? '📘', sub: card.title };
    case 'english': return { text: card.text, sub: card.definition };
  }
}
