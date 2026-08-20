import { motion } from 'framer-motion';
import { currentFocus } from '../data/currentFocus';

const statusClass = {
  ACTIVE: 'focus__status--active',
  EXPLORING: 'focus__status--exploring',
  ONGOING: 'focus__status--ongoing',
};

export default function CurrentFocus() {
  return (
    <section id="focus" className="focus section">
      <div className="container">
        <motion.header
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header__meta">
            <span className="section-header__number">07</span>
            <span className="section-header__divider">//</span>
            <span className="section-header__label">CURRENT OPERATIONS</span>
          </div>
        </motion.header>

        <div className="focus__list system-panel">
          {currentFocus.map((item, i) => (
            <motion.div
              key={item.id}
              className="focus__item"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <span className="focus__id">{item.id}</span>
              <span className="focus__label">{item.label}</span>
              <span className={`focus__status ${statusClass[item.status]}`}>
                <span className="focus__status-dot" aria-hidden="true" />
                {item.status}
              </span>
            </motion.div>
          ))}
          <span className="system-panel__corner" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
