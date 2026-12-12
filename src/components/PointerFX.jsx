import { useEffect, useRef, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './PointerFX.module.css';

// Mouse or trackpad, and motion allowed. Touch screens get none of this.
const QUERY = '(pointer: fine) and (prefers-reduced-motion: no-preference)';

const subscribe = (onChange) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

const PIXEL = 4;
const BUBBLE = ['.##.', '#o.#', '#..#', '.##.'];
const STAR = ['..#..', '.###.', '#####', '.###.', '..#..'];
const STAR_COLORS = ['#f7bf43', '#f78b24', '#8590d3', '#1c2059'];

function stamp(ctx, shape, x, y, size, color) {
  shape.forEach((row, j) => {
    for (let i = 0; i < row.length; i += 1) {
      if (row[i] === '.') continue;
      ctx.fillStyle = row[i] === 'o' ? '#fefefe' : color;
      ctx.fillRect(Math.round(x + (i - row.length / 2) * size), Math.round(y + (j - shape.length / 2) * size), size, size);
    }
  });
}

/** Bubble trail, star bursts on click, and four corner brackets that lock onto whatever is clickable. */
const Effects = () => {
  const canvasRef = useRef(null);
  const lockRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const lock = lockRef.current;
    let particles = [];
    let frame = 0;
    let last = null;
    let target = null;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    // Runs only while something is still on screen.
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => p.life > 0);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.life -= 1;
        ctx.globalAlpha = Math.min(1, p.life / 14);
        stamp(ctx, p.shape, Math.round(p.x / 2) * 2, Math.round(p.y / 2) * 2, p.size, p.color);
      });
      ctx.globalAlpha = 1;
      frame = particles.length ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const place = () => {
      if (!target?.isConnected) {
        lock.dataset.on = 'false';
        return;
      }
      const box = target.getBoundingClientRect();
      lock.style.transform = `translate(${box.left - 10}px, ${box.top - 10}px)`;
      lock.style.width = `${box.width + 20}px`;
      lock.style.height = `${box.height + 20}px`;
      lock.dataset.on = 'true';
    };

    const move = (event) => {
      const { clientX: x, clientY: y } = event;
      if (last && Math.hypot(x - last.x, y - last.y) < 34) return;
      last = { x, y };
      particles.push({
        x: x + 14 + Math.random() * 6,
        y: y + 22,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.5 - Math.random() * 0.4,
        gravity: 0,
        life: 34,
        shape: BUBBLE,
        size: Math.random() > 0.6 ? 3 : 2,
        color: '#5f6cc0',
      });
      run();
    };

    const burst = (x, y) => {
      for (let i = 0; i < 10; i += 1) {
        const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
        const speed = 2.5 + Math.random() * 2.5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1,
          gravity: 0.16,
          life: 34,
          shape: STAR,
          size: i % 3 === 0 ? PIXEL : 2,
          color: STAR_COLORS[i % STAR_COLORS.length],
        });
      }
      run();
    };

    const down = (event) => burst(event.clientX, event.clientY);
    const custom = (event) => burst(event.detail.x, event.detail.y);

    const over = (event) => {
      // The mascot is clickable too, but a square frame around a round seal looks wrong.
      const control = event.target.closest?.('a:not([data-nolock]), button:not([data-nolock])');
      const card = event.target.closest?.('[data-lock]');
      // A card's full-size button locks the whole card, not just its title.
      target = control && !control.hasAttribute('data-stretch') ? control : card;
      place();
    };
    const leave = () => {
      target = null;
      place();
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('fx:burst', custom);
    window.addEventListener('scroll', place, { passive: true, capture: true });
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('fx:burst', custom);
      window.removeEventListener('scroll', place, { capture: true });
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  // The locked element is gone after a page change.
  useEffect(() => {
    lockRef.current.dataset.on = 'false';
  }, [pathname]);

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div ref={lockRef} className={styles.lock} data-on="false" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </>
  );
};

const PointerFX = () => {
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  return enabled ? <Effects /> : null;
};

export default PointerFX;
