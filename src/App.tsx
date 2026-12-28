import { useEffect, useState } from 'react';
import { portfolioData } from './data/portfolio';
import { Sidebar } from './components/Sidebar';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>(
    portfolioData.sections[0]?.id ?? 'about'
  );

  useEffect(() => {
    const sectionElements = portfolioData.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    const lastSectionId = portfolioData.sections[portfolioData.sections.length - 1]?.id;

    const handleScroll = () => {
      if (!lastSectionId) return;
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (reachedBottom) {
        setActiveSection(lastSectionId);
      }
    };

    sectionElements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="mobile-topbar">
        <a href="#about" className="mobile-topbar__name">
          {portfolioData.name}
        </a>
        <button
          type="button"
          className="rail-toggle"
          onClick={() => setMobileOpen(true)}
          aria-expanded={mobileOpen}
          aria-label="Open navigation menu"
        >
          <span aria-hidden="true">≡</span>
        </button>
      </header>

      <Sidebar
        name={portfolioData.name}
        role={portfolioData.role}
        location={portfolioData.location}
        positioning={portfolioData.positioning}
        sections={portfolioData.sections}
        resumeUrl={portfolioData.resumeUrl}
        profiles={portfolioData.profiles}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="main-column">
        <main id="main-content" className="main-content" tabIndex={-1}>
          <About data={portfolioData.about} />
          <Projects items={portfolioData.projects} />
          <Skills groups={portfolioData.skills} />
          <Education items={portfolioData.education} />
          <Contact
            prompt={portfolioData.contact.prompt}
            email={portfolioData.email}
            profiles={portfolioData.profiles}
          />
          <Footer data={portfolioData.footer} />
        </main>
      </div>
    </div>
  );
}
