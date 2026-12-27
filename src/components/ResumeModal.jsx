import { useEffect } from 'react';
import { FileText, Printer, X } from 'lucide-react';
import { EDUCATION, INTERNSHIPS, PERSONAL_INFO, SKILL_CATEGORIES } from '../data/portfolioData';

export function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="project-cat-badge">Resume</span>
            <h3 id="resume-modal-title" className="modal-title">
              Resume PDF Not Attached Yet
            </h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close resume dialog"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="form-feedback info">
            <FileText size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              To enable direct PDF downloads, place your resume at{' '}
              <code className="inline-code">public/resume/{PERSONAL_INFO.resumeFileName}</code> and
              set <code className="inline-code">resumeAvailable: true</code> in{' '}
              <code className="inline-code">src/data/portfolioData.js</code>.
            </span>
          </div>

          <div>
            <h4 className="exp-subhead">Verified Profile Summary</h4>
            <p className="modal-text" style={{ marginBottom: '0.75rem' }}>
              <strong>{PERSONAL_INFO.name}</strong> — {PERSONAL_INFO.title}
            </p>
            <p className="modal-text" style={{ fontSize: '0.9rem' }}>
              {EDUCATION.degree}, {EDUCATION.major} · {EDUCATION.collegeName} ·{' '}
              {EDUCATION.university} ({EDUCATION.regulation}) · {EDUCATION.currentYear}, Graduating{' '}
              {EDUCATION.graduationYear} · {EDUCATION.cgpa} CGPA ({EDUCATION.arrears})
            </p>
          </div>

          <div>
            <h4 className="exp-subhead">Internships</h4>
            <ul className="exp-list">
              {INTERNSHIPS.map((i) => (
                <li key={i.id}>
                  <strong>{i.role}</strong> — {i.company} ({i.status})
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="exp-subhead">Skill Categories</h4>
            <ul className="project-tech">
              {SKILL_CATEGORIES.map((cat) => (
                <li key={cat.id} className="tech-tag">
                  {cat.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Printer size={15} aria-hidden="true" />
            <span>Print Page</span>
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
