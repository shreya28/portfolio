/**
 * Copy specific to the Pastel design mode. Facts (roles, dates, projects,
 * research) still come from content/site.ts; this file only holds the words
 * and groupings Shreya gave in the Pastel brief.
 */

export const pastel = {
  greeting: "Hi, I'm Shreya!",
  subtitle: "Building intelligent systems, beautiful software, and ideas that make a difference.",
  roles: ["Computer Science Undergraduate", "AI/ML Enthusiast", "Full-Stack Developer", "Researcher"],
  contactHeadline: "Have something exciting in mind?",
  contactIntro: "I'm always excited to connect, collaborate, build, and learn!",
};

/** Skills exactly as grouped in the Pastel brief. `icon` keys map to simple-icons or a lucide fallback. */
export const pastelSkills: { category: string; tint: string; items: string[] }[] = [
  { category: "Programming", tint: "var(--pink)", items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"] },
  { category: "Frontend", tint: "var(--blue)", items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { category: "Backend", tint: "var(--mint)", items: ["Node.js", "FastAPI", "REST APIs"] },
  { category: "Databases", tint: "var(--butter)", items: ["PostgreSQL", "MySQL", "Prisma", "Neon"] },
  {
    category: "AI / ML",
    tint: "var(--lavender)",
    items: ["Machine Learning", "Deep Learning", "Generative AI", "LLMs", "Reinforcement Learning"],
  },
  { category: "Tools", tint: "var(--peach)", items: ["Git", "GitHub", "Docker", "Postman", "VS Code"] },
];

/** What Mochi says when each section comes into view. */
export const guideLines: Record<string, string> = {
  home: "Hi there! I'm Mochi, your tiny portfolio guide ♡ Let me show you around!",
  about: "That's Shreya! She's a Computer Science student who loves building intelligent things!",
  skills: "Look at all these technologies she's been experimenting with!",
  projects: "These are her little creations! Some involve AI, some involve full-stack engineering!",
  research: "Here's where the serious experimentation happens!",
  experience: "She's also been working with real teams and building practical solutions!",
  achievements: "A little collection of milestones along the way!",
  contact: "Like what you see? Let's say hello!",
};

/** Extra achievement detail Shreya supplied in the Pastel brief. */
export const achievementExtras: Record<string, string> = {
  "Naukri Campus Young Turks 2026": "AIR 7,774 · 98.06 percentile in Round 1",
};

export const pastelNav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

/** Pastel identity per project (by id from content/site.ts). */
export const projectTints: Record<string, { bg: string; ink: string; label: string }> = {
  smartroute: { bg: "#DCEEFF", ink: "#3F6FA8", label: "Research · Featured" },
  careerflow: { bg: "#E9DFFF", ink: "#6A4FB3", label: "Live product" },
  bondly: { bg: "#F8DDE8", ink: "#B0466F", label: "Android" },
  industrialtwin: { bg: "#FFF2C6", ink: "#9A7414", label: "Industrial AI" },
  "diet-planner": { bg: "#DDF3E5", ink: "#2F8257", label: "Full-stack" },
};

/** The brief's wording for Industrial Twin AI. */
export const projectOverrides: Record<string, { description?: string }> = {
  industrialtwin: {
    description: "A self-learning industrial digital twin for intelligent industrial monitoring and optimisation, focused on data center cooling systems.",
  },
};
