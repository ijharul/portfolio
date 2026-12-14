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

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  tech: string[];
  image: string;
  imageAlt: string;
  github: string;
  demo: string;
}

export interface SkillGroup {
  id: "languages" | "frontend" | "backend" | "core";
  category: string;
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
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ijharul-haque.vercel.app";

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
    "Software Engineer Intern at YoForex, Kolkata — building RXM_5 (the marketplace of RTX_5) and the Blog_Forge super-admin portal alongside scalable full-stack web apps. Open for internship and full-time roles.",
  bio: [
    "I engineer production full-stack applications, modular REST APIs, and scalable platforms — currently working as a Software Engineer Intern at YoForex in Kolkata on RXM_5 (the marketplace of RTX_5) and the Blog_Forge blog-generation super-admin portal.",
    "Backed by 350+ DSA and 60+ SQL problems solved on LeetCode alongside strong CS foundations in Java, C++, DBMS, Operating Systems, and Computer Networks, I focus on shipping clean, fast, dependable software.",
  ],
  location: "Kolkata, West Bengal, India",
  shortLocation: "Kolkata, India",
  email: "haqueijharul0786@gmail.com",
  phone: "+91 76349 27980",
  phoneHref: "tel:+917634927980",
  whatsappNumber: "917634927980",
  whatsappUrl:
    "https://wa.me/917634927980?text=Hi%20Ijharul%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect.",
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
  { label: "Education", href: "#education" },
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
      "Shipping production web platforms at YoForex across two core systems: RXM_5 (the marketplace of RTX_5) and the Blog_Forge blog-generation super-admin portal.",
    highlights: [
      "Building RXM_5, the dedicated marketplace of RTX_5 supporting Expert Advisors (trading robots), technical indicators, and signal listings.",
      "Maintained Blog_Forge, a blog-generation super-admin portal for multi-site monitoring, publishing pipelines, and issue tracking.",
      "Engineered dynamic action controls (like, edit, publish), administrative views, and end-to-end REST API state synchronization.",
    ],
    products: [
      {
        name: "RXM_5",
        tagline: "Marketplace of RTX_5",
        status: "Current Project",
        description:
          "Building full-stack marketplace modules for RXM_5 — the dedicated marketplace of RTX_5 — powering discovery, listings, and workflows for Expert Advisors (trading robots), custom technical indicators, and trading signals.",
        highlights: [
          "Developing RXM_5 marketplace views, storefronts, and catalog discovery flows for RTX_5 trading robots (EAs), indicators, and strategy tools.",
          "Implementing user dashboards, marketplace listings, signal subscriptions, and responsive UI workflows.",
          "Integrating modular REST APIs, role-based access control, and scalable backend models.",
        ],
        stack: [
          "React.js",
          "Node.js",
          "Express.js",
          "REST APIs",
          "RXM_5 Marketplace",
          "RTX_5 Ecosystem",
        ],
      },
      {
        name: "Blog_Forge",
        tagline: "Blog Generation Super-Admin Portal",
        status: "Production",
        description:
          "Maintained and extended a centralized super-admin portal managing automated blog generation, multi-site monitoring, content publishing, and issue tracking.",
        highlights: [
          "Maintained multi-site monitoring, automated blog generation queues, and centralized issue tracking.",
          "Built dynamic action controls (like, edit, publish) paired with reliable backend state updates.",
          "Designed and shipped new administrative views and operational dashboards with end-to-end API integration.",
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
      "RXM_5 (RTX_5 Marketplace)",
      "Blog_Forge Super-Admin",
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
    subtitle: "Alumni Association Platform",
    year: "2025",
    description:
      "Full-stack alumni networking portal with role-based access control, event & donation APIs, and live Socket.io chat.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT"],
    image: "/campus-nexus.png",
    imageAlt: "Campus Nexus alumni association platform screenshot",
    github: "https://github.com/ijharul/Campus-Nexus",
    demo: "https://campus-nexus-ten.vercel.app",
  },
  {
    slug: "devflow",
    title: "DevFlow",
    subtitle: "Developer Workflow Workspace",
    year: "2025",
    description:
      "Client-server workspace for drafting system architectures and debugging backend workflows with Google & GitHub OAuth.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "OAuth 2.0"],
    image: "/devflow-ai.png",
    imageAlt: "DevFlow developer platform screenshot",
    github: "https://github.com/ijharul/Devflow-AI",
    demo: "https://devflow-ai-rust.vercel.app",
  },
  {
    slug: "vaultx",
    title: "VaultX",
    subtitle: "Secure Password Manager",
    year: "2025",
    description:
      "Zero-knowledge credential vault using client-side encryption, bcrypt hashing, Google OAuth, auto-lock, and breach checks.",
    tech: ["React.js", "Node.js", "MongoDB", "JWT", "OAuth 2.0", "bcrypt"],
    image: "/vaultx.png",
    imageAlt: "VaultX secure password manager screenshot",
    github: "https://github.com/ijharul/passop",
    demo: "https://passop-flame.vercel.app/",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    items: ["Java", "C++", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    id: "frontend",
    category: "Frontend & UI",
    items: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    id: "backend",
    category: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.io",
      "MongoDB",
      "MySQL",
      "Oracle SQL",
    ],
  },
  {
    id: "core",
    category: "Security, CS & Tools",
    items: [
      "JWT & OAuth 2.0",
      "RBAC & bcrypt",
      "DSA & OOP",
      "DBMS & OS",
      "Computer Networks",
      "Git & GitHub",
      "Docker",
      "Postman",
    ],
  },
];

export const productionSystems = [
  "RXM_5 — Marketplace of RTX_5",
  "Blog_Forge Blog Generation Super-Admin",
  "Multi-Site Admin Dashboards",
  "Real-Time Backend State Sync",
] as const;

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
    heading: "350+ DSA & 60+ SQL",
    subheading: "LeetCode Practice",
    year: "Ongoing",
    detail:
      "Algorithmic problem solving across trees, graphs, DP, and SQL query optimization.",
    url: "https://leetcode.com/u/ijharul/",
    urlLabel: "Verify on LeetCode",
  },
  {
    heading: "Smart India Hackathon 2025",
    subheading: "National Level Finalist",
    year: "2025",
    detail:
      "Selected for the national finale with a full-stack institutional software prototype.",
  },
  {
    heading: "INTRA Hackathon 2024",
    subheading: "2nd Place Winner",
    year: "2024",
    detail:
      "Runner-up in the campus-wide software prototyping competition.",
  },
  {
    heading: "Hacktoberfest 2024",
    subheading: "Level 4 Contributor",
    year: "2024",
    detail:
      "Completed 4+ accepted pull requests across open-source repositories.",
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
    detail: "Certified Course · ML Foundations",
  },
  {
    title: "Software Engineering",
    issuer: "NPTEL",
    detail: "Elite Certification · SDLC & Architecture",
  },
  {
    title: "Generative AI Professional",
    issuer: "Oracle",
    detail: "Oracle Certified Professional",
  },
  {
    title: "Resilience Program",
    issuer: "Nestlé",
    detail: "E-learning Certification · Sep 2026",
  },
];
