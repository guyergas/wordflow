// Chapter 18: the air conditioner is broken.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { beer, clock, cross, wallet } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], chai = (pose = {}) => ['chai', pose];
const bed = { wood: '#B7A68C' };
const lamp = (x, y, on) => `<path d="M${x} ${y - 90} v60" stroke="${C.ink}" stroke-width="5"/><path d="M${x - 30} ${y} a30 30 0 1 1 60 0z" fill="${on ? '#FFE27A' : '#8E9AA2'}" stroke="${C.ink}" stroke-width="5"/>${on ? `<circle cx="${x}" cy="${y}" r="70" fill="${C.light}" opacity=".3"/>` : ''}`;
export default [
  [
    wide('room', 'L', ben({ r: 'phone', face: { mouth: 'wavy', brows: 'worried', sweat: 2, look: [5, 0] } }), chai({ r: 'phone', face: { mouth: 'o' } }), [P.phone(292, 262, 0.5, -20), P.phone(788, 262, 0.5, 20), P.ac(540, 150, 0.9), cross(540, 150, 0.7), tok(540, 404, { mouth: 'open' })], bed),
    tall('room2', 'L', ben({ r: 'head', face: { mouth: 'wavy', brows: 'worried', sweat: 2 } }), [P.fan(150, 760, 0.9), cross(150, 760, 0.9), tok(440, 884)], bed),
    tall('room2', 'R', ben({ r: 'point', face: { mouth: 'frown', brows: 'worried', look: [-4, 2] } }), [P.fridge(190, 890, 0.9), cross(190, 760, 0.9), tok(500, 884)], bed),
    wide('room', 'L', ben({ r: ['M74 100 Q130 60 150 -20', [152, -30], 10, 'point'], face: { mouth: 'o', look: [3, -4] } }), chai({ r: 'chin', face: { mouth: 'o', look: [0, -4] } }), [lamp(540, 200, false), tok(690, 404)], bed),
  ],
  [
    wide('room', 'L', ben({ r: 'phone', l: 'belly', face: { mouth: 'wavy', brows: 'worried', sweat: 1, look: [5, 0] } }), chai({ r: 'phone', face: { eyes: 'closed', mouth: 'flat' } }), [P.phone(292, 262, 0.5, -20), P.phone(788, 262, 0.5, 20), P.ac(540, 150, 0.9), tok(690, 404)], bed),
    tall('room2', 'L', ben({ r: 'belly', l: 'belly', face: { mouth: 'frown', brows: 'worried', sweat: 2 } }), [P.fan(150, 760, 0.9), tok(440, 884)], bed),
    tall('room2', 'R', ben({ r: ['M74 100 Q130 60 150 -20', [152, -30], 10, 'point'], face: { mouth: 'o', look: [3, -4] } }), [P.toolbox(190, 880, 0.9), tok(500, 884)], { ...bed, back: [P.ac(300, 330, 0.8)] }),
    wide('room', 'R', ben({ r: 'belly', l: 'belly', face: { mouth: 'smile' } }), chai({ r: 'thumb', face: { mouth: 'grin' } }), [P.toolbox(540, 400, 0.8, true), tok(400, 404)], bed),
  ],
  [
    wide('room', 'L', ben({ r: 'phone', face: { mouth: 'o', look: [5, 0] } }), chai({ r: 'phone', face: { mouth: 'smile' } }), [P.phone(292, 262, 0.5, -20), P.phone(788, 262, 0.5, 20), clock(540, 320, 1, 90), tok(690, 404)], bed),
    tall('room2', 'L', ben({ r: 'phone', face: { mouth: 'wavy', brows: 'worried' } }), [P.phone(346, 574, 0.8, -20), P.sun(150, 760, 50), tok(440, 884)], bed),
    tall('room2', 'R', ben({ r: 'phone', face: { mouth: 'smile' } }), [P.phone(406, 574, 0.8, -20), P.sun(190, 800, 36), clock(190, 660, 0.8, 240), tok(500, 884)], bed),
    wide('room', 'R', ben({ r: 'phone', face: { mouth: 'smile' } }), chai({ r: 'two', face: { mouth: 'grin' } }), [P.phone(292, 262, 0.5, -20), clock(540, 320, 1, 60), tok(680, 404)], bed),
  ],
  [
    wide('room', 'L', ben({ r: 'hold', face: { mouth: 'smile', look: [5, 0] } }), chai({ r: 'hold', face: { mouth: 'smile' } }), [wallet(330, 384, 1.1, -6), P.ac(540, 150, 0.9, true), P.toolbox(560, 400, 0.7), tok(700, 404)], bed),
    tall('room2', 'L', ben({ r: 'chin', face: { mouth: 'wavy', brows: 'worried' } }), [wallet(150, 850, 1.6, -6), tok(440, 884)], bed),
    tall('room2', 'R', chai({ r: 'thumb', face: { eyes: 'squint', mouth: 'grin' } }), [beer(180, 894, 1.3), beer(280, 894, 1.3), tok(500, 884, { mouth: 'open' })], bed),
    wide('room', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), chai({ r: 'thumb', face: { mouth: 'grin' } }), [P.ac(540, 150, 0.9, true), lamp(330, 120, true), tok(540, 404, { mouth: 'open' })], bed),
  ],
];
