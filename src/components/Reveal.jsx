import { motion } from 'framer-motion';

/** Lifts content into place as it scrolls in. It is never hidden, only offset. */
const Reveal = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ y: 28 }}
    whileInView={{ y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export default Reveal;
