// Checks every data file for mistakes: run with `npm run check-data`.
// It reports problems and lists how many cards still need checking by a native speaker.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../data/', import.meta.url).pathname;
const problems: string[] = [];
const warn = (where: string, msg: string) => problems.push(`${where}: ${msg}`);

const shared = JSON.parse(readFileSync(join(ROOT, '_shared/categories.json'), 'utf8')) as Record<string, { id: string; subdecks?: { id: string }[] }[]>;

interface Section {
  id: string;
  layout: string;
  sharedCategories?: string;
  categories?: { id: string; subdecks?: { id: string }[] }[];
  learnFirst?: { decks: { id: string }[] };
  groups?: { headings: { categories: string[] }[] }[];
}

let total = 0;
let unverified = 0;

for (const lang of readdirSync(ROOT).filter((d) => !d.startsWith('_') && statSync(join(ROOT, d)).isDirectory())) {
  const config = JSON.parse(readFileSync(join(ROOT, lang, 'config.json'), 'utf8')) as {
    code: string; cardKind: string; sections: Section[]; variants?: { code: string }[];
  };
  if (config.code !== lang) warn(`${lang}/config.json`, `code "${config.code}" doesn't match the folder name`);
  const variantCodes = new Set((config.variants ?? []).map((v) => v.code));
  const ids = new Map<string, string>();

  for (const section of config.sections) {
    const cats = [...(section.sharedCategories ? shared[section.sharedCategories] ?? [] : []), ...(section.categories ?? [])];
    const catIds = new Set(cats.flatMap((c) => [c.id, ...(c.subdecks ?? []).map((s) => s.id)]));
    const lfDecks = new Set((section.learnFirst?.decks ?? []).map((d) => d.id));
    for (const g of section.groups ?? []) for (const hd of g.headings) for (const id of hd.categories)
      if (!catIds.has(id)) warn(`${lang}/config.json`, `group lists unknown category "${id}"`);

    const dir = join(ROOT, lang, section.id);
    let files: string[] = [];
    try { files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort(); } catch { /* no cards yet */ }
    for (const file of files) {
      const where = `${lang}/${section.id}/${file}`;
      let cards: Record<string, unknown>[];
      try {
        cards = JSON.parse(readFileSync(join(dir, file), 'utf8'));
      } catch (e) {
        warn(where, `not valid JSON (${(e as Error).message})`);
        continue;
      }
      if (!Array.isArray(cards)) { warn(where, 'must be a list [ … ] of cards'); continue; }
      for (const c of cards) {
        const id = String(c.id ?? '');
        const at = `${where} "${id || '?'}"`;
        total++;
        if (!id) warn(at, 'missing id');
        else if (ids.has(id)) warn(at, `duplicate id (also in ${ids.get(id)})`);
        else ids.set(id, where);
        if (typeof c.verified !== 'boolean') warn(at, 'missing "verified": true/false');
        if (c.verified !== true) unverified++;
        const categories = (c.categories ?? []) as string[];
        if (!Array.isArray(categories)) warn(at, '"categories" must be a list');
        for (const cat of categories) if (!catIds.has(cat)) warn(at, `unknown category "${cat}"`);
        const lf = c.learnFirst as { deck?: string; order?: number } | undefined;
        if (lf && (!lf.deck || !lfDecks.has(lf.deck)) && lfDecks.size) warn(at, `unknown Learn First deck "${lf.deck}"`);
        if (lf && typeof lf.order !== 'number') warn(at, 'learnFirst needs a number "order"');
        if (!categories.length && !lf) warn(at, 'is in no category and not in Learn First, so no deck will show it');

        const need = (fields: string[]) => { for (const f of fields) if (c[f] === undefined || c[f] === '') warn(at, `missing "${f}"`); };
        if (config.cardKind === 'english') need(['text', 'pos', 'ipa', 'definition', 'ru']);
        else if ('letter' in c) need(['letter', 'name', 'ipa', 'soundEn', 'soundRu', 'examples']);
        else if ('rule' in c) need(['title', 'rule', 'examples']);
        else {
          const variants = c.variants as Record<string, Record<string, unknown>> | undefined;
          need(['en', 'ru']);
          for (const v of Object.keys(variants ?? {})) if (!variantCodes.has(v)) warn(at, `unknown variant "${v}"`);
          for (const v of (c.onlyIn as string[] | undefined) ?? []) if (!variantCodes.has(v)) warn(at, `unknown variant "${v}" in onlyIn`);
          // Every field must exist either on the card or in every variant that applies.
          const applies = (c.onlyIn as string[] | undefined) ?? (variants ? [...variantCodes] : []);
          for (const f of ['text', 'ipa', 'soundEn', 'soundRu']) {
            if (c[f] !== undefined) continue;
            if (!applies.length) warn(at, `missing "${f}"`);
            else for (const v of applies) if (variants?.[v]?.[f] === undefined) warn(at, `missing "${f}" (not on the card, nor in variant "${v}")`);
          }
          if (c.gender !== undefined && !['m', 'f', 'n'].includes(String(c.gender))) warn(at, 'gender must be "m", "f" or "n"');
        }
      }
    }
  }
}

if (problems.length) {
  console.log(`❌ ${problems.length} problem(s):\n`);
  for (const p of problems) console.log(`  • ${p}`);
} else {
  console.log('✅ No problems found.');
}
console.log(`\n${total} cards in total, ${unverified} not yet checked by a native speaker.`);
process.exit(problems.length ? 1 : 0);
