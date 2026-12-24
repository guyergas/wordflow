import { expect, it } from 'vitest';
import { ABC, PUZZLES, shift } from './cipher';

it('shifts letters around the circle, with final letters as their regular forms', () => {
  expect(ABC).toHaveLength(22);
  expect(shift('שלום', 1)).toBe('תמזן');
  expect(shift('ששך', 2)).toBe('אאם');
  expect(shift('אבא', 3)).toBe('דהד');
  expect(shift('ת', 1)).toBe('א');
  expect(shift('a 1!', 5)).toBe('a 1!');
});
it('the same key back reads the message, and only the right key does', () => {
  for (const { text, key } of PUZZLES) {
    const secret = shift(text, key);
    expect(secret).not.toBe(text);
    expect(shift(secret, -key)).toBe(text);
    for (let k = 0; k < 22; k++) if (k !== key) expect(shift(secret, -k)).not.toBe(text);
  }
});
