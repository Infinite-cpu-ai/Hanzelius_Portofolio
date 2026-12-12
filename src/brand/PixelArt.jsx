import { memo } from 'react';
import { toPaths } from './pixels';

/** The paths only, for composing several sprites inside one <svg>. */
export const PixelLayer = memo(function PixelLayer({ art, x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {toPaths(art.rows, art.palette).map(([fill, d]) => (
        <path key={fill} fill={fill} d={d} />
      ))}
    </g>
  );
});

export default function PixelArt({ art, title, className, ...rest }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${art.w} ${art.h}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      <PixelLayer art={art} />
    </svg>
  );
}
