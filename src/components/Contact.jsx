import { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig, getConfiguredSocialLinks } from '../config/siteConfig';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const socialLinks = getConfiguredSocialLinks();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (siteConfig.email) {
      const subject = encodeURIComponent(`Portfolio Contact — ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <motion.header
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header__meta">
            <span className="section-header__number">08</span>
            <span className="section-header__divider">//</span>
            <span className="section-header__label">TRANSMISSION</span>
          </div>
          <h2 className="section-header__title">
            HAVE AN IDEA?
            <br />
            <span className="text-red">LET&apos;S BUILD IT.</span>
          </h2>
          <p className="section-header__subtitle">
            Open to internships, freelance full-stack work, and collaborations.
          </p>
        </motion.header>

        <div className="contact__grid">
          <motion.form
            className="system-panel contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="contact__form-label">ENCRYPTED MESSAGE</span>

            <div className="contact__field">
              <label htmlFor="name">NAME</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                autoComplete="name"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="email">EMAIL</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                autoComplete="email"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message">MESSAGE</label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn btn--primary btn--full">
              TRANSMIT MESSAGE
            </button>

            {!siteConfig.email && (
              <p className="contact__form-note">
                Configure your email in <code>src/config/siteConfig.js</code> to enable transmission.
              </p>
            )}

            <span className="system-panel__corner" aria-hidden="true" />
          </motion.form>

          <div className="contact__channels">
            <motion.div
              className="system-panel contact__channel-header"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="contact__channels-title">SECURE CHANNELS</span>
              <span className="system-panel__corner" aria-hidden="true" />
            </motion.div>

            {socialLinks.length > 0 ? (
              socialLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={link.getUrl()}
                  className="system-panel contact__channel"
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                >
                  <span className="contact__channel-icon" aria-hidden="true">◆</span>
                  <span className="contact__channel-label">{link.label}</span>
                  <span className="contact__channel-value">
                    {link.id === 'email' ? siteConfig.email : link.getUrl().replace(/^https?:\/\//, '')}
                  </span>
                  <span className="system-panel__corner" aria-hidden="true" />
                </motion.a>
              ))
            ) : (
              <motion.div
                className="system-panel contact__channel contact__channel--empty"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <span className="contact__channel-label">CHANNELS</span>
                <span className="contact__channel-value">
                  Configure contact links in siteConfig.js
                </span>
                <span className="system-panel__corner" aria-hidden="true" />
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
