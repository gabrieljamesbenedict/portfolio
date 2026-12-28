import { Section } from './Section';
import type { ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  items: ProjectItem[];
}

export function Projects({ items }: ProjectsProps) {
  return (
    <Section id="projects" heading="Projects">
      <ul className="project-list">
        {items.map((project) => (
          <li key={project.title} className="project-item">
            <div className="project-item__header">
              <h3 className="project-item__title">{project.title}</h3>
              <span className="project-item__year">{project.year}</span>
            </div>
            <p className="project-item__context">{project.context}</p>
            <p className="project-item__description">{project.description}</p>
            <div className="project-item__meta">
              <div className="project-item__links">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <ul className="project-item__tags" aria-label="Tech stack">
                {project.stack.map((tag) => (
                  <li key={tag} className="project-item__tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
