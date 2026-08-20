import { motion } from 'framer-motion';
import { experience } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.header
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header__meta">
            <span className="section-header__number">04</span>
            <span className="section-header__divider">//</span>
            <span className="section-header__label">EXPERIENCE</span>
          </div>
          <h2 className="section-header__title">
            REAL WORLD
            <br />
            <span className="text-red">&gt; REAL WORK</span>
          </h2>
        </motion.header>

        <div className="experience__timeline">
          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              className="experience__entry system-panel"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <div className="experience__log-header">
                <span className="experience__log-prefix">LOG //</span>
                <span className="experience__period">{item.period}</span>
              </div>

              <div className="experience__role-block">
                <h3 className="experience__role">{item.role}</h3>
                <span className="experience__company">{item.company}</span>
              </div>

              <p className="experience__desc">{item.description}</p>

              <div className="experience__responsibilities">
                <span className="experience__resp-label">RESPONSIBILITIES</span>
                <div className="experience__resp-grid">
                  {item.responsibilities.map((resp) => (
                    <span key={resp} className="experience__resp-item">
                      <span className="experience__resp-marker" aria-hidden="true">▸</span>
                      {resp}
                    </span>
                  ))}
                </div>
              </div>

              <span className="system-panel__corner" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
