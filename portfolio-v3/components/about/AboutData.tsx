export interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
  outcomes?: string[];
  technologies: string[];
}

export interface AITool {
  name: string;
  use: string;
  limitation: string;
}

export const bio =
  "Full Stack Developer based in Dhaka, Bangladesh. Currently at Rangs Group, building web applications across the stack with Next.js, TypeScript, and Node.js — and running the infrastructure they live on across AWS and DigitalOcean. I use AI tools daily — and I review everything they produce before it ships.";

// Profiles carried over from v2. No ratings or results listed until they're confirmed.
export const competitiveProgramming = {
  description:
    "Algorithms and data structures under contest time limits — the habit behind checking how a query or loop grows with the data before trusting it.",
  profiles: [
    { label: "CodeChef", href: "https://www.codechef.com/users/class_vigor_18" },
    { label: "HackerRank", href: "https://www.hackerrank.com/profile/ahammadabdullah1" },
  ],
};

export const experienceData: Experience[] = [
  {
    title: "Executive | Full Stack Developer",
    company: "Rangs Group",
    duration: "Mar 2026 — Present",
    description:
      "Develop and maintain multiple web applications across the full stack, and own the DevOps side: setting up, deploying and maintaining them on AWS and DigitalOcean.",
    outcomes: [
      "Built 3 internal tools — retail operations, a distribution ERP and a dealer management system — plus the company's EV commerce site, all running in production",
      "Set up and maintain multiple applications across AWS and DigitalOcean — provisioning, deployment and ongoing maintenance",
    ],
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "AWS", "DigitalOcean", "Gemini", "GSAP", "PHP"],
  },
  {
    title: "Jr Full Stack Developer",
    company: "Level 7 Marketing Solutions",
    duration: "Jan 2024 — Mar 2026",
    description:
      "Build and maintain client-facing web applications across the full stack. Collaborate directly with clients to scope features and deliver production-ready code.",
    outcomes: [
      "Delivered an insurance aggregation platform from scratch — schema-driven form engine handling 8+ form types",
      "Built a multi-tenant digital store platform on Supabase with row-level security and Stripe integration",
      "Maintained multiple concurrent client projects with zero downtime deployments",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Node.js", "MongoDB", "Supabase", "Tailwind CSS"],
  },
];

export const aiToolsData: AITool[] = [
  {
    name: "Claude",
    use: "Architecture exploration, reviewing design decisions, explaining unfamiliar codebases, drafting documentation.",
    limitation:
      "Treats every problem as isolated. I provide the system context it can't infer — what already exists, what must stay stable, what the constraints are.",
  },
  {
    name: "GitHub Copilot",
    use: "Accelerating boilerplate — form wiring, type definitions, repetitive CRUD handlers. Saves 30–40% of keystroke time on predictable patterns.",
    limitation:
      "Autocompletes confidently into wrong patterns. I review every suggestion before accepting, especially in files with non-trivial business logic.",
  },
  {
    name: "Codex ",
    use: "Bulk transformations — migrating API shapes, converting component patterns across multiple files, generating test fixtures.",
    limitation:
      "Output quality degrades fast with scope. I break transformations into small, verifiable steps rather than one large prompt.",
  },
];

export const skillsData = {
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand", "Redux"],
  backend: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Supabase", "Prisma", "REST APIs"],
  devops: ["AWS", "DigitalOcean", "Docker", "Vercel"],
  tools: ["Git", "Figma", "Postman"],
  ai: ["Claude", "GitHub Copilot", "Codex (GPT-4o)"],
};
