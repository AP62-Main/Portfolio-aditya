import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export default function Resume() {
  return (
    <section id="resume" className="resume section">
      <div className="container">
        <motion.div
          className="system-panel resume__panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="resume__label">RESUME // DOSSIER</span>
          <h2 className="resume__title">
            THE SHORT VERSION.
            <br />
            <span className="text-red">NO FILLER.</span>
          </h2>
          <p className="resume__desc">
            Education, experience, projects, skills, and everything relevant — condensed into
            one page.
          </p>
          <div className="resume__actions">
            <a
              href={siteConfig.resumeUrl}
              className="btn btn--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              VIEW RESUME
            </a>
            <a href={siteConfig.resumeUrl} className="btn btn--outline" download="Aditya_Prasad_Resume.pdf">
              DOWNLOAD RESUME
            </a>
          </div>
          <div className="resume__meta">
            <span>FORMAT // PDF</span>
            <span>STATUS // READY</span>
            <span>ACCESS // GRANTED</span>
          </div>
          <span className="system-panel__corner" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
