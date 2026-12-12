// Routes (the part of the address after #) and the context every screen gets.
//   #/ka/words                     a tab
//   #/en/words/group/specialist    English General / Specialist deck grid
//   #/ka/words/menu/lf             a list of sub-decks (Learn First, or a category with sub-decks)
//   #/ka/words/deck/cat.food       a deck (add /quiz to open it straight in Quiz mode)
//   #/ka/packs                     📌 My packs (with ⭐ Starred)
//   #/ka/packs/deck/starred        a pack as a deck (starred, or a pack id; add /quiz as above)
//   #/ka/search                    🔍 Search;  #/ka/search/card/<id>  one search result as a card
//   #/ka/archive   #/ka/settings   #/ka/check (cards not yet checked by a native speaker)   #/ka/reported (🚩 reported audio)   #/ka/languages (My languages)
import type { Card, LangCode, LangConfig, SectionId } from '../types';
import type { LangData } from '../data';
import { LANG_ORDER } from '../data';
import { findCategory, type Visible } from '../decks';
import type { GeneralSettings, LangSettings, VariantChoice } from '../storage';
import { getArchive, getGeneral, getLangSettings, getStarred, getVariants } from '../storage';
import { isVisible } from '../variants';
import type { CardCtx } from './cards';

export type Route =
  | { name: 'section'; lang: LangCode; section: SectionId }
  | { name: 'group'; lang: LangCode; section: SectionId; group: string }
  | { name: 'menu'; lang: LangCode; section: SectionId; key: string }
  | { name: 'deck'; lang: LangCode; section: SectionId; key: string; quiz: boolean }
  | { name: 'packs'; lang: LangCode }
  | { name: 'pack'; lang: LangCode; key: string; quiz: boolean }
  | { name: 'archive'; lang: LangCode }
  | { name: 'search'; lang: LangCode }
  | { name: 'found'; lang: LangCode; id: string }
  | { name: 'settings'; lang: LangCode }
  | { name: 'check'; lang: LangCode }
  | { name: 'reported'; lang: LangCode }
  | { name: 'languages'; lang: LangCode };

const SECTIONS: SectionId[] = ['letters', 'reading', 'words', 'phrases'];

export function parseHash(hash: string): Route | null {
  const [lang, a, b, c, d] = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (!LANG_ORDER.includes(lang as LangCode)) return null;
  const l = lang as LangCode;
  if (a === 'archive') return { name: 'archive', lang: l };
  if (a === 'search') return b === 'card' && c ? { name: 'found', lang: l, id: c } : { name: 'search', lang: l };
  if (a === 'packs') return b === 'deck' && c ? { name: 'pack', lang: l, key: c, quiz: d === 'quiz' } : { name: 'packs', lang: l };
  if (a === 'settings') return { name: 'settings', lang: l };
  if (a === 'check') return { name: 'check', lang: l };
  if (a === 'reported') return { name: 'reported', lang: l };
  if (a === 'languages') return { name: 'languages', lang: l };
  if (!SECTIONS.includes(a as SectionId)) return null;
  const section = a as SectionId;
  if (!b) return { name: 'section', lang: l, section };
  if (b === 'group' && c) return { name: 'group', lang: l, section, group: c };
  if (b === 'menu' && c) return { name: 'menu', lang: l, section, key: c };
  if (b === 'deck' && c) return { name: 'deck', lang: l, section, key: c, quiz: d === 'quiz' };
  return { name: 'section', lang: l, section };
}

export const sectionHash = (lang: LangCode, section: SectionId) => `#/${lang}/${section}`;
export const deckHash = (lang: LangCode, section: SectionId, key: string, quiz = false) => `#/${lang}/${section}/deck/${key}${quiz ? '/quiz' : ''}`;
export const packsHash = (lang: LangCode) => `#/${lang}/packs`;
export const packHash = (lang: LangCode, key: string, quiz = false) => `#/${lang}/packs/deck/${encodeURIComponent(key)}${quiz ? '/quiz' : ''}`;
export const menuHash = (lang: LangCode, section: SectionId, key: string) => `#/${lang}/${section}/menu/${key}`;
export const groupHash = (lang: LangCode, section: SectionId, group: string) => `#/${lang}/${section}/group/${group}`;

export interface Ctx extends CardCtx {
  data: LangData;
  config: LangConfig;
  route: Route;
  general: GeneralSettings;
  lang: LangSettings;
  variants: VariantChoice | null;
  archived: Set<string>;
  /** ⭐ Starred card ids. */
  starred: Set<string>;
  /** Card applies with the current settings (Spanish variant-only cards can be hidden). */
  visible: Visible;
  /** Visible and not archived. */
  active: (card: Card) => boolean;
  go: (hash: string, replace?: boolean) => void;
  /** Like the screen's ← button: the browser's back when it leads to `target`, otherwise go there. */
  back: (target: string) => void;
  /** Re-read settings and archive from storage, then redraw the current screen. */
  refresh: () => void;
}

export function makeCtx(data: LangData, route: Route, go: Ctx['go'], refresh: Ctx['refresh'], back: Ctx['back'] = (t) => go(t)): Ctx {
  const config = data.config;
  const variants = getVariants(config);
  const archived = new Set(getArchive(config.code));
  const visible: Visible = (c) => c.kind !== 'word' || isVisible(c, variants);
  return {
    data,
    config,
    route,
    general: getGeneral(),
    lang: getLangSettings(config.code),
    variants,
    archived,
    starred: new Set(getStarred(config.code)),
    visible,
    active: (c) => visible(c) && !archived.has(c.id),
    go,
    back,
    refresh,
  };
}

/** Where the back button of a deck goes: its sub-deck list, its group, or the tab. */
export function deckParent(ctx: Ctx, section: SectionId, key: string): string {
  const lang = ctx.config.code;
  const sec = ctx.data.sections[section];
  if (!sec) return sectionHash(lang, section);
  if (key.startsWith('lf.')) return menuHash(lang, section, 'lf');
  if (key === 'lf' && (sec.config.learnFirst?.decks.length ?? 0) > 1) return menuHash(lang, section, 'lf');
  if (key.startsWith('cat.')) {
    const found = findCategory(sec, key.slice(4));
    if (found?.sub || found?.cat.subdecks?.length) return menuHash(lang, section, `cat.${found.cat.id}`);
    const group = sec.config.groups?.find((g) => g.headings.some((hd) => hd.categories.includes(key.slice(4))));
    if (group) return groupHash(lang, section, group.id);
  }
  return sectionHash(lang, section);
}
