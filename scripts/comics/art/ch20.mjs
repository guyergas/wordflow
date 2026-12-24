// Chapter 20: the wrong laundry.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { clock, cross, dress, iron, qmark, sack, shirt } from './props.mjs';
const ben = (pose = {}) => ['ben', pose];
const owner = (pose = {}) => ['extra', { ...pose, extra: { hair: 'bun', hairColor: '#5A4A44', top: '#9CC9DE', skin: '#D9A27A', apron: ['#fff', '#D9DEE3'] } }];
const c = { wood: '#C9D6DC' };
export default [
  [
    wide('cafe2', 'L', ben({ r: 'forward', face: { mouth: 'smile', look: [5, 0] } }), owner({ face: { mouth: 'smile' } }), [sack(460, 414, 1), P.scale(620, 400, 1, 1.2), tok(720, 404)], c),
    tall('cafe2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [3, 4] } }), [shirt(140, 830, 0.9), iron(330, 850, 0.9), tok(440, 884)], c),
    tall('cafe2', 'R', ben({ r: 'stop', face: { mouth: 'smile', look: [-4, 2] } }), [iron(190, 850, 1.3), cross(190, 830, 1), tok(500, 884)], c),
    wide('cafe2', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), owner({ r: 'raise', face: { mouth: 'smile' } }), [sack(540, 414, 1.1), tok(400, 404)], c),
  ],
  [
    wide('cafe2', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [5, 0] } }), owner({ r: 'hold', face: { mouth: 'smile' } }), [shirt(540, 330, 1), clock(700, 200, 0.6, 90), tok(680, 404)], c),
    tall('cafe2', 'L', ben({ r: 'belly', l: 'belly', face: { mouth: 'shy' } }), [P.sun(150, 780, 50), tok(440, 884)], c),
    tall('cafe2', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), [clock(190, 800, 1.3, 120), tok(500, 884)], c),
    wide('cafe2', 'R', ben({ r: 'thumb', face: { mouth: 'smile' } }), owner({ r: 'point', face: { mouth: 'smile' } }), [P.moon(540, 280, 36), tok(540, 404)], c),
  ],
  [
    wide('cafe2', 'L', ben({ r: 'carry', face: { mouth: 'wavy', brows: 'worried', look: [5, 0] } }), owner({ face: { mouth: 'o', eyes: 'wide' } }), [dress(330, 290, 0.8), tok(690, 404, { mouth: 'open' })], c),
    tall('cafe2', 'L', ben({ r: 'chin', face: { mouth: 'o' } }), [dress(150, 810, 1.2), qmark(330, 760, 0.8), tok(440, 884)], c),
    tall('cafe2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 4] } }), [shirt(190, 820, 1.2, '#2B2B30'), tok(500, 884)], c),
    wide('cafe2', 'R', ben({ r: 'hold', face: { mouth: 'smile' } }), owner({ r: 'belly', l: 'belly', face: { mouth: 'wavy', brows: 'worried' } }), [dress(540, 340, 0.9), tok(400, 404)], c),
  ],
  [
    wide('cafe2', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 2] } }), owner({ r: 'hold', face: { mouth: 'smile' } }), [P.bag(480, 412, 1, '#fff'), P.bag(560, 412, 1.1, '#fff'), P.bag(650, 412, 1, '#fff'), tok(730, 404)], c),
    tall('cafe2', 'L', ben({ r: 'point', face: { mouth: 'wavy', look: [3, 4] } }), [shirt(150, 830, 1.2, '#3C88C9', true), tok(440, 884)], c),
    tall('cafe2', 'R', ben({ r: 'hold', face: { mouth: 'frown', brows: 'worried' } }), [shirt(190, 830, 1.3, '#F4EFE1', true), tok(500, 884)], c),
    wide('cafe2', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), owner({ r: 'raise', face: { mouth: 'grin' } }), [shirt(540, 340, 1, '#2B2B30'), P.sparkle(450, 260, 1), tok(540, 280, { mouth: 'open' })], c),
  ],
];
