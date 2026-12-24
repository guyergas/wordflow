// Chapter 16: making plans with Mali.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { calendar, clock, cup } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], mali = (pose = {}) => ['mali', pose];
const phone = { r: 'phone' };
const sofa = { wood: '#C9A98A' };
const stall = (x, y) => P.box(x, y, 1) + P.mango(x, y - 44, 1);
export default [
  [
    wide('room', 'L', ben({ ...phone, face: { mouth: 'smile', look: [5, 0] } }), mali({ ...phone, face: { mouth: 'smile' } }), [P.phone(292, 262, 0.5, -20), P.phone(788, 262, 0.5, 20), calendar(540, 330, 0.9, 1), tok(690, 404)], sofa),
    tall('room2', 'L', ben({ ...phone, face: { mouth: 'o' } }), [P.phone(346, 574, 0.8, -20), calendar(150, 800, 1.2, 4), tok(440, 884)], sofa),
    tall('room2', 'R', ben({ ...phone, face: { mouth: 'smile' } }), [P.phone(406, 574, 0.8, -20), calendar(180, 800, 1.2, 8), tok(500, 884)], sofa),
    wide('cafe', 'R', ben({ ...phone, face: { mouth: 'smile' } }), mali({ ...phone, face: { mouth: 'grin' } }), [P.phone(292, 262, 0.5, -20), P.phone(788, 262, 0.5, 20), P.sun(540, 260, 44), tok(540, 404)], sofa),
  ],
  [
    wide('room', 'L', ben({ ...phone, l: 'chin', face: { mouth: 'o', look: [5, 0] } }), mali({ ...phone, face: { mouth: 'smile' } }), [P.phone(292, 262, 0.5, -20), P.phone(788, 262, 0.5, 20), clock(540, 320, 0.9, 90), tok(690, 404)], sofa),
    tall('room2', 'L', ben({ ...phone, face: { mouth: 'smile' } }), [P.phone(346, 574, 0.8, -20), clock(150, 800, 1.3, 150), tok(440, 884)], sofa),
    tall('room2', 'R', ben({ r: 'raise', face: { mouth: 'smile' } }), [clock(180, 800, 1.3, 300), tok(500, 884)], sofa),
    wide('cafe', 'R', ben({ r: 'head', face: { eyes: 'wide', mouth: 'shout', sweat: 1 } }), mali({ r: 'raise', face: { mouth: 'grin' } }), [clock(540, 320, 1, 240), P.sun(430, 250, 30), tok(660, 404, { eyes: 'closed' })], sofa),
  ],
  [
    wide('room', 'L', ben({ ...phone, face: { mouth: 'o', look: [5, 0] } }), mali({ ...phone, face: { mouth: 'smile' } }), [P.phone(292, 262, 0.5, -20), P.phone(788, 262, 0.5, 20), `<path d="M500 280 q40 -70 80 0 q-40 80 -40 80 q0 0 -40 -80z" fill="${C.red}" stroke="${C.ink}" stroke-width="5"/><circle cx="540" cy="280" r="14" fill="#fff"/>`, tok(690, 404)], sofa),
    tall('room2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [3, 4] } }), [stall(160, 880), tok(440, 884)], sofa),
    tall('room2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 4] } }), [cup(190, 890, 1.6), tok(500, 884)], sofa),
    wide('cafe', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), mali({ r: 'thumb', face: { mouth: 'grin' } }), [stall(540, 396), tok(680, 404)], sofa),
  ],
  [
    wide('day', 'L', ben({ r: 'belly', l: 'head', face: { mouth: 'wavy', brows: 'worried', sweat: 2, look: [5, 0] } }), mali({ l: 'hip', r: 'hip', face: { mouth: 'flat', brows: 'down' } }), [clock(540, 320, 1, 20), tok(690, 404)]),
    tall('room2', 'L', ben({ ...phone, face: { mouth: 'wavy', brows: 'worried' } }), [P.phone(346, 574, 0.8, -20), calendar(150, 800, 1.2, 6), tok(440, 884)], sofa),
    tall('day2', 'R', ben({ r: 'raise', l: 'phone', face: { mouth: 'shout', sweat: 1 } }), [clock(180, 800, 1.3, 60), tok(500, 884)]),
    wide('day', 'R', ben({ r: 'belly', l: 'belly', face: { mouth: 'shy', blush: true } }), mali({ r: 'chin', face: { mouth: 'smile' } }), [cup(540, 414, 1.2, false), tok(680, 404)]),
  ],
];
