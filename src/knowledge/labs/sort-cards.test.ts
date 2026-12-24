import { expect, it } from 'vitest';
import { bubbleSort, deal, isSorted, outOfOrder, SIZE, swap } from './sort-cards';

it('swaps only neighbours inside the row', () => {
  expect(swap([5, 2, 4, 1], 0)).toEqual([2, 5, 4, 1]);
  const row = [5, 2, 4, 1];
  expect(swap(row, 3)).toBe(row);
  expect(swap(row, -1)).toBe(row);
});
it('bubble sort of the lesson example: 5 swaps in 4 passes', () => {
  expect(bubbleSort([5, 2, 4, 1])).toEqual({ row: [1, 2, 4, 5], swaps: 5, passes: 4 });
  expect(bubbleSort([1, 2, 3]).passes).toBe(1);
  expect(bubbleSort([4, 3, 2, 1]).swaps).toBe(6);
});
it('bubble sort swaps exactly the pairs out of order', () => {
  for (let k = 0; k < 50; k++) {
    const d = deal();
    expect(d).toHaveLength(SIZE);
    expect(isSorted(d)).toBe(false);
    const r = bubbleSort(d);
    expect(isSorted(r.row)).toBe(true);
    expect(r.swaps).toBe(outOfOrder(d));
  }
});
