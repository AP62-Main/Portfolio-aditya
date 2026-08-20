import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects, projectCategories } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectSection() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filtered =
    activeFilter === 'ALL'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.header
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header__meta">
            <span className="section-header__number">03</span>
            <span className="section-header__divider">//</span>
            <span className="section-header__label">PROJECT ARCHIVE</span>
          </div>
          <h2 className="section-header__title">
            THINGS
            <br />
            <span className="text-red">I&apos;VE BUILT.</span>
          </h2>
        </motion.header>

        <div className="projects__filters">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeFilter === cat ? 'filter-btn--active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
