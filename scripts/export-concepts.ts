// Exports the shared concept list from Georgian, the reference language (docs/TASK-fill-all-languages.md §2).
//
//   npm run concepts            write data/concepts.json from the Georgian cards
//   npm run concepts -- --write first give every Georgian word / verb / phrase card a "concept" id
//                               (only cards without one; existing ids are never changed)
//
// New ids follow the English meaning, like the Swedish / Norwegian / Danish concepts, and reuse
// their id when the meaning is the same ("how-much-is-it", "to-speak", "n21").
import { readFileSync, writeFileSync } from 'node:fs';
import { CONCEPTS_FILE, conceptType, loadCards, mainMeaning, slug, type Concept, type ConceptFile, type Raw } from './concepts-lib.ts';

const WRITE = process.argv.includes('--write');

/** Georgian cards that only make sense in Georgia: later languages replace them with their own local items. */
const LOCAL_GEORGIA = new Set([
  // culture
  'supra', 'tamada', 'kvevri', 'mravalkhmiani-simghera', 'kartuli-tsekva', 'giorgoba', 'tbilisoba', 'mtskheta', 'svaneti',
  'vepkhistqaosani', 'stumari-ghvtisaa',
  // food and the menu
  'matsoni', 'chacha', 'khachapuri', 'khinkali', 'mtsvadi', 'churchkhela', 'lobiani', 'pkhali', 'satsivi', 'tqemali', 'chakapuli', 'mchadi',
  'badrijani-nigvzit', 'imeruli-khachapuri', 'megruli-khachapuri', 'acharuli-khachapuri', 'penovani-khachapuri', 'kubdari', 'kharcho',
  'chikhirtma', 'ojakhuri', 'chashushuli', 'shkmeruli', 'ajapsandali', 'sulguni', 'tqlapi', 'me-khinkals-avigheb',
  // money, banks, payment boxes
  'lari', 'sakartvelos-bankis', 'tibisis', 'romeli-bankis-baratia', 'terminali', 'terminalit-an-aplikatsiit-gadaikhadet',
  // transport and places
  'marshrutka', 'es-marshrutka-vakeshi-midis', 'metro-tavisuplebis-moedani', 'metro-rustaveli', 'metro-marjanishvili', 'metro-sadguris-moedani',
  'metro-didube', 'metro-isani', 'metro-varketili', 'metro-akhmetelis-teatri', 'metro-sakhelmtsipo-universiteti', 'tone', 'abanoebi',
  // Public Service Hall processes
  'iustitsiis-sakhli', 'tanamemamulis-statusi', 'tanamemamulis-statusi-minda',
  // living in Tbilisi
  'tbilisshi-vtskhovrob',
]);

/** Shared meanings whose English names a Georgian place: the id says it in general. */
const OVERRIDES: Record<string, string> = {
  'romeli-avtobusi-midis-vakeshi': 'which-bus-goes-to',
  'erti-bileti-batumamde-tu-sheidzleba': 'one-ticket-to-please',
  'sakartvelo-dzalian-momtsons': 'i-really-like-the-country',
};

const ka = loadCards('ka');

// Ids already used by the sister languages, by section and meaning, so the same meaning gets the same id.
const known = new Map<string, string>();
for (const lang of ['sv', 'no', 'da'])
  for (const { card, section } of loadCards(lang)) {
    if (typeof card.concept !== 'string') continue;
    for (const key of [slug(String(card.en)), mainMeaning(String(card.en), section === 'words')]) {
      const k = `${section}|${key}`;
      if (!known.has(k)) known.set(k, card.concept);
    }
  }

const used = new Map<string, string>(); // concept → Georgian card id
for (const { card } of ka) if (typeof card.concept === 'string') used.set(card.concept, String(card.id));

function newConcept(card: Raw, section: string): string {
  const id = String(card.id);
  const en = String(card.en);
  // "I don't speak Georgian" is the same need in every language.
  const general = (s: string) => (LOCAL_GEORGIA.has(id) ? s : s.replace(/\bgeorgian\b/g, 'the-language'));
  const candidates: string[] = [];
  if (OVERRIDES[id]) candidates.push(OVERRIDES[id]);
  else if (/^\d+$/.test(en.trim())) candidates.push(`n${en.trim()}`);
  else if (card.type === 'verb') candidates.push(id.replace(/^v-/, 'to-'));
  else {
    for (const key of [slug(en), mainMeaning(en, section === 'words')]) {
      const k = known.get(`${section}|${general(key)}`);
      if (k) candidates.push(k);
    }
    candidates.push(general(mainMeaning(en, section === 'words')), general(slug(en)));
  }
  for (const c of candidates) if (c && !used.has(c)) return c;
  const base = candidates[candidates.length - 1] || id;
  for (const suffix of [section === 'phrases' ? '-phrase' : `-${(card.categories as string[])[0]}`, '-2', '-3', '-4']) {
    if (!used.has(base + suffix)) return base + suffix;
  }
  throw new Error(`No free concept id for ${id}`);
}

// 1. Give the Georgian cards their concept ids (only with --write; otherwise just preview them).
const added: string[] = [];
const touched = new Set<string>();
for (const lc of ka) {
  if (typeof lc.card.concept === 'string') continue;
  const concept = newConcept(lc.card, lc.section);
  used.set(concept, String(lc.card.id));
  // Keep the usual key order: "concept" right after "id".
  const entries = Object.entries(lc.card);
  for (const k of Object.keys(lc.card)) delete lc.card[k];
  for (const [k, v] of entries) {
    lc.card[k] = v;
    if (k === 'id') lc.card.concept = concept;
  }
  added.push(`${lc.card.id} → ${concept}`);
  touched.add(lc.file);
}
if (added.length && !WRITE) {
  console.log(`${added.length} Georgian cards have no concept yet. Preview (first 20):`);
  for (const a of added.slice(0, 20)) console.log('  ' + a);
  console.log('Run with --write to save them in the Georgian files.');
}
if (WRITE && touched.size) {
  // Rewrite each touched file from the cards just loaded (same formatting as the data files).
  for (const file of touched) {
    const cards = JSON.parse(readFileSync(file, 'utf8')) as Raw[];
    const byId = new Map(ka.filter((x) => x.file === file).map((x) => [x.card.id, x.card]));
    writeFileSync(file, JSON.stringify(cards.map((c) => byId.get(c.id) ?? c), null, 2) + '\n');
  }
  console.log(`Added concept ids to ${added.length} Georgian cards in ${touched.size} files.`);
}

// 2. Export the list.
const concepts: Concept[] = ka.map(({ card, section }) => {
  const cats = card.categories as string[];
  const c: Concept = {
    id: String(card.concept),
    type: conceptType(card, section),
    en: String(card.en),
    ru: String(card.ru),
    category: cats[0],
    categories: cats,
    ka: String(card.id),
  };
  if (card.heard) c.heard = true;
  if (LOCAL_GEORGIA.has(String(card.id))) c.local = 'georgia';
  return c;
});
const missingLocal = [...LOCAL_GEORGIA].filter((id) => !ka.some((x) => x.card.id === id));
if (missingLocal.length) console.log(`⚠ Not found in the Georgian cards (check LOCAL_GEORGIA): ${missingLocal.join(', ')}`);
if (WRITE || !added.length) {
  const out: ConceptFile = {
    about: 'Shared concepts from Georgian, the reference language. Made by `npm run concepts`; do not edit by hand. ' +
      'local: "georgia" marks items that only make sense in Georgia. See docs/TASK-fill-all-languages.md §2.',
    source: 'ka',
    count: concepts.length,
    concepts,
  };
  writeFileSync(CONCEPTS_FILE, JSON.stringify(out, null, 2) + '\n');
  const local = concepts.filter((c) => c.local).length;
  console.log(`✅ data/concepts.json: ${concepts.length} concepts (${concepts.length - local} shared, ${local} only in Georgia).`);
}
