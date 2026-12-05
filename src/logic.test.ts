import { describe, expect, it } from 'vitest';
import { LANG_ORDER, configs, loadLanguage, mergeCategories } from './data';
import { getDeck, getMenu, learnFirstCards } from './decks';
import { formsOf, glyphFor, letterForms } from './georgian';
import { makeQuestion, makeRound, quizTypesFor, type QuizEnv } from './quiz';
import { seededRandom, shuffle } from './random';
import { parseRich, plainRich } from './rich';
import type { Card, WordCard } from './types';
import { isVisible, mainVariantFor, resolveWord, shownVariantsFor } from './variants';

const all = () => true;

describe('data loading', () => {
  it('loads every language with cards in each section', async () => {
    for (const code of LANG_ORDER) {
      const data = await loadLanguage(code);
      expect(data.cards.length).toBeGreaterThan(0);
      for (const s of configs[code].sections) expect(data.sections[s.id]?.cards.length, `${code}/${s.id}`).toBeGreaterThan(0);
    }
  });

  it('merges shared and language categories (same id replaces, new id appends)', () => {
    const es = configs.es.sections.find((s) => s.id === 'words')!;
    const cats = mergeCategories(es);
    const culture = cats.find((c) => c.id === 'culture')!;
    expect(culture.subdecks?.length).toBe(6);
    expect(cats.filter((c) => c.id === 'culture')).toHaveLength(1);
    expect(cats.at(-1)?.id).toBe('false-friends');
    expect(cats[0].id).toBe('numbers');
  });
});

describe('decks', () => {
  it('orders Learn First by sub-deck, then by order', async () => {
    const ka = await loadLanguage('ka');
    const lf = learnFirstCards(ka.sections.words!, all) as WordCard[];
    const decks = configs.ka.sections.find((s) => s.id === 'words')!.learnFirst!.decks.map((d) => d.id);
    const ranks = lf.map((c) => [decks.indexOf(c.learnFirst!.deck), c.learnFirst!.order]);
    const sorted = [...ranks].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    expect(ranks).toEqual(sorted);
    expect(lf[0].id).toBe('gamarjoba');
  });

  it('a category deck includes its sub-decks', async () => {
    const pl = await loadLanguage('pl');
    const food = getDeck(pl, 'words', 'cat.food', all)!;
    const drinks = getDeck(pl, 'words', 'cat.food-drinks', all)!;
    expect(food.cards.length).toBeGreaterThan(drinks.cards.length);
    expect(drinks.cards.every((c) => c.categories.includes('food-drinks'))).toBe(true);
    const menu = getMenu(pl, 'words', 'cat.food', all)!;
    expect(menu.items[0].title).toBe('All');
    expect(menu.items).toHaveLength(7);
  });

  it('Letters "random" is the alphabet only; reading tips are their own deck', async () => {
    const ka = await loadLanguage('ka');
    expect(getDeck(ka, 'letters', 'random', all)!.cards.every((c) => c.kind === 'letter')).toBe(true);
    expect(getDeck(ka, 'letters', 'cat.reading-tips', all)!.cards.every((c) => c.kind === 'reading')).toBe(true);
  });

  it('unknown decks return null', async () => {
    const fr = await loadLanguage('fr');
    expect(getDeck(fr, 'words', 'cat.nope', all)).toBeNull();
    expect(getDeck(fr, 'words', 'lf.nope', all)).toBeNull();
  });
});

describe('Georgian scripts', () => {
  it('works out all four forms', () => {
    expect(letterForms('ა')).toEqual({ mkhedruli: 'ა', mtavruli: 'Ა', asomtavruli: 'Ⴀ', nuskhuri: 'ⴀ' });
    expect(letterForms('ჰ')).toEqual({ mkhedruli: 'ჰ', mtavruli: 'Ჰ', asomtavruli: 'Ⴠ', nuskhuri: 'ⴠ' });
    expect(glyphFor('ღ', 'nuskhuri')).toBe('ⴖ');
    expect(formsOf({})).toEqual(['modern', 'asomtavruli', 'nuskhuri']);
    expect(formsOf({ printVariant: true })).toEqual(['modern', 'print', 'asomtavruli', 'nuskhuri']);
    expect(letterForms('a')).toBeNull();
  });
});

describe('Spanish variants', () => {
  const choice = { show: ['es', 'mx', 'rio'], main: 'es' };

  it('resolves per-variant fields with fallback to the shared ones', async () => {
    const es = await loadLanguage('es');
    const bus = es.byId.get('bus') as WordCard;
    expect(resolveWord(bus, 'mx').text).toBe('el camión');
    expect(resolveWord(bus, 'mx').en).toBe('bus');
    expect(resolveWord(bus, 'car').gender).toBe('f');
    expect(resolveWord(bus, 'mx').audio).toBe('audio/es/words/bus.mx.mp3');
    const calle = es.byId.get('calle') as WordCard;
    expect(resolveWord(calle, 'rio')).toMatchObject({ text: 'la calle', soundEn: 'lah KAH-sheh' });
  });

  it('hides variant-only cards and picks a sensible main variant', async () => {
    const es = await loadLanguage('es');
    const che = es.byId.get('che') as WordCard;
    expect(isVisible(che, { show: ['es'], main: 'es' })).toBe(false);
    expect(isVisible(che, choice)).toBe(true);
    expect(mainVariantFor(che, choice)).toBe('rio');
    expect(shownVariantsFor(es.byId.get('bus') as WordCard, choice)).toEqual(['es', 'mx', 'rio']);
  });
});

describe('quiz', () => {
  const env = (pool: Card[], over: Partial<QuizEnv> = {}): QuizEnv => ({
    pool,
    wider: pool,
    enabled: () => true,
    variants: null,
    variantInfo: {},
    audio: () => undefined,
    rng: seededRandom(42),
    ...over,
  });

  it('makes questions with distinct options and one right answer, for every language', async () => {
    for (const code of LANG_ORDER) {
      const data = await loadLanguage(code);
      for (const s of Object.values(data.sections)) {
        const variants = code === 'es' ? { show: ['es', 'mx', 'rio'], main: 'es' } : null;
        const variantInfo = Object.fromEntries((configs[code].variants ?? []).map((v) => [v.code, { flag: v.flag, name: v.name }]));
        const pool = s!.cards.filter((c) => c.kind !== 'word' || isVisible(c, variants));
        const round = makeRound(pool, env(pool, { variants, variantInfo }), 50);
        expect(round.length, `${code}/${s!.config.id}`).toBeGreaterThan(0);
        for (const q of round) {
          const labels = q.options.map((o) => o.label.toLowerCase());
          expect(new Set(labels).size, `${code} ${q.type} ${q.card.id}`).toBe(labels.length);
          expect(q.options.length).toBeGreaterThanOrEqual(2);
          expect(q.options.length).toBeLessThanOrEqual(4);
          expect(q.correct).toBeGreaterThanOrEqual(0);
        }
      }
    }
  });

  it('skips audio questions when there is no audio, and respects turned-off types', async () => {
    const pl = await loadLanguage('pl');
    const words = pl.sections.words!.cards;
    for (let i = 0; i < 20; i++) {
      const q = makeQuestion(words[i % words.length], env(words, { rng: Math.random, enabled: (t) => t !== 'text-meaning' }));
      expect(q?.type).toBe('meaning-text');
    }
  });

  it('"How do they say it in…?" uses the chosen variant\'s word', async () => {
    const es = await loadLanguage('es');
    const bus = es.byId.get('bus')!;
    const words = es.sections.words!.cards;
    const variantInfo = Object.fromEntries(configs.es.variants!.map((v) => [v.code, { flag: v.flag, name: v.name }]));
    const q = makeQuestion(bus, env(words, { enabled: (t) => t === 'variant-word', variants: { show: ['es', 'mx'], main: 'es' }, variantInfo }))!;
    expect(q.options[q.correct].label).toBe('el camión');
  });

  it('lists question types per language', () => {
    expect(quizTypesFor(configs.ka)).toContain('same-letter');
    expect(quizTypesFor(configs.en)).toEqual(['definition-word', 'word-definition']);
    expect(quizTypesFor(configs.es)).toContain('variant-word');
    expect(quizTypesFor(configs.fr)).not.toContain('variant-word');
  });
});

describe('foreign words in notes', () => {
  it('reads {{word|reading|meaning}}, {{letter|reading}} and {{en:…}}', () => {
    const parts = parseRich('Ответ: {{გაგიმარჯოს|га-ги-мар-джо́с|победы тебе}}. Не путайте с {{ღ|гх}}, как {{en:th}}.');
    expect(parts.filter((p) => p.kind === 'mention')).toEqual([
      { kind: 'mention', text: 'გაგიმარჯოს', reading: 'га-ги-мар-джо́с', meaning: 'победы тебе' },
      { kind: 'mention', text: 'ღ', reading: 'гх', meaning: undefined },
    ]);
    expect(parts.find((p) => p.kind === 'english')?.text).toBe('th');
    expect(plainRich('a {{b|c|d}} e')).toBe('a b e');
  });

  it('quiz options in the language being learned carry their reading and meaning', async () => {
    const ka = await loadLanguage('ka');
    const words = ka.sections.words!.cards;
    const q = makeQuestion(ka.byId.get('gamarjoba')!, {
      pool: words, wider: words, enabled: (t) => t === 'meaning-text', variants: null, variantInfo: {}, audio: () => undefined, rng: seededRandom(1),
    })!;
    for (const o of q.options) expect(o.reveal, o.label).toMatch(/ · /);
    expect(q.options[q.correct].reveal).toBe('га-мар-джо́-ба · Здравствуйте');
  });
});

describe('shuffle', () => {
  it('is repeatable with the same seed', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    expect(shuffle(items, seededRandom(7))).toEqual(shuffle(items, seededRandom(7)));
    expect(shuffle(items, seededRandom(7)).sort()).toEqual(items);
  });
});
