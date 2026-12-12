import { useRef } from 'react';
import { Mail, Phone } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { waveTile } from '../brand/scenery';
import { contact } from '../data/content';
import Floaty from './Floaty';
import Mascot from './Mascot';
import styles from './Footer.module.css';

// label, address, icon, then how each one sits in the water
const LINKS = [
  ['Email', `mailto:${contact.email}`, Mail, { tilt: -9, rest: -4, time: 2.7, delay: -0.4 }],
  ['WhatsApp', contact.whatsapp, Phone, { tilt: 7, rest: 9, time: 3.3, delay: -2.1 }],
  ['GitHub', contact.github, Github, { tilt: -5, rest: 2, time: 2.4, delay: -1.3 }],
  ['LinkedIn', contact.linkedin, Linkedin, { tilt: 10, rest: 11, time: 3, delay: -0.9 }],
];

// widths must match the roll distances in Footer.module.css
const waves = {
  back: waveTile('#8590d3', '#c9d3f7', 320),
  middle: waveTile('#4c55a8', '#8590d3', 240),
  front: waveTile('#1c2059', '#4c55a8', 180),
};

const Footer = () => {
  const water = useRef(null);

  return (
    <footer className={styles.footer}>
      {/* how far the floating things can be pushed */}
      <div ref={water} className={styles.water} aria-hidden="true" />
      <div className={styles.sea} aria-hidden="true">
        <div className={`${styles.wave} ${styles.back}`} style={{ backgroundImage: waves.back }} />
        <div className={`${styles.wave} ${styles.middle}`} style={{ backgroundImage: waves.middle }} />
        <div className={styles.swimmer}>
          <Mascot pose="swim" />
        </div>
        <div className={`${styles.wave} ${styles.front}`} style={{ backgroundImage: waves.front }} />
      </div>
      <div className={styles.deep}>
        <Floaty bounds={water} tilt={-4} time={4.2} delay={-1} className={styles.wordmark}>
          <img src="/brand/sealius-logo.png" alt="Sealius" width="660" height="342" draggable="false" />
        </Floaty>
        <div className={styles.info}>
          <p className={styles.name}>Hanzelius</p>
          <p className={styles.who}>Informatics Student · Full-Stack Developer</p>
          <ul className={styles.links}>
            {LINKS.map(([label, href, Icon, float]) => (
              <li key={label}>
                <Floaty bounds={water} {...float}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    draggable="false"
                    data-nolock
                  >
                    <Icon size={22} />
                  </a>
                </Floaty>
              </li>
            ))}
          </ul>
          <p className={styles.copy}>&copy; {new Date().getFullYear()} Hanzelius. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
