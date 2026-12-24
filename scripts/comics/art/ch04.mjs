// Chapter 4: dinner at a seafood restaurant with Mali.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { bill, card, cross, menu, peanuts, pig, wallet } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], mali = (pose = {}) => ['mali', pose];
const waiter = (pose = {}) => ['extra', { ...pose, extra: { hair: 'short', top: '#FFFFFF', topS: '#00000025', skin: '#C68B62', apron: ['#2B2B30', '#1B1B20'] } }];
const tbl = { wood: '#A8744A' };
export default [
  [
    wide('dusk', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [5, 0] } }), waiter({ r: 'hold', face: { mouth: 'smile' } }), [menu(520, 350, 1.1, -8), tok(660, 404)], tbl),
    tall('dusk2', 'L', ben({ r: 'point', l: 'chin', face: { mouth: 'o', look: [4, 4] } }), [P.plate(140, 890, 1.6, '#F4D58D', 14), P.plate(360, 890, 1.6, '#E0603A', 14), tok(250, 884)], tbl),
    tall('dusk2', 'R', ben({ r: 'point', face: { mouth: 'wavy', brows: 'worried', look: [-4, 4] } }), [P.plate(190, 890, 1.8, C.red, 16), P.chili(150, 810, 1.3, -20), P.chili(230, 820, 1.1, 30), tok(500, 884, { mouth: 'o' })], tbl),
    wide('dusk', 'R', ben({ r: 'chin', face: { mouth: 'smile', look: [5, 0] } }), waiter({ r: 'thumb', face: { mouth: 'grin' } }), [P.bowl(540, 380, 1.8, '#E8743B'), P.shrimp(520, 362, 1), P.shrimp(580, 366, 0.9), P.steam(530, 340, 0.8), tok(380, 404)], tbl),
  ],
  [
    wide('dusk', 'L', ben({ r: 'stop', face: { mouth: 'o', brows: 'worried', look: [5, 0] } }), waiter({ r: 'hold', face: { eyes: 'wide', mouth: 'o' } }), [P.plate(540, 410, 1.6, '#fff', 4), P.shrimp(510, 392, 1.1), P.shrimp(570, 394, 1.1), cross(540, 380, 1), tok(680, 404, { mouth: 'o' })], tbl),
    tall('dusk2', 'L', ben({ r: 'stop', face: { mouth: 'wavy', brows: 'worried' } }), [P.plate(150, 890, 1.6, '#fff', 4), peanuts(150, 870, 1.5), cross(150, 860, 0.9), tok(430, 884)], tbl),
    tall('dusk2', 'R', ben({ r: 'stop', face: { mouth: 'smile', look: [-4, 2] } }), [P.sign(170, 800, 150, 130, pig(170, 800, 1.3)), cross(170, 800, 1.1), tok(500, 884)], tbl),
    wide('dusk', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), waiter({ r: 'hold', l: 'hip', face: { mouth: 'smile' } }), [bill(640, 330, 0.9, 8), P.shrimp(470, 396, 1.2), cross(470, 392, 0.8), tok(360, 404)], tbl),
  ],
  [
    wide('dusk', 'L', ben({ r: 'forward', face: { mouth: 'smile', look: [5, 0] } }), waiter({ face: { mouth: 'smile' } }), [P.bowl(440, 330, 1.2, '#FFFFFF'), P.plate(600, 410, 1.3, '#E0603A', 10), tok(700, 404)], tbl),
    tall('dusk2', 'L', ben({ r: 'raise', face: { mouth: 'o', sweat: 1 } }), [P.glass(140, 770, 1.3, '#EAF6FA', 100), P.bottle(280, 810, 1.1), tok(430, 884)], tbl),
    tall('dusk2', 'R', ben({ r: 'one', face: { mouth: 'grin' } }), [P.glass(170, 760, 1.4, '#F2C230', 110), tok(500, 884)], tbl),
    wide('dusk', 'L', ben({ r: 'belly', l: 'belly', face: { eyes: 'closed', mouth: 'smile', blush: true } }), mali({ l: 'hip', face: { mouth: 'laugh' } }), [P.plate(460, 412, 1.3, '#fff', 2), P.plate(600, 412, 1.3, '#fff', 2), P.bowl(530, 380, 1, '#fff'), tok(700, 404, { eyes: 'closed' })], tbl),
  ],
  [
    wide('dusk', 'L', ben({ r: 'raise', face: { mouth: 'smile', look: [5, 0] } }), waiter({ face: { mouth: 'smile' } }), [bill(540, 360, 1, -6), tok(680, 404)], tbl),
    tall('dusk2', 'L', ben({ r: 'hold', face: { mouth: 'smile', look: [3, 4] } }), [wallet(330, 780, 1.5, -6), bill(130, 840, 1.1, 6), tok(440, 884)], tbl),
    tall('dusk2', 'R', ben({ r: 'carry', face: { mouth: 'o', brows: 'up' } }), [card(476, 580, 1.3, -10), tok(200, 884)], tbl),
    wide('dusk', 'L', ben({ r: 'hold', face: { mouth: 'wavy', brows: 'worried', sweat: 1, look: [5, 0] } }), mali({ r: 'thumb', face: { mouth: 'grin' } }), [wallet(330, 384, 1.1, -6, false), bill(560, 370, 0.9, 6), tok(680, 404, { mouth: 'open' })], tbl),
  ],
];
