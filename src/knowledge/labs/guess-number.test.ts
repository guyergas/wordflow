import { expect, it } from 'vitest';
import { guess, halving, middle, newGame } from './guess-number';

it('each answer shrinks the range to the side of the secret', () => {
  let g = newGame(37);
  expect(middle(g)).toBe(50);
  g = guess(g, 50);
  expect([g.low, g.high]).toEqual([1, 49]);
  g = guess(g, 25);
  expect([g.low, g.high]).toEqual([26, 49]);
  g = guess(g, 37);
  expect(g.won).toBe(true);
  expect(g.guesses).toEqual([50, 25, 37]);
  expect(guess(g, 10)).toBe(g);
});
it('guesses out of range change nothing', () => {
  const g = newGame(5);
  expect(guess(g, 0)).toBe(g);
  expect(guess(g, 101)).toBe(g);
});
it('guessing the middle always wins in 7 at most', () => {
  expect(halving(37)).toEqual([50, 25, 37]);
  const counts = Array.from({ length: 100 }, (_, i) => halving(i + 1).length);
  expect(Math.max(...counts)).toBe(7);
});
