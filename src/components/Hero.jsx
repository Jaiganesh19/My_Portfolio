import { ArrowDownRight, Download, GraduationCap, Mail, MapPin, Terminal } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';

export function Hero({ onResumeClick }) {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge hero-anim">
              <span className="status-dot" aria-hidden="true" />
              <span>{PERSONAL_INFO.statusBadge}</span>
            </div>

            <p className="hero-greeting hero-anim hero-anim-d1">Hello, I&apos;m</p>

            <h1 className="hero-name hero-anim hero-anim-d1">{PERSONAL_INFO.name}</h1>

            <p className="hero-role hero-anim hero-anim-d2">
              {PERSONAL_INFO.headlineLead}{' '}
              <span className="gradient-text">{PERSONAL_INFO.headlineAccent}</span>
            </p>

            <p className="hero-summary hero-anim hero-anim-d2">{PERSONAL_INFO.heroSummary}</p>

            <div className="hero-actions hero-anim hero-anim-d3">
              <a href="#projects" className="btn btn-primary">
                <span>View Projects</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>

              <button type="button" className="btn btn-secondary" onClick={onResumeClick}>
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a href="#contact" className="btn btn-ghost">
                <Mail size={16} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-quick-meta hero-anim hero-anim-d4">
              <span className="hero-meta-item">
                <GraduationCap size={16} aria-hidden="true" />
                <span>
                  B.E. CSE · {EDUCATION.university} ({EDUCATION.regulation})
                </span>
              </span>
              <span className="hero-meta-item">
                <Terminal size={16} aria-hidden="true" />
                <span>React.js · Node.js · Python</span>
              </span>
              <span className="hero-meta-item">
                <MapPin size={16} aria-hidden="true" />
                <span>India</span>
              </span>
            </div>
          </div>

          <aside className="snapshot-card hero-anim hero-anim-d3" aria-label="Developer profile snapshot">
            <div className="snapshot-header">
              <div className="snapshot-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="snapshot-filename">developer.profile.js</span>
            </div>

            <div className="snapshot-body" role="presentation">
              <div className="code-line">
                <span className="code-ln">1</span>
                <span>
                  <span className="tok-kw">const</span> developer <span className="tok-punc">=</span>{' '}
                  <span className="tok-punc">{'{'}</span>
                </span>
              </div>
              <div className="code-line">
                <span className="code-ln">2</span>
                <span>
                  {'  '}
                  <span className="tok-key">name</span>
                  <span className="tok-punc">:</span>{' '}
                  <span className="tok-str">&apos;Jai Ganesh J&apos;</span>
                  <span className="tok-punc">,</span>
                </span>
              </div>
              <div className="code-line">
                <span className="code-ln">3</span>
                <span>
                  {'  '}
                  <span className="tok-key">degree</span>
                  <span className="tok-punc">:</span>{' '}
                  <span className="tok-str">&apos;B.E. Computer Science &amp; Engg&apos;</span>
                  <span className="tok-punc">,</span>
                </span>
              </div>
              <div className="code-line">
                <span className="code-ln">4</span>
                <span>
                  {'  '}
                  <span className="tok-key">stack</span>
                  <span className="tok-punc">:</span>{' '}
                  <span className="tok-punc">[</span>
                  <span className="tok-str">&apos;React.js&apos;</span>
                  <span className="tok-punc">,</span>{' '}
                  <span className="tok-str">&apos;Node.js&apos;</span>
                  <span className="tok-punc">,</span>{' '}
                  <span className="tok-str">&apos;MySQL&apos;</span>
                  <span className="tok-punc">,</span>{' '}
                  <span className="tok-str">&apos;MongoDB&apos;</span>
                  <span className="tok-punc">],</span>
                </span>
              </div>
              <div className="code-line">
                <span className="code-ln">5</span>
                <span>
                  {'  '}
                  <span className="tok-key">currentRole</span>
                  <span className="tok-punc">:</span>{' '}
                  <span className="tok-str">&apos;AI &amp; ML Intern&apos;</span>
                  <span className="tok-punc">,</span>
                </span>
              </div>
              <div className="code-line">
                <span className="code-ln">6</span>
                <span>
                  {'  '}
                  <span className="tok-key">organization</span>
                  <span className="tok-punc">:</span>{' '}
                  <span className="tok-str">&apos;Techno Versatile&apos;</span>
                  <span className="tok-punc">,</span>
                </span>
              </div>
              <div className="code-line">
                <span className="code-ln">7</span>
                <span>
                  {'  '}
                  <span className="tok-key">exploring</span>
                  <span className="tok-punc">:</span>{' '}
                  <span className="tok-punc">[</span>
                  <span className="tok-str">&apos;Python&apos;</span>
                  <span className="tok-punc">,</span>{' '}
                  <span className="tok-str">&apos;EDA&apos;</span>
                  <span className="tok-punc">,</span>{' '}
                  <span className="tok-str">&apos;Scikit-learn&apos;</span>
                  <span className="tok-punc">],</span>
                </span>
              </div>
              <div className="code-line">
                <span className="code-ln">8</span>
                <span>
                  <span className="tok-punc">{'};'}</span>
                </span>
              </div>
            </div>

            <div className="snapshot-footer">
              <div className="snapshot-stat">
                <span className="snapshot-stat-label">Internships</span>
                <span className="snapshot-stat-value">Full-Stack · AI &amp; ML</span>
              </div>
              <div className="snapshot-stat">
                <span className="snapshot-stat-label">Featured Work</span>
                <span className="snapshot-stat-value">5 Core Projects</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
