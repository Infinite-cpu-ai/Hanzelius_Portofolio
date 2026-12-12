import { Mail, Phone } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import PixelArt from '../brand/PixelArt';
import { wordmark } from '../brand/art';
import { waveTile } from '../brand/scenery';
import { contact } from '../data/content';
import Mascot from './Mascot';
import styles from './Footer.module.css';

const LINKS = [
  ['Email', `mailto:${contact.email}`, Mail],
  ['WhatsApp', contact.whatsapp, Phone],
  ['GitHub', contact.github, Github],
  ['LinkedIn', contact.linkedin, Linkedin],
];

const waves = {
  back: waveTile('#8590d3', '#dee4fa'),
  middle: waveTile('#4c55a8', '#8590d3'),
  front: waveTile('#1c2059', '#4c55a8'),
};

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.sea} aria-hidden="true">
      <div className={`${styles.wave} ${styles.back}`} style={{ backgroundImage: waves.back }} />
      <div className={`${styles.wave} ${styles.middle}`} style={{ backgroundImage: waves.middle }} />
      <div className={styles.swimmer}>
        <Mascot pose="swim" />
      </div>
      <div className={`${styles.wave} ${styles.front}`} style={{ backgroundImage: waves.front }} />
    </div>
    <div className={styles.deep}>
      <PixelArt art={wordmark} title="Sealius" className={styles.wordmark} />
      <p className={styles.who}>Hanzelius · Informatics Student · Full-Stack Developer</p>
      <ul className={styles.links}>
        {LINKS.map(([label, href, Icon]) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
            >
              <Icon size={22} />
            </a>
          </li>
        ))}
      </ul>
      <p className={styles.copy}>&copy; {new Date().getFullYear()} Hanzelius. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
