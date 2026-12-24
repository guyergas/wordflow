// Chapter 14: gifts from the weekend market.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { shirt } from './props.mjs';
const ben = (pose = {}) => ['ben', pose];
const seller = (pose = {}) => ['extra', { ...pose, extra: { hair: 'cap', hairColor: '#7EB66A', top: '#F2C230', skin: '#C68B62' } }];
export default [
  [
    wide('day', 'L', ben({ r: 'hold', face: { mouth: 'o', look: [5, 0] } }), seller({ face: { mouth: 'smile' } }), [P.bag(330, 330, 0.8, '#E9C892'), P.bag(520, 412, 1.1, '#C9A15B'), P.bag(640, 412, 1.1, '#E58A3C'), tok(720, 404)]),
    tall('day2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [3, 4] } }), [P.scarf(130, 800, 1.2, C.red), P.scarf(230, 800, 1.2, '#3C88C9'), P.scarf(330, 800, 1.2, '#7EB66A'), tok(440, 884)]),
    tall('day2', 'R', ben({ l: 'up', r: 'up', face: { mouth: 'wavy' } }), [shirt(190, 800, 0.9), shirt(380, 780, 1.4, '#E58A3C'), tok(520, 884)]),
    wide('day', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 0] } }), seller({ r: 'hold', face: { mouth: 'smile' } }), [shirt(540, 330, 1.1), tok(700, 404)]),
  ],
  [
    wide('day', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [5, 0] } }), seller({ r: 'chin', face: { mouth: 'o' } }), [P.scarf(480, 330, 1, C.red), P.scarf(600, 330, 1, '#3C88C9'), tok(720, 404)]),
    tall('day2', 'L', ben({ r: 'point', face: { mouth: 'grin', look: [3, 4] } }), [P.scarf(140, 800, 1.4, '#3C88C9'), P.scarf(330, 820, 1, C.red, 20), tok(440, 884)]),
    tall('day2', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), [P.scarf(190, 790, 1.5, '#3C88C9'), P.sparkle(120, 700, 1), P.sparkle(280, 690, 0.8), tok(500, 884)]),
    wide('day', 'R', ben({ r: 'belly', face: { mouth: 'shy', blush: true } }), seller({ l: 'up', r: 'up', face: { mouth: 'grin' } }), [P.scarf(330, 300, 0.9, '#3C88C9'), P.heart(560, 250, 1.2), tok(540, 404)]),
  ],
  [
    wide('day', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 0] } }), seller({ r: 'hold', face: { mouth: 'smile' } }), [P.gift(540, 380, 1.3, 1), tok(690, 404)]),
    tall('day2', 'L', ben({ r: 'offer', face: { mouth: 'smile' } }), [P.gift(180, 850, 1.5, 1.4), tok(440, 884)]),
    tall('day2', 'R', ben({ r: 'stop', face: { mouth: 'smile', look: [-4, 2] } }), [P.bag(150, 890, 1.3, '#C9A15B'), P.bag(270, 890, 1.3, '#E58A3C'), tok(500, 884)]),
    wide('day', 'L', ben({ r: 'raise', face: { mouth: 'grin', look: [5, 0] } }), seller({ face: { mouth: 'grin' } }), [P.gift(440, 384, 0.9), P.gift(540, 384, 0.9), P.gift(640, 384, 0.9), tok(730, 404)]),
  ],
  [
    wide('day', 'L', ben({ r: 'chin', face: { mouth: 'shy', look: [5, 0] } }), seller({ r: 'chin', face: { mouth: 'wavy' } }), [P.gift(480, 384, 1), P.note(620, 390, 0.8, '#C9A15B', -6), tok(720, 404)]),
    tall('day2', 'L', ben({ r: 'one', face: { mouth: 'shy', blush: true } }), [P.coins(150, 890, 1.5, 4), tok(440, 884)]),
    tall('day2', 'R', ben({ r: 'raise', face: { mouth: 'smile' } }), [P.gift(120, 850, 1), P.gift(230, 850, 1), P.gift(340, 850, 1), tok(520, 884)]),
    wide('day', 'R', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), seller({ r: 'thumb', face: { mouth: 'grin' } }), [P.note(540, 330, 0.9, '#C9A15B', 8), P.sparkle(450, 260, 1), P.sparkle(640, 280, 0.8), tok(540, 404, { mouth: 'open' })]),
  ],
];
