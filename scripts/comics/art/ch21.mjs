// Chapter 21: a flat tyre on the road.
import { C, P, at, g, ol, tall, tok, wide } from '../scene.mjs';
import { clock, pump, tire } from './props.mjs';
const ben = (pose = {}) => ['ben', pose];
const uncle = (pose = {}) => ['extra', { ...pose, extra: { hair: 'bald', top: '#E9E4D8', skin: '#A96E47' } }];
const mech = (pose = {}) => ['extra', { ...pose, extra: { hair: 'bun', hairColor: '#8E9AA2', top: '#3C6E8F', skin: '#B9784F' } }];
const girl = (pose = {}) => ['extra', { ...pose, extra: { hair: 'cap', hairColor: '#D94F3D', top: '#F2C230', skin: '#D9A27A' } }];
const curb = { wood: '#B9BEC4' };
const wrench = (x, y, s = 1, r = -30) => g(at(x, y, s, false, r), `<path d="M-60 0 h100" ${ol(16)}/><path d="M-60 0 h100" stroke="${C.steel}" stroke-width="8" stroke-linecap="round"/><path d="M40 -20 a22 22 0 1 0 0 40 l-10 -20z" fill="${C.steel}" ${ol(4)}/>`);
const garage = (x, y, s = 1) => g(at(x, y, s), `<rect x="-90" y="-110" width="180" height="110" fill="#D9DEE3" ${ol()}/><rect x="-60" y="-70" width="120" height="70" fill="#5C6970" ${ol(4)}/><path d="M-100 -110 h200" ${ol(10, C.red)}/>`);
export default [
  [
    wide('road', 'L', ben({ r: ['M74 100 Q150 190 250 220', [262, 226], 110, 'point'], face: { mouth: 'frown', brows: 'worried', look: [5, 4] } }), uncle({ r: 'chin', face: { mouth: 'o' } }), [P.motorbike(560, 470, 0.9), tire(470, 440, 0.5, true), tok(700, 300)], curb),
    tall('road2', 'L', ben({ r: 'head', face: { mouth: 'wavy', brows: 'worried', sweat: 1 } }), [P.songthaew(260, 900, 0.5), `<path d="M300 700 q10 -40 -10 -70 q30 10 20 50" fill="#B9BEC4" opacity=".8"/>`, tok(60, 884)], curb),
    tall('road2', 'R', ben({ r: 'point', face: { mouth: 'frown', brows: 'worried', look: [-4, 4] } }), [P.motorbike(230, 880, 0.8), tok(520, 884)], curb),
    wide('road', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'shout', sweat: 1 } }), uncle({ r: 'raise', face: { mouth: 'smile' } }), [tire(540, 380, 0.8, true), tok(540, 330)], curb),
  ],
  [
    wide('road', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [5, 0] } }), uncle({ r: 'point', face: { mouth: 'smile' } }), [garage(560, 410, 0.7), tok(400, 404)], curb),
    tall('road2', 'L', ben({ r: 'point', face: { mouth: 'o', look: [3, 0] } }), [wrench(160, 820, 1.4), tok(440, 884)], curb),
    tall('road2', 'R', ben({ r: 'chin', face: { mouth: 'wavy', sweat: 1 } }), [garage(190, 890, 0.8), `<path d="M300 860 h160" ${ol(6)} stroke-dasharray="6 16"/>`, tok(500, 884)], curb),
    wide('road', 'R', ben({ r: 'thumb', face: { mouth: 'smile' } }), uncle({ r: 'point', face: { mouth: 'grin' } }), [garage(540, 410, 0.9), tok(400, 404)], curb),
  ],
  [
    wide('road', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 2] } }), mech({ r: 'hold', face: { mouth: 'smile' } }), [tire(540, 370, 0.8, true), wrench(680, 300, 0.8), tok(420, 404)], curb),
    tall('road2', 'L', ben({ r: 'chin', face: { mouth: 'o' } }), [clock(150, 800, 1.3, 90), tok(440, 884)], curb),
    tall('road2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 4] } }), [tire(190, 820, 1.2), P.sparkle(120, 730, 1), tok(500, 884)], curb),
    wide('road', 'R', ben({ r: 'thumb', face: { mouth: 'smile' } }), mech({ r: 'raise', face: { mouth: 'grin' } }), [tire(480, 370, 0.8), clock(640, 320, 0.8, 90), tok(400, 404)], curb),
  ],
  [
    wide('road', 'L', ben({ r: 'thumb', face: { mouth: 'grin', look: [5, 0] } }), girl({ r: 'hold', face: { mouth: 'smile' } }), [pump(620, 420, 0.9), P.motorbike(440, 470, 0.7), tok(720, 404)], curb),
    tall('road2', 'L', ben({ r: 'forward', face: { mouth: 'smile' } }), [P.note(420, 690, 1, '#E86A57', -6), pump(140, 890, 1), tok(440, 884)], curb),
    tall('road2', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), [P.coins(170, 890, 1.5, 6), P.note(310, 870, 0.9, '#7EB66A', 8), tok(520, 884)], curb),
    wide('road', 'R', ben({ r: 'chin', face: { mouth: 'smile' } }), girl({ r: 'offer', face: { mouth: 'smile', brows: 'up' } }), [pump(540, 420, 1), tok(400, 404)], curb),
  ],
];
