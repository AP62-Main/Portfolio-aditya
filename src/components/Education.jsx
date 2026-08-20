import { motion } from 'framer-motion';
import { education } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="education section">
      <div className="container">
        <motion.header
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header__meta">
            <span className="section-header__number">05</span>
            <span className="section-header__divider">//</span>
            <span className="section-header__label">EDUCATION</span>
          </div>
        </motion.header>

        <div className="education__grid">
          <motion.div
            className="system-panel education__main"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="education__transcript-label">TRANSCRIPT // ACTIVE</span>
            <h3 className="education__degree">{education.degree}</h3>
            <p className="education__field">{education.field}</p>
            <div className="education__institution">
              <span>{education.institution}</span>
              <span className="education__period">{education.period}</span>
            </div>
            <span className="system-panel__corner" aria-hidden="true" />
          </motion.div>

          <motion.div
            className="system-panel education__coursework"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <span className="education__coursework-label">RELEVANT COURSEWORK</span>
            <div className="education__courses">
              {education.coursework.map((course) => (
                <span key={course} className="education__course">
                  {course}
                </span>
              ))}
            </div>
            <span className="system-panel__corner" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
