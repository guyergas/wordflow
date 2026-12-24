// Builds the comic pages as SVG: npx vite-node scripts/comics/build.ts <out dir> [chapter]. render.cjs turns them into WebP.
// The sentences come from src/thaiComics.ts and the drawings from scripts/comics/art/<chapter>.mjs.
import fs from 'node:fs';
import { COMIC_CHAPTERS, ComicLine } from '../../src/thaiComics';
// @ts-expect-error plain JavaScript modules
import { bubble, page, R } from './lib.mjs';

const [out, only] = process.argv.slice(2);
// Where a bubble may sit for each panel of the page: [left, right, top], and the type sizes.
const ZONES = [{ x0: 20, x1: 1060, y: 14, hs: 44, ts: 30, px: 0, py: 0 }, { x0: 22, x1: 546, y: 600, hs: 38, ts: 28, px: 0, py: 578 }, { x0: 624, x1: 1060, y: 600, hs: 38, ts: 28, px: 479, py: 578 }, { x0: 20, x1: 1060, y: 1652, hs: 44, ts: 30, px: 0, py: 1638 }];

function wrap(words: string[], widths: number[], max: number): number[][] {
  const lines: number[][] = [[]]; let w = 0;
  words.forEach((_, i) => { if (w + widths[i] > max && lines[lines.length - 1].length) { lines.push([]); w = 0; } lines[lines.length - 1].push(i); w += widths[i]; });
  return lines;
}
function bubbleFor(line: ComicLine, at: [number, number], k: number): string {
  const z = ZONES[k], max = z.x1 - z.x0 - 120;
  const he = line.he.split(' '), heW = he.map((t) => (t.length + 1) * z.hs * 0.56);
  const tr = line.words.map((w) => w.tr), trW = tr.map((t) => (t.length + 1) * z.ts * 0.6);
  const heLines = wrap(he, heW, max).map((idx) => idx.map((i) => he[i]).join(' '));
  const trIdx = wrap(tr, trW, max);
  const trLines = trIdx.map((idx) => idx.map((i) => (line.words[i].key ? R(tr[i]) : tr[i])).join(' '));
  const width = (idx: number[], ws: number[]) => idx.reduce((s, i) => s + ws[i], 0);
  const need = Math.max(...wrap(he, heW, max).map((idx) => width(idx, heW)), ...trIdx.map((idx) => width(idx, trW)));
  const w = Math.min(z.x1 - z.x0, Math.max(300, need + 120));
  const tx = z.px + at[0], ty = z.py + at[1] - 30;
  const x = Math.max(z.x0, Math.min(z.x1 - w, tx - w / 2));
  const tail = Math.max(x + 50, Math.min(x + w - 50, tx));
  return `<g>${bubble(x, z.y, w, tail, ty, heLines, trLines, z.hs, z.ts)}</g>`;
}

for (const ch of COMIC_CHAPTERS) {
  if (only && ch.id !== only) continue;
  if (!fs.existsSync(new URL(`./art/${ch.id}.mjs`, import.meta.url))) continue;
  const art = (await import(`./art/${ch.id}.mjs`)).default as { art: (w: number, h: number) => string; at: [number, number] }[][];
  ch.pages.forEach((pg, p) => {
    const panels = art[p].map((a) => a.art);
    const text = pg.lines.map((l, k) => bubbleFor(l, art[p][k].at, k)).join('');
    fs.writeFileSync(`${out}/${ch.id}-p${p + 1}.svg`, page({ layout: 'four', panels, text }));
    fs.writeFileSync(`${out}/${ch.id}-p${p + 1}-art.svg`, page({ layout: 'four', panels }));
  });
  console.log(ch.id, 'built');
}
