import { ExternalLink } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import styles from './ProjectCard.module.css';

export const ProjectLinks = ({ title, github, link }) => (
  <div className={styles.links}>
    {github && (
      <a href={github} target="_blank" rel="noreferrer" aria-label={`${title} on GitHub`} title="GitHub">
        <Github size={20} />
      </a>
    )}
    {link && (
      <a href={link} target="_blank" rel="noreferrer" aria-label={`Open ${title} live`} title="Live site">
        <ExternalLink size={20} />
      </a>
    )}
  </div>
);

const ProjectCard = ({ project, onOpen }) => (
  <article className={`panel ${styles.card}`} data-lock>
    <div className={styles.screen}>
      <img src={project.image} alt="" loading="lazy" />
    </div>
    <div className={styles.body}>
      <div className={styles.top}>
        <h2>
          {/* stretched over the whole card */}
          <button type="button" className={styles.open} onClick={onOpen} aria-haspopup="dialog" data-stretch>
            {project.title}
          </button>
        </h2>
        <ProjectLinks {...project} />
      </div>
      <p className={styles.date}>{project.date}</p>
      <p className={styles.role}>{project.role}</p>
      <ul className="chips">
        {project.tags.map((tag) => (
          <li key={tag} className="chip">
            {tag}
          </li>
        ))}
      </ul>
    </div>
  </article>
);

export default ProjectCard;
