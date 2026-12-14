export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceProduct {
  name: string;
  tagline: string;
  status: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface ExperienceItem {
  heading: string;
  subheading: string;
  period: string;
  location?: string;
  type: "Internship" | "Hackathon" | "Open Source";
  current?: boolean;
  summary: string;
  highlights: string[];
  products?: ExperienceProduct[];
  stack?: string[];
}

export type ProjectFilterTag = "Full-Stack" | "Security & Auth" | "Real-Time & API";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  domain: string;
  filterTags: ProjectFilterTag[];
  year: string;
  description: string;
  highlights: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  github: string;
  demo: string;
}

export interface SkillGroup {
  id:
    | "languages"
    | "frontend"
    | "backend"
    | "security"
    | "databases"
    | "core-cs"
    | "systems"
    | "tools";
  category: string;
  summary: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  board: string;
  period: string;
  score: string;
  primary?: boolean;
}

export interface AchievementItem {
  heading: string;
  subheading: string;
  year: string;
  detail: string;
  url?: string;
  urlLabel?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  detail: string;
  highlight?: boolean;
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://ijharul.dev";

export const profile = {
  name: "Ijharul Haque",
  initials: "IH",
  role: "Software Engineer & Full-Stack Developer",
  dynamicRoles: [
    "Full-Stack Developer",
    "Backend & API Engineer",
    "Java & C++ Developer",
    "SDE Intern @ YoForex",
  ],
  tagline:
    "Software Engineer Intern at YoForex, Kolkata — building the RTX5 algorithmic trading platform and Blog_Forge super-admin portal alongside scalable full-stack web apps. Open for internship and full-time roles.",
  bio: [
    "I engineer production full-stack applications, modular REST APIs, and scalable admin platforms — currently working as a Software Engineer Intern at YoForex in Kolkata across RTX5 (an MQL5-inspired algorithmic trading & marketplace platform) and the Blog_Forge blog-generation super-admin portal.",
    "Backed by 350+ DSA and 60+ SQL problems solved on LeetCode alongside strong CS fundamentals in Java, C++, DBMS, and System Design, I focus on shipping clean, fast, dependable software.",
  ],
  location: "Kolkata, West Bengal, India",
  shortLocation: "Kolkata, India",
  email: "haqueijharul0786@gmail.com",
  phone: "+91 76349 27980",
  phoneHref: "tel:+917634927980",
  availability: "Open for Internship & Full-Time Roles",
  currentRoleBadge: "Software Engineer Intern · YoForex, Kolkata",
  portrait: "/Ijharul-profile.jpg",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/ijharul",
    linkedin: "https://www.linkedin.com/in/ijharul-haque-896394300/",
    leetcode: "https://leetcode.com/u/ijharul/",
  },
} as const;

export const navItems: NavItem[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export const stats: StatItem[] = [
  {
    value: "350+",
    label: "DSA Problems",
    detail: "Solved on LeetCode",
  },
  {
    value: "60+",
    label: "SQL Problems",
    detail: "Joins, windows & DBMS",
  },
  {
    value: "7.65",
    label: "B.Tech CGPA",
    detail: "CSE · MAKAUT (2023–2027)",
  },
  {
    value: "Top 1%",
    label: "NPTEL Java",
    detail: "Elite + Gold · 96% score",
  },
];

export const experiences: ExperienceItem[] = [
  {
    heading: "Software Engineer Intern",
    subheading: "YoForex",
    period: "Dec 2026 – Present",
    location: "Kolkata, India",
    type: "Internship",
    current: true,
    summary:
      "Shipping production web platforms for YoForex across two flagship systems: building the RTX5 MQL5-inspired algorithmic trading platform and maintaining the Blog_Forge blog-generation super-admin portal.",
    highlights: [
      "Building RTX5, an MQL5-style trading platform & marketplace supporting Expert Advisors (trading robots), technical indicators, and signal workflows.",
      "Maintained Blog_Forge, a blog-generation super-admin portal for multi-site monitoring, publishing pipelines, and issue tracking.",
      "Engineered dynamic action controls (like, edit, publish), administrative views, and end-to-end REST API state synchronization.",
    ],
    products: [
      {
        name: "RTX5",
        tagline: "MQL5-Inspired Algorithmic Trading & Marketplace Platform",
        status: "Current Project",
        description:
          "Developing core full-stack modules for an MQL5-style trading ecosystem built around Expert Advisors (EAs), technical indicators, trading signals, and marketplace discovery.",
        highlights: [
          "Building marketplace views and workflows for trading robots (EAs), custom indicators, and strategy tools.",
          "Implementing trader account dashboards, signal tracking flows, and responsive interactive UI components.",
          "Integrating modular REST APIs, role-based permissions, and clean backend data models for trading utilities.",
        ],
        stack: [
          "React.js",
          "Node.js",
          "Express.js",
          "REST APIs",
          "MQL5-Style Marketplace",
          "Trading Signals & EAs",
        ],
      },
      {
        name: "Blog_Forge",
        tagline: "Blog Generation Super-Admin Portal",
        status: "Production",
        description:
          "Maintained and extended a centralized super-admin portal orchestrating automated blog generation, multi-site monitoring, content publishing, and issue tracking.",
        highlights: [
          "Maintained multi-site monitoring, automated blog generation workflows, and centralized issue tracking.",
          "Built dynamic action controls (like, edit, publish) paired with reliable backend state updates.",
          "Designed and shipped new administrative sections and operational dashboards with end-to-end API integration.",
        ],
        stack: [
          "React.js",
          "Node.js",
          "REST APIs",
          "Super-Admin Portal",
          "Blog Generation CMS",
        ],
      },
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "REST APIs",
      "RTX5 Trading Platform",
      "Blog_Forge Super-Admin",
      "RBAC",
    ],
  },
  {
    heading: "Smart India Hackathon 2025",
    subheading: "National Level Finalist",
    period: "2025",
    location: "India",
    type: "Hackathon",
    summary:
      "Selected for the national finale of India's flagship engineering hackathon with a production-style full-stack software prototype.",
    highlights: [
      "Architected and delivered an end-to-end web platform addressing real-world institutional workflows under national evaluation.",
      "Owned backend API design, JWT role-based access control, MongoDB schema modeling, and responsive frontend delivery.",
    ],
    stack: ["MERN Stack", "REST APIs", "JWT / RBAC", "MongoDB"],
  },
  {
    heading: "Hacktoberfest 2024",
    subheading: "Level 4 Open Source Contributor",
    period: "2024",
    location: "Remote",
    type: "Open Source",
    summary:
      "Contributed accepted pull requests across community web and developer-tooling repositories using collaborative Git workflows.",
    highlights: [
      "Completed 4+ merged pull requests covering bug fixes, UI refinements, and modular feature additions.",
      "Followed strict code review standards, branching conventions, and issue-tracking workflows across public codebases.",
    ],
    stack: ["Git", "GitHub", "JavaScript", "React.js"],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "campus-nexus",
    title: "Campus Nexus",
    subtitle: "Alumni Association & Networking Platform",
    domain: "campus-nexus-ten.vercel.app",
    filterTags: ["Full-Stack", "Security & Auth", "Real-Time & API"],
    year: "2025",
    description:
      "Full-stack institutional platform connecting students, alumni, and administrators with events, mentorship directories, donation workflows, and live messaging.",
    highlights: [
      "Designed modular REST APIs powering authentication, events, donations, and alumni profiles.",
      "Implemented JWT authentication with Role-Based Access Control (RBAC) across student, alumni, and admin roles.",
      "Built real-time Socket.io chat and tuned MongoDB schemas for responsive concurrent queries.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "JWT / RBAC",
      "Tailwind CSS",
    ],
    image: "/campus-nexus.png",
    imageAlt: "Campus Nexus alumni association platform interface screenshot",
    github: "https://github.com/ijharul/Campus-Nexus",
    demo: "https://campus-nexus-ten.vercel.app/login",
  },
  {
    slug: "devflow",
    title: "DevFlow",
    subtitle: "Developer Workflow & System Architecture Workspace",
    domain: "devflow-ai-rust.vercel.app",
    filterTags: ["Full-Stack", "Security & Auth"],
    year: "2025",
    description:
      "Client-server developer workspace built for drafting system architectures, debugging backend workflows, and managing cloud-deployed web services.",
    highlights: [
      "Architected scalable REST APIs backed by MongoDB Atlas and deployed across Vercel and Render.",
      "Implemented Google and GitHub OAuth 2.0 login flows with JWT-backed session handling.",
      "Optimized backend endpoints and response formatting for crisp, low-latency interactive sessions.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "OAuth 2.0",
      "REST APIs",
      "Vercel",
    ],
    image: "/devflow-ai.png",
    imageAlt: "DevFlow developer platform interface screenshot",
    github: "https://github.com/ijharul/Devflow-AI",
    demo: "https://devflow-ai-rust.vercel.app",
  },
  {
    slug: "vaultx",
    title: "VaultX",
    subtitle: "Zero-Knowledge Encrypted Password Manager",
    domain: "passop-flame.vercel.app",
    filterTags: ["Full-Stack", "Security & Auth"],
    year: "2025",
    description:
      "Security-first credential vault combining client-side encryption, bcrypt hashing, and validated CRUD APIs for private password storage and auditing.",
    highlights: [
      "Protected user vaults with client-side encryption, JWT sessions, Google OAuth 2.0, and bcrypt hashing.",
      "Built modular REST endpoints for encrypted record creation, updates, retrieval, and access validation.",
      "Engineered strong password generation, inactivity auto-lock, and credential breach checks.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Google OAuth",
      "bcrypt",
    ],
    image: "/vaultx.png",
    imageAlt: "VaultX secure password manager interface screenshot",
    github: "https://github.com/ijharul/VaultX",
    demo: "https://passop-flame.vercel.app/",
  },
  {
    slug: "skycast",
    title: "SkyCast",
    subtitle: "Real-Time Weather Forecast Web App",
    domain: "weather-web-tan-two.vercel.app",
    filterTags: ["Real-Time & API"],
    year: "2024",
    description:
      "Fast, responsive weather application consuming live OpenWeather REST endpoints for real-time temperature, humidity, wind speed, and city conditions.",
    highlights: [
      "Implemented city search with input validation and graceful error handling for invalid or failed API calls.",
      "Parsed live JSON payloads and rendered dynamic weather states across mobile and desktop screens.",
      "Shipped as a clean zero-bloat web app deployed on Vercel with GitHub integration.",
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "OpenWeather API", "REST / JSON"],
    image: "/weather.png",
    imageAlt: "SkyCast real-time weather forecast interface showing Kolkata conditions",
    github: "https://github.com/ijharul/Weather-web",
    demo: "https://weather-web-tan-two.vercel.app/",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    summary: "Core programming & query languages",
    items: ["Java", "C++", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    id: "frontend",
    category: "Frontend",
    summary: "Component UI & responsive styling",
    items: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    id: "backend",
    category: "Backend & APIs",
    summary: "Server architecture & real-time systems",
    items: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "Socket.io",
      "Client-Server Architecture",
    ],
  },
  {
    id: "security",
    category: "Security & Auth",
    summary: "Identity, encryption & access control",
    items: [
      "JWT",
      "OAuth 2.0",
      "RBAC",
      "bcrypt",
      "Client-Side Encryption",
    ],
  },
  {
    id: "databases",
    category: "Databases",
    summary: "Relational & document persistence",
    items: ["MongoDB", "MongoDB Atlas", "MySQL", "Oracle SQL", "Schema Modeling"],
  },
  {
    id: "core-cs",
    category: "Core CS & Testing",
    summary: "Foundations & reliability practices",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "System Design",
      "SDLC",
      "API Testing (Postman)",
    ],
  },
  {
    id: "systems",
    category: "Product Systems",
    summary: "Production platforms built at YoForex",
    items: [
      "RTX5 Trading Platform (MQL5-Style)",
      "Blog Generation Super-Admin",
      "Trading Marketplace & Signals UI",
      "Multi-Site Admin Dashboards",
      "Content Publishing Workflows",
      "Backend State Sync",
    ],
  },
  {
    id: "tools",
    category: "Tools & Cloud",
    summary: "Version control, containers & hosting",
    items: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Vercel", "Render"],
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Techno Main Salt Lake, Kolkata",
    board: "MAKAUT",
    period: "Sep 2023 – Jun 2027",
    score: "7.65 / 10 CGPA",
    primary: true,
  },
  {
    degree: "Class XII (Higher Secondary)",
    institution: "Urdu College, Gopalganj, Bihar",
    board: "BSEB",
    period: "2021 – 2022",
    score: "79.2%",
  },
  {
    degree: "Class X (Secondary)",
    institution: "Transcendence International School, Chakia, Bihar",
    board: "CBSE",
    period: "2020",
    score: "75.6%",
  },
];

export const achievements: AchievementItem[] = [
  {
    heading: "350+ DSA & 60+ SQL Problems",
    subheading: "LeetCode Competitive Practice",
    year: "Ongoing",
    detail:
      "Consistent algorithmic and SQL problem solving across trees, graphs, dynamic programming, and query optimization.",
    url: "https://leetcode.com/u/ijharul/",
    urlLabel: "Verify Profile on LeetCode",
  },
  {
    heading: "Smart India Hackathon 2025",
    subheading: "National Level Finalist",
    year: "2025",
    detail:
      "Selected for the national finale after designing and presenting an end-to-end full-stack software prototype.",
  },
  {
    heading: "INTRA Hackathon 2024",
    subheading: "2nd Place Winner",
    year: "2024",
    detail:
      "Runner-up in the campus-wide software prototyping competition for building a scalable web platform.",
  },
  {
    heading: "Hacktoberfest 2024",
    subheading: "Level 4 Open Source Contributor",
    year: "2024",
    detail:
      "Recognized for 4+ accepted pull requests across open-source GitHub repositories.",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    detail: "Elite + Gold · Top 1% Nationally · Score: 96%",
    highlight: true,
  },
  {
    title: "Database Management Systems",
    issuer: "NPTEL",
    detail: "Elite + Top 5% Nationally · Score: 75%",
    highlight: true,
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "NPTEL",
    detail: "Certified Course · Supervised & Unsupervised ML Foundations",
  },
  {
    title: "Software Engineering",
    issuer: "NPTEL",
    detail: "Elite Certification · SDLC & Architecture Principles",
  },
  {
    title: "Oracle Certified Generative AI Professional",
    issuer: "Oracle",
    detail: "Cloud & Modern Application Certification",
  },
  {
    title: "Resilience — E-learning Program",
    issuer: "Nestlé",
    detail: "Issued Sep 2026",
  },
];
