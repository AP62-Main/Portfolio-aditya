import { motion } from 'framer-motion';
import { skillGroups } from '../data/skills';

function SkillGroup({ group, index }) {
  return (
    <motion.div
      className="system-panel skill-group"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
    >
      <div className="skill-group__header">
        <span className="skill-group__id">[{String(index + 1).padStart(2, '0')}]</span>
        <span className="skill-group__label">{group.label}</span>
      </div>
      <div className="skill-group__tags">
        {group.skills.map((skill) => (
          <span key={skill} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
      <span className="system-panel__corner" aria-hidden="true" />
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.header
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header__meta">
            <span className="section-header__number">02</span>
            <span className="section-header__divider">//</span>
            <span className="section-header__label">TECHNICAL TOOLKIT</span>
          </div>
          <h2 className="section-header__title">
            TOOLS I USE
            <br />
            <span className="text-red">TO BUILD REAL THINGS.</span>
          </h2>
        </motion.header>

        <div className="skills__grid">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.id} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
