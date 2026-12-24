// Chapter 1, "ערב ראשון אצל דודה נוי". Usage: node scripts/comics/ch01.mjs <out dir> [page]
import fs from 'node:fs';
import { C, P, R, at, awning, bubble, burst, dish, g, limb, ol, page, person, shadow, tokki } from './lib.mjs';

const frame = (x, y, k, rot = 0, hi = false) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-64" y="-50" width="128" height="100" fill="${C.cream}" ${ol(hi ? 7 : 4, hi ? C.red : C.ink)}/>${dish(0, 4, k)}</g>`;
const stallWall = (w, h, col = '#5A4A78') => `<rect width="${w}" height="${h}" fill="${col}"/>${awning(-20, 0, w + 40, 56, Math.round(w / 110))}`;
const pig = (x, y, s = 1) => g(at(x, y, s), `<circle r="34" fill="#F4A7B9" ${ol(4)}/><path d="M-26 -24 l-10 -18 l20 6z M26 -24 l10 -18 l-20 6z" fill="#F4A7B9" ${ol(3.5)}/><ellipse cx="0" cy="10" rx="16" ry="11" fill="#E88CA2" ${ol(3)}/><circle cx="-6" cy="10" r="2.6" fill="${C.ink}"/><circle cx="6" cy="10" r="2.6" fill="${C.ink}"/><circle cx="-12" cy="-8" r="3.4" fill="${C.ink}"/><circle cx="12" cy="-8" r="3.4" fill="${C.ink}"/>`);
const bigBowl = (x, y, s = 1) => g(at(x, y, s), `<path d="M-90 0 h180 q-8 80 -90 84 q-82 -4 -90 -84z" fill="#fff" ${ol(5)}/><path d="M-70 52 h140" stroke="#6FA8C9" stroke-width="7"/><ellipse cx="0" cy="0" rx="90" ry="20" fill="#E9B872" ${ol(5)}/><path d="M-60 -2 q14 -14 28 0 t28 0 t28 0 t28 0" fill="none" stroke="#F6E7B0" stroke-width="7" stroke-linecap="round"/><ellipse cx="-30" cy="-6" rx="20" ry="9" fill="#E8A0A8" ${ol(3)}/><ellipse cx="24" cy="-8" rx="20" ry="9" fill="#E8A0A8" ${ol(3)}/><path d="M56 -4 q8 -12 16 -4" fill="none" stroke="${C.leaf}" stroke-width="6" stroke-linecap="round"/>`);

const greens = (x, y, s = 1) => g(at(x, y, s), [-30, -10, 10, 30].map((dx, i) => `<path d="M${dx} 40 Q${dx - 30} -10 ${dx + (i - 1.5) * 14} -60 Q${dx + 34} -10 ${dx} 40Z" fill="${i % 2 ? C.leaf : '#5BAA5E'}" ${ol(4)}/><path d="M${dx} 40 L${dx + (i - 1.5) * 10} -40" ${ol(2.5, C.leafD)}/>`).join('') + `<path d="M-34 30 h68" ${ol(8, '#C9A15B')}/>`);
const ladle = (x, y, s = 1, rot = 0) => g(at(x, y, s, false, rot), `<path d="M0 0 L-150 -20" ${ol(9, C.steelS)}/><path d="M-36 0 a36 26 0 0 0 72 0z" fill="${C.steel}" ${ol(4.5)}/><path d="M-30 0 q30 -44 60 0z" fill="${C.red}" ${ol(4)}/>`);
const egg = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${17 * s}" ry="${22 * s}" fill="#FBF3E4" ${ol(3.5)}/>`;
const basket = (x, y, s = 1) => g(at(x, y, s), egg(-34, -22) + egg(0, -30) + egg(34, -22) + egg(-16, -8) + egg(18, -8) + `<path d="M-70 -10 h140 l-14 60 h-112z" fill="#C9A15B" ${ol(4.5)}/><path d="M-62 10 h124 M-56 30 h112" stroke="${C.woodS}" stroke-width="4"/>`);
const wallet = (x, y, s = 1, rot = 0) => g(at(x, y, s, false, rot), `<rect x="-44" y="-30" width="88" height="60" rx="8" fill="#7A4E2E" ${ol(4.5)}/><path d="M-44 -8 h88" ${ol(3)}/><rect x="-30" y="-44" width="56" height="20" fill="#9CC79A" ${ol(3)}/>`);
const belly = `<ellipse cx="0" cy="190" rx="86" ry="62" fill="url(#leaf)" ${ol()}/>`;

export const PAGES = {
  2: {
    layout: 'four',
    lines: [
      { he: 'אני אקח את זה.', tr: 'ao an-níi khráp', th: 'เอาอันนี้ครับ', words: [['ao', 'אקח'], ['an-níi', 'את זה', 1], ['khráp', 'סיומת נימוס']] },
      { he: 'אקח מרק אטריות עם חזיר.', tr: 'ao kǔay-tǐao mǔu khráp', th: 'เอาก๋วยเตี๋ยวหมูครับ', words: [['ao', 'אקח'], ['kǔay-tǐao', 'מרק אטריות', 1], ['mǔu', 'חזיר', 1], ['khráp', 'סיומת נימוס']] },
      { he: 'אקח שתי מנות.', tr: 'ao sǎwng jaan khráp', th: 'เอาสองจานครับ', words: [['ao', 'אקח'], ['sǎwng', 'שתיים', 1], ['jaan', 'צלחות / מנות', 1], ['khráp', 'סיומת נימוס']] },
      { he: 'לא, תודה.', tr: 'mâi ao khráp', th: 'ไม่เอาครับ', words: [['mâi', 'לא', 1], ['ao', 'אקח'], ['khráp', 'סיומת נימוס']] },
    ],
    panels: [
      // 1: Ben points at a picture on the wall
      (w, h) => stallWall(w, h)
        + P.lantern(60, 130, 20) + P.lantern(1020, 120, 20)
        + frame(450, 262, 0, -3, true) + frame(610, 250, 1, 2) + frame(770, 262, 3, -2)
        + g(at(930, 250, 0.62), person('noi', { l: 'hold', r: 'chin', face: { eyes: 'open', mouth: 'smile', look: [-3, 0] }, extra: { towel: true } }))
        + P.counter(330, 400, 760, 180) + P.pot(1010, 372, 0.6) + P.steam(1000, 360, 0.7)
        + g(at(660, 384, 0.5), tokki({ look: -3 }))
        + shadow(210, 528, 110) + g(at(210, 196, 0.72), person('ben', { r: ['M74 100 Q150 120 240 92', [252, 88], 78, 'point'], l: 'hip', legs: 'stand', tote: true, face: { mouth: 'smile', look: [5, -2] } })),
      // 2: noodle soup with pork
      (w, h) => stallWall(w, h, '#4B3F6E')
        + P.sign(100, 370, 120, 110, pig(100, 370, 1.1))
        + g(at(190, 540, 1.05), person('noi', { l: ['M-74 100 Q-110 190 -30 230', [-20, 236], 60, 'hold'], r: ['M74 100 Q130 190 150 230', [150, 238], -60, 'hold'], legs: 'none', face: { eyes: 'squint', mouth: 'grin' } }))
        + P.counter(-10, 850, w + 20, 300)
        + P.steam(230, 730, 1.3) + bigBowl(250, 780, 1.3)
        + g(at(60, 832, 0.6), tokki({ look: 3, mouth: 'o' }))
        + g(at(390, 800, 0.8, true), person('ben', { r: 'point', l: 'down', legs: 'none', face: { mouth: 'open', look: [5, 2] } })),
      // 3: two plates
      (w, h) => stallWall(w, h, '#5A4A78') + P.lantern(530, 330, 22)
        + g(at(330, 560, 1.2), person('ben', { r: 'two', l: 'down', legs: 'none', face: { mouth: 'grin', look: [-3, 0], blush: true } }))
        + P.counter(-10, 900, w + 20, 280)
        + P.plate(200, 890, 1.8, '#F4D58D', 22) + P.plate(440, 890, 1.8, '#F4D58D', 22)
        + P.steam(190, 836, 0.8) + P.steam(430, 836, 0.8)
        + g(at(320, 884, 0.55), tokki({ look: 0 })),
      // 4: no more, thanks
      (w, h) => stallWall(w, h, '#4B3F6E') + P.lantern(70, 150, 20) + P.lantern(1010, 150, 20)
        + g(at(250, 240, 0.74), person('noi', { r: 'offer', l: 'hip', legs: 'none', face: { eyes: 'squint', mouth: 'grin' } }))
        + bigBowl(410, 290, 0.75) + P.steam(396, 266, 0.7)
        + g(at(840, 262, 0.74, true), person('ben', { r: 'stop', l: 'belly', legs: 'none', face: { mouth: 'wavy', brows: 'worried', look: [4, 2], sweat: 1 } }))
        + P.counter(-10, 430, w + 20, 140)
        + P.bowl(570, 396, 1.0, '#E9E4D8') + P.bowl(570, 374, 1.0, '#E9E4D8') + P.bowl(570, 352, 1.0, '#E9E4D8')
        + g(at(680, 410, 0.6), tokki({ eyes: 'closed', mouth: 'flat' })),
    ],
    text: () => `<g>${bubble(250, 14, 540, 300, 160, ['אני אקח את זה.'], [`ao ${R('an-níi')} khráp`], 42, 29)}</g>
      <g>${bubble(22, 600, 524, 400, 1290, ['אקח מרק אטריות', 'עם חזיר.'], [`ao ${R('kǔay-tǐao mǔu')} khráp`], 40, 28)}</g>
      <g>${bubble(624, 600, 436, 830, 1000, ['אקח שתי מנות.'], [`ao ${R('sǎwng jaan')} khráp`], 38, 27)}</g>
      <g>${bubble(470, 1652, 400, 800, 1836, ['לא, תודה.'], [`${R('mâi')} ao khráp`], 42, 29)}</g>`,
  },
  3: {
    layout: 'four',
    lines: [
      { he: 'בלי צ׳ילי, בבקשה.', tr: 'mâi sài phrík khráp', th: 'ไม่ใส่พริกครับ', words: [['mâi', 'לא'], ['sài', 'לשים'], ['phrík', 'צ׳ילי', 1], ['khráp', 'סיומת נימוס']] },
      { he: 'בלי ירקות.', tr: 'mâi sài phàk khráp', th: 'ไม่ใส่ผักครับ', words: [['mâi', 'לא'], ['sài', 'לשים'], ['phàk', 'ירקות', 1], ['khráp', 'סיומת נימוס']] },
      { he: 'בלי קרח.', tr: 'mâi sài náam-khǎeng khráp', th: 'ไม่ใส่น้ำแข็งครับ', words: [['mâi', 'לא'], ['sài', 'לשים'], ['náam-khǎeng', 'קרח', 1], ['khráp', 'סיומת נימוס']] },
      { he: 'וגם ביצה, בבקשה.', tr: 'sài khài dûay khráp', th: 'ใส่ไข่ด้วยครับ', words: [['sài', 'לשים'], ['khài', 'ביצה', 1], ['dûay', 'גם'], ['khráp', 'סיומת נימוס']] },
    ],
    panels: [
      // 1: no chili
      (w, h) => stallWall(w, h)
        + P.jar(760, 250, 0.9) + P.jar(840, 250, 0.9, '#E8743B') + P.jar(920, 250, 0.9, '#B83A2C') + `<path d="M700 262 h280" ${ol(8, C.woodS)}/>`
        + g(at(560, 250, 0.7), person('noi', { r: ['M74 100 Q10 150 -60 170', [-70, 172], -90, 'hold'], l: 'hip', legs: 'none', face: { eyes: 'wide', mouth: 'o', look: [-3, 0], brows: 'up' }, extra: { towel: true } }))
        + ladle(470, 372, 0.9, 20)
        + P.counter(330, 420, 760, 160) + P.bowl(400, 420, 1.2)
        + shadow(210, 528, 110) + g(at(210, 196, 0.72), person('ben', { r: 'stop', l: 'down', legs: 'stand', tote: true, face: { mouth: 'o', brows: 'worried', look: [5, 0], sweat: 1 } }))
        + g(at(660, 404, 0.5), tokki({ look: -3, mouth: 'o' })),
      // 2: no vegetables
      (w, h) => stallWall(w, h, '#4B3F6E')
        + g(at(170, 540, 1.05), person('noi', { l: 'hip', r: ['M74 100 Q130 150 150 60', [152, 50], 0, 'hold'], legs: 'none', face: { eyes: 'open', mouth: 'smile', look: [3, 0] } }))
        + greens(330, 520, 1.5)
        + P.counter(-10, 850, w + 20, 300) + P.bowl(120, 846, 1.5)
        + g(at(390, 800, 0.8, true), person('ben', { r: 'stop', l: 'down', legs: 'none', face: { mouth: 'wavy', brows: 'worried', look: [5, 0] } }))
        + g(at(250, 834, 0.6), tokki({ look: 3 })),
      // 3: no ice
      (w, h) => stallWall(w, h, '#5A4A78') + P.lantern(540, 330, 22)
        + g(at(330, 560, 1.2), person('ben', { r: 'stop', l: ['M-74 100 Q-150 200 -120 300', [-118, 312], 180, 'open'], legs: 'none', face: { mouth: 'smile', look: [-4, 2] } }))
        + P.counter(-10, 900, w + 20, 280)
        + P.glass(190, 760, 1.4, '#C9905A', 110)
        + `<g transform="translate(470 850)"><path d="M-60 0 h120 l-10 60 h-100z" fill="${C.steel}" ${ol(4.5)}/>${[[-30, -16, -10], [0, -24, 8], [30, -14, 16]].map(([x, y, r]) => `<rect x="${x - 18}" y="${y - 18}" width="36" height="36" rx="6" fill="#D6F0FA" ${ol(3.5)} transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`
        + g(at(330, 884, 0.55), tokki({ look: 3 })),
      // 4: and an egg too
      (w, h) => stallWall(w, h, '#4B3F6E') + P.lantern(70, 150, 20) + P.lantern(1010, 150, 20)
        + g(at(820, 240, 0.74), person('noi', { r: 'down', l: ['M74 100 Q130 120 150 50', [152, 40], 0, 'hold'], legs: 'none', face: { eyes: 'squint', mouth: 'grin' } }))
        + egg(708, 250, 1.3)
        + g(at(250, 262, 0.74), person('ben', { r: 'point', l: 'thumb', legs: 'none', face: { mouth: 'grin', look: [5, 2] } }))
        + P.counter(-10, 430, w + 20, 140)
        + basket(520, 400, 1.1) + P.wok(700, 420, 0.8)
        + g(at(400, 410, 0.6), tokki({ look: 3 })),
    ],
    text: () => `<g>${bubble(300, 14, 520, 330, 176, ['בלי צ׳ילי, בבקשה.'], [`mâi sài ${R('phrík')} khráp`], 42, 29)}</g>
      <g>${bubble(22, 600, 480, 400, 1290, ['בלי ירקות.'], [`mâi sài ${R('phàk')} khráp`], 42, 29)}</g>
      <g>${bubble(624, 600, 436, 830, 1000, ['בלי קרח.'], [`mâi sài ${R('náam-khǎeng')}`, 'khráp'], 40, 27)}</g>
      <g>${bubble(40, 1652, 480, 260, 1836, ['וגם ביצה, בבקשה.'], [`sài ${R('khài')} dûay khráp`], 40, 28)}</g>`,
  },
  4: {
    layout: 'four',
    lines: [
      { he: 'כמה עולה מנה?', tr: 'jaan lá thâo-rài khráp', th: 'จานละเท่าไหร่ครับ', words: [['jaan', 'מנה', 1], ['lá', 'לכל'], ['thâo-rài', 'כמה'], ['khráp', 'סיומת נימוס']] },
      { he: 'כמה הכול ביחד?', tr: 'tháng-mòt thâo-rài khráp', th: 'ทั้งหมดเท่าไหร่ครับ', words: [['tháng-mòt', 'הכול', 1], ['thâo-rài', 'כמה'], ['khráp', 'סיומת נימוס']] },
      { he: 'חמישים באט.', tr: 'hâa-sìp bàat', th: 'ห้าสิบบาท', who: 'noi', words: [['hâa-sìp', 'חמישים', 1], ['bàat', 'באט']] },
      { he: 'טעים מאוד.', tr: 'à-ràwy mâak khráp', th: 'อร่อยมากครับ', words: [['à-ràwy', 'טעים', 1], ['mâak', 'מאוד'], ['khráp', 'סיומת נימוס']] },
    ],
    panels: [
      // 1: how much is a plate
      (w, h) => stallWall(w, h)
        + P.lantern(60, 130, 20) + P.lantern(1020, 120, 20)
        + g(at(880, 250, 0.66), person('noi', { l: 'hold', r: 'down', legs: 'none', face: { eyes: 'open', mouth: 'smile', look: [-3, 0] }, extra: { towel: true } }))
        + P.counter(330, 400, 760, 180) + P.plate(520, 396, 1.5, '#F4D58D', 22) + P.steam(510, 350, 0.7)
        + g(at(700, 384, 0.5), tokki({ look: -3 }))
        + shadow(210, 528, 110) + g(at(210, 196, 0.72), person('ben', { r: ['M74 100 Q150 190 250 230', [262, 236], 110, 'point'], l: 'chin', legs: 'stand', tote: true, face: { mouth: 'o', look: [5, 3] } })),
      // 2: how much altogether
      (w, h) => stallWall(w, h, '#4B3F6E')
        + P.counter(-10, 850, w + 20, 300)
        + P.bowl(110, 820, 1.4, '#E9E4D8') + P.bowl(110, 790, 1.4, '#E9E4D8') + P.bowl(110, 760, 1.4, '#E9E4D8') + P.bottle(250, 800, 1.0, '#7FB58A')
        + g(at(300, 520, 1.1), person('ben', { r: ['M74 100 Q130 170 60 190', [52, 190], -80, 'hold'], l: ['M-74 100 Q-120 170 -40 200', [-30, 200], 80, 'hold'], legs: 'none', face: { mouth: 'smile', look: [-4, 2], blush: true } }))
        + wallet(300, 726, 1.3, -6)
        + g(at(420, 836, 0.6), tokki({ eyes: 'closed', mouth: 'smile' })),
      // 3: fifty baht (Noi answers)
      (w, h) => burst(w / 2 + 40, h / 2)
        + g(at(340, 560, 1.2), person('noi', { r: 'raise', l: 'hip', legs: 'none', face: { eyes: 'squint', mouth: 'grin' }, extra: { towel: true } }))
        + P.counter(-10, 900, w + 20, 280) + P.coins(240, 892, 1.4, 5) + P.note(430, 880, 0.9, '#7FA6D9', -8)
        + g(at(540, 884, 0.55), tokki({ look: -3 })),
      // 4: very tasty
      (w, h) => stallWall(w, h, '#4B3F6E') + P.lantern(70, 150, 20) + P.lantern(1010, 150, 20)
        + g(at(800, 240, 0.74), person('noi', { r: 'hip', l: 'head', legs: 'none', face: { eyes: 'squint', mouth: 'laugh', blush: true } }))
        + g(at(270, 250, 0.74), person('ben', { r: 'thumb', l: 'belly', legs: 'none', front: belly, face: { eyes: 'squint', mouth: 'grin', blush: true } }))
        + P.counter(-10, 430, w + 20, 140)
        + P.bowl(540, 400, 1.1, '#E9E4D8') + P.heart(540, 190, 1.2) + P.heart(600, 270, 0.8)
        + g(at(640, 410, 0.6), tokki({ eyes: 'closed', mouth: 'smile' })),
    ],
    text: () => `<g>${bubble(250, 14, 540, 300, 160, ['כמה עולה מנה?'], [`${R('jaan')} lá thâo-rài khráp`], 42, 29)}</g>
      <g>${bubble(22, 600, 500, 300, 980, ['כמה הכול ביחד?'], [`${R('tháng-mòt')} thâo-rài`, 'khráp'], 40, 28)}</g>
      <g>${bubble(640, 600, 420, 820, 1000, ['חמישים באט.'], [`${R('hâa-sìp')} bàat`], 42, 29)}</g>
      <g>${bubble(60, 1652, 420, 280, 1826, ['טעים מאוד.'], [`${R('à-ràwy')} mâak khráp`], 42, 29)}</g>`,
  },
};

if (process.argv[2] === '--json') { console.log(JSON.stringify(Object.fromEntries(Object.entries(PAGES).map(([n, p]) => [n, p.lines])))); process.exit(0); }
const out = process.argv[2];
if (out) for (const n of (process.argv[3] ? [process.argv[3]] : Object.keys(PAGES))) {
  const pg = PAGES[n];
  fs.writeFileSync(`${out}/ch01-p${n}.svg`, page({ layout: pg.layout, panels: pg.panels, text: pg.text() }));
  fs.writeFileSync(`${out}/ch01-p${n}-art.svg`, page({ layout: pg.layout, panels: pg.panels }));
}
