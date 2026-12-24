// Drawing library for the Thai comic chapters (docs/thai-comics.md). Everything is plain SVG strings.
// Characters are drawn in a local space: head centre at (0,0), shoulders y≈100, waist y≈230, feet y≈460.
// A positive x is the character's front when facing right; pass flip to face left.

export const C = {
  ink: '#2B2118', paper: '#FFF4E0', page: '#FBF6EC', white: '#FFFFFF',
  sky1: '#27305E', sky2: '#4B3F78', day1: '#8FD3E8', day2: '#FBE7B5', dusk1: '#F28C5B', dusk2: '#FBD38D',
  green: '#3E8E5E', greenD: '#2F6B4F', cream: '#F4EFE1', lantern: '#F6A13A', light: '#FFD36E', red: '#D94F3D', redL: '#E86A57',
  wood: '#8B5A3C', woodS: '#6B412A', woodL: '#A06C4B', steel: '#B8C2C8', steelS: '#8E9AA2', sea: '#3FA7B5', seaD: '#2B7F8E', sand: '#EED9A4',
  burst1: '#F2C46B', burst2: '#F7D589', wall: '#F3E3C3', wallS: '#E3CDA3', tile: '#DCE8E4', night: '#3A2F4A', leaf: '#3F8F4E', leafD: '#2E6B3A',
  // Ben
  skinB: '#E8B48A', skinBs: '#CC9168', hairB: '#3A2A20', grey: '#9C938B', teal: '#2A9D8F', tealS: '#1F7A6F', khaki: '#CDB88C', khakiS: '#A8946A', tote: '#F28C28', toteS: '#C96A12',
  // Aunt Noi
  skinN: '#C98A5E', skinNs: '#A86E47', hairN: '#A7A6AE', pink: '#F4A7B9', apron: '#2F6B4F', apronS: '#22513B',
  // Mali
  skinM: '#D9A27A', skinMs: '#BC845E', hairM: '#2A1E1A', mustard: '#D9A43A', mustardS: '#B78528', jeans: '#4A6FA5', jeansS: '#3A5888',
  // Lek
  skinL: '#B9784F', skinLs: '#9A6038', vest: '#F57C1F', vestS: '#C95F0E',
  // Uncle Chai
  skinC: '#A96E47', skinCs: '#8C5634', polo: '#6E9BC5', poloS: '#56809F',
  // Tokki
  gecko: '#6F8FAF', geckoS: '#55728F', spot: '#E8743B', eye: '#F6D743',
};

export const ol = (w = 5, c = C.ink) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const g = (t, s) => `<g transform="${t}">${s}</g>`;
export const at = (x, y, s = 1, flip = false, rot = 0) => `translate(${x} ${y})${rot ? ` rotate(${rot})` : ''} scale(${flip ? -s : s} ${s})`;
/** A limb: an outline stroke under a fill stroke, so it gets a clean comic outline. */
export const limb = (d, fill, w) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w + 9}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const shadow = (x, y, rx, ry = rx / 7, o = 0.18) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o}"/>`;
let uid = 0;
export const id = (p = 'i') => `${p}${++uid}`;

// ---------------- Hands ----------------
/** A hand at (x,y), turned by rot (0 = fingers up). kind: open, fist, point, thumb, hold. */
export function hand(x, y, rot, skin, kind = 'open') {
  const f = (fx, fy, h, r = 0) => `<rect x="${fx - 5.5}" y="${fy - h}" width="11" height="${h}" rx="5.5" fill="${skin}" stroke="${C.ink}" stroke-width="4"${r ? ` transform="rotate(${r} ${fx} ${fy})"` : ''}/>`;
  let s = '';
  if (kind === 'open') s = [-15, -5, 5, 15].map((fx, i) => f(fx, -14, 30 - Math.abs(i - 1.5) * 5)).join('') + f(20, -2, 22, 40);
  if (kind === 'point') s = f(-4, -14, 34) + f(20, 4, 18, 50);
  if (kind === 'two') s = f(-10, -14, 34, -8) + f(6, -14, 34, 8) + f(20, 4, 18, 50);
  if (kind === 'thumb') s = f(-14, -6, 26, -10);
  if (kind === 'hold') s = f(18, 4, 18, 60);
  s += `<rect x="-21" y="-24" width="42" height="36" rx="14" fill="${skin}" stroke="${C.ink}" stroke-width="4"/>`;
  if (kind === 'open') s += `<path d="M-14 -22 h28" stroke="${skin}" stroke-width="6"/>`;
  if (kind !== 'open') s += `<path d="M-12 -14 h22 M-12 -4 h22" stroke="${C.ink}" stroke-width="2.5" opacity=".5"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${s}</g>`;
}

// Named arm poses for the arm on the +x side. The -x side mirrors them.
const ARMS = {
  down: ['M74 100 Q94 170 86 232', [86, 246], 180, 'open'],
  hip: ['M74 100 Q124 160 82 212', [76, 214], 210, 'fist'],
  raise: ['M72 100 Q118 60 104 -10', [104, -18], 8, 'open'],
  two: ['M72 100 Q118 60 104 -10', [104, -18], 8, 'two'],
  one: ['M72 100 Q118 60 104 -10', [104, -18], 8, 'point'],
  up: ['M72 100 Q122 60 114 -6', [114, -12], 14, 'open'],
  point: ['M74 100 Q130 124 180 112', [188, 112], 90, 'point'],
  forward: ['M74 100 Q124 150 170 150', [180, 148], 90, 'open'],
  hold: ['M74 100 Q112 176 40 184', [34, 182], -70, 'hold'],
  belly: ['M74 100 Q106 176 32 198', [26, 196], -80, 'open'],
  chin: ['M74 100 Q120 170 42 62', [36, 52], -30, 'fist'],
  head: ['M74 100 Q136 40 62 -46', [52, -54], -50, 'open'],
  stop: ['M74 100 Q132 112 152 62', [154, 50], 15, 'open'],
  thumb: ['M74 100 Q124 150 124 72', [124, 64], 0, 'thumb'],
  phone: ['M74 100 Q122 140 58 22', [52, 16], -25, 'hold'],
  offer: ['M74 100 Q116 140 150 110', [160, 104], 70, 'open'],
  carry: ['M74 100 Q130 130 120 40', [116, 30], 0, 'open'],
  fist: ['M74 100 Q130 100 150 40', [152, 30], 0, 'fist'],
  back: ['M74 100 Q40 170 20 200', [14, 200], -110, 'fist'],
};
export function arm(side, pose, skin, w = 26) {
  if (!pose) return { arm: '', hand: '' };
  const [d, [hx, hy], rot, kind] = Array.isArray(pose) ? pose : ARMS[pose];
  const m = side === 'l' ? -1 : 1;
  const path = m === 1 ? d : d.replace(/-?\d+(\.\d+)?/g, (n, _, off, str) => {
    // mirror x: every first number of a pair
    return n;
  });
  const mirrored = m === 1 ? d : mirrorPath(d);
  return { arm: limb(mirrored, skin, w), hand: hand(hx * m, hy, rot * m, skin, kind) };
}
function mirrorPath(d) {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => (i++ % 2 === 0 ? String(-Number(n)) : n));
}

// ---------------- Faces ----------------
/**
 * eyes: open, squint, wide, closed, dizzy, angry, side, sad · brows: up, flat, down, worried, none
 * mouth: smile, grin, open, shout, o, shy, flat, wavy, frown, tongue, chew, laugh
 */
export function face({ eyes = 'open', look = [0, 0], brows = 'up', mouth = 'smile', blush = false, sweat = 0, tears = false, tint = null, ex = 19, ey = -6, my = 32, lip = '#7A2E2A' } = {}) {
  const [lx, ly] = look;
  const E = (x) => {
    switch (eyes) {
      case 'squint': return `<path d="M${x - 11} ${ey + 2} q11 -12 22 0" fill="none" ${ol(5)}/>`;
      case 'closed': return `<path d="M${x - 11} ${ey} q11 9 22 0" fill="none" ${ol(5)}/>`;
      case 'wide': return `<ellipse cx="${x}" cy="${ey}" rx="11" ry="13" fill="#fff" ${ol(4)}/><circle cx="${x + lx}" cy="${ey + ly}" r="3.6" fill="${C.ink}"/>`;
      case 'dizzy': return `<path d="M${x} ${ey} m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -9 0 a8 8 0 1 1 15 0" fill="none" ${ol(3)}/>`;
      case 'angry': return `<ellipse cx="${x + lx}" cy="${ey + 2 + ly}" rx="5" ry="5.5" fill="${C.ink}"/>`;
      case 'sad': return `<ellipse cx="${x + lx}" cy="${ey + 2 + ly}" rx="5" ry="6.5" fill="${C.ink}"/><circle cx="${x + lx + 2}" cy="${ey - 1 + ly}" r="1.8" fill="#fff"/>`;
      case 'side': return `<path d="M${x - 10} ${ey} q10 -6 20 0 q-10 6 -20 0z" fill="#fff" ${ol(3)}/><circle cx="${x + 6}" cy="${ey}" r="3.5" fill="${C.ink}"/>`;
      default: return `<ellipse cx="${x + lx}" cy="${ey + ly}" rx="5.5" ry="7" fill="${C.ink}"/><circle cx="${x + lx + 2}" cy="${ey - 3 + ly}" r="2" fill="#fff"/>`;
    }
  };
  const by = ey - 26;
  const B = {
    up: `<path d="M${-ex - 10} ${by} q10 -7 20 0 M${ex - 10} ${by} q10 -7 20 0" fill="none" ${ol(5)}/>`,
    flat: `<path d="M${-ex - 10} ${by + 4} h20 M${ex - 10} ${by + 4} h20" fill="none" ${ol(5)}/>`,
    down: `<path d="M${-ex - 10} ${by} l20 8 M${ex + 10} ${by} l-20 8" fill="none" ${ol(5)}/>`,
    worried: `<path d="M${-ex - 10} ${by + 8} l20 -8 M${ex + 10} ${by + 8} l-20 -8" fill="none" ${ol(5)}/>`,
    none: '',
  }[brows];
  const y = my;
  const M = {
    smile: `<path d="M-14 ${y} Q0 ${y + 12} 14 ${y}" fill="none" ${ol(4.5)}/>`,
    grin: `<path d="M-20 ${y - 4} Q0 ${y} 20 ${y - 4} Q16 ${y + 18} 0 ${y + 18} Q-16 ${y + 18} -20 ${y - 4}Z" fill="${lip}" ${ol(4.5)}/><path d="M-16 ${y - 2} Q0 ${y + 2} 16 ${y - 2} L14 ${y + 4} Q0 ${y + 7} -14 ${y + 4}Z" fill="#fff"/>`,
    laugh: `<path d="M-22 ${y - 6} Q0 ${y - 2} 22 ${y - 6} Q18 ${y + 24} 0 ${y + 24} Q-18 ${y + 24} -22 ${y - 6}Z" fill="${lip}" ${ol(4.5)}/><path d="M-10 ${y + 16} Q0 ${y + 10} 10 ${y + 16} Q5 ${y + 22} 0 ${y + 22} Q-5 ${y + 22} -10 ${y + 16}Z" fill="#E07A6E"/>`,
    open: `<path d="M-14 ${y} Q0 ${y + 1} 14 ${y} Q12 ${y + 22} 0 ${y + 22} Q-12 ${y + 22} -14 ${y}Z" fill="${lip}" ${ol(4.5)}/><path d="M-8 ${y + 15} Q0 ${y + 9} 8 ${y + 15} Q4 ${y + 21} 0 ${y + 21} Q-4 ${y + 21} -8 ${y + 15}Z" fill="#E07A6E"/>`,
    shout: `<path d="M-16 ${y - 4} h32 v22 q-16 8 -32 0z" fill="${lip}" ${ol(4.5)}/><path d="M-14 ${y - 2} h28 v5 h-28z" fill="#fff"/>`,
    o: `<ellipse cx="0" cy="${y + 6}" rx="8" ry="10" fill="${lip}" ${ol(4.5)}/>`,
    shy: `<path d="M-13 ${y + 2} Q-2 ${y + 10} 6 ${y + 4} Q11 ${y + 1} 14 ${y + 3}" fill="none" ${ol(4.5)}/>`,
    flat: `<path d="M-12 ${y + 4} h24" fill="none" ${ol(4.5)}/>`,
    wavy: `<path d="M-16 ${y + 4} q4 -6 8 0 t8 0 t8 0 t8 0" fill="none" ${ol(4.5)}/>`,
    frown: `<path d="M-14 ${y + 10} Q0 ${y - 2} 14 ${y + 10}" fill="none" ${ol(4.5)}/>`,
    tongue: `<path d="M-14 ${y} Q0 ${y + 1} 14 ${y} Q12 ${y + 16} 0 ${y + 16} Q-12 ${y + 16} -14 ${y}Z" fill="${lip}" ${ol(4.5)}/><path d="M-7 ${y + 10} q7 22 14 0z" fill="#E86A6A" ${ol(3.5)}/>`,
    chew: `<path d="M-14 ${y + 2} Q-7 ${y + 8} 0 ${y + 2} Q7 ${y + 8} 14 ${y + 2}" fill="none" ${ol(4.5)}/>`,
  }[mouth];
  let x = '';
  if (tint) x += `<path d="M-46 -20 Q-48 40 -26 56 Q0 72 26 56 Q48 40 46 -20 Q30 -2 0 -2 Q-30 -2 -46 -20Z" fill="${tint}" opacity=".45"/>`;
  if (blush) x += `<ellipse cx="-31" cy="16" rx="11" ry="6" fill="${C.red}" opacity=".35"/><ellipse cx="31" cy="16" rx="11" ry="6" fill="${C.red}" opacity=".35"/>`;
  for (let i = 0; i < sweat; i++) x += `<path d="M${52 - i * 104} ${-34 + i * 10} q-8 14 0 18 q8 -4 0 -18z" fill="#BFE6F5" ${ol(3)}/>`;
  if (tears) x += `<path d="M-24 6 q-6 18 -2 30 M24 6 q6 18 2 30" fill="none" stroke="#7CC8EA" stroke-width="6" stroke-linecap="round"/>`;
  return x + E(-ex) + E(ex) + B + M;
}

// ---------------- Heads ----------------
const headShape = (skin, shade) => `<path d="M-48 -18 Q-52 40 -30 58 Q0 78 30 58 Q52 40 48 -18 Q46 -62 0 -64 Q-46 -62 -48 -18Z" fill="${skin}" ${ol()}/><path d="M30 58 Q52 40 48 -18 L40 -10 Q44 38 22 56Z" fill="${shade}" opacity=".55"/>`;
const ears = (skin) => `<ellipse cx="-50" cy="4" rx="11" ry="15" fill="${skin}" ${ol()}/><ellipse cx="50" cy="4" rx="11" ry="15" fill="${skin}" ${ol()}/>`;
const nose = `<path d="M-2 6 Q-6 18 2 20" fill="none" ${ol(4)}/>`;

export function benHead(f = {}) {
  const curls = [];
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.08 + i * 0.084); curls.push(`<circle cx="${(Math.cos(a) * 50).toFixed(1)}" cy="${(Math.sin(a) * 56 - 10).toFixed(1)}" r="17"/>`); }
  const slide = f.slide ?? 0;
  const fc = face({ my: 34, ...f, mouth: f.mouth ?? 'smile' });
  return `${ears(C.skinB)}${headShape(C.skinB, C.skinBs)}
  <path d="M-44 14 Q-40 50 -20 62 Q0 74 20 62 Q40 50 44 14 Q38 40 22 50 Q0 60 -22 50 Q-38 40 -44 14Z" fill="${C.hairB}" ${ol(4)}/>
  <path d="M-30 46 l4 8 M8 62 l3 6 M26 48 l3 7 M-10 63 l2 5" ${ol(2.5, C.grey)}/>
  ${fc}
  <path d="M-22 27 Q-10 17 0 23 Q10 17 22 27 Q10 31 0 27 Q-10 31 -22 27Z" fill="${C.hairB}" ${ol(3)}/>
  <g fill="${C.hairB}" ${ol(4)}>${curls.join('')}</g>
  <path d="M-46 -22 Q0 -40 46 -22 Q44 -52 0 -60 Q-44 -52 -46 -22Z" fill="${C.hairB}"/>
  ${f.brows === 'none' ? '' : ''}
  <g transform="translate(0 ${slide})" fill="none" ${ol(4.5, '#6B3D22')}>
    <circle cx="-19" cy="-6" r="16" fill="#fff" fill-opacity=".22"/><circle cx="19" cy="-6" r="16" fill="#fff" fill-opacity=".22"/><path d="M-3 -8 Q0 -12 3 -8"/>
  </g>${nose}`;
}
export function noiHead(f = {}) {
  return `<circle cx="0" cy="-70" r="26" fill="${C.hairN}" ${ol()}/><path d="M8 -96 L30 -120" ${ol(6, '#E8B530')}/>
  ${ears(C.skinN)}<path d="M-50 -10 Q-54 44 -28 62 Q0 80 28 62 Q54 44 50 -10 Q48 -56 0 -58 Q-48 -56 -50 -10Z" fill="${C.skinN}" ${ol()}/>
  <path d="M28 62 Q54 44 50 -10 L42 -4 Q44 40 20 58Z" fill="${C.skinNs}" opacity=".55"/>
  <path d="M-52 -4 Q-50 -58 0 -60 Q50 -58 52 -4 Q40 -36 0 -40 Q-40 -36 -52 -4Z" fill="${C.hairN}" ${ol(4)}/>
  <ellipse cx="-32" cy="18" rx="11" ry="6" fill="${C.red}" opacity=".3"/><ellipse cx="32" cy="18" rx="11" ry="6" fill="${C.red}" opacity=".3"/>
  ${face({ eyes: 'squint', mouth: 'smile', ey: -4, my: 30, ...f })}${nose}
  ${f.glasses ? `<g fill="none" ${ol(3.5, '#B58A2A')}><circle cx="-19" cy="-2" r="13"/><circle cx="19" cy="-2" r="13"/><path d="M-6 -3 h12 M-32 0 q-14 30 -2 60"/></g>` : ''}`;
}
export function maliHead(f = {}) {
  return `<path d="M-60 -10 Q-66 -70 0 -72 Q66 -70 60 -10 L62 50 Q40 56 30 40 L-30 40 Q-40 56 -62 50Z" fill="${C.hairM}" ${ol()}/>
  ${ears(C.skinM)}${headShape(C.skinM, C.skinMs)}
  <path d="M-50 -10 Q-46 -62 0 -64 Q46 -62 50 -10 Q30 -40 6 -30 Q-20 -44 -50 -10Z" fill="${C.hairM}" ${ol(4)}/>
  <path d="M-40 -40 l16 -10 l4 12z" fill="#F2C230" ${ol(3)}/>
  ${face({ lip: '#9C3B3B', ...f })}${nose}
  <path d="M-30 -8 l-6 -4 M30 -8 l6 -4" ${ol(3)}/>`;
}
export function lekHead(f = {}) {
  const spikes = Array.from({ length: 9 }, (_, i) => { const x = -44 + i * 11; return `L${x + 5} ${-74 - (i % 2) * 10} L${x + 11} -56`; }).join(' ');
  return `${ears(C.skinL)}${headShape(C.skinL, C.skinLs)}
  <path d="M-48 -20 L-46 -56 ${spikes} L48 -20 Q30 -44 0 -42 Q-30 -44 -48 -20Z" fill="#1E1612" ${ol(4)}/>
  ${face({ mouth: 'grin', ...f })}${nose}
  ${f.helmet ? `<path d="M-58 -6 Q-62 -78 0 -80 Q62 -78 58 -6 L-58 -6Z" fill="#F4F1EA" ${ol()}/><path d="M-30 -20 q8 -30 20 -10 q6 -30 18 -6 q10 -24 18 4" fill="${C.red}" ${ol(3)}/><path d="M-58 -6 h116" ${ol(6)}/>` : ''}`;
}
export function chaiHead(f = {}) {
  return `${ears(C.skinC)}${headShape(C.skinC, C.skinCs)}
  <path d="M-48 -10 Q-52 -40 -36 -50 Q-40 -30 -44 -10Z M48 -10 Q52 -40 36 -50 Q40 -30 44 -10Z" fill="#E8E6E0" ${ol(3.5)}/>
  <path d="M-30 -40 q8 -6 16 0 M14 -46 q8 -4 14 2" fill="none" ${ol(3, C.skinCs)}/>
  ${face({ mouth: 'smile', my: 36, ...f })}${nose}
  <path d="M-26 26 Q-12 14 0 22 Q12 14 26 26 Q30 34 20 34 Q10 28 0 30 Q-10 28 -20 34 Q-30 34 -26 26Z" fill="#F1EFEA" ${ol(3.5)}/>`;
}
/** A generic extra (vendor, waiter, pharmacist). hair: short, bun, long, cap, bald, chef. */
export function extraHead({ skin = '#C68B62', hair = 'short', hairColor = '#2A1E1A', glasses = false, ...f } = {}) {
  const H = {
    short: `<path d="M-50 -6 Q-56 -66 0 -68 Q56 -66 50 -6 Q40 -40 0 -38 Q-40 -40 -50 -6Z" fill="${hairColor}" ${ol(4)}/>`,
    bun: `<circle cx="0" cy="-70" r="22" fill="${hairColor}" ${ol()}/><path d="M-50 -6 Q-52 -62 0 -62 Q52 -62 50 -6 Q40 -38 0 -38 Q-40 -38 -50 -6Z" fill="${hairColor}" ${ol(4)}/>`,
    long: `<path d="M-58 60 Q-66 -70 0 -70 Q66 -70 58 60 Q40 40 40 0 L-40 0 Q-40 40 -58 60Z" fill="${hairColor}" ${ol()}/>`,
    cap: `<path d="M-52 -14 Q-54 -70 0 -72 Q54 -70 52 -14Z" fill="${hairColor}" ${ol()}/><path d="M20 -18 q50 -4 70 10 q-36 8 -70 4z" fill="${hairColor}" ${ol(4)}/>`,
    bald: '',
    chef: `<path d="M-46 -30 Q-60 -90 -20 -86 Q0 -120 24 -88 Q62 -92 46 -30Z" fill="#fff" ${ol()}/>`,
    beanie: `<path d="M-52 -14 Q-54 -78 0 -80 Q54 -78 52 -14Z" fill="${hairColor}" ${ol()}/>`,
  }[hair];
  const shade = '#00000022';
  const back = hair === 'long' ? H : '';
  return `${back}${ears(skin)}<path d="M-48 -18 Q-52 40 -30 58 Q0 78 30 58 Q52 40 48 -18 Q46 -62 0 -64 Q-46 -62 -48 -18Z" fill="${skin}" ${ol()}/><path d="M30 58 Q52 40 48 -18 L40 -10 Q44 38 22 56Z" fill="${shade}"/>
  ${hair === 'long' ? `<path d="M-50 -6 Q-56 -66 0 -68 Q56 -66 50 -6 Q30 -44 0 -40 Q-30 -44 -50 -6Z" fill="${hairColor}" ${ol(4)}/>` : H}
  ${face(f)}${nose}
  ${glasses ? `<g fill="none" ${ol(3.5)}><rect x="-34" y="-18" width="28" height="22" rx="6"/><rect x="6" y="-18" width="28" height="22" rx="6"/><path d="M-6 -8 h12"/></g>` : ''}`;
}

// ---------------- Bodies ----------------
const leafPattern = `<pattern id="leaf" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><rect width="46" height="46" fill="${C.teal}"/><path d="M8 14 q8 -12 16 0 q-8 10 -16 0z M30 36 q8 -12 16 0 q-8 10 -16 0z" fill="#E9F5F1" opacity=".85"/><path d="M8 14 h16 M30 36 h16" stroke="${C.tealS}" stroke-width="1.5"/></pattern>
<pattern id="sarong" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#3D5A8C"/><path d="M0 10 h40 M0 30 h40" stroke="${C.red}" stroke-width="6" opacity=".8"/><path d="M10 0 v40 M30 0 v40" stroke="#8FB0D8" stroke-width="5" opacity=".7"/></pattern>
<pattern id="flowers" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="${C.pink}"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="2.5" fill="${C.red}"/><circle cx="37" cy="36" r="6" fill="#fff"/><circle cx="37" cy="36" r="2.5" fill="${C.red}"/></pattern>
<pattern id="check" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#fff"/><path d="M0 6 h24 M6 0 v24" stroke="${C.red}" stroke-width="4" opacity=".7"/></pattern>`;
export const DEFS = leafPattern;

function torso(fill, shade, wide = 1) {
  const k = (n) => (n * wide).toFixed(1);
  return `<path d="M${k(-72)} 92 Q${k(-80)} 160 ${k(-70)} 232 L${k(70)} 232 Q${k(80)} 160 ${k(72)} 92 Q${k(60)} 66 30 62 L0 74 L-30 62 Q${k(-60)} 66 ${k(-72)} 92Z" fill="${fill}" ${ol()}/>
  <path d="M${k(40)} 66 Q${k(72)} 80 ${k(70)} 232 L${k(44)} 232 Q${k(58)} 150 ${k(40)} 66Z" fill="${shade}" opacity=".4"/>`;
}
function sleeves(fill, wide = 1, long = false) {
  const k = (n) => (n * wide).toFixed(1);
  return long ? '' : `<path d="M${k(-72)} 92 Q${k(-94)} 104 ${k(-96)} 142 L${k(-62)} 148 Z" fill="${fill}" ${ol(4.5)}/><path d="M${k(72)} 92 Q${k(94)} 104 ${k(96)} 142 L${k(62)} 148 Z" fill="${fill}" ${ol(4.5)}/>`;
}
/** legs: stand, walk, sit, run, kneel, none */
function legs(kind, skin, bottom, shade, bottomKind, shoe = '#7A4E2E', wide = 1) {
  if (kind === 'none') return '';
  const k = (n) => (n * wide).toFixed(1);
  const foot = (x, y, flip = 1) => `<path d="M${x - 24 * flip} ${y} q${24 * flip} -16 ${50 * flip} 0 l${2 * flip} 10 h${-54 * flip}z" fill="${shoe}" ${ol(4)}/>`;
  let L = '', B = '';
  const longPants = bottomKind === 'pants' || bottomKind === 'jeans' || bottomKind === 'sarong';
  const legFill = longPants ? bottom : skin;
  if (kind === 'stand') L = limb(`M-30 290 L-34 448`, legFill, 32) + limb(`M30 290 L34 448`, legFill, 32) + foot(-34, 452) + foot(34, 452);
  if (kind === 'walk') L = limb(`M-30 290 L-60 444`, legFill, 32) + limb(`M30 290 L62 444`, legFill, 32) + foot(-62, 448) + foot(64, 448);
  if (kind === 'run') L = limb(`M-30 290 Q-80 340 -110 300`, legFill, 32) + limb(`M30 290 Q60 360 70 440`, legFill, 32) + foot(72, 444);
  if (kind === 'sit') L = limb(`M-24 282 Q40 300 100 300 L104 420`, legFill, 32) + limb(`M20 286 Q70 296 120 300 L128 420`, legFill, 30) + foot(108, 424) + foot(132, 424);
  if (kind === 'kneel') L = limb(`M-30 290 L-40 380 L40 390`, legFill, 32) + limb(`M30 290 L80 370 L90 440`, legFill, 32);
  if (bottomKind === 'shorts' || bottomKind === 'pants' || bottomKind === 'jeans') {
    B = kind === 'sit'
      ? `<path d="M${k(-76)} 226 L${k(74)} 226 L120 272 L114 324 L40 318 L-6 312 L${k(-80)} 300Z" fill="${bottom}" ${ol()}/><path d="M40 272 L120 272 L114 324 L40 318Z" fill="${shade}" opacity=".5"/>`
      : `<path d="M${k(-72)} 228 L${k(72)} 228 L${k(78)} 300 L6 306 L0 270 L-6 306 L${k(-78)} 300Z" fill="${bottom}" ${ol()}/><path d="M${k(40)} 228 L${k(72)} 228 L${k(78)} 300 L${k(50)} 302Z" fill="${shade}" opacity=".6"/>`;
  }
  if (bottomKind === 'sarong' && kind !== 'sit') B = `<path d="M${k(-72)} 228 L${k(72)} 228 L${k(80)} 430 L${k(-80)} 430Z" fill="url(#sarong)" ${ol()}/><path d="M${k(-72)} 236 h${k(144)}" ${ol(4)}/>`;
  if (bottomKind === 'skirt' && kind !== 'sit') B = `<path d="M${k(-72)} 228 L${k(72)} 228 L${k(84)} 380 L${k(-84)} 380Z" fill="${bottom}" ${ol()}/>`;
  if (kind === 'sit' && (bottomKind === 'sarong' || bottomKind === 'skirt')) B = `<path d="M${k(-76)} 226 L${k(74)} 226 L128 280 L130 360 L80 360 L-80 310Z" fill="${bottomKind === 'sarong' ? 'url(#sarong)' : bottom}" ${ol()}/>`;
  return (longPants && kind !== 'sit' ? B + L : L + B);
}

/**
 * A full character. who: ben, noi, mali, lek, chai, extra.
 * pose: { l, r } arm poses (names from ARMS or [path,[hx,hy],rot,kind]); legs: stand|walk|sit|run|kneel|none.
 * face: options for the face. hold: SVG drawn in the hands' layer (after arms, before right hand).
 */
export function person(who, { l = 'down', r = 'down', legs: lg = 'stand', face: f = {}, tote = false, front = '', back = '', extra = {} } = {}) {
  const S = {
    ben: { skin: C.skinB, top: 'url(#leaf)', topS: C.tealS, bottom: C.khaki, bottomS: C.khakiS, bk: 'shorts', head: benHead, wide: 1 },
    noi: { skin: C.skinN, top: 'url(#flowers)', topS: '#D98299', bottom: '#3B3340', bottomS: '#2A2430', bk: 'pants', head: noiHead, wide: 1.15, apron: [C.apron, C.apronS] },
    mali: { skin: C.skinM, top: '#FAFAF6', topS: '#D9D6CC', bottom: C.jeans, bottomS: C.jeansS, bk: 'jeans', head: maliHead, wide: 0.92, apron: [C.mustard, C.mustardS] },
    lek: { skin: C.skinL, top: '#8C8C94', topS: '#6E6E76', bottom: '#2C2C34', bottomS: '#1E1E24', bk: 'pants', head: lekHead, wide: 0.88, vest: true },
    chai: { skin: C.skinC, top: C.polo, topS: C.poloS, bottom: '', bottomS: '', bk: 'sarong', head: chaiHead, wide: 0.9 },
    extra: { skin: extra.skin ?? '#C68B62', top: extra.top ?? '#E9E4D8', topS: extra.topS ?? '#00000030', bottom: extra.bottom ?? '#3B3B46', bottomS: '#00000030', bk: extra.bk ?? 'pants', head: (ff) => extraHead({ ...extra, ...ff }), wide: extra.wide ?? 1, apron: extra.apron },
  }[who];
  if (who === 'lek' && extra.fighter) { S.top = S.skin; S.topS = S.skinS ?? C.skinLs; S.bottom = C.red; S.bk = 'shorts'; S.vest = false; }
  const al = arm('l', l, S.skin), ar = arm('r', r, S.skin);
  const w = S.wide;
  let s = back;
  s += legs(lg, S.skin, S.bottom, S.bottomS, S.bk, who === 'chai' ? '#4A4A52' : '#7A4E2E', w);
  if (tote) s += `<path d="M-62 78 Q-20 150 52 232" fill="none" stroke="${C.toteS}" stroke-width="14" stroke-linecap="round"/>`;
  s += al.arm + torso(S.top, S.topS, w) + sleeves(S.top, w);
  if (who === 'ben') s += `<path d="M-30 62 L0 96 L30 62" fill="none" ${ol(4.5)}/><path d="M-12 76 L0 96 L12 76" fill="${C.skinB}" ${ol(3)}/>`;
  if (who === 'chai') s += `<path d="M-20 64 L0 96 L20 64" fill="${C.polo}" ${ol(4)}/><path d="M0 96 v40" ${ol(3)}/>`;
  if (S.apron) s += `<path d="M${-56 * w} 118 L${56 * w} 118 L${64 * w} 236 L${-64 * w} 236Z" fill="${S.apron[0]}" ${ol()}/><path d="M${-30 * w} 160 h${26 * w} v24 h${-26 * w}z M${6 * w} 160 h${26 * w} v24 h${-26 * w}z" fill="${S.apron[1]}" ${ol(3.5)}/><path d="M-30 118 Q-40 92 -26 74 M30 118 Q40 92 26 74" fill="none" stroke="${S.apron[1]}" stroke-width="7"/>`;
  if (S.vest) s += `<path d="M-66 92 Q-72 160 -64 232 L-20 232 L-24 80 Z M66 92 Q72 160 64 232 L20 232 L24 80Z" fill="${C.vest}" ${ol(4.5)}/><path d="M-64 196 h44 M20 196 h44" stroke="#FFE08A" stroke-width="7"/>`;
  if (who === 'noi' && extra.towel) s += `<path d="M-74 84 Q-56 66 -26 72 L-42 156 Q-64 152 -82 140Z" fill="url(#check)" ${ol(4)}/>`;
  s += front;
  s += g('translate(0 0)', S.head(f));
  s += ar.arm + al.hand + ar.hand;
  if (tote) s += `<g transform="translate(36 214) rotate(-8)"><path d="M0 0 L70 0 L78 92 L-6 92Z" fill="${C.tote}" ${ol()}/><path d="M50 0 L70 0 L78 92 L60 92Z" fill="${C.toteS}" opacity=".5"/><path d="M14 0 Q35 -34 56 0" fill="none" ${ol(4.5)}/></g>`;
  return s;
}
/** Draws arms after the head is wrong for raised arms in front of the face; most poses look right this way. */

export function tokki({ look = 0, mouth = 'smile', eyes = 'open', tint = null } = {}) {
  const body = tint ?? C.gecko;
  const E = (x) => eyes === 'closed' ? `<path d="M${x - 9} -20 q9 8 18 0" fill="none" ${ol(3.5)}/>` : eyes === 'dizzy' ? `<circle cx="${x}" cy="-20" r="11" fill="${C.eye}" ${ol(3.5)}/><path d="M${x - 5} -20 a5 5 0 1 1 10 0 a3 3 0 1 1 -6 0" fill="none" ${ol(2.5)}/>` : `<circle cx="${x}" cy="-20" r="11" fill="${C.eye}" ${ol(3.5)}/><ellipse cx="${x + look}" cy="-20" rx="2.5" ry="8" fill="${C.ink}"/>`;
  const M = { smile: `<path d="M-14 0 Q2 10 18 0" fill="none" ${ol(3.5)}/>`, open: `<path d="M-12 -2 Q2 0 16 -2 Q12 14 2 14 Q-8 14 -12 -2Z" fill="#7A2E2A" ${ol(3)}/>`, o: `<ellipse cx="2" cy="4" rx="5" ry="6" fill="#7A2E2A" ${ol(3)}/>`, flat: `<path d="M-10 2 h22" ${ol(3.5)}/>` }[mouth];
  return `<path d="M-22 6 Q-60 20 -66 50 Q-60 64 -50 52" fill="none" stroke="${C.ink}" stroke-width="17" stroke-linecap="round"/>
  <path d="M-22 6 Q-60 20 -66 50 Q-60 64 -50 52" fill="none" stroke="${body}" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="0" cy="8" rx="30" ry="20" fill="${body}" ${ol(4.5)}/>
  <path d="M-34 -6 Q-30 -34 0 -36 Q34 -34 38 -6 Q36 14 0 14 Q-34 14 -34 -6Z" fill="${body}" ${ol(4.5)}/>
  <g fill="${C.spot}"><circle cx="-10" cy="10" r="4"/><circle cx="10" cy="16" r="3.5"/><circle cx="-18" cy="-24" r="3.5"/><circle cx="22" cy="-26" r="3"/></g>
  ${E(-14)}${E(16)}${M}
  <g fill="${body}" ${ol(3.5)}><circle cx="-26" cy="20" r="7"/><circle cx="26" cy="20" r="7"/></g>`;
}

// ---------------- Props ----------------
export const P = {
  stool: (x, y, s = 1, col = C.red) => g(at(x, y, s), `<path d="M-44 0 h88 l-10 80 h-12 l-6 -60 h-32 l-6 60 h-12z" fill="${col}" ${ol(4.5)}/><ellipse cx="0" cy="0" rx="46" ry="12" fill="${C.redL}" ${ol(4.5)}/>`),
  pot: (x, y, s = 1) => g(at(x, y, s), `<path d="M-60 0 h120 l-8 70 q-52 14 -104 0z" fill="${C.steel}" ${ol()}/><path d="M30 0 h30 l-8 70 q-12 3 -26 4z" fill="${C.steelS}"/><ellipse cx="0" cy="0" rx="62" ry="12" fill="#5C6970" ${ol(4.5)}/><path d="M-70 14 h-14 M70 14 h14" ${ol(7)}/>`),
  steam: (x, y, s = 1) => `<g opacity=".8" fill="none" stroke="#fff" stroke-width="${7 * s}" stroke-linecap="round"><path d="M${x} ${y} q${-14 * s} ${-26 * s} 0 ${-52 * s} q${14 * s} ${-26 * s} 0 ${-52 * s}"/><path d="M${x + 30 * s} ${y + 4} q${-12 * s} ${-22 * s} 0 ${-44 * s} q${12 * s} ${-22 * s} 0 ${-44 * s}"/></g>`,
  wok: (x, y, s = 1) => g(at(x, y, s), `<path d="M-70 0 Q0 60 70 0Z" fill="#3A3A40" ${ol()}/><path d="M70 0 h50" ${ol(10)}/><path d="M-40 -10 q10 -30 20 0 q10 -36 22 0 q10 -26 18 0" fill="#F6A13A" opacity=".9"/>`),
  bowl: (x, y, s = 1, food = '#F4D58D') => g(at(x, y, s), `<path d="M-40 0 h80 q-4 36 -40 38 q-36 -2 -40 -38z" fill="#fff" ${ol(4)}/><path d="M-36 2 q36 -18 72 0" fill="${food}" ${ol(3)}/><path d="M-30 24 h60" stroke="#6FA8C9" stroke-width="4"/>`),
  plate: (x, y, s = 1, food = '#F4D58D', heap = 14) => g(at(x, y, s), `<ellipse cx="0" cy="0" rx="50" ry="14" fill="#fff" ${ol(4)}/><path d="M-36 -2 Q0 ${-heap * 2} 36 -2Z" fill="${food}" ${ol(3.5)}/>`),
  glass: (x, y, s = 1, drink = '#B07A4A', h = 120) => g(at(x, y, s), `<path d="M-26 0 h52 l-6 ${h} h-40z" fill="#EAF6FA" fill-opacity=".7" ${ol(4)}/><path d="M-23 24 h46 l-5 ${h - 26} h-36z" fill="${drink}"/><rect x="-14" y="30" width="14" height="14" rx="3" fill="#fff" opacity=".8"/><rect x="4" y="44" width="14" height="14" rx="3" fill="#fff" opacity=".8"/><path d="M8 0 l14 -50" ${ol(7, '#E85A6A')}/>`),
  bottle: (x, y, s = 1, col = '#7CC8EA') => g(at(x, y, s), `<path d="M-14 -70 h28 v18 q14 8 14 26 v66 q0 10 -10 10 h-36 q-10 0 -10 -10 v-66 q0 -18 14 -26z" fill="${col}" fill-opacity=".85" ${ol(4)}/><rect x="-16" y="-86" width="32" height="16" rx="3" fill="#3C88C9" ${ol(3.5)}/><path d="M-12 -10 h24" stroke="#fff" stroke-width="5" opacity=".7"/>`),
  chili: (x, y, s = 1, rot = 0) => g(at(x, y, s, false, rot), `<path d="M0 0 q40 4 50 40 q-30 -10 -50 -20z" fill="${C.red}" ${ol(3.5)}/><path d="M0 0 q-8 -10 -4 -18" ${ol(5, C.leafD)}/>`),
  jar: (x, y, s = 1, content = C.red) => g(at(x, y, s), `<rect x="-30" y="-60" width="60" height="70" rx="10" fill="#EAF6FA" fill-opacity=".7" ${ol(4)}/><rect x="-26" y="-36" width="52" height="42" rx="6" fill="${content}"/><rect x="-32" y="-72" width="64" height="16" rx="4" fill="#C9C1A8" ${ol(4)}/>`),
  coins: (x, y, s = 1, n = 6) => g(at(x, y, s), Array.from({ length: n }, (_, i) => `<ellipse cx="${(i % 3) * 26 - 26}" cy="${-Math.floor(i / 3) * 10}" rx="18" ry="7" fill="#F2C230" ${ol(3.5)}/>`).join('')),
  note: (x, y, s = 1, col = '#8FA1B0', rot = 0) => g(at(x, y, s, false, rot), `<rect x="-60" y="-30" width="120" height="60" rx="5" fill="${col}" ${ol(4)}/><circle cx="0" cy="0" r="16" fill="none" ${ol(3)}/><path d="M-48 -18 h20 M28 18 h20" ${ol(3)}/>`),
  mango: (x, y, s = 1, rot = -20) => g(at(x, y, s, false, rot), `<path d="M0 -30 Q34 -32 36 4 Q36 36 4 34 Q-30 32 -30 4 Q-28 -26 0 -30Z" fill="#F7B733" ${ol(4)}/><path d="M10 -18 q14 4 16 18" stroke="#fff" stroke-width="5" opacity=".6" fill="none"/><path d="M0 -30 l-4 -12" ${ol(4, C.leafD)}/>`),
  durian: (x, y, s = 1) => g(at(x, y, s), `<ellipse cx="0" cy="0" rx="50" ry="40" fill="#A7B54A" ${ol(4.5)}/>${Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 6.28; return `<path d="M${Math.cos(a) * 40} ${Math.sin(a) * 32} l${Math.cos(a) * 16} ${Math.sin(a) * 14}" ${ol(5, '#6B7A2A')}/>`; }).join('')}<path d="M0 -40 v-14" ${ol(6, C.woodS)}/>`),
  mangosteen: (x, y, s = 1) => g(at(x, y, s), `<circle r="22" fill="#6B2C4E" ${ol(4)}/><path d="M-12 -20 l12 -8 l12 8 l-12 6z" fill="${C.leaf}" ${ol(3)}/>`),
  pineapple: (x, y, s = 1) => g(at(x, y, s), `<ellipse cx="0" cy="0" rx="30" ry="42" fill="#E8B530" ${ol(4)}/><path d="M-20 -24 l40 40 M20 -24 l-40 40 M-26 0 l26 26 M26 0 l-26 26" stroke="#B5871D" stroke-width="3"/><path d="M0 -40 l-18 -40 l18 20 l0 -36 l10 34 l20 -26 l-14 46z" fill="${C.leaf}" ${ol(3.5)}/>`),
  pick: (x, y, s = 1, fruit = '#F7B733') => g(at(x, y, s), `<path d="M0 0 v-60" ${ol(4, C.woodL)}/><rect x="-14" y="-80" width="28" height="24" rx="6" fill="${fruit}" ${ol(3.5)}/>`),
  scale: (x, y, s = 1, needle = 0) => g(at(x, y, s), `<path d="M0 -150 v40" ${ol(5)}/><circle cx="0" cy="-70" r="42" fill="#fff" ${ol()}/><path d="M0 -70 l${Math.sin(needle) * 32} ${-Math.cos(needle) * 32}" ${ol(5, C.red)}/>${Array.from({ length: 8 }, (_, i) => { const a = -1.2 + i * 0.34; return `<path d="M${Math.sin(a) * 34} ${-70 - Math.cos(a) * 34} l${Math.sin(a) * 6} ${-Math.cos(a) * 6}" ${ol(3)}/>`; }).join('')}<path d="M-6 -28 v30 M6 -28 v30" ${ol(4)}/><path d="M-70 0 q70 40 140 0z" fill="${C.steel}" ${ol()}/>`),
  menuFold: (x, y, s = 1, k = 0, skew = 8) => g(at(x, y, s), `<g transform="skewY(${skew})"><rect x="-80" y="0" width="160" height="92" fill="${C.paper}" ${ol(4.5)}/>${dish(0, 46, k)}</g>`),
  fish: (x, y, s = 1, col = '#8FB4C9', eye = 'open') => g(at(x, y, s), `<path d="M-70 0 Q-20 -40 40 -10 L80 -36 L74 0 L80 36 L40 10 Q-20 40 -70 0Z" fill="${col}" ${ol(4.5)}/><path d="M-30 -14 q10 14 0 28" fill="none" ${ol(3)}/>${eye === 'wink' ? `<path d="M-52 -6 q6 -6 12 0" ${ol(3.5)} fill="none"/>` : `<circle cx="-48" cy="-6" r="6" fill="#fff" ${ol(3)}/><circle cx="-47" cy="-6" r="2.5" fill="${C.ink}"/>`}<path d="M-10 -20 q20 -6 40 4" stroke="#fff" stroke-width="5" opacity=".5" fill="none"/>`),
  crab: (x, y, s = 1) => g(at(x, y, s), `<ellipse cx="0" cy="0" rx="44" ry="28" fill="#E0603A" ${ol(4.5)}/>${[-1, 1].map((m) => `<path d="M${30 * m} 14 l${26 * m} 18 M${36 * m} 4 l${30 * m} 8 M${26 * m} 22 l${18 * m} 24" ${ol(6)}/><path d="M${34 * m} -14 Q${60 * m} -40 ${56 * m} -62" fill="none" ${ol(8)}/><path d="M${56 * m} -62 q${-16 * m} -20 ${4 * m} -30 q${16 * m} 6 ${12 * m} 22 l${-10 * m} -6z" fill="#E0603A" ${ol(4)}/>`).join('')}<circle cx="-10" cy="-30" r="7" fill="#fff" ${ol(3)}/><circle cx="10" cy="-30" r="7" fill="#fff" ${ol(3)}/><circle cx="-9" cy="-30" r="2.6" fill="${C.ink}"/><circle cx="11" cy="-30" r="2.6" fill="${C.ink}"/><path d="M-10 -22 v-6 M10 -22 v-6" ${ol(3)}/>`),
  shrimp: (x, y, s = 1, legs = false) => g(at(x, y, s), `<path d="M-30 10 Q-34 -24 0 -26 Q30 -22 30 6 Q20 -8 4 -8 Q-12 -6 -14 12Z" fill="#F08A5D" ${ol(4)}/><path d="M-30 10 l-14 8 l10 -18z" fill="#F08A5D" ${ol(3.5)}/>${legs ? `<path d="M-6 10 l-6 22 M8 8 l4 22 M18 4 l12 18" ${ol(4)}/>` : ''}<circle cx="16" cy="-14" r="3" fill="${C.ink}"/>`),
  phone: (x, y, s = 1, rot = 0, screen = '#2E3A59') => g(at(x, y, s, false, rot), `<rect x="-26" y="-48" width="52" height="96" rx="9" fill="#2B2B30" ${ol(4)}/><rect x="-20" y="-40" width="40" height="76" rx="4" fill="${screen}"/><path d="M14 -40 l6 12" stroke="#fff" stroke-width="2"/>`),
  helmet: (x, y, s = 1) => g(at(x, y, s), `<path d="M-50 10 Q-54 -56 0 -58 Q54 -56 50 10Z" fill="#F4F1EA" ${ol()}/><path d="M-26 -6 q8 -30 20 -10 q6 -30 18 -6 q10 -24 18 4" fill="${C.red}" ${ol(3)}/><path d="M-52 10 h104" ${ol(6)}/>`),
  tote: (x, y, s = 1, rot = -8, full = '') => g(at(x, y, s, false, rot), `${full}<path d="M0 0 L70 0 L78 92 L-6 92Z" fill="${C.tote}" ${ol()}/><path d="M50 0 L70 0 L78 92 L60 92Z" fill="${C.toteS}" opacity=".5"/><path d="M14 0 Q35 -34 56 0" fill="none" ${ol(4.5)}/>`),
  toolbox: (x, y, s = 1, open = false) => g(at(x, y, s), open
    ? [0, 1, 2, 3].map((i) => `<g transform="translate(${(i % 2 ? 1 : -1) * 20} ${-i * 70})"><rect x="-90" y="-20" width="180" height="56" rx="6" fill="${C.red}" ${ol()}/>${['M-70 -20 v-30 h14 v30', 'M-30 -20 l20 -40 l8 4 l-14 36', 'M10 -20 v-44 m-10 0 h20', 'M50 -20 q10 -40 30 -30 l-16 30'][i % 4] ? `<path d="${['M-70 -20 v-30 h14 v30', 'M-30 -20 l20 -40 l8 4 l-14 36', 'M10 -20 v-44 m-10 0 h20', 'M50 -20 q10 -40 30 -30 l-16 30'][i % 4]}" fill="${C.steel}" ${ol(4)}/>` : ''}</g>`).join('')
    : `<rect x="-90" y="-50" width="180" height="70" rx="6" fill="${C.red}" ${ol()}/><path d="M-40 -50 v-20 h80 v20" fill="none" ${ol(7)}/>`),
  ac: (x, y, s = 1, on = false) => g(at(x, y, s), `<rect x="-130" y="-40" width="260" height="80" rx="14" fill="#F4F6F8" ${ol()}/><path d="M-110 20 h220" ${ol(3)}/><circle cx="100" cy="-20" r="5" fill="${on ? '#58C26A' : '#C9CDD2'}" ${ol(2)}/>${on ? `<path d="M-80 50 q10 30 -6 60 M0 50 q10 30 -6 60 M80 50 q10 30 -6 60" fill="none" stroke="#9AD8F0" stroke-width="6" stroke-linecap="round"/>` : ''}`),
  fan: (x, y, s = 1) => g(at(x, y, s), `<path d="M0 60 v80 M-40 140 h80" ${ol(8)}/><circle cx="0" cy="0" r="62" fill="#E9F1F4" ${ol()}/>${[0, 120, 240].map((a) => `<path d="M0 0 q40 -40 20 -54 q-30 10 -20 54z" fill="#9CC9DE" ${ol(3)} transform="rotate(${a})"/>`).join('')}<circle r="10" fill="#fff" ${ol(3)}/>`),
  fridge: (x, y, s = 1, open = false) => g(at(x, y, s), `<rect x="-90" y="-320" width="180" height="320" rx="14" fill="#F3F5F6" ${ol()}/><path d="M-90 -200 h180" ${ol(4)}/><path d="M66 -290 v60 M66 -180 v60" ${ol(7)}/>${open ? `<rect x="-80" y="-310" width="160" height="300" fill="#DDF0F6"/><path d="M-80 -230 h160 M-80 -150 h160 M-80 -80 h160" ${ol(3)}/>` : ''}`),
  table: (x, y, w = 300, col = C.woodL) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="22" rx="4" fill="${col}" ${ol()}/><path d="M${x - w / 2 + 20} ${y + 22} v120 M${x + w / 2 - 20} ${y + 22} v120" ${ol(10)}/>`,
  counter: (x, y, w, h, col = C.wood) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" ${ol()}/><path d="M${x} ${y + 30} h${w}" stroke="${C.woodS}" stroke-width="6"/><rect x="${x}" y="${y}" width="${w}" height="22" fill="${C.woodL}" ${ol(4)}/>`,
  lantern: (x, y, r = 22, col = C.lantern) => `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="${C.light}" opacity=".18"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="${col}" ${ol(4)}/><path d="M${x - r * 0.6} ${y - r * 1.05} h${r * 1.2} M${x - r * 0.6} ${y + r * 1.05} h${r * 1.2} M${x} ${y - r * 1.2} v-14" ${ol(4)}/>`,
  bulb: (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="${C.light}" opacity=".25"/><circle cx="${x}" cy="${y}" r="6" fill="${C.light}" stroke="${C.ink}" stroke-width="2"/>`,
  palm: (x, y, s = 1, col = '#1E1B3D') => g(at(x, y, s), `<path d="M0 0 Q10 -150 0 -300" fill="none" stroke="${col}" stroke-width="18"/><g fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round"><path d="M0 -300 q-60 -20 -110 20"/><path d="M0 -300 q60 -30 116 -4"/><path d="M0 -300 q-30 -50 -90 -56"/><path d="M0 -300 q36 -56 96 -50"/><path d="M0 -300 q0 -50 -8 -80"/></g>`),
  cloud: (x, y, s = 1, col = '#fff') => g(at(x, y, s), `<path d="M-80 20 q-20 -40 20 -44 q10 -36 50 -24 q30 -30 60 6 q40 0 34 40 q20 30 -20 30 h-130 q-30 0 -14 -8z" fill="${col}" ${ol(4)}/>`),
  rain: (x, y, w, h) => Array.from({ length: Math.floor(w / 26) }, (_, i) => `<path d="M${x + i * 26 + (i % 2) * 10} ${y + (i % 3) * 20} l-8 ${h * 0.25}" stroke="#7CC8EA" stroke-width="5" stroke-linecap="round"/>`).join(''),
  sun: (x, y, r = 60, col = '#FFD36E') => `<circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="${col}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" ${ol(4)}/>`,
  moon: (x, y, r = 40) => `<circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="#FFF6D0" opacity=".15"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3C4" ${ol(4)}/>`,
  shock: (x, y, s = 1) => g(at(x, y, s), `<path d="M-50 10 l-14 -26 M0 -6 v-30 M50 10 l14 -26" ${ol(6)}/>`),
  sparkle: (x, y, s = 1, col = '#fff') => g(at(x, y, s), `<path d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5Z" fill="${col}" ${ol(3)}/>`),
  heart: (x, y, s = 1) => g(at(x, y, s), `<path d="M0 12 C-30 -10 -14 -34 0 -18 C14 -34 30 -10 0 12Z" fill="${C.red}" ${ol(3.5)}/>`),
  motorbike: (x, y, s = 1, col = C.red) => g(at(x, y, s), `<circle cx="-110" cy="0" r="46" fill="#2B2B30" ${ol()}/><circle cx="-110" cy="0" r="20" fill="${C.steel}" ${ol(3)}/><circle cx="120" cy="0" r="46" fill="#2B2B30" ${ol()}/><circle cx="120" cy="0" r="20" fill="${C.steel}" ${ol(3)}/><path d="M-110 0 L-40 -40 L60 -40 L120 0" fill="none" ${ol(10)}/><path d="M-80 -60 Q-20 -100 70 -64 L90 -30 L-60 -30Z" fill="${col}" ${ol()}/><path d="M-70 -66 h110 q10 -18 -10 -22 h-90 q-20 4 -10 22z" fill="#2B2B30" ${ol(4)}/><path d="M90 -40 L110 -110 l30 -6" fill="none" ${ol(8)}/><circle cx="118" cy="-78" r="12" fill="${C.light}" ${ol(3)}/>`),
  songthaew: (x, y, s = 1) => g(at(x, y, s), `<rect x="-280" y="-230" width="360" height="190" rx="12" fill="${C.red}" ${ol()}/><path d="M-280 -230 h360 v-20 h-360z" fill="#B83A2C" ${ol(4)}/><path d="M-260 -200 h320 v100 h-320z" fill="#F7E7C4" ${ol(4)}/><path d="M80 -200 h90 q40 0 50 60 v100 h-140z" fill="${C.red}" ${ol()}/><path d="M100 -180 h60 q20 0 26 40 h-86z" fill="#BFE6F5" ${ol(4)}/><circle cx="-200" cy="-30" r="40" fill="#2B2B30" ${ol()}/><circle cx="140" cy="-30" r="40" fill="#2B2B30" ${ol()}/><circle cx="-200" cy="-30" r="16" fill="${C.steel}"/><circle cx="140" cy="-30" r="16" fill="${C.steel}"/><path d="M-280 -60 h500" ${ol(6)}/>`),
  boat: (x, y, s = 1, col = '#F4F1EA') => g(at(x, y, s), `<path d="M-200 0 L180 0 L220 -40 L-220 -40Z" fill="${col}" ${ol()}/><path d="M-200 0 L180 0 L160 30 L-180 30Z" fill="#3C88C9" ${ol()}/><rect x="-120" y="-110" width="220" height="70" rx="12" fill="#fff" ${ol()}/><path d="M-100 -96 h180 v30 h-180z" fill="#2E3A59" opacity=".8"/>`),
  longtail: (x, y, s = 1) => g(at(x, y, s), `<path d="M-160 0 Q0 30 160 -10 L190 -50 Q60 -10 -170 -24Z" fill="#8B5A3C" ${ol()}/><path d="M170 -40 q10 -40 -10 -70" ${ol(5)} fill="none"/><path d="M-170 -24 l-30 -10" ${ol(5)}/><g fill="${C.red}">${[0, 1, 2].map((i) => `<path d="M${168 - i * 6} ${-60 - i * 12} l-14 -10 l18 0z"/>`).join('')}</g>`),
  krathong: (x, y, s = 1, lit = true) => g(at(x, y, s), `<path d="M-60 0 Q0 30 60 0 L50 -20 Q0 -6 -50 -20Z" fill="${C.leaf}" ${ol(4)}/>${[-40, -20, 0, 20, 40].map((px, i) => `<path d="M${px} -16 l-8 -18 l8 6 l8 -6 l-8 18z" fill="${C.leafD}" ${ol(2.5)}/>`).join('')}${[-26, 0, 26].map((px, i) => `<circle cx="${px}" cy="-34" r="10" fill="${['#F4A7B9', '#F6D743', '#F28C28'][i]}" ${ol(3)}/>`).join('')}<rect x="-5" y="-72" width="10" height="28" fill="#FFF6D0" ${ol(3)}/>${lit ? `<path d="M0 -76 q-8 -10 0 -24 q8 14 0 24z" fill="#FFB534" ${ol(2.5)}/><circle cx="0" cy="-84" r="26" fill="${C.light}" opacity=".3"/>` : ''}`),
  pill: (x, y, s = 1, rot = 0) => g(at(x, y, s, false, rot), `<rect x="-22" y="-10" width="44" height="20" rx="10" fill="#fff" ${ol(3.5)}/><path d="M0 -10 v20" ${ol(3)}/><rect x="0" y="-8" width="20" height="16" rx="8" fill="#F28C9B"/>`),
  medbox: (x, y, s = 1) => g(at(x, y, s), `<rect x="-60" y="-40" width="120" height="80" rx="6" fill="#fff" ${ol()}/><circle cx="-30" cy="0" r="12" fill="#FFD36E" ${ol(3)}/><ellipse cx="0" cy="4" rx="14" ry="6" fill="#fff" ${ol(3)}/><path d="M38 -10 a12 12 0 1 0 0 20 a9 9 0 1 1 0 -20z" fill="#9CB4D8" ${ol(3)}/>`),
  bag: (x, y, s = 1, col = '#fff') => g(at(x, y, s), `<path d="M-40 -60 h80 l10 100 h-100z" fill="${col}" fill-opacity=".9" ${ol(4)}/><path d="M-20 -60 q-6 -30 10 -30 M20 -60 q6 -30 -10 -30" fill="none" ${ol(4)}/>`),
  box: (x, y, s = 1, col = '#E9C892') => g(at(x, y, s), `<path d="M-50 -30 h100 v60 h-100z" fill="${col}" ${ol(4)}/><path d="M-50 -30 l20 -16 h100 l-20 16 M50 -30 l20 -16 v60 l-20 16" fill="${col}" ${ol(4)}/>`),
  gift: (x, y, s = 1, bow = 1) => g(at(x, y, s), `<rect x="-40" y="-30" width="80" height="60" fill="#3FA7B5" ${ol(4)}/><path d="M0 -30 v60 M-40 0 h80" stroke="#F4A7B9" stroke-width="10"/><g transform="scale(${bow})"><path d="M0 -30 q-40 -40 -50 -6 q20 14 50 6 q30 8 50 -6 q-10 -34 -50 6z" fill="#F4A7B9" ${ol(4)}/></g>`),
  scarf: (x, y, s = 1, col = C.red, rot = 0) => g(at(x, y, s, false, rot), `<path d="M-30 -70 q30 -10 60 0 l-10 150 q-20 8 -40 0z" fill="${col}" ${ol(4)}/><path d="M-30 74 l-6 18 M-14 78 l-2 18 M2 78 l2 18 M18 74 l6 18" ${ol(3)}/>`),
  sign: (x, y, w, h, icon = '') => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" fill="${C.cream}" ${ol(4.5)}/>${icon}`,
  wave: (x, y, w, col = C.sea) => `<path d="M${x} ${y} ${Array.from({ length: Math.ceil(w / 60) }, () => 'q15 -14 30 0 t30 0').join(' ')}" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>`,
  dog: (x, y, s = 1) => g(at(x, y, s), `<ellipse cx="0" cy="0" rx="50" ry="30" fill="#D9A766" ${ol(4.5)}/><circle cx="52" cy="-30" r="26" fill="#D9A766" ${ol(4.5)}/><path d="M40 -52 l-6 -20 l16 12z M64 -52 l8 -20 l4 22z" fill="#B88449" ${ol(3.5)}/><circle cx="58" cy="-32" r="3.5" fill="${C.ink}"/><ellipse cx="74" cy="-24" rx="5" ry="4" fill="${C.ink}"/><path d="M-40 26 v30 M-20 28 v28 M20 28 v28 M40 26 v30" ${ol(8)}/><path d="M-48 -10 q-30 -20 -24 -40" fill="none" ${ol(7)}/>`),
  rooster: (x, y, s = 1) => g(at(x, y, s), `<ellipse cx="0" cy="0" rx="34" ry="26" fill="#C9542E" ${ol(4)}/><circle cx="30" cy="-26" r="14" fill="#E0603A" ${ol(4)}/><path d="M26 -40 q4 -14 12 -4 q6 -10 10 4z" fill="${C.red}" ${ol(3)}/><path d="M44 -24 l12 4 l-12 4z" fill="#F2C230" ${ol(3)}/><path d="M-34 -6 q-30 -30 -10 -40 q6 20 20 20z" fill="#2F4F3A" ${ol(3.5)}/><path d="M-6 24 v24 M8 24 v24" ${ol(5, '#E8B530')}/>`),
};

/** Little dish pictograms, for menus, photos and signs. */
export function dish(x, y, k = 0) {
  const icons = [
    `<ellipse cx="0" cy="6" rx="34" ry="12" fill="#fff" ${ol(3)}/><path d="M-30 0 q30 26 60 0" fill="#F4D58D" ${ol(3)}/><path d="M-14 -2 q4 -18 10 0 M4 -2 q6 -16 10 0" fill="none" stroke="#E07A3E" stroke-width="4"/>`,
    `<ellipse cx="0" cy="8" rx="34" ry="12" fill="#fff" ${ol(3)}/><circle cx="-8" cy="0" r="12" fill="#F6E7B0" ${ol(3)}/><circle cx="12" cy="2" r="10" fill="#D9A15B" ${ol(3)}/>`,
    `<path d="M-30 -6 h60 l-8 24 h-44z" fill="#fff" ${ol(3)}/><path d="M-26 -6 q8 -12 16 0 q8 -12 16 0 q8 -12 16 0" fill="#7EB66A" ${ol(3)}/>`,
    `<ellipse cx="0" cy="6" rx="34" ry="12" fill="#fff" ${ol(3)}/><path d="M-20 4 q20 -30 40 0z" fill="${C.red}" ${ol(3)}/>`,
  ];
  return g(`translate(${x} ${y})`, icons[k % icons.length]);
}

// ---------------- Backgrounds (panel-local, w × h) ----------------
export function awning(x, y, w, h, n = 8, a = C.green, b = C.cream) {
  const sw = w / n; let s = '';
  for (let i = 0; i < n; i++) s += `<path d="M${x + i * sw} ${y} h${sw} v${h} q${-sw / 2} 16 ${-sw} 0z" fill="${i % 2 ? b : a}"/>`;
  return `${s}<path d="M${x} ${y} h${w}" ${ol(5)}/>` + Array.from({ length: n }, (_, i) => `<path d="M${x + i * sw} ${y + h} q${sw / 2} 16 ${sw} 0" fill="none" ${ol(4)}/>`).join('');
}
export function stringLights(x1, y1, x2, y2, sag, n) {
  let s = `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${y1 + sag} ${x2} ${y2}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * (y1 + sag) + t * t * y2; s += P.bulb(x.toFixed(0), (y + 7).toFixed(0)); }
  return s;
}
export const silhouette = (x, y, sc, col = '#3B2F5C') => `<g transform="translate(${x} ${y}) scale(${sc})" fill="${col}"><circle cx="0" cy="-150" r="30"/><path d="M-40 -110 Q0 -128 40 -110 L48 0 H-48Z"/><path d="M-30 0 h22 v90 h-22z M8 0 h22 v90 h-22z"/></g>`;
export function burst(cx, cy, c1 = C.burst1, c2 = C.burst2, n = 18) {
  let s = `<rect x="-2000" y="-2000" width="4000" height="4000" fill="${c1}"/>`;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; s += `<path d="M${cx} ${cy} L${cx + Math.cos(a) * 1600} ${cy + Math.sin(a) * 1600} L${cx + Math.cos(a + 0.14) * 1600} ${cy + Math.sin(a + 0.14) * 1600}Z" fill="${c2}"/>`; }
  return s;
}
export const bg = {
  nightMarket: (w, h, { stall = true } = {}) => {
    let s = `<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
    s += P.palm(w * 0.65, h, 1, '#1E1B3D') + P.palm(w * 0.1, h, 0.8, '#231F45');
    s += stringLights(-10, 60, w * 0.5, 40, 70, 8) + stringLights(w * 0.48, 40, w + 10, 80, 80, 8);
    if (stall) s += awning(-20, h * 0.36, w + 40, 50, Math.round(w / 110));
    s += `<rect x="0" y="${h - 30}" width="${w}" height="30" fill="${C.night}"/>`;
    return s;
  },
  dayMarket: (w, h) => `<rect width="${w}" height="${h}" fill="url(#day)"/>${P.sun(w * 0.85, h * 0.12, 40)}${awning(-20, h * 0.3, w + 40, 54, Math.round(w / 110), '#E5823A', C.cream)}<rect x="0" y="${h * 0.3 + 54}" width="${w}" height="${h}" fill="#F3E0BE"/><rect x="0" y="${h - 40}" width="${w}" height="40" fill="#D9C096"/>`,
  cafe: (w, h) => `<rect width="${w}" height="${h}" fill="${C.wall}"/><rect x="0" y="${h * 0.62}" width="${w}" height="${h}" fill="#C79A6B"/><path d="M0 ${h * 0.62} h${w}" ${ol(5)}/>${[0.15, 0.5, 0.85].map((f) => `<path d="M${w * f} 0 v${h * 0.12}" ${ol(3)}/><path d="M${w * f - 40} ${h * 0.12} q40 -30 80 0 q-10 40 -40 40 q-30 0 -40 -40z" fill="${C.leaf}" ${ol(4)}/><path d="M${w * f - 30} ${h * 0.16} q-10 40 0 60 M${w * f + 30} ${h * 0.16} q10 40 0 60" fill="none" ${ol(4, C.leafD)}/>`).join('')}`,
  room: (w, h, night = false) => `<rect width="${w}" height="${h}" fill="${night ? '#4A4468' : '#F1E6CF'}"/><rect x="0" y="${h * 0.7}" width="${w}" height="${h}" fill="${night ? '#3A3352' : '#D8B98A'}"/><path d="M0 ${h * 0.7} h${w}" ${ol(5)}/>`,
  street: (w, h) => `<rect width="${w}" height="${h}" fill="url(#day)"/><rect x="0" y="${h * 0.55}" width="${w}" height="${h}" fill="#9AA0A8"/><path d="M0 ${h * 0.55} h${w}" ${ol(5)}/>${Array.from({ length: 6 }, (_, i) => `<rect x="${i * w / 5 + 20}" y="${h * 0.75}" width="70" height="12" fill="#fff" opacity=".8"/>`).join('')}<rect x="0" y="${h * 0.55 - 20}" width="${w}" height="20" fill="#C9C1B0" ${ol(4)}/>`,
  beach: (w, h, sunset = true) => `<rect width="${w}" height="${h}" fill="url(#${sunset ? 'dusk' : 'day'})"/>${sunset ? P.sun(w * 0.5, h * 0.45, 70, '#FFB347') : ''}<rect x="0" y="${h * 0.45}" width="${w}" height="${h * 0.25}" fill="${C.sea}"/>${P.wave(0, h * 0.5, w)}${P.wave(30, h * 0.6, w)}<path d="M0 ${h * 0.68} Q${w / 2} ${h * 0.64} ${w} ${h * 0.7} V${h} H0Z" fill="${C.sand}" ${ol(4)}/><path d="M${w * 0.08} ${h * 0.45} q20 -140 70 -150 q40 20 50 150z" fill="#6E8B6A" ${ol(4)}/>`,
  shop: (w, h) => `<rect width="${w}" height="${h}" fill="#F7F8FA"/>${[0.2, 0.42, 0.64].map((f) => `<rect x="0" y="${h * f}" width="${w}" height="10" fill="#C9CDD2" ${ol(3)}/>${Array.from({ length: Math.floor(w / 70) }, (_, i) => `<rect x="${i * 70 + 12}" y="${h * f - 48}" width="46" height="48" rx="5" fill="${['#F28C28', '#3FA7B5', '#E86A57', '#F2C230', '#7EB66A'][(i + Math.round(f * 10)) % 5]}" ${ol(3)}/>`).join('')}`).join('')}<rect x="0" y="${h * 0.8}" width="${w}" height="${h}" fill="#E1E4E8"/>`,
  burst: (w, h, cx = w / 2, cy = h / 2) => burst(cx, cy),
};

// ---------------- Page assembly ----------------
const G = 18, W = 1080, H = 1620, PAGE_H = 1620;
export const LAYOUTS = {
  'wide-two': [{ box: [0, 0, W, 560] }, { poly: [[0, 578], [591, 578], [461, H], [0, H]] }, { poly: [[609, 578], [W, 578], [W, H], [479, H]] }],
  stack: [{ box: [0, 0, W, 520] }, { box: [0, 538, W, 524] }, { box: [0, 1080, W, 540] }],
  'tall-punch': [{ box: [0, 0, 531, 800] }, { box: [0, 818, 531, 802] }, { box: [549, 0, 531, H] }],
  slant: [{ poly: [[0, 0], [W, 0], [W, 470], [0, 560]] }, { poly: [[0, 578], [W, 488], [W, 1010], [0, 1100]] }, { poly: [[0, 1118], [W, 1028], [W, H], [0, H]] }],
  full: [{ box: [0, 0, W, H] }],
  four: [{ box: [0, 0, W, 560] }, { poly: [[0, 578], [591, 578], [461, H], [0, H]] }, { poly: [[609, 578], [W, 578], [W, H], [479, H]] }, { box: [0, 1638, W, 520] }],
};
const bbox = (p) => p.box ?? (() => { const xs = p.poly.map((q) => q[0]), ys = p.poly.map((q) => q[1]); const x = Math.min(...xs), y = Math.min(...ys); return [x, y, Math.max(...xs) - x, Math.max(...ys) - y]; })();
const shape = (p) => (p.box ? `<rect x="${p.box[0]}" y="${p.box[1]}" width="${p.box[2]}" height="${p.box[3]}"/>` : `<polygon points="${p.poly.map((q) => q.join(',')).join(' ')}"/>`);
export const panelBoxes = (layout) => LAYOUTS[layout].map(bbox);
export const panelPolys = (layout) => LAYOUTS[layout].map((p) => p.poly ?? [[p.box[0], p.box[1]], [p.box[0] + p.box[2], p.box[1]], [p.box[0] + p.box[2], p.box[1] + p.box[3]], [p.box[0], p.box[1] + p.box[3]]]);

/**
 * Builds a page. panels: functions (w, h) => SVG in panel-local coordinates. over: SVG drawn above the borders, in page coordinates
 * (one element breaking out of a panel). text: SVG of the text layer (previews only; the app draws its own).
 */
export function page({ layout = 'wide-two', panels, over = '', text = '' }) {
  const L = LAYOUTS[layout];
  const H = layout === 'four' ? 2158 : PAGE_H;
  const defs = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky1}"/><stop offset="1" stop-color="${C.sky2}"/></linearGradient>
  <linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.day1}"/><stop offset="1" stop-color="${C.day2}"/></linearGradient>
  <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A4C93"/><stop offset=".55" stop-color="${C.dusk1}"/><stop offset="1" stop-color="${C.dusk2}"/></linearGradient>${DEFS}
  ${L.map((p, i) => `<clipPath id="cp${i}">${shape(p)}</clipPath>`).join('')}`;
  const body = L.map((p, i) => { const [x, y, w, h] = bbox(p); return `<g clip-path="url(#cp${i})"><g transform="translate(${x} ${y})">${panels[i](w, h)}</g></g>`; }).join('');
  const borders = L.map((p) => shape(p).replace('/>', ` fill="none" ${ol(7)}/>`)).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="direction:ltr"><defs>${defs}</defs><rect width="${W}" height="${H}" fill="${C.page}"/><g id="art">${body}${borders}${over}</g><g id="text">${text}</g></svg>`;
}
export const PAGE = { W, H, G };

// ---------------- Text layer (previews; the app draws its own from the same data) ----------------
const heFont = `font-family="Heebo, Rubik, 'DejaVu Sans', Arial, sans-serif"`;
const trFont = `font-family="'DejaVu Sans', Arial, sans-serif"`;
/** Marks the part of a transliteration that changes between the sentences of a page. */
export const R = (t) => `<tspan font-weight="700" fill="${C.red}">${t}</tspan>`;
/** A speech bubble in page coordinates: Hebrew lines large, transliteration lines under them, a speaker mark, a tail to (tx, ty). */
export function bubble(x, y, w, tx, ty, he, tl, hs = 40, ts = 28) {
  const h = 30 + he.length * (hs + 8) + tl.length * (ts + 8) + 14, cx = x + w / 2 + 34;
  let t = '', yy = y + 26 + hs;
  for (const l of he) { t += `<text x="${cx}" y="${yy}" text-anchor="middle" direction="rtl" ${heFont} font-size="${hs}" font-weight="800" fill="${C.ink}">${l}</text>`; yy += hs + 8; }
  yy += ts - hs + 4;
  for (const l of tl) { t += `<text x="${cx}" y="${yy}" text-anchor="middle" ${trFont} font-size="${ts}" fill="#444">${l}</text>`; yy += ts + 8; }
  const up = ty < y;
  const by = up ? y + 3 : y + h - 3;
  return `<path d="M${x + 22} ${y} h${w - 44} a22 22 0 0 1 22 22 v${h - 44} a22 22 0 0 1 -22 22 h${-(w - 44)} a22 22 0 0 1 -22 -22 v${-(h - 44)} a22 22 0 0 1 22 -22z" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
  <path d="M${tx - 26} ${by} L${tx} ${ty} L${tx + 26} ${by}" fill="#fff" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M${tx - 23} ${up ? by + 2 : by - 2} h46" stroke="#fff" stroke-width="7"/>
  <g transform="translate(${x + 48} ${y + h / 2})"><circle r="28" fill="${C.teal}"/><path d="M-14 -6 h8 l11 -10 v32 l-11 -10 h-8z" fill="#fff"/><path d="M11 -8 q7 8 0 16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>${t}`;
}
