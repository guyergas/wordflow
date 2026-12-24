// Chapter 15: sunset with Mali.
import { C, P, tall, tok, wide } from '../scene.mjs';
const ben = (pose = {}) => ['ben', pose], mali = (pose = {}) => ['mali', pose];
const sand = { wood: '#EED9A4' };
const film = (x, y) => P.sign(x, y, 130, 110, `<path d="M${x - 40} ${y - 30} h80 v60 h-80z" fill="#2B2B30"/><path d="M${x - 14} ${y - 16} l34 16 l-34 16z" fill="#fff"/>`);
export default [
  [
    wide('dusk', 'L', ben({ r: 'point', face: { mouth: 'grin', look: [5, -2] } }), mali({ face: { mouth: 'smile' } }), [P.longtail(540, 330, 0.5), tok(690, 404)], sand),
    tall('dusk2', 'L', ben({ r: 'head', face: { mouth: 'wavy', sweat: 2 } }), [P.sun(430, 340, 50, '#FFB347'), tok(440, 884, { mouth: 'open' })], sand),
    tall('dusk2', 'R', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), [P.longtail(200, 860, 0.7), tok(500, 884)], sand),
    wide('dusk', 'L', ben({ r: 'belly', face: { eyes: 'squint', mouth: 'smile', blush: true } }), mali({ face: { mouth: 'grin' } }), [P.heart(420, 220, 1.2), tok(540, 404)], sand),
  ],
  [
    wide('dusk', 'L', ben({ r: 'head', face: { eyes: 'wide', mouth: 'o', look: [5, 0] } }), mali({ r: 'offer', face: { mouth: 'grin' } }), [tok(540, 400, { mouth: 'open' }, 1)], sand),
    tall('dusk2', 'L', ben({ r: 'belly', l: 'belly', face: { eyes: 'squint', mouth: 'laugh' } }), [tok(150, 880, { mouth: 'open' }, 1)], sand),
    tall('dusk2', 'R', ben({ r: 'chin', face: { mouth: 'o', brows: 'up' } }), [tok(190, 880, {}, 1), P.sparkle(190, 780, 1)], sand),
    wide('dusk', 'L', ben({ r: 'thumb', face: { mouth: 'smile', look: [5, 0] } }), mali({ r: 'thumb', face: { mouth: 'smile' } }), [tok(540, 404)], sand),
  ],
  [
    wide('dusk', 'L', ben({ r: ['M74 100 Q130 60 150 -20', [152, -30], 10, 'point'], face: { mouth: 'o', look: [3, -4] } }), mali({ face: { mouth: 'smile', look: [0, -4] } }), [P.cloud(540, 200, 1, '#9AA0B4'), tok(690, 404)], sand),
    tall('dusk2', 'L', ben({ r: 'thumb', face: { mouth: 'smile' } }), [P.cloud(150, 380, 0.8, '#9AA0B4'), P.rain(90, 420, 130, 200), tok(440, 884)], sand),
    tall('dusk2', 'R', ben({ l: 'up', r: 'up', face: { mouth: 'wavy', brows: 'worried' } }), [P.cloud(190, 380, 0.8, '#fff'), P.sun(470, 380, 34), tok(500, 884)], sand),
    wide('dusk', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), mali({ r: 'chin', face: { mouth: 'smile', look: [0, -4] } }), [P.cloud(540, 220, 0.9, '#9AA0B4'), tok(540, 404)], sand),
  ],
  [
    wide('dusk', 'L', ben({ r: 'point', face: { mouth: 'grin', look: [5, 0] } }), mali({ face: { mouth: 'smile' } }), [P.plate(540, 410, 1.5, '#E9B872', 16), P.steam(530, 350, 0.8), tok(690, 404)], sand),
    tall('dusk2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [3, 0] } }), [P.palm(150, 900, 0.8, '#2E6B3A'), tok(440, 884)], sand),
    tall('dusk2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 2] } }), [film(190, 800), tok(500, 884)], sand),
    wide('dusk', 'R', ben({ r: 'raise', face: { mouth: 'grin' } }), mali({ r: 'raise', face: { mouth: 'grin' } }), [P.heart(540, 250, 1.1), tok(540, 404, { mouth: 'open' })], sand),
  ],
];
