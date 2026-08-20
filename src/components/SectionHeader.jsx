import { motion } from 'framer-motion';

export default function SectionHeader({ number, label, title, subtitle }) {
  return (
    <motion.header
      className="section-header"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-header__meta">
        <span className="section-header__number">{number}</span>
        <span className="section-header__divider">//</span>
        <span className="section-header__label">{label}</span>
      </div>
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </motion.header>
  );
}
