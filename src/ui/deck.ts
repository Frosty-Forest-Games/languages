// The deck screen: mode switch, the card, and the buttons at the bottom.
import type { Card, Mode } from '../types';
import { audioUrl } from '../data';
import { getDeck, sectionCards } from '../decks';
import { makeRound, quizOn, quizTypesFor, type Question, type QuizEnv } from '../quiz';
import { newSeed, seededRandom, shuffle } from '../random';
import { archiveCard, getDeckState, restoreCard, setDeckState, type DeckState } from '../storage';
import { deckHash, deckParent, type Ctx, type Route } from './app';
import { play, playUrl } from './audio';
import { cardAudio, faceNote, pickFace, renderFront, renderFull, type Face } from './cards';
import { buzz, h, sheet, toast, type Child } from './dom';
import type { Screen } from './home';
import { glyphFor } from '../georgian';
import { variantPicker } from './settings';
import { diagramView } from '../diagrams';
import { icon } from './icons';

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

export function deckScreen(ctx: Ctx, route: Extract<Route, { name: 'deck' }>): Screen | null {
  const found = getDeck(ctx.data, route.section, route.key, ctx.visible);
  if (!found) return null;
  const deck = found;
  const lang = ctx.config.code;
  const deckId = `${route.section}/${route.key}`;
  const runKey = `${lang}/${deckId}`;
  const state: DeckState = getDeckState(lang, deckId) ?? { mode: 'learn', shuffle: deck.shuffleDefault, seed: newSeed() };
  if (!quizOn(ctx.config) && state.mode === 'quiz') state.mode = 'learn';
  if (route.quiz) {
    // Opened from a "Quiz" shortcut: start a fresh round (if the language has quizzes), and drop
    // /quiz from the address.
    if (quizOn(ctx.config)) {
      state.mode = 'quiz';
      quizRuns.delete(runKey);
    }
    history.replaceState(null, '', deckHash(lang, route.section, route.key));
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

  const ordered = (): Card[] => {
    const cards = deckCards().filter(ctx.active);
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
    if (atEnd || !cards.length) return;
    const i = currentIndex(cards);
    if (i >= cards.length - 1) {
      atEnd = true;
      draw('next');
    } else show(cards[i + 1], 'next');
  }

  function prev() {
    const cards = ordered();
    if (!cards.length) return;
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

  function archive(card: Card, after: () => void) {
    archiveCard(lang, card.id);
    ctx.archived.add(card.id);
    buzz(15);
    after();
    toast('Card archived', {
      label: 'Undo',
      run: () => {
        restoreCard(lang, card.id);
        ctx.archived.delete(card.id);
        atEnd = false;
        if (state.mode !== 'quiz') show(card, 'prev');
        else draw();
      },
    });
  }

  function archiveCurrent() {
    const cards = ordered();
    const i = currentIndex(cards);
    const card = cards[i];
    if (!card) return;
    archive(card, () => {
      const rest = ordered();
      if (i >= rest.length) {
        atEnd = rest.length > 0;
        state.cardId = rest.at(-1)?.id;
        save();
        draw('next');
      } else show(rest[i], 'next');
    });
  }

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

    if (!all.length) return [h('div', { class: 'stage empty-state' }, h('p', null, 'No cards here yet.'))];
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
    const view = showFull ? renderFull(card, ctx) : renderFront(card, ctx, face);
    const stage = h('div', { class: `stage ${direction ? `slide-${direction}` : revealed ? 'flip' : ''}` }, note && h('p', { class: 'face-note' }, note), view);
    attachGestures(stage);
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
    // Layout: [previous] [audio, or "skip" on a Test front] [Reveal / Next] [Archive]
    return h(
      'div',
      { class: 'controls' },
      h('button', { class: 'ctl round', 'aria-label': 'Previous card', onclick: prev }, icon('back', 24)),
      testFront
        ? h('button', { class: 'ctl round', 'aria-label': 'Skip to the next card', onclick: next }, icon('next', 24))
        : audioUrl(audio)
          ? h('button', { class: 'ctl round', 'aria-label': 'Play audio', onclick: () => play(audio) }, icon('audio', 24))
          : h('span', { class: 'ctl-spacer' }),
      testFront
        ? h('button', { class: 'ctl primary wide', onclick: reveal }, icon('eye', 20), h('span', null, 'Reveal'))
        : h('button', { class: 'ctl primary wide', onclick: next, disabled: atEnd || !card }, h('span', null, 'Next'), icon('next', 20)),
      card && !card.generated
        ? h('button', { class: 'ctl round labelled', 'aria-label': 'Archive this card', onclick: archiveCurrent }, icon('archive', 22), h('span', { class: 'ctl-label' }, 'Archive'))
        : h('span', { class: 'ctl-spacer' }),
    );
  }

  // ---------- Quiz ----------

  function quizEnv(): QuizEnv {
    const section = ctx.data.sections[route.section]!;
    return {
      pool: deckCards().filter(ctx.active),
      wider: sectionCards(section, ctx.active),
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
    const questions = makeRound(cards ?? deckCards().filter(ctx.active), quizEnv(), ctx.general.roundLength);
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
      const enough = deckCards().filter(ctx.active).length;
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
        answered && h('div', { class: 'quiz-reveal' }, renderFull(q.card, ctx))),
      h('div', { class: 'controls' },
        answered
          ? h('button', { class: 'ctl primary wide', onclick: nextQ }, h('span', null, r.i + 1 < r.questions.length ? 'Next question' : 'See score'), icon('next', 20))
          : h('span', { class: 'ctl-hint' }, `Score so far: ${score}`),
        !q.card.generated && h('button', { class: 'ctl round labelled', 'aria-label': 'Archive this card', onclick: () => archive(q.card, () => { if (r.picked[r.i] === null) r.picked[r.i] = q.correct; nextQ(); }) }, icon('archive', 22), h('span', { class: 'ctl-label' }, 'Archive'))),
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
      h('div', { class: 'segmented', role: 'tablist' }, MODES.map((m) =>
        m.id === 'quiz' && !quizOn(ctx.config)
          ? h('button', { role: 'tab', 'aria-disabled': 'true', class: 'later', onclick: () => toast(`Quizzes for ${ctx.config.name} come later.`) }, m.label)
          : h('button', { role: 'tab', 'aria-selected': String(state.mode === m.id), class: state.mode === m.id ? 'on' : '', onclick: () => setMode(m.id) }, m.label))),
      state.mode !== 'quiz' &&
        h('button', {
          class: `icon-btn ${state.shuffle ? 'on' : ''}`,
          'aria-label': state.shuffle ? 'Shuffled: tap for original order' : 'In order: tap to shuffle',
          title: state.shuffle ? 'Shuffled' : 'In order',
          onclick: () => {
            state.shuffle = !state.shuffle;
            if (state.shuffle) state.seed = newSeed();
            save();
            toast(state.shuffle ? (deck.generate ? 'New numbers' : 'Shuffled') : 'In order', undefined, 1500);
            draw();
          },
        }, icon(state.shuffle ? 'shuffle' : 'ordered', 22)),
    );
  }

  function draw(direction?: 'next' | 'prev') {
    root.replaceChildren(modeBar(), ...(state.mode === 'quiz' ? quizStage() : cardStage(direction)).filter(Boolean) as Node[]);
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

  return {
    title: deck.title,
    back: deckParent(ctx, route.section, route.key),
    body: root,
    hideTabs: true,
    actions: variantsButton,
    mounted: () => document.addEventListener('keydown', onKey),
    unmount: () => document.removeEventListener('keydown', onKey),
  };
}
