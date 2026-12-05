import { audioUrl } from '../data';
import { h } from './dom';

const player = new Audio();

export function play(path: string | undefined): void {
  const url = audioUrl(path);
  if (!url) return;
  player.pause();
  player.src = url;
  player.currentTime = 0;
  void player.play().catch(() => {
    /* the browser may block autoplay until the user taps something */
  });
}

export function playUrl(url: string): void {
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
