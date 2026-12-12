// 🙋 About me as one readable document: every word, phrase and 📜 story of a language, sub-deck by
// sub-deck, with readings and meanings (plan §19). Made from the data files, so run it again after
// the cards change.
//
//   npm run about-me-doc -- --lang ka      writes docs/about-me/ka.md
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

type Raw = Record<string, any>;
const ROOT = join(import.meta.dirname, '..');
const args = process.argv.slice(2);
const LANG = args[args.indexOf('--lang') + 1];
if (!args.includes('--lang') || !LANG) {
  console.error('Usage: npm run about-me-doc -- --lang <code>');
  process.exit(1);
}

const config = JSON.parse(readFileSync(join(ROOT, 'data', LANG, 'config.json'), 'utf8'));
const LEVELS: Record<number, string> = { 1: 'Level 1 · In one sentence', 2: 'Level 2 · A bit more', 3: 'Level 3 · The full story' };
// The usual note on every Georgian card; the document lists only the other doubts.
const STANDARD_DOUBT = 'Ударение в грузинском слабое; в подсказках оно поставлено на первый слог — проверить.';

/** {{word|reading|meaning}} → word (reading, meaning), so notes read as plain text. */
const plain = (t = '') => t.replace(/\{\{([^|}]+)\|([^|}]*)(?:\|([^}]*))?\}\}/g, (_, w, r, m) => `${w} (${r}${m ? `, ${m}` : ''})`);
const cell = (t = '') => String(t).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const extraDoubt = (c: Raw) => plain(String(c.doubt ?? '').replace(STANDARD_DOUBT, '').trim());

function load(section: string): Raw[] {
  const dir = join(ROOT, 'data', LANG, section);
  return readdirSync(dir).filter((f) => f.endsWith('.json')).sort().flatMap((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as Raw[]);
}

const sections = (config.sections as Raw[]).filter((s) => (s.categories ?? []).some((c: Raw) => c.id === 'about-me'));
if (!sections.length) {
  console.error(`${LANG} has no About me category yet.`);
  process.exit(1);
}

const out: string[] = [];
const total = { words: 0, phrases: 0, stories: 0 };
out.push(`# 🙋 About me: ${config.flag} ${config.name}`, '');
out.push('Made from the app\'s data files by `npm run about-me-doc -- --lang ' + LANG + '`. Don\'t edit this file: change the cards and run the command again.', '');
out.push('All cards are "not yet checked by a native speaker". ⚠ marks a card with its own question for the checker.', '');

const about = (sections[0].categories as Raw[]).find((c) => c.id === 'about-me')!;
for (const sub of about.subdecks as Raw[]) {
  out.push(`## ${sub.icon} ${sub.name}`, '');
  for (const section of sections) {
    const cards = load(section.id).filter((c) => (c.categories ?? []).includes(sub.id));
    if (!cards.length) continue;
    const level = (c: Raw) => c.level ?? 1;
    cards.sort((a, b) => level(a) - level(b));
    if (section.id === 'words') {
      out.push(`### Words (${cards.length})`, '');
      out.push('| Word | Reading | English | Russian | Note |', '|---|---|---|---|---|');
      for (const c of cards) {
        const d = extraDoubt(c);
        out.push(`| ${cell(c.text)} | ${cell(c.soundRu)} | ${cell(c.en)} | ${cell(c.ru)} | ${d ? `⚠ ${cell(d)}` : ''} |`);
        total.words++;
      }
      out.push('');
      continue;
    }
    for (const lvl of [1, 2]) {
      const list = cards.filter((c) => c.type !== 'story' && level(c) === lvl);
      if (!list.length) continue;
      out.push(`### Phrases: ${LEVELS[lvl]} (${list.length})`, '');
      out.push('| Phrase | Reading | English | Russian | Note |', '|---|---|---|---|---|');
      for (const c of list) {
        const d = extraDoubt(c);
        out.push(`| ${cell(c.text)} | ${cell(c.soundRu)} | ${cell(c.en)} | ${cell(c.ru)} | ${d ? `⚠ ${cell(d)}` : ''} |`);
        total.phrases++;
      }
      out.push('');
    }
    for (const c of cards.filter((x) => x.type === 'story')) {
      out.push(`### 📜 ${c.en} · ${c.ru}`, '');
      for (const [i, s] of (c.sentences as Raw[]).entries()) {
        out.push(`${i + 1}. **${s.text}**  `, `   ${s.soundRu}  `, `   ${s.en}  `, `   ${s.ru}`, '');
      }
      const d = extraDoubt(c);
      if (d) out.push(`⚠ ${d}`, '');
      total.stories++;
    }
  }
}

out.splice(2, 0, `${total.words} words · ${total.phrases} phrases · ${total.stories} stories (a card in two sub-decks is listed in both)`, '');
mkdirSync(join(ROOT, 'docs', 'about-me'), { recursive: true });
const file = join('docs', 'about-me', `${LANG}.md`);
writeFileSync(join(ROOT, file), out.join('\n') + '\n');
console.log(`${file}: ${total.words} words, ${total.phrases} phrases, ${total.stories} stories`);
