import { describe, expect, it } from 'vitest';
import { COMIC_CHAPTERS, COMIC_LINES, comicImage, comicKnown, comicOptions, comicQuiz, freshComics, linesOf, markComic, nextChapter, PANEL_SHAPES, PANELS, readChapters } from './thaiComics';
import { THAI_AUDIO } from './thai';

describe('Thai comics', () => {
  it('has four sentences on every page, each a whole phrase', () => {
    for (const c of COMIC_CHAPTERS) {
      expect(c.pages.length).toBe(4);
      for (const p of c.pages) {
        expect(p.lines.length).toBe(PANELS.length);
        expect(PANEL_SHAPES.length).toBe(PANELS.length);
        for (const l of p.lines) {
          expect(l.he && l.tr && l.th).toBeTruthy();
          expect(/[\u0E00-\u0E7F]/.test(l.th)).toBe(true);
          expect(/[\u0E00-\u0E7F]/.test(l.he + l.tr)).toBe(false);
          expect(l.tr.split(' ').filter((w) => w !== 'khráp').length).toBeGreaterThanOrEqual(2);
          // The breakdown spells out the sentence word by word.
          expect(l.words.map((w) => w.tr).join(' ')).toBe(l.tr);
          expect(l.th.endsWith('ครับ')).toBe(!l.heard);
        }
      }
    }
  });
  it('repeats no sentence and records every one', () => {
    expect(new Set(COMIC_LINES.map((l) => l.th)).size).toBe(COMIC_LINES.length);
    const recorded = new Set(THAI_AUDIO.map((a) => a.th));
    for (const l of COMIC_LINES) expect(recorded.has(l.th)).toBe(true);
  });
  it('has both drawings of every page', async () => {
    // @ts-expect-error node is there when the tests run, and the app itself never uses it
    const { existsSync } = await import('node:fs');
    for (const c of COMIC_CHAPTERS) c.pages.forEach((_, i) => { expect(existsSync(`public/${comicImage(c.id, i)}`)).toBe(true); expect(existsSync(`public/${comicImage(c.id, i, true)}`)).toBe(true); });
  });
  it('asks first what was missed, and offers three different sentences', () => {
    const lines = linesOf([COMIC_CHAPTERS[0]]);
    let cs = freshComics();
    for (const l of lines) cs = markComic(cs, l.id, l.id !== 'ch01.3.1', 5);
    expect(comicKnown(cs, lines)).toBe(15);
    expect(comicQuiz(cs, lines, 4).some((l) => l.id === 'ch01.3.1')).toBe(true);
    const opts = comicOptions(lines[0], lines);
    expect(new Set(opts.map((o) => o.id)).size).toBe(3);
    expect(opts.some((o) => o.id === 'ch01.1.1')).toBe(true);
  });
  it('opens the chapters in order', () => {
    expect(nextChapter(freshComics())?.id).toBe('ch01');
    const cs = { ...freshComics(), read: { ch01: 3 } };
    expect(readChapters(cs).map((c) => c.id)).toEqual(['ch01']);
    expect(nextChapter(cs)?.id).toBe('ch02');
  });
});
