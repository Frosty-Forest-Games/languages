// "Reported audio": the recordings marked as wrong with 🚩 Report audio (docs/05b-spanish-audio.md §3).
// The list can be copied or shared, and handed to Claude Code to fix: `npm run audio -- --mark-wrong <file>`.
import { reportText } from '../review';
import { clearReports, getReports, unreportAudio } from '../storage';
import { audioUrl } from '../data';
import type { Ctx } from './app';
import { playUrl } from './audio';
import { buzz, h, toast } from './dom';
import type { Screen } from './home';

export function reportedScreen(ctx: Ctx, back: string): Screen {
  const config = ctx.config;
  const root = h('div', { class: 'archive check' });

  function draw() {
    const list = getReports(config.code);
    const head = h('header', { class: 'page-head' },
      h('p', null, `${config.name} recordings you marked as wrong. Copy the list and send it, so they can be fixed.`));
    if (!list.length) {
      root.replaceChildren(head, h('div', { class: 'empty-state' }, h('p', { class: 'big-emoji' }, '🔊'),
        h('p', null, 'Nothing reported. If a recording sounds wrong, tap 🚩 Report audio at the bottom of its card.')));
      return;
    }
    const text = () => reportText(`${config.flag} ${config.name}: ${list.length} ${list.length === 1 ? 'recording' : 'recordings'} reported as wrong`, list);
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(text());
        buzz();
        toast(`Copied ${list.length === 1 ? 'the recording' : `${list.length} recordings`}. Paste the list into a message.`);
      } catch {
        toast("Couldn't copy on this device. Try Share instead.");
      }
    };
    const share = async () => {
      try { await navigator.share({ title: `${config.name}: reported audio`, text: text() }); } catch { /* closed */ }
    };
    root.replaceChildren(head,
      h('p', { class: 'deck-status' }, `${list.length} ${list.length === 1 ? 'recording' : 'recordings'}`),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn primary', onclick: copy }, 'Copy list'),
        'share' in navigator && h('button', { class: 'btn', onclick: share }, 'Share'),
        h('button', { class: 'btn', onclick: () => { if (confirm('Clear the whole list?')) { clearReports(config.code); draw(); } } }, 'Clear')),
      h('ul', { class: 'archive-list' }, list.map((r) => {
        const url = audioUrl(r.file);
        return h('li', { class: 'archive-item' },
          url && h('button', { class: 'icon-btn audio-btn', 'aria-label': 'Play', onclick: () => playUrl(url) }, '🔊'),
          h('div', { class: 'archive-text' },
            h('span', { class: 'target small', lang: config.code }, r.text),
            h('span', { class: 'archive-sub' }, `${r.file.split('/').pop()} · ${r.date}`)),
          h('button', { class: 'btn small', onclick: () => { unreportAudio(config.code, r.file); draw(); } }, 'Remove'));
      })),
    );
  }

  draw();
  return { title: 'Reported audio', back, body: root, hideTabs: true };
}
