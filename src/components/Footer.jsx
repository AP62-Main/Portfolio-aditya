import { siteConfig, getConfiguredSocialLinks } from '../config/siteConfig';

export default function Footer() {
  const links = getConfiguredSocialLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{siteConfig.name.toUpperCase()}</span>
          <span className="footer__role">CSE / FULL-STACK / BUILDER</span>
        </div>

        <div className="footer__links">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.getUrl()}
              target={link.id === 'email' ? undefined : '_blank'}
              rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© {year} {siteConfig.name.toUpperCase()}</span>
          <span className="footer__tagline">BUILT BY HAND. ONE COMMIT AT A TIME.</span>
        </div>
      </div>
    </footer>
  );
}
