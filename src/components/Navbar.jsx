import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, ChevronRight } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { useScrollSpy } from '../hooks/useScrollSpy';

const sectionIds = NAV_LINKS.map((link) => link.id);

export function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header>
      <nav
        className={`navbar${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="container navbar-inner">
          <a href="#home" className="brand" onClick={handleLinkClick} aria-label="Jai Ganesh J — Home">
            <span className="brand-mark" aria-hidden="true">
              {PERSONAL_INFO.initials}
            </span>
            <span>{PERSONAL_INFO.name}</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-link${activeId === link.id ? ' active' : ''}`}
                  aria-current={activeId === link.id ? 'page' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`mobile-nav-link${activeId === link.id ? ' active' : ''}`}
            onClick={handleLinkClick}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>{link.label}</span>
            <ChevronRight size={16} aria-hidden="true" />
          </a>
        ))}
        <div className="mobile-menu-cta">
          <a
            href="#projects"
            className="btn btn-secondary btn-sm"
            style={{ flex: 1 }}
            onClick={handleLinkClick}
            tabIndex={menuOpen ? 0 : -1}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
            onClick={handleLinkClick}
            tabIndex={menuOpen ? 0 : -1}
          >
            Contact Me
          </a>
        </div>
      </div>
    </header>
  );
}
