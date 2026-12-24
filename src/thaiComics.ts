// Thai comic chapters: every panel of a page teaches one whole sentence. See docs/thai-comics.md.
// A line: hebrew|transliteration|thai|words, where words are "translit=hebrew" separated by ";", and a leading * marks
// the words that change between the sentences of the page. A line starting with > is said to the hero, not by him.
// The Thai text drives the recording and is never shown.

export interface ComicWord { tr: string; he: string; key: boolean }
export interface ComicLine { id: string; he: string; tr: string; th: string; words: ComicWord[]; heard: boolean; chapter: string; page: number; panel: number }
export interface ComicPage { title: string; note: string; lines: ComicLine[] }
export interface ComicChapter { id: string; title: string; pages: ComicPage[] }

/** Where each panel sits on a page, as [x, y, width, height] in page units (1080 × 2158), for tapping and for cropping. */
export const PAGE_SIZE = { w: 1080, h: 2158 };
export const PANELS: [number, number, number, number][] = [[0, 0, 1080, 560], [0, 578, 526, 1042], [544, 578, 536, 1042], [0, 1638, 1080, 520]];
/** The true outline of each panel: the two middle ones are cut by a slanted line. For tapping and for the mark around a chosen panel. */
export const PANEL_SHAPES: [number, number][][] = [
  [[0, 0], [1080, 0], [1080, 560], [0, 560]],
  [[0, 578], [591, 578], [461, 1620], [0, 1620]],
  [[609, 578], [1080, 578], [1080, 1620], [479, 1620]],
  [[0, 1638], [1080, 1638], [1080, 2158], [0, 2158]],
];

const RAW: Record<string, { title: string; pages: string[] }> = {
  ch01: {
    title: 'ערב ראשון אצל דודה נוי',
    pages: [
      `מבקשים#khǎw פותחת בקשה. nàwy פירושה "קצת" והיא מעדנת את הבקשה. khráp היא סיומת נימוס שגבר מוסיף בסוף משפט.
אפשר תפריט, בבקשה?|khǎw mee-nuu nàwy khráp|ขอเมนูหน่อยครับ|khǎw=אפשר לקבל;*mee-nuu=תפריט;nàwy=קצת, בעדינות;khráp=סיומת נימוס
אפשר שתי בירות סינגה גדולות?|khǎw bia sǐng yài sǎwng khùat khráp|ขอเบียร์สิงห์ใหญ่สองขวดครับ|khǎw=אפשר לקבל;*bia=בירה;*sǐng=סינגה;*yài=גדול;*sǎwng=שניים;*khùat=בקבוקים;khráp=סיומת נימוס
אפשר כוס עם קרח, בבקשה?|khǎw kâew sài náam-khǎeng nàwy khráp|ขอแก้วใส่น้ำแข็งหน่อยครับ|khǎw=אפשר לקבל;*kâew=כוס;*sài=עם;*náam-khǎeng=קרח;nàwy=קצת, בעדינות;khráp=סיומת נימוס
אפשר עוד בקבוק אחד?|khǎw ìik nùeng khùat khráp|ขออีกหนึ่งขวดครับ|khǎw=אפשר לקבל;*ìik=עוד;*nùeng=אחד;*khùat=בקבוק;khráp=סיומת נימוס`,
      `בוחרים מנה#ao פירושה "לקחת" או "לרצות", וכך מזמינים. mâi היא "לא", ולכן mâi ao הוא "לא, תודה".
אני אקח את זה.|ao an-níi khráp|เอาอันนี้ครับ|ao=אקח;*an-níi=את זה;khráp=סיומת נימוס
אקח מרק אטריות עם חזיר.|ao kǔay-tǐao mǔu khráp|เอาก๋วยเตี๋ยวหมูครับ|ao=אקח;*kǔay-tǐao=מרק אטריות;*mǔu=חזיר;khráp=סיומת נימוס
אקח שתי מנות.|ao sǎwng jaan khráp|เอาสองจานครับ|ao=אקח;*sǎwng=שתיים;*jaan=מנות;khráp=סיומת נימוס
לא, תודה.|mâi ao khráp|ไม่เอาครับ|*mâi=לא;ao=אקח;khráp=סיומת נימוס`,
      `בלי ועם#sài פירושה "לשים". mâi sài הוא "בלי". בלי mâi המשמעות מתהפכת: sài khài dûay הוא "לשים גם ביצה".
בלי הרבה צ׳ילי, בבקשה.|mâi sài phrík yóe khráp|ไม่ใส่พริกเยอะครับ|mâi=לא;sài=לשים;*phrík=צ׳ילי;*yóe=הרבה;khráp=סיומת נימוס
בלי ירקות.|mâi sài phàk khráp|ไม่ใส่ผักครับ|mâi=לא;sài=לשים;*phàk=ירקות;khráp=סיומת נימוס
בלי סוכר.|mâi sài nám-taan khráp|ไม่ใส่น้ำตาลครับ|mâi=לא;sài=לשים;*nám-taan=סוכר;khráp=סיומת נימוס
וגם ביצה, בבקשה.|sài khài dûay khráp|ใส่ไข่ด้วยครับ|sài=לשים;*khài=ביצה;dûay=גם;khráp=סיומת נימוס`,
      `משלמים#thâo-rài היא "כמה", והיא באה בסוף השאלה. את המחיר אומרת דודה נוי, ולכן הוא בלי khráp. mâak פירושה "מאוד" ובאה אחרי התואר.
כמה עולה מנה?|jaan lá thâo-rài khráp|จานละเท่าไหร่ครับ|*jaan=מנה;lá=לכל;thâo-rài=כמה;khráp=סיומת נימוס
כמה הכול ביחד?|tháng-mòt thâo-rài khráp|ทั้งหมดเท่าไหร่ครับ|*tháng-mòt=הכול;thâo-rài=כמה;khráp=סיומת נימוס
>חמישים באט.|hâa-sìp bàat|ห้าสิบบาท|*hâa-sìp=חמישים;bàat=באט
טעים מאוד.|à-ràwy mâak khráp|อร่อยมากครับ|*à-ràwy=טעים;mâak=מאוד;khráp=סיומת נימוס`,
    ],
  },
};

export const COMIC_CHAPTERS: ComicChapter[] = Object.entries(RAW).map(([id, ch]) => ({
  id, title: ch.title,
  pages: ch.pages.map((block, page) => {
    const [head, ...rows] = block.split('\n');
    const [title, note] = head.split('#');
    return {
      title, note,
      lines: rows.map((row, panel) => {
        const heard = row.startsWith('>');
        const [he, tr, th, words] = (heard ? row.slice(1) : row).split('|');
        return {
          id: `${id}.${page + 1}.${panel + 1}`, he, tr, th, heard, chapter: id, page, panel,
          words: words.split(';').map((w) => { const key = w.startsWith('*'); const [t, h] = (key ? w.slice(1) : w).split('='); return { tr: t, he: h, key }; }),
        };
      }),
    };
  }),
}));

export const COMIC_LINES: ComicLine[] = COMIC_CHAPTERS.flatMap((c) => c.pages.flatMap((p) => p.lines));
export const comicImage = (chapter: string, page: number, art = false) => `comics/th/${chapter}-p${page + 1}${art ? '-art' : ''}.webp`;

// ---------- Progress ----------
export interface ComicState { read: Record<string, number>; marks: Record<string, { ok: number; no: number; last: number }> }
export const freshComics = (): ComicState => ({ read: {}, marks: {} });

/** The questions of a practice round: lines answered wrong or never asked come first, then the ones asked longest ago. */
export function comicQuiz(cs: ComicState, chapter: ComicChapter, count = 8, rnd: () => number = Math.random): ComicLine[] {
  const lines = chapter.pages.flatMap((p) => p.lines);
  const weight = (l: ComicLine) => { const m = cs.marks[l.id]; return m ? (m.no > m.ok ? 0 : 1) * 1e6 + m.last : -1; };
  return lines.map((l) => ({ l, w: weight(l), r: rnd() })).sort((a, b) => a.w - b.w || a.r - b.r).slice(0, count).map((x) => x.l).sort(() => rnd() - 0.5);
}
/** Two other sentences to choose between: from the same page first, since those are the easiest to confuse. */
export function comicOptions(line: ComicLine, chapter: ComicChapter, rnd: () => number = Math.random): ComicLine[] {
  const all = chapter.pages.flatMap((p) => p.lines).filter((l) => l.id !== line.id);
  const same = all.filter((l) => l.page === line.page).sort(() => rnd() - 0.5);
  const wrong = [same[0], all.filter((l) => l.page !== line.page).sort(() => rnd() - 0.5)[0] ?? same[1]];
  return [line, ...wrong].sort(() => rnd() - 0.5);
}
export function markComic(cs: ComicState, id: string, ok: boolean, today: number): ComicState {
  const m = cs.marks[id] ?? { ok: 0, no: 0, last: 0 };
  return { ...cs, marks: { ...cs.marks, [id]: { ok: m.ok + (ok ? 1 : 0), no: m.no + (ok ? 0 : 1), last: today } } };
}
/** Sentences answered right more often than wrong. */
export const comicKnown = (cs: ComicState, chapter: ComicChapter) => chapter.pages.flatMap((p) => p.lines).filter((l) => { const m = cs.marks[l.id]; return m && m.ok > m.no; }).length;
