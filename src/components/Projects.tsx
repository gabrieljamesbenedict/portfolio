import { Section } from './Section';
import type { ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  items: ProjectItem[];
}

export function Projects({ items }: ProjectsProps) {
  return (
    <Section id="projects" heading="Projects" index="02">
      <ul className="project-list">
        {items.map((project) => (
          <li key={project.title} className="project-item">
            <div className="project-item__body">
              <div className="project-item__header">
                <h3 className="project-item__title">{project.title}</h3>
              </div>
              <p className="project-item__context">{project.context}</p>
              <p className="project-item__description">{project.description}</p>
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
            </div>
            {project.image && (
              <div className="project-item__media">
                <img
                  className="project-item__thumb"
                  src={project.image.src}
                  alt={project.image.alt}
                  loading="lazy"
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
