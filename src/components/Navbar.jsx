import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import PixelArt from '../brand/PixelArt';
import { avatar } from '../brand/art';
import styles from './Navbar.module.css';

const PAGES = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/achievements', 'Achievements'],
  ['/contact', 'Contact'],
];

const Navbar = () => {
  const { pathname } = useLocation();
  // Remember which page the menu was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;

  return (
    <header className={styles.navbar}>
      <nav className={`panel ${styles.bar}`} aria-label="Main">
        <NavLink to="/" className={styles.logo}>
          <PixelArt art={avatar} className={styles.avatar} />
          <span>Hanzelius</span>
        </NavLink>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <ul id="site-menu" className={`${styles.links} ${open ? styles.open : ''}`}>
          {PAGES.map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} onClick={() => setOpenOn(null)}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
