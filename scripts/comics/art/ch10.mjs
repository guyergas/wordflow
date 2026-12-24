// Chapter 10: a songthaew to the beach.
import { C, P, at, g, ol, tall, tok, wide } from '../scene.mjs';
const ben = (pose = {}) => ['ben', pose];
const driver = (pose = {}) => ['extra', { ...pose, extra: { hair: 'cap', hairColor: '#2E3A59', top: '#F2C230', topS: '#00000025', skin: '#A96E47', wide: 1.1 } }];
const curb = { wood: '#B9BEC4' }, sand = { wood: '#EED9A4' };
const truck = (x, y, s = 0.6) => P.songthaew(x, y, s);
const clock = (x, y, s = 1, hand = 60) => g(at(x, y, s), `<circle r="54" fill="#fff" ${ol()}/><path d="M0 0 v-34" ${ol(7)}/><path d="M0 0 l${Math.sin(hand / 57.3) * 26} ${-Math.cos(hand / 57.3) * 26}" ${ol(7, C.red)}/><circle r="6" fill="${C.ink}"/>`);
const plane = (x, y, s = 1) => g(at(x, y, s), `<path d="M-70 0 q60 -24 130 0 q-60 20 -130 0z" fill="#fff" ${ol(4.5)}/><path d="M-10 -8 l-30 -50 h24 l40 50z M-10 8 l-30 50 h24 l40 -50z M-60 -4 l-20 -28 h16 l20 28z" fill="#DDE6EE" ${ol(4)}/>`);
const hotel = (x, y, s = 1) => g(at(x, y, s), `<rect x="-70" y="-180" width="140" height="180" fill="#F4EFE1" ${ol()}/>${[0, 1, 2].map((r) => [-40, 0, 40].map((c) => `<rect x="${c - 13}" y="${-160 + r * 46}" width="26" height="28" fill="#9CC9DE" ${ol(3)}/>`).join('')).join('')}<rect x="-18" y="-40" width="36" height="40" fill="${C.wood}" ${ol(3)}/>`);
const umbrella = (x, y, s = 1) => g(at(x, y, s), `<path d="M0 0 v-150" ${ol(7)}/><path d="M-90 -150 q90 -80 180 0z" fill="${C.red}" ${ol()}/><path d="M-30 -150 q30 -60 60 0" fill="#fff" ${ol(3)}/>`);
export default [
  [
    wide('road', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 0] } }), driver({ r: 'hold', face: { eyes: 'squint', mouth: 'smile' } }), [truck(560, 470, 0.62), tok(380, 404)], { ...curb, back: [`<rect x="0" y="330" width="1080" height="60" fill="${C.sea}"/>`] }),
    tall('road2', 'L', ben({ r: 'point', face: { mouth: 'o', look: [3, -3] } }), [plane(170, 780, 1.4), tok(430, 884)], curb),
    tall('road2', 'R', ben({ r: 'hold', face: { mouth: 'smile', look: [-4, 4] } }), [P.phone(476, 590, 1.2, 10, '#F4EFE1'), hotel(180, 890, 1.1), tok(520, 884)], curb),
    wide('road', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), driver({ r: 'raise', face: { mouth: 'grin' } }), [truck(540, 470, 0.62), tok(400, 404, { mouth: 'open' })], curb),
  ],
  [
    wide('road', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [5, 0] } }), driver({ face: { mouth: 'smile' } }), [`<path d="M400 380 q140 -120 280 0" fill="none" ${ol(6)} stroke-dasharray="4 18"/>`, umbrella(700, 410, 0.7), tok(400, 404)], curb),
    tall('road2', 'L', ben({ r: 'chin', face: { mouth: 'wavy', brows: 'worried' } }), [clock(150, 800, 1.4, 120), tok(430, 884, { eyes: 'closed' })], curb),
    tall('road2', 'R', ben({ r: 'one', face: { mouth: 'o' } }), [clock(190, 800, 1.4, 60), tok(500, 884)], curb),
    wide('road', 'R', ben({ r: 'belly', face: { eyes: 'closed', mouth: 'smile' } }), driver({ r: 'two', face: { mouth: 'grin' } }), [clock(540, 320, 1, 120), tok(400, 404, { eyes: 'closed' })], curb),
  ],
  [
    wide('road', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 0] } }), driver({ r: 'thumb', face: { mouth: 'smile' } }), [truck(560, 470, 0.62), umbrella(330, 180, 0.4), tok(380, 404)], curb),
    tall('dusk2', 'L', ben({ r: ['M74 100 Q130 200 90 290', [88, 300], 180, 'point'], face: { mouth: 'smile', look: [3, 4] } }), [umbrella(150, 890, 1.1), tok(430, 884)], sand),
    tall('dusk2', 'R', driver({ r: 'point', face: { mouth: 'grin' } }), [umbrella(190, 890, 1.2), tok(500, 884, { mouth: 'open' })], sand),
    wide('dusk', 'L', ben({ r: 'forward', face: { mouth: 'smile', look: [5, 0] } }), driver({ r: 'offer', face: { mouth: 'smile' } }), [P.note(430, 330, 0.8, '#7EB66A', -6), umbrella(600, 414, 0.8), tok(720, 404)], sand),
  ],
  [
    wide('dusk', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [5, 0] } }), driver({ face: { mouth: 'smile' } }), [truck(560, 470, 0.62), clock(380, 330, 0.7, 180), tok(720, 404)], sand),
    tall('dusk2', 'L', ben({ r: 'raise', face: { mouth: 'smile' } }), [clock(150, 800, 1.4, 240), tok(430, 884)], sand),
    tall('dusk2', 'R', driver({ r: 'raise', face: { mouth: 'grin' } }), [clock(190, 800, 1.4, 180), tok(500, 884)], sand),
    wide('day', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 0] } }), driver({ r: 'chin', face: { mouth: 'smile' } }), [P.box(520, 396, 1.1), P.mango(520, 350, 1), P.pineapple(640, 350, 0.9), clock(400, 300, 0.7, 30), tok(720, 404)], curb),
  ],
];
