// Towers of Hanoi: move a tower of 3, then 4 disks from peg A to peg C. Tap a peg to pick up its top disk and another
// to put it down; a disk may never sit on a smaller one. Moves are counted and compared with the minimum, 2^n − 1.
import { useState } from 'react';

export type Pegs = number[][]; // each peg from bottom to top; a disk is its size, 1 the smallest
export const NAMES = ['A', 'B', 'C'];

/** A tower of n disks on peg A, the largest at the bottom. */
export const tower = (n: number): Pegs => [Array.from({ length: n }, (_, i) => n - i), [], []];
/** A move is legal when the source has a disk and the target is empty or has a larger top disk. */
export const canMove = (p: Pegs, from: number, to: number) => {
  if (from === to || p[from].length === 0) return false;
  const top = p[to][p[to].length - 1];
  return top === undefined || top > p[from][p[from].length - 1];
};
/** The pegs after a move, or null when the move is illegal. */
export const move = (p: Pegs, from: number, to: number): Pegs | null => {
  if (!canMove(p, from, to)) return null;
  const next = p.map((x) => [...x]);
  next[to].push(next[from].pop()!);
  return next;
};
export const isSolved = (p: Pegs, n: number) => p[2].length === n;
export const minMoves = (n: number) => 2 ** n - 1;
/** The recursive solution of the lesson, as a list of [from, to] moves. */
export const solve = (n: number, from = 0, to = 2, spare = 1): [number, number][] =>
  n === 0 ? [] : [...solve(n - 1, from, spare, to), [from, to], ...solve(n - 1, spare, to, from)];

const COLORS = ['#e76f51', '#f4a261', '#2a9d8f', '#457b9d'];

export function Hanoi() {
  const [n, setN] = useState(3);
  const [pegs, setPegs] = useState(() => tower(3));
  const [held, setHeld] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [bad, setBad] = useState(false);
  const done = isSolved(pegs, n);
  const restart = (k: number) => { setN(k); setPegs(tower(k)); setHeld(null); setMoves(0); setBad(false); };
  const tap = (i: number) => {
    if (done) return;
    if (held === null) { if (pegs[i].length) { setHeld(i); setBad(false); } return; }
    if (held === i) { setHeld(null); return; }
    const next = move(pegs, held, i);
    setHeld(null);
    if (!next) { setBad(true); return; }
    setBad(false);
    setPegs(next);
    setMoves(moves + 1);
  };
  return (
    <section className="card" aria-label="מעבדה: מגדלי האנוי">
      <span className="k-chip">מעבדה</span>
      <h3>העבירי את המגדל של {n} דיסקיות מעמוד A לעמוד C</h3>
      <p className="small">הקישי על עמוד כדי להרים את הדיסקית העליונה שלו, ואחר כך על עמוד אחר כדי להניח אותה. אסור להניח דיסקית גדולה על קטנה ממנה.</p>
      <div dir="ltr" style={{ display: 'flex', gap: 6 }}>
        {pegs.map((peg, i) => (
          <button key={i} type="button" className="ans" onClick={() => tap(i)} aria-label={`עמוד ${NAMES[i]}`}
            style={{ flex: 1, minWidth: 0, padding: '8px 2px', display: 'flex', flexDirection: 'column', alignItems: 'center',
              outline: held === i ? '3px solid var(--sun)' : undefined }}>
            <div style={{ display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', justifyContent: 'flex-start', height: 4 * 22, width: '100%' }}>
              {peg.map((d, j) => (
                <div key={d} style={{ width: `${30 + d * 15}%`, height: 18, margin: '2px 0', borderRadius: 6, background: COLORS[d - 1],
                  transform: held === i && j === peg.length - 1 ? 'translateY(-6px)' : undefined }} />
              ))}
            </div>
            <b style={{ fontSize: 20 }}>{NAMES[i]}</b>
          </button>
        ))}
      </div>
      <p className="small">צעדים: <span dir="ltr">{moves}</span> · הכי מעט אפשרי: <span dir="ltr">{minMoves(n)}</span></p>
      {bad && !done && <div className="feedback bad" role="status">אי אפשר: אסור להניח דיסקית גדולה על קטנה ממנה. נסי מהלך אחר.</div>}
      {done && (
        <div className="feedback good" role="status">
          <b>כל הכבוד! העברת את המגדל ב־<span dir="ltr">{moves}</span> צעדים.</b>
          <p className="small">
            {moves === minMoves(n)
              ? `זה בדיוק המספר הקטן ביותר: 2 בחזקת ${n}, פחות 1.`
              : `הקטן ביותר אפשרי הוא ${minMoves(n)}, כלומר 2 בחזקת ${n}, פחות 1. אולי תצליחי בפעם הבאה?`}
          </p>
          {n === 3 && <button type="button" className="cta" onClick={() => restart(4)}>עכשיו עם 4 דיסקיות</button>}
        </div>
      )}
      <button type="button" className="k-btn" onClick={() => restart(n)}>נסי שוב</button>
    </section>
  );
}
