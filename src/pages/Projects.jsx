import { useState } from 'react';
import { projects } from '../data/content';
import Mascot from '../components/Mascot';
import ProjectCard from '../components/ProjectCard';
import ProjectDialog from '../components/ProjectDialog';
import Reveal from '../components/Reveal';
import styles from './Projects.module.css';

const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <header className="pageHead">
        <div>
          <h1>Featured Projects</h1>
          <p className="lead">A selection of my recent work in web and mobile development.</p>
        </div>
        <div className={styles.buddy}>
          <Mascot pose="game" interactive />
        </div>
      </header>

      <div className={styles.grid}>
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 0.08}>
            <ProjectCard project={project} onOpen={() => setSelected(i)} />
          </Reveal>
        ))}
      </div>

      <ProjectDialog projects={projects} index={selected} onChange={setSelected} onClose={() => setSelected(null)} />
    </>
  );
};

export default Projects;
