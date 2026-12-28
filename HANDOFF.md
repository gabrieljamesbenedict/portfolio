# Portfolio Handoff

Streamlined, high-contrast personal tech portfolio built around **quiet authority over visual noise**.

## Stack
- **Framework:** React 19 + Vite 6 + TypeScript (`strict` mode)
- **Styling:** Plain CSS only (no Tailwind, no UI libraries, no animation libraries)
- **Branch:** `feature/portfolio-scaffold`

## Current Structure
```text
public/
└── resume.txt            # Dummy résumé served at /resume.txt
src/
├── styles/
│   ├── tokens.css        # Single source of truth for colors, type, spacing, layout
│   ├── reset.css         # Minimal reset, softened link underlines, focus-visible, skip-link
│   └── layout.css        # Centered split-rail layout, open desktop rail, mobile drawer (<900px)
├── data/
│   └── portfolio.ts      # All content (currently John Doe + Lorem Ipsum)
├── components/
│   ├── Sidebar.tsx       # Sticky left anchor, nav links, Files group (Résumé), footer SVG icons
│   ├── ThemeToggle.tsx   # Light/dark toggle via data-theme + localStorage
│   ├── Section.tsx       # Shared semantic <section> wrapper
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── App.tsx               # Scroll-spy with click-lock, mobile drawer state
├── main.tsx
└── vite-env.d.ts
```

## Key Design & Architecture Decisions
- **No "Experience" section** (intentional). Section order: *About Me*, *Projects*, *Skills*, *Education*, *Contact Me*, *Footer Colophon*.
- **Centered open split-rail:** `--shell-max-width: 1120px`, `--rail-width: clamp(280px, 34vw, 420px)`, `--text-display: 2.75rem`. Desktop left rail has no box/border and shares the page background; mobile/tablet (`< 900px`) collapses to a sticky top bar + accessible overlay drawer (`Escape` to close).
- **Right column fills remaining shell width:** `.main-content` fills `1fr` inside `.app-shell` so outer margins stay symmetric; individual prose blocks keep `max-width: 65ch`.
- **Non-collapsible sidebar:** Collapse toggle was intentionally removed.
- **Scroll-spy hotfix:** Replaced `IntersectionObserver` with a single deterministic scroll-spy (`getBoundingClientRect().top <= window.innerHeight * 0.25` + bottom-of-page check) and a click-lock ref (`scrollend` + `700ms` fallback) to eliminate active-link flicker on smooth-scroll jumps.
- **Sidebar content:** Name, role, location (same monospace typography as role), 1-line positioning statement, section nav, separate `FILES` group containing `Résumé` (`/resume.txt`), and bottom icon-only links (`GitHub`, `LinkedIn`, `Email`).
- **Dark mode defaults:** `#111113` background, `#f4f4f5` ink, `#a1a1aa` muted ink, `#60a5fa` accent, softened underlines (`text-underline-offset: 4px`, `40%` opacity brightening on hover).

## Commands
- `npm run dev` — local dev server
- `npm run typecheck` — `tsc -b --noEmit`
- `npm run build` — `tsc -b && vite build`

## Next Steps
1. Replace placeholder copy in `src/data/portfolio.ts` with real details (give the left-rail blurb and `About Me` lead distinct jobs, and add concrete proof points/metrics to projects).
2. Replace `public/resume.txt` with real résumé PDF/file and update `resumeUrl` in `src/data/portfolio.ts`.
3. Optionally review light-mode appearance and mobile/tablet drawer behavior in a live browser.
4. Merge `feature/portfolio-scaffold` when ready.
