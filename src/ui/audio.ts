import { audioUrl } from '../data';
import { h } from './dom';

const player = new Audio();

/** ▶ Play all: what plays next when the current file ends (any other play stops the sequence). */
let queue: { urls: string[]; onStep?: (i: number) => void; i: number } | null = null;
player.addEventListener('ended', () => {
  if (!queue) return;
  queue.i++;
  if (queue.i >= queue.urls.length) {
    const q = queue;
    queue = null;
    q.onStep?.(-1);
    return;
  }
  queue.onStep?.(queue.i);
  player.src = queue.urls[queue.i];
  void player.play().catch(() => {});
});

/**
 * Plays files one after another (📜 story cards: ▶ Play all). onStep gets the index playing now,
 * then -1 when the sequence ends or is stopped. Files that don't exist are skipped.
 */
export function playAll(paths: (string | undefined)[], onStep?: (i: number) => void): void {
  const items = paths.map((p, i) => [audioUrl(p), i] as const).filter((x): x is readonly [string, number] => !!x[0]);
  stopQueue();
  if (!items.length) return;
  const step = onStep ? (k: number) => onStep(k === -1 ? -1 : items[k][1]) : undefined;
  queue = { urls: items.map((x) => x[0]), onStep: step, i: 0 };
  step?.(0);
  player.pause();
  player.src = queue.urls[0];
  player.currentTime = 0;
  void player.play().catch(() => {});
}

function stopQueue(): void {
  const q = queue;
  queue = null;
  q?.onStep?.(-1);
}

export function play(path: string | undefined): void {
  const url = audioUrl(path);
  if (!url) return;
  stopQueue();
  player.pause();
  player.src = url;
  player.currentTime = 0;
  void player.play().catch(() => {
    /* the browser may block autoplay until the user taps something */
  });
}

export function playUrl(url: string): void {
  stopQueue();
  player.pause();
  player.src = url;
  void player.play().catch(() => {});
}

/** A 🔊 button, or nothing at all when the audio file doesn't exist. */
export function audioButton(path: string | undefined, cls = 'icon-btn audio-btn'): HTMLElement | null {
  if (!audioUrl(path)) return null;
  return h('button', {
    class: cls,
    'aria-label': 'Play audio',
    onclick: (e: Event) => {
      e.stopPropagation();
      play(path);
    },
  }, '🔊');
}
