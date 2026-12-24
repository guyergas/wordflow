import { expect, it } from 'vitest';
import { deal, isDone, mergeRows, ROW, smallerSide, take } from './merge';

it('merges the lesson example, comparing only while both rows have cards', () => {
  expect(mergeRows([2, 5, 8], [3, 4, 9])).toEqual({ merged: [2, 3, 4, 5, 8, 9], comparisons: 5 });
  expect(mergeRows([1, 2, 3], [7, 8, 9])).toEqual({ merged: [1, 2, 3, 7, 8, 9], comparisons: 3 });
  expect(mergeRows([], [4])).toEqual({ merged: [4], comparisons: 0 });
});
it('the smaller front card is the one to take; an empty row gives way', () => {
  expect(smallerSide({ a: [2, 5], b: [3] })).toBe('a');
  expect(smallerSide({ a: [6], b: [3] })).toBe('b');
  expect(smallerSide({ a: [], b: [3] })).toBe('b');
  expect(smallerSide({ a: [1], b: [] })).toBe('a');
  expect(smallerSide({ a: [], b: [] })).toBe(null);
});
it('a wrong pick only counts a mistake, a right one moves the card', () => {
  const m = { a: [2, 5], b: [3], merged: [], mistakes: 0 };
  expect(take(m, 'b')).toEqual({ ...m, mistakes: 1 });
  expect(take(m, 'a')).toEqual({ a: [5], b: [3], merged: [2], mistakes: 0 });
});
it('always taking the smaller side merges a dealt game into one sorted row', () => {
  for (let k = 0; k < 50; k++) {
    let m = deal();
    expect(m.a).toHaveLength(ROW);
    expect(m.b).toHaveLength(ROW);
    const expected = mergeRows(m.a, m.b).merged;
    while (!isDone(m)) m = take(m, smallerSide(m)!);
    expect(m.merged).toEqual(expected);
    expect(m.merged).toEqual([...expected].sort((p, q) => p - q));
    expect(m.mistakes).toBe(0);
  }
});
