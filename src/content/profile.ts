import type { ArchiveProject } from "./types.ts";

export const site = {
  url: "https://monikumari.vercel.app",
  title: "Moni Kumari — Software Engineering & Applied AI",
  description:
    "Computer Science (Data Science) undergraduate building production software, reliable AI systems, a database engine and developer tools. Open to 2027 internships.",
};

export const profile = {
  name: "Moni Kumari",
  shortBio:
    "CSE (Data Science) undergraduate at CMR Institute of Technology, Bengaluru, graduating 2028. I build software products, reliable AI systems, developer tools and data infrastructure.",
  availability: "Open to 2027 internships — software, backend, AI and data engineering",
  location: "Bengaluru, India",
  email: "monik.work07@gmail.com",
  photo: "/moni.jpeg",
  resume: "/resume.pdf",
  /** Shown next to the résumé link so nobody mistakes an old copy for the latest. */
  resumeUpdated: "2026",
  links: {
    github: "https://github.com/0xMoni",
    linkedin: "https://www.linkedin.com/in/moni-kumariii",
    x: "https://twitter.com/monii_k07",
  },
};

export const education = {
  school: "CMR Institute of Technology, Bengaluru",
  degree: "B.E. Computer Science & Engineering (Data Science)",
  years: "2024 – 2028",
  cgpa: "8.86 / 10",
};

export type Achievement = { title: string; detail: string; year: string; link?: string };

export const achievements: Achievement[] = [
  {
    title: "Razorpay AI Buildathon",
    detail: "Shortlisted for technical interviews with RetryRight.",
    year: "2026",
    link: "/work/retryright",
  },
  {
    title: "Google Solution Challenge",
    detail: "Participated with SahayakAI, a multilingual emergency-triage assistant for hospitality built on Gemini 2.5 Flash. Team of two.",
    year: "2026",
  },
  {
    title: "INNOVATEX 4.0, Presidency University",
    detail: "Built two working prototypes — LitterLens and Syntrix — within the nine-hour hackathon. Team of two.",
    year: "2026",
  },
  {
    title: "NMIT Sparklab Designathon",
    detail: "UI mockups and user flows under time constraints. Team of four.",
    year: "2025",
  },
];

export type Contribution = {
  repo: string;
  repoUrl: string;
  title: string;
  pr: number;
  url: string;
  status: "Merged";
  date: string;
  /** From the GitHub PR page. */
  stats: { files: number; additions: number; deletions: number };
  summary: string;
};

export const contributions: Contribution[] = [
  {
    repo: "The-Boring-Education/TBE-Web",
    repoUrl: "https://github.com/The-Boring-Education/TBE-Web",
    title: "fix: remove unused userId prop from GamificationCard",
    pr: 1113,
    url: "https://github.com/The-Boring-Education/TBE-Web/pull/1113",
    status: "Merged",
    date: "July 2026",
    stats: { files: 3, additions: 3, deletions: 13 },
    summary:
      "GamificationCard read user state from context, so its userId prop was silently ignored by every caller. Removed the dead prop and cleaned up its call sites in a TypeScript/Next.js Turborepo monorepo; verified with the full 18-task build and type check before review.",
  },
];

export type SkillGroup = { name: string; items: { name: string; usedIn?: string[] }[] };

/** `usedIn` holds project slugs, rendered as links so each skill points at evidence. */
export const skills: SkillGroup[] = [
  {
    name: "Languages",
    items: [
      { name: "Python", usedIn: ["quarry", "debug-squad"] },
      { name: "TypeScript", usedIn: ["unitrack", "retryright", "goirl"] },
      { name: "JavaScript" },
      { name: "SQL", usedIn: ["quarry", "goirl"] },
      { name: "Scala" },
    ],
  },
  {
    name: "Backend & full-stack",
    items: [
      { name: "Next.js", usedIn: ["unitrack", "goirl"] },
      { name: "React / React Native", usedIn: ["unitrack"] },
      { name: "Node.js" },
      { name: "Firebase", usedIn: ["unitrack"] },
      { name: "REST APIs & webhooks" },
      { name: "Payments (Razorpay)", usedIn: ["unitrack", "retryright"] },
    ],
  },
  {
    name: "AI engineering",
    items: [
      { name: "Multi-agent systems", usedIn: ["debug-squad"] },
      { name: "RAG & vector search", usedIn: ["debug-squad"] },
      { name: "LangChain / LCEL", usedIn: ["debug-squad"] },
      { name: "ChromaDB & embeddings", usedIn: ["debug-squad"] },
      { name: "LLM evaluation", usedIn: ["retryright"] },
      { name: "Structured outputs", usedIn: ["retryright", "debug-squad"] },
      { name: "Groq · Ollama · Gemini", usedIn: ["retryright", "debug-squad", "unitrack"] },
    ],
  },
  {
    name: "Data & databases",
    items: [
      { name: "PostgreSQL / Supabase", usedIn: ["goirl"] },
      { name: "SQLite", usedIn: ["quarry"] },
      { name: "Firestore", usedIn: ["unitrack"] },
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "NumPy", usedIn: ["quarry"] },
      { name: "Columnar storage & query optimisation", usedIn: ["quarry"] },
      { name: "Data ingestion", usedIn: ["goirl"] },
      { name: "Power BI · Tableau" },
    ],
  },
  {
    name: "Tooling & practice",
    items: [
      { name: "Git & GitHub Actions", usedIn: ["goirl"] },
      { name: "pytest · Vitest", usedIn: ["quarry", "debug-squad", "retryright"] },
      { name: "Differential & adversarial testing", usedIn: ["quarry", "retryright"] },
      { name: "Docker", usedIn: ["debug-squad"] },
      { name: "Ruff · Pydantic · Streamlit", usedIn: ["debug-squad"] },
      { name: "Vercel", usedIn: ["unitrack", "goirl"] },
      { name: "Postman" },
    ],
  },
];

export const archive: ArchiveProject[] = [
  {
    title: "LitterLens",
    year: "2026",
    description: "Satellite-imagery garbage-dump detection for Bengaluru: YOLO detection via Roboflow on map tiles, severity pins by BBMP ward, and one-tap reporting.",
    stack: ["React Native", "Expo", "Roboflow", "Firebase", "Google Maps"],
    repo: "https://github.com/0xMoni/LitterLens",
    live: "https://litterlens.vercel.app",
    context: "INNOVATEX 4.0 · team of two",
  },
  {
    title: "Syntrix",
    year: "2026",
    description: "Simulated city-scale optimisation of water, power and waste across nine Bengaluru zones, with demand prediction, sensor anomaly handling and a role-based mobile app.",
    stack: ["Node.js", "Express", "React Native", "Python"],
    repo: "https://github.com/0xMoni/syntrix",
    context: "INNOVATEX 4.0 · team of two",
  },
  {
    title: "SahayakAI",
    year: "2026",
    description: "Multilingual SOS triage, CCTV crowd analysis and auto-generated compliance reports for hospitality crisis response, built on Gemini 2.5 Flash.",
    stack: ["Gemini 2.5 Flash"],
    context: "Google Solution Challenge · team of two",
  },
  {
    title: "Two-Do",
    year: "2026",
    description: "A gamified to-do app for pairs: quests with XP, recurring tasks, QR pairing, streaks and real-time partner sync.",
    stack: ["React Native", "Expo", "TypeScript", "Firestore"],
    repo: "https://github.com/0xMoni/Two-Do",
  },
  {
    title: "Fridge2Plate",
    year: "2026",
    description: "Suggests recipes from the ingredients you already have — a mobile app backed by Firebase and Cloud Functions.",
    stack: ["TypeScript", "Firebase", "Cloud Functions"],
    repo: "https://github.com/0xMoni/Fridge2Plate",
  },
  {
    title: "Are You Shrimpin'?",
    year: "2026",
    description: "In-browser posture detection with MediaPipe that calibrates to you and sounds an alert when you hunch.",
    stack: ["Python", "MediaPipe", "OpenCV", "JavaScript"],
    repo: "https://github.com/0xMoni/Shrimpin",
  },
];
