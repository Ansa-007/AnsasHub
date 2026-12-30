import type { ComponentType } from "react";
import type { IconType } from "react-icons";
import {
  SiGit,
  SiGithub,
  SiFigma,
  SiNpm,
  SiRender,
  SiNeon,
  SiVercel,
  SiGooglegemini,
  SiCloudinary,
  SiLinux,
  SiUbuntu,
  SiVirtualbox,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  Code2,
  PenTool,
  ShieldCheck,
  CloudCog,
  Mail,
  GraduationCap,
  Users,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { GitHubPagesIcon } from "../components/icons/GitHubPagesIcon";

/* Shared icon type — both Lucide and react-icons components satisfy it. */
export type IconComponent = ComponentType<{
  size?: number | string;
  className?: string;
  strokeWidth?: number | string;
}>;

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */
export const profile = {
  name: "Khansa Younas",
  firstName: "Khansa",
  lastName: "Younas",
  initials: "KY",
  location: "Gujranwala, Punjab, Pakistan",
  communityRole: "Co-founder & Founder of SKA Community",
  roles: ["Web Developer · Web Engineer", "UI/UX Designer", "Cybersecurity Enthusiast"] as string[],
  heroIntro:
    "I build modern frontend storefronts and thoughtful, backend-oriented solutions — pairing web development precision with intuitive UI/UX design and a cyber security-minded approach from Gujranwala, Punjab, Pakistan.",
  aboutParagraphs: [
    "I am Khansa Younas, a Web Developer, UI/UX Designer, and Cyber Security enthusiast based in Gujranwala, Punjab, Pakistan, and the Co-founder and Founder of SKA Community. I am passionate about building modern frontend storefronts and developing backend-oriented solutions with an interest in DevOps. I enjoy creating websites that solve real-world user problems and designing intuitive, visually appealing user experiences.",
    "Currently, I am working on a luxury women's fashion brand that combines Pakistani aesthetics with contemporary international fashion trends.",
  ] as string[],
  currentFocus:
    "A luxury women's fashion brand combining Pakistani aesthetics with contemporary international fashion trends.",
};

export const contact = {
  email: "aliflam401204@gmail.com",
  emailHref: "mailto:aliflam401204@gmail.com",
  githubUrl: "https://github.com/Ansa-007/",
  githubDisplay: "github.com/Ansa-007",
  githubHandle: "@Ansa-007",
  linkedinUrl: "https://www.linkedin.com/in/khansaayounas/",
  linkedinDisplay: "linkedin.com/in/khansaayounas",
  linkedinHandle: "/in/khansaayounas",
};

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon: IconComponent;
  external: boolean;
};

export const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub profile", href: contact.githubUrl, icon: FaGithub as IconType, external: true },
  { id: "linkedin", label: "LinkedIn profile", href: contact.linkedinUrl, icon: FaLinkedin as IconType, external: true },
  { id: "email", label: "Send an email", href: contact.emailHref, icon: Mail as unknown as IconType, external: false },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
export type NavLink = { id: string; label: string };

export const navLinks: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "tools", label: "Tools" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* Interest areas (About)                                              */
/* ------------------------------------------------------------------ */
export type Interest = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const interests: Interest[] = [
  {
    id: "web-engineering",
    title: "Web Engineering",
    description: "Responsive, accessible interfaces with React, TypeScript and modern CSS — grounded in backend, DBMS and authentication concepts.",
    icon: Code2,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "Research-driven flows, user personas, wireframes and prototypes crafted in Figma, FigJam and Whimsical.",
    icon: PenTool,
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Exploring Linux, Ubuntu, networking and operating-system security with Python and foundational safe practices.",
    icon: ShieldCheck,
  },
  {
    id: "devops",
    title: "DevOps Mindset",
    description: "Learning deployment fundamentals and cloud delivery through Vercel, Render, Neon, GitHub Pages and CI-ready workflows.",
    icon: CloudCog,
  },
];

/* ------------------------------------------------------------------ */
/* Skills — three visual categories (no proficiency percentages)       */
/* ------------------------------------------------------------------ */
export type SkillTone = "light" | "dark" | "cream";

export type SkillCategory = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  tone: SkillTone;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "web-engineering",
    index: "01",
    title: "Web Engineering",
    tagline: "Structure, logic and responsive interfaces — from semantic HTML to deployment concepts.",
    icon: Code2,
    tone: "light",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "React.js",
      "TypeScript",
      "Frontend Development",
      "Responsive Web Design",
      "Backend Concepts",
      "DBMS",
      "RDBMS",
      "Authentication Concepts",
      "Cloudinary",
      "DevOps Fundamentals",
    ],
  },
  {
    id: "cybersecurity",
    index: "02",
    title: "Cybersecurity",
    tagline: "A security-minded foundation across operating systems, networks and everyday safe practices.",
    icon: ShieldCheck,
    tone: "dark",
    skills: [
      "Linux",
      "Ubuntu",
      "VirtualBox",
      "Python",
      "Networking Fundamentals",
      "Cybersecurity Fundamentals",
      "Operating System Security",
      "Basic Security Practices",
    ],
  },
  {
    id: "ui-ux-design",
    index: "03",
    title: "UI/UX Design",
    tagline: "Turning research and ideas into clear wireframes, prototypes and polished interfaces.",
    icon: PenTool,
    tone: "cream",
    skills: [
      "Wireframing",
      "Prototyping",
      "User Research",
      "User Personas",
      "User Experience Design",
      "User Interface Design",
      "Figma",
      "FigJam",
      "Whimsical",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Tools & Technologies                                                */
/* ------------------------------------------------------------------ */
export type Tool = {
  name: string;
  icon: IconComponent;
  /** Brand-tuned colour used on hover (contrast-safe on cream/white). */
  color: string;
};

export const tools: Tool[] = [
  { name: "Git", icon: SiGit as IconType, color: "#E84D31" },
  { name: "GitHub", icon: SiGithub as IconType, color: "#24292F" },
  { name: "Figma", icon: SiFigma as IconType, color: "#E2472B" },
  { name: "npm", icon: SiNpm as IconType, color: "#CB3837" },
  { name: "Render", icon: SiRender as IconType, color: "#6E56CF" },
  { name: "Neon", icon: SiNeon as IconType, color: "#009E86" },
  { name: "Vercel", icon: SiVercel as IconType, color: "#111111" },
  { name: "GitHub Pages", icon: GitHubPagesIcon as unknown as IconComponent, color: "#2F7FC4" },
  { name: "Visual Studio Code", icon: TbBrandVscode as IconType, color: "#0078D4" },
  { name: "Gemini", icon: SiGooglegemini as IconType, color: "#4285F4" },
  { name: "Cloudinary", icon: SiCloudinary as IconType, color: "#3448C5" },
  { name: "Linux", icon: SiLinux as IconType, color: "#B07D0B" },
  { name: "Ubuntu", icon: SiUbuntu as IconType, color: "#E95420" },
  { name: "VirtualBox", icon: SiVirtualbox as IconType, color: "#1F5FA8" },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */
export type ProjectStatus = "coming-soon" | "live";

export type ProjectFeature = {
  title: string;
  detail: string;
};

export type ProjectEmblem = "phishing-alert" | "cyber-shield";

export type Project = {
  id: string;
  index?: string;
  name: string;
  subtitle?: string;
  status: ProjectStatus;
  kicker: string;
  summary: string;
  /** Optional visual / details used once a project is live. */
  emblem?: ProjectEmblem;
  image?: string;
  description?: string;
  tags?: string[];
  features?: ProjectFeature[];
  liveUrl?: string;
  liveDisplay?: string;
  repoUrl?: string;
};

/*
  HOW TO ADD A NEW PROJECT
  ------------------------
  1. Add a new object to the `projects` array below following the `Project` type.
  2. For a live project, set `status: "live"` and provide `liveUrl`, optional
     `repoUrl`, `tags`, `features` and a `description` — the Projects section
     renders it automatically with full cards and working links.
  3. Keep `door2door` first as the Featured Project Coming Soon showcase.
*/
export const projects: Project[] = [
  {
    id: "door2door",
    name: "Door2Door",
    status: "coming-soon",
    kicker: "Featured Project · 01",
    summary:
      "A new digital experience is being crafted with great care. The full story, design process and live preview will be unveiled at launch.",
  },
  {
    id: "cyberspacealert",
    index: "02",
    name: "CyberSpaceAlert",
    subtitle: "Phishing Awareness Training",
    status: "live",
    kicker: "Project · 02 · Security Awareness",
    summary:
      "An interactive web-based training module designed to educate users about phishing attacks, how to recognize them, and best practices for staying safe online.",
    description:
      "An interactive web-based training module designed to educate users about phishing attacks, how to recognize them, and best practices for staying safe online.",
    emblem: "phishing-alert",
    tags: [
      "HTML5",
      "CSS3 (with CSS Variables and Flexbox/Grid)",
      "JavaScript (Vanilla JS)",
      "Font Awesome Icons",
      "Google Fonts (Poppins)",
    ],
    liveUrl: "https://cyberspacealert.vercel.app",
    liveDisplay: "cyberspacealert.vercel.app",
    repoUrl: "https://github.com/Ansa-007/cyberspacealert",
  },
  {
    id: "cybersheild",
    index: "03",
    name: "CyberSheild",
    status: "live",
    kicker: "Project · 03 · Interactive Training",
    summary:
      "An interactive, mobile-first training module designed to educate users about phishing attacks, social engineering tactics, and security best practices.",
    description:
      "An interactive, mobile-first training module designed to educate users about phishing attacks, social engineering tactics, and security best practices. This module features engaging GSAP animations, interactive quizzes, and real-world examples to enhance learning and retention.",
    emblem: "cyber-shield",
    features: [
      { title: "Mobile-First Design", detail: "Fully responsive layout that works on all devices" },
      { title: "Interactive Quizzes", detail: "Randomized questions with instant feedback" },
      { title: "Real-World Examples", detail: "Practical examples of phishing attempts" },
      { title: "GSAP Animations", detail: "Smooth scrolling and engaging animations" },
      { title: "Progress Tracking", detail: "Visual indicators of progress through the training" },
      { title: "Accessible", detail: "Built with accessibility in mind" },
    ],
    liveUrl: "https://cyber-sheild-01.vercel.app/",
    liveDisplay: "cyber-sheild-01.vercel.app",
    repoUrl: "https://github.com/Ansa-007/CyberSheild",
  },
];

/** Full display name for the Door2Door composition. */
export const door2doorName = { prefix: "Door", accent: "2", suffix: "Door" };

/* ------------------------------------------------------------------ */
/* Education & Experience                                              */
/* ------------------------------------------------------------------ */
export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  focusAreas: string[];
  icon: LucideIcon;
};

export const education: EducationItem[] = [
  {
    id: "adp-web-design-development",
    degree: "Associate Degree in Web Design and Development",
    institution: "Virtual University of Pakistan",
    focusAreas: ["Web Design", "Frontend Development", "UI/UX Principles", "Responsive Interfaces"],
    icon: GraduationCap,
  },
];

export type ExperienceKind = "leadership" | "internship";

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  period: string;
  domain: string;
  kind: ExperienceKind;
  icon: LucideIcon;
};

export const experiences: ExperienceItem[] = [
  {
    id: "ska-community-cofounder",
    role: "Co-Founder & Founder",
    organization: "SKA Community",
    period: "Sep 2026",
    domain: "Leadership & Community",
    kind: "leadership",
    icon: Users,
  },
  {
    id: "intrendom-frontend-intern",
    role: "Frontend Development Internship",
    organization: "Intrendom",
    period: "Dec 2026",
    domain: "Frontend Development",
    kind: "internship",
    icon: Code2,
  },
  {
    id: "internlytic-cybersecurity-intern",
    role: "Cyber Security Internship",
    organization: "Internlytic Technologies",
    period: "Dec 2026",
    domain: "Cyber Security",
    kind: "internship",
    icon: ShieldCheck,
  },
  {
    id: "developers-hub-uiux-intern",
    role: "UI/UX Designing Internship",
    organization: "Developers Hub Corporation",
    period: "July 2025 – Aug 2025",
    domain: "UI/UX Design",
    kind: "internship",
    icon: PenTool,
  },
  {
    id: "apexcify-frontend-intern",
    role: "Frontend Development Internship",
    organization: "Apexcify Technologies",
    period: "Sep 2025 – Oct 2025",
    domain: "Frontend Development",
    kind: "internship",
    icon: Code2,
  },
  {
    id: "codealpha-cybersecurity-intern",
    role: "Cyber Security Internship",
    organization: "CodeAlpha",
    period: "Oct 2025 – Nov 2025",
    domain: "Cyber Security",
    kind: "internship",
    icon: ShieldCheck,
  },
  {
    id: "hex-softwares-python-intern",
    role: "Python Programming Internship",
    organization: "Hex Software's",
    period: "Nov 2025",
    domain: "Python Programming",
    kind: "internship",
    icon: Terminal,
  },
];

/* ------------------------------------------------------------------ */
/* AEO / VEO — Frequently Asked Questions                              */
/* ------------------------------------------------------------------ */
export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    id: "who-is-khansa-younas",
    question: "Who is Khansa Younas?",
    answer:
      "Khansa Younas is a Web Developer, Web Engineer, UI/UX Designer, and Cyber Security enthusiast from Gujranwala, Punjab, Pakistan. She is the Co-founder and Founder of SKA Community and holds an Associate Degree in Web Design and Development from the Virtual University of Pakistan.",
  },
  {
    id: "where-is-khansa-located",
    question: "Where is Khansa Younas based?",
    answer:
      "Khansa Younas is based in Gujranwala, Punjab, Pakistan, and works with teams and clients both locally across Pakistan and remotely worldwide.",
  },
  {
    id: "ska-community-role",
    question: "What is Khansa Younas's role at SKA Community?",
    answer:
      "Khansa Younas is the Co-founder and Founder of SKA Community, helping lead community initiatives around web development, UI/UX design, and technology collaboration.",
  },
  {
    id: "services-and-skills",
    question: "What web development, UI/UX design, and cybersecurity skills does Khansa Younas specialize in?",
    answer:
      "Khansa Younas specializes in React.js, TypeScript, JavaScript ES6+, HTML5, CSS3, responsive frontend storefronts, Figma wireframing and prototyping, user research, Linux, Ubuntu, Python, and interactive cybersecurity awareness training.",
  },
  {
    id: "how-to-contact",
    question: "How can I contact or collaborate with Khansa Younas?",
    answer:
      "You can reach Khansa Younas directly by email at aliflam401204@gmail.com, explore code on GitHub (github.com/Ansa-007), or connect on LinkedIn (linkedin.com/in/khansaayounas).",
  },
];
