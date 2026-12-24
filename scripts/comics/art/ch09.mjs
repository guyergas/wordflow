// Chapter 9: a ride with Lek.
import { C, P, at, g, ol, tall, tok, wide } from '../scene.mjs';
const ben = (pose = {}) => ['ben', pose];
const lek = (pose = {}) => ['lek', { ...pose, face: { helmet: true, ...(pose.face ?? {}) } }];
const curb = { wood: '#B9BEC4' };
const arrow = (x, y, s = 1, rot = 0, col = C.red) => g(at(x, y, s, false, rot), `<path d="M-60 0 h80 M0 -34 L46 0 L0 34" fill="none" ${ol(18)}/><path d="M-60 0 h80 M0 -34 L46 0 L0 34" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`);
const stall = (x, y, s = 1) => g(at(x, y, s), `<rect x="-70" y="-60" width="140" height="70" fill="${C.wood}" ${ol()}/><path d="M-84 -60 h168 l-14 -40 h-140z" fill="${C.green}" ${ol()}/>`);
const turtle = (x, y, s = 1) => g(at(x, y, s), `<ellipse cx="0" cy="0" rx="50" ry="30" fill="#5BAA5E" ${ol(4.5)}/><circle cx="58" cy="-6" r="16" fill="#8BC34A" ${ol(4)}/><circle cx="64" cy="-10" r="3" fill="${C.ink}"/><path d="M-30 26 v14 M30 26 v14" ${ol(8)}/><path d="M-20 -10 l20 -12 l20 12 l-20 12z" fill="none" ${ol(3)}/>`);
export default [
  [
    wide('road', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 0] } }), lek({ r: 'thumb', face: { mouth: 'grin' } }), [P.motorbike(560, 470, 0.9), stall(690, 250, 0.7), tok(420, 404)], curb),
    tall('road2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [3, 0] } }), [tok(430, 884)], { ...curb, back: [P.sun(440, 330, 44), `<rect y="760" width="600" height="150" fill="${C.sea}"/>${P.wave(0, 790, 600)}`] }),
    tall('road2', 'R', lek({ r: 'raise', face: { mouth: 'grin' } }), [P.coins(180, 890, 1.5, 4), tok(500, 884)], curb),
    wide('road', 'L', ben({ r: 'thumb', face: { mouth: 'grin', look: [5, 0] } }), lek({ r: 'offer', face: { mouth: 'grin' } }), [P.motorbike(560, 470, 0.9), P.helmet(450, 330, 0.8), tok(700, 300)], curb),
  ],
  [
    wide('road', 'L', ben({ r: 'stop', l: 'head', face: { eyes: 'wide', mouth: 'shout', sweat: 2 } }), lek({ r: 'fist', face: { mouth: 'grin' } }), [`<path d="M360 300 h100 M340 340 h140 M370 380 h90" ${ol(7, '#fff')}/>`, P.motorbike(580, 470, 0.9), tok(430, 250, { eyes: 'dizzy' })], curb),
    tall('road2', 'L', ben({ r: 'stop', face: { mouth: 'wavy', brows: 'worried', sweat: 1 } }), [turtle(160, 860, 1.4), tok(430, 884)], curb),
    tall('road2', 'R', ben({ r: 'stop', l: 'head', face: { eyes: 'wide', mouth: 'o' } }), [`<path d="M150 760 L250 760 L200 660Z" fill="#F2C230" ${ol(6)}/><path d="M200 700 v30" ${ol(8)}/><circle cx="200" cy="746" r="5" fill="${C.ink}"/>`, tok(500, 884)], curb),
    wide('road', 'R', ben({ r: 'belly', face: { mouth: 'smile', look: [5, 0] } }), lek({ r: 'thumb', face: { mouth: 'grin' } }), [P.motorbike(540, 470, 0.9), turtle(330, 400, 0.6), tok(700, 300)], curb),
  ],
  [
    wide('road', 'L', ben({ l: 'point', face: { mouth: 'o', look: [-5, 0] } }), lek({ face: { mouth: 'smile' } }), [arrow(540, 300, 1.6, 180), P.motorbike(560, 470, 0.8), tok(700, 404)], curb),
    tall('road2', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 0] } }), [arrow(170, 800, 1.6, 0), tok(430, 884)], curb),
    tall('road2', 'R', ben({ r: 'one', face: { mouth: 'smile' } }), [arrow(190, 790, 1.6, -90), tok(500, 884)], curb),
    wide('road', 'L', ben({ r: 'head', l: 'up', face: { mouth: 'wavy', brows: 'worried', sweat: 2 } }), lek({ r: 'head', face: { mouth: 'wavy', brows: 'worried' } }), [arrow(460, 300, 1, 180), arrow(620, 300, 1, 0), arrow(540, 220, 1, -90), tok(540, 404, { eyes: 'dizzy' })], curb),
  ],
  [
    wide('road', 'L', ben({ r: 'stop', face: { mouth: 'open', look: [5, 0] } }), lek({ face: { mouth: 'grin' } }), [P.motorbike(580, 470, 0.9), stall(420, 250, 0.7), tok(700, 300)], curb),
    tall('road2', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), [stall(160, 880, 1.3), tok(430, 884, { mouth: 'open' })], curb),
    tall('road2', 'R', ben({ r: ['M74 100 Q130 200 90 290', [88, 300], 180, 'point'], face: { mouth: 'smile', look: [3, 4] } }), [stall(190, 880, 1.2), tok(500, 884)], curb),
    wide('road', 'L', ben({ r: 'forward', face: { mouth: 'grin', look: [5, 0] } }), lek({ r: 'offer', face: { mouth: 'grin' } }), [P.note(430, 330, 0.8, '#7EB66A', -6), P.motorbike(580, 470, 0.9), tok(700, 300)], curb),
  ],
];
