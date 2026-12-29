import { Section } from './Section';
import type { PortfolioData } from '../data/portfolio';

interface AboutProps {
  data: PortfolioData['about'];
}

export function About({ data }: AboutProps) {
  return (
    <Section id="about" heading="About Me" index="01">
      <p className="about__lead">{data.lead}</p>
      {data.bio.map((paragraph, index) => (
        <p key={index} className="about__bio">
          {paragraph}
        </p>
      ))}
      <p className="about__note">{data.humanNote}</p>
    </Section>
  );
}
