// ⭐ Starred cards and 📌 My packs: the rules, kept free of storage and screens so they can be tested.
// Both store card ids only, so a card is never moved or copied (docs/00-APP-PLAN.md §14).
import type { Card } from './types';
import type { Pack } from './storage';

/** The automatic pack of starred cards. Personal pack ids never take this value. */
export const STARRED = 'starred';

/** Adds the id if it's missing, removes it if it's there. Returns the new list and whether it's now in. */
export function toggleId(ids: string[], id: string): { ids: string[]; on: boolean } {
  return ids.includes(id) ? { ids: ids.filter((x) => x !== id), on: false } : { ids: [...ids, id], on: true };
}

/** The first free automatic name: "Pack 1", "Pack 2"… */
export function nextPackName(packs: Pack[]): string {
  const taken = new Set(packs.map((p) => p.name.trim().toLowerCase()));
  for (let n = 1; ; n++) if (!taken.has(`pack ${n}`)) return `Pack ${n}`;
}

let counter = 0;
function newPackId(now: Date): string {
  return `p${now.getTime().toString(36)}${(counter++).toString(36)}`;
}

/** A new pack (an empty name gets "Pack N"), optionally with a first card. */
export function createPack(packs: Pack[], name: string, cardId?: string, now = new Date()): { packs: Pack[]; pack: Pack } {
  const pack: Pack = { id: newPackId(now), name: name.trim() || nextPackName(packs), cardIds: cardId ? [cardId] : [], createdAt: now.toISOString() };
  return { packs: [...packs, pack], pack };
}

/** Puts the card in the pack, or takes it out. */
export function togglePackCard(packs: Pack[], packId: string, cardId: string): Pack[] {
  return packs.map((p) => (p.id === packId ? { ...p, cardIds: toggleId(p.cardIds, cardId).ids } : p));
}

export function removeFromPack(packs: Pack[], packId: string, cardId: string): Pack[] {
  return packs.map((p) => (p.id === packId ? { ...p, cardIds: p.cardIds.filter((x) => x !== cardId) } : p));
}

/** Renames a pack; an empty name keeps the old one. */
export function renamePack(packs: Pack[], packId: string, name: string): Pack[] {
  const n = name.trim();
  return n ? packs.map((p) => (p.id === packId ? { ...p, name: n } : p)) : packs;
}

/** Deletes the pack only: its cards stay where they are, with their stars and archive state. */
export function deletePack(packs: Pack[], packId: string): Pack[] {
  return packs.filter((p) => p.id !== packId);
}

/** True when the card is in at least one pack. */
export function inAnyPack(packs: Pack[], cardId: string): boolean {
  return packs.some((p) => p.cardIds.includes(cardId));
}

/** The cards behind a list of ids, in that order. Ids that no longer exist are skipped and returned in `missing`. */
export function resolveIds(byId: Map<string, Card>, ids: string[]): { cards: Card[]; missing: string[] } {
  const cards: Card[] = [];
  const missing: string[] = [];
  for (const id of ids) {
    const c = byId.get(id);
    if (c) cards.push(c);
    else missing.push(id);
  }
  return { cards, missing };
}
