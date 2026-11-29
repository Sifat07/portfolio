import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiSass,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiFastify,
  SiPrisma,
  SiMysql,
  SiSupabase,
  SiDocker,
  SiGooglecloud,
  SiRust,
  SiExpo,
  SiRedis,
  SiAmazonaws,
  SiGithubactions,
  SiJest,
  SiTurborepo,
  SiPlaywright,
} from "react-icons/si";

export const skillsData = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React Native", icon: SiReact },
  { name: "Expo", icon: SiExpo },
  { name: "Sass", icon: SiSass },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Fastify", icon: SiFastify },
  { name: "Rust", icon: SiRust },
  { name: "Prisma", icon: SiPrisma },
  { name: "MySQL", icon: SiMysql },
  { name: "Redis", icon: SiRedis },
  { name: "Supabase", icon: SiSupabase },
  { name: "Playwright", icon: SiPlaywright },
  { name: "Jest", icon: SiJest },
  { name: "AWS", icon: SiAmazonaws },
  { name: "Docker", icon: SiDocker },
  { name: "GitHub Actions", icon: SiGithubactions },
  { name: "Turborepo", icon: SiTurborepo },
  { name: "GCP", icon: SiGooglecloud },
];

export const experienceData = [
  {
    company: "Kichu",
    period: "08/2026 - Present",
    role: "Co-founder and Country Manager",
    description: "Code and day-to-day admin at Kichu. 600+ commits since August 2026 on the phone-first merchant app (React Native, Expo; English and Bangla) and its backend (Rust): payments and courier features, the team's internal operations tool, and the design boards turned into screens with visual regression tests.",
  },
  {
    company: "Ngaze, Inc.",
    period: "12/2022 - 07/2026",
    role: "Software Engineer",
    description: "Collaborated on multi-tenant SaaS architecture implementing subdomain routing and tenant-aware UIs. Built core LMS features including classroom workflows and live interactions, and contributed to contest and practice features used by 1,700+ students across 12 countries (~20k solution submissions over 40 contests). Enhanced platform usability by migrating styles to Tailwind CSS and developing a Lexical-based editor. Improved engineering culture through code reviews and mentoring.",
  },
  {
    company: "Ngaze, Inc.",
    period: "09/2021 - 11/2022",
    role: "Junior Software Engineer",
    description: "Focused on frontend engineering, building admin dashboards and community features using React, Next.js, and SCSS. Translated Figma designs into responsive UIs and integrated REST APIs. Improved design consistency by scaling shared UI libraries across web and admin apps.",
  },
];

export const educationData = [
  {
    institute: "Institute Of Information Technology, University Of Dhaka",
    period: "2022",
    degree: "Master in Information Technology (MIT)",
    description: "Completed Master in Information Technology.",
  },
  {
    institute: "American International University-Bangladesh",
    period: "2018",
    degree: "B.Sc. in Computer Science & Engineering",
    description: "Completed Bachelor of Science in Computer Science & Engineering.",
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  image?: string;
  highlights?: string[];
}

export const projectsData: Project[] = [
  {
    title: "Peña Madridista Bangladesh",
    description: "The official website and central hub for the Real Madrid supporters' club in Bangladesh, where I am co-founder and Secretary. Built and run end to end as a solo lead.",
    highlights: [
      "Membership system: paid members grew every season, from 76 (2020-21) to 369 (2025-26), with 316 so far in 2026-27 and 2,000+ site accounts",
      "Event registration, and ticket-request allocation with priority sorting: 111 Real Madrid match tickets handled over 34 matches",
      "Merch store with bKash and SSLCommerz payments, refunds and audit trail",
      "2,496 merged pull requests since March 2025, with a Playwright and axe-core page checker (UI Sentinel)",
      "Data-integrity, security and CI hardening: audit trail, order-oversell prevention, log-retention crons",
    ],
    tech: ["Next.js", "TypeScript", "Fastify", "Prisma", "AWS S3", "Tailwind CSS"],
    link: "https://pmadridistabd.com/",
    image: "/images/projects/penya-madridista-bangladesh.png"
  },
  {
    title: "Madridismo Corner",
    description: "A specialized e-commerce platform built from the ground up for Real Madrid merchandise. Designed and engineered custom Admin Dashboards for seamless order processing and inventory management.",
    highlights: [
      "Storefront and checkout built on Next.js and Supabase",
      "Admin dashboards for order processing and inventory",
      "Delivery booking through Pathao, using my own open-source SDK",
    ],
    tech: ["Next.js", "Supabase", "Tailwind CSS", "TypeScript", "Pathao SDK"],
    link: "https://www.madridismocorner.com/",
    image: "/images/projects/madridismo-corner.png"
  },
  {
    title: "Pathao Merchant SDK",
    description: "An open-source, type-safe Node.js and TypeScript SDK for the Pathao courier Merchant API, published on npm. Covers orders, stores, price calculation and locations, with webhook signature verification and automatic OAuth2 token refresh.",
    highlights: [
      "5,600+ npm downloads in the last year, currently at v3.1.0",
      "MIT licensed, with Jest tests and CI",
    ],
    tech: ["TypeScript", "Node.js", "Jest", "npm"],
    link: "https://github.com/Sifat07/pathao-merchant-sdk",
  },
  {
    title: "Steadfast Merchant SDK",
    description: "An open-source, zero-dependency TypeScript SDK for the Steadfast (Packzy) courier merchant API, published on npm.",
    highlights: [
      "1,300+ npm downloads in the last year",
    ],
    tech: ["TypeScript", "Node.js", "npm"],
    link: "https://github.com/Sifat07/steadfast-merchant-sdk",
  },
];
