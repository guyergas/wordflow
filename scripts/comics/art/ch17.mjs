// Chapter 17: a table by the sea.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { candle, menu } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], mali = (pose = {}) => ['mali', pose];
const host = (pose = {}) => ['extra', { ...pose, extra: { hair: 'long', top: '#FFFFFF', skin: '#D9A27A', apron: ['#2B2B30', '#1B1B20'] } }];
const tbl = { wood: '#A8744A' };
const set = (x, y) => P.plate(x - 60, y, 1, '#fff', 2) + P.plate(x + 60, y, 1, '#fff', 2) + candle(x, y, 1);
export default [
  [
    wide('dusk', 'L', ben({ r: 'phone', face: { mouth: 'smile', look: [5, 0] } }), host({ r: 'phone', face: { mouth: 'smile' } }), [P.phone(292, 262, 0.5, -20), P.phone(788, 262, 0.5, 20), set(540, 410), tok(690, 330)], tbl),
    tall('dusk2', 'L', ben({ r: 'phone', face: { mouth: 'o' } }), [P.phone(346, 574, 0.8, -20), P.moon(150, 420, 30), set(170, 890), tok(440, 884)], tbl),
    tall('dusk2', 'R', ben({ r: 'two', face: { mouth: 'smile' } }), [set(190, 890), tok(500, 884)], tbl),
    wide('dusk', 'R', ben({ r: 'phone', face: { mouth: 'smile' } }), host({ r: 'raise', face: { mouth: 'smile', brows: 'up' } }), [P.phone(292, 262, 0.5, -20), menu(540, 350, 0.9, 6), tok(660, 404)], tbl),
  ],
  [
    wide('dusk', 'L', ben({ r: 'point', face: { mouth: 'grin', look: [5, 0] } }), host({ face: { mouth: 'smile' } }), [set(540, 410), tok(700, 404)], tbl),
    tall('dusk2', 'L', ben({ r: ['M74 100 Q130 200 90 290', [88, 300], 180, 'point'], face: { mouth: 'smile', look: [3, 4] } }), [set(170, 890), tok(440, 884)], tbl),
    tall('dusk2', 'R', ben({ r: 'point', face: { mouth: 'o', look: [-4, 2] } }), [P.stool(150, 820, 1.1, '#C9A15B'), P.stool(280, 820, 1.1, '#C9A15B'), P.palm(500, 900, 0.6, '#2E6B3A'), tok(430, 884)], tbl),
    wide('dusk', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), host({ r: 'offer', face: { mouth: 'grin' } }), [set(540, 410), tok(400, 404)], tbl),
  ],
  [
    wide('dusk', 'L', ben({ r: 'point', l: 'point', face: { mouth: 'smile', look: [5, 2] } }), host({ r: 'hold', face: { mouth: 'smile' } }), [P.plate(470, 410, 1.3, '#E0603A', 14), P.plate(610, 410, 1.3, '#7EB66A', 14), tok(720, 404)], tbl),
    tall('dusk2', 'L', ben({ r: 'stop', face: { mouth: 'wavy', brows: 'worried' } }), [P.chili(140, 830, 1.8, -20), P.plate(150, 890, 1.5, '#E0603A', 12), tok(440, 884)], tbl),
    tall('dusk2', 'R', ben({ r: 'chin', face: { mouth: 'o', look: [-4, 4] } }), [menu(190, 810, 1.5, -6), tok(500, 884)], tbl),
    wide('dusk', 'L', ben({ r: 'raise', face: { mouth: 'smile', look: [5, 0] } }), host({ r: 'hold', face: { mouth: 'smile' } }), [menu(540, 350, 0.9, -6), tok(690, 404)], tbl),
  ],
  [
    wide('dusk', 'L', ben({ r: 'thumb', face: { eyes: 'squint', mouth: 'grin', blush: true } }), mali({ face: { mouth: 'grin' } }), [P.plate(480, 410, 1.2, '#fff', 2), P.plate(600, 410, 1.2, '#fff', 2), candle(540, 410, 1), tok(700, 404, { eyes: 'closed' })], tbl),
    tall('dusk2', 'L', ben({ r: 'raise', face: { mouth: 'grin' } }), [P.moon(150, 420, 34), set(170, 890), tok(440, 884)], tbl),
    tall('dusk2', 'R', ben({ r: 'stop', face: { mouth: 'smile', look: [-4, 2] } }), [P.note(170, 860, 1, '#C9A15B', -8), P.coins(300, 890, 1.3, 4), tok(500, 884)], tbl),
    wide('dusk', 'R', ben({ r: 'raise', face: { mouth: 'grin' } }), host({ r: 'raise', face: { mouth: 'grin' } }), [candle(540, 410, 1.2), P.heart(540, 260, 1), tok(660, 404)], tbl),
  ],
];
