import { motion } from 'framer-motion';

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card system-panel"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.55 }}
    >
      <div className="project-card__header">
        <span className="project-card__number">FILE // {project.id}</span>
        <span className="project-card__category">{project.category}</span>
      </div>

      <h3 className="project-card__name">{project.name}</h3>
      <p className="project-card__desc">{project.description}</p>

      <div className="project-card__features">
        <span className="project-card__features-label">FEATURES</span>
        <ul>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="project-card__stack">
        {project.stack.map((tech) => (
          <span key={tech} className="skill-tag skill-tag--sm">
            {tech}
          </span>
        ))}
      </div>

      <div className="project-card__actions">
        {project.github && (
          <a
            href={project.github}
            className="btn btn--sm btn--outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            className="btn btn--sm btn--primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            LIVE DEMO
          </a>
        )}
      </div>

      <div className="project-card__access">
        <span>ACCESS PROJECT →</span>
      </div>

      <span className="system-panel__corner" aria-hidden="true" />
    </motion.article>
  );
}
