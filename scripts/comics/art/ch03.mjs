// Chapter 3: iced coffee at Mali's café.
import { P, tall, tok, wide } from '../scene.mjs';
import { cup } from './props.mjs';
const ben = (pose = {}) => ['ben', pose], mali = (pose = {}) => ['mali', pose];
const wood = { wood: '#B98A5E' };
export default [
  [
    wide('cafe', 'L', ben({ r: 'one', face: { mouth: 'smile', look: [5, 0], sweat: 1 } }), mali({ r: 'hold', face: { mouth: 'smile' } }), [P.glass(540, 290, 1.1, '#8B5A3C'), tok(690, 404)], wood),
    tall('cafe2', 'L', ben({ r: 'one', face: { mouth: 'grin' } }), [P.glass(130, 760, 1.4, '#E58A3C', 110), tok(430, 884)], wood),
    tall('cafe2', 'R', ben({ r: 'two', face: { mouth: 'smile' } }), [cup(150, 890, 1.5), cup(290, 890, 1.5), tok(520, 884)], wood),
    wide('cafe', 'R', ben({ r: 'chin', face: { look: [5, 0], mouth: 'o' } }), mali({ r: 'offer', l: 'offer', face: { mouth: 'grin', brows: 'up' } }), [cup(470, 414, 1.2), P.glass(600, 290, 1.1, '#8B5A3C'), tok(360, 404)], wood),
  ],
  [
    wide('cafe', 'L', ben({ r: 'stop', face: { mouth: 'wavy', brows: 'worried', look: [5, 0] } }), mali({ r: 'hold', face: { mouth: 'o', eyes: 'wide' } }), [P.jar(620, 410, 1.3, '#FFFFFF'), P.glass(480, 290, 1.1, '#8B5A3C'), tok(360, 404)], wood),
    tall('cafe2', 'L', ben({ r: 'stop', face: { mouth: 'smile', look: [-4, 3] } }), [P.bottle(120, 800, 1.2, '#FFFFFF'), P.glass(240, 760, 1.3, '#6B412A', 110), tok(440, 884)], wood),
    tall('cafe2', 'R', ben({ r: 'thumb', face: { mouth: 'grin', sweat: 1 } }), [P.glass(170, 740, 1.6, '#C9905A', 120), `<g>${[[130, 720], [200, 700], [160, 660], [215, 650]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="40" height="40" rx="7" fill="#D6F0FA" stroke="#2B2118" stroke-width="4" transform="rotate(${i * 14 - 10} ${x + 20} ${y + 20})"/>`).join('')}</g>`, tok(520, 884)], wood),
    wide('cafe', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 2] } }), mali({ r: 'hold', face: { mouth: 'smile' } }), [P.glass(520, 290, 1.1, '#8B5A3C'), `<path d="M640 410 l60 -150" stroke="#2B2118" stroke-width="16" stroke-linecap="round"/><path d="M640 410 l60 -150" stroke="#E85A6A" stroke-width="9" stroke-linecap="round"/>`, tok(380, 404)], wood),
  ],
  [
    wide('cafe', 'R', ben({ r: 'chin', face: { look: [5, 0], mouth: 'o' } }), mali({ r: 'offer', l: 'offer', face: { mouth: 'smile', brows: 'up' } }), [P.glass(480, 290, 1.1, '#8B5A3C'), P.bag(620, 412, 1.2, '#FBF3E4'), tok(360, 404)], wood),
    tall('cafe2', 'L', ben({ r: ['M74 100 Q130 200 90 290', [88, 300], 180, 'point'], face: { mouth: 'grin', look: [3, 4] } }), [P.stool(130, 820, 1.3), P.glass(420, 760, 1.2, '#8B5A3C'), tok(250, 884)], wood),
    tall('cafe2', 'R', ben({ r: 'carry', l: 'raise', face: { mouth: 'smile' } }), [P.glass(476, 470, 1.0, '#8B5A3C', 100), tok(200, 884)], { ...wood, counter: false }),
    wide('cafe', 'L', ben({ r: 'point', face: { mouth: 'smile', look: [5, 2] } }), mali({ r: 'hold', face: { mouth: 'smile' } }), [P.bag(560, 412, 1.5, '#FBF3E4'), P.glass(560, 300, 0.8, '#8B5A3C', 90), tok(400, 404)], wood),
  ],
  [
    wide('cafe', 'L', ben({ r: 'thumb', face: { eyes: 'squint', mouth: 'grin', blush: true } }), mali({ l: 'hip', face: { mouth: 'grin', blush: true } }), [P.glass(520, 290, 1.1, '#E9D5AE'), P.heart(420, 200, 1.1), tok(660, 404, { eyes: 'closed' })], wood),
    tall('cafe2', 'L', ben({ r: 'head', face: { mouth: 'wavy', brows: 'worried', sweat: 2 } }), [P.fan(120, 760, 0.9), tok(440, 884, { mouth: 'open' })], { ...wood, back: [P.sun(470, 300, 46)] }),
    tall('cafe2', 'R', ben({ r: 'belly', l: 'belly', face: { eyes: 'squint', mouth: 'smile' } }), [P.heart(190, 400, 1.2), P.glass(180, 760, 1.2, '#E9D5AE'), tok(500, 884)], wood),
    wide('cafe', 'L', ben({ r: 'raise', tote: true, face: { mouth: 'grin' } }), mali({ r: 'raise', face: { mouth: 'grin' } }), [P.glass(540, 290, 1.1, '#E9D5AE'), tok(660, 404, { mouth: 'open' })], wood),
  ],
];
