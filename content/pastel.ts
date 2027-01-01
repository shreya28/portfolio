/**
 * Copy specific to the Pastel design mode ("Mochi's World"). Facts (roles,
 * dates, projects, research) still come from content/site.ts; this file only
 * holds the words, jokes and groupings from Shreya's brief.
 */
import type { Mood } from "@/components/pastel/Bunny";

export const pastel = {
  greeting: "Hey, I'm Shreya!",
  tagline: "10 internships in, building AI that actually ships.",
  description:
    "Computer Science undergraduate exploring AI, intelligent systems, full-stack engineering and the exciting intersection of technology and creativity.",
  roles: ["AI/ML Enthusiast", "Software Developer", "Full-Stack Engineer", "Researcher"],
  contactHeadline: "Have an idea? Let's build it!",
  contactIntro: "Always excited to meet people, collaborate on interesting ideas and create things that make a difference.",
  footer: "Designed with curiosity, built with code and supervised by Mochi.",
};

/** Skills exactly as grouped in the brief. */
export const pastelSkills: { category: string; tint: string; items: string[] }[] = [
  { category: "Programming", tint: "var(--pink)", items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"] },
  {
    category: "Frontend",
    tint: "var(--blue)",
    items: ["React", "Next.js", "React Native", "Flutter", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "SVG"],
  },
  { category: "Backend", tint: "var(--mint)", items: ["Node.js", "FastAPI", "Flask", "REST APIs", "Prisma", "Razorpay"] },
  { category: "Databases", tint: "var(--lemon)", items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Neon"] },
  { category: "Cloud & Tools", tint: "var(--peach)", items: ["AWS", "Docker", "Kubernetes", "Git", "GitHub", "Postman", "Figma"] },
  {
    category: "AI / ML",
    tint: "var(--lavender)",
    items: [
      "Machine Learning",
      "Deep Learning",
      "PyTorch",
      "TensorFlow",
      "Reinforcement Learning",
      "Stable-Baselines3",
      "RLlib",
      "GANs",
      "Diffusion Models",
      "Generative AI",
      "LLMs",
      "NLP",
      "RAG",
    ],
  },
  { category: "Core CS", tint: "var(--pink)", items: ["OOP", "DSA", "Operating Systems", "DBMS"] },
  {
    category: "Geospatial & Simulation",
    tint: "var(--mint)",
    items: ["GeoPandas", "QGIS", "OpenStreetMap", "GDAL", "SUMO", "NetworkX"],
  },
  { category: "Dashboards & APIs", tint: "var(--blue)", items: ["Streamlit", "Dash", "Google Maps API", "OpenWeatherMap API"] },
];

/** One-line, factual "what is it" for each skill tooltip. Where she used it comes from site data. */
export const skillBlurbs: Record<string, string> = {
  C: "Systems language — memory, pointers, the metal.",
  "C++": "C with classes, STL and speed.",
  Java: "Object-oriented workhorse; DSA practice.",
  Python: "ML, research code and APIs.",
  JavaScript: "The language of the web.",
  TypeScript: "JavaScript with types that catch bugs early.",
  React: "Component-based UI library.",
  "Next.js": "React framework with routing, APIs and server rendering.",
  HTML: "Structure and semantics of web pages.",
  CSS: "Layout, styling and animation.",
  "Tailwind CSS": "Utility-first styling.",
  "Node.js": "JavaScript on the server.",
  FastAPI: "Fast, typed Python web APIs.",
  "REST APIs": "Designing and integrating HTTP APIs.",
  PostgreSQL: "Relational database (with PostGIS for maps).",
  MySQL: "Relational database.",
  Prisma: "Type-safe ORM for Node.js.",
  Neon: "Serverless Postgres.",
  "Machine Learning": "Models that learn patterns from data.",
  "Deep Learning": "Neural networks for perception and generation.",
  "Generative AI": "GANs, diffusion and LLMs that create content.",
  LLMs: "Prompting, RAG, tool calling and evals.",
  "Reinforcement Learning": "Agents that learn by trial and reward.",
  Git: "Version control.",
  GitHub: "Code hosting and collaboration.",
  Docker: "Containers for reproducible environments.",
  Postman: "Testing and documenting APIs.",
  "React Native": "React for native mobile apps.",
  Flutter: "Google's toolkit for cross-platform apps.",
  Bootstrap: "CSS framework for responsive layouts.",
  SVG: "Vector graphics and animation for the web.",
  Flask: "Lightweight Python web framework.",
  Razorpay: "Payments integration for Indian apps.",
  SQLite: "Small, file-based SQL database.",
  MongoDB: "Document (NoSQL) database.",
  AWS: "Amazon's cloud platform.",
  Kubernetes: "Running containers at scale (fundamentals).",
  Figma: "Design and prototyping.",
  PyTorch: "Deep learning framework.",
  TensorFlow: "Deep learning framework.",
  "Stable-Baselines3": "Reliable RL algorithm implementations in PyTorch.",
  RLlib: "Scalable reinforcement learning library.",
  GANs: "Generator vs discriminator networks that create data.",
  "Diffusion Models": "Generate data by learning to remove noise.",
  NLP: "Making sense of human language.",
  RAG: "Grounding LLM answers in retrieved documents.",
  OOP: "Object-oriented programming.",
  DSA: "Data structures and algorithms.",
  "Operating Systems": "Processes, memory, scheduling and files.",
  DBMS: "Joins, normalisation and query optimisation.",
  GeoPandas: "Geospatial data in Python.",
  QGIS: "Desktop GIS for maps and spatial analysis.",
  OpenStreetMap: "Open map data of the world's roads.",
  GDAL: "Library for reading and converting geodata.",
  SUMO: "Open-source traffic simulator.",
  NetworkX: "Graphs and network algorithms in Python.",
  Streamlit: "Quick Python data apps and dashboards.",
  Dash: "Plotly's framework for analytic dashboards.",
  "Google Maps API": "Maps, places and routes from Google.",
  "OpenWeatherMap API": "Live weather data.",
};

export type MochiLine = { text: string; mood?: Mood };

/** Picks one line at random, so repeat visits don't hear the same joke. */
export function pick(line: MochiLine | MochiLine[]): MochiLine {
  return Array.isArray(line) ? line[Math.floor(Math.random() * line.length)] : line;
}

/** What Mochi says when each section comes into view (once per visit, one variant picked at random). */
export const guideLines: Record<string, MochiLine[]> = {
  home: [
    { text: "Hiii! I'm Mochi. If you're a recruiter, you're in the right place. If you're not, also the right place. ♡", mood: "excited" },
    { text: "Oh! A visitor! Quick, everyone act natural. *hides carrot* *straightens résumé*", mood: "surprised" },
    { text: "Welcome! Short version: 9.88 CGPA, 10 internships, ships AI. Long version: keep scrolling. ♡", mood: "excited" },
  ],
  about: [
    { text: "9.88 out of 10. I'd round it up for her, but she'd say that's not how numbers work. She's right. Annoyingly.", mood: "laughing" },
    { text: "CSE at SRMIST, already doing the work most people start after graduating. I just do the cheering.", mood: "happy" },
    { text: "Top grades AND real-world work? She didn't pick one. Overachiever behaviour. I respect it.", mood: "excited" },
  ],
  experience: [
    { text: "10 internships and a founding-team role. Her calendar has more stand-ups than I have carrots.", mood: "excited" },
    { text: "AI at StudAI One, Google Gemini ambassador, full-stack at Genospark… she doesn't do 'one lane'.", mood: "excited" },
    { text: "Every title here is straight from her résumé. No fluff. The fluff is all me. ♡", mood: "laughing" },
  ],
  projects: [
    { text: "Click a project: the problem, what she built, and the stack. Very clear. Very hireable.", mood: "excited" },
    { text: "She builds things end to end: model, backend, UI. I build… vibes.", mood: "laughing" },
    { text: "My favourite part of the tour. Several have code on GitHub, so you don't have to take my word for it.", mood: "excited" },
  ],
  research: [
    { text: "She's teaching AI to find better routes. I still get lost between Home and About.", mood: "laughing" },
    { text: "Undergraduate research in reinforcement learning. Yes, while doing internships. No, I don't know when she sleeps.", mood: "surprised" },
    { text: "Research zone. Please lower your voice, the neural networks are training.", mood: "thinking" },
  ],
  skills: [
    { text: "Python, React, PyTorch, LLMs… hover any skill and I'll tell you where she actually used it.", mood: "happy" },
    { text: "Her stack covers AI, backend and frontend. Mine covers naps. We each have our gifts.", mood: "laughing" },
    { text: "Fun fact: she learns new tools faster than I learn new tricks. And I'm very talented.", mood: "excited" },
  ],
  achievements: [
    { text: "Hackathons, awards and leadership roles. Flip a card. I dare you. I double-dog-bunny dare you.", mood: "excited" },
    { text: "The trophy shelf! I polished these myself. With my ears.", mood: "happy" },
  ],
  contact: [
    { text: "Hiring for an SDE or AI/ML internship? This is the part where you say hi. ♡", mood: "excited" },
    { text: "You made it to the end! Most recruiters skim. You read. You two would get along.", mood: "excited" },
    { text: "Résumé's one click away. Her inbox is one more. Easiest two clicks of your day. ♡", mood: "happy" },
  ],
};

/** Reactions to things the visitor does. Lists are picked in order, so they never repeat back-to-back. */
export const reactions = {
  poke: [
    { text: "HELLOOO! You found me! ♡", mood: "excited" },
    { text: "Hehe, that tickles!", mood: "laughing" },
    { text: "Boop received. Boop returned. *boop*", mood: "happy" },
    { text: "You're very good at clicking. Shreya's very good at coding. Great team.", mood: "laughing" },
    { text: "Okay, enough about me. Let's talk about Shreya!", mood: "happy" },
  ],
  pokedTooMuch: { text: "Okay, OKAY. I'm awake. I bruise like a peach, you know. 🍑", mood: "surprised" },
  celebrate: [
    { text: "Ooh, shiny! Another milestone unlocked!", mood: "excited" },
    { text: "Confetti budget: exceeded. Worth it.", mood: "laughing" },
    { text: "She's collecting these faster than I collect carrots.", mood: "excited" },
  ],
  projectOpen: [
    { text: "That project took serious brainpower. Mine is currently buffering.", mood: "thinking" },
    { text: "Ooh, the engineering bits. Put on your thinking ears.", mood: "thinking" },
    { text: "Great pick! I'd have picked it too. I pick everything. I'm very supportive.", mood: "excited" },
  ],
  resume: { text: "Résumé incoming! One page, no fluff. Unlike me, I'm all fluff. ♡", mood: "excited" },
  proOn: { text: "Recruiter mode on. I'll be quiet and let her work speak. It's very loud work.", mood: "happy" },
  proOff: { text: "Fun mode restored. The confetti union thanks you.", mood: "excited" },
  copied: { text: "Email copied! Go say hi. I'll keep your seat warm. ♡", mood: "laughing" },
  wakeUp: [
    { text: "I wasn't sleeping. I was… indexing.", mood: "surprised" },
    { text: "Huh? Oh! Yes! I was definitely awake. Totally. *yawn*", mood: "surprised" },
    { text: "You're back! I dreamt about carrots. And a 10/10 CGPA. Mostly carrots.", mood: "laughing" },
  ],
  speedy: { text: "Whoa, speed reader! Slow down, the good stuff is in the middle! 💨", mood: "surprised" },
  returning: { text: "You're back! I knew you'd miss me. ♡", mood: "excited" },
  night: { text: "Up late? Same. Bunnies are crepuscular. Look it up. 🌙", mood: "sleepy" },
  /** Little things she says on her own while you read. */
  chatter: [
    { text: "Psst, recruiter? Ask me \"why should we hire her?\" I've been practising my answer.", mood: "excited" },
    { text: "Fun fact: I'm 40% fluff, 60% JavaScript.", mood: "laughing" },
    { text: "I can answer questions AND drive the page for you. Agentic AI, in bunny form. ♡", mood: "happy" },
    { text: "Tip: ask me to \"open her resume\". I can drive the page! Vroom vroom.", mood: "excited" },
    { text: "Is it snack time? It feels like snack time. 🥕", mood: "thinking" },
    { text: "I asked for a raise. She gave me a CSS animation and a better prompt. Fair, honestly.", mood: "laughing" },
    { text: "Busy recruiter? Ask me for the 30-second summary. I'm great at short. Look at me.", mood: "happy" },
    { text: "10 internships before graduating. I've had 0. I'm not jealous. *is a little jealous*", mood: "laughing" },
    { text: "*stretches ears* Ready for questions. About her projects, her stack, anything. ♡", mood: "happy" },
  ],
  hover: [
    { text: "Oh hi! Are you going to click me? You should click me. ♡", mood: "excited" },
    { text: "*pretends not to notice the cursor* …", mood: "happy" },
    { text: "Hovering, I see. Bold strategy.", mood: "laughing" },
  ],
  cgpa: [
    { text: "9.88! I tried to count that high once. I needed a nap after.", mood: "laughing" },
    { text: "That number is very shiny. I'm not allowed to lick it.", mood: "excited" },
  ],
  internships: [
    { text: "All real internships! Click it to see what she did at each one.", mood: "excited" },
    { text: "That list keeps getting longer. I'm running out of paper. And paws.", mood: "laughing" },
  ],
  tech: [
    { text: "Ooh, she uses that one a lot!", mood: "excited" },
    { text: "That's one of her favourite tools. Mine is the nap.", mood: "laughing" },
  ],
  tabBack: [
    { text: "You came back! I kept your seat warm. ♡", mood: "excited" },
    { text: "Where'd you go?! I was about to say something really clever.", mood: "surprised" },
  ],
  copyText: { text: "Copying notes? Good idea. There will be a quiz. (There won't.)", mood: "laughing" },
} satisfies Record<string, MochiLine | MochiLine[]>;

export const chatStarters = [
  "Who is Shreya?",
  "Show me her best projects.",
  "Tell me about SmartRoute AI.",
  "What technologies does she work with?",
  "What research is she doing?",
  "What internships has she completed?",
  "Is she interested in software engineering roles?",
  "Open her resume.",
  "Take me to her research.",
  "Where can I find her GitHub?",
  "Why should I consider her for my team?",
];

/** Extra achievement detail Shreya supplied. */
export const achievementExtras: Record<string, string> = {};

/** Order puts CGPA (About) and internships (Experience) first, as Shreya asked. */
export const pastelNav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

/** Pastel identity per project (by id from content/site.ts). */
export const projectTints: Record<string, { bg: string; ink: string; label: string }> = {
  smartroute: { bg: "#BDE6FF", ink: "#2C6494", label: "Research · Featured" },
  marketmind: { bg: "#DCCBFF", ink: "#5E43A8", label: "Full-stack · Maps" },
  bondly: { bg: "#FFB8D2", ink: "#A43868", label: "Android" },
  industrialtwin: { bg: "#FFF0A8", ink: "#86640A", label: "Industrial AI" },
  "diet-planner": { bg: "#BCEFD9", ink: "#24734D", label: "Full-stack" },
};

/** The brief's wording for some projects. */
export const projectOverrides: Record<string, { description?: string }> = {
  industrialtwin: {
    description: "A self-learning industrial digital twin for intelligent monitoring and optimisation, focused on data center cooling systems.",
  },
  smartroute: {
    description: "Reinforcement learning and generative path optimisation for autonomous navigation systems.",
  },
  marketmind: {
    description: "A market research platform that maps businesses across Tamil Nadu and tests whether a new site makes sense. Built during my SWOT Management Strategy internship.",
  },
};
