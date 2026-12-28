import { Section } from './Section';
import type { EducationItem } from '../data/portfolio';

interface EducationProps {
  items: EducationItem[];
}

export function Education({ items }: EducationProps) {
  return (
    <Section id="education" heading="Education" index="04">
      <ul className="education-list">
        {items.map((item) => (
          <li key={`${item.school}-${item.degree}`} className="education-item">
            <div className="education-item__header">
              <h3 className="education-item__degree">{item.degree}</h3>
              <span className="education-item__dates">{item.dates}</span>
            </div>
            <p className="education-item__school">{item.school}</p>
            <p className="education-item__details">
              {(() => {
                const colonIdx = item.details.indexOf(':');
                if (colonIdx === -1) return item.details;
                return (
                  <>
                    <span className="education-item__details-label">
                      {item.details.slice(0, colonIdx + 1)}
                    </span>
                    {item.details.slice(colonIdx + 1)}
                  </>
                );
              })()}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
