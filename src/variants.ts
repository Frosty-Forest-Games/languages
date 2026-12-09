// Regional variants (Spanish now; later Portuguese, Dutch, Armenian): one card = one concept, with
// per-variant text and pronunciation, set up in the language's config. For languages without variants
// these helpers just return the card's own fields.
import type { ReadingExample, WordCard, WordFields } from './types';
import type { VariantChoice } from './storage';

export interface ResolvedWord extends WordFields {
  audio?: string;
  variant?: string;
}

/** The variants a card exists in (undefined = all). */
export function cardVariants(card: WordCard): string[] | undefined {
  return card.onlyIn;
}

/** A variant-only card is hidden when none of its variants are selected. */
export function isVisible(card: WordCard, choice: VariantChoice | null): boolean {
  if (!choice || !card.onlyIn) return true;
  return card.onlyIn.some((v) => choice.show.includes(v));
}

/** The variant shown big on this card: the main variant, or the first selected one the card exists in. */
export function mainVariantFor(card: WordCard, choice: VariantChoice | null): string | undefined {
  if (!choice) return undefined;
  if (!card.onlyIn || card.onlyIn.includes(choice.main)) return choice.main;
  return choice.show.find((v) => card.onlyIn!.includes(v)) ?? card.onlyIn[0];
}

/** The selected variants this card has, main first. */
export function shownVariantsFor(card: WordCard, choice: VariantChoice | null): string[] {
  if (!choice) return [];
  const main = mainVariantFor(card, choice)!;
  const rest = choice.show.filter((v) => v !== main && (!card.onlyIn || card.onlyIn.includes(v)));
  return [main, ...rest];
}

/** The card's fields for one variant: the variant's own fields, falling back to the shared ones. */
export function resolveWord(card: WordCard, variant?: string): ResolvedWord {
  const own = (variant && card.variants?.[variant]) || {};
  const audio = typeof card.audio === 'string' ? card.audio : variant ? card.audio?.[variant] : undefined;
  return {
    text: own.text ?? card.text ?? '',
    gender: own.gender ?? card.gender,
    en: own.en ?? card.en ?? '',
    ru: own.ru ?? card.ru ?? '',
    ipa: own.ipa ?? card.ipa ?? '',
    soundEn: own.soundEn ?? card.soundEn ?? '',
    soundRu: own.soundRu ?? card.soundRu ?? '',
    context: card.context,
    notes: own.notes,
    example: own.example ?? card.example,
    breakdown: own.breakdown ?? card.breakdown,
    audio,
    variant,
  };
}

export function sameWord(a: ResolvedWord, b: ResolvedWord): boolean {
  return a.text === b.text && a.ipa === b.ipa && a.soundEn === b.soundEn && a.soundRu === b.soundRu && !a.notes && !b.notes;
}

export function resolveExample(ex: ReadingExample, variant?: string): { ipa: string; soundRu: string; audio?: string } {
  const own = (variant && ex.variants?.[variant]) || {};
  const audio = typeof ex.audio === 'string' ? ex.audio : variant ? ex.audio?.[variant] : undefined;
  return { ipa: own.ipa ?? ex.ipa, soundRu: own.soundRu ?? ex.soundRu, audio };
}
