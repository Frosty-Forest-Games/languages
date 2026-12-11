// What a language still lacks compared with Georgian, the reference language
// (docs/TASK-fill-all-languages.md §2). Each fill-in session starts by running it.
//
//   npm run missing-concepts -- --lang de             table per category + the missing concepts
//   npm run missing-concepts -- --lang de --summary   only the table
//   npm run missing-concepts -- --lang de --category bank   only one category's list
//   npm run missing-concepts -- --overview            every language against Georgian, one line each
//
// A Georgian concept counts as present when the language has a card with that "concept" id
// (linked), or, until its cards are linked, a card whose English meaning is the same (by meaning).
// Items only for Georgia (local: "georgia" in data/concepts.json) are never listed as missing.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { CONCEPTS_FILE, DATA, loadCards, mainMeaning, slug, type ConceptFile, type Concept } from './concepts-lib.ts';

const args = process.argv.slice(2);
const arg = (name: string) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const LANG = arg('--lang');
const ONLY_CATEGORY = arg('--category');
const SUMMARY = args.includes('--summary');
const OVERVIEW = args.includes('--overview');

const file = JSON.parse(readFileSync(CONCEPTS_FILE, 'utf8')) as ConceptFile;
const shared = file.concepts.filter((c) => !c.local);

type Status = 'linked' | 'meaning' | 'missing';

function statuses(lang: string): Map<Concept, Status> {
  const cards = loadCards(lang);
  const linked = new Set(cards.map((x) => x.card.concept).filter((c): c is string => typeof c === 'string'));
  const meanings = new Set<string>();
  for (const { card, section } of cards) {
    const en = String(card.en ?? '');
    meanings.add(`${section}|${slug(en)}`);
    meanings.add(`${section}|${mainMeaning(en, section === 'words')}`);
  }
  const out = new Map<Concept, Status>();
  for (const c of shared) {
    const section = c.type === 'phrase' ? 'phrases' : 'words';
    if (linked.has(c.id)) out.set(c, 'linked');
    else if (meanings.has(`${section}|${slug(c.en)}`) || meanings.has(`${section}|${mainMeaning(c.en, section === 'words')}`)) out.set(c, 'meaning');
    else out.set(c, 'missing');
  }
  return out;
}

const pad = (s: string | number, n: number) => String(s).padEnd(n);
const lpad = (s: string | number, n: number) => String(s).padStart(n);

if (OVERVIEW) {
  const langs = readdirSync(DATA).filter((d) => !d.startsWith('_') && statSync(join(DATA, d)).isDirectory() && d !== 'ka' && d !== 'en').sort();
  console.log(`Georgian: ${file.concepts.length} concepts, ${shared.length} shared (${file.concepts.length - shared.length} only in Georgia).\n`);
  console.log(`${pad('lang', 6)}${lpad('cards', 7)}${lpad('linked', 8)}${lpad('by meaning', 12)}${lpad('missing', 9)}${lpad('covered', 9)}`);
  for (const lang of langs) {
    const st = statuses(lang);
    const n = (s: Status) => [...st.values()].filter((x) => x === s).length;
    const covered = Math.round(((n('linked') + n('meaning')) / shared.length) * 100);
    console.log(`${pad(lang, 6)}${lpad(loadCards(lang).length, 7)}${lpad(n('linked'), 8)}${lpad(n('meaning'), 12)}${lpad(n('missing'), 9)}${lpad(covered + '%', 9)}`);
  }
  process.exit(0);
}

if (!LANG) {
  console.log('Usage: npm run missing-concepts -- --lang <code> [--summary] [--category <id>]   or   -- --overview');
  process.exit(1);
}

const st = statuses(LANG);
const byCategory = new Map<string, Concept[]>();
for (const c of shared) {
  if (ONLY_CATEGORY && c.category !== ONLY_CATEGORY) continue;
  const list = byCategory.get(c.category) ?? [];
  list.push(c);
  byCategory.set(c.category, list);
}

console.log(`${LANG} against Georgian (${shared.length} shared concepts; ${file.concepts.length - shared.length} Georgia-only items left out)\n`);
console.log(`${pad('category', 20)}${lpad('Georgian', 9)}${lpad('linked', 8)}${lpad('by meaning', 12)}${lpad('missing', 9)}`);
const total = { ka: 0, linked: 0, meaning: 0, missing: 0 };
for (const [cat, list] of [...byCategory].sort(([a], [b]) => a.localeCompare(b))) {
  const n = (s: Status) => list.filter((c) => st.get(c) === s).length;
  total.ka += list.length; total.linked += n('linked'); total.meaning += n('meaning'); total.missing += n('missing');
  console.log(`${pad(cat, 20)}${lpad(list.length, 9)}${lpad(n('linked'), 8)}${lpad(n('meaning'), 12)}${lpad(n('missing'), 9)}`);
}
console.log(`${pad('total', 20)}${lpad(total.ka, 9)}${lpad(total.linked, 8)}${lpad(total.meaning, 12)}${lpad(total.missing, 9)}`);

if (!SUMMARY) {
  console.log('\nMissing, by category (concept · type · English · Russian; 👂 = heard):');
  for (const [cat, list] of [...byCategory].sort(([a], [b]) => a.localeCompare(b))) {
    const miss = list.filter((c) => st.get(c) === 'missing');
    if (!miss.length) continue;
    console.log(`\n## ${cat} (${miss.length})`);
    for (const c of miss) console.log(`  ${c.id} · ${c.type}${c.heard ? ' 👂' : ''} · ${c.en} · ${c.ru}`);
  }
  const meaning = [...st].filter(([c, s]) => s === 'meaning' && byCategory.has(c.category)).length;
  if (meaning) console.log(`\n${meaning} concepts are there by meaning only: give those cards their "concept" id when you touch them.`);
}
