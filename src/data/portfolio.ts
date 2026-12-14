export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location?: string;
  type: "Internship" | "Hackathon" | "Open Source";
  current?: boolean;
  summary: string;
  highlights: string[];
  stack?: string[];
}

export type ProjectCategory = "Full Stack" | "Data & Systems";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  description: string;
  highlights: string[];
  tech: string[];
  image?: string;
  imageAlt?: string;
  github: string;
  demo?: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  board: string;
  period: string;
  score: string;
}

export interface AchievementItem {
  title: string;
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
    "Java & C++ Programmer",
    "Software Engineer Intern",
  ],
  tagline:
    "Final-year B.Tech CSE undergraduate and Software Engineer Intern at YoForex, Kolkata — building scalable full-stack applications, REST APIs, and data-backed systems. Open for internship and full-time SDE roles.",
  bio: [
    "I am a final-year Computer Science undergraduate at Techno Main Salt Lake, Kolkata (2023–2027) and currently working as a Software Engineer Intern at YoForex in Kolkata, maintaining multi-site administrative platforms and end-to-end backend workflows.",
    "With 350+ DSA and 60+ SQL problems solved on LeetCode, I build reliable web applications using Java, C++, JavaScript, React, Next.js, Node.js, and SQL/MongoDB — focused on clean API architecture, authentication security, and measurable performance.",
  ],
  location: "Kolkata, West Bengal, India",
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
    label: "DSA Solved",
    detail: "LeetCode algorithms & structures",
  },
  {
    value: "60+",
    label: "SQL Solved",
    detail: "Queries, joins & optimization",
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
    role: "Software Engineer Intern",
    organization: "YoForex",
    period: "Dec 2026 – Present",
    location: "Kolkata, India",
    type: "Internship",
    current: true,
    summary:
      "Maintaining and extending Blog_Forge, a super-admin portal for multi-site monitoring, content operations, and issue tracking.",
    highlights: [
      "Maintained Blog_Forge, a centralized super-admin portal handling multi-site monitoring, publishing workflows, and issue tracking.",
      "Built dynamic action controls (like, edit, publish) synchronized with reliable backend state updates.",
      "Designed and shipped new administrative sections and views with end-to-end REST API integration.",
    ],
    stack: ["React.js", "Node.js", "REST APIs", "Admin Systems"],
  },
  {
    role: "National Level Finalist",
    organization: "Smart India Hackathon 2025",
    period: "2025",
    location: "India",
    type: "Hackathon",
    summary:
      "Reached the national finals of India's flagship engineering hackathon with a production-style full-stack software prototype.",
    highlights: [
      "Architected and delivered an end-to-end web platform addressing real-world institutional workflows under national evaluation.",
      "Collaborated across backend API design, authentication, database modeling, and responsive frontend delivery.",
    ],
    stack: ["MERN Stack", "REST APIs", "RBAC"],
  },
  {
    role: "Level 4 Open Source Contributor",
    organization: "Hacktoberfest 2024",
    period: "2024",
    location: "Remote",
    type: "Open Source",
    summary:
      "Contributed accepted pull requests across community web and developer-tooling repositories using structured Git/GitHub workflows.",
    highlights: [
      "Completed 4+ merged pull requests covering bug fixes, UI improvements, and feature modules.",
      "Followed repository conventions, code reviews, and issue-tracking standards across public codebases.",
    ],
    stack: ["Git", "GitHub", "JavaScript", "React.js"],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "campus-nexus",
    title: "Campus Nexus",
    subtitle: "Alumni Association Platform",
    category: "Full Stack",
    year: "2025",
    featured: true,
    description:
      "Full-stack institutional platform connecting students, alumni, and administrators with event management, mentorship, donations, and real-time messaging.",
    highlights: [
      "Designed modular REST APIs for authentication, events, donations, and alumni directory management.",
      "Implemented JWT authentication with Role-Based Access Control (RBAC) across multiple user roles.",
      "Built real-time Socket.io chat and optimized MongoDB schemas for concurrent queries.",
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
    slug: "devflow-ai",
    title: "DevFlow",
    subtitle: "Developer Workflow & System Design Workspace",
    category: "Full Stack",
    year: "2025",
    featured: true,
    description:
      "Client-server developer workspace for drafting system architectures, debugging backend workflows, and managing cloud deployments.",
    highlights: [
      "Architected full-stack REST services backed by MongoDB Atlas with automated CI/CD on Vercel and Render.",
      "Implemented Google and GitHub OAuth 2.0 authentication with JWT-based session management.",
      "Engineered low-latency API endpoints and clean workflow tooling for architecture reviews.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "OAuth 2.0",
      "REST APIs",
      "CI/CD",
    ],
    image: "/devflow-ai.png",
    imageAlt: "DevFlow developer platform interface screenshot",
    github: "https://github.com/ijharul/Devflow-AI",
    demo: "https://devflow-ai-rust.vercel.app",
  },
  {
    slug: "vaultx",
    title: "VaultX",
    subtitle: "Zero-Knowledge Secure Password Manager",
    category: "Full Stack",
    year: "2025",
    featured: true,
    description:
      "Full-stack credential vault built around client-side encryption, bcrypt hashing, and hardened CRUD APIs for private secret management.",
    highlights: [
      "Secured user accounts with JWT, Google OAuth 2.0, bcrypt password hashing, and client-side encryption.",
      "Built validated REST endpoints for creating, updating, retrieving, and auditing encrypted records.",
      "Added password generation, session auto-lock, and credential breach-detection utilities.",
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
    subtitle: "Real-Time Weather Forecast Application",
    category: "Full Stack",
    year: "2024",
    featured: true,
    description:
      "Responsive weather web application consuming live OpenWeather REST endpoints for real-time temperature, humidity, wind speed, and atmospheric conditions.",
    highlights: [
      "Built city search with input validation and graceful error states for invalid or failed API requests.",
      "Parsed live JSON weather payloads and updated dynamic interface states cleanly across screen sizes.",
      "Deployed on Vercel with continuous GitHub integration.",
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "OpenWeather API", "REST / JSON"],
    image: "/weather.png",
    imageAlt: "SkyCast real-time weather forecast interface showing Kolkata conditions",
    github: "https://github.com/ijharul/Weather-web",
    demo: "https://weather-web-tan-two.vercel.app/",
  },
  {
    slug: "realtime-data-streaming",
    title: "Real-Time Data Streaming Platform",
    subtitle: "Distributed Ingestion & Processing Pipeline",
    category: "Data & Systems",
    year: "2025",
    description:
      "Containerized streaming architecture ingesting live event streams via Apache Kafka and processing distributed workloads with Spark, HDFS, Hive, and Airflow.",
    highlights: [
      "Orchestrated streaming ingestion and batch analytics workflows using Apache Airflow.",
      "Combined Spark processing, Hadoop HDFS storage, and Hive structured querying inside Docker.",
    ],
    tech: [
      "Python",
      "Apache Kafka",
      "Apache Spark",
      "Hadoop HDFS",
      "Hive",
      "Airflow",
      "Docker",
    ],
    github: "https://github.com/ijharul?tab=repositories",
  },
  {
    slug: "scalable-etl-pipeline",
    title: "Scalable ETL Data Pipeline",
    subtitle: "Cloud Batch Transformation & Warehousing",
    category: "Data & Systems",
    year: "2025",
    description:
      "Modular Python and PySpark ETL workflow automating data extraction, validation, transformation, and loading across AWS S3, MongoDB, and Amazon Redshift.",
    highlights: [
      "Scheduled reproducible transformation DAGs with Apache Airflow and distributed PySpark jobs.",
      "Separated operational NoSQL storage (MongoDB) from analytical warehousing (Amazon Redshift).",
    ],
    tech: ["Python", "PySpark", "Apache Airflow", "AWS S3", "MongoDB", "Redshift"],
    github: "https://github.com/ijharul?tab=repositories",
  },
  {
    slug: "retail-sales-analytics",
    title: "Retail & Superstore Analytics Suite",
    subtitle: "BI Dashboard, Python EDA & SQL Analysis",
    category: "Data & Systems",
    year: "2025",
    description:
      "End-to-end business intelligence project combining interactive Power BI DAX dashboards, Python exploratory analysis, and MySQL window-function reporting.",
    highlights: [
      "Built KPI cards, DAX margin measures, and regional drill-downs in Power BI with Power Query.",
      "Paired Pandas/NumPy data cleaning pipelines with structured MySQL cohort and revenue queries.",
    ],
    tech: ["Power BI", "DAX", "Python", "Pandas", "MySQL", "SQL", "Excel"],
    github: "https://github.com/ijharul?tab=repositories",
  },
  {
    slug: "linux-sysadmin-automation",
    title: "Linux SysAdmin & Bash Automation",
    subtitle: "Server Configuration & Operational Tooling",
    category: "Data & Systems",
    year: "2025",
    description:
      "Shell automation suite for Ubuntu Linux servers covering resource monitoring, timestamped backups, user/group permissions, SSH/SFTP, and Apache hosting.",
    highlights: [
      "Authored Bash scripts generating CPU, memory, and disk health reports alongside automated backups.",
      "Configured SSH/SFTP connectivity, file permissions, networking checks, and Apache web serving.",
    ],
    tech: ["Ubuntu Linux", "Bash", "SSH / SFTP", "Apache", "TCP/IP", "Git"],
    github: "https://github.com/ijharul?tab=repositories",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Java", "C++", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Redux", "HTML5", "CSS3"],
  },
  {
    category: "Backend & APIs",
    items: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "Socket.io",
      "Client-Server Architecture",
    ],
  },
  {
    category: "Security & Auth",
    items: [
      "JWT",
      "OAuth 2.0",
      "Role-Based Access Control (RBAC)",
      "bcrypt",
      "Client-Side Encryption",
    ],
  },
  {
    category: "Databases",
    items: ["MongoDB", "MongoDB Atlas", "MySQL", "Oracle SQL", "Database Modeling"],
  },
  {
    category: "Core CS & Testing",
    items: [
      "Data Structures & Algorithms",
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
    category: "Systems, Data & DevOps",
    items: [
      "Linux & Bash",
      "Docker",
      "Git & GitHub",
      "CI/CD",
      "Vercel",
      "Render",
      "Power BI",
      "Pandas & NumPy",
      "Apache Spark & Kafka",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Techno Main Salt Lake, Kolkata",
    board: "MAKAUT",
    period: "Sep 2023 – Jun 2027",
    score: "7.65 / 10 CGPA",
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
    score: "75.5%",
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "350+ DSA & 60+ SQL Problems Solved",
    year: "Ongoing",
    detail:
      "Consistent algorithmic and relational-query problem solving on LeetCode across trees, graphs, dynamic programming, and SQL optimization.",
    url: "https://leetcode.com/u/ijharul/",
    urlLabel: "Verify on LeetCode",
  },
  {
    title: "Smart India Hackathon 2025 — National Level Finalist",
    year: "2025",
    detail:
      "Selected for the national finale after designing and presenting an end-to-end full-stack software prototype.",
  },
  {
    title: "INTRA Hackathon — 2nd Place",
    year: "2024",
    detail:
      "Runner-up in the campus-wide software prototyping competition for building a scalable web platform.",
  },
  {
    title: "Hacktoberfest 2024 — Level 4 Contributor",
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
    detail: "Certified Course · Supervised & Unsupervised Learning Foundations",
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
