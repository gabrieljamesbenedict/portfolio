import { useEffect, useRef } from 'react';
import type { NavSection, ProfileLink } from '../data/portfolio';

interface SidebarProps {
  name: string;
  role: string;
  positioning: string;
  sections: NavSection[];
  profiles: ProfileLink[];
  activeSection: string;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  name,
  role,
  positioning,
  sections,
  profiles,
  activeSection,
  collapsed,
  onToggleCollapse,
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

  const sidebarClasses = [
    'sidebar',
    collapsed ? 'sidebar--collapsed' : '',
    mobileOpen ? 'sidebar--mobile-open' : '',
  ]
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
            {!collapsed && (
              <div className="sidebar__identity">
                <a
                  href="#about"
                  className="sidebar__name"
                  onClick={onCloseMobile}
                >
                  {name}
                </a>
                <p className="sidebar__role">{role}</p>
              </div>
            )}

            <button
              type="button"
              className="rail-toggle rail-toggle--desktop"
              onClick={onToggleCollapse}
              aria-expanded={!collapsed}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <span aria-hidden="true">{collapsed ? '→' : '←'}</span>
            </button>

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

          {!collapsed && <p className="sidebar__positioning">{positioning}</p>}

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
                      aria-label={collapsed ? section.label : undefined}
                      title={collapsed ? section.label : undefined}
                      onClick={onCloseMobile}
                    >
                      {collapsed ? (
                        <span className="rail-initial">{section.shortLabel}</span>
                      ) : (
                        <span>{section.label}</span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {!collapsed && (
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
        )}
      </aside>
    </>
  );
}
