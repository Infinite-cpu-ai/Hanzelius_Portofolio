// Cuts the mascot's pixel grid into movable parts. Coordinates are grid cells.
import { seal } from './art';
import { mapCells, sprite } from './pixels';

const inside = (x, y, [x0, x1, y0, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1;

const EYE_LEFT = [20, 31, 35, 47];
const EYE_RIGHT = [50, 62, 37, 49];
const MOUTH = [33, 48, 43, 56];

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
const isLeftFlipper = (x, y) => x <= 31 && y >= 58;
const isRightFlipper = (x, y) => x >= 56 && x <= 89 && y >= 58;

const part = (keep) => sprite(seal.palette, mapCells(seal.rows, (c, x, y) => (keep(c, x, y) ? c : '.')));

export const helmet = part((c, x, y) => isHelmet(x, y));
export const tail = part((c, x, y) => x >= 93 && y <= 50);
export const flipperLeft = part((c, x, y) => isLeftFlipper(x, y));
export const flipperRight = part((c, x, y) => isRightFlipper(x, y));

const faceOnly = (box) => part((c, x, y) => inside(x, y, box) && c !== 'f' && c !== 'c' && c !== 'g' && !isHelmet(x, y));
export const eyeOpen = faceOnly(EYE_LEFT);
export const eyeWink = faceOnly(EYE_RIGHT);
export const mouthOpen = faceOnly(MOUTH);

// Everything else, with the holes left by moving parts painted back in.
export const body = sprite(
  seal.palette,
  mapCells(seal.rows, (c, x, y) => {
    if (x >= 93 && y <= 44) return '.';
    // Keep the brim outline as the top of the head, so a lifted helmet leaves no gap.
    if (isHelmet(x, y)) return c === 'a' && y > brimAt(x) - 4 ? 'a' : '.';
    if (isLeftFlipper(x, y) || isRightFlipper(x, y)) {
      if (x < 8 || x > 89 || y > 79) return '.';
      if (y >= 76 || x <= 10) return 'a';
      return y >= 68 ? 'b' : 'f';
    }
    const onFace = inside(x, y, EYE_LEFT) || inside(x, y, EYE_RIGHT) || inside(x, y, MOUTH);
    return onFace && c !== 'c' && c !== '.' ? 'f' : c;
  }),
);
