import { useEffect, useRef, useState } from 'react';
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
  const isClickScrollingRef = useRef<boolean>(false);
  const clickScrollTimerRef = useRef<number | null>(null);

  const handleSelectSection = (sectionId: string) => {
    setActiveSection(sectionId);
    isClickScrollingRef.current = true;

    if (clickScrollTimerRef.current !== null) {
      window.clearTimeout(clickScrollTimerRef.current);
    }

    clickScrollTimerRef.current = window.setTimeout(() => {
      isClickScrollingRef.current = false;
      clickScrollTimerRef.current = null;
    }, 700);
  };

  useEffect(() => {
    const sectionElements = portfolioData.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const lastSectionId = sectionElements[sectionElements.length - 1].id;

    const updateActiveSection = () => {
      if (isClickScrollingRef.current) return;

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (reachedBottom) {
        setActiveSection(lastSectionId);
        return;
      }

      const readingLine = window.innerHeight * 0.25;
      let currentId = sectionElements[0].id;

      for (const el of sectionElements) {
        if (el.getBoundingClientRect().top <= readingLine) {
          currentId = el.id;
        }
      }

      setActiveSection(currentId);
    };

    const handleScrollEnd = () => {
      if (clickScrollTimerRef.current !== null) {
        window.clearTimeout(clickScrollTimerRef.current);
        clickScrollTimerRef.current = null;
      }
      isClickScrollingRef.current = false;
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('scrollend', handleScrollEnd);
      if (clickScrollTimerRef.current !== null) {
        window.clearTimeout(clickScrollTimerRef.current);
      }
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
        onSelectSection={handleSelectSection}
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
