import { ThemeToggle } from './ThemeToggle';
import type { PortfolioData } from '../data/portfolio';

interface FooterProps {
  data: PortfolioData['footer'];
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="site-footer">
      <span className="site-footer__note">{data.buildNote}</span>
      <div className="site-footer__actions">
        <a href={data.sourceUrl} target="_blank" rel="noopener noreferrer">
          {data.sourceLabel}
        </a>
        <ThemeToggle />
      </div>
    </footer>
  );
}
