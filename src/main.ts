// Start-up: draws the top bar, the current screen and the tab bar, and reacts to navigation.
import '@fontsource-variable/inter/wght.css';
import '@fontsource/charis-sil/400.css';
import '@fontsource/noto-sans-georgian/georgian-400.css';
import '@fontsource/noto-sans-georgian/georgian-600.css';
import '@fontsource/noto-serif-georgian/georgian-400.css';
import '@fontsource/noto-sans-armenian/armenian-400.css';
import '@fontsource/noto-sans-armenian/armenian-600.css';
import '@fontsource/noto-serif-armenian/armenian-400.css';
import '@fontsource/handjet/armenian-500.css';
import './styles.css';

import type { LangCode } from './types';
import { configs, loadLanguage, loadSisters, myLanguages } from './data';
import { getGeneral, getLastRoute, setLastRoute } from './storage';
import { makeCtx, parseHash, sectionHash, type Ctx, type Route } from './ui/app';
import { archiveScreen } from './ui/archive';
import { packsScreen } from './ui/packs';
import { checkScreen } from './ui/check';
import { reportedScreen } from './ui/reported';
import { languagesScreen } from './ui/languages';
import { deckScreen } from './ui/deck';
import { h, sheet } from './ui/dom';
import { groupScreen, menuScreen, sectionScreen, type Screen } from './ui/home';
import { flag, icon, type IconName } from './ui/icons';
import { settingsScreen } from './ui/settings';
import { openSearch, searchScreen } from './ui/search';
import { setupOffline } from './pwa';

const app = document.getElementById('app')!;
let current: Screen | null = null;
let renderToken = 0;
let lastHash = '';
/** The hashes visited in this session, so the in-app back button can use the browser's back. */
const visited: string[] = [];

function firstRoute(code: LangCode): string {
  return getLastRoute(code) ?? sectionHash(code, configs[code].sections[0].id);
}

function go(hash: string, replace = false): void {
  if (replace) {
    history.replaceState(null, '', hash);
    void render();
  } else if (location.hash === hash) {
    void render();
  } else {
    location.hash = hash;
  }
}

function goBack(target: string): void {
  if (visited.length > 1 && visited[visited.length - 2] === target) history.back();
  else go(target, true);
}

// ---------- Theme ----------

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
let themeLang: LangCode = 'ka';

function applyTheme(code: LangCode = themeLang): void {
  themeLang = code;
  const { theme } = getGeneral();
  const dark = theme === 'dark' || (theme === 'auto' && darkQuery.matches);
  const root = document.documentElement;
  root.dataset.theme = dark ? 'dark' : 'light';
  const c = configs[code];
  root.style.setProperty('--accent', dark ? c.accent.dark : c.accent.light);
  root.style.setProperty('--tscale', String(c.textScale));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101216' : '#f5f3ee');
}
darkQuery.addEventListener('change', () => applyTheme());

// ---------- Shell ----------

/** The language menu: the user's languages (Settings → My languages) as a grid, in their order. */
function languageSheet(currentLang: LangCode): void {
  const { active } = myLanguages();
  // The open language stays in the menu even if it was just switched off.
  const shown = active.includes(currentLang) ? active : [currentLang, ...active];
  const close = sheet(
    'Language',
    h('div', null,
      h('div', { class: 'lang-grid' }, shown.map((code) => {
        const c = configs[code];
        return h('button', {
          class: `lang-option ${code === currentLang ? 'on' : ''}`,
          'aria-current': code === currentLang ? 'true' : undefined,
          onclick: () => {
            close();
            if (code !== currentLang) go(firstRoute(code));
          },
        }, flag(code, 36), h('span', { class: 'lang-names' }, h('strong', null, c.name), h('small', { lang: code }, c.nativeName)));
      })),
      h('button', { class: 'btn lang-more', onclick: () => { close(); go(`#/${currentLang}/languages`); } }, 'My languages…')),
  );
}

function topBar(ctx: Ctx): HTMLElement {
  const c = ctx.config;
  return h('header', { class: 'topbar' },
    h('button', { class: 'lang-btn', onclick: () => languageSheet(c.code), 'aria-label': `Language: ${c.name}. Tap to change.` },
      flag(c.code, 30), h('span', null, c.name), h('span', { class: 'caret' }, icon('down', 18))),
    h('div', { class: 'topbar-actions' },
      h('button', { class: 'icon-btn', 'aria-label': 'Search', onclick: () => go(openSearch(ctx, ctx.route, location.hash)) }, icon('search', 24)),
      h('button', { class: 'icon-btn', 'aria-label': 'Settings', onclick: () => go(`#/${c.code}/settings`) }, icon('settings', 24))));
}

function subBar(screen: Screen): HTMLElement | null {
  if (!screen.title) return null;
  return h('div', { class: 'subbar' },
    screen.back ? h('button', { class: 'icon-btn back', 'aria-label': 'Back', onclick: () => goBack(screen.back!) }, icon('back', 26)) : h('span'),
    h('h1', { class: 'subbar-title' }, screen.title),
    screen.actions ?? h('span'));
}

function tabBar(ctx: Ctx, route: Route): HTMLElement {
  const c = ctx.config;
  const active = route.name === 'archive' ? 'archive' : route.name === 'packs' ? 'packs' : 'section' in route ? route.section : '';
  const TAB_ICONS: Record<string, IconName> = { reading: 'sound', words: 'book', phrases: 'chat', packs: 'pin', archive: 'archive' };
  const tabs = [
    ...c.sections.map((s) => ({ id: s.id as string, name: s.name, hash: sectionHash(c.code, s.id) })),
    { id: 'packs', name: 'My packs', hash: `#/${c.code}/packs` },
    { id: 'archive', name: 'Archive', hash: `#/${c.code}/archive` },
  ];
  return h('nav', { class: 'tabbar', 'aria-label': 'Sections' }, h('div', { class: 'tabbar-inner' }, tabs.map((t) =>
    h('button', { class: `tab ${t.id === active ? 'on' : ''}`, 'aria-current': t.id === active ? 'page' : undefined, onclick: () => go(t.hash) },
      h('span', { class: 'tab-icon', 'aria-hidden': 'true' },
        TAB_ICONS[t.id] ? icon(TAB_ICONS[t.id], 23) : h('span', { class: 'tab-glyph', lang: c.code }, c.motif)),
      h('span', { class: 'tab-name' }, t.name)))));
}

// ---------- Render ----------

async function render(): Promise<void> {
  const token = ++renderToken;
  const route = parseHash(location.hash);
  if (!route) {
    const last = getLastRoute();
    const fallback = last && parseHash(last) ? last : firstRoute(myLanguages().active[0]);
    history.replaceState(null, '', fallback);
    if (fallback === location.hash) return render();
    return;
  }
  const config = configs[route.lang];
  if ('section' in route && !config.sections.some((s) => s.id === route.section)) {
    history.replaceState(null, '', sectionHash(route.lang, config.sections[0].id));
    return render();
  }

  if (!app.childElementCount) app.replaceChildren(h('div', { class: 'loading' }, 'Loading…'));
  const [data] = await Promise.all([loadLanguage(route.lang), loadSisters(route.lang)]);
  if (token !== renderToken) return; // a newer navigation started meanwhile

  const ctx = makeCtx(data, route, go, () => void render(), goBack);
  applyTheme(route.lang);

  const sameScreen = location.hash === lastHash;
  // Settings' back button: the last screen that wasn't Settings or one of its own pages (Cards to check, Reported audio).
  const settingsBack = [...visited].reverse().find((x) => !/\/(settings|check|reported|languages)$/.test(x)) ?? sectionHash(route.lang, config.sections[0].id);
  const screen: Screen | null =
    route.name === 'section' ? sectionScreen(ctx, route.section)
    : route.name === 'group' ? groupScreen(ctx, route.section, route.group)
    : route.name === 'menu' ? menuScreen(ctx, route.section, route.key)
    : route.name === 'deck' || route.name === 'pack' || route.name === 'found' ? deckScreen(ctx, route)
    : route.name === 'search' ? searchScreen(ctx)
    : route.name === 'packs' ? packsScreen(ctx)
    : route.name === 'archive' ? archiveScreen(ctx)
    : route.name === 'check' ? checkScreen(ctx, `#/${route.lang}/settings`)
    : route.name === 'reported' ? reportedScreen(ctx, `#/${route.lang}/settings`)
    : route.name === 'languages' ? languagesScreen(ctx, `#/${route.lang}/settings`)
    : settingsScreen(ctx, sameScreen ? (current?.back ?? settingsBack) : settingsBack, () => applyTheme());

  if (!screen) {
    // Unknown deck or menu (e.g. renamed in the data): go to the tab instead.
    history.replaceState(null, '', 'section' in route ? sectionHash(route.lang, route.section) : firstRoute(route.lang));
    return render();
  }

  current?.unmount?.();
  current = screen;
  const scrollY = window.scrollY;
  app.replaceChildren(
    topBar(ctx),
    ...[subBar(screen)].filter((x): x is HTMLElement => !!x),
    h('main', { class: `content ${screen.hideTabs ? 'no-tabs' : ''}` }, screen.body),
    ...(screen.hideTabs ? [] : [tabBar(ctx, route)]),
  );
  window.scrollTo(0, sameScreen ? scrollY : 0);

  if (!sameScreen) {
    if (visited.at(-2) === location.hash) visited.pop();
    else visited.push(location.hash);
  }
  lastHash = location.hash;
  if (!['settings', 'check', 'reported', 'languages', 'search', 'found'].includes(route.name)) setLastRoute(location.hash, route.lang);
  document.title = `${config.flag} ${config.name} · Flash cards`;
  screen.mounted?.();
}

window.addEventListener('hashchange', () => void render());
void render();
setupOffline();
