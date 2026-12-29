import { Section } from './Section';
import type { ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  items: ProjectItem[];
}

export function Projects({ items }: ProjectsProps) {
  return (
    <Section id="projects" heading="Projects" index="02">
      <ul className="project-list">
        {items.map((project) => {
          const mediaLink =
            project.links.find((l) => /live/i.test(l.label)) ??
            project.links.find((l) => /source|github/i.test(l.label)) ??
            project.links[0];

          const mediaContent = project.image?.src ? (
            <img
              className="project-item__thumb"
              src={project.image.src}
              alt={project.image.alt}
              loading="lazy"
            />
          ) : (
            <div className="project-item__placeholder" aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
          );

          return (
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
              {mediaLink ? (
                <a
                  className="project-item__media"
                  href={mediaLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} — ${mediaLink.label}`}
                >
                  {mediaContent}
                </a>
              ) : (
                <div className="project-item__media">{mediaContent}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
