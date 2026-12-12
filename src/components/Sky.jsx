import PixelArt from '../brand/PixelArt';
import { cloud } from '../brand/scenery';
import styles from './Sky.module.css';

const big = cloud(64, 24);
const mid = cloud(48, 18);
const small = cloud(32, 12);

// [art, top px, width px, seconds to cross, head start in seconds]
const CLOUDS = [
  [mid, 110, 190, 90, 20],
  [small, 250, 110, 70, 55],
  [big, 340, 300, 130, 95],
  [small, 90, 90, 80, 8],
  [mid, 430, 150, 110, 45],
];

/** Drifting clouds behind the top of every page. */
export const Sky = () => (
  <div className={styles.sky} aria-hidden="true">
    {CLOUDS.map(([art, top, width, duration, start], i) => (
      <PixelArt
        key={i}
        art={art}
        className={styles.cloud}
        style={{ top, width, animationDuration: `${duration}s`, animationDelay: `-${start}s`, '--rest': `${8 + i * 21}%` }}
      />
    ))}
  </div>
);

/** The floating islands from the deck, sitting in the lower corners. */
export const Islands = () => (
  <div className={styles.islands} aria-hidden="true">
    <img className={styles.islandLeft} src="/brand/island-left.png" alt="" width="262" height="330" />
    <img className={styles.islandRight} src="/brand/island-right.png" alt="" width="580" height="630" />
  </div>
);

/** A bank of cloud that sweeps off the screen whenever it mounts (once per page change). */
export const CloudWipe = () => (
  <div className={styles.wipe} aria-hidden="true">
    {Array.from({ length: 7 }, (_, i) => (
      <PixelArt key={i} art={big} className={styles.puff} style={{ top: `${i * 16 - 6}%` }} />
    ))}
  </div>
);
