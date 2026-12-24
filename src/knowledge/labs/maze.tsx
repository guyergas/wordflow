// Leaving a maze: a grid explored one step at a time, deep with a stack (pop()) or wide with a queue (pop(0)), as in
// the lesson's code. Cells already checked, cells waiting in the stack or queue, and the way found are coloured.
import { useState } from 'react';

// '#' a wall, 'S' the start, 'E' the exit. A short way goes down, and a long winding way starts to the right.
export const GRID = [
  'S.......#',
  '.######.#',
  '.#....#.#',
  '.#.##.#.#',
  '.#..#...#',
  '.##.#####',
  '....#...E',
  '.##...#..',
];
export const ROWS = GRID.length;
export const COLS = GRID[0].length;
const find = (ch: string) => { const r = GRID.findIndex((row) => row.includes(ch)); return r * COLS + GRID[r].indexOf(ch); };
export const START = find('S');
export const EXIT = find('E');
export const isWall = (c: number) => GRID[Math.floor(c / COLS)][c % COLS] === '#';

/** The open cells next to a cell, in the order they are added: up, left, down, right. */
export const neighbours = (c: number): number[] => {
  const r = Math.floor(c / COLS), k = c % COLS;
  const out: number[] = [];
  if (r > 0) out.push(c - COLS);
  if (k > 0) out.push(c - 1);
  if (r < ROWS - 1) out.push(c + COLS);
  if (k < COLS - 1) out.push(c + 1);
  return out.filter((n) => !isWall(n));
};

export type Mode = 'stack' | 'queue';
export interface Search { mode: Mode; todo: number[]; seen: number[]; done: number[]; from: Record<number, number>; found: boolean }
export const begin = (mode: Mode): Search => ({ mode, todo: [START], seen: [START], done: [], from: {}, found: false });

/** One turn of the lesson's loop: take a cell out (last for a stack, first for a queue), check it, add new neighbours. */
export const step = (s: Search): Search => {
  if (s.found || s.todo.length === 0) return s;
  const todo = [...s.todo];
  const spot = s.mode === 'stack' ? todo.pop()! : todo.shift()!;
  const done = [...s.done, spot];
  if (spot === EXIT) return { ...s, todo, done, found: true };
  const seen = [...s.seen];
  const from = { ...s.from };
  for (const n of neighbours(spot)) {
    if (!seen.includes(n)) { seen.push(n); todo.push(n); from[n] = spot; }
  }
  return { ...s, todo, seen, done, from };
};

/** The way found, from the start to the exit, by following where each cell was discovered from. */
export const path = (s: Search): number[] => {
  if (!s.found) return [];
  const out = [EXIT];
  while (out[0] !== START) out.unshift(s.from[out[0]]);
  return out;
};
/** Runs the search to the end. */
export const run = (mode: Mode): Search => { let s = begin(mode); while (!s.found && s.todo.length) s = step(s); return s; };

export function MazeLab() {
  const [s, setS] = useState(() => begin('stack'));
  const way = path(s);
  const colour = (c: number) => {
    if (isWall(c)) return 'var(--ink-2)';
    if (way.includes(c)) return 'var(--good)';
    if (s.done.includes(c)) return 'var(--sun-soft)';
    if (s.todo.includes(c)) return 'var(--spell-soft)';
    return 'var(--surface)';
  };
  const label = (c: number) => (c === START ? 'S' : c === EXIT ? 'E' : s.todo.includes(c) && !s.found ? '•' : '');
  const name = s.mode === 'stack' ? 'מחסנית' : 'תור';
  return (
    <section className="card" aria-label="מעבדה: לצאת ממבוך">
      <span className="k-chip">מעבדה</span>
      <h3>עזרי למחשב לצאת מהמבוך, מ־S עד E</h3>
      <p className="small">בחרי מחסנית או תור, ולחצי ״צעד״ שוב ושוב. צהוב: משבצת שכבר נבדקה. נקודה: משבצת שמחכה ב{name}. ירוק: הדרך שנמצאה.</p>
      <div style={{ display: 'flex', gap: 10 }}>
        {(['stack', 'queue'] as Mode[]).map((m) => (
          <button key={m} type="button" className="ans" style={{ flex: 1, outline: s.mode === m ? '3px solid var(--sun)' : undefined }}
            onClick={() => setS(begin(m))}>
            {m === 'stack' ? 'מחסנית: לעומק' : 'תור: לרוחב'}
          </button>
        ))}
      </div>
      <div dir="ltr" style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS}, 1fr)`, gap: 2, maxWidth: 380, width: '100%', margin: '0 auto' }}>
        {Array.from({ length: ROWS * COLS }, (_, c) => (
          <div key={c} style={{ aspectRatio: '1', background: colour(c), border: '1px solid var(--line)', borderRadius: 4,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15 }}>{label(c)}</div>
        ))}
      </div>
      <p className="small">משבצות שנבדקו: <span dir="ltr">{s.done.length}</span> · מחכות ב{name}: <span dir="ltr">{s.todo.length}</span></p>
      {!s.found && <button type="button" className="cta" onClick={() => setS(step(s))}>צעד</button>}
      {s.found && (
        <div className="feedback good" role="status">
          <b>המחשב יצא מהמבוך! הדרך שנמצאה ארוכה <span dir="ltr">{way.length - 1}</span> צעדים, ונבדקו בדרך <span dir="ltr">{s.done.length}</span> משבצות.</b>
          <p className="small">
            {s.mode === 'stack'
              ? 'המחסנית העמיקה בכיוון אחד. עכשיו נסי עם תור, והשווי את אורך הדרך.'
              : 'התור התפשט לכל הכיוונים, ולכן מצא את הדרך עם הכי מעט צעדים. נסי גם עם מחסנית.'}
          </p>
        </div>
      )}
      <button type="button" className="k-btn" onClick={() => setS(begin(s.mode))}>נסי שוב</button>
    </section>
  );
}
