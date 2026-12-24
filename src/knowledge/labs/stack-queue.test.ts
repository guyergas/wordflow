import { expect, it } from 'vitest';
import { done, EMPTY, pop, push } from './stack-queue';

it('the stack lets out the last in, the queue the first in', () => {
  let s = push(push(push(EMPTY)));
  expect(s.stack).toEqual(['נועה', 'תמר', 'שירה']);
  expect(done(s)).toBe(false);
  s = pop(s);
  expect(s.outStack).toEqual(['שירה']);
  expect(s.outQueue).toEqual(['נועה']);
  s = pop(pop(s));
  expect(s.outStack).toEqual(['שירה', 'תמר', 'נועה']);
  expect(s.outQueue).toEqual(['נועה', 'תמר', 'שירה']);
  expect(done(s)).toBe(true);
});
it('popping an empty pair and pushing past the last name change nothing', () => {
  expect(pop(EMPTY)).toBe(EMPTY);
  let s = EMPTY;
  for (let i = 0; i < 7; i++) s = push(s);
  expect(s.queue).toHaveLength(5);
  expect(push(s)).toBe(s);
});
