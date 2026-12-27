import { BrainCircuit, Layers, TrendingUp } from 'lucide-react';
import { EDUCATION, FOCUS_PILLARS, PERSONAL_INFO } from '../data/portfolioData';

const ICONS = {
  Layers,
  BrainCircuit,
  TrendingUp,
};

export function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Building web applications while growing into AI &amp; ML</h2>
          <p className="section-subtitle">
            Grounded in Computer Science fundamentals, practical Full-Stack learning, and active
            hands-on exploration in data analysis and machine learning.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-copy reveal">
            {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <aside className="about-facts reveal" aria-label="Quick profile facts">
            <h3 className="about-facts-title">Profile Overview</h3>
            <dl className="fact-list">
              <div className="fact-item">
                <dt className="fact-label">Full Name</dt>
                <dd className="fact-value">{PERSONAL_INFO.name}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-label">Academic Track</dt>
                <dd className="fact-value">
                  {EDUCATION.degree} — {EDUCATION.major} ({EDUCATION.currentYear}, Class of{' '}
                  {EDUCATION.graduationYear})
                </dd>
              </div>
              <div className="fact-item">
                <dt className="fact-label">College &amp; Standing</dt>
                <dd className="fact-value">
                  {EDUCATION.collegeName} · {EDUCATION.cgpa} CGPA ({EDUCATION.arrears})
                </dd>
              </div>
              <div className="fact-item">
                <dt className="fact-label">University &amp; Regulation</dt>
                <dd className="fact-value">
                  {EDUCATION.university} · {EDUCATION.regulation}
                </dd>
              </div>
              <div className="fact-item">
                <dt className="fact-label">Current Internship</dt>
                <dd className="fact-value">AI &amp; ML Intern at Techno Versatile</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-label">Primary Interests</dt>
                <dd className="fact-value">Full-Stack Web Apps, Data Analysis &amp; ML</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="pillars-grid">
          {FOCUS_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.icon] || Layers;
            return (
              <article key={pillar.id} className="pillar-card reveal">
                <div className="pillar-icon" aria-hidden="true">
                  <Icon size={21} />
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
