// The deck screen: mode switch, the start row (▶ In order · 🔀 Random · ⭐ only), the card, and the
// buttons at the bottom. The same screen shows every deck, ⭐ Starred and 📌 personal packs included.
import type { Card, Mode } from '../types';
import { audioUrl } from '../data';
import { cardLevel, getDeck, getPackDeck, sectionCards, type Deck } from '../decks';
import { inAnyPack, toggleId } from '../packs';
import { makeRound, quizOn, quizTypesFor, type Question, type QuizEnv } from '../quiz';
import { newSeed, seededRandom, shuffle } from '../random';
import { archiveCard, getDeckState, getPacks, getStarred, restoreCard, setDeckState, setStarred, type DeckState } from '../storage';
import { deckHash, deckParent, packHash, packsHash, type Ctx, type Route } from './app';
import { editPackSheet, pinSheet } from './packs';
import { isVisible } from '../variants';
import { play, playUrl } from './audio';
import { cardAudio, faceNote, LEVEL_NAMES, pickFace, renderFront, renderFull, type Face } from './cards';
import { buzz, h, sheet, toast, type Child } from './dom';
import type { Screen } from './home';
import { glyphFor } from '../letters';
import { variantPicker } from './settings';
import { diagramView } from '../diagrams';
import { icon } from './icons';
import { foundHash, searchHash } from './search';

function progress(done: number, total: number, label: string): HTMLElement {
  return h('div', { class: 'progress-row' },
    h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(done) },
      h('div', { class: 'progress-fill', style: { width: `${total ? Math.round((done / total) * 100) : 0}%` } })),
    h('span', { class: 'progress-label' }, label));
}

interface QuizRun {
  questions: Question[];
  i: number;
  picked: (number | null)[];
}

// Kept outside the screen so a redraw (e.g. after changing a setting) doesn't lose the round.
const quizRuns = new Map<string, QuizRun>();

const MODES: { id: Mode; label: string }[] = [
  { id: 'learn', label: 'Learn' },
  { id: 'test', label: 'Test' },
  { id: 'quiz', label: 'Quiz' },
];

/** 🔍 One search result as a deck of one card. Archived cards stay in it (with Restore), like in a personal pack. */
function foundDeck(ctx: Ctx, id: string): Deck | null {
  const card = ctx.data.byId.get(id);
  return card ? { key: id, title: 'Search', icon: '🔍', cards: [card], shuffleDefault: false, pack: 'search' } : null;
}

export function deckScreen(ctx: Ctx, route: Extract<Route, { name: 'deck' | 'pack' | 'found' }>): Screen | null {
  const lang = ctx.config.code;
  const found: Deck | null = route.name === 'found'
    ? foundDeck(ctx, route.id)
    : route.name === 'pack'
      ? getPackDeck(ctx.data, route.key, getStarred(lang), getPacks(lang), (id) => ctx.starred.has(id))
      : getDeck(ctx.data, route.section, route.key, ctx.visible);
  if (!found) return null;
  const deck = found;
  /** A single search result: no start row, no Quiz, no previous / next. */
  const single = route.name === 'found';
  const deckId = route.name === 'found' ? 'search/card' : route.name === 'pack' ? `packs/${route.key}` : `${route.section}/${route.key}`;
  const selfHash = route.name === 'found' ? foundHash(lang, route.id) : route.name === 'pack' ? packHash(lang, route.key) : deckHash(lang, route.section, route.key);
  const runKey = `${lang}/${deckId}`;
  const state: DeckState = getDeckState(lang, deckId) ?? { mode: 'learn', shuffle: deck.shuffleDefault, seed: newSeed() };
  if ((!quizOn(ctx.config) || single) && state.mode === 'quiz') state.mode = 'learn';
  if (single) state.cardId = route.id;
  if (route.name !== 'found' && route.quiz) {
    // Opened from a "Quiz" shortcut: start a fresh round (if the language has quizzes), and drop
    // /quiz from the address.
    if (quizOn(ctx.config)) {
      state.mode = 'quiz';
      quizRuns.delete(runKey);
    }
    history.replaceState(null, '', selfHash);
  }
  const save = () => setDeckState(lang, deckId, state);
  save();

  let revealed = false;
  let atEnd = false;
  let face: Face = {};
  let faceFor: string | undefined;

  // Number practice makes its cards from the seed: shuffling (a new seed) gives new numbers.
  let madeFor: number | undefined;
  let made: Card[] = [];
  const deckCards = (): Card[] => {
    if (!deck.generate) return deck.cards;
    if (madeFor !== state.seed) {
      made = deck.generate(state.seed);
      madeFor = state.seed;
    }
    return made;
  };

  /** In this deck now: visible and not archived (packs: see Deck.pack), and still starred in ⭐ Starred. */
  const inDeck = (c: Card): boolean =>
    (!!deck.pack || ctx.visible(c)) && (deck.pack === 'own' || deck.pack === 'search' || !ctx.archived.has(c.id)) && (!deck.keep || deck.keep(c));
  const starredHere = (): number => (deck.generate ? 0 : deckCards().filter((c) => inDeck(c) && ctx.starred.has(c.id)).length);
  /** The deck's cards with "⭐ only" applied, in the deck's own order. */
  /** 🙋 About me: the Level chips picked (none, or a level the deck doesn't have = All). */
  const pickedLevels = (): number[] => (deck.levels ? (state.levels ?? []).filter((l) => deck.levels!.includes(l)) : []);
  const pool = (): Card[] => {
    if (state.starOnly && !starredHere()) state.starOnly = false; // the last star was taken away
    const levels = pickedLevels();
    return deckCards().filter((c) => inDeck(c) && (!state.starOnly || ctx.starred.has(c.id)) && (!levels.length || levels.includes(cardLevel(c))));
  };
  const ordered = (): Card[] => {
    const cards = pool();
    return state.shuffle ? shuffle(cards, seededRandom(state.seed)) : cards;
  };

  const root = h('div', { class: 'deck' });

  // ---------- Learn and Test ----------

  function currentIndex(cards: Card[]): number {
    const i = cards.findIndex((c) => c.id === state.cardId);
    return i === -1 ? 0 : i;
  }

  function show(card: Card | undefined, direction?: 'next' | 'prev') {
    state.cardId = card?.id;
    revealed = false;
    save();
    draw(direction);
    if (card && state.mode === 'learn' && ctx.general.autoplay) play(cardAudio(card, ctx));
  }

  function next() {
    const cards = ordered();
    if (single || atEnd || !cards.length) return;
    const i = currentIndex(cards);
    if (i >= cards.length - 1) {
      atEnd = true;
      draw('next');
    } else show(cards[i + 1], 'next');
  }

  function prev() {
    const cards = ordered();
    if (single || !cards.length) return;
    if (atEnd) {
      atEnd = false;
      show(cards[cards.length - 1], 'prev');
      return;
    }
    const i = currentIndex(cards);
    if (i > 0) show(cards[i - 1], 'prev');
  }

  function reveal() {
    if (revealed) return;
    revealed = true;
    buzz();
    draw();
    const cards = ordered();
    const card = cards[currentIndex(cards)];
    if (card && ctx.general.autoplay) play(cardAudio(card, ctx));
  }

  /** After the current card left the deck (archived, or unstarred under "⭐ only"): show the one that took its place. */
  function afterRemoval(i: number) {
    const rest = ordered();
    if (i >= rest.length) {
      atEnd = rest.length > 0;
      state.cardId = rest.at(-1)?.id;
      save();
      draw('next');
    } else show(rest[i], 'next');
  }

  /** Brings a card back after Undo: show it again if it's in the deck. */
  function comeBack(card: Card) {
    atEnd = false;
    if (state.mode !== 'quiz' && ordered().some((c) => c.id === card.id)) show(card, 'prev');
    else draw();
  }

  function archive(card: Card, after: () => void) {
    archiveCard(lang, card.id);
    ctx.archived.add(card.id);
    buzz(15);
    after();
    toast(deck.pack === 'own' ? 'Archived. It stays in this pack with a 📦 mark.' : deck.pack === 'search' ? 'Card archived. Restore it here or in the Archive.' : 'Card archived', {
      label: 'Undo',
      run: () => {
        restoreCard(lang, card.id);
        ctx.archived.delete(card.id);
        comeBack(card);
      },
    });
  }

  /** Index of the card in the current order (Learn and Test), or -1 (Quiz). */
  const indexOf = (card: Card) => (state.mode === 'quiz' ? -1 : ordered().findIndex((c) => c.id === card.id));
  /** Redraws after a change to the card; moves on if the card is no longer in the deck. */
  function refreshAfter(card: Card, i: number) {
    if (i === -1 || ordered().some((c) => c.id === card.id)) draw();
    else afterRemoval(i);
  }

  function archiveCurrent() {
    const cards = ordered();
    const i = currentIndex(cards);
    const card = cards[i];
    if (!card) return;
    archive(card, () => refreshAfter(card, i));
  }

  /** A personal pack shows archived cards: their button puts them back in the decks. */
  function restore(card: Card) {
    restoreCard(lang, card.id);
    ctx.archived.delete(card.id);
    buzz();
    toast('Restored to your decks', undefined, 2000);
    draw();
  }

  function toggleStar(card: Card) {
    const i = indexOf(card);
    const flip = () => {
      const { ids, on } = toggleId(getStarred(lang), card.id);
      setStarred(lang, ids);
      if (on) ctx.starred.add(card.id);
      else ctx.starred.delete(card.id);
      return on;
    };
    const on = flip();
    buzz(on ? 12 : 8);
    refreshAfter(card, i);
    toast(on ? '⭐ Starred' : 'Star removed', { label: 'Undo', run: () => { flip(); comeBack(card); } }, 2500);
  }

  function pin(card: Card) {
    pinSheet(ctx, card, () => draw());
  }

  // ---------- The start row: ▶ In order · 🔀 Random · ⭐ only ----------

  function startInOrder() {
    state.shuffle = false;
    atEnd = false;
    buzz();
    show(ordered()[0], 'next');
  }

  function startRandom() {
    state.shuffle = true;
    state.seed = newSeed();
    atEnd = false;
    buzz();
    if (deck.generate) toast('New numbers', undefined, 1500);
    show(ordered()[0], 'next');
  }

  function toggleStarOnly() {
    if (!state.starOnly && !starredHere()) {
      toast('No starred cards in this deck yet. Tap ☆ Star on a card to star it.');
      return;
    }
    state.starOnly = !state.starOnly;
    atEnd = false;
    buzz();
    if (state.mode === 'quiz') {
      newRun();
      draw();
    } else show(ordered()[0], 'next');
  }

  /** Level chips: 1 · 2 · 3 · All. Several levels can be on at once; none (or every one) means All. */
  function toggleLevel(level: number | null) {
    let picked = pickedLevels();
    if (level === null) picked = [];
    else picked = picked.includes(level) ? picked.filter((l) => l !== level) : [...picked, level].sort();
    if (picked.length === deck.levels!.length) picked = [];
    state.levels = picked;
    atEnd = false;
    buzz();
    if (state.mode === 'quiz') {
      newRun();
      draw();
    } else show(ordered()[0], 'next');
  }

  function levelRow(): HTMLElement | null {
    if (!deck.levels || deck.levels.length < 2) return null;
    const picked = pickedLevels();
    const chip = (label: string, on: boolean, title: string, onclick: () => void) =>
      h('button', { class: `start-btn level-chip ${on ? 'on' : ''}`, 'aria-pressed': String(on), title, onclick }, label);
    return h('div', { class: 'level-row', role: 'group', 'aria-label': 'Levels' },
      h('span', { class: 'level-row-label' }, 'Level'),
      deck.levels.map((l) => chip(String(l), picked.includes(l), LEVEL_NAMES[l] ?? '', () => toggleLevel(l))),
      chip('All', !picked.length, 'Every level', () => toggleLevel(null)));
  }

  function startRow(): HTMLElement {
    const n = starredHere();
    const quiz = state.mode === 'quiz';
    return h('div', { class: 'start-row' },
      !quiz && h('button', { class: `start-btn ${state.shuffle ? '' : 'on'}`, 'aria-pressed': String(!state.shuffle), onclick: startInOrder },
        icon('play', 15, true), h('span', null, 'In order')),
      !quiz && h('button', { class: `start-btn ${state.shuffle ? 'on' : ''}`, 'aria-pressed': String(state.shuffle), onclick: startRandom },
        icon('shuffle', 16), h('span', null, deck.generate ? 'New numbers' : 'Random')),
      !deck.generate && h('button', {
        class: `start-btn star-only ${state.starOnly ? 'on' : ''} ${n ? '' : 'none'}`,
        'aria-pressed': String(!!state.starOnly),
        'aria-disabled': n ? undefined : 'true',
        'aria-label': `Only starred cards (${n})`,
        onclick: toggleStarOnly,
      }, icon('star', 16, !!state.starOnly), h('span', null, 'only'), h('span', { class: 'start-count' }, `(${n})`)));
  }

  /** The card's own marks above it: archived (in a pack), or a variant hidden by the settings. */
  function cardNotes(card: Card): HTMLElement | null {
    const notes: string[] = [];
    if (ctx.archived.has(card.id)) notes.push(single ? '📦 Archived' : '📦 Archived · still in this pack');
    if (card.kind === 'word' && card.onlyIn && !isVisible(card, ctx.variants)) {
      const names = card.onlyIn.map((v) => ctx.config.variants?.find((x) => x.code === v)).map((v) => (v ? `${v.flag} ${v.name}` : '')).filter(Boolean);
      notes.push(`Only in ${names.join(', ')} · hidden by your variant settings`);
    }
    return notes.length ? h('p', { class: 'card-marks' }, notes.join(' · ')) : null;
  }

  /** ⭐ A starred card is highlighted wherever it appears. */
  function marked(view: HTMLElement, card: Card): HTMLElement {
    if (ctx.starred.has(card.id)) {
      view.classList.add('is-starred');
      view.prepend(h('span', { class: 'star-badge', title: 'Starred' }, icon('star', 18, true)));
    }
    return view;
  }

  /** ⭐ 📌 📦 for a card, in the bottom row. Generated cards (Number practice) have none. */
  function cardButtons(card: Card | undefined): Child[] {
    if (!card || card.generated) return [h('span', { class: 'ctl-spacer' }), h('span', { class: 'ctl-spacer' }), h('span', { class: 'ctl-spacer' })];
    const starred = ctx.starred.has(card.id);
    const pinned = inAnyPack(getPacks(lang), card.id);
    const archived = ctx.archived.has(card.id);
    return [
      h('button', { class: `ctl round labelled star-btn ${starred ? 'on' : ''}`, 'aria-pressed': String(starred), 'aria-label': starred ? 'Starred: tap to unstar' : 'Star this card', onclick: () => toggleStar(card) },
        icon('star', 22, starred), h('span', { class: 'ctl-label' }, 'Star')),
      h('button', { class: `ctl round labelled pin-btn ${pinned ? 'on' : ''}`, 'aria-label': pinned ? 'In a pack: tap to change packs' : 'Add to a pack', onclick: () => pin(card) },
        icon('pin', 22, pinned), h('span', { class: 'ctl-label' }, 'Pack')),
      archived
        ? h('button', { class: 'ctl round labelled', 'aria-label': 'Restore this card to your decks', onclick: () => restore(card) }, icon('restore', 22), h('span', { class: 'ctl-label' }, 'Restore'))
        : h('button', { class: 'ctl round labelled', 'aria-label': 'Archive this card', onclick: state.mode === 'quiz' ? () => archiveQuizCard(card) : archiveCurrent }, icon('archive', 22), h('span', { class: 'ctl-label' }, 'Archive')),
    ];
  }

  /** Set by the quiz screen: archives the question's card and moves on. */
  let archiveQuizCard: (card: Card) => void = () => {};

  function attachGestures(stage: HTMLElement) {
    let x0 = 0;
    let y0 = 0;
    let down = false;
    stage.addEventListener('pointerdown', (e) => {
      down = true;
      x0 = e.clientX;
      y0 = e.clientY;
    });
    stage.addEventListener('pointercancel', () => (down = false));
    stage.addEventListener('pointerup', (e) => {
      if (!down) return;
      down = false;
      const dx = e.clientX - x0;
      const dy = e.clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
        if (dx < 0) next();
        else prev();
        return;
      }
      const interactive = (e.target as HTMLElement).closest('button, a, input, select, summary, details, .no-tap');
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && !interactive && !window.getSelection()?.toString()) {
        if (state.mode === 'test' && !revealed) reveal();
        else next();
      }
    });
  }

  function cardStage(direction?: 'next' | 'prev'): Child[] {
    const all = deckCards();
    const cards = ordered();
    const archivedHere = all.filter((c) => ctx.archived.has(c.id)).length;
    const status = h('p', { class: 'deck-status' }, `${cards.length} ${cards.length === 1 ? 'card' : 'cards'}${archivedHere ? ` · ${archivedHere} archived` : ''}`);

    if (!all.length || (deck.pack && !all.some(inDeck))) {
      return [h('div', { class: 'stage empty-state' },
        deck.pack && h('p', { class: 'big-emoji' }, deck.pack === 'own' ? '📌' : '⭐'),
        h('p', null, deck.pack === 'own' ? 'This pack is empty.' : deck.pack === 'starred' ? 'No starred cards.' : 'No cards here yet.'),
        deck.pack && h('p', { class: 'hint' }, deck.pack === 'own' ? 'Tap 📌 Pack on any card to add it here.' : 'Tap ☆ Star on any card to star it.'))];
    }
    if (!cards.length) {
      return [
        h('div', { class: 'stage empty-state' },
          h('p', { class: 'big-emoji' }, '🎉'),
          h('p', null, 'All cards archived'),
          h('button', { class: 'btn', onclick: () => ctx.go(`#/${lang}/archive`) }, 'Open the Archive')),
        status,
      ];
    }
    if (atEnd) {
      return [
        h('div', { class: 'stage empty-state' },
          h('p', { class: 'big-emoji' }, '🏁'),
          h('p', null, `You've gone through all ${cards.length} cards.`),
          h('button', { class: 'btn primary', onclick: () => { atEnd = false; show(cards[0], 'next'); } }, 'Start again'),
          h('button', { class: 'btn', onclick: () => { atEnd = false; state.shuffle = true; state.seed = newSeed(); show(ordered()[0], 'next'); } }, deck.generate ? 'New numbers' : 'Shuffle and start again')),
        controls(undefined),
        status,
      ];
    }

    const i = currentIndex(cards);
    const card = cards[i];
    if (state.cardId !== card.id) {
      state.cardId = card.id;
      save();
    }
    if (faceFor !== card.id) {
      face = pickFace(card);
      faceFor = card.id;
    }
    const showFull = state.mode === 'learn' || revealed;
    const note = revealed ? faceNote(card, face) : null;
    const view = marked(showFull ? renderFull(card, ctx) : renderFront(card, ctx, face), card);
    const stage = h('div', { class: `stage ${direction ? `slide-${direction}` : revealed ? 'flip' : ''}` }, cardNotes(card), note && h('p', { class: 'face-note' }, note), view);
    attachGestures(stage);
    if (single) return [stage, controls(card)];
    return [
      progress(i + 1, cards.length, `${i + 1} of ${cards.length}`),
      stage,
      controls(card),
      status,
    ];
  }

  function controls(card: Card | undefined): HTMLElement {
    const audio = card && (state.mode === 'learn' || revealed) ? cardAudio(card, ctx) : undefined;
    const testFront = state.mode === 'test' && !revealed && card;
    // Layout: [previous] [audio, or "skip" on a Test front] [Reveal / Next] [⭐ Star] [📌 Pack] [📦 Archive]
    return h(
      'div',
      { class: 'controls' },
      single ? h('span', { class: 'ctl-spacer' }) : h('button', { class: 'ctl round', 'aria-label': 'Previous card', onclick: prev }, icon('back', 24)),
      testFront
        ? h('button', { class: 'ctl round', 'aria-label': 'Skip to the next card', onclick: next }, icon('next', 24))
        : audioUrl(audio)
          ? h('button', { class: 'ctl round', 'aria-label': 'Play audio', onclick: () => play(audio) }, icon('audio', 24))
          : h('span', { class: 'ctl-spacer' }),
      testFront
        ? h('button', { class: 'ctl primary wide', onclick: reveal }, icon('eye', 20), h('span', null, 'Reveal'))
        : single
          ? h('button', { class: 'ctl primary wide', onclick: () => ctx.back(searchHash(lang)) }, icon('search', 20), h('span', null, 'Results'))
          : h('button', { class: 'ctl primary wide', onclick: next, disabled: atEnd || !card }, h('span', null, 'Next'), icon('next', 20)),
      cardButtons(card),
    );
  }

  // ---------- Quiz ----------

  function quizEnv(): QuizEnv {
    // Wrong answers come from the deck first, then from its section (a pack: from the sections its cards are in).
    const pool_ = pool();
    const sections = new Set(pool_.map((c) => c.section));
    const wider = route.name !== 'deck'
      ? ctx.data.cards.filter((c) => ctx.active(c) && sections.has(c.section))
      : sectionCards(ctx.data.sections[route.section]!, ctx.active);
    return {
      pool: pool_,
      wider,
      enabled: (t) => quizTypesFor(ctx.config).includes(t) && !ctx.lang.quizOff.includes(t),
      variants: ctx.variants,
      variantInfo: Object.fromEntries((ctx.config.variants ?? []).map((v) => [v.code, { flag: v.flag, name: v.name }])),
      audio: audioUrl,
      rng: Math.random,
    };
  }

  function newRun(cards?: Card[]): QuizRun {
    if (!cards && deck.generate) {
      state.seed = newSeed(); // a new round of Number practice gets new numbers
      save();
    }
    const questions = makeRound(cards ?? pool(), quizEnv(), ctx.general.roundLength);
    const run = { questions, i: 0, picked: questions.map(() => null) };
    quizRuns.set(runKey, run);
    return run;
  }

  function promptView(q: Question): HTMLElement {
    const p = q.prompt;
    if (p.kind === 'audio') {
      return h('div', { class: 'prompt' }, h('p', { class: 'hint' }, p.hint), h('button', { class: 'big-audio', 'aria-label': 'Play again', onclick: () => playUrl(p.src) }, icon('audio', 40)));
    }
    if (p.kind === 'diagram') {
      return h('div', { class: 'prompt' }, h('p', { class: 'hint' }, p.hint), diagramView(p.lang, p.deck, p.highlight, 'Which part is highlighted?'));
    }
    if (p.kind === 'glyph') {
      return h('div', { class: 'prompt' }, h('p', { class: 'hint' }, p.hint), h('div', { class: 'glyph-hero' }, h('span', { class: `glyph form-${p.form}`, lang: 'ka' }, glyphFor(p.letter, p.form))));
    }
    return h('div', { class: 'prompt' }, h('p', { class: 'hint' }, p.hint), h('div', { class: p.target ? 'target big' : 'prompt-text', lang: p.target ? lang : undefined }, p.text), p.sub && h('p', { class: 'prompt-sub' }, p.sub));
  }

  function quizStage(): Child[] {
    let run = quizRuns.get(runKey);
    if (!run) run = newRun();
    if (!run.questions.length) {
      const enough = pool().length;
      return [h('div', { class: 'stage empty-state' },
        h('p', null, enough ? 'No quiz questions fit these cards with the question types turned on.' : 'No cards to quiz.'),
        enough ? h('button', { class: 'btn', onclick: () => ctx.go(`#/${lang}/settings`) }, 'Quiz settings') : null)];
    }
    const r = run;
    const score = r.picked.filter((p, k) => p === r.questions[k].correct).length;

    if (r.i >= r.questions.length) {
      const missed = r.questions.filter((q, k) => r.picked[k] !== q.correct).map((q) => q.card);
      return [h('div', { class: 'stage empty-state quiz-end' },
        h('p', { class: 'big-emoji' }, score === r.questions.length ? '🏆' : '📊'),
        h('p', { class: 'score' }, `${score} / ${r.questions.length}`),
        missed.length ? h('button', { class: 'btn primary', onclick: () => { newRun(missed); draw(); } }, `Retry missed (${missed.length})`) : null,
        h('button', { class: missed.length ? 'btn' : 'btn primary', onclick: () => { newRun(); draw(); } }, 'New round'))];
    }

    const q = r.questions[r.i];
    const picked = r.picked[r.i];
    const answered = picked !== null;
    if (!answered && q.prompt.kind === 'audio') queueMicrotask(() => playUrl((q.prompt as { src: string }).src));

    archiveQuizCard = (card) => archive(card, () => { if (r.picked[r.i] === null) r.picked[r.i] = q.correct; nextQ(); });

    const choose = (k: number) => {
      if (r.picked[r.i] !== null) return;
      r.picked[r.i] = k;
      buzz(k === q.correct ? 8 : 30);
      draw();
      if (ctx.general.autoplay) play(cardAudio(q.card, ctx));
    };
    const nextQ = () => {
      r.i++;
      draw('next');
    };

    return [
      progress(r.i + (answered ? 1 : 0), r.questions.length, `Question ${r.i + 1} of ${r.questions.length}`),
      h('div', { class: 'stage quiz' },
        promptView(q),
        h('div', { class: 'options' }, q.options.map((o, k) =>
          h('button', {
            class: `option ${answered && k === q.correct ? 'correct' : ''} ${answered && k === picked && k !== q.correct ? 'wrong' : ''}`,
            disabled: answered,
            onclick: () => choose(k),
          },
          h('span', { class: 'opt-key', 'aria-hidden': 'true' }, answered && k === q.correct ? icon('check', 16) : answered && k === picked ? icon('close', 16) : 'ABCD'[k]),
          h('span', { class: 'opt-text' },
            h('span', { class: o.form ? `glyph small form-${o.form}` : o.target ? 'target small' : '', lang: o.target || o.form ? lang : undefined }, o.label),
            o.sub && h('span', { class: 'option-sub' }, o.sub),
            answered && o.reveal && h('span', { class: 'option-reveal', lang: 'ru' }, o.reveal))))),
        answered && h('div', { class: 'quiz-reveal' }, marked(renderFull(q.card, ctx), q.card))),
      h('div', { class: 'controls' },
        answered
          ? h('button', { class: 'ctl primary wide', onclick: nextQ }, h('span', null, r.i + 1 < r.questions.length ? 'Next question' : 'See score'), icon('next', 20))
          : h('span', { class: 'ctl-hint' }, `Score so far: ${score}`),
        cardButtons(q.card)),
    ];
  }

  // ---------- Frame ----------

  function setMode(m: Mode) {
    if (m === state.mode) {
      if (m === 'quiz') { newRun(); draw(); }
      return;
    }
    state.mode = m;
    revealed = false;
    atEnd = false;
    if (m === 'quiz') newRun();
    save();
    buzz();
    draw();
  }

  function modeBar(): HTMLElement {
    return h(
      'div',
      { class: 'mode-bar' },
      h('div', { class: 'segmented', role: 'tablist' }, MODES.filter((m) => !single || m.id !== 'quiz').map((m) =>
        m.id === 'quiz' && !quizOn(ctx.config)
          ? h('button', { role: 'tab', 'aria-disabled': 'true', class: 'later', onclick: () => toast(`Quizzes for ${ctx.config.name} come later.`) }, m.label)
          : h('button', { role: 'tab', 'aria-selected': String(state.mode === m.id), class: state.mode === m.id ? 'on' : '', onclick: () => setMode(m.id) }, m.label))),
    );
  }

  function draw(direction?: 'next' | 'prev') {
    root.replaceChildren(modeBar(), ...(single ? [] : [startRow(), levelRow()].filter((x): x is HTMLElement => !!x)), ...(state.mode === 'quiz' ? quizStage() : cardStage(direction)).filter(Boolean) as Node[]);
  }

  function onKey(e: KeyboardEvent) {
    if ((e.target as HTMLElement).closest('input, select, textarea') || document.querySelector('.sheet-backdrop')) return;
    if (state.mode === 'quiz') {
      const run = quizRuns.get(runKey);
      const n = Number(e.key);
      if (run && n >= 1 && n <= 4) (root.querySelectorAll<HTMLButtonElement>('.option')[n - 1])?.click();
      if (e.key === 'Enter' || e.key === 'ArrowRight') root.querySelector<HTMLButtonElement>('.controls .primary')?.click();
      return;
    }
    if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') prev();
    else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (state.mode === 'test' && !revealed) reveal();
      else next();
    }
  }

  draw();
  const first = ordered()[0];
  if (state.mode === 'learn' && ctx.general.autoplay && first) {
    const cards = ordered();
    play(cardAudio(cards[currentIndex(cards)], ctx));
  }

  const variantsButton = ctx.config.variants?.length
    ? h('button', {
        class: 'icon-btn',
        'aria-label': `Choose ${ctx.config.name} variants`,
        onclick: () => sheet(`${ctx.config.name} variants`, variantPicker(ctx.config), () => ctx.refresh()),
      }, icon('globe', 22))
    : null;

  const editButton = route.name === 'pack' && deck.pack === 'own'
    ? h('button', {
        class: 'icon-btn',
        'aria-label': 'Edit this pack: rename, remove cards, delete',
        onclick: () => editPackSheet(ctx, route.key, (deleted) => (deleted ? ctx.go(packsHash(lang), true) : ctx.refresh())),
      }, icon('edit', 22))
    : null;

  return {
    title: deck.pack === 'starred' ? '⭐ Starred' : deck.pack === 'own' ? `📌 ${deck.title}` : deck.pack === 'search' ? '🔍 Search' : deck.title,
    back: route.name === 'found' ? searchHash(lang) : route.name === 'pack' ? packsHash(lang) : deckParent(ctx, route.section, route.key),
    body: root,
    hideTabs: true,
    actions: variantsButton || editButton ? h('div', { class: 'subbar-actions' }, variantsButton, editButton) : null,
    mounted: () => document.addEventListener('keydown', onKey),
    unmount: () => document.removeEventListener('keydown', onKey),
  };
}
