// Chapter 11: the neighbour across the lane.
import { P, tall, tok, wide } from '../scene.mjs';
import { calendar, globe, house, laptop } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], chai = (pose = {}) => ['chai', pose];
const curb = { wood: '#C9C1B0' };
export default [
  [
    wide('street', 'L', ben({ r: 'raise', face: { mouth: 'smile', look: [5, 0] } }), chai({ r: 'hold', face: { mouth: 'smile' } }), [P.fan(540, 300, 0.6), tok(690, 404)], curb),
    tall('street2', 'L', chai({ r: 'raise', face: { mouth: 'grin' } }), [P.toolbox(150, 880, 0.9), tok(430, 884)], curb),
    tall('street2', 'R', ben({ r: 'belly', l: 'belly', face: { eyes: 'squint', mouth: 'smile' } }), [P.heart(180, 420, 1.1), tok(500, 884)], curb),
    wide('street', 'L', ben({ r: 'offer', face: { mouth: 'smile', look: [5, 0] } }), chai({ r: 'thumb', face: { mouth: 'smile' } }), [P.fan(540, 300, 0.6), tok(690, 404)], curb),
  ],
  [
    wide('street', 'L', ben({ r: 'belly', face: { mouth: 'grin', look: [5, 0] } }), chai({ r: 'chin', face: { mouth: 'o' } }), [globe(540, 320, 1), tok(690, 404)], curb),
    tall('street2', 'L', ben({ r: 'point', face: { mouth: 'o', look: [3, 0] } }), [globe(150, 800, 1.3), tok(430, 884)], curb),
    tall('street2', 'R', ben({ r: 'two', face: { mouth: 'smile' } }), [calendar(180, 800, 1.3), tok(500, 884)], curb),
    wide('street', 'R', ben({ r: 'thumb', face: { mouth: 'smile' } }), chai({ r: 'head', face: { eyes: 'wide', mouth: 'o' } }), [globe(540, 320, 1.1), tok(400, 404)], curb),
  ],
  [
    wide('street', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 0] } }), chai({ face: { mouth: 'smile' } }), [house(560, 410, 1), tok(700, 404)], curb),
    tall('street2', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [3, 0] } }), [house(150, 890, 1.1), tok(430, 884)], curb),
    tall('street2', 'R', chai({ r: 'thumb', face: { eyes: 'squint', mouth: 'smile' } }), [house(190, 890, 1.2, '#D9E8D2'), tok(500, 884)], curb),
    wide('street', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 0] } }), chai({ face: { mouth: 'smile' } }), [house(470, 410, 0.8), P.box(640, 396, 1), P.mango(640, 350, 1), tok(720, 404)], curb),
  ],
  [
    wide('street', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 0] } }), chai({ r: 'hold', face: { mouth: 'smile' } }), [P.toolbox(540, 400, 0.8), tok(690, 404)], curb),
    tall('street2', 'L', chai({ r: 'thumb', face: { mouth: 'grin' } }), [P.toolbox(170, 880, 0.75, true), tok(430, 884, { mouth: 'open' })], curb),
    tall('street2', 'R', ben({ r: 'hold', face: { mouth: 'smile', look: [-4, 4] } }), [laptop(190, 880, 1.2), house(470, 700, 0.6), tok(500, 884)], curb),
    wide('street', 'L', ben({ r: 'raise', face: { mouth: 'grin' } }), chai({ r: 'raise', face: { mouth: 'grin' } }), [house(540, 410, 0.9), tok(690, 404)], curb),
  ],
];
