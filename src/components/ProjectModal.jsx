import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="project-cat-badge">{project.displayCategory}</span>
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
            <p className="project-context" style={{ marginTop: '0.28rem' }}>
              {project.context}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-preview">
            <ProjectVisual type={project.visualType} />
          </div>

          <p className="modal-text">{project.fullDescription}</p>

          <div>
            <h4 className="exp-subhead">{project.keyPointsHeading}</h4>
            <ul className="exp-list">
              {project.keyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="exp-subhead">Technologies Used</h4>
            <ul className="project-tech">
              {project.technologies.map((tech) => (
                <li key={tech} className="tech-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <div className="project-links">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Github size={15} aria-hidden="true" />
                <span>Source Code</span>
              </a>
            ) : (
              <span className="project-link-disabled">
                <Github size={14} aria-hidden="true" />
                <span>Repository link not added yet</span>
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
