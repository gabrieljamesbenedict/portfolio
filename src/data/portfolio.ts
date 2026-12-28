export interface ProfileLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavSection {
  id: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  title: string;
  year: string;
  context: string;
  description: string;
  links: ProjectLink[];
  stack: string[];
  image?: {
    src: string;
    alt: string;
  };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  dates: string;
  details: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  location: string;
  positioning: string;
  email: string;
  resumeUrl: string;
  profiles: ProfileLink[];
  sections: NavSection[];
  about: {
    lead: string;
    bio: string;
    humanNote: string;
  };
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  contact: {
    prompt: string;
  };
  footer: {
    buildNote: string;
    sourceLabel: string;
    sourceUrl: string;
  };
}

export const portfolioData: PortfolioData = {
  name: 'John Doe',
  role: 'Software Developer',
  location: 'City, Country',
  positioning:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
  email: 'john.doe@example.com',
  resumeUrl: '/resume.txt',
  profiles: [
    { label: 'GitHub', href: 'https://github.com/example', external: true },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/example', external: true },
    { label: 'Email', href: 'mailto:john.doe@example.com' },
  ],
  sections: [
    { id: 'about', label: 'About Me' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact Me' },
  ],
  about: {
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.',
    bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    humanNote:
      'Outside of code, lorem ipsum dolor sit amet, consectetur adipiscing elit—sed cursus ante dapibus diam.',
  },
  projects: [
    {
      title: 'Project Alpha',
      year: '2026',
      context: 'Personal project — web application',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
      links: [
        { label: 'Live Demo', href: 'https://example.com/alpha' },
        { label: 'Source', href: 'https://github.com/example/alpha' },
        { label: 'Write-up', href: 'https://example.com/alpha-notes' },
      ],
      stack: ['TypeScript', 'React', 'Vite', 'CSS'],
      image: {
        src: '/images/project-placeholder.jpg',
        alt: 'Preview of Project Alpha web application',
      },
    },
    {
      title: 'Project Beta',
      year: '2026',
      context: 'Coursework capstone — CLI tool',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      links: [
        { label: 'Source', href: 'https://github.com/example/beta' },
        { label: 'Write-up', href: 'https://example.com/beta-notes' },
      ],
      stack: ['Node.js', 'TypeScript', 'SQLite'],
      image: {
        src: '/images/project-placeholder.jpg',
        alt: 'Preview of Project Beta CLI tool',
      },
    },
    {
      title: 'Project Gamma',
      year: '2025',
      context: 'Open-source experiment — static site',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint occaecat cupidatat non proident.',
      links: [
        { label: 'Live Demo', href: 'https://example.com/gamma' },
        { label: 'Source', href: 'https://github.com/example/gamma' },
      ],
      stack: ['HTML', 'CSS', 'JavaScript'],
      image: {
        src: '/images/project-placeholder.jpg',
        alt: 'Preview of Project Gamma static site',
      },
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'],
    },
    {
      category: 'Frontend',
      items: ['React', 'Vite', 'Semantic HTML', 'Accessibility (WCAG)'],
    },
    {
      category: 'Tools & Workflow',
      items: ['Git', 'GitHub', 'VS Code', 'Node.js', 'npm'],
    },
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      school: 'State University',
      dates: '2022 – 2026',
      details:
        'Relevant coursework: Data Structures, Algorithms, Operating Systems, Databases, Software Engineering.',
    },
  ],
  contact: {
    prompt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. The best way to reach me is by email.',
  },
  footer: {
    buildNote: 'Built with React, Vite, TypeScript, and plain CSS.',
    sourceLabel: 'Source',
    sourceUrl: 'https://github.com/example/portfolio',
  },
};
