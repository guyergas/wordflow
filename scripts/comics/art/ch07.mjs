// Chapter 7: the fish market.
import { C, P, at, g, ol, tall, tok, wide } from '../scene.mjs';
import { lime } from './props.mjs';
const ben = (pose = {}) => ['ben', pose];
const seller = (pose = {}) => ['extra', { ...pose, extra: { hair: 'bun', hairColor: '#3A2A20', top: '#E86A57', topS: '#00000025', skin: '#C98A5E', apron: ['#F2C230', '#D9A43A'] } }];
const chef = (pose = {}) => ['extra', { ...pose, extra: { hair: 'chef', top: '#FFFFFF', topS: '#00000020', skin: '#B9784F' } }];
const ice = { wood: '#CFE8F2' };
const pan = (x, y, s = 1) => P.wok(x, y, s);
const steamer = (x, y, s = 1) => g(at(x, y, s), `<rect x="-70" y="-50" width="140" height="60" rx="8" fill="#D9A766" ${ol()}/><path d="M-70 -20 h140" ${ol(3)}/><path d="M-76 -50 q76 -40 152 0z" fill="#E9C892" ${ol()}/>`) + P.steam(x - 10, y - 80 * s, 0.9 * s);
export default [
  [
    wide('day', 'L', ben({ r: 'point', face: { mouth: 'o', look: [5, 3] } }), seller({ face: { mouth: 'smile' } }), [P.fish(540, 396, 1.2), tok(700, 404)], ice),
    tall('day2', 'L', ben({ r: 'chin', face: { mouth: 'o', look: [-4, 4] } }), [P.crab(150, 860, 1.4), tok(430, 884, { mouth: 'o' })], ice),
    tall('day2', 'R', seller({ r: 'thumb', face: { mouth: 'grin' } }), [P.fish(200, 870, 1.5, '#8FB4C9', 'wink'), P.sparkle(120, 800, 1), P.sparkle(300, 790, 0.8), tok(500, 884)], ice),
    wide('day', 'L', ben({ r: ['M74 100 Q150 190 250 220', [262, 226], 110, 'point'], face: { mouth: 'smile', look: [5, 4] } }), seller({ r: 'hold', face: { mouth: 'smile' } }), [P.fish(470, 400, 0.8, '#C9B08F'), P.fish(600, 396, 1.2), tok(720, 404)], ice),
  ],
  [
    wide('day', 'L', ben({ r: 'one', face: { mouth: 'o', look: [5, 0] } }), seller({ face: { mouth: 'smile' } }), [P.fish(540, 396, 1.2), tok(700, 404)], ice),
    tall('day2', 'L', ben({ r: 'point', face: { mouth: 'wavy', brows: 'worried', look: [-4, 4] } }), [P.crab(150, 860, 1.5), tok(430, 884)], ice),
    tall('day2', 'R', ben({ r: 'point', face: { mouth: 'smile', look: [-4, 4] } }), [P.shrimp(140, 870, 1.5), P.shrimp(230, 876, 1.4), P.shrimp(190, 840, 1.4), P.scale(420, 880, 0.7, 0.6), tok(520, 884)], ice),
    wide('day', 'R', ben({ r: 'chin', face: { eyes: 'wide', mouth: 'o', look: [5, 0] } }), seller({ r: 'two', face: { mouth: 'grin' } }), [P.crab(540, 380, 1.1), P.coins(400, 410, 1.1, 6), tok(680, 404)], ice),
  ],
  [
    wide('day', 'L', ben({ r: 'hold', face: { mouth: 'smile', look: [5, 0] } }), chef({ r: 'chin', face: { mouth: 'smile' } }), [P.fish(330, 330, 0.9), steamer(540, 410, 1), lime(660, 396, 0.8), tok(720, 404)], { wood: '#A8744A' }),
    tall('day2', 'L', ben({ r: 'point', face: { mouth: 'grin', look: [3, 4] } }), [pan(160, 880, 1.2), P.fish(150, 850, 0.8, '#E0A05A'), tok(430, 884)], { wood: '#A8744A' }),
    tall('day2', 'R', ben({ r: 'chin', face: { mouth: 'smile', look: [-4, 4] } }), [P.bowl(190, 850, 2, '#E8743B'), P.steam(180, 800, 1), tok(500, 884)], { wood: '#A8744A' }),
    wide('day', 'R', ben({ r: 'thumb', face: { mouth: 'grin' } }), chef({ r: 'thumb', face: { eyes: 'squint', mouth: 'grin' } }), [steamer(540, 410, 1.1), tok(400, 404)], { wood: '#A8744A' }),
  ],
  [
    wide('day', 'L', ben({ r: ['M74 100 Q150 190 250 220', [262, 226], 110, 'point'], face: { mouth: 'grin', look: [5, 4] } }), seller({ face: { mouth: 'smile' } }), [P.fish(520, 396, 1.1), tok(700, 404)], ice),
    tall('day2', 'L', ben({ l: 'up', r: 'up', face: { mouth: 'grin' } }), [P.fish(240, 880, 2.2), tok(430, 800, { mouth: 'open' })], ice),
    tall('day2', 'R', ben({ r: 'chin', face: { mouth: 'wavy', look: [-4, 4] } }), [P.fish(160, 880, 0.8, '#C9B08F'), P.fish(330, 876, 1.4), tok(520, 884)], ice),
    wide('day', 'L', ben({ r: 'stop', face: { eyes: 'wide', mouth: 'shout', sweat: 1 } }), seller({ r: 'hold', face: { mouth: 'smile' } }), [P.fish(540, 380, 1.6), P.note(690, 300, 0.7, '#8FA1B0', 10), tok(400, 404, { mouth: 'o' })], ice),
  ],
];
