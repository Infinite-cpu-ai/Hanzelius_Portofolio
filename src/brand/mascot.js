// Cuts the mascot's pixel grid into movable parts. Coordinates are grid cells.
import { seal } from './art';
import { mapCells, sprite } from './pixels';

// Lower edge of the helmet, left to right.
const BRIM = [[0, 29], [15, 28], [40, 27], [50, 30], [58, 33], [66, 37], [74, 41], [83, 44]];

function brimAt(x) {
  for (let i = 1; i < BRIM.length; i += 1) {
    const [x1, y1] = BRIM[i];
    if (x <= x1) {
      const [x0, y0] = BRIM[i - 1];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return -1;
}

const isHelmet = (x, y) => x >= 14 && x <= 83 && y <= brimAt(x);
const isLeftFlipper = (x, y) => x <= 31 && y >= 57;
const isRightFlipper = (x, y) => x >= 56 && x <= 89 && y >= 57;

const part = (keep) => sprite(seal.palette, mapCells(seal.rows, (c, x, y) => (keep(c, x, y) ? c : '.')));

export const helmet = part((c, x, y) => isHelmet(x, y));
export const tail = part((c, x, y) => x >= 93 && y <= 50);
export const flipperLeft = part((c, x, y) => isLeftFlipper(x, y));
export const flipperRight = part((c, x, y) => isRightFlipper(x, y));

// Eyes and mouth are lifted out whole: flood the dark line from a seed, add its soft
// edge, then take whatever it encloses (eye shine, tongue). A plain box clips them.
function feature([sx, sy], [x0, x1, y0, y1]) {
  const at = (x, y) => seal.rows[y]?.[x] ?? '.';
  const within = (x, y, pad) => x >= x0 - pad && x <= x1 + pad && y >= y0 - pad && y <= y1 + pad;
  const around = (x, y) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]];
  const flood = (start, allowed) => {
    const queue = start.filter(([x, y]) => allowed(x, y));
    const seen = new Set(queue.map(([x, y]) => `${x},${y}`));
    while (queue.length) {
      const [x, y] = queue.pop();
      around(x, y).forEach(([nx, ny]) => {
        if (seen.has(`${nx},${ny}`) || !allowed(nx, ny)) return;
        seen.add(`${nx},${ny}`);
        queue.push([nx, ny]);
      });
    }
    return seen;
  };

  const line = flood([[sx, sy]], (x, y) => within(x, y, 0) && at(x, y) === 'a');
  const softEdge = (x, y) =>
    (at(x, y) === 'b' || at(x, y) === 'g') && around(x, y).some(([nx, ny]) => line.has(`${nx},${ny}`));
  const solid = (x, y) => line.has(`${x},${y}`) || softEdge(x, y);
  // everything reachable from around the box without crossing the line is outside
  const border = [];
  for (let x = x0 - 1; x <= x1 + 1; x += 1) border.push([x, y0 - 1], [x, y1 + 1]);
  for (let y = y0 - 1; y <= y1 + 1; y += 1) border.push([x0 - 1, y], [x1 + 1, y]);
  const outside = flood(border, (x, y) => within(x, y, 1) && !solid(x, y));

  const cells = new Set();
  for (let y = y0; y <= y1; y += 1) {
    for (let x = x0; x <= x1; x += 1) {
      if (!outside.has(`${x},${y}`)) cells.add(`${x},${y}`);
    }
  }
  return cells;
}

const leftEyeCells = feature([25, 42], [17, 34, 32, 50]);
const rightEyeCells = feature([54, 43], [46, 65, 34, 52]);
const mouthCells = feature([40, 47], [29, 52, 40, 60]);

const only = (cells) => part((c, x, y) => cells.has(`${x},${y}`));
export const eyeOpen = only(leftEyeCells);
export const eyeWink = only(rightEyeCells);
export const mouthOpen = only(mouthCells);

// The one-cell rim of each flipper cut. The body keeps its light cells there, so no
// hairline shows between the layers when the seal tilts.
const isFlipperRim = (x, y) =>
  (isLeftFlipper(x, y) && (y === 57 || x === 31)) || (isRightFlipper(x, y) && (y === 57 || x === 56 || x === 89));

// The mascot without its moving parts.
export const body = sprite(
  seal.palette,
  mapCells(seal.rows, (c, x, y) => {
    const cut = isLeftFlipper(x, y) || isRightFlipper(x, y);
    if ((x >= 93 && y <= 44) || isHelmet(x, y) || (cut && (c === 'a' || !isFlipperRim(x, y)))) return '.';
    const key = `${x},${y}`;
    return leftEyeCells.has(key) || rightEyeCells.has(key) || mouthCells.has(key) ? 'f' : c;
  }),
);

// ---- what only shows once a part moves away ----

const OUTLINE = 3.6;

// The round top of the head, hidden under the helmet while it is worn.
const DOME = [[14, 34], [15, 30], [19, 24], [25, 19], [34, 14], [45, 12], [56, 14], [65, 19], [72, 26], [78, 34], [83, 43]];

const curve = DOME.slice(1).flatMap(([x1, y1], i) => {
  const [x0, y0] = DOME[i];
  return Array.from({ length: 24 }, (_, step) => [x0 + ((x1 - x0) * step) / 24, y0 + ((y1 - y0) * step) / 24]);
});

function domeAt(x) {
  const next = DOME.findIndex(([px]) => px >= x);
  if (next <= 0) return next === 0 ? DOME[0][1] : DOME[DOME.length - 1][1];
  const [x0, y0] = DOME[next - 1];
  const [x1, y1] = DOME[next];
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
}

export const crown = sprite(
  seal.palette,
  mapCells(seal.rows, (c, x, y) => {
    if (x < 14 || x > 83) return '.';
    const underBrim = y <= brimAt(x) + 5;
    if (!underBrim || y < domeAt(x)) return '.';
    if (curve.some(([px, py]) => Math.hypot(x - px, y - py) <= OUTLINE)) return 'a';
    if (isHelmet(x, y)) return x > 70 ? 'g' : 'f';
    // drop the helmet's shadow line so the forehead reads as one round head
    return x > 20 && x < 70 ? 'f' : '.';
  }),
);

const bellyShade = (y) => {
  if (y >= 73) return 'b';
  return y >= 68 ? 'g' : 'f';
};

export const bellyLeft = sprite(
  seal.palette,
  mapCells(seal.rows, (c, x, y) => {
    if (!isLeftFlipper(x, y) || y > 80) return '.';
    // a quarter circle for the chest, then a flat bottom
    const reach = x < 30 ? Math.hypot(x - 30, y - 57) : y - 57;
    if (reach > 23) return '.';
    return reach > 23 - OUTLINE ? 'a' : bellyShade(y);
  }),
);

export const bellyRight = sprite(
  seal.palette,
  mapCells(seal.rows, (c, x, y) => {
    // a little wider than the paw: its left outline reaches past the cut and would stay as a line
    const seam = x >= 50 && x < 56 && y >= 62;
    if (!(isRightFlipper(x, y) || seam) || y > 80) return '.';
    return y > 80 - OUTLINE ? 'a' : bellyShade(y);
  }),
);

// A raised paw: round at the tip, open at the base so it joins the body.
const PAW_W = 21;
const PAW_H = 30;
const inPaw = (x, y) => {
  if (y < 0 || y >= PAW_H) return false;
  const half = y <= 11 ? 10.5 * Math.sqrt(Math.max(0, 1 - ((11 - y) / 11.5) ** 2)) : 10.5 - ((y - 11) / PAW_H) * 7;
  return Math.abs(x - 10) <= half;
};

export const paw = sprite(
  seal.palette,
  Array.from({ length: PAW_H }, (_, y) =>
    Array.from({ length: PAW_W }, (_, x) => {
      if (!inPaw(x, y)) return '.';
      const edge = [[3, 0], [-3, 0], [0, -3], [2, -2], [-2, -2]].some(([dx, dy]) => !inPaw(x + dx, y + dy));
      if (edge && y < PAW_H - 6) return 'a';
      if ((x === 7 || x === 8 || x === 13 || x === 14) && y >= 3 && y <= 8) return 'a';
      return x > 14 && y > 8 ? 'g' : 'f';
    }).join(''),
  ),
);
