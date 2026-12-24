// Sort a row of number cards by swapping neighbours only: tap a card, then the card next to it, and the two switch.
// The lab counts the swaps, and at the end shows how many bubble sort needs: exactly the pairs that were out of order.
import { useState } from 'react';

export const SIZE = 6;

/** Six different cards from 1 to 9, in random order and never already sorted. */
export const deal = (rand: () => number = Math.random): number[] => {
  for (;;) {
    const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const cards = pool.slice(0, SIZE);
    if (!isSorted(cards)) return cards;
  }
};
export const isSorted = (cards: number[]) => cards.every((c, i) => i === 0 || cards[i - 1] <= c);
/** Swap the card at i with the one after it. Out of range changes nothing. */
export const swap = (cards: number[], i: number): number[] => {
  if (!Number.isInteger(i) || i < 0 || i >= cards.length - 1) return cards;
  const next = [...cards];
  [next[i], next[i + 1]] = [next[i + 1], next[i]];
  return next;
};
/** The pairs of cards in the wrong order: the fewest neighbour swaps that can sort the row. */
export const outOfOrder = (cards: number[]) => {
  let n = 0;
  for (let i = 0; i < cards.length; i++) for (let j = i + 1; j < cards.length; j++) if (cards[i] > cards[j]) n++;
  return n;
};
/** Bubble sort: passes over neighbours, swapping when the left is bigger, until a pass makes no swap. */
export const bubbleSort = (cards: number[]) => {
  let row = [...cards];
  let swaps = 0;
  let passes = 0;
  let swapped = true;
  while (swapped) {
    swapped = false;
    passes++;
    for (let i = 0; i < row.length - 1; i++) {
      if (row[i] > row[i + 1]) { row = swap(row, i); swaps++; swapped = true; }
    }
  }
  return { row, swaps, passes };
};

export function SortCards() {
  const [start, setStart] = useState(() => deal());
  const [cards, setCards] = useState(start);
  const [picked, setPicked] = useState<number | null>(null);
  const [swaps, setSwaps] = useState(0);
  const done = isSorted(cards);
  const tap = (i: number) => {
    if (done) return;
    if (picked !== null && Math.abs(picked - i) === 1) {
      setCards(swap(cards, Math.min(picked, i)));
      setSwaps(swaps + 1);
      setPicked(null);
    } else setPicked(picked === i ? null : i);
  };
  const again = () => { const d = deal(); setStart(d); setCards(d); setPicked(null); setSwaps(0); };
  const best = outOfOrder(start);
  return (
    <section className="card" aria-label="מעבדה: מיון קלפים">
      <span className="k-chip">מעבדה</span>
      <h3>סדרי את הקלפים מהקטן לגדול. מותר להחליף רק שני קלפים שכנים</h3>
      <p className="small">הקישי על קלף, ואחר כך על הקלף שלידו, והם יתחלפו. החלפות עד עכשיו: <b dir="ltr">{swaps}</b></p>
      <div dir="ltr" style={{ display: 'flex', gap: 6 }}>
        {cards.map((c, i) => (
          <button key={i} type="button" className={'ans' + (done ? ' right' : '')} aria-pressed={picked === i}
            onClick={() => tap(i)}
            style={{ flex: 1, minWidth: 0, padding: 0, fontSize: 26, fontWeight: 700, outline: picked === i ? '3px solid var(--sun)' : undefined }}>
            {c}
          </button>
        ))}
      </div>
      {done && (
        <div className="feedback good" role="status">
          <b>כל הכבוד! מיינת את הקלפים ב־{swaps} החלפות.</b>
          <p className="small">מיון בועות היה מחליף כאן בדיוק <span dir="ltr">{best}</span> פעמים: פעם אחת לכל זוג קלפים שהיה בסדר הפוך. {swaps === best ? 'בדיוק כמוך!' : 'פחות מזה אי אפשר, כשמחליפים רק שכנים.'}</p>
        </div>
      )}
      <button type="button" className="k-btn" onClick={again}>נסי שוב</button>
    </section>
  );
}
