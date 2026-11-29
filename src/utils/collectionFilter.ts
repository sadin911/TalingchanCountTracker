import type { CardFinishesCount } from '../types/collection.ts';

export type OwnedFilter = 'all' | 'owned' | 'missing';

export function isOwned(counts: CardFinishesCount | undefined): boolean {
  if (!counts) return false;
  return (counts.normal || 0) + (counts.foil || 0) + (counts.secret || 0) > 0;
}

export function filterByOwnership<T extends { id: string }>(
  cards: T[],
  owned: Record<string, CardFinishesCount>,
  filter: OwnedFilter
): T[] {
  if (filter === 'all') return cards;
  const wantOwned = filter === 'owned';
  return cards.filter((c) => isOwned(owned[c.id]) === wantOwned);
}
