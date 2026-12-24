// Guess a number from 1 to 100: the computer answers higher or lower, the lab keeps the range that is still possible,
// and at the end shows how guessing the middle each time always wins in 7 guesses at most.
import { useState } from 'react';

export const MAX = 100;
export interface Game { secret: number; low: number; high: number; guesses: number[]; won: boolean }

export const newGame = (secret: number): Game => ({ secret, low: 1, high: MAX, guesses: [], won: false });
/** The middle of the range still possible, the guess of binary search. */
export const middle = (g: Pick<Game, 'low' | 'high'>) => Math.floor((g.low + g.high) / 2);
/** 'higher': the secret is bigger than n; 'lower': smaller; 'win': n is the secret. */
export const answer = (secret: number, n: number) => (n === secret ? 'win' : n < secret ? 'higher' : 'lower');
/** One guess: the range shrinks to the side the secret is on. A guess out of 1..100 changes nothing. */
export const guess = (g: Game, n: number): Game => {
  if (g.won || !Number.isInteger(n) || n < 1 || n > MAX) return g;
  const a = answer(g.secret, n);
  const guesses = [...g.guesses, n];
  if (a === 'win') return { ...g, guesses, won: true };
  return a === 'higher' ? { ...g, guesses, low: Math.max(g.low, n + 1) } : { ...g, guesses, high: Math.min(g.high, n - 1) };
};
/** The guesses of someone who always takes the middle. */
export const halving = (secret: number): number[] => {
  let g = newGame(secret);
  while (!g.won) g = guess(g, middle(g));
  return g.guesses;
};

const random = () => 1 + Math.floor(Math.random() * MAX);

export function GuessNumber() {
  const [g, setG] = useState(() => newGame(random()));
  const [typed, setTyped] = useState('');
  const last = g.guesses[g.guesses.length - 1];
  const send = (n: number) => { setG(guess(g, n)); setTyped(''); };
  return (
    <section className="card" aria-label="מעבדה: נחשי את המספר">
      <span className="k-chip">מעבדה</span>
      <h3>המחשב בחר מספר מ־1 עד 100. נסי למצוא אותו בכמה שפחות ניחושים</h3>
      <p>המספר נמצא בין <b dir="ltr">{g.low}</b> ל־<b dir="ltr">{g.high}</b>. ניחושים עד עכשיו: <b dir="ltr">{g.guesses.length}</b></p>
      {last !== undefined && !g.won && (
        <p className="small" role="status">
          <span dir="ltr">{last}</span>? {answer(g.secret, last) === 'higher' ? 'המספר גדול יותר ⬆' : 'המספר קטן יותר ⬇'}
        </p>
      )}
      {!g.won && (
        <>
          <div style={{ display: 'flex', gap: 10 }}>
            <input dir="ltr" type="number" inputMode="numeric" min={1} max={MAX} value={typed} aria-label="הניחוש שלך"
              onChange={(e) => setTyped(e.target.value)} style={{ flex: 1, fontSize: 20, minHeight: 50, textAlign: 'center' }} />
            <button type="button" className="ans" style={{ flex: 1 }} disabled={typed === ''} onClick={() => send(Number(typed))}>נחשי</button>
          </div>
          <button type="button" className="ans" onClick={() => send(middle(g))}>נחשי את האמצע: <span dir="ltr">{middle(g)}</span></button>
        </>
      )}
      {g.won && (
        <div className="feedback good" role="status">
          <b>כל הכבוד! מצאת את {g.secret} ב־{g.guesses.length} ניחושים.</b>
          <p className="small">מי שמנחשת תמיד את האמצע הייתה מנחשת: <span dir="ltr">{halving(g.secret).join(', ')}</span>. כל ניחוש חוצה את הטווח, ולכן מ־1 עד 100 תמיד מספיקים 7 ניחושים לכל היותר.</p>
        </div>
      )}
      <button type="button" className="k-btn" onClick={() => { setG(newGame(random())); setTyped(''); }}>נסי שוב</button>
    </section>
  );
}
