// Chapter 2: the fruit stall. Four pages, four panels each: wide, tall left, tall right, wide.
import { P, tall, tok, wide } from '../scene.mjs';
const ben = (pose = {}) => ['ben', pose], noi = (pose = {}) => ['noi', pose];
const pile = (x, y) => P.mango(x - 40, y, 1.1) + P.mango(x + 40, y, 1.1, 10) + P.mango(x, y - 34, 1.1, -30);
export default [
  [
    wide('day', 'L', ben({ r: 'point', face: { mouth: 'open', look: [5, 0] } }), noi({ face: { eyes: 'open', mouth: 'smile', look: [-3, 0] } }), [P.box(540, 396, 1.3), P.sign(540, 290, 110, 90, P.mango(540, 290, 0.9)), tok(690, 404)]),
    tall('day2', 'L', ben({ r: 'chin', face: { look: [-4, 4], mouth: 'o' } }), [P.mangosteen(110, 884, 1.7), P.mangosteen(196, 886, 1.7), P.mangosteen(152, 846, 1.7), tok(420, 884)]),
    tall('day2', 'R', ben({ r: 'point', face: { mouth: 'grin', brows: 'up', look: [-4, 4] } }), [P.durian(170, 846, 1.5), tok(500, 884, { mouth: 'o' })]),
    wide('day', 'R', ben({ l: 'up', r: 'up', face: { eyes: 'wide', mouth: 'open' } }), noi({ r: 'offer', l: 'hip', face: { mouth: 'grin' } }), [pile(420, 400), pile(560, 404), P.mango(690, 300, 1.3), tok(500, 350, { mouth: 'open' })]),
  ],
  [
    wide('day', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 2] } }), noi({ face: { eyes: 'open', mouth: 'smile' } }), [P.scale(540, 400, 1.15, 0.5), P.mango(540, 384, 0.9), tok(690, 404)]),
    tall('day2', 'L', ben({ r: 'hold', l: 'chin', face: { look: [3, 4] } }), [P.mango(330, 778, 1.6), P.scale(110, 884, 0.95, 0.9), tok(440, 884)]),
    tall('day2', 'R', ben({ r: 'point', face: { mouth: 'o', look: [-4, 4] } }), [P.bag(170, 888, 1.7, '#FBF3E4'), P.mango(170, 860, 1.2), tok(500, 884)]),
    wide('day', 'R', ben({ r: 'chin', face: { look: [5, 0] } }), noi({ r: 'raise', l: 'hip', face: { mouth: 'grin' } }), [P.coins(460, 410, 1.3, 6), P.note(600, 400, 0.8, '#C9A15B', -6), tok(700, 404)]),
  ],
  [
    wide('day', 'L', ben({ r: 'one', face: { mouth: 'smile', look: [5, 0] } }), noi({ face: { eyes: 'open', mouth: 'smile' } }), [P.plate(540, 412, 1.4, '#F7B733', 8), P.pick(500, 400, 1), P.pick(560, 396, 1, '#E8B530'), P.durian(700, 376, 0.9)]),
    tall('day2', 'L', noi({ r: 'offer', l: 'hip', face: { mouth: 'grin' } }), [P.pick(470, 700, 1.8, '#E8D36A'), P.durian(120, 840, 1.4), tok(330, 884, { mouth: 'o' })]),
    tall('day2', 'R', ben({ r: 'thumb', l: 'belly', face: { eyes: 'squint', mouth: 'grin', blush: true } }), [P.heart(200, 380, 1.4), P.heart(500, 440, 1), P.plate(200, 890, 1.6, '#F7B733', 10), tok(460, 884, { eyes: 'closed' })]),
    wide('day', 'L', ben({ r: ['M74 100 Q150 190 250 220', [262, 226], 110, 'point'], face: { mouth: 'smile', look: [5, 4] } }), noi({ l: 'hip', face: { eyes: 'open', mouth: 'o' } }), [pile(480, 400), pile(600, 404), tok(700, 404)]),
  ],
  [
    wide('day', 'L', ben({ r: 'forward', face: { mouth: 'smile', look: [5, 0] } }), noi({ face: { eyes: 'open', mouth: 'smile' } }), [P.scale(560, 400, 1.15, 0.3), P.mango(560, 384, 0.9), tok(700, 404)]),
    tall('day2', 'L', ben({ r: 'two', face: { mouth: 'grin' } }), [P.bag(120, 888, 1.5, '#FBF3E4'), P.bag(230, 888, 1.5, '#FBF3E4'), tok(440, 884)]),
    tall('day2', 'R', ben({ r: 'point', l: 'hip', face: { mouth: 'smile', look: [-4, 4] } }), [P.bag(130, 888, 1.4, '#FBF3E4'), P.bag(230, 888, 1.4, '#FBF3E4'), P.bag(330, 888, 1.4, '#FBF3E4'), tok(520, 884)]),
    wide('day', 'R', ben({ tote: true, l: 'up', r: 'up', face: { eyes: 'wide', mouth: 'grin' } }), noi({ r: 'offer', l: 'hip', face: { mouth: 'laugh' } }), [P.pineapple(690, 330, 1.2), P.mango(330, 330, 1), P.mangosteen(410, 404, 1.2), P.mangosteen(450, 408, 1.2), tok(540, 404, { mouth: 'open' })]),
  ],
];
