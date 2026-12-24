// Chapter 13: shopping for a party.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { beer, pig } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], mali = (pose = {}) => ['mali', pose], lek = (pose = {}) => ['lek', pose], chai = (pose = {}) => ['chai', pose];
const griller = (pose = {}) => ['extra', { ...pose, extra: { hair: 'beanie', hairColor: '#3C6E8F', top: '#E9E4D8', skin: '#B9784F', apron: ['#B83A2C', '#8E2A20'] } }];
const chicken = (x, y, s = 1) => P.plate(x, y, s, '#C9772E', 18);
export default [
  [
    wide('stall', 'L', ben({ r: 'two', face: { mouth: 'smile', look: [5, 0] } }), griller({ r: 'hold', face: { mouth: 'smile' } }), [chicken(480, 410, 1.4), chicken(620, 410, 1.4), P.steam(540, 350, 0.8), tok(380, 404)]),
    tall('stall2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [3, 4] } }), [P.bag(150, 890, 1.4, '#FBF3E4'), P.bowl(330, 850, 1.3, '#fff'), tok(440, 884)]),
    tall('stall2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 4] } }), [P.jar(180, 890, 1.5, '#C9542E'), tok(500, 884)]),
    wide('stall', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), griller({ r: 'raise', face: { mouth: 'smile', brows: 'up' } }), [P.bag(480, 412, 1.1, '#FBF3E4'), P.bag(600, 412, 1.1, '#FBF3E4'), tok(380, 404)]),
  ],
  [
    wide('stall', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [5, 0] } }), mali({ face: { mouth: 'smile' } }), [beer(480, 414, 0.9), P.bottle(600, 380, 0.9), tok(690, 404)]),
    tall('stall2', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [-4, 4] } }), [chicken(130, 890, 1.4), P.sign(330, 800, 110, 100, pig(330, 800, 1)), tok(440, 884)]),
    tall('stall2', 'R', ben({ l: 'up', r: 'up', face: { mouth: 'wavy' } }), [P.plate(150, 890, 1.4, '#E9B872', 14), P.plate(330, 890, 1.4, '#E0603A', 14), tok(520, 884)]),
    wide('stall', 'R', ben({ r: 'belly', face: { eyes: 'wide', mouth: 'o' } }), mali({ r: 'two', face: { mouth: 'grin' } }), [beer(480, 414, 0.9), P.bottle(600, 380, 0.9), tok(380, 404, { mouth: 'open' })]),
  ],
  [
    wide('stall', 'L', ben({ r: 'raise', face: { mouth: 'wavy', brows: 'worried', sweat: 2 } }), lek({ r: 'chin', face: { mouth: 'o' } }), [P.box(460, 396, 1.1), P.box(460, 340, 1.1), P.bag(600, 412, 1.3, '#FBF3E4'), tok(700, 404)]),
    tall('stall2', 'L', ben({ r: 'carry', l: 'carry', face: { mouth: 'shout', sweat: 2 } }), [P.box(280, 360, 1.6), tok(440, 884, { mouth: 'o' })], { counter: false }),
    tall('stall2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 4] } }), [P.bag(190, 890, 2, '#FBF3E4'), tok(500, 884)]),
    wide('stall', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), lek({ r: 'fist', face: { mouth: 'grin' } }), [P.motorbike(540, 470, 0.9), P.box(520, 330, 1), P.box(520, 280, 0.9), tok(700, 300)]),
  ],
  [
    wide('night', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 2] } }), mali({ r: 'chin', face: { mouth: 'smile' } }), [chicken(460, 410, 1.2), P.bowl(580, 384, 1.2, '#fff'), beer(680, 414, 0.7), tok(380, 404)]),
    tall('night2', 'L', ben({ r: 'chin', face: { mouth: 'wavy', look: [-4, 4] } }), [P.bag(140, 890, 1.4, '#FBF3E4'), tok(440, 884)]),
    tall('night2', 'R', chai({ r: 'thumb', face: { eyes: 'squint', mouth: 'grin' } }), [chicken(170, 890, 1.6), beer(330, 894, 1), tok(500, 884)]),
    wide('night', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), mali({ r: 'raise', face: { mouth: 'laugh' } }), [chicken(440, 410, 1.2), P.bowl(560, 384, 1.2, '#fff'), beer(660, 414, 0.7), tok(730, 404, { mouth: 'open' })]),
  ],
];
