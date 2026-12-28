export interface ContactLinks {
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  github: string;
}

export interface Bio {
  name: string;
  role: string;
  location: string;
  shortIntro: string;
  contact: ContactLinks;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Project {
  title: string;
  summary: string;
  techStack: string[];
  repoUrl: string;
  liveUrl: string;
}

export type CredentialCategory = "backend" | "frontend" | "assessments";

export interface Credential {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: CredentialCategory;
  assetPath: string;
}

export const bio: Bio = {
  name: "Rochan H. Patwardhan",
  role: "Backend Engineering Intern / Entry-Level Developer",
  location: "MH, India",
  shortIntro:
    "Entry-level developer focused on backend services, cloud scaling, automated data engines, and full-stack Python and web applications.",
  contact: {
    email: "[REDACTED_EMAIL]",
    phone: "[REDACTED_PHONE]",
    address: "[REDACTED_ADDRESS]",
    linkedin: "https://www.linkedin.com/in/rhp99/",
    github: "https://github.com/gol-den-name",
  },
};

export const skills: SkillCategory[] = [
  {
    category: "Backend Infrastructure",
    items: [
      "Python Core (OOPs, data types)",
      "Django",
      "Node.js Core",
      "Express.js",
      "Java Standard SDK",
      "C",
      "C++",
    ],
  },
  {
    category: "Databases & Analytics",
    items: [
      "SQL (complex subqueries, indexing, inner/outer joins)",
      "SQLite",
      "MongoDB",
      "MariaDB",
      "Firebase Realtime / JSON handling",
      "Power BI",
    ],
  },
  {
    category: "Frontend Capabilities",
    items: [
      "Semantic HTML5",
      "CSS3 (Flexbox & Grid)",
      "Bootstrap 5",
      "ES6 JavaScript (DOM manipulation)",
      "jQuery",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Little Lemon Restaurant Web App",
    summary:
      "Dynamic restaurant web platform with custom view templates, URL routing, database models, and server-side asset rendering.",
    techStack: ["Python", "Django", "SQLite", "HTML5", "CSS3"],
    repoUrl: "https://github.com/gol-den-name/little-lemon-project-django",
    liveUrl: "[PLACEHOLDER_LIVE_URL]",
  },
  {
    title: "Online Book Shopping Web-System",
    summary:
      "E-commerce web application supporting book catalogs, user sessions, and document storage workflows.",
    techStack: ["Python", "Django", "MongoDB", "ES6 JS"],
    repoUrl: "https://github.com/gol-den-name/bookstore-python",
    liveUrl: "[PLACEHOLDER_LIVE_URL]",
  },
  {
    title: "Online E-Selling Platform",
    summary:
      "Merchant-focused storefront application enabling standard digital catalog and shopping workflows.",
    techStack: ["JavaScript", "HTML", "PHP", "MariaDB"],
    repoUrl: "https://github.com/gol-den-name/online-shopping-system-web",
    liveUrl: "[PLACEHOLDER_LIVE_URL]",
  },
  {
    title: "Doctor's OPD Client & Host Infrastructure",
    summary:
      "Android application split into physician interfaces and patient scheduling panels tracking live clinic queues.",
    techStack: ["Java Core", "Android SDK", "Firebase Realtime"],
    repoUrl: "https://github.com/gol-den-name/doctors-appointment",
    liveUrl: "[PLACEHOLDER_LIVE_URL]",
  },
  {
    title: "Spotify Music Dashboard Clone",
    summary:
      "Lightweight frontend audio player handling track queues, array parsing, shuffle routines, and responsive layouts.",
    techStack: ["Vanilla JS", "CSS Grid", "HTML5"],
    repoUrl: "https://github.com/gol-den-name/pet-spotify-project",
    liveUrl: "[PLACEHOLDER_LIVE_URL]",
  },
  {
    title: "Optimized Static Web Portfolio",
    summary:
      "Zero-framework static portfolio built with semantic HTML5, CSS custom properties, Bootstrap 5, and vanilla JS for GitHub Pages.",
    techStack: ["HTML5", "CSS Variables", "Bootstrap 5", "JS"],
    repoUrl: "[PLACEHOLDER_REPO_URL]",
    liveUrl: "[PLACEHOLDER_LIVE_URL]",
  },
];

export const credentials: Credential[] = [
  {
    id: 1,
    title: "TCS National Qualifier Test (NQT)",
    issuer: "Tata Consultancy Services",
    date: "Aug 2026",
    category: "assessments",
    assetPath: "/images/certs/tcs_nqt_cet.png",
  },
  {
    id: 2,
    title: "Advanced Python Engine Routing",
    issuer: "PrepInsta Prime",
    date: "Sept 2024",
    category: "backend",
    assetPath: "/images/certs/Python.png",
  },
  {
    id: 3,
    title: "Relational Database Infrastructure (SQL)",
    issuer: "PrepInsta Prime",
    date: "Jan 2025",
    category: "backend",
    assetPath: "/images/certs/SQL.png",
  },
  {
    id: 4,
    title: "JavaScript Algorithms & ES6 Syntaxes",
    issuer: "freeCodeCamp Verification",
    date: "June 2025",
    category: "frontend",
    assetPath: "/images/certs/javascript.png",
  },
  {
    id: 5,
    title: "NodeJS Backend Runtime Operations",
    issuer: "PrepInsta Prime",
    date: "Jan 2025",
    category: "backend",
    assetPath: "/images/certs/nodeJs.png",
  },
  {
    id: 6,
    title: "Semantic Markup Engine (HTML5)",
    issuer: "PrepInsta Prime",
    date: "Mar 2025",
    category: "frontend",
    assetPath: "/images/certs/HTML.png",
  },
  {
    id: 7,
    title: "Advanced Styling Architectures (CSS3)",
    issuer: "PrepInsta Prime",
    date: "Mar 2025",
    category: "frontend",
    assetPath: "/images/certs/CSS.png",
  },
  {
    id: 8,
    title: "Dynamic UI Formatting (CSS Flexbox)",
    issuer: "PrepInsta Prime",
    date: "Apr 2025",
    category: "frontend",
    assetPath: "/images/certs/Flexbox.png",
  },
  {
    id: 9,
    title: "Fluid Grid Scaffolding (Bootstrap 5)",
    issuer: "PrepInsta Prime",
    date: "Apr 2025",
    category: "frontend",
    assetPath: "/images/certs/bootstrap.png",
  },
  {
    id: 10,
    title: "DOM Animation Scripts (jQuery Framework)",
    issuer: "PrepInsta Prime",
    date: "June 2025",
    category: "frontend",
    assetPath: "/images/certs/jQuery.png",
  },
  {
    id: 11,
    title: "Business Intelligence Systems & Power BI",
    issuer: "PrepInsta Prime",
    date: "Nov 2024",
    category: "backend",
    assetPath: "/images/certs/Power BI.png",
  },
  {
    id: 12,
    title: "Foundational Algorithmic Coding in Python",
    issuer: "PrepInsta Prime",
    date: "Apr 2025",
    category: "backend",
    assetPath: "/images/certs/basic coding in python.png",
  },
];
