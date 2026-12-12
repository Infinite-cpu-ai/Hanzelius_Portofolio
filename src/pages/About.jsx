import PixelArt from '../brand/PixelArt';
import { flag } from '../brand/sprites';
import { education, profile, skills } from '../data/content';
import Mascot from '../components/Mascot';
import Reveal from '../components/Reveal';
import styles from './About.module.css';

const About = () => (
  <>
    <header className="pageHead">
      <div>
        <h1>About Me</h1>
        <p className="lead">{profile.intro}</p>
      </div>
      <div className={styles.buddy}>
        <Mascot pose="read" interactive />
      </div>
    </header>

    <section aria-labelledby="education">
      <h2 id="education" className="ribbon">
        Education
      </h2>
      <ol className={styles.path}>
        {education.map((step) => (
          <li key={step.school}>
            <PixelArt art={flag} className={styles.flag} />
            <Reveal>
              <article className={`panel ${styles.stop}`}>
                <h3>{step.school}</h3>
                <p className={styles.date}>{step.date}</p>
                <p className={styles.major}>{step.major}</p>
                <ul>
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>

    <section aria-labelledby="skills" className={styles.skills}>
      <h2 id="skills" className="ribbon">
        Technical Skills
      </h2>
      <Reveal className={`panel ${styles.bag}`}>
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className={styles.row}>
            <h3>{category}</h3>
            <ul className={styles.slots}>
              {items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  </>
);

export default About;
