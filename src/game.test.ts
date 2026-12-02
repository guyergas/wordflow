// Guards for the game page. It once opened as the app's own "loading" screen: the service worker gave index.html
// for any address it had not stored exactly, and a query string after paperio.html made the address different.
import { describe, expect, it } from 'vitest';
import { gameUrl } from './game';
import page from '../public/game/paperio.html?raw';
import config from '../vite.config.ts?raw';
import gameSrc from './game.tsx?raw';

const script = page.match(/<script>([\s\S]*)<\/script>/)![1];

describe('game', () => {
  it('opens the stored page exactly: the player goes in the hash, never in a query', () => {
    const url = gameUrl('ayala', 'איילה');
    expect(url.startsWith('game/paperio.html#')).toBe(true);
    expect(url).not.toContain('?');
    expect(new URLSearchParams(url.split('#')[1]).get('name')).toBe('איילה');
  });

  it('the page reads the player from the hash', () => {
    expect(script).toContain('location.hash');
    expect(script).not.toContain('location.search');
  });

  it('the service worker never answers the game with the app', () => {
    expect(config).toMatch(/navigateFallbackDenylist:\s*\[[^\]]*game/);
  });

  it('each player has their own save, under the synced user keys', () => {
    expect(script).toContain('`wordflow.u.${WF_USER}.game.paperio`');
  });

  it('every button on the page has a handler', () => {
    const ids = [...page.matchAll(/<button id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThan(3);
    for (const id of ids) expect(script, id).toContain(`bindClick('${id}'`);
  });

  it('back to learning tells the app to close the game', () => {
    expect(script).toMatch(/bindClick\('exitGameBtn'[\s\S]{0,200}wf-game-close/);
  });

  it('a change in hearts inside the game tells the app to send it on', () => {
    expect(script).toMatch(/function changeHearts[\s\S]{0,400}wf-hearts/);
    expect(gameSrc).toContain("'wf-hearts'");
  });

  it('the rivals follow the player\'s age', () => {
    expect(new URLSearchParams(gameUrl('omer', 'עומר', false, 'tot').split('#')[1]).get('level')).toBe('tot');
    expect(script).toMatch(/const BASE_SKILL = \{ tot: [\d.]+, kid: 1, parent: [\d.]+ \}/);
  });

  it('the rivals\' level follows the player: up on a win, down a smaller step on a loss', () => {
    const up = Number(script.match(/SKILL_UP = ([\d.]+)/)![1]), down = Number(script.match(/SKILL_DOWN = ([\d.]+)/)![1]);
    expect(up).toBeGreaterThan(down);
    expect(script).toMatch(/save\.skill = Math\.max\(SKILL_MIN, Math\.min\(SKILL_MAX, save\.skill \+ \(isWin \? SKILL_UP : -SKILL_DOWN\)\)\)/);
  });

  it('the last one left wins when the countdown ends, without the 100% bonus', () => {
    expect(script).toMatch(/aliveBots === 0 && player0 && player0\.alive/);
    expect(script).toContain("finishMatch(true, 'נשארת אחרון באי עד סוף הזמן!', false)");
    expect(script).toMatch(/const winStars = full \? WIN_STARS : 0;/);
  });

  it('the game script parses', () => {
    expect(() => new Function(script)).not.toThrow();
  });
});
