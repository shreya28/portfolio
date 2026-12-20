/**
 * Single source of truth for all portfolio content.
 *
 * RULE: only verified facts live here (source: Shreya's resume + the brief).
 * Optional fields left empty are simply not rendered — the UI never shows
 * placeholder text.
 *
 * Copy in `about`, `site.headline` and `site.intro` comes from Shreya's own brief.
 */

export type Link = { label: string; href: string };

export const site = {
  name: "Shreya Sudhakar",
  /** Short mark shown in the navbar. */
  mark: "SHREYA.S",
  /** Public URL once deployed, e.g. "https://shreyasudhakar.dev" — used for SEO metadata. */
  url: "",
  role: "Software Engineer · AI/ML Developer · Full-Stack Builder",
  eyebrow: "Software Engineering / Artificial Intelligence",
  /** Hero heading lines. Wrap words in [brackets] to give them the cyan→violet highlight. */
  headline: ["Building the", "[intelligence] behind", "[what's next]."],
  intro:
    "I'm Shreya Sudhakar — a Computer Science undergraduate, software developer, and AI/ML enthusiast passionate about building intelligent systems and scalable software.",
  identities: ["Software Engineer", "AI/ML Developer", "Full Stack Builder"],
  /** Technical annotations around the hero visual. */
  system: [
    ["SYSTEM.STATUS", "ONLINE"],
    ["LOCATION", "INDIA"],
    ["FOCUS", "AI + SOFTWARE ENGINEERING"],
    ["VERSION", "2026.01"],
  ] as [string, string][],
  contactHeadline: "Have an interesting problem to solve?",
  contactIntro:
    "I'm always interested in meaningful engineering challenges, collaborations, research opportunities, and innovative ideas.",
  availability: "Open to opportunities",

  email: "shreya.sudhakar10@gmail.com",
  linkedin: "https://www.linkedin.com/in/shreya-sudhakar-61120a3b0/",
  github: "https://github.com/shreya28",
  /** PDF lives at /public/resume.pdf — resume buttons appear only when it exists. */
  resumeFile: "resume.pdf",
};

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  institution: "SRM Institute of Science and Technology",
  institutionShort: "SRMIST",
  years: "2025 – 2029",
  graduation: "2029",
  cgpa: "9.88",
  cgpaScale: "10",
};

export const about = {
  heading: "Beyond writing code.",
  paragraphs: [
    "I'm Shreya Sudhakar, pursuing B.Tech in Computer Science and Engineering at SRM Institute of Science and Technology.",
    "I enjoy engineering software systems, exploring artificial intelligence, developing full-stack applications, and solving challenging technical problems.",
    "My interests span software engineering, machine learning, generative AI, backend architecture, and intelligent automation.",
    "I believe in learning by building — transforming technical concepts into functional, scalable products.",
  ],
  highlights: [
    ["Degree", "B.Tech Computer Science & Engineering"],
    ["Institution", "SRM Institute of Science and Technology"],
    ["CGPA", "9.88 / 10"],
    ["Expected graduation", "2029"],
  ] as [string, string][],
  philosophy: [
    ["Build", "Turn ideas into working products."],
    ["Engineer", "Focus on architecture, scalability, and reliability."],
    ["Explore", "Continuously investigate emerging technologies."],
    ["Improve", "Learn, experiment, and iterate."],
  ] as [string, string][],
};

export type Experience = {
  organization: string;
  role: string;
  period?: string;
  /** Work mode / location, e.g. "Hybrid · Chennai". */
  type?: string;
  summary?: string;
  contributions?: string[];
  technologies?: string[];
};

export const experience: Experience[] = [
  {
    organization: "StudAI One",
    role: "AI/ML Engineer Intern",
    period: "Oct 2026 — Present",
    type: "Hybrid · Chennai",
    // Public-facing: outcomes only, no internal architecture or cost details.
    contributions: [
      "Build and improve LLM-powered product features using prompt design, retrieval-augmented generation, tool calling and structured outputs.",
      "Set up evaluations that measure answer quality, catch errors and hallucinations, and track improvement over time.",
    ],
    technologies: ["LLMs", "RAG", "Tool calling", "Evaluations"],
  },
  {
    organization: "Genospark",
    role: "Full-Stack Developer Intern",
    period: "Aug 2026 — Nov 2026",
    contributions: [
      "Developed Next.js frontend features, integrated backend APIs, and implemented database connectivity and authentication.",
      "Feature development, debugging and unit testing following an MVC-based architecture with Prisma.",
    ],
    technologies: ["Next.js", "Prisma", "REST APIs", "Authentication"],
  },
  {
    organization: "Accemberg Technologies",
    role: "Software Engineer Intern",
    period: "Oct 2026 — Nov 2026",
    type: "Hybrid · Chennai",
    contributions: [
      "Worked on full-stack development with React and Node.js, rapid MVP deployment and custom enterprise platforms, reporting to the Director and CTO.",
      "Integrated AI/ML capabilities (LLMs, NLP) and built automation and IoT solutions.",
      "Designed system architecture and microservices; managed cloud infrastructure on AWS and GCP with Kubernetes.",
    ],
    technologies: ["React", "Node.js", "LLMs", "NLP", "AWS", "GCP", "Kubernetes"],
  },
  {
    organization: "NeuraMorphix Technologies",
    role: "Founding Team Member (AI/ML)",
    period: "Nov 2026",
    type: "On-site · Chennai",
    contributions: [
      "Helped develop, test and improve AI/ML models for a privacy-first, non-diagnostic health AI platform that generates explainable insights.",
      "Supported data preprocessing, feature engineering and model evaluation, and documented experiments.",
    ],
    technologies: ["Machine Learning", "Feature engineering", "Model evaluation"],
  },
  {
    organization: "MyDearDaddy.com",
    role: "Software Engineer Intern",
    period: "Nov 2026",
    contributions: [
      "Built reusable UI automation scripts from validated test scenarios to support regression testing of AI-powered products.",
      "Used AI-assisted tools to generate test cases and find coverage gaps; reported defects with reproducible steps and verified fixes.",
    ],
    technologies: ["UI automation", "Regression testing", "AI-assisted QA"],
  },
  {
    organization: "SmartRoute AI @ SRMIST",
    role: "Undergraduate Researcher (UROP)",
    type: "Supervised by Dr. Subash R.",
    contributions: [
      "Researching reinforcement learning and generative AI for real-time path planning of autonomous vehicles, drones and delivery robots.",
      "Training an RL agent on GAN- and diffusion-simulated traffic, prototyped on SUMO and OpenStreetMap with a route dashboard.",
      "Paper in preparation for a Q1-indexed IEEE journal.",
    ],
    technologies: ["Python", "Reinforcement Learning", "MaskablePPO", "SUMO", "OpenStreetMap"],
  },
];

export type ProjectVisual = "bondly" | "career" | "route" | "session" | "zolra" | "twin" | "diet";

export type Project = {
  id: string;
  name: string;
  category: string;
  /** What it is / the problem it addresses. */
  description: string;
  /** How it is built. Leave empty when not yet documented. */
  approach?: string;
  /** Hex accent used for this project's visual identity. */
  accent: string;
  visual: ProjectVisual;
  stack?: string[];
  features?: string[];
  /** Only real URLs. Leave empty and the button is not shown. */
  github?: string;
  live?: string;
};

/** Featured, in display order. SmartRoute AI leads and gets the largest treatment. */
export const projects: Project[] = [
  {
    id: "smartroute",
    name: "SmartRoute AI",
    category: "AI / Machine Learning / Autonomous Navigation",
    description: "A reinforcement learning and generative AI-powered routing system for autonomous navigation.",
    approach:
      "Combines reinforcement learning and generative traffic scenarios to investigate robust autonomous routing under dynamic disruptions.",
    accent: "#00F5FF",
    visual: "route",
    stack: ["Python", "FastAPI", "Reinforcement Learning", "MaskablePPO", "SUMO", "PostgreSQL", "PostGIS", "Redis", "Docker"],
    features: [
      "RL agent trained on GAN- and diffusion-generated traffic scenarios.",
      "Simulation on SUMO with OpenStreetMap road networks.",
      "Dashboard to visualise planned routes.",
    ],
  },
  {
    id: "careerflow",
    name: "CareerFlow AI",
    category: "Full Stack / Generative AI / SaaS",
    description: "An AI-powered career platform designed to improve resume analysis and career preparation.",
    approach:
      "Next.js API routes with Prisma and PostgreSQL behind a single dashboard; resume analysis runs on the Gemini API; authentication with Better Auth; deployed on Vercel.",
    accent: "#8FB0FF",
    visual: "career",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "REST APIs", "Authentication", "Gemini API"],
    features: [
      "Track internship and job applications and interviews, with activity analytics.",
      "AI resume analyser that scores resumes, checks ATS compatibility and suggests fixes.",
      "Career roadmap module for goals, skills and milestones.",
    ],
    live: "https://careerflow-ai-alpha.vercel.app",
    github: "https://github.com/shreya28/careerflow-ai",
  },
  {
    id: "bondly",
    name: "BONDLY",
    category: "Android / AI / Product Engineering",
    description: "An AI-powered personal relationships, memories, and celebration platform.",
    accent: "#FF7A9A",
    visual: "bondly",
    stack: ["Android", "Firebase", "PostgreSQL", "Backend APIs", "AI integrations"],
  },
  {
    id: "industrialtwin",
    name: "Industrial Twin AI",
    category: "AI / Industrial Intelligence / Digital Twins",
    description: "A self-learning industrial digital twin focused on intelligent data center cooling systems.",
    accent: "#FFB454",
    visual: "twin",
  },
  {
    id: "diet-planner",
    name: "Diet Planner",
    category: "Full Stack Development",
    description: "A web-based diet planning application with backend APIs, database integration, and meal management.",
    approach: "Calculates BMI and daily calorie needs from a user's profile, with meal logging for calories and protein.",
    accent: "#B6FF5C",
    visual: "diet",
    stack: ["Next.js", "Prisma", "SQL"],
    features: [
      "BMI and daily calorie targets from age, height, weight, goal and activity level.",
      "Meal logging with calories and protein.",
    ],
  },
];

/** Smaller builds listed under the featured work. */
export const moreProjects: { name: string; category: string; description: string; href?: string }[] = [
  {
    name: "Session Risk Copilot",
    category: "AI Security",
    description: "An AI layer for post-login session security that scores session events and decides whether to allow, require MFA, or block.",
    href: "https://github.com/shreya28/session-risk-copilot",
  },
];

export const skills: { category: string; items: string[] }[] = [
  { category: "Programming", items: ["Java", "Python", "C", "C++", "JavaScript", "TypeScript", "SQL"] },
  { category: "Frontend", items: ["React", "Next.js", "HTML", "CSS"] },
  { category: "Backend", items: ["Node.js", "FastAPI", "REST APIs"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "SQLite"] },
  {
    category: "AI / Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning fundamentals",
      "Generative AI",
      "LLMs",
      "Reinforcement Learning",
      "Prompt Engineering",
    ],
  },
  { category: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "Prisma", "Linux"] },
];

export const research = {
  title: "SmartRoute AI",
  subtitle: "Reinforcement Learning and Generative Path Optimization for Autonomous Navigation Systems",
  program: "SRM Undergraduate Research Opportunities Program (UROP)",
  supervisor: "Dr. Subash R., Associate Professor",
  /** Accurate status — the paper is not published. */
  status: "IEEE journal paper — work in progress",
  overview:
    "SmartRoute AI studies how an autonomous agent can keep choosing good routes when the road network changes underneath it.",
  problem:
    "Autonomous vehicles, drones and delivery robots need routes that adapt in real time to changing traffic and disruptions, rather than plans computed once and followed blindly.",
  motivation:
    "Routing policies are usually trained and tested on a narrow set of traffic conditions. Generating varied, realistic scenarios gives a learning agent far more of the situations it will meet in deployment.",
  methodology: [
    {
      name: "Reinforcement learning",
      body: "A MaskablePPO agent learns routing decisions, with action masking keeping it to valid moves on the road graph.",
    },
    {
      name: "Generative scenario modelling",
      body: "GANs and diffusion models generate traffic scenarios to train and stress-test the agent.",
    },
    {
      name: "Autonomous navigation",
      body: "Simulated on SUMO over OpenStreetMap road networks, with a dashboard to visualise planned routes.",
    },
    {
      name: "Experimental evaluation",
      body: "In progress — routing behaviour is being evaluated under dynamic disruptions in simulation. Results will be reported with the paper.",
    },
  ],
  pipeline: [
    "Historical Traffic Data",
    "Generative Scenario Engine",
    "Reinforcement Learning Agent",
    "Dynamic Route Optimization",
    "Performance Evaluation",
  ],
  methods: ["Reinforcement Learning", "MaskablePPO", "GANs", "Diffusion Models", "SUMO", "OpenStreetMap", "PostGIS"],
};

export type Achievement = { event: string; result: string; organizer?: string; note?: string; kind: "competition" | "participation" | "learning" };

export const achievements: Achievement[] = [
  { event: "The Big Code 2026", organizer: "Google", result: "Qualified · Round 2", kind: "competition" },
  { event: "Adobe University Hackathon 2026", organizer: "Adobe", result: "Qualified · Round 2", kind: "competition" },
  {
    event: "Naukri Campus Young Turks 2026",
    organizer: "Naukri Campus",
    result: "Qualified · Round 2",
    note: "98.06 percentile in Round 1",
    kind: "competition",
  },
  { event: "Smart India Hackathon 2026", result: "Participation", kind: "participation" },
  { event: "EDGE NOVA '26 Hackathon", result: "Participation", kind: "participation" },
  { event: "Meta Front-End Developer Course", organizer: "Meta", result: "Course", kind: "learning" },
  { event: "Grade 1 Guitar", organizer: "Trinity College London", result: "Distinction", kind: "learning" },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
