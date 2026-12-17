// Career, education and working style. Shown in short form on the home page and in full on /about.

type ExperienceItem = {
  /** The year it started (a job) or was completed (a degree). */
  year: string;
  title: string;
  detail: string;
  current?: boolean;
  /** The one-line form for the bento Career path tile. Entries without one stay off the tile. */
  short?: { title: string; detail: string };
};

export const experience: ExperienceItem[] = [
  {
    year: "2026",
    title: "Full-Stack AI Engineer, MeshEver",
    detail:
      "Building Zasmate, a multi-tenant AI SaaS that answers customers for businesses across seven channels in Bangla, Banglish and English. Enforced tenant isolation with PostgreSQL row-level security, with a startup check that fails if the connection could bypass it. Built the RAG agent (pgvector plus keyword search) that hands off to a person when it isn't confident, webhook processing that never answers the same event twice, and the Meta Graph API integration for messages and comment replies.",
    current: true,
    short: { title: "MeshEver", detail: "Full-Stack AI Engineer, building Zasmate" },
  },
  {
    year: "2026",
    title: "M.Sc. in Computer Science and Engineering",
    detail: "International Islamic University Chittagong.",
    short: { title: "M.Sc. in CSE", detail: "IIUC, research on AI-written phishing detection" },
  },
  {
    year: "2025",
    title: "Full-Stack Developer, 3Zero Digital",
    detail:
      "Designed a worker-pool architecture with batched writes that raised backend throughput by 45% and cut latency by half. Shipped agentic RAG on MCP servers for support triage, which cut support tickets by about 25%, and added structured logging, tracing and rate limiting.",
    short: { title: "3Zero Digital", detail: "+45% backend throughput, agentic RAG on MCP" },
  },
  {
    year: "2023",
    title: "Freelance full-stack development",
    detail:
      "Client work across full builds, features on larger codebases (backend, database or frontend) and bug fixing, with a focus on authentication, real-time APIs and performance tuning.",
    short: { title: "Freelance full-stack", detail: "Client builds, features and bug fixes" },
  },
  {
    year: "2023",
    title: "B.Sc. in Computer Science and Engineering",
    detail: "Port City International University.",
  },
];

export const research = [
  {
    title:
      "Leakage-Aware Multi-Class Detection of AI-Generated Phishing Emails Using Stylometric Features and Stacked Ensemble Learning",
    where: "M.Sc. research, International Islamic University Chittagong",
    url: "https://github.com/mujibulhaquetanim/Multi-Class-Detection-of-AI-Generated-Phishing.git",
  },
  {
    title:
      "A Comparative Study of Machine Learning Models for E-Commerce Demand Forecasting with Explainable AI",
    where: "International Islamic University Chittagong",
  },
  {
    title:
      "Gender Predictions of Bengali Names: An Ensemble and BERT-based Approach",
    where: "B.Sc. research, Port City International University",
  },
];

export const focusAreas = [
  {
    title: "Backend architecture",
    text: "Secure APIs and modular NestJS services, queues and idempotent webhooks, and multi-tenant data isolation with PostgreSQL row-level security.",
  },
  {
    title: "Real-time systems",
    text: "WebRTC, Socket.io, NATS and Redis for live calls, low-latency messaging and video streaming.",
  },
  {
    title: "Production AI",
    text: "RAG agents with LangGraph and MCP that answer from a business's own data, cite their sources, and hand off to a person when they aren't sure.",
  },
  {
    title: "Cloud delivery",
    text: "AWS, Docker and GitHub Actions for releases, with structured logs and OpenTelemetry tracing to see what production is doing.",
  },
];

export const principles = [
  "Model the domain before the database.",
  "Make the secure option the default one.",
  "Ship small changes often, and watch them in production.",
];

export const toolbox = [
  {
    group: "Backend",
    items: ["TypeScript", "Node.js", "NestJS", "Fastify", "GraphQL", "Zod", "Python", "Go"],
  },
  {
    group: "Real-time and messaging",
    items: ["WebRTC", "Socket.io", "NATS", "BullMQ", "Redis", "RabbitMQ", "Kafka", "FFmpeg", "HLS"],
  },
  {
    group: "AI",
    items: ["LangGraph", "LangChain", "MCP", "OpenAI SDK", "Gemini API", "A2A", "n8n"],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "pgvector", "Prisma", "Drizzle", "Redis", "MongoDB", "Neo4j", "Qdrant"],
  },
  {
    group: "Delivery and observability",
    items: ["AWS", "Docker", "Terraform", "GitHub Actions", "OpenTelemetry", "Prometheus", "Cloudflare", "NGINX", "Linux"],
  },
  {
    group: "Frontend",
    items: ["Next.js", "React", "React Native", "TanStack Query", "Redux", "Tailwind CSS", "shadcn/ui"],
  },
  {
    group: "Auth and access",
    items: ["OAuth", "JWT", "RBAC", "ABAC", "CASL", "Better Auth", "Passport"],
  },
];

// Bento theme tiles.
export const stats = [
  { to: 3, suffix: "+", label: "Years of experience" },
  { to: 20, suffix: "+", label: "Projects delivered since 2023" },
  { to: 45, suffix: "%", label: "Backend throughput gain" },
  { to: 50, suffix: "%", label: "Backend latency cut" },
];

// The Career path tile reads the same list, in short form.
export const milestones = experience.flatMap(({ year, current, short }) =>
  short ? [{ year, current, ...short }] : [],
);

export const coreStack = ["TypeScript", "Node.js", "NestJS", "PostgreSQL", "Redis", "LangGraph", "Next.js", "AWS"];
