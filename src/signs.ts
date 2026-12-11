// Special signs in the readings (Danish ð and ˀ, Spanish θ, Georgian ' …): each language explains its
// own in config.readingSigns, and a card shows a key for the ones its readings use.

/** The language's special signs that appear in these texts, in the config's order. */
export function signsIn(texts: string[], signs: Record<string, string> | undefined): string[] {
  if (!signs) return [];
  const all = texts.join(' ');
  return Object.keys(signs).filter((s) => all.includes(s));
}
