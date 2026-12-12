// Helpers that turn a pixel grid ({ rows, palette }) into SVG path data.
// Letters index the palette: 'a' is palette[0], 'b' is palette[1] ... and '.' is empty.

export function toPaths(rows, palette) {
  const paths = new Map();
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const letter = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === letter) end += 1;
      if (letter !== '.') {
        const fill = palette[letter.charCodeAt(0) - 97];
        paths.set(fill, `${paths.get(fill) || ''}M${x} ${y}h${end - x}v1h-${end - x}z`);
      }
      x = end;
    }
  });
  return [...paths];
}

/** New rows where each cell is whatever `pick(letter, x, y)` returns. */
export function mapCells(rows, pick) {
  return rows.map((row, y) => Array.from(row, (letter, x) => pick(letter, x, y)).join(''));
}

export function sprite(palette, rows) {
  return { w: Math.max(...rows.map((r) => r.length)), h: rows.length, palette, rows };
}
