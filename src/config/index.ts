import { Config } from "@/types/config";
import { MdOutlineDevices, MdAttachment } from "react-icons/md";
import { IoSchoolOutline } from "react-icons/io5";
import { PiMediumLogoBold } from "react-icons/pi";
import { GoalIcon } from "@primer/octicons-react";
import {
  LuGithub,
  LuPencil,
  LuLinkedin,
  LuRss,
  LuMail,
  LuMapPin,
  LuBookOpen,
  LuLaptop
} from "react-icons/lu";
import { FaAws } from "react-icons/fa";
import { AiOutlinePython } from "react-icons/ai";
import { RiJavascriptLine } from "react-icons/ri";
import { SiFastapi, SiPostman } from "react-icons/si";
import { BiLogoFlask } from "react-icons/bi";
import { VscTerminalLinux } from "react-icons/vsc";
import {
  TbBrandTypescript,
  TbBrandGolang,
  TbBrandNextjs,
  TbBrandDjango,
  TbBrandDocker,
  TbSql,
} from "react-icons/tb";

const config: Config = {
  avatar: "/images/profile.jpeg",
  title: "Pascal Byabasaija - Backend Engineer · Python & AI",
  description:
    "Backend engineer with 5+ years in Python, focused on fintech and payment integrations, and building AI systems in open source.",
  author: "Pascal Byabasaija",
  // Shown under your name on the home page and on the link-preview card.
  role: "Backend Engineer · Python & AI",
  keywords: [
    "Pascal Byabasaija",
    "Backend Engineer",
    "Python",
    "AI",
    "Payments",
    "Fintech",
    "Integrations",
    "Django",
    "FastAPI",
  ],
  status: "A ship in harbor is safe, but thats not what ships are built for ⛵️",
  siteURL: "https://byabasaija.vercel.app",
  openGraph: {
    url: "https://byabasaija.vercel.app",
    type: "website",
    siteName: "Pascal Byabasaija - Backend Engineer · Python & AI",
    title: "Pascal Byabasaija - Backend Engineer · Python & AI",
    description:
      "I'm Pascal Byabasaija, a backend engineer with 5+ years in Python, focused on fintech and payment integrations, and building AI systems in open source.",
    images: [
      {
        url: "https://byabasaija.vercel.app/og",
        width: 1200,
        height: 630,
        alt: "Pascal Byabasaija, Backend Engineer · Python & AI",
      },
    ],
  },
  heroImage: { src: "/images/hero.jpg", alt: "Portrait of Pascal Byabasaija" },
  navigationLinks: [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/portfolio", label: "Work" },
    { path: "/post", label: "Writing" },
    { path: "/contact", label: "Contact" },
  ],
  // Merged pull requests to other people's open-source projects (Work page).
  contributions: [
    {
      name: "grit",
      repo: "MUKE-coder/grit",
      language: "Go",
      description:
        "A Go and React framework that scaffolds a production-ready monorepo with auth, jobs, storage and an audit log.",
      pullRequests: [
        {
          number: 310,
          title: "Per-resource data retention",
          summary:
            "Adds --retain to grit generate resource: rows older than the window are deleted every night, along with the files they point to.",
        },
        {
          number: 312,
          title: "Retention in the admin and grit doctor",
          summary:
            "The admin shows each resource's retention window, and grit doctor warns when user-owned data has none.",
        },
      ],
    },
  ],
  contacts: [
    {
      icon: LuMapPin,
      title: "Location",
      content: "Kampala, Uganda 🇺🇬",
    },
    {
      icon: LuMail,
      title: "Email",
      link: "mailto:basaijapascal9@gmail.com",
      content: "basaijapascal9@gmail.com",
    },
    {
      icon: LuGithub,
      title: "GitHub",
      link: "https://github.com/Byabasaija",
      content: "@Byabasaija",
    },
    {
      icon: LuLinkedin,
      title: "LinkedIn",
      link: "https://www.linkedin.com/in/pascal-byabasaija/",
      content: "Pascal Byabasaija",
    },
  ],
  socialLinks: [
    {
      url: "https://github.com/Byabasaija",
      icon: LuGithub,
      name: "GitHub",
    },
    {
      url: "https://www.linkedin.com/in/pascal-byabasaija/",
      icon: LuLinkedin,
      name: "LinkedIn",
    },
    {
      url: "https://medium.com/@pascalbyabasaija",
      icon: PiMediumLogoBold,
      name: "Medium",
    },
   
    {
      url: `/rss.xml`,
      icon: LuRss,
      name: "RSS Feed",
    },
    {
      url: `/cv`,
      icon: MdAttachment,
      name: "CV",
    },
  ],
  homeMetaData: {
    metadataBase: new URL("https://byabasaija.vercel.app"),
    title: "Pascal Byabasaija - Backend Engineer · Python & AI",
    description:
      "I'm Pascal Byabasaija, a backend engineer with 5+ years in Python, focused on fintech and payment integrations, and building AI systems in open source.",
    authors: [{ name: "Pascal Byabasaija" }],
    creator: "Pascal Byabasaija",
    keywords: [
      "Pascal Byabasaija",
      "byabasaija",
      "Backend Engineer",
      "Python",
      "AI",
      "Payments",
      "Fintech",
      "Integrations",
    ],
    openGraph: {
      url: "https://byabasaija.vercel.app",
      type: "website",
      siteName: "Pascal Byabasaija - Backend Engineer · Python & AI",
      title: "Pascal Byabasaija - Backend Engineer · Python & AI",
      description:
        "I'm Pascal Byabasaija, a backend engineer with 5+ years in Python, focused on fintech and payment integrations, and building AI systems in open source.",
      images: [
        {
          url: "https://byabasaija.vercel.app/og",
          width: 1200,
          height: 630,
          alt: "Pascal Byabasaija, Backend Engineer · Python & AI",
        },
      ],
    },
    manifest: "/manifest.json",
    twitter: {
      card: "summary_large_image",
      title: "Pascal Byabasaija - Backend Engineer · Python & AI",
      description:
        "I'm Pascal Byabasaija, a backend engineer with 5+ years in Python, focused on fintech and payment integrations, and building AI systems in open source.",
      images: ["https://byabasaija.vercel.app/og"],
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: [
        {
          url: "/logo.jpg",
          sizes: "192x192",
          type: "image/jpg",
        },
      ],
    },
  },
  about: {
    firstName: "Pascal",
    lastName: "Byabasaija",
    middleName: "",
    preferredName: "",
    additionalName: "",
    pronouns: "He/Him",
    githubUsername: "Byabasaija",
    introduction: `
Backend engineer with 5+ years in Python, focused on fintech and payment integrations:
mobile banking for **30+ SACCOs and 75,000+ monthly transactions**. Builds AI systems
in open source. Creator of **ChatAPI**, **LexAI** and **indoc**.
    `,
    lifestyles: [
      
        {
          icon: LuBookOpen,
          title: "Studying",
          text: "Continuously learning programming concepts and exploring books on entrepreneurship, personal development, and innovative technologies.",
        },
        {
          icon: LuPencil,
          title: "Technical writing",
          text: "Passionate about sharing knowledge and experiences through technical writing.",
        },
        {
          icon: LuLaptop,
          title: "Open Source",
          text: "Active contributor to open source projects, focusing on web development tools and utilities that improve developer experience.",
        },
        {
          icon: GoalIcon,
          title: "Athletics",
          text: "Dedicated marathon runner who finds meditation and peak performance through long-distance running.",
        },
        
    ],
    techStacks: {
      programmingLanguages: [
        { name: "Python", icon: AiOutlinePython },
        { name: "TypeScript", icon: TbBrandTypescript },
        { name: "JavaScript", icon: RiJavascriptLine },
        { name: "Go", icon: TbBrandGolang },
        { name: "SQL", icon: TbSql },
      ],
      frameworks: [
        { name: "FastAPI", icon: SiFastapi },
        { name: "Django", icon: TbBrandDjango },
        { name: "Flask", icon: BiLogoFlask },
        { name: "AWS", icon: FaAws },
        { name: "Docker", icon: TbBrandDocker },
        { name: "Linux Terminal", icon: VscTerminalLinux },
        { name: "Next.js", icon: TbBrandNextjs },
        { name: "Postman", icon: SiPostman },
      ],
    },
  },
  resume: {
    educations: {
      icon: IoSchoolOutline,
      title: "Education & certifications",
      items: [
        {
          company: "Ndejje University",
          location: "Kampala, Uganda",
          role: "Bachelor of Information Technology",
          duration: "2020 – 2023",
          tasksMarkdown: "",
        },
        {
          company: "Microverse",
          location: "Remote",
          role: "Full-Stack Software Development Program",
          duration: "2020",
          tasksMarkdown: "",
        },
        {
          company: "edX",
          location: "Remote",
          role: "CS50's Introduction to Computer Science",
          duration: "2022",
          tasksMarkdown: "",
        },
      ],
    },
    professionalExperiences: {
      icon: MdOutlineDevices,
      title: "Professional experience",
      items: [
        {
          company: "DMARK Mobile Company",
          location: "Kampala, Uganda (On-site)",
          role: "Software Engineer",
          duration: "August 2025 – Present",
          tasksMarkdown: `
- Architected and operated a **mobile banking transaction system** serving 30+ SACCOs,
  with MTN Uganda and Airtel Uganda integrations, 75,000+ monthly transactions and
  1,500+ USSD calls.
- Engineered a **bulk payment system** for automated mobile money payouts (15,000+
  monthly transactions) with idempotency, fault-tolerant retries and reconciliation.
- Developed **internal observability** for API traffic, server resources and SMS gateway health.

**Stack:** Python, Django, REST APIs, webhooks, Celery, Redis, unit testing
          `,
        },
        {
          company: "Dissimilar Media",
          location: "Nairobi, Kenya (Remote)",
          role: "Full-Stack Software Engineer",
          duration: "May 2024 – December 2025",
          tasksMarkdown: `
- **Architected Monetize 54**, an African-focused digital services marketplace serving 500+ users.
- **Integrated PayPal payment gateway** with fraud detection.
- **Built real-time messaging and notifications** over WebSockets, supporting 200+
  concurrent connections.

**Stack:** Python, FastAPI, Next.js, REST APIs, webhooks
          `,
        },
        {
          company: "Mara Scientific",
          location: "Kampala, Uganda (On-site)",
          role: "Full-Stack Developer, later Project Lead",
          duration: "June 2021 – May 2024",
          tasksMarkdown: `
- Promoted to **Project Lead** (October 2023) for Mpeke HMIS, leading 6 developers and
  owning technical decisions.
- Developed **10+ healthcare modules** using Flask, including patient management and
  inventory systems.
- Architected a **hybrid cloud/offline solution** for remote clinics.
- Mentored 3 junior developers and established a **CI/CD pipeline** reducing deployment
  time from 2 hours to 15 minutes.

**Stack:** Python, Flask, React, REST APIs, webhooks
          `,
        },
      ],
    },
  },
  jsonLdPerson: {
    "@context": "http://schema.org",
    "@type": "Person",
    "@id": "https://byabasaija.vercel.app/#person",
    givenName: "Pascal",
    familyName: "Byabasaija",
    additionalName: "",
    gender: "male",
    birthPlace: "Kampala, Uganda",
    nationality: "Ugandan",
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Ndejje University",
      },
    ],
    jobTitle: "Backend Engineer · Python & AI",
    skills: "Python, Go, Django, FastAPI, Flask, Celery, PostgreSQL, Redis, REST APIs, Webhooks, Payment Integrations, Reconciliation, Docker, GitHub Actions, AWS",
    image: "https://byabasaija.vercel.app/images/profile.jpeg",
    url: "https://byabasaija.vercel.app/",
    sameAs: [
      "https://www.linkedin.com/in/pascal-byabasaija/",
      "http://github.com/Byabasaija",
    ],
  },
  giscusConfig: {
    id: "comments",
    repo: "Byabasaija/vcard_portfolio",
    repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID || "",
    category: "General",
    categoryId: process.env.NEXT_PUBLIC_GISCUS_CONFIG_CATEGORY_ID || "",
    mapping: "pathname",
    term: "Welcome to @giscus/react component!",
    reactionsEnabled: "1",
    emitMetadata: "1",
    inputPosition: "bottom",
    theme: "dark_tritanopia",
    lang: "en",
    loading: "lazy",
  },
  googleAnalyticId: process.env.NEXT_PUBLIC_GA_ID || "",
  googleTagManagerId: process.env.NEXT_PUBLIC_GTM_ID || "",
};

export default config;
