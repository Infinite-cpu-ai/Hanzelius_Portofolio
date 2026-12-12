import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './Floaty.module.css';

/** Something bobbing on the water that can be pushed around inside `bounds`. */
const Floaty = ({ bounds, tilt, rest = 0, time, delay, className = '', children }) => {
  const press = useRef(null);
  const still = useReducedMotion();

  // A push that ends on a link must not also open it. Keyboard clicks have no detail.
  const swallowDrag = (event) => {
    const from = press.current;
    if (event.detail && from && Math.hypot(event.clientX - from.x, event.clientY - from.y) > 6) {
      event.preventDefault();
    }
  };

  return (
    <motion.div
      className={`${styles.float} ${className}`}
      style={{ top: rest }}
      drag
      dragConstraints={bounds}
      dragElastic={0.15}
      dragMomentum={!still}
      dragTransition={{ power: 0.3, timeConstant: 350 }}
      whileDrag={{ scale: 1.08, cursor: 'grabbing', zIndex: 3 }}
      onPointerDownCapture={(event) => {
        press.current = { x: event.clientX, y: event.clientY };
      }}
      onClickCapture={swallowDrag}
    >
      <span className={styles.ripple} aria-hidden="true" />
      <div className={styles.bob} style={{ '--tilt': `${tilt}deg`, '--time': `${time}s`, '--delay': `${delay}s` }}>
        {children}
      </div>
    </motion.div>
  );
};

export default Floaty;
