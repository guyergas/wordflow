import { describe, expect, it, vi } from 'vitest';
import { canHear, cantHear, onHearing } from './platform';

describe("I can't hear", () => {
  it('turns listening off for the rest of the app session and tells the screen', () => {
    const f = vi.fn();
    const off = onHearing(f);
    cantHear();
    expect(canHear()).toBe(false);
    expect(f).toHaveBeenCalledTimes(1);
    off();
  });
});
