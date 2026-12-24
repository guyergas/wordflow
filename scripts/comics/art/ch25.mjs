// Chapter 25: Loy Krathong at the market.
import { C, P, tall, tok, wide } from '../scene.mjs';
const ben = (pose = {}) => ['ben', pose], noi = (pose = {}) => ['noi', pose], mali = (pose = {}) => ['mali', pose], lek = (pose = {}) => ['lek', pose], chai = (pose = {}) => ['chai', pose];
const river = { wood: '#2B7F8E' };
export default [
  [
    wide('stall', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 2] } }), noi({ face: { mouth: 'smile' } }), [P.krathong(480, 410, 1), P.krathong(620, 410, 1), tok(720, 330)]),
    tall('stall2', 'L', ben({ r: 'two', face: { mouth: 'smile' } }), [P.krathong(130, 880, 1.2), P.krathong(300, 880, 1.2), tok(440, 884)]),
    tall('stall2', 'R', ben({ r: 'chin', face: { mouth: 'o', look: [-4, 4] } }), [P.krathong(150, 880, 0.8), P.krathong(310, 880, 1.4), tok(520, 884)]),
    wide('stall', 'R', ben({ r: 'chin', face: { mouth: 'smile' } }), noi({ r: 'raise', face: { mouth: 'grin' } }), [P.krathong(540, 410, 1.2), tok(400, 404)]),
  ],
  [
    wide('night', 'L', ben({ r: 'hold', face: { mouth: 'grin', look: [5, 0] } }), mali({ face: { mouth: 'smile' } }), [P.krathong(330, 330, 0.8), tok(690, 404)], river),
    tall('night2', 'L', ben({ r: 'raise', face: { mouth: 'grin' } }), [P.krathong(150, 880, 1.2), tok(440, 800)], river),
    tall('night2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 2] } }), [P.moon(180, 420, 34), P.krathong(200, 880, 1.2), tok(500, 800)], river),
    wide('night', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), mali({ r: 'raise', face: { mouth: 'grin' } }), [P.krathong(540, 410, 1), tok(540, 330, { mouth: 'open' })], river),
  ],
  [
    wide('night', 'L', ben({ r: 'forward', face: { mouth: 'smile', look: [5, 0] } }), lek({ r: 'hold', face: { mouth: 'grin' } }), [P.krathong(440, 380, 0.9, false), tok(690, 330)], river),
    tall('night2', 'L', ben({ r: 'one', face: { mouth: 'wavy' } }), [P.krathong(160, 880, 1.4, false), tok(440, 800)], river),
    tall('night2', 'R', ben({ r: 'stop', face: { mouth: 'o', brows: 'worried' } }), [P.krathong(190, 880, 1.4), tok(500, 800, { mouth: 'o' })], river),
    wide('night', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), lek({ r: 'thumb', face: { mouth: 'grin' } }), [P.krathong(540, 400, 1.2), P.sparkle(450, 260, 1), P.sparkle(640, 280, 0.8), tok(690, 330, { mouth: 'open' })], river),
  ],
  [
    wide('night', 'L', ben({ r: 'belly', l: 'belly', face: { eyes: 'squint', mouth: 'smile' } }), chai({ r: 'thumb', face: { mouth: 'grin' } }), [P.krathong(540, 400, 1), tok(540, 310)], river),
    tall('night2', 'L', ben({ r: 'thumb', face: { mouth: 'grin' } }), [P.krathong(150, 880, 1.2), tok(150, 790, { mouth: 'open' })], river),
    tall('night2', 'R', ben({ r: 'belly', l: 'belly', face: { eyes: 'squint', mouth: 'grin', blush: true } }), [P.heart(180, 420, 1.3), P.krathong(200, 880, 1.2), tok(500, 800)], river),
    wide('night', 'L', ben({ r: 'raise', face: { mouth: 'grin' } }), noi({ r: 'raise', face: { mouth: 'laugh' } }), [P.krathong(460, 400, 0.9), P.krathong(620, 400, 0.9), tok(540, 330, { mouth: 'open' })], river),
  ],
];
