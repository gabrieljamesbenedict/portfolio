import { useEffect, useRef } from 'react';
import type { NavSection, ProfileLink } from '../data/portfolio';

interface SidebarProps {
  name: string;
  role: string;
  location: string;
  positioning: string;
  sections: NavSection[];
  profiles: ProfileLink[];
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  name,
  role,
  location,
  positioning,
  sections,
  profiles,
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const sidebarClasses = ['sidebar', mobileOpen ? 'sidebar--mobile-open' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <>
      {mobileOpen && (
        <div
          className="drawer-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside className={sidebarClasses} aria-label="Primary sidebar">
        <div className="sidebar__top">
          <div className="sidebar__header">
            <div className="sidebar__identity">
              <a
                href="#about"
                className="sidebar__name"
                onClick={onCloseMobile}
              >
                {name}
              </a>
              <p className="sidebar__role">{role}</p>
              <p className="sidebar__role">{location}</p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              className="mobile-close-btn"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <p className="sidebar__positioning">{positioning}</p>

          <nav aria-label="Sections">
            <ul className="sidebar__nav-list">
              {sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`sidebar__nav-link${
                        isActive ? ' sidebar__nav-link--active' : ''
                      }`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => {
                        onSelectSection(section.id);
                        onCloseMobile();
                      }}
                    >
                      <span>{section.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="sidebar__footer">
          <ul className="sidebar__profiles" aria-label="Profile links">
            {profiles.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.href}
                  className="sidebar__profile-link"
                  target={profile.external ? '_blank' : undefined}
                  rel={profile.external ? 'noopener noreferrer' : undefined}
                >
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
