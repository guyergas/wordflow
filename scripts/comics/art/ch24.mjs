// Chapter 24: a boat to the island.
import { C, P, tall, tok, wide } from '../scene.mjs';
import { clock, ticket } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], mali = (pose = {}) => ['mali', pose];
const seller = (pose = {}) => ['extra', { ...pose, extra: { hair: 'long', hairColor: '#3A2A20', top: '#3C88C9', skin: '#C98A5E' } }];
const tourist = (pose = {}) => ['extra', { ...pose, extra: { hair: 'cap', hairColor: '#F4EFE1', top: '#E86A57', skin: '#F0C9A8' } }];
const pier = { wood: '#B98A5E' };
const green = '#8CC084';
export default [
  [
    wide('sea', 'L', ben({ r: 'two', face: { mouth: 'smile', look: [5, 0] } }), seller({ r: 'hold', face: { mouth: 'smile' } }), [ticket(480, 380, 0.9, -8), ticket(600, 390, 0.9, 6), tok(700, 404)], pier),
    tall('sea2', 'L', ben({ r: 'chin', face: { mouth: 'o' } }), [ticket(150, 830, 1.3, -10), `<path d="M260 800 h120 M360 780 l24 20 l-24 20 M380 850 h-120 M280 830 l-24 20 l24 20" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`, tok(440, 884)], pier),
    tall('sea2', 'R', ben({ r: 'one', face: { mouth: 'smile' } }), [ticket(190, 830, 1.5, -6), tok(500, 884)], pier),
    wide('sea', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), seller({ r: 'offer', face: { mouth: 'smile', brows: 'up' } }), [P.boat(540, 380, 0.5), tok(400, 404)], pier),
  ],
  [
    wide('sea', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 0] } }), seller({ face: { mouth: 'smile' } }), [P.boat(540, 370, 0.6), tok(700, 404)], pier),
    tall('sea2', 'L', ben({ r: 'chin', face: { mouth: 'o' } }), [P.boat(180, 720, 0.45), clock(150, 850, 1, 200), tok(440, 884)], pier),
    tall('sea2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 0] } }), [P.palm(170, 900, 0.7, '#2E6B3A'), clock(330, 850, 0.9, 90), tok(520, 884)], pier),
    wide('sea', 'R', ben({ l: 'up', r: 'up', face: { eyes: 'wide', mouth: 'shout' } }), seller({ r: 'raise', face: { mouth: 'smile' } }), [clock(540, 320, 1, 60), tok(400, 404, { mouth: 'open' })], pier),
  ],
  [
    wide('sea', 'L', ben({ r: 'belly', l: 'head', face: { eyes: 'dizzy', mouth: 'wavy', tint: green } }), mali({ r: 'chin', face: { mouth: 'o', brows: 'worried' } }), [P.wave(380, 300, 320), P.wave(400, 340, 300), tok(540, 404, { eyes: 'dizzy', tint: green })], pier),
    tall('sea2', 'L', ben({ r: 'belly', face: { mouth: 'wavy', brows: 'worried', tint: green } }), [P.pill(150, 850, 1.8, -20), tok(440, 884, { tint: green })], pier),
    tall('sea2', 'R', ben({ r: 'forward', face: { eyes: 'dizzy', mouth: 'wavy', tint: green } }), [P.bag(190, 890, 1.5, '#FBF3E4'), tok(500, 884, { eyes: 'dizzy', tint: green })], pier),
    wide('sea', 'L', ben({ r: 'thumb', face: { mouth: 'smile', blush: true } }), mali({ r: 'thumb', face: { mouth: 'grin' } }), [P.palm(540, 420, 0.6, '#2E6B3A'), tok(690, 404)], { wood: '#EED9A4' }),
  ],
  [
    wide('sea', 'L', ben({ r: 'forward', face: { mouth: 'smile', look: [5, 0] } }), tourist({ r: 'chin', face: { mouth: 'smile' } }), [P.phone(440, 340, 0.8, 10, '#9CC9DE'), tok(690, 404)], { wood: '#EED9A4' }),
    tall('sea2', 'L', ben({ r: ['M74 100 Q130 200 90 290', [88, 300], 180, 'point'], face: { mouth: 'smile', look: [3, 4] } }), [P.palm(140, 900, 0.7, '#2E6B3A'), tok(440, 884)], { wood: '#EED9A4' }),
    tall('sea2', 'R', ben({ r: 'one', face: { mouth: 'grin' } }), [P.phone(190, 820, 1.4, -8, '#9CC9DE'), tok(500, 884)], { wood: '#EED9A4' }),
    wide('sea', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), tourist({ r: 'carry', face: { mouth: 'grin' } }), [P.phone(752, 262, 0.7, 0, '#9CC9DE'), P.sparkle(700, 200, 1), tok(330, 200, { mouth: 'open' }, 0.8)], { wood: '#EED9A4' }),
  ],
];
