// Chapter 6: the minimart on the corner.
import { C, P, at, g, ol, tall, tok, wide } from '../scene.mjs';
import { card, cross, wallet } from './props.mjs';
const ben = (pose = {}) => ['ben', pose];
const clerk = (pose = {}) => ['extra', { ...pose, extra: { hair: 'bun', top: '#3E8E5E', topS: '#00000025', skin: '#D9A27A' } }];
const till = { wood: '#D9DEE3' };
const toast = (x, y, s = 1, hot = false) => g(at(x, y, s), `<path d="M-40 0 L0 -50 L40 0Z" fill="#E9B872" ${ol(4)}/><path d="M-30 -4 h60" ${ol(5, '#7EB66A')}/>${hot ? '<circle r="60" cy="-20" fill="#F28C28" opacity=".3"/>' : ''}`);
const microwave = (x, y, s = 1) => g(at(x, y, s), `<rect x="-80" y="-60" width="160" height="100" rx="8" fill="#E3E6EA" ${ol()}/><rect x="-66" y="-46" width="96" height="72" rx="4" fill="#2E3A59" ${ol(3)}/><circle cx="54" cy="-20" r="9" fill="#C9CDD2" ${ol(3)}/><circle cx="54" cy="10" r="9" fill="#C9CDD2" ${ol(3)}/>`);
const spoon = (x, y, s = 1, rot = -30) => g(at(x, y, s, false, rot), `<path d="M0 0 h90" ${ol(8, C.steelS)}/><ellipse cx="-16" cy="0" rx="24" ry="14" fill="${C.steel}" ${ol(4)}/>`);
const fridge = (x, y, s = 1) => g(at(x, y, s), `<rect x="-90" y="-260" width="180" height="260" rx="8" fill="#DDF0F6" ${ol()}/><path d="M-90 -170 h180 M-90 -80 h180" ${ol(3)}/>${[-50, 0, 50].map((dx) => P.bottle(dx, -180, 0.45) + P.bottle(dx, -90, 0.45)).join('')}`);
const charger = (x, y, s = 1) => g(at(x, y, s), `<rect x="-26" y="-34" width="52" height="48" rx="8" fill="#fff" ${ol(4)}/><path d="M-10 -34 v-18 M10 -34 v-18" ${ol(6)}/><path d="M0 14 q0 50 50 40 q40 -8 30 -50" fill="none" ${ol(6)}/>`);
const wc = (x, y) => P.sign(x, y, 110, 110, `<circle cx="${x}" cy="${y - 22}" r="12" fill="${C.ink}"/><path d="M${x - 18} ${y - 6} h36 l8 46 h-52z" fill="${C.ink}"/>`);
export default [
  [
    wide('shop', 'R', ben({ r: 'hold', face: { mouth: 'smile', look: [5, 0] } }), clerk({ r: 'offer', face: { mouth: 'smile', brows: 'up' } }), [microwave(600, 380, 0.9), toast(420, 400, 1), tok(360, 404)], till),
    tall('shop2', 'L', ben({ r: 'thumb', face: { mouth: 'grin' } }), [microwave(150, 860, 1.1), toast(150, 850, 0.9, true), tok(430, 884)], till),
    tall('shop2', 'R', ben({ r: 'stop', face: { mouth: 'smile', look: [-4, 2] } }), [microwave(190, 860, 1.1), cross(190, 840, 1.1), tok(500, 884)], till),
    wide('shop', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 2] } }), clerk({ r: 'hold', face: { mouth: 'smile' } }), [P.bowl(480, 396, 1.1), spoon(620, 400, 1.2), tok(720, 404)], till),
  ],
  [
    wide('shop', 'R', ben({ r: 'chin', face: { look: [5, 0] } }), clerk({ r: 'offer', face: { mouth: 'smile', brows: 'up' } }), [P.bag(620, 410, 1.3, '#FBF3E4'), P.bottle(440, 380, 0.7), P.box(500, 396, 0.7, '#F2C230'), tok(360, 404)], till),
    tall('shop2', 'L', ben({ r: 'stop', face: { mouth: 'smile' } }), [P.bag(150, 890, 1.6, '#FBF3E4'), cross(150, 850, 1.1), tok(430, 884)], till),
    tall('shop2', 'R', ben({ r: 'stop', face: { mouth: 'smile', look: [-4, 2] } }), [P.glass(180, 760, 1.3, '#E58A3C', 110), cross(204, 720, 0.7), tok(500, 884)], till),
    wide('shop', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin', look: [5, 0] } }), clerk({ r: 'hold', face: { mouth: 'smile' } }), [P.bag(560, 412, 2, '#FBF3E4'), tok(700, 404, { mouth: 'open' })], till),
  ],
  [
    wide('shop', 'L', ben({ r: 'chin', l: 'hip', face: { mouth: 'o', sweat: 1, look: [5, 0] } }), clerk({ r: 'point', face: { mouth: 'smile' } }), [P.bottle(540, 380, 0.9), tok(680, 404)], till),
    tall('shop2', 'L', ben({ r: 'head', face: { mouth: 'wavy', brows: 'worried' } }), [tok(430, 884)], { ...till, back: [wc(120, 330)] }),
    tall('shop2', 'R', clerk({ r: 'point', face: { mouth: 'smile' } }), [tok(500, 884)], { ...till, back: [fridge(520, 880, 1)] }),
    wide('shop', 'L', ben({ r: 'hold', face: { mouth: 'wavy', brows: 'worried', look: [5, 0] } }), clerk({ face: { mouth: 'smile' } }), [P.phone(330, 330, 0.9, -10, '#3A1F1F'), charger(560, 380, 1.1), tok(690, 404)], till),
  ],
  [
    wide('shop', 'L', ben({ r: 'forward', face: { mouth: 'wavy', brows: 'worried', look: [5, 0] } }), clerk({ face: { eyes: 'wide', mouth: 'o' } }), [P.note(420, 330, 0.9, '#8FA1B0', -8), P.box(600, 400, 0.6, '#E86A57'), tok(700, 404)], till),
    tall('shop2', 'L', ben({ r: 'carry', face: { mouth: 'smile' } }), [card(420, 590, 1.3, -10), tok(160, 884)], till),
    tall('shop2', 'R', clerk({ r: 'raise', face: { eyes: 'squint', mouth: 'grin' } }), [P.coins(170, 890, 1.6, 6), P.coins(300, 892, 1.4, 5), tok(500, 884)], till),
    wide('shop', 'L', ben({ r: 'raise', face: { mouth: 'grin' } }), clerk({ r: 'raise', face: { mouth: 'grin' } }), [P.bag(540, 412, 1.4, '#FBF3E4'), tok(680, 404)], till),
  ],
];
