import { useState } from 'react';
import { Link } from 'react-router-dom';
import PixelArt from '../brand/PixelArt';
import { helmet, pad } from '../brand/art';
import { island } from '../brand/scenery';
import { goldCup } from '../brand/sprites';
import { profile, projects } from '../data/content';
import Mascot from '../components/Mascot';
import styles from './Home.module.css';

const ground = island(78, 30, 5);
const strip = island(200, 22, 11);

const STATS = [
  [pad, `${projects.length - 1}+`, 'Major Projects'],
  [helmet, 'Full-Stack', 'Web & Mobile'],
  [goldCup, 'National', 'Award Winner'],
];

const Home = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.text}>
          <h1 aria-label={`Hi, I'm ${profile.name}`}>
            <span aria-hidden="true">Hi, I'm</span>
            <span aria-hidden="true" className={styles.name}>
              {Array.from(profile.name, (letter, i) => (
                <span key={i} style={{ '--i': i }}>
                  {letter}
                </span>
              ))}
            </span>
          </h1>
          <p className={styles.role}>{profile.role}</p>
          <p className="lead">{profile.tagline}</p>
          <div className={styles.actions}>
            <Link to="/projects" className="button">
              View My Work
            </Link>
            <Link to="/contact" className="button light">
              Get in Touch
            </Link>
          </div>
        </div>

        <div className={styles.stage}>
          <button
            type="button"
            className={`panel ${styles.photo} ${flipped ? styles.flipped : ''}`}
            onClick={() => setFlipped((value) => !value)}
            aria-pressed={flipped}
            aria-label="Flip the profile photo"
            data-lock
          >
            <span className={styles.card}>
              <img src="/assets/profile/Profile Hanzelius.png" alt="Hanzelius" />
              <img src="/assets/profile/Profile Hanzelius Flipped.png" alt="" aria-hidden="true" />
            </span>
            <span className={styles.plate}>{profile.badge}</span>
          </button>
          <PixelArt art={ground} className={styles.ground} />
          <div className={styles.buddy}>
            <Mascot pose="idle" interactive />
          </div>
        </div>
      </section>

      <section className={styles.inventory} aria-label="At a glance">
        <ul>
          {STATS.map(([art, value, label]) => (
            <li key={label} className="panel">
              <PixelArt art={art} className={styles.icon} />
              <strong>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <PixelArt art={strip} className={styles.strip} preserveAspectRatio="none" />
      </section>
    </div>
  );
};

export default Home;
