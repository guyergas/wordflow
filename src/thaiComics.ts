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
  ch02: {
    title: 'קילו מנגו, ועוד קצת',
    pages: [
      `יש?#mii פירושה "יש". mǎi בסוף המשפט הופכת אותו לשאלה. sì מוסיפה ביטחון: "בטח!".
יש מנגו?|mii má-mûang mǎi khráp|มีมะม่วงไหมครับ|mii=יש;*má-mûang=מנגו;mǎi=מילת שאלה;khráp=סיומת נימוס
יש מנגוסטין?|mii mang-khút mǎi khráp|มีมังคุดไหมครับ|mii=יש;*mang-khút=מנגוסטין;mǎi=מילת שאלה;khráp=סיומת נימוס
יש דוריאן?|mii thú-rian mǎi khráp|มีทุเรียนไหมครับ|mii=יש;*thú-rian=דוריאן;mǎi=מילת שאלה;khráp=סיומת נימוס
>בטח, הנה!|mii sì an-níi|มีสิ อันนี้|mii=יש;*sì=בטח;an-níi=הנה זה`,
      `כמה לקילו#lá פירושה "לכל". kì-loo lá הוא "לכל קילו", ו־thǔng lá הוא "לכל שקית". המחיר בא אחרי lá.
כמה לקילו?|kì-loo lá thâo-rài khráp|กิโลละเท่าไหร่ครับ|*kì-loo=קילו;lá=לכל;thâo-rài=כמה;khráp=סיומת נימוס
כמה עולה קילו מנגו?|má-mûang kì-loo lá thâo-rài khráp|มะม่วงกิโลละเท่าไหร่ครับ|*má-mûang=מנגו;*kì-loo=קילו;lá=לכל;thâo-rài=כמה;khráp=סיומת נימוס
כמה עולה שקית?|thǔng lá thâo-rài khráp|ถุงละเท่าไหร่ครับ|*thǔng=שקית;lá=לכל;thâo-rài=כמה;khráp=סיומת נימוס
>שישים לקילו.|kì-loo lá hòk-sìp|กิโลละหกสิบ|kì-loo=קילו;lá=לכל;*hòk-sìp=שישים`,
      `טועמים#dâai mǎi בסוף המשפט שואלת "אפשר?". לפניה בא מה שרוצים לעשות.
אפשר לטעום?|chim dâai mǎi khráp|ชิมได้ไหมครับ|*chim=לטעום;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
>תטעם!|chim duu sì|ชิมดูสิ|*chim=לטעום;duu=לנסות;sì=קדימה
מתוק מאוד.|wǎan mâak khráp|หวานมากครับ|*wǎan=מתוק;mâak=מאוד;khráp=סיומת נימוס
אפשר שאבחר?|phǒm lûeak dâai mǎi khráp|ผมเลือกได้ไหมครับ|phǒm=אני;*lûeak=לבחור;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס`,
      `כמה לקחת#מבקשים כמות: khǎw או ao, ואחריהן המספר והיחידה. thǎem היא תוספת שהמוכר נותן במתנה.
אפשר חצי קילו?|khǎw khrûeng kì-loo khráp|ขอครึ่งกิโลครับ|khǎw=אפשר לקבל;*khrûeng=חצי;*kì-loo=קילו;khráp=סיומת נימוס
אפשר שני קילו?|khǎw sǎwng kì-loo khráp|ขอสองกิโลครับ|khǎw=אפשר לקבל;*sǎwng=שניים;*kì-loo=קילו;khráp=סיומת נימוס
אקח שלוש שקיות.|ao sǎam thǔng khráp|เอาสามถุงครับ|ao=אקח;*sǎam=שלוש;*thǔng=שקיות;khráp=סיומת נימוס
>זה מתנה ממני.|thǎem hâi|แถมให้|*thǎem=תוספת מתנה;hâi=לתת`,
    ],
  },
  ch03: {
    title: 'קפה קר אצל מלי',
    pages: [
      `מזמינים קפה#yen הוא "קר" ו־ráwn הוא "חם", והם באים אחרי המשקה. nùeng kâew הוא "כוס אחת". rǔe פירושה "או".
אפשר כוס קפה קר?|khǎw kaa-fae yen nùeng kâew khráp|ขอกาแฟเย็นหนึ่งแก้วครับ|khǎw=אפשר לקבל;*kaa-fae=קפה;*yen=קר;nùeng=אחת;kâew=כוס;khráp=סיומת נימוס
אפשר כוס תה קר?|khǎw chaa yen nùeng kâew khráp|ขอชาเย็นหนึ่งแก้วครับ|khǎw=אפשר לקבל;*chaa=תה;*yen=קר;nùeng=אחת;kâew=כוס;khráp=סיומת נימוס
אפשר שתי כוסות קפה חם?|khǎw kaa-fae ráwn sǎwng kâew khráp|ขอกาแฟร้อนสองแก้วครับ|khǎw=אפשר לקבל;*kaa-fae=קפה;*ráwn=חם;*sǎwng=שתיים;kâew=כוסות;khráp=סיומת נימוס
>חם או קר?|ráwn rǔe yen|ร้อนหรือเย็น|*ráwn=חם;rǔe=או;*yen=קר`,
      `איך בדיוק#náwy הוא "מעט" ו־yóe הוא "הרבה". dûay בסוף המשפט הוא "גם".
אפשר פחות מתוק?|wǎan náwy dâai mǎi khráp|หวานน้อยได้ไหมครับ|*wǎan=מתוק;*náwy=מעט;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
אפשר בלי חלב?|mâi sài nom dâai mǎi khráp|ไม่ใส่นมได้ไหมครับ|mâi=לא;sài=לשים;*nom=חלב;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
הרבה קרח, בבקשה.|sài náam-khǎeng yóe khráp|ใส่น้ำแข็งเยอะครับ|sài=לשים;*náam-khǎeng=קרח;*yóe=הרבה;khráp=סיומת נימוס
וגם קש, בבקשה.|khǎw làwt dûay khráp|ขอหลอดด้วยครับ|khǎw=אפשר לקבל;*làwt=קש;dûay=גם;khráp=סיומת נימוס`,
      `כאן או לקחת#בכל מקום ישאלו אותך את השאלה הזאת. kin thîi-nîi הוא "לאכול כאן", ו־klàp bâan הוא "לחזור הביתה".
>כאן או לקחת?|kin thîi-nîi rǔe klàp bâan|กินที่นี่หรือกลับบ้าน|kin=לאכול;*thîi-nîi=כאן;rǔe=או;*klàp=לחזור;*bâan=הביתה
כאן, בבקשה.|kin thîi-nîi khráp|กินที่นี่ครับ|kin=לאכול;*thîi-nîi=כאן;khráp=סיומת נימוס
לקחת, בבקשה.|hàw klàp bâan khráp|ห่อกลับบ้านครับ|*hàw=לארוז;klàp=לחזור;bâan=הביתה;khráp=סיומת נימוס
בשקית, בבקשה.|sài thǔng khráp|ใส่ถุงครับ|sài=לשים;*thǔng=שקית;khráp=סיומת נימוס`,
      `מילים טובות#mâak פירושה "מאוד" ובאה אחרי התואר. joe kan mài הוא "ניפגש שוב".
הקפה טעים מאוד.|kaa-fae à-ràwy mâak khráp|กาแฟอร่อยมากครับ|*kaa-fae=קפה;*à-ràwy=טעים;mâak=מאוד;khráp=סיומת נימוס
חם מאוד היום.|wan-níi ráwn mâak khráp|วันนี้ร้อนมากครับ|*wan-níi=היום;*ráwn=חם;mâak=מאוד;khráp=סיומת נימוס
תודה רבה.|khàwp-khun mâak khráp|ขอบคุณมากครับ|*khàwp-khun=תודה;mâak=מאוד;khráp=סיומת נימוס
נתראה.|joe kan mài khráp|เจอกันใหม่ครับ|*joe=להיפגש;kan=יחד;mài=שוב;khráp=סיומת נימוס`,
    ],
  },
  ch04: {
    title: 'ערב במסעדה עם מלי',
    pages: [
      `מה מומלץ#náe-nam פירושה "להמליץ". an nǎi הוא "איזה מהם". בתשובה שומעים את שם המנה ואחריו à-ràwy mâak.
מה אתה ממליץ?|náe-nam à-rai dii khráp|แนะนำอะไรดีครับ|*náe-nam=להמליץ;à-rai=מה;dii=טוב;khráp=סיומת נימוס
מה מכל אלה טעים?|an nǎi à-ràwy khráp|อันไหนอร่อยครับ|*an=דבר;*nǎi=איזה;à-ràwy=טעים;khráp=סיומת נימוס
זה חריף?|an-níi phèt mǎi khráp|อันนี้เผ็ดไหมครับ|an-níi=זה;*phèt=חריף;mǎi=מילת שאלה;khráp=סיומת נימוס
>הטום יאם שרימפס טעים מאוד.|tôm-yam kûng à-ràwy mâak|ต้มยำกุ้งอร่อยมาก|*tôm-yam=טום יאם;*kûng=שרימפס;à-ràwy=טעים;mâak=מאוד`,
      `מה אני לא אוכל#phǒm הוא "אני" של גבר. pháe פירושה "אלרגי ל־". חשוב לומר את זה לפני שמזמינים.
אני אלרגי לשרימפס.|phǒm pháe kûng khráp|ผมแพ้กุ้งครับ|phǒm=אני;pháe=אלרגי ל;*kûng=שרימפס;khráp=סיומת נימוס
אני אלרגי לבוטנים.|phǒm pháe thùa khráp|ผมแพ้ถั่วครับ|phǒm=אני;pháe=אלרגי ל;*thùa=בוטנים;khráp=סיומת נימוס
אני לא אוכל חזיר.|phǒm mâi kin mǔu khráp|ผมไม่กินหมูครับ|phǒm=אני;mâi=לא;kin=אוכל;*mǔu=חזיר;khráp=סיומת נימוס
>בסדר, בלי שרימפס.|dâai mâi sài kûng|ได้ ไม่ใส่กุ้ง|*dâai=בסדר;mâi=לא;sài=לשים;kûng=שרימפס`,
      `עוד, ומספיק#phôem בסוף הבקשה פירושה "עוד, תוספת". ìik nùeng הוא "עוד אחד". ìm láeo אומרים כשכבר שבעים.
אפשר עוד אורז?|khǎw khâao phôem khráp|ขอข้าวเพิ่มครับ|khǎw=אפשר לקבל;*khâao=אורז;phôem=עוד;khráp=סיומת נימוס
אפשר עוד מים?|khǎw náam phôem khráp|ขอน้ำเพิ่มครับ|khǎw=אפשר לקבל;*náam=מים;phôem=עוד;khráp=סיומת נימוס
אפשר עוד כוס אחת?|khǎw ìik nùeng kâew khráp|ขออีกหนึ่งแก้วครับ|khǎw=אפשר לקבל;*ìik=עוד;*nùeng=אחת;*kâew=כוס;khráp=סיומת נימוס
אני שבע, תודה.|ìm láeo khráp|อิ่มแล้วครับ|*ìm=שבע;láeo=כבר;khráp=סיומת נימוס`,
      `משלמים במסעדה#chék-bin הוא "חשבון". kèp ngoen פירושו "לגבות כסף", וכך מבקשים לשלם במקום פשוט. mâi mii הוא "אין לי".
אפשר חשבון?|chék-bin dâai mǎi khráp|เช็คบิลได้ไหมครับ|*chék-bin=חשבון;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
אפשר לשלם?|kèp ngoen dûay khráp|เก็บเงินด้วยครับ|*kèp=לגבות;*ngoen=כסף;dûay=גם;khráp=סיומת נימוס
מקבלים כרטיס אשראי?|ráp bàt khree-dìt mǎi khráp|รับบัตรเครดิตไหมครับ|*ráp=לקבל;*bàt=כרטיס;*khree-dìt=אשראי;mǎi=מילת שאלה;khráp=סיומת נימוס
אין לי מזומן.|mâi mii ngoen-sòt khráp|ไม่มีเงินสดครับ|mâi=לא;mii=יש;*ngoen-sòt=מזומן;khráp=סיומת נימוס`,
    ],
  },
  ch05: {
    title: 'ארוחת בוקר ברחוב',
    pages: [
      `גדולה או רגילה#phí-sèet היא "מנה גדולה" ו־tham-má-daa היא "מנה רגילה". שתיהן באות אחרי שם המנה. châi הוא "כן".
אקח אורז מטוגן, מנה גדולה.|ao khâao-phàt phí-sèet khráp|เอาข้าวผัดพิเศษครับ|ao=אקח;*khâao-phàt=אורז מטוגן;*phí-sèet=מנה גדולה;khráp=סיומת נימוס
אקח פאד תאי, מנה רגילה.|ao phàt-thai tham-má-daa khráp|เอาผัดไทยธรรมดาครับ|ao=אקח;*phàt-thai=פאד תאי;*tham-má-daa=מנה רגילה;khráp=סיומת נימוס
>מנה גדולה?|phí-sèet mǎi|พิเศษไหม|*phí-sèet=מנה גדולה;mǎi=מילת שאלה
כן, גדולה.|châi phí-sèet khráp|ใช่ พิเศษครับ|*châi=כן;phí-sèet=מנה גדולה;khráp=סיומת נימוס`,
      `מוסיפים#sài ואחריה שם של דבר, ובסוף dûay: "תשים גם את זה". phèt nít-nàwy הוא "קצת חריף".
וגם ביצת עין, בבקשה.|sài khài-daao dûay khráp|ใส่ไข่ดาวด้วยครับ|sài=לשים;*khài-daao=ביצת עין;dûay=גם;khráp=סיומת נימוס
וגם צ׳ילי.|sài phrík dûay khráp|ใส่พริกด้วยครับ|sài=לשים;*phrík=צ׳ילי;dûay=גם;khráp=סיומת נימוס
וגם ליים.|sài má-naao dûay khráp|ใส่มะนาวด้วยครับ|sài=לשים;*má-naao=ליים;dûay=גם;khráp=סיומת נימוס
קצת חריף.|phèt nít-nàwy khráp|เผ็ดนิดหน่อยครับ|*phèt=חריף;nít-nàwy=קצת;khráp=סיומת נימוס`,
      `מחכים#raw פירושה "לחכות" ו־naan הוא "הרבה זמן". kin khâao rǔe yang היא ברכה רגילה: "אכלת כבר?".
צריך לחכות הרבה?|raw naan mǎi khráp|รอนานไหมครับ|*raw=לחכות;*naan=הרבה זמן;mǎi=מילת שאלה;khráp=סיומת נימוס
עוד הרבה זמן?|ìik naan mǎi khráp|อีกนานไหมครับ|*ìik=עוד;naan=הרבה זמן;mǎi=מילת שאלה;khráp=סיומת נימוס
>רגע אחד.|raw páep nueng|รอแป๊บนึง|raw=לחכות;*páep=רגע;*nueng=אחד
>אכלת כבר?|kin khâao rǔe yang|กินข้าวหรือยัง|*kin=לאכול;*khâao=אורז, ארוחה;rǔe=או;yang=עדיין לא`,
      `אחרי האוכל#láeo פירושה "כבר". kin láeo הוא "כבר אכלתי", ו־phaw láeo הוא "מספיק".
אני רעב מאוד.|phǒm hǐu mâak khráp|ผมหิวมากครับ|phǒm=אני;*hǐu=רעב;mâak=מאוד;khráp=סיומת נימוס
מספיק, תודה.|phaw láeo khráp|พอแล้วครับ|*phaw=מספיק;láeo=כבר;khráp=סיומת נימוס
כבר אכלתי.|kin láeo khráp|กินแล้วครับ|*kin=לאכול;láeo=כבר;khráp=סיומת נימוס
נתראה מחר.|joe kan phrûng-níi khráp|เจอกันพรุ่งนี้ครับ|joe=להיפגש;kan=יחד;*phrûng-níi=מחר;khráp=סיומת נימוס`,
    ],
  },
  ch06: {
    title: 'המינימרקט בפינה',
    pages: [
      `בקופה#בקופה שואלים אותך שאלות קצרות. ùn פירושה "לחמם". mâi tâwng הוא "לא צריך".
>לחמם?|ùn mǎi|อุ่นไหม|*ùn=לחמם;mǎi=מילת שאלה
לחמם, בבקשה.|ùn dûay khráp|อุ่นด้วยครับ|*ùn=לחמם;dûay=גם;khráp=סיומת נימוס
לא צריך לחמם.|mâi tâwng ùn khráp|ไม่ต้องอุ่นครับ|*mâi=לא;*tâwng=צריך;ùn=לחמם;khráp=סיומת נימוס
וגם כף, בבקשה.|khǎw cháwn dûay khráp|ขอช้อนด้วยครับ|khǎw=אפשר לקבל;*cháwn=כף;dûay=גם;khráp=סיומת נימוס`,
      `שקית#ráp פירושה "לקבל". mâi ao הוא "לא רוצה". yài הוא "גדול" ובא אחרי השם.
>רוצה שקית?|ráp thǔng mǎi|รับถุงไหม|ráp=לקבל;*thǔng=שקית;mǎi=מילת שאלה
לא צריך שקית.|mâi ao thǔng khráp|ไม่เอาถุงครับ|*mâi=לא;ao=לקחת;thǔng=שקית;khráp=סיומת נימוס
בלי קש, תודה.|mâi ao làwt khráp|ไม่เอาหลอดครับ|mâi=לא;ao=לקחת;*làwt=קש;khráp=סיומת נימוס
אפשר שקית גדולה?|khǎw thǔng yài khráp|ขอถุงใหญ่ครับ|khǎw=אפשר לקבל;thǔng=שקית;*yài=גדולה;khráp=סיומת נימוס`,
      `איפה זה#yùu פירושה "נמצא". trong-nǎi הוא "איפה בדיוק", ו־trong-nán הוא "שם".
איפה המים הקרים?|náam yen yùu trong-nǎi khráp|น้ำเย็นอยู่ตรงไหนครับ|*náam=מים;*yen=קרים;yùu=נמצא;trong-nǎi=איפה;khráp=סיומת נימוס
איפה השירותים?|hâwng-náam yùu trong-nǎi khráp|ห้องน้ำอยู่ตรงไหนครับ|*hâwng-náam=שירותים;yùu=נמצא;trong-nǎi=איפה;khráp=סיומת נימוס
>שם.|yùu trong-nán|อยู่ตรงนั้น|yùu=נמצא;*trong-nán=שם
איפה המטענים?|thîi-cháat yùu trong-nǎi khráp|ที่ชาร์จอยู่ตรงไหนครับ|*thîi-cháat=מטען;yùu=נמצא;trong-nǎi=איפה;khráp=סיומת נימוס`,
      `משלמים בחנות#mâi mii הוא "אין לי". mâi pen rai היא התשובה הכי נפוצה בתאילנד: "לא נורא".
אין לי כסף קטן.|mâi mii ngoen yâwy khráp|ไม่มีเงินย่อยครับ|mâi=לא;mii=יש;*ngoen=כסף;*yâwy=קטן;khráp=סיומת נימוס
מקבלים כרטיס?|ráp bàt mǎi khráp|รับบัตรไหมครับ|ráp=לקבל;*bàt=כרטיס;mǎi=מילת שאלה;khráp=סיומת נימוס
>לא נורא.|mâi pen rai|ไม่เป็นไร|*mâi=לא;*pen=להיות;*rai=משהו
בסדר, תודה.|oo-khee khàwp-khun khráp|โอเค ขอบคุณครับ|*oo-khee=בסדר;khàwp-khun=תודה;khráp=סיומת נימוס`,
    ],
  },
  ch07: {
    title: 'דג לארוחת ערב',
    pages: [
      `טרי?#sòt פירושה "טרי". tua היא המילה שסופרים בה דגים וחיות, ו־tua níi הוא "זה".
הדג טרי?|plaa sòt mǎi khráp|ปลาสดไหมครับ|*plaa=דג;sòt=טרי;mǎi=מילת שאלה;khráp=סיומת נימוס
הסרטנים טריים?|puu sòt mǎi khráp|ปูสดไหมครับ|*puu=סרטן;sòt=טרי;mǎi=מילת שאלה;khráp=סיומת נימוס
>טרי מאוד.|sòt mâak|สดมาก|*sòt=טרי;mâak=מאוד
הדג הזה טרי?|plaa tua níi sòt mǎi khráp|ปลาตัวนี้สดไหมครับ|plaa=דג;*tua=אחד (חיה);*níi=הזה;sòt=טרי;mǎi=מילת שאלה;khráp=סיומת נימוס`,
      `מחיר לכל אחד#tua lá הוא "לכל אחד" כשמדובר בדג או בסרטן. kì-loo lá הוא "לכל קילו". ráwy הוא "מאה".
כמה עולה אחד?|tua lá thâo-rài khráp|ตัวละเท่าไหร่ครับ|*tua=אחד;lá=לכל;thâo-rài=כמה;khráp=סיומת נימוס
כמה עולה סרטן אחד?|puu tua lá thâo-rài khráp|ปูตัวละเท่าไหร่ครับ|*puu=סרטן;tua=אחד;lá=לכל;thâo-rài=כמה;khráp=סיומת נימוס
כמה עולה קילו שרימפס?|kûng kì-loo lá thâo-rài khráp|กุ้งกิโลละเท่าไหร่ครับ|*kûng=שרימפס;*kì-loo=קילו;lá=לכל;thâo-rài=כמה;khráp=סיומת נימוס
>מאתיים כל אחד.|tua lá sǎwng ráwy|ตัวละสองร้อย|tua=אחד;lá=לכל;*sǎwng=שתיים;*ráwy=מאות`,
      `מבשלים לך#tham פירושה "להכין". nûeng הוא "מאודה" ו־thâwt הוא "מטוגן". dâai sì היא תשובה חמה: "בטח שאפשר".
אפשר להכין דג מאודה בליים?|tham plaa nûeng má-naao dâai mǎi khráp|ทำปลานึ่งมะนาวได้ไหมครับ|tham=להכין;*plaa=דג;*nûeng=מאודה;*má-naao=ליים;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
אפשר לטגן אותו?|thâwt dâai mǎi khráp|ทอดได้ไหมครับ|*thâwt=לטגן;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
אפשר להכין ממנו טום יאם?|tham tôm-yam dâai mǎi khráp|ทำต้มยำได้ไหมครับ|tham=להכין;*tôm-yam=טום יאם;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
>בטח שאפשר.|dâai sì|ได้สิ|*dâai=אפשר;sì=בטח`,
      `בוחרים דג#yài הוא "גדול" ו־lék הוא "קטן". kwàa níi הוא "יותר מזה". phaeng koen pai הוא "יקר מדי".
אקח את הדג הזה.|ao tua níi khráp|เอาตัวนี้ครับ|ao=אקח;*tua=אחד;*níi=הזה;khráp=סיומת נימוס
אקח את הגדול.|ao tua yài khráp|เอาตัวใหญ่ครับ|ao=אקח;tua=אחד;*yài=גדול;khráp=סיומת נימוס
אפשר אחד קטן יותר?|khǎw tua lék kwàa níi khráp|ขอตัวเล็กกว่านี้ครับ|khǎw=אפשר לקבל;tua=אחד;*lék=קטן;*kwàa=יותר מ;níi=זה;khráp=סיומת נימוס
יקר מדי.|phaeng koen pai khráp|แพงเกินไปครับ|*phaeng=יקר;*koen=יותר מדי;pai=(מדי);khráp=סיומת נימוס`,
    ],
  },
  ch08: {
    title: 'דודה נוי מדברת מהר',
    pages: [
      `לאט, בבקשה#phûut פירושה "לדבר". cháa-cháa הוא "לאט". ìik thii הוא "עוד פעם".
אפשר לדבר לאט?|phûut cháa-cháa dâai mǎi khráp|พูดช้าๆ ได้ไหมครับ|phûut=לדבר;*cháa-cháa=לאט;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
אפשר לומר שוב?|phûut ìik thii dâai mǎi khráp|พูดอีกทีได้ไหมครับ|phûut=לדבר;*ìik=עוד;*thii=פעם;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
אפשר לכתוב לי את זה?|khǐan hâi nàwy dâai mǎi khráp|เขียนให้หน่อยได้ไหมครับ|*khǐan=לכתוב;hâi=בשביל;nàwy=קצת;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
לא שמעתי.|phǒm mâi dâai yin khráp|ผมไม่ได้ยินครับ|phǒm=אני;*mâi=לא;*dâai=(הצלחתי);*yin=לשמוע;khráp=סיומת נימוס`,
      `כמה אני יודע#phǒm הוא "אני". nít-nàwy הוא "קצת". kèng mâak היא מחמאה שתשמע הרבה: "כל הכבוד".
אני מדבר קצת תאית.|phǒm phûut thai dâai nít-nàwy khráp|ผมพูดไทยได้นิดหน่อยครับ|phǒm=אני;phûut=מדבר;thai=תאית;dâai=יכול;*nít-nàwy=קצת;khráp=סיומת נימוס
אני לומד תאית.|phǒm rian phaa-sǎa thai khráp|ผมเรียนภาษาไทยครับ|phǒm=אני;*rian=לומד;phaa-sǎa=שפה;thai=תאית;khráp=סיומת נימוס
אני לא מבין.|phǒm mâi khâo-jai khráp|ผมไม่เข้าใจครับ|phǒm=אני;*mâi=לא;*khâo-jai=מבין;khráp=סיומת נימוס
>כל הכבוד!|kèng mâak|เก่งมาก|*kèng=מוכשר;mâak=מאוד`,
      `מה זה#à-rai היא "מה", והיא באה בסוף. nîi khue הוא "זה הוא". plae wâa הוא "פירושו".
מה זה אומר?|plae wâa à-rai khráp|แปลว่าอะไรครับ|*plae=לתרגם;*wâa=ש;à-rai=מה;khráp=סיומת נימוס
איך קוראים לזה בתאית?|an-níi phaa-sǎa thai rîak wâa à-rai khráp|อันนี้ภาษาไทยเรียกว่าอะไรครับ|an-níi=זה;*phaa-sǎa=שפה;*thai=תאית;*rîak=לקרוא;wâa=ש;à-rai=מה;khráp=סיומת נימוס
מה זה?|nîi khue à-rai khráp|นี่คืออะไรครับ|*nîi=זה;*khue=הוא;à-rai=מה;khráp=סיומת נימוס
>זה עוף.|nîi khue kài|นี่คือไก่|nîi=זה;khue=הוא;*kài=עוף`,
      `הבנתי#láeo בסוף המשפט פירושה "כבר": khâo-jai láeo, "עכשיו הבנתי". mâi rúu הוא "לא יודע".
עכשיו הבנתי.|khâo-jai láeo khráp|เข้าใจแล้วครับ|khâo-jai=מבין;*láeo=כבר;khráp=סיומת נימוס
תודה על העזרה.|khàwp-khun thîi chûay khráp|ขอบคุณที่ช่วยครับ|khàwp-khun=תודה;thîi=ש;*chûay=לעזור;khráp=סיומת נימוס
אני לא יודע.|phǒm mâi rúu khráp|ผมไม่รู้ครับ|phǒm=אני;mâi=לא;*rúu=יודע;khráp=סיומת נימוס
אני מבין.|phǒm khâo-jai khráp|ผมเข้าใจครับ|phǒm=אני;*khâo-jai=מבין;khráp=סיומת נימוס`,
    ],
  },
  ch09: {
    title: 'טרמפ עם לק',
    pages: [
      `כמה עד שם#pai פירושה "לנסוע ל־". אומרים pai, את המקום, ו־thâo-rài. המחיר נסגר לפני שעולים.
כמה עד השוק?|pai tà-làat thâo-rài khráp|ไปตลาดเท่าไหร่ครับ|pai=לנסוע ל;*tà-làat=שוק;thâo-rài=כמה;khráp=סיומת נימוס
כמה עד החוף?|pai chaai-hàat thâo-rài khráp|ไปชายหาดเท่าไหร่ครับ|pai=לנסוע ל;*chaai-hàat=חוף;thâo-rài=כמה;khráp=סיומת נימוס
>ארבעים באט.|sìi-sìp bàat|สี่สิบบาท|*sìi-sìp=ארבעים;bàat=באט
בסדר, נוסעים.|oo-khee pai khráp|โอเค ไปครับ|*oo-khee=בסדר;*pai=נוסעים;khráp=סיומת נימוס`,
      `לאט#khàp פירושה "לנהוג". rá-wang הוא "זהירות". mâi mii pan-hǎa הוא "אין בעיה".
אפשר לנסוע לאט?|khàp cháa-cháa dâai mǎi khráp|ขับช้าๆ ได้ไหมครับ|*khàp=לנהוג;*cháa-cháa=לאט;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
קצת יותר לאט, בבקשה.|khàp cháa-cháa nàwy khráp|ขับช้าๆ หน่อยครับ|khàp=לנהוג;cháa-cháa=לאט;*nàwy=קצת;khráp=סיומת נימוס
זהירות, בבקשה.|rá-wang dûay khráp|ระวังด้วยครับ|*rá-wang=להיזהר;dûay=גם;khráp=סיומת נימוס
>אין בעיה.|mâi mii pan-hǎa|ไม่มีปัญหา|mâi=לא;mii=יש;*pan-hǎa=בעיה`,
      `לאן לפנות#líao פירושה "לפנות". sáai הוא שמאל, khwǎa הוא ימין, ו־trong pai הוא ישר.
שמאלה כאן.|líao sáai trong-níi khráp|เลี้ยวซ้ายตรงนี้ครับ|líao=לפנות;*sáai=שמאלה;trong-níi=כאן;khráp=סיומת נימוס
ימינה.|líao khwǎa khráp|เลี้ยวขวาครับ|líao=לפנות;*khwǎa=ימינה;khráp=סיומת נימוס
ישר.|trong pai khráp|ตรงไปครับ|*trong=ישר;*pai=ללכת;khráp=סיומת נימוס
הלכתי לאיבוד.|phǒm lǒng thaang khráp|ผมหลงทางครับ|phǒm=אני;*lǒng=לאבד;*thaang=דרך;khráp=סיומת נימוס`,
      `מגיעים#jàwt פירושה "לעצור". thǔeng láeo הוא "הגענו". sòng הוא "להוריד מישהו".
עצור כאן.|jàwt trong-níi khráp|จอดตรงนี้ครับ|*jàwt=לעצור;trong-níi=כאן;khráp=סיומת נימוס
הגענו.|thǔeng láeo khráp|ถึงแล้วครับ|*thǔeng=להגיע;láeo=כבר;khráp=סיומת נימוס
אפשר להוריד אותי כאן?|sòng trong-níi dâai mǎi khráp|ส่งตรงนี้ได้ไหมครับ|*sòng=להוריד;trong-níi=כאן;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
הנה ארבעים באט.|nîi sìi-sìp bàat khráp|นี่สี่สิบบาทครับ|*nîi=הנה;sìi-sìp=ארבעים;bàat=באט;khráp=סיומת נימוס`,
    ],
  },
  ch10: {
    title: 'סונגטאו לחוף',
    pages: [
      `לאן נוסעים#pai, המקום, ו־mǎi: "נוסעים ל...?". khûen maa הוא "עלה".
אתה נוסע לחוף?|pai chaai-hàat mǎi khráp|ไปชายหาดไหมครับ|pai=לנסוע ל;*chaai-hàat=חוף;mǎi=מילת שאלה;khráp=סיומת נימוס
אתה נוסע לשדה התעופה?|pai sà-nǎam-bin mǎi khráp|ไปสนามบินไหมครับ|pai=לנסוע ל;*sà-nǎam-bin=שדה תעופה;mǎi=מילת שאלה;khráp=סיומת נימוס
אפשר להגיע למלון הזה?|pai rong-raem níi dâai mǎi khráp|ไปโรงแรมนี้ได้ไหมครับ|pai=לנסוע ל;*rong-raem=מלון;níi=הזה;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
>כן, עלה.|pai khûen maa|ไป ขึ้นมา|pai=נוסעים;*khûen=לעלות;*maa=לבוא`,
      `כמה זמן#klai הוא "רחוק". naan הוא "הרבה זמן". kìi naa-thii הוא "כמה דקות".
זה רחוק?|klai mǎi khráp|ไกลไหมครับ|*klai=רחוק;mǎi=מילת שאלה;khráp=סיומת נימוס
זה לוקח הרבה זמן?|chái wee-laa naan mǎi khráp|ใช้เวลานานไหมครับ|*chái=להשתמש;*wee-laa=זמן;*naan=הרבה;mǎi=מילת שאלה;khráp=סיומת נימוס
כמה דקות?|kìi naa-thii khráp|กี่นาทีครับ|*kìi=כמה;*naa-thii=דקות;khráp=סיומת נימוס
>עשרים דקות.|yîi-sìp naa-thii|ยี่สิบนาที|*yîi-sìp=עשרים;naa-thii=דקות`,
      `יורדים#thǔeng הוא "להגיע". bàwk הוא "להגיד". long הוא "לרדת". châi mǎi בסוף הוא "נכון?".
אפשר להגיד לי כשמגיעים לחוף?|thǔeng chaai-hàat láeo bàwk nàwy dâai mǎi khráp|ถึงชายหาดแล้วบอกหน่อยได้ไหมครับ|*thǔeng=להגיע;chaai-hàat=חוף;láeo=כבר;*bàwk=להגיד;nàwy=קצת;dâai=אפשר;mǎi=מילת שאלה;khráp=סיומת נימוס
אני יורד כאן.|long trong-níi khráp|ลงตรงนี้ครับ|*long=לרדת;trong-níi=כאן;khráp=סיומת נימוס
>הגענו לחוף.|thǔeng chaai-hàat láeo|ถึงชายหาดแล้ว|thǔeng=להגיע;*chaai-hàat=חוף;láeo=כבר
עשרים באט, נכון?|yîi-sìp bàat châi mǎi khráp|ยี่สิบบาทใช่ไหมครับ|yîi-sìp=עשרים;bàat=באט;*châi=נכון;mǎi=מילת שאלה;khráp=סיומת נימוס`,
      `באיזו שעה#kìi moong הוא "באיזו שעה", והוא בא בסוף. klàp הוא "לחזור" ו־pòet הוא "להיפתח".
באיזו שעה יש הסעה חזרה?|rót klàp kìi moong khráp|รถกลับกี่โมงครับ|*rót=רכב;*klàp=לחזור;kìi=כמה;moong=שעה;khráp=סיומת נימוס
באיזו שעה נפגשים?|joe kan kìi moong khráp|เจอกันกี่โมงครับ|*joe=להיפגש;*kan=יחד;kìi=כמה;moong=שעה;khráp=סיומת נימוס
>בשש בערב.|hòk moong yen|หกโมงเย็น|*hòk=שש;moong=שעה;*yen=ערב
באיזו שעה השוק נפתח?|tà-làat pòet kìi moong khráp|ตลาดเปิดกี่โมงครับ|*tà-làat=שוק;*pòet=להיפתח;kìi=כמה;moong=שעה;khráp=סיומת נימוס`,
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
export function comicQuiz(cs: ComicState, lines: ComicLine[], count = 8, rnd: () => number = Math.random): ComicLine[] {
  const weight = (l: ComicLine) => { const m = cs.marks[l.id]; return m ? (m.no > m.ok ? 0 : 1) * 1e6 + m.last : -1; };
  return lines.map((l) => ({ l, w: weight(l), r: rnd() })).sort((a, b) => a.w - b.w || a.r - b.r).slice(0, count).map((x) => x.l).sort(() => rnd() - 0.5);
}
/** Two other sentences to choose between: from the same page first, since those are the easiest to confuse. */
export function comicOptions(line: ComicLine, lines: ComicLine[], rnd: () => number = Math.random): ComicLine[] {
  const all = lines.filter((l) => l.id !== line.id);
  const same = all.filter((l) => l.chapter === line.chapter && l.page === line.page).sort(() => rnd() - 0.5);
  const other = all.filter((l) => !(l.chapter === line.chapter && l.page === line.page)).sort(() => rnd() - 0.5);
  return [line, same[0] ?? other[1], other[0] ?? same[1]].sort(() => rnd() - 0.5);
}
export function markComic(cs: ComicState, id: string, ok: boolean, today: number): ComicState {
  const m = cs.marks[id] ?? { ok: 0, no: 0, last: 0 };
  return { ...cs, marks: { ...cs.marks, [id]: { ok: m.ok + (ok ? 1 : 0), no: m.no + (ok ? 0 : 1), last: today } } };
}
export const linesOf = (chapters: ComicChapter[]) => chapters.flatMap((c) => c.pages.flatMap((p) => p.lines));
/** Sentences answered right more often than wrong. */
export const comicKnown = (cs: ComicState, lines: ComicLine[]) => lines.filter((l) => { const m = cs.marks[l.id]; return m && m.ok > m.no; }).length;
/** The chapters already read, and the next one to read, if any is left. */
export const readChapters = (cs: ComicState) => COMIC_CHAPTERS.filter((c) => cs.read[c.id] !== undefined);
export const nextChapter = (cs: ComicState): ComicChapter | undefined => COMIC_CHAPTERS.find((c) => cs.read[c.id] === undefined);
