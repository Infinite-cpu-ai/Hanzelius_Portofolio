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

export function iceFloe(w = 90, h = 20) {
  const depth = (x) => Math.round(h * 0.55 + h * 0.42 * Math.sin((Math.PI * (x + 0.5)) / w) * (0.7 + 0.3 * noise(Math.floor(x / 6))));
  return sprite(
    [INK, '#fefefe', '#dee4fa', '#94abf4'],
    grid(w, h, (x, y) => {
      const d = depth(x);
      if (y > d) return null;
      if (y === 0 || y === d || x === 0 || x === w - 1) return 'a';
      if (y < h * 0.3) return 'b';
      return noise(x + y * 5) > 0.85 || y > d - 3 ? 'd' : 'c';
    }),
  );
}

/** One seamless wave tile as an SVG data URL, for CSS backgrounds. */
export function waveTile(fill, crest) {
  const steps = [4, 3, 2, 1, 0, 0, 1, 2, 3, 4, 5, 5];
  const rects = steps
    .map((top, i) => {
      const x = i * 8;
      return `<rect x="${x}" y="${top * 4}" width="8" height="4" fill="${crest}"/><rect x="${x}" y="${top * 4 + 4}" width="8" height="${40 - top * 4}" fill="${fill}"/>`;
    })
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="40" shape-rendering="crispEdges">${rects}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
