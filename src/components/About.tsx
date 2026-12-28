import { Section } from './Section';
import type { PortfolioData } from '../data/portfolio';

interface AboutProps {
  data: PortfolioData['about'];
}

export function About({ data }: AboutProps) {
  return (
    <Section id="about" heading="About Me" index="01">
      <p className="about__lead">{data.lead}</p>
      <p className="about__bio">{data.bio}</p>
      <p className="about__note">{data.humanNote}</p>
    </Section>
  );
}
