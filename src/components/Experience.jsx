import { Calendar, FolderGit2 } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Internship Experience</span>
          <h2 className="section-title">Hands-on learning across two domains</h2>
          <p className="section-subtitle">
            Practical progression from web application and dashboard development into Python data
            analysis and machine learning fundamentals.
          </p>
        </div>

        <div className="timeline">
          {INTERNSHIPS.map((item) => (
            <article key={item.id} className="timeline-item reveal">
              <span
                className={`timeline-node${item.statusType === 'active' ? ' active' : ''}`}
                aria-hidden="true"
              />

              <div className="exp-card">
                <div className="exp-top">
                  <div>
                    <span className="exp-order">{item.order}</span>
                    <h3 className="exp-role">{item.role}</h3>
                    <div className="exp-company-row">
                      {item.companyIsPlaceholder ? (
                        <span className="placeholder-tag">{item.company}</span>
                      ) : (
                        <span className="exp-company-name">{item.company}</span>
                      )}
                      <span className="exp-program">· {item.program}</span>
                    </div>
                  </div>

                  <div className="exp-meta-right">
                    <span className={`status-pill${item.statusType === 'active' ? ' active' : ''}`}>
                      {item.statusType === 'active' && (
                        <span className="status-dot" aria-hidden="true" />
                      )}
                      <span>{item.status}</span>
                    </span>
                    <span className="exp-date">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{item.dateLabel}</span>
                    </span>
                  </div>
                </div>

                <p className="exp-summary">{item.summary}</p>

                <div className="exp-columns">
                  <div>
                    <h4 className="exp-subhead">Experience &amp; Technical Focus</h4>
                    <ul className="exp-list">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="exp-subhead">Projects &amp; Practical Activities</h4>
                    <div className="exp-project-pills">
                      {item.projects.map((proj) => (
                        <div key={proj} className="exp-project-pill">
                          <FolderGit2 size={15} aria-hidden="true" />
                          <span>{proj}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
