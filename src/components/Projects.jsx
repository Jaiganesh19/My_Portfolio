import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

export function Projects({ onSelectProject, onFilterChange }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const handleSelect = (category) => {
    setActiveCategory(category);
    if (onFilterChange) onFilterChange(category);
  };

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="section-title">Practical builds in web &amp; machine learning</h2>
          <p className="section-subtitle">
            Each card uses a conceptual diagram representing the project&apos;s workflow. Repository
            and live demo links activate automatically once real URLs are configured.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill${activeCategory === category ? ' active' : ''}`}
              onClick={() => handleSelect(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project) => (
            <article key={project.id} className="project-card reveal is-visible">
              <div className="project-visual">
                <ProjectVisual type={project.visualType} />
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-cat-badge">{project.category}</span>
                  <span className="project-context">{project.context}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.shortDescription}</p>

                <ul className="project-tech" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tech-tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-footer">
                <div className="project-links">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>Code</span>
                    </a>
                  ) : (
                    <span className="project-link-disabled">
                      <Github size={14} aria-hidden="true" />
                      <span>Link pending</span>
                    </span>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                      aria-label={`Open ${project.title} live demo`}
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Demo</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onSelectProject(project)}
                >
                  <span>View Details</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
