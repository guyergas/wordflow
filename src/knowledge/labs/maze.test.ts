import { expect, it } from 'vitest';
import { begin, EXIT, isWall, neighbours, path, run, START, step } from './maze';

it('a neighbour is an open cell next to it, never a wall', () => {
  expect(neighbours(START).length).toBeGreaterThan(0);
  for (const n of neighbours(START)) expect(isWall(n)).toBe(false);
});
it('a stack takes out the last cell added, a queue the first', () => {
  const s1 = step(begin('stack'));
  const q1 = step(begin('queue'));
  expect(s1.todo).toEqual(q1.todo);
  expect(step(s1).done[1]).toBe(s1.todo[s1.todo.length - 1]);
  expect(step(q1).done[1]).toBe(q1.todo[0]);
});
it('both find the exit; the queue finds the way with the fewest steps, the stack here a longer one', () => {
  const deep = run('stack'), wide = run('queue');
  expect(deep.found && wide.found).toBe(true);
  for (const s of [deep, wide]) {
    const w = path(s);
    expect(w[0]).toBe(START);
    expect(w[w.length - 1]).toBe(EXIT);
    for (let i = 1; i < w.length; i++) expect(neighbours(w[i - 1])).toContain(w[i]);
  }
  expect(path(wide).length - 1).toBe(16);
  expect(path(deep).length - 1).toBeGreaterThan(path(wide).length - 1);
});
it('no cell is added twice, and a finished search does not move', () => {
  const s = run('queue');
  expect(new Set(s.seen).size).toBe(s.seen.length);
  expect(step(s)).toBe(s);
});
