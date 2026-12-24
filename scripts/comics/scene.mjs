// Short ways to compose a comic panel from the drawing library. A panel is { art(w, h), at: [x, y] }:
// the drawing, and where the speaker's head is (panel coordinates), so the build can aim the speech bubble.
import { C, P, at, awning, burst, g, ol, person, shadow, tokki } from './lib.mjs';

const BG = {
  stall: (w, h) => `<rect width="${w}" height="${h}" fill="#5A4A78"/>${awning(-20, 0, w + 40, 56, Math.round(w / 110))}`,
  stall2: (w, h) => `<rect width="${w}" height="${h}" fill="#4B3F6E"/>${awning(-20, 0, w + 40, 56, Math.round(w / 110))}`,
  day: (w, h) => `<rect width="${w}" height="${h}" fill="#BFE3EE"/><rect y="${h * 0.5}" width="${w}" height="${h}" fill="#F3E0BE"/>${awning(-20, 0, w + 40, 56, Math.round(w / 110), '#E5823A', C.cream)}`,
  day2: (w, h) => `<rect width="${w}" height="${h}" fill="#F7E3B5"/>${awning(-20, 0, w + 40, 56, Math.round(w / 110), '#E5823A', C.cream)}`,
  cafe: (w, h) => `<rect width="${w}" height="${h}" fill="${C.wall}"/><rect width="${w}" height="26" fill="#C79A6B" ${ol(4)}/>${[0.12, 0.88].map((f) => `<path d="M${w * f - 34} 26 q34 60 68 0z" fill="${C.leaf}" ${ol(4)}/><path d="M${w * f - 20} 50 q-8 50 4 80 M${w * f + 20} 50 q8 50 -4 80" fill="none" ${ol(5, C.leafD)}/>`).join('')}`,
  cafe2: (w, h) => `<rect width="${w}" height="${h}" fill="#E9D5AE"/><rect width="${w}" height="26" fill="#C79A6B" ${ol(4)}/>`,
  dusk: (w, h) => `<rect width="${w}" height="${h}" fill="url(#dusk)"/><rect y="${h * 0.42}" width="${w}" height="${h}" fill="${C.sea}"/>${P.wave(0, h * 0.47, w)}${P.sun(w * 0.8, h * 0.4, 46, '#FFB347')}`,
  dusk2: (w, h) => `<rect width="${w}" height="${h}" fill="#7A5C9A"/>${P.lantern(w * 0.15, 150, 20)}${P.lantern(w * 0.85, 150, 20)}`,
  street: (w, h) => `<rect width="${w}" height="${h}" fill="url(#day)"/>${P.sun(w * 0.86, 110, 40)}<rect y="${h * 0.62}" width="${w}" height="${h}" fill="#B9BEC4"/>`,
  street2: (w, h) => `<rect width="${w}" height="${h}" fill="#CFE8EF"/>`,
  shop: (w, h) => `<rect width="${w}" height="${h}" fill="#F4F6F8"/>${[150, 290].map((y) => `<rect y="${y}" width="${w}" height="10" fill="#C9CDD2" ${ol(3)}/>${Array.from({ length: Math.ceil(w / 76) }, (_, i) => `<rect x="${i * 76 + 14}" y="${y - 50}" width="48" height="50" rx="5" fill="${['#F28C28', '#3FA7B5', '#E86A57', '#F2C230', '#7EB66A'][(i + y) % 5]}" ${ol(3)}/>`).join('')}`).join('')}`,
  shop2: (w, h) => `<rect width="${w}" height="${h}" fill="#E3EEF2"/><rect width="${w}" height="30" fill="#3E8E5E" ${ol(4)}/>`,
  road: (w, h) => `<rect width="${w}" height="${h}" fill="url(#day)"/>${P.sun(w * 0.86, 110, 40)}${P.palm(w * 0.08, h * 0.9, 0.9, '#3F8F4E')}${P.palm(w * 0.94, h * 0.9, 0.7, '#2E6B3A')}`,
  road2: (w, h) => `<rect width="${w}" height="${h}" fill="#D9EFD2"/>`,
  room: (w, h) => `<rect width="${w}" height="${h}" fill="#F1E6CF"/><rect x="${w * 0.7}" y="90" width="150" height="130" fill="#BFE3EE" ${ol(5)}/><path d="M${w * 0.7 + 75} 90 v130 M${w * 0.7} 155 h150" ${ol(4)}/>`,
  room2: (w, h) => `<rect width="${w}" height="${h}" fill="#EADBBE"/>`,
  night: (w, h) => `<rect width="${w}" height="${h}" fill="url(#sky)"/>${P.moon(w * 0.85, 120, 34)}${P.lantern(w * 0.12, 150, 20)}`,
  night2: (w, h) => `<rect width="${w}" height="${h}" fill="#3F3A66"/>${P.lantern(w * 0.82, 330, 22)}`,
  gym: (w, h) => `<rect width="${w}" height="${h}" fill="#D9CDB8"/><path d="M0 130 h${w} M0 170 h${w}" ${ol(6, C.red)}/><rect width="${w}" height="40" fill="#8E9AA2" ${ol(4)}/>`,
  gym2: (w, h) => `<rect width="${w}" height="${h}" fill="#CFC2AA"/><rect width="${w}" height="30" fill="#8E9AA2" ${ol(4)}/>`,
  sea: (w, h) => `<rect width="${w}" height="${h}" fill="url(#day)"/><rect y="${h * 0.4}" width="${w}" height="${h}" fill="${C.sea}"/>${P.wave(0, h * 0.46, w)}${P.wave(30, h * 0.56, w)}${P.sun(w * 0.86, 110, 40)}`,
  sea2: (w, h) => `<rect width="${w}" height="${h}" fill="#BFE9F0"/><rect y="${h * 0.6}" width="${w}" height="${h}" fill="${C.sea}"/>${P.wave(0, h * 0.63, w)}`,
  burst: (w, h) => burst(w / 2, h / 2),
};
const who = (spec) => (Array.isArray(spec) ? spec : [spec, {}]);
const figure = ([name, pose = {}]) => person(name, { legs: 'none', ...pose });
const things = (list) => (list ?? []).join('');

/**
 * A wide panel: one figure on the left, one on the right, a counter between the viewer and them.
 * speaker: 'L' or 'R'. props: SVG strings in panel coordinates; the counter top is at y = 420.
 */
export function wide(bg, speaker, left, right, props = [], opts = {}) {
  return {
    art: (w, h) => BG[bg](w, h)
      + things(opts.back)
      + (left ? g(at(240, 240, 0.74), figure(who(left))) : '')
      + (right ? g(at(840, 240, 0.74, true), figure(who(right))) : '')
      + (opts.counter === false ? '' : P.counter(-10, 420, w + 20, 160, opts.wood ?? C.wood))
      + things(props),
    at: speaker === 'L' ? [240, 190] : [840, 190],
  };
}
/**
 * A tall panel: the speaker large in the middle, things on the counter in front. side: 'L' or 'R' panel of the page.
 * The counter top is at y = 900. second: a smaller figure, [name, pose, x, y, scale, flip].
 */
export function tall(bg, side, speaker, props = [], opts = {}) {
  const cx = side === 'L' ? 280 : 340;
  return {
    art: (w, h) => BG[bg](w, h)
      + things(opts.back)
      + (opts.second && !opts.secondFront ? g(at(opts.second[2], opts.second[3], opts.second[4] ?? 0.8, opts.second[5]), figure(opts.second)) : '')
      + g(at(cx, 560, 1.15, opts.flip), figure(who(speaker)))
      + (opts.counter === false ? '' : P.counter(-10, 900, w + 20, 300, opts.wood ?? C.wood))
      + things(props)
      + (opts.second && opts.secondFront ? g(at(opts.second[2], opts.second[3], opts.second[4] ?? 0.8, opts.second[5]), figure(opts.second)) : ''),
    at: [cx, 470],
  };
}
/** Tokki, small, at a spot. */
export const tok = (x, y, o = {}, s = 0.55) => g(at(x, y, s, o.flip), tokki(o));
export { C, P, at, g, ol, shadow };
