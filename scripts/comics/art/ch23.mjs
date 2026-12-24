// Chapter 23: a first Muay Thai lesson.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { calendar, clock, glove, punchBag, wallet } from './props.mjs';
const ben = (pose = {}) => ['ben', pose];
const lek = (pose = {}) => ['lek', { ...pose, extra: { fighter: true } }];
const mat = { wood: '#3C6E8F' };
export default [
  [
    wide('gym', 'L', ben({ r: 'point', face: { mouth: 'grin', look: [5, 0] } }), lek({ r: 'fist', face: { mouth: 'grin' } }), [punchBag(540, 410, 0.8), tok(660, 404)], mat),
    tall('gym2', 'L', ben({ r: 'fist', l: 'fist', face: { mouth: 'grin' } }), [glove(150, 850, 1.4), tok(440, 884)], mat),
    tall('gym2', 'R', ben({ r: 'raise', face: { mouth: 'smile' } }), [`<rect x="60" y="820" width="320" height="80" fill="${C.sea}"/>${P.wave(60, 836, 320)}`, tok(500, 884)], mat),
    wide('gym', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), lek({ r: 'offer', face: { mouth: 'grin' } }), [glove(480, 384, 1), glove(600, 384, 1), tok(380, 404)], mat),
  ],
  [
    wide('gym', 'L', ben({ r: 'hold', face: { mouth: 'o', look: [5, 0] } }), lek({ face: { mouth: 'smile' } }), [wallet(330, 384, 1.1, -6), glove(540, 384, 1), tok(690, 404)], mat),
    tall('gym2', 'L', ben({ r: 'chin', face: { mouth: 'o' } }), [calendar(150, 800, 1.3, 4), tok(440, 884)], mat),
    tall('gym2', 'R', ben({ r: 'chin', face: { mouth: 'wavy', brows: 'worried' } }), [clock(190, 800, 1.3, 120), tok(500, 884)], mat),
    wide('gym', 'R', ben({ r: 'thumb', face: { mouth: 'smile' } }), lek({ r: 'raise', face: { mouth: 'grin' } }), [P.coins(540, 410, 1.4, 6), tok(400, 404)], mat),
  ],
  [
    wide('gym', 'L', ben({ r: 'raise', face: { mouth: 'shy', blush: true, look: [5, 0] } }), lek({ r: 'fist', l: 'fist', face: { mouth: 'grin' } }), [glove(330, 150, 0.7), tok(540, 404)], mat),
    tall('gym2', 'L', ben({ r: 'stop', face: { mouth: 'wavy', brows: 'worried', sweat: 1 } }), [`<path d="M130 830 q30 -40 60 0 q-30 60 -30 60 q0 0 -30 -60z" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`, tok(440, 884)], mat),
    tall('gym2', 'R', ben({ r: 'belly', l: 'head', face: { eyes: 'closed', mouth: 'wavy', sweat: 2 } }), [P.bottle(190, 830, 1.2), tok(500, 884, { eyes: 'closed' })], mat),
    wide('gym', 'R', ben({ r: 'belly', l: 'belly', face: { mouth: 'wavy', brows: 'worried', sweat: 2 } }), lek({ r: 'one', face: { mouth: 'grin' } }), [punchBag(540, 410, 0.8), tok(400, 404)], mat),
  ],
  [
    wide('gym', 'L', ben({ r: 'thumb', face: { mouth: 'grin', sweat: 1, look: [5, 0] } }), lek({ r: 'thumb', face: { mouth: 'grin' } }), [glove(540, 384, 1.2), P.heart(540, 250, 1), tok(680, 404)], mat),
    tall('gym2', 'L', ben({ r: 'back', l: 'head', face: { mouth: 'wavy', brows: 'worried' } }), [`<path d="M400 560 l30 -20 M404 600 l36 0 M400 640 l30 20" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>`, tok(150, 884)], mat),
    tall('gym2', 'R', ben({ r: 'raise', face: { mouth: 'grin' } }), [calendar(190, 800, 1.3, 5), tok(500, 884)], mat),
    wide('gym', 'R', ben({ r: 'belly', face: { mouth: 'shy', blush: true } }), lek({ r: 'thumb', face: { mouth: 'grin' } }), [P.sparkle(480, 260, 1.2), P.sparkle(620, 300, 0.9), tok(540, 404, { mouth: 'open' })], mat),
  ],
];
