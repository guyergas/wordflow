// Chapter 8: Aunt Noi talks fast.
import { C, P, at, g, ol, tall, tok, wide } from '../scene.mjs';
const ben = (pose = {}) => ['ben', pose], noi = (pose = {}) => ['noi', pose];
const speed = (x, y) => `<path d="M${x} ${y} h70 M${x + 10} ${y + 22} h90 M${x} ${y + 44} h60" ${ol(6, '#fff')}/>`;
const squiggle = (x, y, s = 1) => g(at(x, y, s), `<path d="M-80 0 q10 -30 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 M-70 30 q10 -30 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" ${ol(5)}/>`);
const pad = (x, y, s = 1) => g(at(x, y, s), `<rect x="-40" y="-52" width="80" height="104" rx="6" fill="#fff" ${ol(4)}/><path d="M-26 -30 h52 M-26 -10 h52 M-26 10 h36" ${ol(3)}/><path d="M30 40 l34 -60" ${ol(8, '#E8B530')}/>`);
const bulb = (x, y, s = 1) => g(at(x, y, s), `<circle r="70" fill="${C.light}" opacity=".3"/><path d="M-28 0 a28 28 0 1 1 56 0 q0 16 -12 26 v14 h-32 v-14 q-12 -10 -12 -26z" fill="#FFE27A" ${ol(4)}/><path d="M-14 46 h28" ${ol(6)}/>`);
const q = (x, y, s = 1) => g(at(x, y, s), `<path d="M-20 -30 q0 -30 22 -30 q26 0 24 26 q-2 18 -22 24 v16" fill="none" ${ol(12)}/><circle cx="2" cy="36" r="8" fill="${C.ink}"/>`);
export default [
  [
    wide('stall', 'L', ben({ l: 'down', r: 'stop', face: { mouth: 'wavy', brows: 'worried', sweat: 1, look: [5, 0] } }), noi({ l: 'up', r: 'up', face: { eyes: 'open', mouth: 'shout' } }), [speed(560, 180), squiggle(540, 300, 0.9), P.pot(460, 380, 0.7), tok(680, 404, { eyes: 'dizzy' })]),
    tall('stall2', 'L', ben({ r: 'one', face: { mouth: 'shy', blush: true } }), [squiggle(160, 800, 0.8), tok(430, 884)]),
    tall('stall2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 4] } }), [pad(180, 840, 1.5), tok(500, 884)]),
    wide('stall', 'L', ben({ r: 'head', face: { mouth: 'o', brows: 'worried', look: [5, 0] } }), noi({ r: 'offer', face: { eyes: 'open', mouth: 'open' } }), [squiggle(560, 290, 0.7), tok(680, 404)]),
  ],
  [
    wide('stall', 'L', ben({ r: 'chin', face: { mouth: 'shy', blush: true, look: [5, 0] } }), noi({ l: 'hip', face: { eyes: 'open', mouth: 'smile' } }), [P.bowl(540, 396, 1.2), tok(680, 404)]),
    tall('stall2', 'L', ben({ r: 'hold', face: { mouth: 'smile', look: [3, 4] } }), [pad(330, 770, 1.3), tok(150, 884)]),
    tall('stall2', 'R', ben({ r: 'head', face: { mouth: 'wavy', brows: 'worried' } }), [q(480, 420, 1.1), q(160, 480, 0.8), tok(500, 884, { eyes: 'dizzy' })]),
    wide('stall', 'R', ben({ r: 'belly', face: { mouth: 'shy', blush: true } }), noi({ l: 'up', r: 'up', face: { mouth: 'laugh' } }), [P.sparkle(520, 230, 1.2), P.sparkle(640, 300, 0.9), P.heart(580, 200, 1), tok(420, 404, { mouth: 'open' })]),
  ],
  [
    wide('stall', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [5, 0] } }), noi({ r: 'hold', face: { eyes: 'open', mouth: 'smile' } }), [q(500, 240, 0.9), P.pot(640, 372, 0.8), tok(420, 404)]),
    tall('stall2', 'L', ben({ r: 'point', face: { mouth: 'o', look: [3, 4] } }), [P.bowl(150, 850, 1.8, '#E9B872'), tok(430, 884)]),
    tall('stall2', 'R', ben({ r: 'point', l: 'chin', face: { mouth: 'o', look: [-4, 4] } }), [P.pot(190, 810, 1.2), q(190, 700, 0.8), tok(500, 884)]),
    wide('stall', 'R', ben({ r: 'one', face: { eyes: 'wide', mouth: 'grin' } }), noi({ l: 'hip', r: 'hip', face: { eyes: 'open', mouth: 'open' } }), [P.rooster(540, 360, 1.5), tok(400, 404, { mouth: 'open' })]),
  ],
  [
    wide('stall', 'L', ben({ r: 'one', face: { eyes: 'wide', mouth: 'grin', look: [5, 0] } }), noi({ face: { mouth: 'grin' } }), [bulb(330, 150, 0.9), P.bowl(560, 396, 1.2, '#E9B872'), tok(690, 404)]),
    tall('stall2', 'L', ben({ r: 'belly', l: 'belly', face: { eyes: 'squint', mouth: 'smile' } }), [P.heart(150, 420, 1.2), P.bowl(150, 850, 1.6, '#E9B872'), tok(430, 884)]),
    tall('stall2', 'R', ben({ l: 'up', r: 'up', face: { mouth: 'wavy', brows: 'worried' } }), [q(180, 420, 1), tok(500, 884)]),
    wide('stall', 'L', ben({ r: 'thumb', face: { mouth: 'grin' } }), noi({ r: 'thumb', face: { mouth: 'grin' } }), [bulb(540, 250, 1), tok(540, 404, { mouth: 'open' })]),
  ],
];
