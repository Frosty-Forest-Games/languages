// Settings: general ones (all languages) and the current language's own.
import type { LangConfig } from '../types';
import { QUIZ_TYPES, quizOn, quizTypesFor } from '../quiz';
import { getGeneral, getLangSettings, getReports, getVariants, setGeneral, setLangSettings, type GeneralSettings } from '../storage';
import type { Ctx } from './app';
import { myLanguages } from '../data';
import { buzz, h, toast, type Child } from './dom';
import { flag } from './icons';
import type { Screen } from './home';

function segmented<T extends string | number>(options: { value: T; label: string }[], current: T, onPick: (v: T) => void): HTMLElement {
  const el = h('div', { class: 'segmented' });
  const draw = (cur: T) =>
    el.replaceChildren(...options.map((o) =>
      h('button', { class: o.value === cur ? 'on' : '', 'aria-pressed': String(o.value === cur), onclick: () => { onPick(o.value); buzz(); draw(o.value); } }, o.label)));
  draw(current);
  return el;
}

function toggle(label: string, checked: boolean, onChange: (v: boolean) => void, hint?: string): HTMLElement {
  return h('label', { class: 'toggle-row' },
    h('span', { class: 'toggle-text' }, label, hint && h('small', null, hint)),
    h('input', { type: 'checkbox', class: 'switch', checked, onchange: (e: Event) => onChange((e.target as HTMLInputElement).checked) }));
}

function row(label: string, control: HTMLElement, hint?: string): HTMLElement {
  return h('div', { class: 'setting' }, h('div', { class: 'setting-label' }, label, hint && h('small', null, hint)), control);
}

/** Languages with regional variants: pick the variants to show and the main one. Saves on every change. */
export function variantPicker(config: LangConfig, onChange?: () => void): HTMLElement {
  const el = h('div', { class: 'variant-picker' });
  const variants = config.variants ?? [];
  const draw = () => {
    const choice = getVariants(config)!;
    const save = (show: string[], main: string) => {
      setLangSettings(config.code, { variants: { show, main: show.includes(main) ? main : show[0] } });
      buzz();
      draw();
      onChange?.();
    };
    el.replaceChildren(
      h('p', { class: 'setting-label' }, 'Show'),
      h('div', { class: 'variant-grid' }, variants.map((v) =>
        h('label', { class: `variant-check ${choice.show.includes(v.code) ? 'on' : ''}` },
          h('input', {
            type: 'checkbox',
            checked: choice.show.includes(v.code),
            onchange: (e: Event) => {
              const on = (e.target as HTMLInputElement).checked;
              const show = variants.map((x) => x.code).filter((c) => (c === v.code ? on : choice.show.includes(c)));
              if (!show.length) {
                toast('At least one variant must stay selected.');
                draw();
                return;
              }
              save(show, choice.main);
            },
          }),
          h('span', { class: 'flag' }, v.flag),
          h('span', null, h('strong', null, v.name), h('small', null, v.regions))))),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn', onclick: () => save(variants.map((v) => v.code), choice.main) }, 'Select all'),
        h('button', { class: 'btn', onclick: () => save([choice.main], choice.main) }, 'Only one')),
      row('Main variant',
        h('select', { onchange: (e: Event) => save(choice.show, (e.target as HTMLSelectElement).value) },
          choice.show.filter((c) => !variants.find((x) => x.code === c)?.partial).map((c) => {
            const v = variants.find((x) => x.code === c)!;
            return h('option', { value: c, selected: c === choice.main }, `${v.flag} ${v.name}`);
          })),
        'Shown big on each card, used for quiz questions and audio autoplay.'),
    );
  };
  draw();
  return el;
}

export function settingsScreen(ctx: Ctx, back: string, applyTheme: () => void): Screen {
  const g = getGeneral();
  const setG = (patch: Partial<GeneralSettings>) => setGeneral(patch);
  const config = ctx.config;
  const ls = getLangSettings(config.code);
  const types = quizTypesFor(config);
  const accents = Object.keys(config.voices).filter((k) => k !== 'default');
  const unchecked = ctx.data.cards.filter((c) => !c.verified && !c.generated).length;
  const reported = getReports(config.code).length;

  const group = (...rows: Child[]) => h('div', { class: 'group' }, ...rows);
  const body = h(
    'div',
    { class: 'settings' },
    h('h2', { class: 'section-title' }, 'All languages'),
    group(h('button', { class: 'setting link-row', onclick: () => ctx.go(`#/${config.code}/languages`) },
      h('div', { class: 'setting-label' }, 'My languages', h('small', null, `${myLanguages().active.length} of ${myLanguages().all.length} in the language menu. Choose them and their order.`)),
      h('span', { class: 'chev', 'aria-hidden': 'true' }, '›'))),
    group(
      row('Theme', segmented([{ value: 'auto', label: 'Auto' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }], g.theme, (v) => { setG({ theme: v }); applyTheme(); })),
      toggle('Play audio automatically', g.autoplay, (v) => setG({ autoplay: v }), 'Plays the card as it appears in Learn mode, and after Reveal or an answer.'),
      row('Voice', segmented([{ value: 'female', label: 'Female' }, { value: 'male', label: 'Male' }], g.voice, (v) => setG({ voice: v }))),
      row('Questions per quiz', segmented([5, 10, 15, 20].map((n) => ({ value: n, label: String(n) })), g.roundLength, (v) => setG({ roundLength: v })))),

    h('h2', { class: 'section-title with-flag' }, flag(config.code, 22), config.name),
    accents.length > 1 &&
      group(row('Accent for audio', segmented(accents.map((a) => ({ value: a, label: a.toUpperCase() })), ls.accent ?? accents[0], (v) => setLangSettings(config.code, { accent: v })))),
    config.variants?.length && [h('h3', { class: 'group-title' }, 'Regional variants'), group(variantPicker(config))],
    quizOn(config) && h('h3', { class: 'group-title' }, 'Quiz question types'),
    quizOn(config) && group(
      types.map((t) =>
        toggle(QUIZ_TYPES[t].label, !ls.quizOff.includes(t), (on) => {
          const off = new Set(getLangSettings(config.code).quizOff);
          if (on) off.delete(t);
          else off.add(t);
          setLangSettings(config.code, { quizOff: [...off] });
        }))),
    h('h3', { class: 'group-title' }, 'Native-speaker check'),
    group(h('button', { class: 'setting link-row', onclick: () => ctx.go(`#/${config.code}/check`) },
      h('div', { class: 'setting-label' }, 'Cards to check', h('small', null, `${unchecked} ${config.name} cards not yet checked by a native speaker. See them, copy the list and send it.`)),
      h('span', { class: 'chev', 'aria-hidden': 'true' }, '›')),
      h('button', { class: 'setting link-row', onclick: () => ctx.go(`#/${config.code}/reported`) },
        h('div', { class: 'setting-label' }, 'Reported audio', h('small', null, reported
          ? `${reported} ${reported === 1 ? 'recording' : 'recordings'} marked as wrong with 🚩. Copy the list and send it to have them fixed.`
          : 'Recordings you mark with 🚩 Report audio (at the bottom of a card) are listed here.')),
        h('span', { class: 'chev', 'aria-hidden': 'true' }, '›'))),
    h('p', { class: 'hint about' }, 'Everything is saved on this device only.'),
  );
  return { title: 'Settings', back, body, hideTabs: true };
}
