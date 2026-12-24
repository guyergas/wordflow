// Chapter 22: at the pharmacy.
import { C, P, at, g, ol, tall, tok, wide } from '../scene.mjs';
import { clock, cross } from './props.mjs';
const ben = (pose = {}) => ['ben', pose];
const ph = (pose = {}) => ['extra', { ...pose, extra: { hair: 'long', top: '#FFFFFF', skin: '#D9A27A', glasses: true } }];
const c = { wood: '#E3EEF2' };
const med = (x, y, s = 1, col = '#B07A4A') => g(at(x, y, s), `<rect x="-26" y="-60" width="52" height="70" rx="8" fill="${col}" ${ol(4)}/><rect x="-20" y="-78" width="40" height="18" rx="4" fill="#fff" ${ol(4)}/><rect x="-18" y="-40" width="36" height="30" fill="#fff" ${ol(3)}/><path d="M0 -36 v22 M-11 -25 h22" stroke="${C.green}" stroke-width="6"/>`);
const tube = (x, y, s = 1) => g(at(x, y, s), `<path d="M-24 -70 h48 l-8 90 h-32z" fill="#F2C230" ${ol(4)}/><rect x="-12" y="20" width="24" height="16" fill="#fff" ${ol(4)}/><circle cy="-30" r="12" fill="#FFB347" ${ol(3)}/>`) + P.sun(x + 70 * s, y - 80 * s, 20 * s);
const plus = (x, y) => `<rect x="${x - 40}" y="${y - 40}" width="80" height="80" rx="10" fill="#fff" ${ol(4)}/><path d="M${x} ${y - 24} v48 M${x - 24} ${y} h48" stroke="${C.green}" stroke-width="14"/>`;
export default [
  [
    wide('shop', 'L', ben({ r: 'head', face: { mouth: 'wavy', brows: 'worried', look: [5, 0] } }), ph({ face: { mouth: 'smile' } }), [med(540, 410, 1.1), plus(540, 250), tok(690, 404)], c),
    tall('shop2', 'L', ben({ r: 'chin', face: { mouth: 'open', brows: 'worried' } }), [med(150, 890, 1.5, '#C9542E'), `<path d="M300 460 l30 -10 M306 480 l34 0" ${ol(5)}/>`, tok(440, 884)], c),
    tall('shop2', 'R', ben({ r: 'belly', l: 'belly', face: { mouth: 'wavy', brows: 'worried', sweat: 1, tint: '#9CC79A' } }), [med(190, 890, 1.5, '#7EB66A'), tok(500, 884)], c),
    wide('shop', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 0] } }), ph({ r: 'hold', face: { mouth: 'smile' } }), [tube(540, 390, 1.1), tok(690, 404)], c),
  ],
  [
    wide('shop', 'L', ben({ r: 'chin', face: { mouth: 'frown', brows: 'worried', look: [5, 0] } }), ph({ r: 'chin', face: { mouth: 'o' } }), [P.scarf(330, 300, 0.5, C.red), tok(540, 404)], c),
    tall('shop2', 'L', ben({ r: 'head', l: 'head', face: { mouth: 'frown', brows: 'worried' } }), [`<path d="M150 420 l20 30 l20 -30 M400 420 l-20 30 l-20 -30" ${ol(6, C.red)}/>`, tok(440, 884)], c),
    tall('shop2', 'R', ben({ r: 'head', face: { mouth: 'wavy', brows: 'worried', sweat: 2, blush: true } }), [`<rect x="170" y="700" width="30" height="170" rx="15" fill="#fff" ${ol(4)}/><rect x="178" y="760" width="14" height="104" rx="7" fill="${C.red}"/><circle cx="185" cy="880" r="26" fill="${C.red}" ${ol(4)}/>`, tok(500, 884)], c),
    wide('shop', 'L', ben({ r: 'belly', l: 'belly', face: { mouth: 'frown', brows: 'worried', tint: '#9CC79A' } }), ph({ r: 'offer', face: { mouth: 'smile', brows: 'up' } }), [med(540, 410, 1.1), tok(690, 404)], c),
  ],
  [
    wide('shop', 'L', ben({ r: 'hold', face: { mouth: 'o', look: [5, 0] } }), ph({ face: { mouth: 'smile' } }), [P.medbox(330, 330, 0.8), P.sun(500, 300, 26), P.moon(620, 300, 22), tok(690, 404)], c),
    tall('shop2', 'L', ben({ r: 'chin', face: { mouth: 'o' } }), [P.plate(150, 890, 1.5, '#E9B872', 14), P.pill(330, 860, 1.6, -20), tok(440, 884)], c),
    tall('shop2', 'R', ben({ r: 'two', face: { mouth: 'o' } }), [P.pill(150, 860, 1.6, -20), P.pill(260, 870, 1.6, 20), tok(500, 884)], c),
    wide('shop', 'R', ben({ r: 'thumb', face: { mouth: 'smile' } }), ph({ r: 'raise', face: { mouth: 'smile' } }), [P.medbox(540, 370, 1.1), tok(400, 404)], c),
  ],
  [
    wide('shop', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 2] } }), ph({ r: 'hold', face: { mouth: 'smile' } }), [P.medbox(540, 380, 1), `<path d="M620 250 h30 l-30 30 h30 M670 220 h20 l-20 20 h20" fill="none" ${ol(5)}/>`, tok(690, 404, { eyes: 'closed' })], c),
    tall('shop2', 'L', ben({ r: 'stop', face: { mouth: 'wavy', brows: 'worried' } }), [P.pill(150, 850, 2, -20), cross(150, 850, 1), tok(440, 884)], c),
    tall('shop2', 'R', ben({ r: 'point', l: 'head', face: { mouth: 'frown', brows: 'worried', blush: true } }), [med(190, 890, 1.5, '#F4A7B9'), tok(500, 884)], c),
    wide('shop', 'R', ben({ r: 'chin', face: { mouth: 'o' } }), ph({ r: 'chin', face: { eyes: 'closed', mouth: 'o' } }), [P.pill(540, 400, 1.4), tok(660, 404, { eyes: 'closed' })], c),
  ],
];
