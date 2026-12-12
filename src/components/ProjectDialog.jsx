import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectLinks } from './ProjectCard';
import styles from './ProjectDialog.module.css';

/** Native modal dialog: focus is trapped, Esc closes, focus returns to the card. */
const ProjectDialog = ({ projects, index, onChange, onClose }) => {
  const ref = useRef(null);
  const open = index !== null;
  const project = open ? projects[index] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    ref.current.scrollTop = 0;
  }, [index]);

  const step = (by) => {
    const next = index + by;
    if (next >= 0 && next < projects.length) onChange(next);
  };

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="project-title"
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current.close()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
    >
      {project && (
        <div className={styles.inner}>
          <div className={styles.bar}>
            <button type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous project">
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={index === projects.length - 1}
              aria-label="Next project"
            >
              <ChevronRight />
            </button>
            <button type="button" className={styles.close} onClick={() => ref.current.close()} aria-label="Close">
              <X />
            </button>
          </div>
          <img src={project.image} alt={`Screenshot of ${project.title}`} className={styles.shot} />
          <div className={styles.top}>
            <h2 id="project-title">{project.title}</h2>
            <ProjectLinks {...project} />
          </div>
          <p className={styles.meta}>
            {project.role} · {project.date}
          </p>
          <p>{project.description}</p>
          <ul className={styles.features}>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <ul className="chips">
            {project.tags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
};

export default ProjectDialog;
