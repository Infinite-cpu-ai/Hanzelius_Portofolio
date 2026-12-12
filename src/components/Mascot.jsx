import { useEffect, useRef, useState } from 'react';
import { PixelLayer } from '../brand/PixelArt';
import { pad } from '../brand/art';
import * as parts from '../brand/mascot';
import { bang, book, envelope, eyeGlad, eyeShut, mouthOh, mouthSmall, spark, zed } from '../brand/sprites';
import { useDrowsiness, useFidgets } from './useMascotMood';
import styles from './Mascot.module.css';

// eyes: [left, right] | mouth | what it holds | what floats around it
// raise: which paws go up | bare: the helmet leaves the head
const MOODS = {
  idle: { eyes: ['open', 'wink'], mouth: 'open' },
  wave: { eyes: ['glad', 'glad'], mouth: 'open', raise: 'left' },
  sleep: { eyes: ['shut', 'shut'], mouth: 'small', fx: 'zzz', bare: true },
  surprised: { eyes: ['open', 'open'], mouth: 'oh', fx: 'bang', bare: true },
  cheer: { eyes: ['glad', 'glad'], mouth: 'open', fx: 'sparks', raise: 'both' },
  proud: { eyes: ['glad', 'glad'], mouth: 'open', fx: 'sparks', raise: 'left', bare: true },
  mail: { eyes: ['open', 'wink'], mouth: 'open', prop: 'mail' },
  game: { eyes: ['open', 'open'], mouth: 'small', prop: 'game' },
  read: { eyes: ['open', 'open'], mouth: 'small', prop: 'book' },
  swim: { eyes: ['open', 'wink'], mouth: 'open', paddling: true },
};

const TRICKS = ['jump', 'roll', 'surprised'];

const Eye = ({ kind, side }) => {
  const right = side === 'right';
  if (kind === 'wink') return <PixelLayer art={parts.eyeWink} />;
  if (kind === 'open') return <PixelLayer art={parts.eyeOpen} x={right ? 30 : 0} y={right ? 1 : 0} />;
  return <PixelLayer art={kind === 'shut' ? eyeShut : eyeGlad} x={right ? 50 : 20} y={right ? 42 : 40} />;
};

const Mouth = ({ kind }) => {
  if (kind === 'oh') return <PixelLayer art={mouthOh} x={37} y={47} />;
  if (kind === 'small') return <PixelLayer art={mouthSmall} x={38} y={49} />;
  return <PixelLayer art={parts.mouthOpen} />;
};

/** Sealius. `pose` picks the mood; `interactive` lets people poke it. */
const Mascot = ({ pose = 'idle', interactive = false, className = '' }) => {
  const rootRef = useRef(null);
  const faceRef = useRef(null);
  const trickCount = useRef(0);
  const trickTimer = useRef(0);
  const [trick, setTrick] = useState(null);
  const drowsy = useDrowsiness(pose === 'idle' || pose === 'wave');
  const { blink, waving } = useFidgets(pose);

  useEffect(() => () => clearTimeout(trickTimer.current), []);

  // Eyes and mouth lean toward the pointer.
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    let frame = 0;
    const look = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = rootRef.current?.getBoundingClientRect();
        if (!box || !faceRef.current) return;
        const lean = (delta) => Math.max(-2, Math.min(2, Math.round(delta / 110)));
        const dx = lean(event.clientX - (box.left + box.width * 0.35));
        const dy = lean(event.clientY - (box.top + box.height * 0.6));
        faceRef.current.setAttribute('transform', `translate(${dx} ${dy})`);
      });
    };
    window.addEventListener('pointermove', look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', look);
    };
  }, []);

  let mood = pose;
  if (waving) mood = 'wave';
  if (drowsy === 'asleep') mood = 'sleep';
  if (drowsy === 'waking' || trick === 'surprised') mood = 'surprised';
  if (trick === 'jump' || trick === 'roll') mood = 'cheer';

  const look = MOODS[mood] ?? MOODS.idle;
  const eyes = blink && look.eyes.includes('open') ? ['shut', 'shut'] : look.eyes;
  const leftUp = look.raise === 'left' || look.raise === 'both';
  const rightUp = look.raise === 'both';

  const poke = (event) => {
    const next = TRICKS[trickCount.current % TRICKS.length];
    trickCount.current += 1;
    clearTimeout(trickTimer.current);
    setTrick(next);
    trickTimer.current = setTimeout(() => setTrick(null), 1000);
    const box = rootRef.current.getBoundingClientRect();
    // Keyboard clicks have no pointer position, so burst from the middle instead.
    const detail = event.detail
      ? { x: event.clientX, y: event.clientY }
      : { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    window.dispatchEvent(new CustomEvent('fx:burst', { detail }));
  };

  const Root = interactive ? 'button' : 'div';

  return (
    <Root
      ref={rootRef}
      className={`${styles.root} ${styles[mood] ?? ''} ${trick ? styles[trick] ?? '' : ''} ${className}`}
      {...(interactive
        ? { type: 'button', 'data-nolock': true, onClick: poke, 'aria-label': 'Sealius the seal. Tap for a trick' }
        : { 'aria-hidden': true })}
    >
      <svg viewBox="-14 -34 168 128" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
        <g className={styles.seal}>
          <g className={styles.tail}>
            <PixelLayer art={parts.tail} />
          </g>
          <PixelLayer art={parts.body} />
          {(leftUp || look.paddling) && <PixelLayer art={parts.bellyLeft} />}
          {rightUp && <PixelLayer art={parts.bellyRight} />}
          {look.bare && <PixelLayer art={parts.crown} />}
          <g ref={faceRef}>
            <g className={styles.face}>
              <Eye kind={eyes[0]} side="left" />
              <Eye kind={eyes[1]} side="right" />
              <Mouth kind={look.mouth} />
            </g>
          </g>
          <g className={styles.helmet}>
            <PixelLayer art={parts.helmet} />
          </g>
          {leftUp ? (
            <g className={styles.pawLeft}>
              <PixelLayer art={parts.paw} x={8} y={36} />
            </g>
          ) : (
            <g className={styles.flipperLeft}>
              <PixelLayer art={parts.flipperLeft} />
            </g>
          )}
          {rightUp ? (
            <g className={styles.pawRight}>
              <PixelLayer art={parts.paw} x={74} y={38} />
            </g>
          ) : (
            <g className={styles.flipperRight}>
              <PixelLayer art={parts.flipperRight} />
            </g>
          )}
          {look.prop === 'mail' && (
            <g className={styles.prop}>
              <PixelLayer art={envelope} x={23} y={60} scale={1.35} />
            </g>
          )}
          {look.prop === 'game' && (
            <g className={styles.prop}>
              <PixelLayer art={pad} x={20} y={60} scale={1.2} />
            </g>
          )}
          {look.prop === 'book' && (
            <g className={styles.prop}>
              <PixelLayer art={book} x={18} y={62} scale={1.5} />
            </g>
          )}
        </g>
        {look.fx === 'zzz' && (
          <g>
            {[0, 1, 2].map((i) => (
              <g key={i} className={styles.zed} style={{ animationDelay: `${i * 0.7}s` }}>
                <PixelLayer art={zed} x={96 + i * 14} y={6 - i * 14} scale={1 + i * 0.35} />
              </g>
            ))}
          </g>
        )}
        {look.fx === 'bang' && (
          <g className={styles.bang}>
            <PixelLayer art={bang} x={104} y={-6} scale={2.4} />
          </g>
        )}
        {look.fx === 'sparks' && (
          <g>
            {[[-10, 8], [112, -14], [128, 58], [4, -24]].map(([x, y], i) => (
              <g key={i} className={styles.sparkle} style={{ animationDelay: `${i * 0.18}s` }}>
                <PixelLayer art={spark} x={x} y={y} scale={2} />
              </g>
            ))}
          </g>
        )}
      </svg>
    </Root>
  );
};

export default Mascot;
