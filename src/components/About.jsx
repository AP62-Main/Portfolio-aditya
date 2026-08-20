import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { aboutStats } from '../data/about';

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <SectionHeader
          number="01"
          label="ABOUT"
          title={
            <>
              STUDYING
              <br />
              COMPUTER SCIENCE.
              <br />
              <span className="text-red">BUILDING ANYWAY.</span>
            </>
          }
        />

        <div className="about__grid">
          <motion.div
            className="about__content"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <p>
              I&apos;m a B.Tech Computer Science Engineering student who&apos;d rather ship something
              that works than only study the theory behind it. Most of what I know about full-stack
              development, I learned by building — breaking things, fixing them, and shipping the
              next version.
            </p>
            <p>
              Alongside coursework, I run Nine Studios, a small video editing agency, which has
              taught me as much about client communication and business as any class has about
              algorithms. I like problems that sit at the intersection of engineering and product
              — the kind where the &quot;right&quot; answer isn&apos;t always in a textbook.
            </p>
          </motion.div>

          <div className="about__stats">
            {aboutStats.map((stat, i) => (
              <motion.div
                key={stat.id}
                className="system-panel about__stat"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <span className="about__stat-label">{stat.label}</span>
                <span className="about__stat-value">{stat.value}</span>
                <span className="system-panel__corner" aria-hidden="true" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
