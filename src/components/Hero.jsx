import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const githubUrl = siteConfig.githubUsername
    ? `https://github.com/${siteConfig.githubUsername}`
    : null;

  return (
    <section id="home" className="hero section">
      <div className="hero__grid-lines" aria-hidden="true" />
      <div className="container hero__inner">
        <motion.div
          className="hero__hud"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span>SYSTEM ONLINE</span>
          <span className="hero__hud-divider">|</span>
          <span>ADITYA.PRASAD</span>
          <span className="hero__hud-divider">|</span>
          <span>CSE / FULL STACK</span>
          <span className="hero__hud-divider">|</span>
          <span>BUILD {siteConfig.build}</span>
        </motion.div>

        <motion.div className="hero__content" variants={heroVariants} initial="hidden" animate="visible">
          <motion.div className="hero__meta" variants={itemVariants}>
            <span>STATUS // {siteConfig.status.split(' ').slice(-2).join(' ')}</span>
            <span>LOCATION // {siteConfig.location.toUpperCase()}</span>
            <span>ROLE // FULL-STACK DEV</span>
          </motion.div>

          <motion.h1 className="hero__title" variants={itemVariants}>
            <span className="hero__title-line glitch-text" data-text="ADITYA">ADITYA</span>
            <span className="hero__title-line glitch-text" data-text="PRASAD">PRASAD</span>
          </motion.h1>

          <motion.div className="hero__subtitle" variants={itemVariants}>
            <span>FULL-STACK DEVELOPER</span>
            <span>FOUNDER / BUILDER</span>
            <span>CSE STUDENT</span>
          </motion.div>

          <motion.div className="hero__intro" variants={itemVariants}>
            <p>
              Computer Science student focused on full-stack development, problem solving, and
              building real-world products.
            </p>
            <p className="hero__intro-secondary">
              I also run Nine Studios, a video editing agency serving creators and brands.
            </p>
          </motion.div>

          <motion.div className="hero__status" variants={itemVariants}>
            <span className="hero__status-indicator" aria-hidden="true" />
            <span>{siteConfig.status}</span>
          </motion.div>

          <motion.div className="hero__actions" variants={itemVariants}>
            <a href="#projects" className="btn btn--primary">VIEW PROJECTS</a>
            {githubUrl ? (
              <a href={githubUrl} className="btn btn--outline" target="_blank" rel="noopener noreferrer">
                GITHUB ↗
              </a>
            ) : (
              <a href="#github" className="btn btn--outline">GITHUB ↗</a>
            )}
            <a href={siteConfig.resumeUrl} className="btn btn--outline" target="_blank" rel="noopener noreferrer">
              RESUME
            </a>
            <a href="#contact" className="btn btn--ghost">CONTACT</a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__corner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          aria-hidden="true"
        >
          <div className="hero__corner-box">
            <span>SYS.INIT</span>
            <span className="hero__corner-blink">_</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
