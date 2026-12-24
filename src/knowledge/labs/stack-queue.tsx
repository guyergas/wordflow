// A stack and a queue side by side: the same children go into both, and she sees who leaves each one first.
import { useState } from 'react';

const NAMES = ['נועה', 'תמר', 'שירה', 'מאיה', 'ליה'];

export interface Lines { stack: string[]; queue: string[]; outStack: string[]; outQueue: string[]; next: number }
export const EMPTY: Lines = { stack: [], queue: [], outStack: [], outQueue: [], next: 0 };

/** The next name joins both: on top of the stack and at the end of the queue (append). */
export const push = (s: Lines): Lines => (s.next >= NAMES.length ? s : {
  ...s, stack: [...s.stack, NAMES[s.next]], queue: [...s.queue, NAMES[s.next]], next: s.next + 1,
});
/** One leaves each: the last from the stack (pop()), the first from the queue (pop(0)). */
export const pop = (s: Lines): Lines => (s.stack.length === 0 ? s : {
  ...s, stack: s.stack.slice(0, -1), queue: s.queue.slice(1),
  outStack: [...s.outStack, s.stack[s.stack.length - 1]], outQueue: [...s.outQueue, s.queue[0]],
});
/** Done when at least three went in and everyone came out. */
export const done = (s: Lines) => s.next >= 3 && s.stack.length === 0;

export function StackQueue() {
  const [s, setS] = useState(EMPTY);
  const box = (names: string[], label: string, column: boolean) => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <b>{label}</b>
      <div dir="ltr" style={{ display: 'flex', flexDirection: column ? 'column-reverse' : 'row', flexWrap: 'wrap', gap: 4, minHeight: 40 }}>
        {names.length === 0 ? <span className="small muted">ריק</span> : names.map((n, i) => <span key={i} className="k-chip">{n}</span>)}
      </div>
    </div>
  );
  return (
    <section className="card" aria-label="מעבדה: מחסנית ותור">
      <span className="k-chip">מעבדה</span>
      <h3>הכניסי לפחות שלוש בנות, הוציאי את כולן, וראי מי יוצאת ראשונה</h3>
      <div style={{ display: 'flex', gap: 12 }}>
        {box(s.stack, 'מחסנית (הראש למעלה)', true)}
        {box(s.queue, 'תור (הראש משמאל)', false)}
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button type="button" className="ans" style={{ flex: 1 }} disabled={s.next >= NAMES.length} onClick={() => setS(push(s))}>
          {s.next < NAMES.length ? `הכניסי את ${NAMES[s.next]}` : 'כולן כבר נכנסו'}
        </button>
        <button type="button" className="ans" style={{ flex: 1 }} disabled={s.stack.length === 0} onClick={() => setS(pop(s))}>הוציאי אחת</button>
      </div>
      <p className="small">יצאו מהמחסנית: {s.outStack.join(', ') || '—'}</p>
      <p className="small">יצאו מהתור: {s.outQueue.join(', ') || '—'}</p>
      {done(s) && (
        <div className="feedback good" role="status">
          <b>כל הכבוד! מהתור יצאה ראשונה {s.outQueue[0]}, שנכנסה ראשונה. מהמחסנית יצאה ראשונה {s.outStack[0]}, שנכנסה אחרונה.</b>
        </div>
      )}
      <button type="button" className="k-btn" onClick={() => setS(EMPTY)}>נסי שוב</button>
    </section>
  );
}
