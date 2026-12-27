import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic foundation</h2>
          <p className="section-subtitle">
            Undergraduate engineering studies building core knowledge across software development,
            databases, and emerging technologies.
          </p>
        </div>

        <article className="edu-card reveal">
          <div className="edu-icon-box" aria-hidden="true">
            <GraduationCap size={28} />
          </div>

          <div>
            <div className="edu-header">
              <div>
                <h3 className="edu-degree">{EDUCATION.degree}</h3>
                <p className="edu-major">{EDUCATION.major}</p>
              </div>
              <span className="edu-reg-badge">{EDUCATION.regulation}</span>
            </div>

            <div className="edu-meta-grid">
              <div>
                <div className="edu-meta-label">University</div>
                <div className="edu-meta-val">{EDUCATION.university}</div>
              </div>
              <div>
                <div className="edu-meta-label">College Name</div>
                <div className="edu-meta-val">
                  {EDUCATION.collegeIsPlaceholder ? (
                    <span className="placeholder-tag">{EDUCATION.collegeName}</span>
                  ) : (
                    EDUCATION.collegeName
                  )}
                </div>
              </div>
              <div>
                <div className="edu-meta-label">Expected Graduation</div>
                <div className="edu-meta-val">
                  {EDUCATION.graduationYearIsPlaceholder ? (
                    <span className="placeholder-tag">{EDUCATION.graduationYear}</span>
                  ) : (
                    EDUCATION.graduationYear
                  )}
                </div>
              </div>
              <div>
                <div className="edu-meta-label">Current Year</div>
                <div className="edu-meta-val">{EDUCATION.currentYear}</div>
              </div>
              <div>
                <div className="edu-meta-label">Academic Standing</div>
                <div className="edu-meta-val">
                  {EDUCATION.cgpa} CGPA · {EDUCATION.arrears}
                </div>
              </div>
            </div>

            <div>
              <h4 className="exp-subhead">Key Focus Areas</h4>
              <ul className="edu-areas">
                {EDUCATION.relevantAreas.map((area) => (
                  <li key={area} className="skill-chip">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
