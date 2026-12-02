import { useEffect, useState } from 'react';
import { nav } from '../content/site';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

const MENU_ID = 'site-menu';

/** Sticky glass nav. Highlights the section in view; collapses to a menu below 1100px. */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const targets = nav.links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    // A section is "current" while it crosses the middle band of the viewport.
    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(`#${e.target.id}`);
          else inBand.delete(`#${e.target.id}`);
        }
        setActive(nav.links.find((l) => inBand.has(l.href))?.href ?? '');
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 1100px)');
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className="nav glass">
      <div className="container nav__inner">
        <a className="wordmark" href="#top" aria-label="Solkrit, back to top">
          <Logo />
        </a>
        <nav aria-label="Primary">
          <ul className="nav__links">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={active === l.href ? 'true' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav__actions">
          <ThemeToggle />
          <a className="btn btn--primary nav__cta" href={nav.cta.href}>
            {nav.cta.label}
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <div id={MENU_ID} className="nav__menu" hidden={!open}>
        <nav className="container" aria-label="Primary, mobile">
          <ul>
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                  <span className="mono" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary" href={nav.cta.href}>
            {nav.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
