// Chapter 19: the phone is dead.
import { C, P, at, g, ol, tall, tok, wide } from '../scene.mjs';
import { calendar, clock, cross, qmark, sim, wifi } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], mali = (pose = {}) => ['mali', pose];
const tech = (pose = {}) => ['extra', { ...pose, extra: { hair: 'short', top: '#3C88C9', skin: '#C68B62', glasses: true } }];
const wood = { wood: '#B98A5E' }, desk = { wood: '#D9DEE3' };
const charger = (x, y, s = 1) => g(at(x, y, s), `<rect x="-26" y="-34" width="52" height="48" rx="8" fill="#fff" ${ol(4)}/><path d="M-10 -34 v-18 M10 -34 v-18" ${ol(6)}/><path d="M0 14 q0 50 50 40 q40 -8 30 -50" fill="none" ${ol(6)}/>`);
const dead = (x, y, s = 1, r = 0) => P.phone(x, y, s, r, '#111');
export default [
  [
    wide('cafe', 'L', ben({ r: 'hold', face: { mouth: 'frown', brows: 'worried', look: [5, 0] } }), mali({ face: { mouth: 'o' } }), [dead(330, 330, 0.9, -10), tok(690, 404)], wood),
    tall('cafe2', 'L', ben({ r: 'hold', face: { mouth: 'o', look: [3, 4] } }), [dead(330, 770, 1.2, -10), charger(150, 840, 1.3), tok(440, 884)], wood),
    tall('cafe2', 'R', ben({ r: 'chin', face: { mouth: 'o', look: [-4, 2] } }), [charger(190, 840, 1.5), qmark(190, 700, 0.7), tok(500, 884)], wood),
    wide('cafe', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), mali({ r: 'point', face: { mouth: 'smile' } }), [charger(560, 380, 1.1), tok(400, 404)], wood),
  ],
  [
    wide('cafe', 'L', ben({ r: 'carry', face: { mouth: 'o', look: [5, 0] } }), mali({ r: 'hold', face: { mouth: 'smile' } }), [P.phone(330, 262, 0.7), wifi(540, 300, 1.1), tok(690, 404)], wood),
    tall('cafe2', 'L', ben({ r: 'hold', face: { mouth: 'wavy', brows: 'worried' } }), [P.phone(330, 770, 1.2, -10), wifi(150, 800, 1.2, false), tok(440, 884, { eyes: 'closed' })], wood),
    tall('cafe2', 'R', ben({ r: 'carry', face: { mouth: 'frown', brows: 'worried' } }), [P.phone(476, 590, 1.1), wifi(190, 800, 1.2, false), cross(190, 800, 0.8), tok(500, 884)], wood),
    wide('cafe', 'L', ben({ r: 'hold', face: { mouth: 'frown', brows: 'down', look: [5, 0] } }), mali({ r: 'chin', face: { mouth: 'o' } }), [dead(330, 330, 0.9, -10), cross(540, 320, 1), tok(690, 404)], wood),
  ],
  [
    wide('shop', 'L', ben({ r: 'forward', face: { mouth: 'o', look: [5, 0] } }), tech({ r: 'chin', face: { mouth: 'smile' } }), [dead(440, 340, 0.9, -10), tok(690, 404)], desk),
    tall('shop2', 'L', ben({ r: 'chin', face: { mouth: 'o' } }), [calendar(150, 800, 1.3, 5), tok(440, 884)], desk),
    tall('shop2', 'R', ben({ r: 'belly', l: 'belly', face: { mouth: 'shy' } }), [calendar(190, 800, 1.3, 1), tok(500, 884)], desk),
    wide('shop', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), tech({ r: 'two', face: { mouth: 'grin' } }), [clock(540, 320, 1, 60), tok(400, 404)], desk),
  ],
  [
    wide('shop', 'L', ben({ r: 'forward', face: { mouth: 'smile', look: [5, 0] } }), tech({ face: { mouth: 'smile' } }), [P.note(440, 330, 0.8, '#E86A57', -6), P.phone(600, 370, 0.8), tok(700, 404)], desk),
    tall('shop2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [3, 4] } }), [sim(160, 840, 1.6), tok(440, 884)], desk),
    tall('shop2', 'R', ben({ r: 'head', l: 'up', face: { mouth: 'shout', brows: 'worried', sweat: 2 } }), [qmark(190, 800, 1.2), tok(500, 884, { mouth: 'o' })], desk),
    wide('shop', 'R', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), tech({ r: 'offer', face: { mouth: 'grin' } }), [P.phone(660, 330, 0.9), P.sparkle(600, 250, 1), tok(400, 404, { mouth: 'open' })], desk),
  ],
];
