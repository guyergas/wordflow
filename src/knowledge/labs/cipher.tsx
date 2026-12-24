// Caesar cipher in Hebrew: she writes a secret message with a shift, and reads one by finding the right shift.
import { useState } from 'react';

export const ABC = 'אבגדהוזחטיכלמנסעפצקרשת';
const FINAL: Record<string, string> = { ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' };
const TO_FINAL: Record<string, string> = { כ: 'ך', מ: 'ם', נ: 'ן', פ: 'ף', צ: 'ץ' };

/** Shifts every Hebrew letter n places on (back when n < 0), around the circle of 22 letters. Final letters count as
 *  their regular forms, and a letter at the end of a word is written in its final form. Other characters stay. */
export const shift = (text: string, n: number) =>
  [...text]
    .map((c) => { const i = ABC.indexOf(FINAL[c] ?? c); return i < 0 ? c : ABC[(((i + n) % 22) + 22) % 22]; })
    .join('')
    .replace(/[כמנפצ](?![א-ת])/g, (c) => TO_FINAL[c]);

/** Messages to read, each with the shift it was written in. */
export const PUZZLES = [
  { text: 'נפגשים בגינה', key: 3 },
  { text: 'הסוד בתוך הספר', key: 5 },
  { text: 'מחר יש פיצה בהפסקה', key: 2 },
  { text: 'שומרים על הסוד', key: 7 },
];

const Shift = ({ n, set, label }: { n: number; set: (n: number) => void; label: string }) => (
  <div className="lab-row" style={{ alignItems: 'center' }}>
    <span>{label}</span>
    <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <button type="button" className="k-btn" style={{ minWidth: 46 }} aria-label="פחות" onClick={() => set((n + 21) % 22)}>−</button>
      <b dir="ltr" style={{ minWidth: 28, textAlign: 'center' }}>{n}</b>
      <button type="button" className="k-btn" style={{ minWidth: 46 }} aria-label="יותר" onClick={() => set((n + 1) % 22)}>+</button>
    </span>
  </div>
);

export function Cipher() {
  const [msg, setMsg] = useState('שלום'), [key, setKey] = useState(3);
  const [p, setP] = useState(0), [guess, setGuess] = useState(0);
  const puzzle = PUZZLES[p], secret = shift(puzzle.text, puzzle.key), read = shift(secret, -guess), solved = guess === puzzle.key;
  return (
    <section className="card" aria-label="מעבדה: צופן קיסר">
      <span className="k-chip">מעבדה</span>
      <h3>כתבי הודעה סודית</h3>
      <label htmlFor="lab-msg">ההודעה שלך</label>
      <input id="lab-msg" value={msg} maxLength={60} onChange={(e) => setMsg(e.target.value)} style={{ fontSize: 18, minHeight: 46 }} />
      <Shift n={key} set={setKey} label="המפתח: בכמה אותיות זזים" />
      <p className="small muted" aria-hidden="true" style={{ letterSpacing: 2, lineHeight: 1.6 }}>{ABC}<br />{shift(ABC, key)}</p>
      <p>ההודעה המוצפנת: <b style={{ fontSize: 20 }}>{shift(msg, key)}</b></p>

      <h3>פענחי את ההודעה של החברה</h3>
      <p>ההודעה שהגיעה: <b style={{ fontSize: 20 }}>{secret}</b></p>
      <Shift n={guess} set={setGuess} label="נסי מפתח" />
      <p>אחרי הזזה אחורה: <b style={{ fontSize: 20 }}>{read}</b></p>
      <div className={`feedback ${solved ? 'good' : 'soft'}`} role="status">
        <b>{solved ? `כל הכבוד! המפתח הוא ${puzzle.key}.` : 'עוד לא. נסי מפתח אחר, עד שתצא הודעה עם משמעות.'}</b>
      </div>
      <button type="button" className="k-btn" onClick={() => { setP((p + 1) % PUZZLES.length); setGuess(0); }}>נסי שוב עם הודעה אחרת</button>
    </section>
  );
}
