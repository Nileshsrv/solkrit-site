import { contact, footer, nav } from '../content/site';
import { span } from '../lib/span';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid">
          <div className="footer__brand" style={span(5, 12)}>
            <a className="wordmark" href="#top">
              <Logo />
            </a>
            <p className="muted">{footer.tagline}</p>
          </div>
          <nav className="footer__col" aria-labelledby="footer-sections" style={span(4, 6)}>
            <h2 id="footer-sections" className="label">
              Sections
            </h2>
            <ul className="footer__links">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer__col" style={span(3, 6)}>
            <h2 className="label">Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </li>
              <li className="muted">{contact.location}</li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="label">{footer.copyright}</p>
          <a className="text-link" href="#top">
            {footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
