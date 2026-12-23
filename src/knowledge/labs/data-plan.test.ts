import { expect, it } from 'vitest';
import { perDay, runsOutOn } from './data-plan';

it('two hours of short videos a day use up the package in a month, and three use it up early', () => {
  expect(perDay({ music: 0, shorts: 2, film: 0 }, false) * 30).toBeCloseTo(50.4);
  expect(runsOutOn(perDay({ music: 0, shorts: 2, film: 0 }, false))).toBeNull();
  expect(runsOutOn(perDay({ music: 0, shorts: 3, film: 0 }, false))).toBe(20);
  expect(runsOutOn(perDay({ music: 0, shorts: 0, film: 5 }, false))).toBe(4);
});
it('video on Wi-Fi is not counted, and nothing at all lasts forever', () => {
  expect(perDay({ music: 1, shorts: 5, film: 5 }, true)).toBeCloseTo(0.04);
  expect(runsOutOn(perDay({ music: 0, shorts: 0, film: 0 }, false))).toBeNull();
});
