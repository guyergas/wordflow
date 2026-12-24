import { expect, it } from 'vitest';
import { canMove, isSolved, minMoves, move, solve, tower } from './hanoi';

it('starts with the whole tower on peg A, largest at the bottom', () => {
  expect(tower(3)).toEqual([[3, 2, 1], [], []]);
});
it('refuses a larger disk on a smaller one, and a move from an empty peg', () => {
  const p = [[3, 2], [1], []];
  expect(canMove(p, 0, 1)).toBe(false);
  expect(move(p, 0, 1)).toBe(null);
  expect(canMove(p, 2, 0)).toBe(false);
  expect(canMove(p, 0, 0)).toBe(false);
  expect(move(p, 1, 0)).toEqual([[3, 2, 1], [], []]);
  expect(move(p, 0, 2)).toEqual([[3], [1], [2]]);
  expect(p).toEqual([[3, 2], [1], []]);
});
it('the minimum is doubling plus one: 2^n − 1', () => {
  expect([1, 2, 3, 4].map(minMoves)).toEqual([1, 3, 7, 15]);
  for (let n = 1; n < 8; n++) expect(minMoves(n + 1)).toBe(2 * minMoves(n) + 1);
});
it('the recursive solution of the lesson is legal, solves the tower and takes the minimum', () => {
  expect(solve(2)).toEqual([[0, 1], [0, 2], [1, 2]]);
  for (const n of [1, 2, 3, 4, 5]) {
    let p = tower(n);
    const steps = solve(n);
    expect(steps).toHaveLength(minMoves(n));
    for (const [f, t] of steps) p = move(p, f, t)!;
    expect(isSolved(p, n)).toBe(true);
  }
});
