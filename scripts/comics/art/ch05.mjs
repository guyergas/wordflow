// Chapter 5: breakfast at a street stall.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { friedEgg, hourglass, lime } from './props.mjs';
const ben = (pose = {}) => ['ben', pose];
const cook = (pose = {}) => ['extra', { ...pose, extra: { hair: 'cap', hairColor: '#D94F3D', top: '#F4F1EA', topS: '#00000025', skin: '#B9784F', apron: ['#3C6E8F', '#2C5570'] } }];
const cart = { wood: '#6E8FA6' };
export default [
  [
    wide('street', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin', look: [5, 0] } }), cook({ r: 'hold', face: { mouth: 'smile' } }), [P.wok(620, 400, 0.9), P.plate(460, 412, 1.5, '#E9B872', 34), tok(360, 404)], cart),
    tall('street2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [3, 4] } }), [P.plate(160, 890, 1.7, '#E8A25A', 14), tok(430, 884)], cart),
    tall('street2', 'R', cook({ r: 'raise', face: { mouth: 'o', brows: 'up' } }), [P.plate(190, 890, 1.9, '#E9B872', 40), tok(500, 884, { mouth: 'o' })], cart),
    wide('street', 'L', ben({ r: 'thumb', face: { mouth: 'grin', look: [5, 0] } }), cook({ r: 'offer', face: { mouth: 'grin' } }), [P.plate(560, 400, 2, '#E9B872', 46), P.steam(550, 300, 0.9), tok(700, 404, { mouth: 'open' })], cart),
  ],
  [
    wide('street', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 2] } }), cook({ r: 'hold', face: { mouth: 'smile' } }), [P.plate(540, 410, 1.7, '#E9B872', 14), friedEgg(540, 380, 1.2), tok(690, 404)], cart),
    tall('street2', 'L', ben({ r: 'point', face: { mouth: 'grin', look: [3, 4] } }), [P.plate(160, 890, 1.6, '#E9B872', 14), P.chili(120, 800, 1.4, -20), P.chili(190, 810, 1.2, 30), tok(430, 884, { mouth: 'o' })], cart),
    tall('street2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 4] } }), [lime(150, 860, 1.5), lime(240, 870, 1.3), tok(500, 884)], cart),
    wide('street', 'L', ben({ r: 'chin', face: { mouth: 'wavy', sweat: 1, look: [5, 0] } }), cook({ r: 'hold', face: { mouth: 'grin' } }), [P.jar(600, 410, 1.2), P.chili(480, 390, 1.1, -10), tok(700, 404)], cart),
  ],
  [
    wide('street', 'L', ben({ r: 'chin', face: { mouth: 'wavy', brows: 'worried', look: [5, 0] } }), cook({ r: 'hold', face: { eyes: 'squint', mouth: 'smile' } }), [P.wok(600, 400, 1), hourglass(440, 350, 0.9), tok(720, 404)], cart),
    tall('street2', 'L', ben({ r: 'hip', l: 'head', face: { mouth: 'frown', brows: 'worried', sweat: 1 } }), [hourglass(140, 820, 1.2), tok(430, 884, { eyes: 'closed' })], cart),
    tall('street2', 'R', cook({ r: 'one', face: { mouth: 'grin' } }), [P.wok(200, 880, 1.1), tok(500, 884)], cart),
    wide('street', 'R', ben({ r: 'belly', face: { eyes: 'wide', mouth: 'o', look: [5, 0] } }), cook({ r: 'offer', face: { mouth: 'smile', brows: 'up' } }), [P.plate(560, 410, 1.6, '#E9B872', 20), P.steam(550, 350, 0.8), tok(380, 404)], cart),
  ],
  [
    wide('street', 'L', ben({ r: 'belly', l: 'belly', face: { mouth: 'wavy', brows: 'worried', look: [5, 0] } }), cook({ r: 'hold', face: { mouth: 'smile' } }), [P.wok(620, 400, 0.9), P.plate(470, 412, 1.4, '#fff', 2), tok(360, 404)], cart),
    tall('street2', 'L', ben({ r: 'stop', l: 'belly', face: { eyes: 'squint', mouth: 'smile', blush: true } }), [P.plate(150, 890, 1.6, '#fff', 2), tok(430, 884, { eyes: 'closed' })], cart),
    tall('street2', 'R', ben({ r: 'stop', face: { mouth: 'smile', look: [-4, 2] } }), [P.plate(180, 890, 1.7, '#E9B872', 20), P.steam(170, 830, 0.8), tok(500, 884)], cart),
    wide('street', 'L', ben({ r: 'raise', tote: true, face: { mouth: 'grin' } }), cook({ r: 'raise', face: { mouth: 'grin' } }), [P.wok(560, 400, 0.9), tok(700, 404, { mouth: 'open' })], cart),
  ],
];
