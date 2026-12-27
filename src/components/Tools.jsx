import {
  Blocks,
  BookOpen,
  Braces,
  FileCode2,
  HardDrive,
  Layers,
  TableProperties,
} from 'lucide-react';
import { TOOL_GROUPS } from '../data/portfolioData';

const ICONS = {
  FileCode2,
  Blocks,
  BookOpen,
  TableProperties,
  HardDrive,
  Layers,
  Braces,
};

export function Tools() {
  return (
    <section id="tools" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Tools &amp; Technologies</span>
          <h2 className="section-title">Development environments &amp; databases</h2>
          <p className="section-subtitle">
            The editors, notebooks, local database systems, and mock API tools I use to write,
            explore, and test applications.
          </p>
        </div>

        <div className="tools-groups">
          {TOOL_GROUPS.map((group) => (
            <div key={group.category} className="reveal">
              <h3 className="tool-group-label">{group.category}</h3>
              <div className="tools-grid">
                {group.items.map((tool) => {
                  const Icon = ICONS[tool.icon] || FileCode2;
                  return (
                    <article key={tool.name} className="tool-card">
                      <div className="tool-icon" aria-hidden="true">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h4 className="tool-name">{tool.name}</h4>
                        <p className="tool-role">{tool.role}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
