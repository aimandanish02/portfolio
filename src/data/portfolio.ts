import { Cloud, Code2, Server, Users, type LucideIcon } from "lucide-react";
import type { BrandSlug } from "./brandIcons";

/**
 * Single source of truth for the portfolio's content. Sections read from here
 * so copy changes never require touching layout code.
 */

export const profile = {
  name: "Aiman Danish",
  role: "Software Engineer",
  tagline:
    "Full-stack engineer building scalable web and mobile platforms with React, Next.js, React Native, Go, and Laravel — from API design to production deployment.",
  location: "Malaysia",
  /** Shown under "Based in" so recruiters anywhere in Malaysia know you're available. */
  openTo: "Open to roles across Malaysia & remote",
  email: "aimandanish955@gmail.com",
  phone: "+60 16-221 9666",
  phoneHref: "tel:+60162219666",
  linkedin: "https://www.linkedin.com/in/aimandanish02",
  linkedinHandle: "aimandanish02",
  github: "https://github.com/aimandanish02",
  githubHandle: "aimandanish02",
  available: true,
  /** Where the globe marker sits (general Malaysia / Klang Valley). Never shown as text. */
  coordinates: { lat: 3.139, lng: 101.6869 },
} as const;

/** The About intro card: a large scroll-revealed statement, then a supporting paragraph. */
export const aboutCopy = {
  statement:
    "I'm a Malaysia-based software engineer, currently building the Eco-Shop Smart Club loyalty app at Revenue Monster after leading full-stack delivery at iPen Sdn. Bhd.",
  body:
    "Over the past few years I've shipped production web and mobile apps with React.js, Next.js, Expo, and Laravel, built Go and Express.js backends, deployed and hardened infrastructure on DigitalOcean with Laravel Forge, and mentored junior developers through code review.",
};

/** Phrases cycled in the hero tagline: "I build ___". */
export const heroRotatingWords = [
  "scalable web platforms",
  "cross-platform mobile apps",
  "API-first products",
  "AI-driven tools",
  "pixel-perfect interfaces",
];

export const accents = {
  sky: "#38bdf8",
  indigo: "#818cf8",
  purple: "#a855f7",
  cyan: "#22d3ee",
  pink: "#f472b6",
  amber: "#facc15",
  emerald: "#34d399",
} as const;

export const navItems = [
  { label: "home", href: "#hero", rotation: -8, hoverStyles: { bgColor: accents.sky, textColor: "#05060f" } },
  { label: "about", href: "#about", rotation: 8, hoverStyles: { bgColor: accents.purple, textColor: "#ffffff" } },
  { label: "skills", href: "#skills", rotation: -8, hoverStyles: { bgColor: accents.cyan, textColor: "#05060f" } },
  { label: "experience", href: "#experience", rotation: 8, hoverStyles: { bgColor: accents.pink, textColor: "#05060f" } },
  { label: "projects", href: "#projects", rotation: -8, hoverStyles: { bgColor: accents.amber, textColor: "#05060f" } },
  { label: "contact", href: "#contact", rotation: 8, hoverStyles: { bgColor: accents.emerald, textColor: "#05060f" } },
];

export const progressSections = [
  { id: "hero", label: "Home", color: accents.sky },
  { id: "workstation", label: "Setup", color: accents.indigo },
  { id: "about", label: "About", color: accents.purple },
  { id: "skills", label: "Skills", color: accents.cyan },
  { id: "experience", label: "Experience", color: accents.pink },
  { id: "projects", label: "Projects", color: accents.amber },
  { id: "contact", label: "Contact", color: accents.emerald },
];

/**
 * A Simple Icons slug, or one of the stand-in glyphs in `site/BrandIcon.tsx` for tools Simple Icons
 * has no mark for (AWS, Java, VS Code, SQLyog → "database", Microsoft Clarity → "clarity").
 */
export type IconSlug = BrandSlug | "aws" | "java" | "vscode" | "database" | "clarity";

export type Tech = { name: string; icon: IconSlug };

export const techStack: Tech[] = [
  { name: "React.js", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "React Native", icon: "react" },
  { name: "Expo", icon: "expo" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "HTML", icon: "html5" },
  { name: "CSS", icon: "css" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Go", icon: "go" },
  { name: "Laravel", icon: "laravel" },
  { name: "PHP", icon: "php" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "Express.js", icon: "express" },
  { name: "Python", icon: "python" },
  { name: "Java", icon: "java" },
  { name: "Dart", icon: "dart" },
  { name: "MySQL", icon: "mysql" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "SQLite", icon: "sqlite" },
  { name: "Firebase", icon: "firebase" },
  { name: "Supabase", icon: "supabase" },
  { name: "IPFS", icon: "ipfs" },
  { name: "Strapi", icon: "strapi" },
  { name: "WordPress", icon: "wordpress" },
  { name: "HMS Core", icon: "huawei" },
  { name: "AWS", icon: "aws" },
  { name: "DigitalOcean", icon: "digitalocean" },
  { name: "Cloudflare", icon: "cloudflare" },
  { name: "Sentry", icon: "sentry" },
  { name: "Google Analytics", icon: "googleanalytics" },
  { name: "Microsoft Clarity", icon: "clarity" },
  { name: "Docusaurus", icon: "docusaurus" },
  { name: "Postman", icon: "postman" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "GitLab", icon: "gitlab" },
  { name: "Bitbucket", icon: "bitbucket" },
  { name: "VS Code", icon: "vscode" },
  { name: "XAMPP", icon: "xampp" },
  { name: "Laragon", icon: "laragon" },
  { name: "SQLyog", icon: "database" },
  { name: "MySQL Workbench", icon: "mysql" },
];

export type SkillGroup = { label: string; blurb: string; items: Tech[] };

/** Shown two per row on sm+, so neighbours are kept to similar lengths. */
export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    blurb: "Interfaces that feel fast",
    items: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "HTML & CSS", icon: "html5" },
    ],
  },
  {
    label: "Mobile",
    blurb: "One codebase, iOS & Android",
    items: [
      { name: "Expo", icon: "expo" },
      { name: "React Native", icon: "react" },
      { name: "Dart", icon: "dart" },
      { name: "Firebase (FCM, Crashlytics)", icon: "firebase" },
      { name: "HMS Core", icon: "huawei" },
      { name: "Google Play Console", icon: "googleplay" },
      { name: "Apple Developer", icon: "appstore" },
    ],
  },
  {
    label: "Backend",
    blurb: "Services that hold up in production",
    items: [
      { name: "Go", icon: "go" },
      { name: "Laravel", icon: "laravel" },
      { name: "PHP", icon: "php" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express.js", icon: "express" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
    ],
  },
  {
    label: "Cloud, Ops & Analytics",
    blurb: "Shipped, monitored, measured",
    items: [
      { name: "DigitalOcean", icon: "digitalocean" },
      { name: "Laravel Forge", icon: "laravel" },
      { name: "AWS (EC2, S3, IAM)", icon: "aws" },
      { name: "Cloudflare (Wrangler)", icon: "cloudflare" },
      { name: "Sentry", icon: "sentry" },
      { name: "Google Analytics", icon: "googleanalytics" },
      { name: "Microsoft Clarity", icon: "clarity" },
    ],
  },
  {
    label: "Data & CMS",
    blurb: "Storage that scales",
    items: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Firestore", icon: "firebase" },
      { name: "Supabase", icon: "supabase" },
      { name: "IPFS", icon: "ipfs" },
      { name: "Strapi", icon: "strapi" },
      { name: "WordPress", icon: "wordpress" },
    ],
  },
  {
    label: "APIs & Tooling",
    blurb: "APIs that stay documented",
    items: [
      { name: "REST · OpenAPI · Redoc", icon: "openapiinitiative" },
      { name: "Docusaurus", icon: "docusaurus" },
      { name: "Postman", icon: "postman" },
      { name: "Git & GitHub", icon: "github" },
      { name: "GitLab & Bitbucket", icon: "gitlab" },
      { name: "VS Code", icon: "vscode" },
      { name: "XAMPP & Laragon", icon: "xampp" },
      { name: "MySQL Workbench", icon: "mysql" },
      { name: "SQLyog", icon: "database" },
    ],
  },
];

/** Rings of the skills orbit, innermost first. */
export const orbitRings: { icons: Tech[]; duration: number; reverse?: boolean }[] = [
  {
    duration: 28,
    icons: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Expo", icon: "expo" },
    ],
  },
  {
    duration: 42,
    reverse: true,
    icons: [
      { name: "Laravel", icon: "laravel" },
      { name: "Go", icon: "go" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express", icon: "express" },
      { name: "PHP", icon: "php" },
      { name: "JavaScript", icon: "javascript" },
      { name: "OpenAPI", icon: "openapiinitiative" },
    ],
  },
  {
    duration: 60,
    icons: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Firebase", icon: "firebase" },
      { name: "Supabase", icon: "supabase" },
      { name: "DigitalOcean", icon: "digitalocean" },
      { name: "AWS", icon: "aws" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Strapi", icon: "strapi" },
      { name: "Cloudflare", icon: "cloudflare" },
    ],
  },
];

export type Job = {
  period: string;
  title: string;
  company: string;
  location: string;
  /** Two-letter badge shown in the timeline. */
  monogram: string;
  current?: boolean;
  stack: string[];
  bullets: string[];
};

export const experience: Job[] = [
  {
    period: "Jan 2026 — Present",
    title: "Software Engineer",
    company: "Revenue Monster",
    location: "Malaysia",
    monogram: "RM",
    current: true,
    stack: ["Expo", "React Native", "Go", "Next.js", "OpenAPI", "Redoc"],
    bullets: [
      "Developed and maintained the Eco-Shop Smart Club loyalty mobile app (Expo / React Native), a Go backend, and an internal admin portal built with Next.js.",
      "Developed and maintained API documentation.",
    ],
  },
  {
    period: "May 2025 — Dec 2025",
    title: "Junior Lead Web Developer",
    company: "iPen Sdn. Bhd.",
    location: "Seri Kembangan, Selangor",
    monogram: "iP",
    stack: ["React.js", "Next.js", "Laravel", "Express.js", "DigitalOcean"],
    bullets: [
      "Developed and maintained full-stack applications using React.js, Next.js, Laravel, Express.js, WordPress and RESTful APIs to deliver scalable solutions.",
      "Deployed and managed production environments on DigitalOcean with Laravel Forge, ensuring secure, reliable, and optimized performance.",
      "Led code reviews, mentored junior developers, and collaborated with stakeholders to translate requirements into technical solutions.",
    ],
  },
  {
    period: "Mar 2025 — May 2025",
    title: "Degree Intern — Web Developer",
    company: "iPen Sdn. Bhd.",
    location: "Seri Kembangan, Selangor",
    monogram: "iP",
    stack: ["React.js", "Laravel", "Strapi", "Tailwind CSS"],
    bullets: [
      "Built web applications with React.js and Laravel, gaining hands-on experience in full-stack development.",
      "Supported integration of Strapi CMS and contributed to basic RESTful API implementations.",
      "Helped with deployment tasks on DigitalOcean using Laravel Forge, while implementing UI components with Tailwind CSS.",
    ],
  },
  {
    period: "Sep 2022 — Feb 2023",
    title: "Diploma Intern — Management Information System",
    company: "Kaneka Malaysia Sdn. Bhd.",
    location: "Kuantan, Pahang",
    monogram: "KM",
    stack: ["IT Systems", "R&D"],
    bullets: [
      "Fulfilled tasks assigned by supervisors, including research and development of IT-focused solutions.",
      "Proposed ideas to streamline processes and presented a final project at the internship's conclusion.",
      "Gained hands-on experience with IT systems in a corporate environment.",
    ],
  },
];

export type ProjectIcon = "smartphone" | "sprout" | "users" | "layout" | "globe" | "leaf" | "shopping" | "shield" | "boxes";

export type Project = {
  title: string;
  description: string;
  /** Short label shown on the generated cover. */
  category: string;
  icon: ProjectIcon;
  stack: string[];
  status?: string;
  /**
   * Card size in the projects grid. "featured": full width on lg (two columns on sm) with the
   * "Featured project" badge and border beam. "wide": two columns on lg. Keep the grid full:
   * with one of each, the remaining card count must stay a multiple of 3 on lg and even on sm.
   */
  size?: "featured" | "wide";
  /** Decorative skeleton drawn on the cover instead of the domain icon. */
  mock?: "phone" | "dashboard";
};

export const projects: Project[] = [
  {
    title: "Eco-Shop Smart Club",
    description:
      "Loyalty mobile app for Eco-Shop Smart Club members, built at Revenue Monster with Expo / React Native on a Go backend, plus an internal Next.js admin portal for the team running it.",
    category: "Loyalty app",
    icon: "smartphone",
    stack: ["Expo", "React Native", "Go", "Next.js"],
    status: "Ongoing",
    size: "featured",
    mock: "phone",
  },
  {
    title: "FagroX App",
    description:
      "AI-driven agriculture platform integrating weather forecasts, crop analytics, and market access tools — helping farmers plan, grow, and sell from one dashboard.",
    category: "AgriTech platform",
    icon: "sprout",
    stack: ["Next.js", "AI", "REST"],
    status: "Ongoing",
    size: "wide",
    mock: "dashboard",
  },
  { title: "iPen HR System", category: "HR system", icon: "users", description: "Full-stack HR management system covering employee records, leave, and payroll workflows.", stack: ["Laravel", "React.js", "MySQL"] },
  { title: "FagroX CMS", category: "Headless CMS", icon: "layout", description: "Strapi-based CMS backend powering content for fagrox.com.", stack: ["Strapi", "Node.js"] },
  { title: "FagroX", category: "Landing site", icon: "globe", description: "Official landing site highlighting digital agriculture solutions and farmer onboarding.", stack: ["Next.js", "Tailwind CSS"] },
  { title: "Phytob", category: "Corporate site", icon: "leaf", description: "Responsive corporate website for a health and wellness brand.", stack: ["WordPress", "PHP"] },
  { title: "Hekha", category: "E-commerce", icon: "shopping", description: "Clothing brand storefront with a modern UI/UX pass end to end.", stack: ["Next.js", "Tailwind CSS"] },
  { title: "E-Certificate Management System", category: "Blockchain", icon: "shield", description: "Blockchain-based certificate storage using Laravel and IPFS for tamper-proof verification.", stack: ["Laravel", "IPFS", "Blockchain"] },
  { title: "Hardware Inventory System", category: "Internal tool", icon: "boxes", description: "Inventory tracking system for hardware assets with reporting and stock movement history.", stack: ["Laravel", "MySQL"] },
];

export const stats = [
  { value: 4, suffix: "", label: "Roles held" },
  { value: projects.length, suffix: "", label: "Projects built" },
  { value: techStack.length, suffix: "", label: "Technologies" },
  { value: 3, suffix: "×", label: "Dean's List" },
];

export const velocityTexts = [
  "FULL-STACK ENGINEER · REACT · NEXT.JS · REACT NATIVE · GO · LARAVEL ·",
  "API DESIGN · MOBILE APPS · CLOUD DEPLOYMENT · UI ENGINEERING ·",
];

export type Education = { degree: string; school: string; cgpa: string; honors: string };

/** Most recent first. Dean's List: degree Oct 2023; diploma Feb 2021 & Feb 2022. */
export const education: Education[] = [
  { degree: "BCS (Hons.) Netcentric Computing", school: "Universiti Teknologi MARA", cgpa: "3.44", honors: "Dean's List" },
  { degree: "Diploma in Computer Science", school: "Universiti Teknologi MARA", cgpa: "3.54", honors: "2× Dean's List" },
];

/** Topics shown as chips on the About intro card. */
export const focusAreas = ["Full-stack web", "Mobile apps", "AI-driven platforms", "API design", "Code review & mentoring"];

export const facts = [
  { label: "Current", value: "Software Engineer · Revenue Monster" },
  { label: "Based in", value: profile.location },
  { label: "Education", value: "BCS (Hons.) Netcentric Computing & Diploma in Computer Science, UiTM" },
  { label: "Academics", value: "CGPA 3.44 (degree) · 3.54 (diploma) · 3× Dean's List" },
  { label: "Focus", value: "Full-stack web, mobile & AI-driven platforms" },
  { label: "Availability", value: "Open to new opportunities" },
];

export type Capability = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Tailwind classes for the icon tile and hover border, written out in full so Tailwind can see them. */
  tone: string;
  hover: string;
  spotlight: `rgba(${number}, ${number}, ${number}, ${number})`;
};

export const capabilities: Capability[] = [
  {
    icon: Code2,
    title: "Full-Stack & Mobile",
    description: "Web and mobile apps with React.js, Next.js, Expo, and Laravel, built end-to-end from UI to data layer.",
    tone: "bg-sky-400/10 text-sky-400 ring-sky-400/20",
    hover: "hover:!border-sky-400/40",
    spotlight: "rgba(56, 189, 248, 0.2)",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description: "Go, Express.js, and Laravel services with RESTful APIs documented in OpenAPI and Redoc.",
    tone: "bg-purple-400/10 text-purple-400 ring-purple-400/20",
    hover: "hover:!border-purple-400/40",
    spotlight: "rgba(168, 85, 247, 0.2)",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Production deployments on DigitalOcean, AWS, Cloudflare, and Laravel Forge, with error tracking in Sentry.",
    tone: "bg-emerald-400/10 text-emerald-400 ring-emerald-400/20",
    hover: "hover:!border-emerald-400/40",
    spotlight: "rgba(52, 211, 153, 0.2)",
  },
  {
    icon: Users,
    title: "Team & Delivery",
    description: "Code review, mentoring, and stakeholder translation — turning requirements into shipped features.",
    tone: "bg-pink-400/10 text-pink-400 ring-pink-400/20",
    hover: "hover:!border-pink-400/40",
    spotlight: "rgba(244, 114, 182, 0.2)",
  },
];
