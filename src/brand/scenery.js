// Clouds, islands, ice and waves, drawn in code in the pitch deck's pixel style.
import { sprite } from './pixels';

const INK = '#1c2059';

const grid = (w, h, pick) =>
  Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => pick(x, y) || '.').join(''));

// Small deterministic noise so edges look hand-placed but never change between renders.
const noise = (n) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

export function cloud(w = 48, h = 18) {
  const puffs = [
    [0.2, 0.72, 0.32],
    [0.42, 0.5, 0.48],
    [0.66, 0.6, 0.4],
    [0.83, 0.76, 0.27],
  ].map(([cx, cy, r]) => [cx * w, cy * h, r * h * 1.05]);
  const filled = (x, y) =>
    y < h && x >= 0 && x < w && puffs.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r);
  return sprite(
    ['#fefefe', '#dee4fa'],
    grid(w, h, (x, y) => (filled(x, y) ? (filled(x, y + 3) && filled(x + 2, y) ? 'a' : 'b') : null)),
  );
}

export function island(w = 64, h = 26, seed = 3) {
  const top = Math.max(4, Math.round(h * 0.2));
  const depth = (x) => {
    const edge = Math.sin((Math.PI * (x + 0.5)) / w);
    return Math.round(top + 2 + (h - top - 3) * edge ** 0.7 * (0.65 + 0.35 * noise(seed + Math.floor(x / 4))));
  };
  const grassEdge = (x) => top + (noise(seed * 7 + Math.floor(x / 3)) > 0.5 ? 1 : 0);
  return sprite(
    [INK, '#8fbf6a', '#5f9e57', '#b9855a', '#8c5f48'],
    grid(w, h, (x, y) => {
      const d = depth(x);
      if (y > d) return null;
      if (y === 0) return x > 1 && x < w - 2 ? 'a' : null;
      if (y === d || x === 0 || x === w - 1 || y === d - 1 && (depth(x - 1) < y || depth(x + 1) < y)) return 'a';
      if (y < grassEdge(x) - 1) return 'b';
      if (y <= grassEdge(x)) return 'c';
      return noise(x * 3 + y * 11 + seed) > 0.82 || y > d - 4 ? 'e' : 'd';
    }),
  );
}

/** The cover slide's ground: big blocks of grass, gold and dirt inside a teal edge. */
export function meadow() {
  // a teal  b gold  c light green  d dark green  e dirt  f shade
  const rows = [
    '.accccbbbbbbbbbbbbbbbbbbbbccccca.',
    'acccccbbbbbbbbbbbbbbbbbbbbbccccca',
    'accccccbbbcbbbbbcbbbbbcbbbcccccca',
    'addccacddcacddccacddccacdccaddcca',
    '.afffffaaaafffffffaaafffffffaaaa.',
    '.afeeefffeeeeefffffeeeeefffeeefa.',
    '..afeeefeeeeeeffeeeeefeeefeeefa..',
    '....affffeeeeeeeeeeeeefffffffa...',
    '......aafeeeeeeeeeeffeeeeefaa....',
    '.........aaaffeeeeeeeefaaaa......',
    '............aaaaaaaaaaa..........',
  ];
  const width = Math.max(...rows.map((row) => row.length));
  return sprite(
    ['#3f6478', '#f3bf4e', '#a0b948', '#689562', '#9d614e', '#775457'],
    rows.map((row) => row.padEnd(width, '.')),
  );
}

/** One seamless, smooth wave as an SVG data URL, for CSS backgrounds. */
export function waveTile(fill, foam, width) {
  const w = width;
  const curve = `M0 16C${w * 0.18} 16 ${w * 0.32} 4 ${w * 0.5} 4S${w * 0.82} 16 ${w} 16`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40"><path fill="${fill}" d="${curve}V40H0z"/><path fill="none" stroke="${foam}" stroke-width="2.5" d="${curve}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
