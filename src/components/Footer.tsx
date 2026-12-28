import { ThemeToggle } from './ThemeToggle';
import type { PortfolioData } from '../data/portfolio';

interface FooterProps {
  data: PortfolioData['footer'];
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__info">
        <span>{data.buildNote}</span>
        <a href={data.sourceUrl} target="_blank" rel="noopener noreferrer">
          {data.sourceLabel}
        </a>
      </div>
      <ThemeToggle />
    </footer>
  );
}
