// The list of cards not yet checked by a native speaker, as plain text to copy and send.
import type { Card } from './types';
import { parseRich } from './rich';
import { resolveWord } from './variants';

/** A note as plain text, keeping each word's reading and meaning: "мост (most · bridge)". */
export function noteText(source: string): string {
  return parseRich(source)
    .map((p) => (p.kind === 'mention' ? `${p.text} (${[p.reading, p.meaning].filter(Boolean).join(' · ')})` : p.text))
    .join('');
}

/** One card as one or more lines of text. Spanish: one line per variant (variants that say it the same way share a line). */
export function cardLines(card: Card, variants: { code: string; name: string }[] = []): string[] {
  const lines: string[] = [];
  switch (card.kind) {
    case 'word': {
      const codes = card.variants || card.onlyIn ? (card.onlyIn ?? variants.map((v) => v.code)) : [];
      if (!codes.length) lines.push(`${card.text} [${card.soundRu}] = ${card.en} / ${card.ru}`);
      else {
        lines.push(`${card.en} / ${card.ru}`);
        const same = new Map<string, string[]>();
        for (const v of codes) {
          const w = resolveWord(card, v);
          const key = `${w.text} [${w.soundRu}]`;
          same.set(key, [...(same.get(key) ?? []), variants.find((x) => x.code === v)?.name ?? v]);
        }
        for (const [key, names] of same) lines.push(`   ${names.join(', ')}: ${key}`);
      }
      break;
    }
    case 'letter':
      lines.push(`${card.letter} (${card.name}) [${card.soundRu}]`);
      break;
    case 'reading':
      lines.push(`${card.title}: ${card.examples.map((e) => `${e.text} [${e.soundRu}]`).join(', ')}`);
      break;
    case 'english':
      lines.push(`${card.text} (${card.pos}) = ${card.definition} / ${card.ru}`);
      break;
  }
  if (card.doubt) lines.push(`   ⚠ ${noteText(card.doubt)}`);
  return lines;
}

export interface ReviewGroup { title: string; cards: Card[] }

/** The whole list: a heading per group, then one card after another. */
export function reviewText(heading: string, groups: ReviewGroup[], variants: { code: string; name: string }[] = []): string {
  const out = [heading, ''];
  for (const g of groups) {
    if (!g.cards.length) continue;
    out.push(`== ${g.title} (${g.cards.length}) ==`);
    for (const c of g.cards) out.push(...cardLines(c, variants));
    out.push('');
  }
  return out.join('\n').trimEnd() + '\n';
}

/** The 🚩 reported audio as plain text, to send for fixing: one file per line. */
export function reportText(heading: string, reports: { file: string; text: string; cardId: string; date: string }[]): string {
  return [heading, '', ...reports.map((r) => `${r.file} · “${r.text}” (card ${r.cardId}, ${r.date})`)].join('\n') + '\n';
}
