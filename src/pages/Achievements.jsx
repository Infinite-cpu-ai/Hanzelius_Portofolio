import PixelArt from '../brand/PixelArt';
import { goldCup, silverCup } from '../brand/sprites';
import { awards, organisations } from '../data/content';
import Certificate from '../components/Certificate';
import Mascot from '../components/Mascot';
import Reveal from '../components/Reveal';
import styles from './Achievements.module.css';

const Achievements = () => (
  <>
    <header className="pageHead">
      <div>
        <h1>Achievements &amp; Experience</h1>
        <p className="lead">Awards, competitions, and organizational leadership roles.</p>
      </div>
      <div className={styles.buddy}>
        <Mascot pose="cheer" interactive />
      </div>
    </header>

    <section aria-labelledby="awards">
      <h2 id="awards" className="ribbon">
        Awards &amp; Achievements
      </h2>
      <ul className={styles.shelf}>
        {awards.map((award, i) => (
          <li key={award.title}>
            <div className={styles.stand}>
              <Certificate title={award.title} image={award.certificate} place={award.place} />
              <div className={styles.cup}>
                <PixelArt
                  art={award.place === 1 ? goldCup : silverCup}
                  className={award.place === 1 ? styles.gold : styles.silver}
                />
              </div>
            </div>
            <Reveal delay={i * 0.08} className={styles.plaque}>
              <h3>{award.title}</h3>
              <p className={styles.date}>{award.date}</p>
              <p>{award.description}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="organisations" className={styles.orgs}>
      <h2 id="organisations" className="ribbon">
        Organizational Experience
      </h2>
      {organisations.map((org) => (
        <Reveal key={org.title}>
          <article className={`panel ${styles.org}`}>
            <div>
              <h3>{org.title}</h3>
              <p className={styles.role}>{org.role}</p>
              <p className={styles.date}>{org.date}</p>
            </div>
            <ul>
              {org.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        </Reveal>
      ))}
    </section>
  </>
);

export default Achievements;
