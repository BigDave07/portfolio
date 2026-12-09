/**
 * Single source of truth for personal details.
 * Update these as things change - nothing else needs to change.
 */
export const site = {
  name: "David",
  /** Shown in the browser tab / metadata. */
  fullName: "David Oladipupo",
  role: "Software Engineer & AI Builder",
  /** One-line positioning statement, used for metadata / OG. */
  tagline:
    "Software engineer and technical cofounder shipping AI products end to end, including a Claude-powered iOS app live on the App Store.",

  /** Hero content. headline renders 2 lines with a kinetic reveal; keep it 2 lines at desktop. */
  hero: {
    eyebrow: "Open to SWE / AI engineering roles",
    headline: ["Hi, I'm David.", "I build AI products."],
    subtext:
      "Technical cofounder of Synvora. I take AI products from an empty repo to production. Computer Science at the University of Regina, Dec 2026.",
  },

  /** Search / social metadata. Titles stay under ~60 chars, descriptions under ~160. */
  seo: {
    title: "David Oladipupo | Software Engineer & AI Builder in Regina, Canada",
    description:
      "David Oladipupo is a software engineer and technical cofounder in Regina, Canada, building AI products end to end, including the Synvora iOS app and its Claude-powered backend.",
    /** ISO date of the last meaningful content update; feeds the sitemap. Bump when you change the site's content. */
    updated: "2026-12-09",
    /** Topics David can credibly be associated with (Person schema `knowsAbout`). Facts from the resume only. */
    knowsAbout: [
      "AI engineering",
      "LLM applications",
      "Claude API",
      "Voice agents",
      "React Native",
      "Next.js",
      "TypeScript",
      "Python",
      "Supabase",
      "Machine learning",
      "Retrieval-augmented generation",
      "LLM evaluation",
    ],
    city: "Regina",
    region: "Saskatchewan",
    country: "CA",
    university: "University of Regina",
  },

  location: "Regina, SK, Canada (open to relocation)",
  timeZone: "America/Regina",

  /** Hero: serif headline + the "Now" block on the right. */
  hud: {
    headline: ["I build AI products", "& ship them end to end."],
    now: [
      { label: "Building", value: "Synvora, an AI skincare app" },
      { label: "Shipped", value: "Synvora: Skin AI Face Scan, live on the App Store" },
      { label: "Studying", value: "Computer Science, U of Regina, Dec 2026" },
      { label: "Open to", value: "SWE + AI engineering roles" },
    ],
  },
  /** Writing section (nav, sitemap, /writing routes). Off until there are new posts. */
  showWriting: false,
  /** Absolute URL of the deployed site (used for metadata / OG / sitemap). Update when you deploy. */
  url: "https://oladipupo.dev",
  email: "daveed3k3k@gmail.com",
  /** Path to your resume in /public. Add public/resume.pdf when ready. */
  resume: "/resume.pdf",

  /** 2-3 sentence bio for the About section. */
  bio: [
    "I'm a software engineer and technical cofounder who ships production systems end to end. At Synvora I built the whole product solo: a 39+ screen React Native iOS app, a Next.js site, and a multi-stage Claude backend on Supabase Edge Functions, from empty repo to the App Store in under four months.",
    "I have a strong foundation in Python, machine learning, deep learning, NLP and backend development, and I interned as an AI engineer at Zetheta Algorithms building LLM and RAG applications. I'm finishing my Computer Science degree at the University of Regina (December 2026) and I'm open to SWE and AI engineering roles.",
  ],

  /** Work history, used by the AI agent (and anywhere else that needs it). Newest first; from the Dec 2026 resume. */
  experience: [
    {
      role: "Cofounder & Technical Lead",
      org: "Synvora, Regina",
      when: "July 2026 - present",
      points: [
        "Built and shipped the full product solo as the technical cofounder: a React Native (Expo, TypeScript) iOS app of 39+ screens, a Next.js marketing site, and a Supabase backend, from empty repo to App Store launch in under four months.",
        "Designed a multi-stage LLM backend on Supabase Edge Functions: a three-angle vision scan, a cached verdict layer, a routine assembler, a safety gate, and a conversational coach with memory of prior scans and onboarding answers.",
        "Cut inference cost by routing by task (Claude Sonnet for vision analysis and product verdicts, Haiku for chat) and caching verdicts against a curated product database rather than re-querying per user.",
        "Constrained model output to visible-trait observations rather than diagnosis, a product-safety requirement that shaped the prompt contract and the App Store health-content rating.",
        "Built the product database to 108 curated Canada-available SKUs with engine metadata (fragrance-free flags, ingredient conflicts, pregnancy cautions), merging and cleaning source data from Open Beauty Facts and enriching it via the Claude API.",
      ],
    },
    {
      role: "AI Engineering Intern",
      org: "Zetheta Algorithms Private Limited",
      when: "Oct 2025 - Dec 2025",
      points: [
        "Developed LLM-powered applications using Python, prompt engineering and Retrieval-Augmented Generation (RAG).",
        "Implemented semantic search and document retrieval workflows using embeddings and vector databases.",
        "Built AI agents with tool-calling capabilities to automate information retrieval and task execution.",
        "Developed and integrated AI-powered REST APIs using FastAPI.",
        "Evaluated LLM outputs for accuracy, reliability, hallucinations and responsible AI compliance.",
        "Prepared and documented a capstone AI application, including source code, GitHub repository, technical documentation and a model evaluation report.",
      ],
    },
  ],
  education:
    "Computer Science, University of Regina, expected December 2026. Coursework: Data Structures, Algorithms, Software Engineering, Machine Learning, Embedded Systems (Arduino).",
  certifications:
    "IBM Machine Learning Professional Certificate (supervised and unsupervised learning, deep learning, reinforcement learning), IBM Python for Data Science and IBM SQL, 7 IBM certificates in total. In progress: IBM RAG and Agentic AI Professional Certificate.",

  links: {
    github: "https://github.com/BigDave07",
    linkedin: "https://www.linkedin.com/in/david-oladipupo-088668326",
    email: "mailto:daveed3k3k@gmail.com",
  },
} as const;

export const socials = [
  { label: "GitHub", href: site.links.github, external: true },
  { label: "LinkedIn", href: site.links.linkedin, external: true },
  { label: "Email", href: site.links.email, external: false },
] as const;

/** Marquee strip content (kinetic, decorative). */
export const marqueeItems = [
  "Claude API",
  "TypeScript",
  "React Native",
  "Next.js",
  "Supabase",
  "Python",
  "Agent orchestration",
  "Hackathon winner",
  "Open to SWE + AI roles",
];
