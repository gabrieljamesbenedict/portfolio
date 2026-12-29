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
    bio: string[];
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
  name: "Gabriel Loslos",
  role: "Student & Software Developer",
  location: "Muntinlupa, Metro Manila",
  positioning:
    "I build practical software to solve problems I experience; sometimes I build games for fun.",
  email: "gjbmloslos@gmail.com",
  resumeUrl: "./resume.txt",
  profiles: [
    { label: "GitHub", href: "https://github.com/gabrieljamesbenedict", external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gjbmloslos/", external: true },
    { label: "Email", href: "mailto:gjbmloslos@gmail.com" },
  ],
  sections: [
    { id: "about", label: "About Me" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact Me" },
  ],
  about: {
    lead:
      "I'm a student and software developer focused on full-stack application development.",
    bio: [
      "Hello! My name is Gabriel James Benedict M Loslos, and I'm currently a 4th-year Computer Science student in Mapua University.",
      "I like to code; coding has been my interest and hobby since grade school, which started out because I liked playing around in Scratch. Recently, I started to build a lot of side projects to grow my experience in software development.",
      "My go-to language is Java, but I have been using Typescript more often since it gives me a lot of velocity in building software. I'm a full-stack developer, but I prefer doing backend over frontend development.",
    ],
    humanNote:
      "My other hobbies include playing games, watching movies & shows, and reading manga or webtoons. I also like playing Dungeons & Dragons and Magic the Gathering.",
  },
  projects: [
    {
      title: "TaskMaster",
      year: "2025",
      context: "Group project · task management app",
      description:
        "A task management app that lets parents assign and track tasks for their children. Built in Java as a group project for CSS151L and CSS152L.",
      links: [
        { label: "Source", href: "https://github.com/gabrieljamesbenedict/TaskMaster" },
      ],
      stack: ["Java"],
    },
    {
      title: "Talos",
      year: "2026",
      context: "Personal project · server management tool",
      description:
        "A local Minecraft server console and manager web application.",
      links: [
        { label: "Source", href: "https://github.com/gabrieljamesbenedict/talos-mcserver-console" },
      ],
      stack: [],
    },
    {
      title: "Colaborator",
      year: "2026",
      context: "Personal project · developer tool",
      description:
        "Local web console for monitoring Google Colab runtimes, with live GPU, VRAM, RAM, and storage telemetry.",
      links: [
        { label: "Download", href: "https://github.com/gabrieljamesbenedict/colaborator/releases/latest" },
        { label: "Source", href: "https://github.com/gabrieljamesbenedict/colaborator" },
      ],
      stack: ["TypeScript", "Node.js"],
    },
    {
      title: "Rogue Network",
      year: "2026",
      context: "Personal project · peer-to-peer messaging",
      description:
        "Private, local-first P2P text messaging over WebRTC DataChannels. No servers, accounts, or phone numbers; messages are end-to-end encrypted (AES-256-GCM) and signed (ECDSA P-256).",
      links: [
        { label: "Live", href: "https://gabrieljamesbenedict.github.io/rogue-network/" },
        { label: "Download", href: "https://github.com/gabrieljamesbenedict/rogue-network/releases/latest" },
        { label: "Source", href: "https://github.com/gabrieljamesbenedict/rogue-network" },
      ],
      stack: ["TypeScript", "WebRTC", "Web Crypto"],
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "Java", "Kotlin", "Python", "SQL"],
    },
    {
      category: "Frontend",
      items: ["React", "Vite", "Plain CSS"],
    },
    {
      category: "Backend",
      items: ["Spring Boot", "Express.js", "Prisma ORM"],
    },
    {
      category: "Machine Learning",
      items: ["PyTorch", "Ultralytics YOLO", "OpenCV"],
    },
    {
      category: "Tooling",
      items: ["Git", "GitHub Actions", "Docker", "npm"],
    },
    {
      category: "Agentic Coding",
      items: ["Antigravity", "OpenCode"],
    },
  ],
  education: [
    {
      degree: "B.S. in Computer Science",
      school: "Mapua University",
      dates: "2023 – Present",
      details:
        "Relevant coursework: Web Development, Data Structures, Algorithms, Databases, Software Engineering.",
    },
  ],
  contact: {
    prompt:
      "I'm currently open to software engineering internships, entry-level roles, and interesting project collaborations. Feel free to reach out through any of the links below.",
  },
  footer: {
    buildNote: "Built with React, Vite, Plain CSS, and \"Create a portfolio website for me. Make no mistakes.\"",
    sourceLabel: "Source",
    sourceUrl: "https://github.com/example/portfolio",
  },
};
