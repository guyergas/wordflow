// Computer science and algorithms, for Ayala (12). 32 lessons in 7 units; the order is the order of this file.
// Units 1–2 use Hebrew pseudocode only. Unit 3 brings the same ideas in Python, side by side with the pseudocode,
// and from unit 4 on the code is Python with Hebrew explanations. Code is read and traced, never run.
// A lesson still to be written is a draft: D(...) below, shown only to Guy. The daily writer replaces one D(...)
// at a time with a full lesson, in order (docs/cs-course.md).
import { bind, Lesson } from './kit';

// A full lesson: C(id, level, title, wiki, text, idea, qs, keys), and { ...C(...), lab: 'name' } for one with a lab.
const C = bind('cs');

const DRAFT_TEXT = (title: string) => `השיעור "${title}" עוד לא נכתב. זהו שומר מקום בקורס מדעי המחשב, והוא מוצג רק להורה. בכל יום נכתב שיעור אחד מלא, לפי הסדר של הקורס, עם קטע קריאה, דוגמאות קוד ושאלות.

כשהשיעור יהיה מוכן, הטקסט הזה יוחלף בקטע של כמה מאות מילים בעברית פשוטה. הקטע יסביר רעיון חדש אחד, ייתן דוגמאות מחיי היום־יום, ויראה קוד קצר שאפשר לעקוב אחריו צעד אחר צעד. אחרי הקטע יבואו שאלות בחירה, ובשיעורי המעבדה גם תרגיל אינטראקטיבי.

עד אז אפשר לדלג על השיעור הזה, או לעבור עליו כדי לבדוק שהקורס עובד כמו שצריך. הוא לא נספר בהתקדמות של הילדים, כי הם לא רואים אותו בכלל.`;

/** A lesson not yet written. `lab` names the lab it will have. */
const D = (id: string, level: 0 | 1 | 2, title: string, lab?: string): Lesson => ({
  ...C(id, level, title, title, DRAFT_TEXT(title), 'השיעור עוד לא נכתב.', [
    ['למי מוצג השיעור הזה?', 'רק להורה', ['לכל הילדים', 'רק לקטנטנים'], 'זה שומר מקום.'],
    ['מתי ייכתב השיעור?', 'ביום שיגיע תורו', ['רק בסוף השנה', 'הוא לא ייכתב'], 'שיעור אחד ביום, לפי הסדר.'],
    ['מה יהיה בשיעור המלא?', 'קטע, קוד ושאלות', ['רק סרטון', 'רק משחק'], 'כמו כל שיעור ידע.'],
  ], [['מה זה שומר מקום?', 'שיעור שעוד לא נכתב', ['שיעור חזרה', 'שיעור שנמחק'], 'הוא מחכה לתורו.']]),
  only: ['guy'],
  ...(lab ? { lab } : {}),
});

export const CS: Lesson[] = [
  // 1. How a computer thinks (pseudocode)
  D('algorithm', 0, 'מה זה אלגוריתם?'),
  D('sequence', 0, 'רצף פעולות: הסדר קובע'),
  D('conditions', 0, 'תנאים: אם... אחרת'),
  D('bugs', 0, 'באגים: למצוא את הטעות'),
  // 2. Loops and variables (pseudocode)
  D('loops', 0, 'לולאה: לחזור כמה פעמים'),
  D('loop-until', 0, 'לולאה עם תנאי: חוזרים עד ש...'),
  D('variables', 0, 'משתנה: קופסה עם שם'),
  D('count-sum', 0, 'מונה וסכום בתוך לולאה'),
  // 3. From Hebrew to Python
  D('language', 0, 'מה זו שפת תכנות?'),
  D('py-print', 0, 'התוכנית הראשונה: print'),
  D('py-variables', 0, 'משתנים בפייתון: מספרים וטקסט'),
  D('py-if', 1, 'תנאים בפייתון: if, else והזחה'),
  D('py-loops', 1, 'לולאות בפייתון: for ו־while'),
  D('py-errors', 1, 'לקרוא הודעת שגיאה'),
  // 4. Data and data structures
  D('binary', 1, 'בינארי: הכול 0 ו־1'),
  D('encoding', 1, 'אותיות ותמונות כמספרים'),
  D('lists', 1, 'רשימות'),
  D('stack', 1, 'מחסנית: האחרון יוצא ראשון'),
  D('queue', 1, 'תור: הראשון יוצא ראשון', 'stack-queue'),
  // 5. Searching and sorting
  D('linear-search', 1, 'חיפוש אחד אחרי השני'),
  D('binary-search', 1, 'חיפוש בינארי: לחצות בכל פעם', 'guess-number'),
  D('bubble-sort', 1, 'מיון בועות', 'sort-cards'),
  D('selection-sort', 1, 'מיון בחירה'),
  D('merge-sort', 2, 'מיון מיזוג: לחלק ולמזג', 'merge'),
  D('counting-steps', 2, 'מה מהיר יותר? סופרים צעדים'),
  // 6. Recursion
  D('functions', 1, 'פונקציה: פעולה עם שם'),
  D('recursion', 2, 'רקורסיה: פונקציה שקוראת לעצמה'),
  D('hanoi', 2, 'מגדלי האנוי', 'hanoi'),
  // 7. Graphs and problems
  D('graphs', 2, 'גרף: נקודות וקווים'),
  D('maze', 2, 'לצאת ממבוך: עמוק או רחב', 'maze'),
  D('shortest-path', 2, 'המסלול הקצר ביותר'),
  D('greedy', 2, 'חשיבה חמדנית: עודף בקופה'),
];
