// Chapter 1, "ערב ראשון אצל דודה נוי". Usage: node scripts/comics/ch01.mjs <out dir> [page]
import fs from 'node:fs';
import { C, P, R, at, awning, bubble, burst, dish, g, limb, ol, page, person, shadow, tokki } from './lib.mjs';

const frame = (x, y, k, rot = 0, hi = false) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-64" y="-50" width="128" height="100" fill="${C.cream}" ${ol(hi ? 7 : 4, hi ? C.red : C.ink)}/>${dish(0, 4, k)}</g>`;
const stallWall = (w, h, col = '#5A4A78') => `<rect width="${w}" height="${h}" fill="${col}"/>${awning(-20, 0, w + 40, 56, Math.round(w / 110))}`;
const pig = (x, y, s = 1) => g(at(x, y, s), `<circle r="34" fill="#F4A7B9" ${ol(4)}/><path d="M-26 -24 l-10 -18 l20 6z M26 -24 l10 -18 l-20 6z" fill="#F4A7B9" ${ol(3.5)}/><ellipse cx="0" cy="10" rx="16" ry="11" fill="#E88CA2" ${ol(3)}/><circle cx="-6" cy="10" r="2.6" fill="${C.ink}"/><circle cx="6" cy="10" r="2.6" fill="${C.ink}"/><circle cx="-12" cy="-8" r="3.4" fill="${C.ink}"/><circle cx="12" cy="-8" r="3.4" fill="${C.ink}"/>`);
const bigBowl = (x, y, s = 1) => g(at(x, y, s), `<path d="M-90 0 h180 q-8 80 -90 84 q-82 -4 -90 -84z" fill="#fff" ${ol(5)}/><path d="M-70 52 h140" stroke="#6FA8C9" stroke-width="7"/><ellipse cx="0" cy="0" rx="90" ry="20" fill="#E9B872" ${ol(5)}/><path d="M-60 -2 q14 -14 28 0 t28 0 t28 0 t28 0" fill="none" stroke="#F6E7B0" stroke-width="7" stroke-linecap="round"/><ellipse cx="-30" cy="-6" rx="20" ry="9" fill="#E8A0A8" ${ol(3)}/><ellipse cx="24" cy="-8" rx="20" ry="9" fill="#E8A0A8" ${ol(3)}/><path d="M56 -4 q8 -12 16 -4" fill="none" stroke="${C.leaf}" stroke-width="6" stroke-linecap="round"/>`);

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
};

const out = process.argv[2];
if (out) for (const n of (process.argv[3] ? [process.argv[3]] : Object.keys(PAGES))) {
  const pg = PAGES[n];
  fs.writeFileSync(`${out}/ch01-p${n}.svg`, page({ layout: pg.layout, panels: pg.panels, text: pg.text() }));
  fs.writeFileSync(`${out}/ch01-p${n}-art.svg`, page({ layout: pg.layout, panels: pg.panels }));
}
