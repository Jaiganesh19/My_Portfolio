import { useState } from 'react';
import { Code2, Database, Layout, Server, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICONS = {
  Code2,
  Layout,
  Server,
  Database,
  Sparkles,
};

export function Skills({ onFilterChange }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const handleSelect = (id) => {
    setActiveFilter(id);
    if (onFilterChange) onFilterChange(id);
  };

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">Structured foundation across software &amp; ML</h2>
          <p className="section-subtitle">
            Skills grouped by practical focus area — clearly reflecting hands-on foundations and
            concepts currently being developed, without inflated proficiency ratings.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filter technical skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            className={`filter-pill${activeFilter === 'all' ? ' active' : ''}`}
            onClick={() => handleSelect('all')}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === category.id}
              className={`filter-pill${activeFilter === category.id ? ' active' : ''}`}
              onClick={() => handleSelect(category.id)}
            >
              {category.shortLabel}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((category) => {
            const Icon = ICONS[category.icon] || Code2;
            return (
              <article key={category.id} className="skill-card reveal is-visible">
                <div className="skill-card-head">
                  <div className="skill-title-wrap">
                    <div className="skill-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <h3 className="skill-card-title">{category.label}</h3>
                  </div>
                  <span className="skill-level-badge">{category.levelNote}</span>
                </div>

                <p className="skill-card-desc">{category.summary}</p>

                <ul className="skill-tags" aria-label={`${category.label} list`}>
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="skill-chip">
                      <span>{skill.name}</span>
                      {skill.note && <span className="skill-chip-note">· {skill.note}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
