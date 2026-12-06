// Thai numbers built from parts, for the numbers drill: 11, 21, 101 end in èt, 20 is yîi-sìp, and bigger numbers
// are said place by place (thousands, hundreds, tens, ones).
const DIGIT: [string, string][] = [
  ['ศูนย์', 'sǔun'], ['หนึ่ง', 'nùeng'], ['สอง', 'sǎwng'], ['สาม', 'sǎam'], ['สี่', 'sìi'],
  ['ห้า', 'hâa'], ['หก', 'hòk'], ['เจ็ด', 'jèt'], ['แปด', 'pàet'], ['เก้า', 'kâo'],
];
const PLACE: [string, string][] = [['หมื่น', 'mùen'], ['พัน', 'phan'], ['ร้อย', 'ráwy']];

export interface ThaiNumber { n: number; th: string; tr: string }

/** How a learner might get it wrong: 1 at the end said as nùeng, 20 as sǎwng-sìp, 10–19 with nùeng in front. */
export interface Slip { one?: boolean; twenty?: boolean; ten?: boolean }

export function thaiNumber(n: number, slip: Slip = {}): ThaiNumber {
  if (n === 0) return { n, th: DIGIT[0][0], tr: DIGIT[0][1] };
  const th: string[] = [], tr: string[] = [];
  const big = [Math.floor(n / 10000) % 10, Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10];
  big.forEach((d, i) => { if (d) { th.push(DIGIT[d][0] + PLACE[i][0]); tr.push(`${DIGIT[d][1]}-${PLACE[i][1]}`); } });
  const tens = Math.floor(n / 10) % 10, ones = n % 10;
  const low: [string, string][] = [];
  if (tens === 1) low.push(slip.ten ? [DIGIT[1][0] + 'สิบ', 'nùeng-sìp'] : ['สิบ', 'sìp']);
  else if (tens === 2) low.push(slip.twenty ? ['สองสิบ', 'sǎwng-sìp'] : ['ยี่สิบ', 'yîi-sìp']);
  else if (tens) low.push([DIGIT[tens][0] + 'สิบ', `${DIGIT[tens][1]}-sìp`]);
  if (ones === 1 && n > 10 && !slip.one) low.push(['เอ็ด', 'èt']);
  else if (ones) low.push(DIGIT[ones]);
  if (low.length) { th.push(low.map((p) => p[0]).join('')); tr.push(low.map((p) => p[1]).join('-')); }
  return { n, th: th.join(''), tr: tr.join(' ') };
}

/** The rules shown before the drill. */
export const NUMBER_RULES: { he: string; ex: string }[] = [
  { he: '1 בסוף מספר גדול מ־10 הוא èt, לא nùeng', ex: '11 sìp-èt · 21 yîi-sìp-èt · 101 nùeng-ráwy èt' },
  { he: '20 הוא yîi-sìp, לא sǎwng-sìp', ex: '20 yîi-sìp · 25 yîi-sìp-hâa' },
  { he: 'מ־10 עד 19 מתחילים ב־sìp, בלי nùeng', ex: '10 sìp · 15 sìp-hâa' },
  { he: 'בונים מהגדול לקטן: אלפים (phan), מאות (ráwy), עשרות (sìp), יחידות', ex: '1,231 nùeng-phan sǎwng-ráwy sǎam-sìp-èt' },
];

export const NUMBER_LEVELS = ['11 עד 99', '100 עד 999', '1,000 עד 9,999', 'עד 99,999'];

/** A number for the level. A third of them end in 1 or sit in the twenties, where the rules bite. */
export function pickNumber(lvl: number, rnd: () => number = Math.random): number {
  const r = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
  const level = rnd() < 0.25 && lvl > 0 ? r(0, lvl - 1) : lvl;
  const [lo, hi] = [[11, 99], [100, 999], [1000, 9999], [10000, 99999]][level];
  let n = r(lo, hi);
  const roll = rnd();
  if (roll < 0.35) n = n - (n % 10) + 1;
  else if (roll < 0.5) n = n - (n % 100) + 20 + (n % 10);
  return Math.min(hi, Math.max(lo, n));
}

const swapLast = (n: number) => { const s = String(n); return s.length < 2 ? n : +(s.slice(0, -2) + s.at(-1) + s.at(-2)); };

/** Three wrong numbers that look or sound close to n. */
export function nearNumbers(n: number, rnd: () => number = Math.random): number[] {
  const step = n >= 1000 ? 100 : 10;
  const pool = [swapLast(n), n + step, n - step, n + 1, n - 1, n + 10 * step, n - 10 * step, n % 10 === 1 ? n - 1 : n + 1]
    .filter((x) => x > 0 && x !== n && String(x).length === String(n).length);
  return [...new Set(pool)].sort(() => rnd() - 0.5).slice(0, 3);
}

/** Three wrong ways to say n: a broken rule where one applies, otherwise a close number said right. */
export function nearSayings(n: number, rnd: () => number = Math.random): string[] {
  const right = thaiNumber(n).tr;
  const slips = [thaiNumber(n, { one: true }), thaiNumber(n, { twenty: true }), thaiNumber(n, { ten: true })].map((t) => t.tr);
  const near = nearNumbers(n, rnd).map((x) => thaiNumber(x).tr);
  return [...new Set([...slips, ...near])].filter((t) => t !== right).slice(0, 3);
}
