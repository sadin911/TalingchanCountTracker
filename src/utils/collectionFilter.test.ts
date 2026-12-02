import { describe, it, expect } from 'vitest';
import { filterByOwnership, isOwned } from './collectionFilter.ts';

const cards = [{ id: 'A' }, { id: 'B' }, { id: 'C' }, { id: 'D' }];
const owned = {
  A: { normal: 1, foil: 0, secret: 0 },
  B: { normal: 0, foil: 0, secret: 2 },
  C: { normal: 0, foil: 0, secret: 0 },
};

describe('filterByOwnership', () => {
  it('returns every card for "all"', () => {
    expect(filterByOwnership(cards, owned, 'all')).toEqual(cards);
  });

  it('keeps cards with any finish > 0 for "owned"', () => {
    expect(filterByOwnership(cards, owned, 'owned').map((c) => c.id)).toEqual(['A', 'B']);
  });

  it('keeps zero-count and untracked cards for "missing"', () => {
    expect(filterByOwnership(cards, owned, 'missing').map((c) => c.id)).toEqual(['C', 'D']);
  });

  it('isOwned handles undefined', () => {
    expect(isOwned(undefined)).toBe(false);
  });
});
