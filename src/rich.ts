// Notes (context, rule, notes, doubt, exceptions) are written in Russian. Every word in the language
// being learned is written inside them as a "mention", so the app can show how to read it and what it means:
//
//   {{გაგიმარჯოს|га-ги-мар-джо́с|победы тебе}}   word | reading | meaning
//   {{ღ|гх}}                                     letter or sound | reading (no meaning needed)
//   {{en:th}}                                    a bit of English, shown as it is
//
// The reading follows the card's soundRu convention. `npm run check-data` refuses notes with
// unmarked foreign words, and words (more than 3 letters) without a meaning.

export type RichPart =
  | { kind: 'text'; text: string }
  | { kind: 'mention'; text: string; reading: string; meaning?: string }
  | { kind: 'english'; text: string };

const MARK = /\{\{([^{}]*)\}\}/g;

export function parseRich(source: string): RichPart[] {
  const parts: RichPart[] = [];
  let last = 0;
  for (const m of source.matchAll(MARK)) {
    if (m.index > last) parts.push({ kind: 'text', text: source.slice(last, m.index) });
    const body = m[1];
    if (body.startsWith('en:')) {
      parts.push({ kind: 'english', text: body.slice(3) });
    } else {
      const [text = '', reading = '', meaning] = body.split('|').map((s) => s.trim());
      parts.push({ kind: 'mention', text, reading, meaning: meaning || undefined });
    }
    last = m.index + m[0].length;
  }
  if (last < source.length) parts.push({ kind: 'text', text: source.slice(last) });
  return parts;
}

/** The note as plain text, e.g. for a screen reader label or a search. */
export function plainRich(source: string): string {
  return parseRich(source).map((p) => p.text).join('');
}
