// Merge two sorted rows of cards into one: each step, take the smaller of the two front cards to the end of the
// merged row. A wrong pick is pointed out and counted. At the end the lab shows how few comparisons a merge needs.
import { useState } from 'react';

export const ROW = 4;
export type Side = 'a' | 'b';
export interface Merge { a: number[]; b: number[]; merged: number[]; mistakes: number }

/** Two sorted rows of four different cards from 1 to 20, mixed between the rows. */
export const deal = (rand: () => number = Math.random): Merge => {
  const pool = Array.from({ length: 20 }, (_, i) => i + 1);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const up = (x: number[]) => [...x].sort((p, q) => p - q);
  return { a: up(pool.slice(0, ROW)), b: up(pool.slice(ROW, 2 * ROW)), merged: [], mistakes: 0 };
};
/** The side whose front card is the smaller; when one row is empty, the other. Null when both are empty. */
export const smallerSide = (m: Pick<Merge, 'a' | 'b'>): Side | null => {
  if (m.a.length === 0) return m.b.length === 0 ? null : 'b';
  if (m.b.length === 0) return 'a';
  return m.a[0] <= m.b[0] ? 'a' : 'b';
};
/** Take the front card of a side. The right side moves it to the merged row; the wrong one only counts a mistake. */
export const take = (m: Merge, side: Side): Merge => {
  const right = smallerSide(m);
  if (right === null) return m;
  if (side !== right) return { ...m, mistakes: m.mistakes + 1 };
  const row = m[side];
  return { ...m, [side]: row.slice(1), merged: [...m.merged, row[0]] };
};
export const isDone = (m: Merge) => m.a.length === 0 && m.b.length === 0;
/** The merge of the lesson: compare the fronts while both rows have cards, then copy what is left. */
export const mergeRows = (a: number[], b: number[]) => {
  const x = [...a];
  const y = [...b];
  const merged: number[] = [];
  let comparisons = 0;
  while (x.length > 0 && y.length > 0) {
    comparisons++;
    merged.push(x[0] < y[0] ? x.shift()! : y.shift()!);
  }
  return { merged: [...merged, ...x, ...y], comparisons };
};

const cardStyle = { flex: 1, minWidth: 0, padding: 0, fontSize: 24, fontWeight: 700 } as const;

export function MergeLab() {
  const [start, setStart] = useState(() => deal());
  const [m, setM] = useState(start);
  const [wrong, setWrong] = useState(false);
  const done = isDone(m);
  const pick = (side: Side) => {
    const next = take(m, side);
    setWrong(next.mistakes > m.mistakes);
    setM(next);
  };
  const again = () => { const d = deal(); setStart(d); setM(d); setWrong(false); };
  const row = (side: Side, name: string) => (
    <div>
      <p className="small">{name}</p>
      <div dir="ltr" style={{ display: 'flex', gap: 6, minHeight: 54 }}>
        {m[side].map((c, i) => (
          <button key={c} type="button" className="ans" disabled={i > 0} onClick={() => pick(side)}
            style={{ ...cardStyle, outline: i === 0 ? '3px solid var(--sun)' : undefined, opacity: i === 0 ? 1 : 0.6 }}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <section className="card" aria-label="מעבדה: מיזוג">
      <span className="k-chip">מעבדה</span>
      <h3>מזגי שתי שורות מסודרות לשורה אחת מסודרת</h3>
      <p className="small">בכל צעד הקישי על אחד משני הקלפים הראשונים, המסומנים. הקלף הקטן מביניהם עובר לסוף השורה החדשה.</p>
      {row('a', 'שורה א׳')}
      {row('b', 'שורה ב׳')}
      <p className="small">השורה החדשה:</p>
      <div dir="ltr" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', minHeight: 40, fontSize: 20, fontWeight: 700 }}>
        {m.merged.map((c) => <span key={c} style={{ minWidth: 30, textAlign: 'center' }}>{c}</span>)}
      </div>
      {wrong && !done && <div className="feedback bad" role="status">זה לא הקלף הקטן מבין שני הקלפים הראשונים. השווי שוב.</div>}
      {done && (
        <div className="feedback good" role="status">
          <b>כל הכבוד! מיזגת {2 * ROW} קלפים{m.mistakes ? ` עם ${m.mistakes} טעויות` : ' בלי אף טעות'}.</b>
          <p className="small">המיזוג כאן היה צריך רק <span dir="ltr">{mergeRows(start.a, start.b).comparisons}</span> השוואות: כל השוואה מעבירה קלף אחד, וכששורה אחת נגמרת, שאר הקלפים עוברים בלי השוואה.</p>
        </div>
      )}
      <button type="button" className="k-btn" onClick={again}>נסי שוב</button>
    </section>
  );
}
