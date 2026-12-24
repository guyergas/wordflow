// Chapter 12: dinner at Uncle Chai's.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { house } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], chai = (pose = {}) => ['chai', pose];
const mat = { wood: '#A8744A' };
export default [
  [
    wide('night', 'L', ben({ r: 'offer', face: { mouth: 'smile', look: [5, 0] } }), chai({ r: 'hold', face: { mouth: 'smile' } }), [P.pot(540, 372, 0.9), P.steam(530, 360, 0.8), tok(690, 404)], mat),
    tall('night2', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), [P.pot(150, 830, 1.1), tok(430, 884)], mat),
    tall('night2', 'R', ben({ r: 'hold', face: { mouth: 'smile', look: [-4, 4] } }), [P.plate(170, 890, 1.5, '#fff', 2), P.plate(170, 870, 1.5, '#fff', 2), P.plate(170, 850, 1.5, '#fff', 2), tok(500, 884)], mat),
    wide('night', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), chai({ r: 'stop', face: { eyes: 'squint', mouth: 'smile' } }), [P.stool(420, 350, 0.8), tok(560, 404)], mat),
  ],
  [
    wide('night', 'L', ben({ r: 'point', face: { eyes: 'wide', mouth: 'grin', look: [5, 2] } }), chai({ face: { mouth: 'smile' } }), [P.bowl(540, 380, 1.6, '#7EB66A'), P.steam(530, 340, 0.8), tok(690, 404)], mat),
    tall('night2', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [-4, 4] } }), [P.wok(170, 880, 1.2), tok(430, 884)], mat),
    tall('night2', 'R', ben({ r: 'thumb', face: { eyes: 'squint', mouth: 'grin', blush: true } }), [P.plate(190, 890, 1.7, '#E9B872', 16), P.heart(190, 430, 1.2), tok(500, 884)], mat),
    wide('night', 'R', ben({ r: 'belly', face: { mouth: 'wavy' } }), chai({ r: 'offer', face: { mouth: 'grin' } }), [P.plate(440, 410, 1.4, '#E9B872', 30), P.bowl(580, 380, 1.4, '#7EB66A'), tok(690, 404, { mouth: 'open' })], mat),
  ],
  [
    wide('night', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), chai({ r: 'hold', face: { mouth: 'grin', brows: 'up' } }), [P.jar(600, 410, 1.2), P.chili(480, 390, 1.2, -10), tok(400, 404)], mat),
    tall('night2', 'L', ben({ r: 'one', face: { mouth: 'shy' } }), [P.chili(150, 840, 1.2, -20), tok(430, 884)], mat),
    tall('night2', 'R', ben({ r: 'stop', face: { mouth: 'wavy', brows: 'worried', sweat: 2 } }), [P.chili(160, 820, 2.2, -20), P.chili(240, 850, 1.8, 30), tok(500, 884, { mouth: 'o' })], mat),
    wide('night', 'L', ben({ r: 'thumb', face: { mouth: 'grin' } }), chai({ face: { mouth: 'smile' } }), [P.bowl(540, 380, 1.5, '#F4D58D'), tok(690, 404)], mat),
  ],
  [
    wide('night', 'L', ben({ r: 'belly', l: 'belly', face: { eyes: 'squint', mouth: 'smile', blush: true } }), chai({ r: 'raise', face: { mouth: 'grin' } }), [P.plate(540, 410, 1.4, '#fff', 2), tok(690, 404, { eyes: 'closed' })], mat),
    tall('night2', 'L', ben({ r: 'point', face: { mouth: 'grin', look: [3, 0] } }), [house(160, 890, 1.1), tok(430, 884)], mat),
    tall('night2', 'R', ben({ r: 'raise', face: { eyes: 'squint', mouth: 'smile' } }), [P.moon(190, 420, 36), tok(500, 884, { eyes: 'closed' })], mat),
    wide('night', 'R', ben({ r: 'carry', face: { mouth: 'grin' } }), chai({ r: 'raise', face: { mouth: 'grin' } }), [P.box(330, 300, 0.9, '#F4EFE1'), P.box(330, 250, 0.9, '#F4EFE1'), tok(540, 404)], mat),
  ],
];
