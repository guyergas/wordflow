// How long does a 50 GB package last? She picks hours a day, and sees on which day it runs out.
import { useState } from 'react';

const PACK = 50, MONTH = 30;
/** About how many GB pass in an hour (checked 2026; it changes with the quality). */
const USES = [
  { id: 'music', name: 'מוזיקה', gb: 0.04, video: false },
  { id: 'shorts', name: 'סרטונים קצרים', gb: 0.84, video: true },
  { id: 'film', name: 'סרט באיכות גבוהה', gb: 3, video: true },
] as const;
type Hours = Record<(typeof USES)[number]['id'], number>;

/** GB a day over the mobile network. Video at home on Wi-Fi is not counted. */
export const perDay = (h: Hours, wifi: boolean) => USES.reduce((sum, u) => sum + (wifi && u.video ? 0 : h[u.id] * u.gb), 0);
/** The day of the month on which the package runs out, or null when it lasts the whole month. */
export const runsOutOn = (day: number) => { const n = Math.ceil(PACK / day); return n < MONTH ? n : null; };

const START: Hours = { music: 1, shorts: 3, film: 0 };
const hours = (n: number) => (n === 0 ? 'בכלל לא' : n === 0.5 ? 'חצי שעה ביום' : n === 1 ? 'שעה ביום' : n === 2 ? 'שעתיים ביום' : `${n} שעות ביום`);

export function DataPlan() {
  const [h, setH] = useState(START), [wifi, setWifi] = useState(false);
  const day = perDay(h, wifi), month = day * MONTH, out = runsOutOn(day);
  return (
    <section className="card" aria-label="מעבדה: חבילת הגלישה">
      <span className="k-chip">מעבדה</span>
      <h3>תכנני יום שבו חבילה של 50 ג׳יגה מחזיקה 30 יום</h3>
      {USES.map((u) => (
        <div key={u.id} className="lab-row">
          <label htmlFor={`lab-${u.id}`}>{u.name}</label><b>{hours(h[u.id])}</b>
          <input id={`lab-${u.id}`} type="range" min={0} max={5} step={0.5} value={h[u.id]} aria-valuetext={hours(h[u.id])} onChange={(e) => setH({ ...h, [u.id]: Number(e.target.value) })} />
        </div>
      ))}
      <label className="lab-check"><input type="checkbox" checked={wifi} onChange={(e) => setWifi(e.target.checked)} /> סרטונים וסרטים רק ב־Wi-Fi</label>
      <div className="lab-bar" aria-hidden="true"><span className={out ? 'over' : ''} style={{ width: `${Math.min(100, (month / PACK) * 100)}%` }} /></div>
      <p className="small muted">בחודש: {month < 10 ? Number(month.toFixed(1)) : Math.round(month)} ג׳יגה, מתוך חבילה של {PACK}</p>
      <div className={`feedback ${out ? 'soft' : 'good'}`} role="status">
        <b>{out ? `החבילה נגמרת ביום ה־${out}.` : 'כל הכבוד! החבילה מחזיקה חודש שלם.'}</b>
        {out && <span>מה כדאי לשנות?</span>}
      </div>
      <button type="button" className="k-btn" onClick={() => { setH(START); setWifi(false); }}>נסי שוב מההתחלה</button>
    </section>
  );
}
