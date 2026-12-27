import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{PERSONAL_INFO.name}</p>
          <p className="footer-copy">
            &copy; {year} {PERSONAL_INFO.name}. Built with React.js.
          </p>
        </div>

        <ul className="footer-links" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="footer-socials" aria-label="Social links">
          {CONTACT_INFO.email ? (
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="icon-btn"
              aria-label="Send email"
              title="Email"
            >
              <Mail size={17} />
            </a>
          ) : (
            <span
              className="icon-btn social-btn-disabled"
              aria-label="Email link not configured yet"
              title="Add email in src/data/portfolioData.js"
            >
              <Mail size={17} />
            </span>
          )}

          {CONTACT_INFO.linkedinUrl ? (
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
          ) : (
            <span
              className="icon-btn social-btn-disabled"
              aria-label="LinkedIn link not configured yet"
              title="Add LinkedIn URL in src/data/portfolioData.js"
            >
              <Linkedin size={17} />
            </span>
          )}

          {CONTACT_INFO.githubUrl ? (
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={17} />
            </a>
          ) : (
            <span
              className="icon-btn social-btn-disabled"
              aria-label="GitHub link not configured yet"
              title="Add GitHub URL in src/data/portfolioData.js"
            >
              <Github size={17} />
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
