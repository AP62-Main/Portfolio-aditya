import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'education', label: 'EDUCATION', href: '#education' },
  { id: 'github', label: 'GITHUB', href: '#github' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map((link) => link.id);
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner container">
          <a href="#home" className="navbar__logo" onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}>
            <span className="navbar__logo-text">ADITYA</span>
            <span className="navbar__logo-dot" aria-hidden="true" />
          </a>

          <div className="navbar__links">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`navbar__link ${activeSection === link.id ? 'navbar__link--active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="navbar__status">
            <span className="navbar__status-dot" aria-hidden="true" />
            <span className="navbar__status-text">ONLINE</span>
          </div>

          <button
            type="button"
            className={`navbar__menu-btn ${menuOpen ? 'navbar__menu-btn--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="mobile-menu__panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-menu__header">
                <span className="mobile-menu__title">NAVIGATION</span>
                <span className="mobile-menu__build">BUILD {siteConfig.build}</span>
              </div>
              <div className="mobile-menu__links">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    className={`mobile-menu__link ${activeSection === link.id ? 'mobile-menu__link--active' : ''}`}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <span className="mobile-menu__link-num">0{i + 1}</span>
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <div className="mobile-menu__footer">
                <span>SYSTEM ONLINE</span>
                <span>{siteConfig.name.toUpperCase()}</span>
              </div>
            </motion.div>
            <button
              type="button"
              className="mobile-menu__backdrop"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
