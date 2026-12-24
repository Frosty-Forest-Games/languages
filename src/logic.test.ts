import { describe, expect, it } from 'vitest';
import { LANG_ORDER, configs, loadLanguage, mergeCategories, myLanguages } from './data';
import { byLevel, cardLevel, categoryCards, getDeck, getMenu, getPackDeck, learnFirstCards } from './decks';
import { conceptIndex, sisterCodes, sisterWords } from './sisters';
import { STARRED, createPack, deletePack, inAnyPack, nextPackName, removeFromPack, renamePack, resolveIds, toggleId, togglePackCard } from './packs';
import type { LangCode } from './types';
import { formsOf, glyphFor, letterForms } from './letters';
import { buildNumber, buildPrice, formula, frenchFormula, isPracticeDeck, pluralForm, practiceCards, practiceRange, stressRu, type NumberParts } from './numbers';
import kaNumberParts from '../data/ka/number-parts.json';
import plNumberParts from '../data/pl/number-parts.json';
import frNumberParts from '../data/fr/number-parts.json';
import esNumberParts from '../data/es/number-parts.json';
import hyNumberParts from '../data/hy/number-parts.json';
import svNumberParts from '../data/sv/number-parts.json';
import noNumberParts from '../data/no/number-parts.json';
import daNumberParts from '../data/da/number-parts.json';
import trNumberParts from '../data/tr/number-parts.json';
import deNumberParts from '../data/de/number-parts.json';
import ptNumberParts from '../data/pt/number-parts.json';
import nlNumberParts from '../data/nl/number-parts.json';
import { isStory, makeQuestion, makeRound, quizOn, quizTypesFor, type QuizEnv } from './quiz';
import { seededRandom, shuffle } from './random';
import { parseRich, plainRich } from './rich';
import { cardLines, noteText, reportText, reviewText } from './review';
import type { Card, WordCard } from './types';
import { isVisible, mainVariantFor, resolveWord, shownVariantsFor } from './variants';
import { isVerb, verbFormAudio, verbTables } from './verbs';
import { signsIn } from './signs';
import { buildIndex, matchRank, normalize, search, searchPacks } from './search';

const all = () => true;

describe('data loading', () => {
  it('loads every language with cards in each section', async () => {
    for (const code of LANG_ORDER) {
      const data = await loadLanguage(code);
      expect(data.cards.length).toBeGreaterThan(0);
      for (const s of configs[code].sections) expect(data.sections[s.id]?.cards.length, `${code}/${s.id}`).toBeGreaterThan(0);
    }
  });

  it('places a language\'s own category after the one it names', () => {
    const cats = mergeCategories(
      { id: 'words', name: 'W', icon: 'x', layout: 'standard', sharedCategories: 'words', categories: [{ id: 'mine', name: 'Mine', icon: 'm', after: 'little-words' }, { id: 'last', name: 'Last', icon: 'l' }] },
    ).map((c) => c.id);
    expect(cats[cats.indexOf('little-words') + 1]).toBe('mine');
    expect(cats.at(-1)).toBe('last');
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
    expect(resolveWord(bus, 'mx').en).toBe('Bus');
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
    expect(quizTypesFor(configs.en)).toEqual(['definition-word', 'word-definition', 'diagram-part']);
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

describe('Georgian numbers', () => {
  const parts = kaNumberParts as unknown as NumberParts;
  const text = (n: number) => buildNumber(n, parts).text;

  it('counts in twenties', () => {
    expect(text(0)).toBe('ნული');
    expect(text(20)).toBe('ოცი');
    expect(text(30)).toBe('ოცდაათი');
    expect(text(37)).toBe('ოცდაჩვიდმეტი');
    expect(text(64)).toBe('სამოცდაოთხი');
    expect(text(99)).toBe('ოთხმოცდაცხრამეტი');
  });

  it('drops the final -ი of hundreds and thousands before more', () => {
    expect(text(100)).toBe('ასი');
    expect(text(145)).toBe('ას ორმოცდახუთი');
    expect(text(1000)).toBe('ათასი');
    expect(text(1987)).toBe('ათას ცხრაას ოთხმოცდაშვიდი');
    expect(text(2000)).toBe('ორი ათასი');
    expect(text(2026)).toBe('ორი ათას ოცდაექვსი');
    expect(text(120000)).toBe('ას ოცი ათასი');
  });

  it('builds readings with stress on the first syllable of each word', () => {
    const n = buildNumber(1987, parts);
    expect(n.soundRu).toBe('а́-тас цхра́-ас о́тх-моц-да-шви-ди');
    expect(n.ipa).toBe('/ɑtʰɑs t͡sʰχrɑɑs ɔtʰχmɔt͡sʰdɑʃvidi/');
    expect(n.breakdown.map((b) => b.en)).toEqual(['1000', '900', '80 +', '7']);
    expect(stressRu('рва')).toBe('рва');
  });

  it('builds prices and formulas', () => {
    expect(buildPrice(2, 20, parts).text).toBe('ორი ლარი და ოცი თეთრი');
    expect(buildPrice(0, 50, parts).text).toBe('ორმოცდაათი თეთრი');
    expect(buildPrice(5, 0, parts).text).toBe('ხუთი ლარი');
    expect(formula(1987)).toBe('1987 = 1000 + 900 + 4 × 20 + 7');
    expect(formula(64)).toBe('64 = 3 × 20 + 4');
    expect(formula(7)).toBe('');
  });

  it('makes a practice deck: 40 different cards, the same for the same seed', () => {
    const a = practiceCards(parts, 'ka', 5);
    expect(a).toHaveLength(40);
    expect(new Set(a.map((c) => c.id)).size).toBe(40);
    expect(practiceCards(parts, 'ka', 5).map((c) => c.text)).toEqual(a.map((c) => c.text));
    expect(practiceCards(parts, 'ka', 6).map((c) => c.id)).not.toEqual(a.map((c) => c.id));
    expect(a.every((c) => c.generated && c.categories.includes('numbers-practice'))).toBe(true);
  });

  it('shows the practice deck in the Numbers menu and as a deck', async () => {
    const ka = await loadLanguage('ka');
    const menu = getMenu(ka, 'words', 'cat.numbers', all)!;
    expect(menu.items.find((i) => i.key === 'cat.numbers-practice')?.cards).toHaveLength(40);
    const deck = getDeck(ka, 'words', 'cat.numbers-practice', all)!;
    expect(deck.generate).toBeTypeOf('function');
    expect(deck.shuffleDefault).toBe(true);
    // The Numbers "All" deck holds only the real cards, not the practice numbers.
    expect(getDeck(ka, 'words', 'cat.numbers', all)!.cards.some((c) => c.generated)).toBe(false);
  });
});

describe('Polish numbers', () => {
  const parts = plNumberParts as unknown as NumberParts;
  const text = (n: number) => buildNumber(n, parts).text;

  it('picks the noun form: 1, 2–4 (not 12–14), the rest', () => {
    expect([1, 2, 4, 5, 12, 14, 21, 22, 24, 25, 112, 122].map(pluralForm)).toEqual(
      ['one', 'few', 'few', 'many', 'many', 'many', 'many', 'few', 'few', 'many', 'many', 'few']);
  });

  it('builds numbers word by word', () => {
    expect(text(0)).toBe('zero');
    expect(text(15)).toBe('piętnaście');
    expect(text(21)).toBe('dwadzieścia jeden');
    expect(text(145)).toBe('sto czterdzieści pięć');
    expect(text(1000)).toBe('tysiąc');
    expect(text(1987)).toBe('tysiąc dziewięćset osiemdziesiąt siedem');
    expect(text(2026)).toBe('dwa tysiące dwadzieścia sześć');
    expect(text(12000)).toBe('dwanaście tysięcy');
    expect(text(21000)).toBe('dwadzieścia jeden tysięcy');
    expect(text(22000)).toBe('dwadzieścia dwa tysiące');
  });

  it('keeps the stress marked in the pieces', () => {
    const n = buildNumber(1987, parts);
    expect(n.soundRu).toBe('ты́-сьонц дже́-вьенчь-сэт о-сьем-дже́-сьонт сье́-дэм');
    expect(n.breakdown.map((b) => b.en)).toEqual(['1000', '900', '80', '7']);
  });

  it('builds prices with the right forms', () => {
    expect(buildPrice(1, 0, parts).text).toBe('jeden złoty');
    expect(buildPrice(2, 50, parts).text).toBe('dwa złote pięćdziesiąt groszy');
    expect(buildPrice(5, 2, parts).text).toBe('pięć złotych dwa grosze');
    expect(buildPrice(0, 1, parts).text).toBe('jeden grosz');
  });

  it('makes a practice deck with Polish price labels', () => {
    const a = practiceCards(parts, 'pl', 3);
    expect(a).toHaveLength(40);
    const price = a.find((c) => c.id.startsWith('practice-price-'));
    expect(price?.en).toMatch(/^\d+,\d\d zł$/);
    expect(a.every((c) => !c.context)).toBe(true);
  });
});

describe('Spanish numbers', () => {
  const parts = esNumberParts as unknown as NumberParts;
  const text = (n: number) => buildNumber(n, parts).text;

  it('writes 16–29 as one word, then tens + y + units; cien vs ciento; un before mil', () => {
    expect(text(16)).toBe('dieciséis');
    expect(text(29)).toBe('veintinueve');
    expect(text(31)).toBe('treinta y uno');
    expect(text(100)).toBe('cien');
    expect(text(101)).toBe('ciento uno');
    expect(text(1000)).toBe('mil');
    expect(text(21000)).toBe('veintiún mil');
    expect(text(100000)).toBe('cien mil');
    expect(text(1987)).toBe('mil novecientos ochenta y siete');
  });

  it('reads each variant its own way and softens b, d, g after a vowel', () => {
    const b = buildNumber(200, parts).variants!;
    expect(b.es.soundRu).toBe('дос-θье́н-тос');
    expect(b.mx.soundRu).toBe('дос-сье́н-тос');
    expect(b.car.soundRu).toBe('дох-сье́н-тох');
    expect(buildNumber(32, parts).variants!.mx.ipa).toBe('/ˈtɾejn.ta i ðos/');
  });

  it('says prices in euros, pesos with centavos, or whole thousands of pesos', () => {
    const p = buildPrice(2, 50, parts).variants!;
    expect([p.es.text, p.es.label]).toEqual(['dos euros con cincuenta', '2,50 €']);
    expect([p.mx.text, p.mx.label]).toEqual(['dos pesos con cincuenta centavos', '$2.50']);
    expect([p.cl.text, p.cl.label]).toEqual(['dos mil quinientos pesos', '$2.500']);
    expect(buildPrice(21, 0, parts).variants!.es.text).toBe('veintiún euros');
    expect(practiceCards(parts, 'es', 1).every((c) => c.variants && Object.keys(c.variants).length === 6)).toBe(true);
  });
});

describe('French numbers', () => {
  const parts = frNumberParts as unknown as NumberParts;
  const text = (n: number) => buildNumber(n, parts).text;

  it('builds 70–99 from 60 and 4 × 20, with et only in 21…71', () => {
    expect(text(21)).toBe('vingt et un');
    expect(text(22)).toBe('vingt-deux');
    expect(text(71)).toBe('soixante et onze');
    expect(text(77)).toBe('soixante-dix-sept');
    expect(text(80)).toBe('quatre-vingts');
    expect(text(81)).toBe('quatre-vingt-un');
    expect(text(99)).toBe('quatre-vingt-dix-neuf');
  });

  it('puts the plural -s on cent and quatre-vingt only at the end', () => {
    expect(text(200)).toBe('deux cents');
    expect(text(201)).toBe('deux cent un');
    expect(text(200000)).toBe('deux cent mille');
    expect(text(80000)).toBe('quatre-vingt mille');
    expect(text(1987)).toBe('mille neuf cent quatre-vingt-sept');
  });

  it('changes sounds before consonants and vowels, stress on the last syllable', () => {
    expect(buildNumber(6, parts).soundRu).toBe('сис');
    expect(buildNumber(600, parts).soundRu).toBe('си са́ⁿ');
    expect(buildNumber(22, parts).soundRu).toBe('вэⁿт-дё́');
    expect(buildNumber(21, parts).ipa).toBe('/vɛ̃.te œ̃/');
    expect(buildPrice(6, 0, parts).soundRu).toBe('си-зё-ро́');
    expect(buildPrice(2, 50, parts).text).toBe('deux euros cinquante');
    expect(buildPrice(1, 0, parts).text).toBe('un euro');
    expect(buildPrice(0, 10, parts).text).toBe('dix centimes');
  });

  it('explains 70–99 with a formula', () => {
    expect(frenchFormula(97)).toBe('97 = 4 × 20 + 17');
    expect(frenchFormula(1975)).toBe('1975 = 1000 + 900 + 60 + 15');
    expect(frenchFormula(80)).toBe('80 = 4 × 20');
    expect(frenchFormula(45)).toBe('');
  });
});

describe('Armenian numbers', () => {
  const parts = hyNumberParts as unknown as NumberParts;
  const n = (x: number) => buildNumber(x, parts);

  it('glues tens and units into one word, and keeps hundreds and thousands apart', () => {
    expect(n(25).text).toBe('քսանհինգ');
    expect(n(134).text).toBe('հարյուր երեսունչորս');
    expect(n(1987).text).toBe('հազար ինը հարյուր ութսունյոթ');
    expect(n(2026).text).toBe('երկու հազար քսանվեց');
    expect(n(21_000).text).toBe('քսանմեկ հազար');
  });

  it('drops the y of երկու inside a word and moves the n onto a following vowel', () => {
    expect(n(22).soundRu).toBe('кы-са-нэр-ку́');
    expect(n(22).ipa).toBe('/kʰə.sɑ.nɛɾˈku/');
    expect(n(88).soundRu).toBe('ут-су-ну́т');
    expect(n(2).soundRu).toBe('ер-ку́');
  });

  it('stresses the last syllable unless it is the schwa', () => {
    expect(n(9).soundRu).toBe('и́-ны');
    expect(n(9).soundEn).toBe('EE-nuh');
    expect(n(39).soundRu).toBe('е-рэ-су-ни́-ны');
    expect(n(10).ipa).toBe('/ˈtɑ.sə/');
  });

  it('puts the hidden schwa of 11, 14–17 and 90 after the n', () => {
    expect(n(11).soundRu).toBe('тас-ны-мэ́к');
    expect(n(16).ipa).toBe('/tɑs.nəˈvɛt͡sʰ/');
    expect(n(18).soundRu).toBe('тас-ну́т');
    expect(n(91).soundRu).toBe('ин-ны-сун-мэ́к');
  });

  it('says prices in whole drams, the noun singular', () => {
    expect(buildPrice(500, 0, parts).text).toBe('հինգ հարյուր դրամ');
    expect(buildPrice(2, 0, parts).text).toBe('երկու դրամ');
    const prices = practiceCards(parts, 'hy', 3).filter((c) => c.id.startsWith('practice-price'));
    expect(prices.length).toBeGreaterThan(0);
    for (const c of prices) expect(c.en).toMatch(/^\d+ ֏$/);
  });
});

describe('Swedish numbers', () => {
  const parts = svNumberParts as unknown as NumberParts;
  const n = (x: number) => buildNumber(x, parts);

  it('writes every number under a million as one word, tens before units', () => {
    expect(n(21).text).toBe('tjugoett');
    expect(n(100).text).toBe('hundra');
    expect(n(250).text).toBe('tvåhundrafemtio');
    expect(n(1987).text).toBe('tusenniohundraåttiosju');
    expect(n(21_000).text).toBe('tjugoetttusen');
    expect(n(32).soundRu).toBe('трэ́-ти-твоо');
  });

  it('says prices with krona / kronor and öre', () => {
    expect(buildPrice(1, 0, parts).text).toBe('en krona');
    expect(buildPrice(2, 50, parts).text).toBe('två kronor och femtio öre');
    expect(buildPrice(0, 50, parts).text).toBe('femtio öre');
    const prices = practiceCards(parts, 'sv', 3).filter((c) => c.id.startsWith('practice-price'));
    for (const c of prices) expect(c.en).toMatch(/^\d+,\d\d kr$/);
  });
});

describe('Turkish numbers', () => {
  const parts = trNumberParts as unknown as NumberParts;
  const n = (x: number) => buildNumber(x, parts);

  it('says every part as a separate word, with no "bir" before yüz and bin', () => {
    expect(n(0).text).toBe('sıfır');
    expect(n(11).text).toBe('on bir');
    expect(n(25).text).toBe('yirmi beş');
    expect(n(100).text).toBe('yüz');
    expect(n(142).text).toBe('yüz kırk iki');
    expect(n(1000).text).toBe('bin');
    expect(n(1987).text).toBe('bin dokuz yüz seksen yedi');
    expect(n(21_500).text).toBe('yirmi bir bin beş yüz');
    expect(n(25).soundRu).toBe('йир-ми́ бэш');
    expect(n(25).breakdown.map((b) => b.en)).toEqual(['20', '5']);
  });

  it('says prices with lira and kuruş, the noun staying singular', () => {
    expect(buildPrice(1, 0, parts).text).toBe('bir lira');
    expect(buildPrice(12, 50, parts).text).toBe('on iki lira elli kuruş');
    expect(buildPrice(0, 50, parts).text).toBe('elli kuruş');
    const prices = practiceCards(parts, 'tr', 3).filter((c) => c.id.startsWith('practice-price'));
    for (const c of prices) expect(c.en).toMatch(/^\d+,\d\d ₺$/);
  });
});

describe('German numbers', () => {
  const parts = deNumberParts as unknown as NumberParts;
  const n = (x: number) => buildNumber(x, parts);

  it('says units before tens, and glues the whole number into one word', () => {
    expect(n(1).text).toBe('eins');
    expect(n(16).text).toBe('sechzehn');
    expect(n(21).text).toBe('einundzwanzig');
    expect(n(99).text).toBe('neunundneunzig');
    expect(n(100).text).toBe('hundert');
    expect(n(101).text).toBe('hunderteins');
    expect(n(354).text).toBe('dreihundertvierundfünfzig');
    expect(n(1000).text).toBe('tausend');
    expect(n(1100).text).toBe('tausendeinhundert');
    expect(n(2021).text).toBe('zweitausendeinundzwanzig');
    expect(n(21).breakdown.map((b) => b.text)).toEqual(['ein', 'und', 'zwanzig']);
  });

  it('says prices in euros, leaving out "Cent" after the euros', () => {
    expect(buildPrice(1, 0, parts).text).toBe('ein Euro');
    expect(buildPrice(2, 50, parts).text).toBe('zwei Euro fünfzig');
    expect(buildPrice(0, 50, parts).text).toBe('fünfzig Cent');
    const prices = practiceCards(parts, 'de', 3).filter((c) => c.id.startsWith('practice-price'));
    for (const c of prices) expect(c.en).toMatch(/^\d+,\d\d €$/);
  });
});

describe('Portuguese numbers', () => {
  const parts = ptNumberParts as unknown as NumberParts;
  const n = (x: number, v = 'br') => buildNumber(x, parts).variants![v].text;

  it('joins the parts with "e", and spells 14, 16, 17 and 19 the Portugal way there', () => {
    expect(n(21)).toBe('vinte e um');
    expect(n(100)).toBe('cem');
    expect(n(103)).toBe('cento e três');
    expect(n(1000)).toBe('mil');
    expect(n(1500)).toBe('mil e quinhentos');
    expect(n(1230)).toBe('mil duzentos e trinta');
    expect(n(2025)).toBe('dois mil e vinte e cinco');
    expect(n(16)).toBe('dezesseis');
    expect(n(16, 'pt')).toBe('dezasseis');
    expect(n(14, 'pt')).toBe('catorze');
    expect(n(17_019, 'pt')).toBe('dezassete mil e dezanove');
    expect(buildNumber(16, parts).variants!.pt.breakdown[0].text).toBe('dezasseis');
  });

  it('says prices in reais in Brazil and euros in Portugal', () => {
    const p = buildPrice(2, 50, parts).variants!;
    expect(p.br.text).toBe('dois reais e cinquenta centavos');
    expect(p.br.label).toBe('R$ 2,50');
    expect(p.pt.text).toBe('dois euros e cinquenta cêntimos');
    expect(p.pt.label).toBe('2,50 €');
    expect(buildPrice(1, 0, parts).variants!.br.text).toBe('um real');
    expect(buildPrice(0, 1, parts).variants!.pt.text).toBe('um cêntimo');
  });
});

describe('Dutch numbers', () => {
  const parts = nlNumberParts as unknown as NumberParts;
  const n = (x: number) => buildNumber(x, parts).text;

  it('puts units before tens, with ën after twee and drie, and a space after duizend', () => {
    expect(n(1)).toBe('één');
    expect(n(21)).toBe('eenentwintig');
    expect(n(22)).toBe('tweeëntwintig');
    expect(n(33)).toBe('drieëndertig');
    expect(n(45)).toBe('vijfenveertig');
    expect(n(100)).toBe('honderd');
    expect(n(101)).toBe('honderdeen');
    expect(n(354)).toBe('driehonderdvierenvijftig');
    expect(n(1000)).toBe('duizend');
    expect(n(1200)).toBe('duizend tweehonderd');
    expect(n(2025)).toBe('tweeduizend vijfentwintig');
    expect(n(21_001)).toBe('eenentwintigduizend een');
    expect(buildNumber(22, parts).breakdown.map((b) => b.text)).toEqual(['twee', 'ën', 'twintig']);
  });

  it('stresses the first part of 200 to 900 (TWEE-honderd)', () => {
    for (let h = 200; h < 1000; h += 100) expect(buildNumber(h, parts).ipa).toMatch(/^\/ˈ[^ˈ]+ˌɦɔn\.dərt\/$/);
    expect(buildNumber(200, parts).ipa).toBe('/ˈtʋeːˌɦɔn.dərt/');
    expect(buildNumber(200, parts).soundRu).toBe('твээ́-хон-дэрт');
    expect(buildNumber(101, parts).ipa).toBe('/ˈɦɔn.dərteːn/');
    expect(buildNumber(1200, parts).ipa).toBe('/ˈdœy.zənt ˈtʋeːˌɦɔn.dərt/');
    expect(buildNumber(2000, parts).ipa).toBe('/tʋeːˈdœy.zənt/');
  });

  it('says prices in euros, with the sign first', () => {
    expect(buildPrice(2, 50, parts).text).toBe('twee euro vijftig');
    expect(buildPrice(1, 0, parts).text).toBe('één euro');
    expect(buildPrice(0, 50, parts).text).toBe('vijftig cent');
    expect(buildPrice(21, 0, parts).text).toBe('eenentwintig euro');
    const price = practiceCards(parts, 'nl', 7, 200).find((c) => c.id.startsWith('practice-price-'));
    expect(price?.en).toMatch(/^€ \d+,\d\d$/);
  });
});

describe('Norwegian numbers', () => {
  const parts = noNumberParts as unknown as NumberParts;
  const n = (x: number) => buildNumber(x, parts);

  it('glues tens and units, and puts "og" before the last part under a hundred', () => {
    expect(n(0).text).toBe('null');
    expect(n(7).text).toBe('sju');
    expect(n(21).text).toBe('tjueen');
    expect(n(40).text).toBe('førti');
    expect(n(100).text).toBe('hundre');
    expect(n(105).text).toBe('hundre og fem');
    expect(n(125).text).toBe('hundre og tjuefem');
    expect(n(200).text).toBe('to hundre');
    expect(n(1000).text).toBe('tusen');
    expect(n(1200).text).toBe('tusen to hundre');
    expect(n(2005).text).toBe('to tusen og fem');
    expect(n(1987).text).toBe('tusen ni hundre og åttisju');
    expect(n(21_000).text).toBe('tjueen tusen');
    expect(n(32).soundRu).toBe('трэ́-ти-туу');
  });

  it('says prices with krone / kroner and øre', () => {
    expect(buildPrice(1, 0, parts).text).toBe('en krone');
    expect(buildPrice(2, 50, parts).text).toBe('to kroner og femti øre');
    expect(buildPrice(0, 50, parts).text).toBe('femti øre');
    const prices = practiceCards(parts, 'no', 3).filter((c) => c.id.startsWith('practice-price'));
    for (const c of prices) expect(c.en).toMatch(/^\d+,\d\d kr$/);
  });
});

describe('Danish numbers', () => {
  const parts = daNumberParts as unknown as NumberParts;
  const n = (x: number) => buildNumber(x, parts);

  it('puts the unit first with "og", and counts 50–90 in twenties', () => {
    expect(n(21).text).toBe('enogtyve');
    expect(n(50).text).toBe('halvtreds');
    expect(n(73).text).toBe('treoghalvfjerds');
    expect(n(99).text).toBe('nioghalvfems');
    expect(n(100).text).toBe('hundrede');
    expect(n(125).text).toBe('hundrede og femogtyve');
    expect(n(2005).text).toBe('to tusind og fem');
    expect(n(1987).text).toBe('tusind ni hundrede og syvogfirs');
    expect(n(73).soundRu).toContain('ˀ');
  });

  it('says prices with krone / kroner and øre', () => {
    expect(buildPrice(1, 0, parts).text).toBe('en krone');
    expect(buildPrice(2, 50, parts).text).toBe('to kroner og halvtreds øre');
  });

  it('has a 50–99 practice deck that only asks numbers from 50 to 99', async () => {
    const da = await loadLanguage('da');
    const menu = getMenu(da, 'words', 'cat.numbers', all)!;
    expect(menu.items.find((i) => i.key === 'cat.numbers-practice')?.cards).toHaveLength(40);
    const item = menu.items.find((i) => i.key === 'cat.numbers-practice-50-99')!;
    expect(item.cards.length).toBeGreaterThan(10);
    const deck = getDeck(da, 'words', 'cat.numbers-practice-50-99', all)!;
    expect(deck.generate).toBeTypeOf('function');
    for (const c of [...item.cards, ...deck.generate!(7)]) {
      const v = Number((c as WordCard).en);
      expect(v >= 50 && v <= 99).toBe(true);
    }
  });
});

describe('number practice ranges', () => {
  it('reads a range from the deck id', () => {
    expect(practiceRange('numbers-practice')).toBeNull();
    expect(practiceRange('numbers-practice-50-99')).toEqual([50, 99]);
    expect(practiceRange('numbers-tens')).toBeUndefined();
    expect(isPracticeDeck('numbers-practice-50-99')).toBe(true);
    expect(isPracticeDeck('numbers-0-20')).toBe(false);
  });
  it('keeps a ranged deck to numbers inside the range', () => {
    const cards = practiceCards(noNumberParts as unknown as NumberParts, 'no', 5, 40, [50, 99]);
    expect(cards.length).toBeGreaterThan(10);
    for (const c of cards) {
      expect(c.id.startsWith('practice-price')).toBe(false);
      const v = Number(c.en);
      expect(v >= 50 && v <= 99).toBe(true);
    }
  });
});

describe('signs in the readings', () => {
  it('finds the special signs a card uses, in the config order, and every language explains its own', () => {
    expect(signsIn(['мэð', 'хунˀ'], configs.da.readingSigns)).toEqual(['ð', 'ˀ']);
    expect(signsIn(['так'], configs.da.readingSigns)).toEqual([]);
    expect(signsIn(['зу̯о́-ты'], configs.pl.readingSigns)).toEqual(['у̯']);
    expect(signsIn(["к'а́-ри"], configs.ka.readingSigns)).toEqual(["'"]);
    for (const code of ['da', 'es', 'fr', 'hy', 'ka', 'no', 'pl', 'sv'] as LangCode[]) expect(Object.keys(configs[code].readingSigns ?? {}).length, code).toBeGreaterThan(0);
  });
});

describe('📖 verb forms', () => {
  it('builds a tab per main tense, a row per person, with the pronoun set the tense asks for', async () => {
    const ka = await loadLanguage('ka');
    const conj = configs.ka.conjugation!;
    const give = ka.byId.get('v-give') as WordCard;
    expect(isVerb(give)).toBe(true);
    const t = verbTables(give, conj);
    expect(t.main.map((x) => x.id)).toEqual(['present', 'future', 'past']);
    expect(t.more).toEqual([]);
    expect(t.later).toContain('Imperfect');
    const past = t.main[2];
    expect(past.rows.map((r) => r.person)).toEqual(['1sg', '2sg', '3sg', '1pl', '2pl', '3pl']);
    expect(past.rows[2].pronoun?.text).toBe('მან'); // past of a transitive verb: ergative "he"
    expect(t.main[0].rows[2].pronoun?.text).toBe('ის');
    expect((verbTables(ka.byId.get('minda') as WordCard, conj)).main[0].rows[2].pronoun?.text).toBe('მას');
    expect(past.rows[0].audio).toBe('audio/ka/verbs/v-give/past-1sg.mp3');
    expect(verbFormAudio(give, 'future', '3pl')).toBe('audio/ka/verbs/v-give/future-3pl.mp3');
  });

  it('leaves the pronoun out of a row when the forms already include it (pronounsInForms)', async () => {
    const ka = await loadLanguage('ka');
    const give = ka.byId.get('v-give') as WordCard;
    const t = verbTables(give, { ...configs.ka.conjugation!, pronounsInForms: true });
    expect(t.main[0].rows.every((r) => r.pronoun === undefined)).toBe(true);
    expect(t.main[0].rows[0].en).toBe(configs.ka.conjugation!.persons[0].en);
  });

  it('puts a tense marked "more" under More tenses once a verb has it (no code change needed)', async () => {
    const ka = await loadLanguage('ka');
    const conj = configs.ka.conjugation!;
    const give = ka.byId.get('v-give') as WordCard;
    const withImperfect = { ...give, tenses: { ...give.tenses, imperfect: { forms: give.tenses!.present.forms } } } as WordCard;
    const t = verbTables(withImperfect, conj);
    expect(t.more.map((x) => x.id)).toEqual(['imperfect']);
    expect(t.later).not.toContain('Imperfect');
  });

  it('puts the cards that belong mainly to a category first in its deck', async () => {
    const ka = await loadLanguage('ka');
    const words = ka.sections.words!;
    const cats = mergeCategories(words.config);
    const people = categoryCards(words, cats.find((c) => c.id === 'people')!, () => true);
    const firstOther = people.findIndex((c) => c.categories[0] !== 'people');
    expect(firstOther).toBeGreaterThan(0);
    expect(people.slice(firstOther).every((c) => c.categories[0] !== 'people')).toBe(true);
    expect(people[0].categories[0]).toBe('people');
  });

  it('keeps the converted verbs in Learn First with their ids, and has the verbs of batches 1, 2 and 3', async () => {
    const ka = await loadLanguage('ka');
    const words = ka.sections.words!;
    const verbs = words.cards.filter((c) => c.kind === 'word' && isVerb(c));
    expect(verbs.length).toBe(58);
    for (const id of ['v-love', 'v-write', 'v-sit', 'v-bring', 'v-begin', 'v-forget', 'v-sign']) expect(isVerb(ka.byId.get(id) as WordCard), id).toBe(true);
    for (const id of ['minda', 'makvs', 'mesmis', 'vitsi', 'vlaparakob', 'gadavikhdi']) expect(isVerb(ka.byId.get(id) as WordCard), id).toBe(true);
    expect(learnFirstCards(words, all, 'needs').map((c) => c.id)).toContain('minda');
    const how = getDeck(ka, 'words', 'cat.verbs-how', all)!;
    expect(how.cards.length).toBeGreaterThanOrEqual(6);
    expect(how.cards.every((c) => c.kind === 'reading')).toBe(true);
    expect(getMenu(ka, 'words', 'cat.verbs', all)!.items.map((i) => i.key)).toEqual(['cat.verbs', 'cat.verbs-how']);
  });

  it('loads 👂 heard phrases and their "Also said" variants, each with its own audio path', async () => {
    const ka = await loadLanguage('ka');
    const bag = ka.byId.get('parki-gindat') as WordCard;
    expect(bag.heard).toBe(true);
    expect(bag.alsoSaid!.map((a) => a.text)).toContain('პარკი?');
    expect(bag.alsoSaid![0].audio).toBe('audio/ka/phrases/parki-gindat.also-1.mp3');
    const phrases = ka.sections.phrases!.cards.filter((c) => c.kind === 'word') as WordCard[];
    const variants = phrases.flatMap((c) => c.alsoSaid ?? []);
    expect(variants.length).toBeGreaterThan(20);
    expect(variants.every((a) => a.text && a.soundRu && a.soundEn && a.audio)).toBe(true);
    expect(new Set(variants.map((a) => a.audio)).size).toBe(variants.length);
  });

  it('quizzes verb cards like other words', async () => {
    const ka = await loadLanguage('ka');
    const deck = getDeck(ka, 'words', 'cat.verbs', all)!;
    const env: QuizEnv = { pool: deck.cards, wider: ka.sections.words!.cards, enabled: () => true, variants: null, variantInfo: {}, audio: () => undefined, rng: seededRandom(7) };
    const round = makeRound(deck.cards, env, 40);
    expect(round.length).toBeGreaterThan(20);
    for (const q of round) expect(new Set(q.options.map((o) => o.label)).size).toBe(q.options.length);
  });
});

describe('🔗 sister languages', () => {
  it('links Swedish, Norwegian and Danish, in the given order, and no other language', () => {
    expect(sisterCodes('no', configs, LANG_ORDER)).toEqual(['sv', 'da']);
    expect(sisterCodes('da', configs, ['da', 'no', 'ka', 'sv'])).toEqual(['no', 'sv']);
    expect(sisterCodes('ka', configs, LANG_ORDER)).toEqual([]);
  });

  it('shows the same word in the sister languages that are switched on', async () => {
    const [sv, no, da] = await Promise.all([loadLanguage('sv'), loadLanguage('no'), loadLanguage('da')]);
    const indexes = { sv: conceptIndex(sv.cards), no: conceptIndex(no.cards), da: conceptIndex(da.cards) };
    const seven = no.byId.get('n7')!;
    const both = sisterWords(seven, ['sv', 'da'], ['sv', 'no', 'da'], indexes);
    expect(both.map((s) => `${s.lang}:${s.card.text}`)).toEqual(['sv:sju', 'da:syv']);
    expect(sisterWords(seven, ['sv', 'da'], ['no', 'da'], indexes).map((s) => s.lang)).toEqual(['da']);
    expect(sisterWords(seven, ['sv', 'da'], ['no'], indexes)).toEqual([]);
    // A card without a counterpart has no row.
    expect(sisterWords(no.byId.get('vinmonopolet')!, ['sv', 'da'], ['sv', 'no', 'da'], indexes)).toEqual([]);
    // Phrases are linked too.
    expect(sisterWords(da.byId.get('hvad-koster-det')!, ['sv', 'no'], ['sv', 'no', 'da'], indexes).map((s) => s.card.text)).toEqual(['Vad kostar det?', 'Hva koster det?']);
  });

  it('links most Learn First words and phrases in all three languages', async () => {
    const [sv, no, da] = await Promise.all([loadLanguage('sv'), loadLanguage('no'), loadLanguage('da')]);
    const ix = [sv, no, da].map((d) => conceptIndex(d.cards));
    const inAll = [...ix[0].keys()].filter((k) => ix[1].has(k) && ix[2].has(k));
    expect(inAll.length).toBeGreaterThan(200);
  });
});

describe('cards to check (review list)', () => {
  it('keeps the reading and meaning of words in a doubt', () => {
    expect(noteText('Проверить {{most|мост|мост}} и {{ł|у}}.')).toBe('Проверить most (мост · мост) и ł (у).');
  });
  it('writes one line per card, plus the doubt, and one line per Spanish variant', async () => {
    const en = await loadLanguage('en');
    const braai = en.byId.get('braai')!;
    expect(cardLines(braai)[0]).toBe('braai (noun) = A barbecue, as a meal and a social event. / барбекю, шашлыки');
    expect(cardLines(braai)[1]).toMatch(/^ {3}⚠ /);
    const es = await loadLanguage('es');
    const withVariants = es.cards.find((c) => c.kind === 'word' && c.variants && !c.verified)!;
    expect(cardLines(withVariants, es.config.variants).length).toBeGreaterThan(2);
    const text = reviewText('Heading', [{ title: 'Deck', cards: [braai] }]);
    expect(text.startsWith('Heading\n\n== Deck (1) ==\nbraai')).toBe(true);
  });
});

describe('one standard voice (docs/05b-spanish-audio.md)', () => {
  it('Spanish has Spain as its only voice for now', () => {
    expect(configs.es.audioStandard).toBe('es');
    expect(configs.es.audioVariants ?? []).toEqual([]);
  });

  it('turns off the "Which variant is this?" quizzes while there is one voice', () => {
    const types = quizTypesFor(configs.es);
    expect(types).not.toContain('which-variant');
    expect(types).not.toContain('reading-variant');
    expect(types).toContain('variant-word');
    expect(quizTypesFor({ ...configs.es, audioStandard: undefined })).toContain('which-variant');
  });

  it('writes the 🚩 reported audio as one file per line', () => {
    const t = reportText('🇪🇸 Spanish: 1 recordings reported as wrong', [
      { file: 'audio/es/words/cerveza.es.male.mp3', text: 'la cerveza', cardId: 'cerveza', date: '2026-12-09' },
    ]);
    expect(t).toBe('🇪🇸 Spanish: 1 recordings reported as wrong\n\naudio/es/words/cerveza.es.male.mp3 · “la cerveza” (card cerveza, 2026-12-09)\n');
    // The audio script finds the paths in a pasted list like this one.
    expect(t.match(/audio\/[^\s"“”·,]+?\.mp3/g)).toEqual(['audio/es/words/cerveza.es.male.mp3']);
  });
});

describe('My languages', () => {
  const store = new Map<string, string>();
  const ls = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
  const withStorage = (value: unknown, fn: () => void) => {
    const old = (globalThis as { localStorage?: unknown }).localStorage;
    (globalThis as { localStorage?: unknown }).localStorage = ls;
    store.clear();
    if (value) store.set('cards.languages', JSON.stringify(value));
    try { fn(); } finally { (globalThis as { localStorage?: unknown }).localStorage = old; }
  };

  it('starts with every language on, in the default order', () => {
    withStorage(null, () => expect(myLanguages()).toEqual({ all: LANG_ORDER, active: LANG_ORDER }));
  });

  it('keeps the user order, adds new languages at the end (switched on) and never ends up empty', () => {
    withStorage({ order: ['es', 'ka'], off: ['ka'] }, () => {
      const { all, active } = myLanguages();
      expect(all.slice(0, 2)).toEqual(['es', 'ka']);
      expect(all).toHaveLength(LANG_ORDER.length);
      expect(active).not.toContain('ka');
      expect(active).toContain('pl');
    });
    withStorage({ order: [], off: [...LANG_ORDER] }, () => expect(myLanguages().active).toEqual([LANG_ORDER[0]]));
  });

  it('a language can have Quiz switched off (quizzes come last)', () => {
    expect(quizOn(configs.ka)).toBe(true);
    expect(quizOn({ ...configs.ka, quiz: false })).toBe(false);
  });
});

// ---------- ⭐ Starred and 📌 My packs (docs/00-APP-PLAN.md §14) ----------

describe('packs and stars: the rules', () => {
  it('names new packs Pack 1, Pack 2… and skips names in use', () => {
    let packs = createPack([], '').packs;
    expect(packs[0].name).toBe('Pack 1');
    packs = createPack(packs, '  ').packs;
    expect(packs[1].name).toBe('Pack 2');
    packs = createPack(packs, ' Hard verbs ', 'x').packs;
    expect(packs[2]).toMatchObject({ name: 'Hard verbs', cardIds: ['x'] });
    expect(nextPackName(deletePack(packs, packs[0].id))).toBe('Pack 1');
    expect(new Set(packs.map((p) => p.id)).size).toBe(3);
    expect(packs.some((p) => p.id === STARRED)).toBe(false);
  });

  it('adds, removes, renames and deletes without touching other packs', () => {
    const a = createPack([], 'A', 'c1');
    const b = createPack(a.packs, 'B', 'c1');
    let packs = togglePackCard(b.packs, a.pack.id, 'c2');
    expect(packs[0].cardIds).toEqual(['c1', 'c2']);
    packs = togglePackCard(packs, a.pack.id, 'c1');
    expect(packs[0].cardIds).toEqual(['c2']);
    expect(packs[1].cardIds).toEqual(['c1']);
    expect(inAnyPack(packs, 'c1')).toBe(true);
    packs = removeFromPack(packs, b.pack.id, 'c1');
    expect(inAnyPack(packs, 'c1')).toBe(false);
    expect(renamePack(packs, a.pack.id, '')[0].name).toBe('A');
    expect(renamePack(packs, a.pack.id, ' New ')[0].name).toBe('New');
    expect(deletePack(packs, a.pack.id).map((p) => p.name)).toEqual(['B']);
  });

  it('stars and unstars by id', () => {
    expect(toggleId([], 'a')).toEqual({ ids: ['a'], on: true });
    expect(toggleId(['a', 'b'], 'a')).toEqual({ ids: ['b'], on: false });
  });
});

// One loop over every configured language, so a new language is checked without new tests.
const rawCardFiles = import.meta.glob<{ id?: unknown }[]>('../data/*/*/*.json', { eager: true, import: 'default' });

describe('every language works with stars and packs', () => {
  const codes = Object.keys(configs) as LangCode[];

  it('covers every language in the menu', () => {
    expect([...codes].sort()).toEqual([...LANG_ORDER].sort());
  });

  for (const code of codes) {
    it(`${code}: card ids are simple and unique in the language`, () => {
      const ids = Object.entries(rawCardFiles)
        .filter(([path]) => path.startsWith(`../data/${code}/`))
        .flatMap(([, cards]) => (Array.isArray(cards) ? cards.map((c) => c.id) : []));
      expect(ids.length).toBeGreaterThan(0);
      for (const id of ids) expect(typeof id === 'string' && /^[a-z0-9][a-z0-9._-]*$/.test(id), `${code}: id ${String(id)}`).toBe(true);
      const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
      expect(dupes, `${code}: duplicate ids`).toEqual([]);
    });

    it(`${code}: a pack mixes cards from every section, skips missing ids, and Starred follows the stars`, async () => {
      const data = await loadLanguage(code);
      const picks = configs[code].sections.map((s) => data.sections[s.id]!.cards[0].id);
      const { packs, pack } = createPack([], '', picks[0]);
      let all = packs;
      for (const id of [...picks.slice(1), 'no-such-card']) all = togglePackCard(all, pack.id, id);
      const warn = console.warn;
      console.warn = () => {};
      const deck = getPackDeck(data, pack.id, [], all, () => false)!;
      console.warn = warn;
      expect(deck.cards.map((c) => c.id)).toEqual(picks);
      expect(new Set(deck.cards.map((c) => c.section)).size).toBe(configs[code].sections.length);
      expect(deck.pack).toBe('own');
      expect(resolveIds(data.byId, ['no-such-card']).missing).toEqual(['no-such-card']);

      const starred = new Set([picks[0]]);
      const sdeck = getPackDeck(data, STARRED, [...starred], [], (id) => starred.has(id))!;
      expect(sdeck.cards.map((c) => c.id)).toEqual([picks[0]]);
      starred.clear();
      expect(sdeck.cards.filter((c) => sdeck.keep!(c))).toEqual([]);
      expect(getPackDeck(data, 'unknown-pack', [], all, () => false)).toBeNull();
    });

    it(`${code}: every deck and sub-deck opens (the start row works on any deck)`, async () => {
      const data = await loadLanguage(code);
      for (const s of configs[code].sections) {
        const sec = data.sections[s.id]!;
        const keys = ['random', ...(s.learnFirst ? ['lf', ...s.learnFirst.decks.map((d) => `lf.${d.id}`)] : []),
          ...sec.categories.flatMap((c) => [`cat.${c.id}`, ...(c.subdecks ?? []).map((d) => `cat.${d.id}`)])];
        for (const key of keys) expect(getDeck(data, s.id, key, all), `${code}/${s.id}/${key}`).not.toBeNull();
      }
    });
  }
});

describe('🔍 search', () => {
  it('ignores case, accents, marks and apostrophes', () => {
    expect(normalize('Żółty')).toBe('zolty');
    expect(normalize('Café')).toBe('cafe');
    expect(normalize("C'est combien ?")).toBe('cest combien');
    expect(normalize('Ёлка')).toBe('елка');
    expect(normalize('Straße · Øl')).toBe('strasse ol');
  });

  it('ranks exact, then start, then start of a word, then inside', () => {
    expect(matchRank('cafe', 'cafe')).toBe(0);
    expect(matchRank('cafes', 'cafe')).toBe(1);
    expect(matchRank('le cafe', 'cafe')).toBe(2);
    expect(matchRank('decafe', 'cafe')).toBe(3);
    expect(matchRank('tea', 'cafe')).toBe(-1);
  });

  it('finds Polish żółty from "zolty" and French café from "cafe"', async () => {
    const pl = await loadLanguage('pl');
    expect(search(buildIndex(pl.cards), 'zolty')[0].card.kind === 'word' && (search(buildIndex(pl.cards), 'zolty')[0].card as WordCard).text).toBe('żółty');
    const fr = await loadLanguage('fr');
    const hits = search(buildIndex(fr.cards), 'cafe');
    expect(hits.length).toBeGreaterThan(1);
    expect((hits[0].card as WordCard).text).toBe('le café');
  });

  it('finds a verb by one of its 📖 Forms, and says which form matched', async () => {
    const ka = await loadLanguage('ka');
    const hit = search(buildIndex(ka.cards), 'წავედი')[0];
    expect(hit.card.id).toBe('v-go');
    expect(hit.via).toBe('წავედი');
  });

  it('finds "Also said" variants, English and Russian', async () => {
    const fr = await loadLanguage('fr');
    const ix = buildIndex(fr.cards);
    expect(search(ix, 'et avec ceci').some((h) => h.card.id === 'et-avec-ceci')).toBe(true);
    expect(search(ix, 'Autre chose').some((h) => h.card.id === 'et-avec-ceci')).toBe(true);
    expect(search(ix, 'что-нибудь ещё').some((h) => h.card.id === 'et-avec-ceci')).toBe(true);
    expect(search(ix, 'anything else').some((h) => h.card.id === 'et-avec-ceci')).toBe(true);
  });

  it("puts the card's own text before a translation match, and respects the filter", async () => {
    const fr = await loadLanguage('fr');
    const ix = buildIndex(fr.cards);
    const hits = search(ix, 'le cafe');
    expect(hits[0].score).toBe(0);
    expect(hits.every((h, i) => i === 0 || hits[i - 1].score <= h.score)).toBe(true);
    expect(search(ix, 'cafe', (c) => c.section === 'phrases').every((h) => h.card.section === 'phrases')).toBe(true);
    expect(search(ix, '   ')).toEqual([]);
  });

  it('builds the index for every language quickly, without generated cards', async () => {
    for (const code of LANG_ORDER) {
      const data = await loadLanguage(code);
      const t0 = performance.now();
      const ix = buildIndex(data.cards);
      search(ix, 'a');
      expect(performance.now() - t0).toBeLessThan(500);
      expect(ix.every((e) => !e.card.generated)).toBe(true);
    }
  });

  it('matches pack names', () => {
    const packs = [{ id: 'p1', name: 'Kitchen words', cardIds: [], createdAt: '' }, { id: 'p2', name: 'Bank', cardIds: [], createdAt: '' }];
    expect(searchPacks(packs, 'kitch').map((p) => p.id)).toEqual(['p1']);
    expect(searchPacks(packs, 'words').map((p) => p.id)).toEqual(['p1']);
    expect(searchPacks(packs, 'zzz')).toEqual([]);
  });
});

describe('🙋 About me: levels and 📜 story cards', () => {
  const word = (id: string, level?: 1 | 2 | 3, extra: Partial<WordCard> = {}): Card => ({
    id, kind: 'word', lang: 'ka', section: 'phrases', categories: ['me-who'], verified: false,
    text: id, en: `en ${id}`, ru: `ru ${id}`, ipa: '', soundEn: '', soundRu: '', level, ...extra,
  } as WordCard);
  const story = (id: string) => word(id, 3, {
    type: 'story', text: 'ერთი. ორი.', en: 'A story', ru: 'История',
    sentences: [
      { text: 'ერთი.', ipa: 'ɛrtʰi', soundEn: 'ERti', soundRu: 'э́рти', en: 'One.', ru: 'Один.' },
      { text: 'ორი.', ipa: 'ɔri', soundEn: 'ori', soundRu: 'ори', en: 'Two.', ru: 'Два.' },
    ],
  });

  it('sorts a deck level 1 → 2 → 3, keeping file order within a level', () => {
    const cards = [word('a', 2), word('b', 1), story('c'), word('d', 1), word('e', 2)];
    const { cards: sorted, levels } = byLevel(cards);
    expect(sorted.map((c) => c.id)).toEqual(['b', 'd', 'a', 'e', 'c']);
    expect(levels).toEqual([1, 2, 3]);
  });

  it('leaves decks without levels alone, and counts a card without a level as level 1', () => {
    const cards = [word('a'), word('b')];
    expect(byLevel(cards)).toEqual({ cards });
    expect(cardLevel(word('x'))).toBe(1);
  });

  it('skips story cards in the quiz and never offers them as wrong answers', () => {
    const pool = [story('s1'), story('s2'), word('a', 1), word('b', 1), word('c', 1), word('d', 2)];
    const env: QuizEnv = { pool, wider: pool, enabled: () => true, variants: null, variantInfo: {}, audio: () => undefined, rng: seededRandom(7) };
    expect(isStory(pool[0])).toBe(true);
    expect(makeQuestion(pool[0], env)).toBeNull();
    const round = makeRound(pool, env, 20);
    expect(round.length).toBeGreaterThan(0);
    for (const q of round) {
      expect(isStory(q.card)).toBe(false);
      expect(q.options.some((o) => o.label === 'A story' || o.label === 'ერთი. ორი.')).toBe(false);
    }
  });

  it('finds a story by one of its sentences or their meaning', () => {
    const ix = buildIndex([story('s1'), word('a', 1)]);
    const hit = search(ix, 'ორი')[0];
    expect(hit.card.id).toBe('s1');
    expect(hit.via).toBe('ორი.');
    expect(search(ix, 'Два')[0].card.id).toBe('s1');
  });

  it('Georgian About me decks: sorted by level, with Level chips and "All about me"', async () => {
    const ka = await loadLanguage('ka');
    for (const section of ['words', 'phrases'] as const) {
      const menu = getMenu(ka, section, 'cat.about-me', all)!;
      expect(menu.items[0].title).toBe('All about me');
      const deck = getDeck(ka, section, 'cat.about-me', all)!;
      expect(deck.cards.length).toBeGreaterThan(0);
      const levels = deck.cards.map(cardLevel);
      expect(levels).toEqual([...levels].sort());
    }
    const phrases = getDeck(ka, 'phrases', 'cat.me-who', all)!;
    expect(phrases.levels).toEqual([1, 2, 3]);
    for (const c of phrases.cards.filter(isStory)) {
      const w = c as WordCard;
      expect(w.text).toBe(w.sentences!.map((s) => s.text).join(' '));
    }
  });
});
