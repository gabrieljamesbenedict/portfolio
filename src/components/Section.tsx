import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  heading: string;
  index?: string;
  children: ReactNode;
}

export function Section({ id, heading, index, children }: SectionProps) {
  return (
    <section id={id} className="portfolio-section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="section-heading">
        {index && (
          <span className="section-heading__index" aria-hidden="true">
            {index}
          </span>
        )}
        {heading}
      </h2>
      {children}
    </section>
  );
}
