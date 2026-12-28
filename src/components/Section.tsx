import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  heading: string;
  children: ReactNode;
}

export function Section({ id, heading, children }: SectionProps) {
  return (
    <section id={id} className="portfolio-section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="section-heading">
        {heading}
      </h2>
      {children}
    </section>
  );
}
