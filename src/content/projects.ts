import type { StaticImageData } from "next/image";

import zasmate from "../../public/projects/zasmate.png";
import shopmart from "../../public/projects/shopmart.png";
import pharma from "../../public/projects/pharma.png";
import aatbazar from "../../public/projects/aatbazar.png";
import shakilPortfolio from "../../public/projects/shakil-portfolio.webp";
import tinderClone from "../../public/projects/tinderClone.webp";

/** The engineering write-up shown under a project. Facts only: checked against the code or a published article. */
export type CaseStudy = {
  /** What happens to one request, in order. */
  flow?: { title: string; intro?: string; steps: string[] };
  decisions: { title: string; text: string }[];
  failures?: { when: string; then: string }[];
  /** Slugs of published posts about this project. */
  articles?: string[];
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  description: string;
  stack: string[];
  image: StaticImageData;
  imageAlt: string;
  /** Crop anchor for list thumbnails; tall screenshots read best from the top. */
  imagePosition?: "top" | "center";
  live?: string;
  source?: string;
  featured?: boolean;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "zasmate",
    title: "Zasmate",
    kind: "AI customer messaging SaaS",
    summary:
      "Answers customer messages for businesses across seven channels, in Bangla, Banglish and English.",
    description:
      "Multi-tenant SaaS that answers customer messages for businesses across WhatsApp, Messenger, Instagram, web chat, email, Telegram and SMS. Replies are generated from each business's own catalogue and policies, in Bangla, Banglish or English. It also replies to Facebook comments, hands sensitive requests such as refunds to a person, and keeps an audit log of every action. Teams share one inbox, and usage is limited per plan.",
    stack: [
      "NestJS",
      "PostgreSQL RLS",
      "pgvector",
      "LangGraph",
      "BullMQ",
      "Redis",
      "Meta Graph API",
      "OpenTelemetry",
      "Next.js",
    ],
    image: zasmate,
    imageAlt: "Zasmate landing page: The AI teammate that reads your catalogue",
    imagePosition: "top",
    live: "https://zasmate.com/",
    featured: true,
    caseStudy: {
      flow: {
        title: "How a message is handled",
        intro: "From the webhook to the reply, in order.",
        steps: [
          "A channel delivers the message as a webhook, and its signature is checked before anything else.",
          "The provider's event id is claimed in Redis, so a redelivered event is dropped instead of answered twice.",
          "The message goes onto a BullMQ queue, so the webhook is answered quickly and the slow work happens in a worker.",
          "The worker works out which business owns the channel. If that can't be settled, the event is quarantined, not guessed.",
          "Plan limits and a policy engine decide what the agent may do for this business.",
          "The agent, a LangGraph workflow, searches only that business's catalogue and policies, under row-level security.",
          "It answers, asks a clarifying question, or hands the conversation to a person.",
          "The reply goes out through the channel's adapter, and the delivery result and an audit entry are saved.",
        ],
      },
      decisions: [
        {
          title: "Tenant isolation lives in the database",
          text: "Every request runs in a transaction that sets the tenant, and Postgres row-level security does the filtering. Queries don't add their own tenant filter, so a new query can't forget one. The API connects as a role without BYPASSRLS, and a startup check asks Postgres what that role can actually do.",
        },
        {
          title: "Vector and keyword search together",
          text: "pgvector finds questions worded differently from the catalogue; keyword search finds exact product names. A chunk with no usable embedding is still stored, so keyword search can reach it.",
        },
        {
          title: "A person instead of a guess",
          text: "When the best retrieval score is below the business's threshold, or the request is sensitive, such as a refund, the agent hands off. The check is written so that an unreadable score (NaN) escalates instead of slipping through.",
        },
        {
          title: "Retries in one place",
          text: "Model calls go through a provider-neutral layer that retries rate limits, timeouts and server errors with backoff and jitter, and follows the provider's Retry-After. Changing model provider changes one binding, not the callers.",
        },
        {
          title: "Measured, not assumed",
          text: "A grounding eval runs the orchestrator over fixed cases with a stub model and sweeps the handoff threshold, so a change in the results comes from the threshold, not from drifting setup. Requests are traced with OpenTelemetry, and token usage is recorded per tenant.",
        },
      ],
      failures: [
        {
          when: "Meta delivers the same webhook twice",
          then: "The second delivery finds its event id already claimed and is dropped. If Redis doesn't answer within a second, the delivery fails and Meta retries it later: a lost dedupe would answer the customer twice.",
        },
        {
          when: "The model provider is down",
          then: "Calls retry with backoff. A job that still fails after five attempts, about 45 seconds, goes to the dead-letter queue. The customer is told a person will reply and the conversation is handed off. That step runs no model, so it works when the model is what's down.",
        },
        {
          when: "The embeddings service is down",
          then: "Retrieval reports a failure rather than an empty result. If the business has a knowledge base, the reply is held for a person instead of drafted without it.",
        },
        {
          when: "Retrieval finds nothing relevant",
          then: "The best score falls below the business's threshold and the conversation goes to a person.",
        },
        {
          when: "The model cites a passage it wasn't given",
          then: "Citations are checked against the passages actually provided. An uncited or wrongly cited factual answer is logged as a hallucination signal.",
        },
        {
          when: "The database role could bypass row-level security",
          then: "The startup check fails instead of logging a warning and serving requests.",
        },
        {
          when: "A connected Facebook Page never sends events",
          then: "Each Page's subscription result is recorded, and missing permissions are saved on an audit entry the business can see.",
        },
      ],
      articles: ["postgres-rls-connection-role", "rag-failures-look-empty", "zasmate-meta-integration"],
    },
  },
  {
    slug: "shopmart",
    title: "Shopmart",
    kind: "Multi-vendor e-commerce",
    summary:
      "Multi-vendor store with vendor and admin dashboards, delivery tracking and tenant isolation in PostgreSQL.",
    description:
      "Multi-vendor e-commerce platform with a Next.js 16 frontend and a modular NestJS backend. Vendors run their own stores from a dashboard, admins oversee the whole marketplace from theirs, and customers can follow each delivery as it happens.",
    stack: [
      "TypeScript",
      "Next.js 16",
      "NestJS",
      "PostgreSQL (RLS)",
      "Drizzle ORM",
      "CASL",
      "JWT auth",
      "Cryptomus",
    ],
    image: shopmart,
    imageAlt: "Shopmart admin dashboard",
    imagePosition: "top",
    live: "https://shopmart.mujibulhaquetanim.dev/",
    caseStudy: {
      decisions: [
        {
          title: "Tenant isolation in the database",
          text: "Each vendor's data is kept apart by PostgreSQL row-level security, defined with Drizzle. Isolation doesn't depend on every query remembering a vendor filter.",
        },
        {
          title: "One transaction per order",
          text: "Payment, inventory and the order record are written in a single database transaction, so a failure partway through leaves nothing half-written.",
        },
        {
          title: "Access by attribute, not just role",
          text: "Vendors and admins get separate dashboards. Permissions are CASL rules, so access can depend on who owns a record, not only on the user's role.",
        },
        {
          title: "Payments and delivery",
          text: "Payments go through Cryptomus. Orders have real-time delivery tracking, with notifications on several channels.",
        },
      ],
    },
  },
  {
    slug: "social-matchmaking",
    title: "Social match-making",
    kind: "Video chat, reels and swipe matching",
    summary:
      "Meet people through live video chat, video reels and swiping, with matches drawn from a Neo4j graph.",
    description:
      "Social match-making app built as a monorepo, where people meet through live video chat, short video reels and swiping. It's built to scale horizontally, from call signalling to video delivery.",
    stack: ["WebRTC", "Socket.io", "NATS", "Redis", "PostgreSQL", "Neo4j", "FFmpeg and HLS", "AWS ECS"],
    image: tinderClone,
    imageAlt: "Swiping through profile cards in the match-making app",
    caseStudy: {
      decisions: [
        {
          title: "Calls that scale out",
          text: "Calls run peer to peer on WebRTC. Signalling goes through Socket.io, with NATS and Redis connecting the servers, so two people on different instances can still reach each other.",
        },
        {
          title: "Fast acknowledgment, batched storage",
          text: "Messages pass through NATS into PostgreSQL. The sender gets an acknowledgment in under 100 ms, and database writes are batched.",
        },
        {
          title: "Reels as HLS",
          text: "Uploaded reels are transcoded to HLS with FFmpeg on AWS ECS, so playback adapts to the viewer's connection.",
        },
        {
          title: "Matching from a graph",
          text: "Discovery and matching come from relationships stored in a Neo4j graph.",
        },
        {
          title: "Limits and sessions",
          text: "Sessions use JWT, rate limiting is backed by Redis, and an OpenAI SDK chatbot is built in.",
        },
      ],
    },
  },
  {
    slug: "aatbaazar",
    title: "AatBaazar",
    kind: "Marketplace",
    summary:
      "Marketplace with search and filtering, accounts, a cart and Stripe checkout.",
    description:
      "Marketplace with product listings, filtering and search, user authentication, a cart, and Stripe checkout.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "JWT auth"],
    image: aatbazar,
    imageAlt: "AatBaazar marketplace product listing",
    imagePosition: "top",
    live: "https://aat-baazar.mujibulhaquetanim.dev/",
  },
  {
    slug: "shafiul-azam-shakil",
    title: "Shafiul Azam Shakil",
    kind: "Personal site run from Payload CMS",
    summary:
      "Personal site for an ed-tech specialist, where the non-technical owner edits everything in Payload CMS.",
    description:
      "Personal site for a skills development and ed-tech specialist, built with Next.js and Payload CMS. The owner isn't a developer, so everything is editable in the Payload admin: page copy, projects, experience, recommendations, videos and media. The blog has two formats: long articles with a reading time, and short social-style posts under Thoughts. Both are written in Payload's rich-text editor. Visitors can book a meeting on Google Meet, Zoom or Cal.com. When booking is closed, the page sends them to the contact form. Field and training videos are grouped by category. Contact messages are delivered through Resend from the site's own domain, and a honeypot filters spam. Micro-animations run across the interface.",
    stack: ["Next.js", "Payload CMS", "Resend", "Cal.com"],
    image: shakilPortfolio,
    imageAlt: "Shafiul Azam Shakil's site: hero with his name, role and photo",
    imagePosition: "top",
    live: "https://shafiulazamshakil.com/",
  },
  {
    slug: "pharmacms",
    title: "PharmaCMS",
    kind: "Pharmacy management",
    summary:
      "Inventory, prescriptions, analytics and Stripe payments for day-to-day pharmacy work.",
    description:
      "Pharmacy management system with inventory tracking, an analytics dashboard, prescription records, quick product management, a cart, and Stripe one-time payments. Built for day-to-day pharmacy operations with a simple admin interface.",
    stack: ["Next.js", "shadcn/ui", "Node.js", "Express", "MongoDB", "Stripe", "REST API"],
    image: pharma,
    imageAlt: "PharmaCMS inventory dashboard",
  },
];

export const codeSamples = [
  {
    name: "NestJS",
    note: "Modules, guards, queues and microservice patterns",
    url: "https://github.com/mujibulhaquetanim/Backend-Functionalities/tree/main/NestJs",
  },
  {
    name: "Go",
    note: "Services, CLIs and concurrency practice",
    url: "https://github.com/mujibulhaquetanim/GoLang",
  },
  {
    name: "Authentication",
    note: "OAuth, JWT, sessions and role-based access",
    url: "https://github.com/mujibulhaquetanim/Backend-Functionalities/tree/main/Authentication",
  },
  {
    name: "Databases",
    note: "PostgreSQL, MongoDB, Redis and Neo4j",
    url: "https://github.com/mujibulhaquetanim/Backend-Functionalities/tree/main/Databases",
  },
  {
    name: "LangChain.js",
    note: "Chains, retrieval and tool calling",
    url: "https://github.com/mujibulhaquetanim/Backend-Functionalities/tree/main/LangChain-js",
  },
  {
    name: "AWS and DevOps",
    note: "Deployment, containers and CI",
    url: "https://github.com/mujibulhaquetanim/Backend-Functionalities/tree/main/DevOps",
  },
  {
    name: "Everything else",
    note: "The full backend experiments repository",
    url: "https://github.com/mujibulhaquetanim/Backend-Functionalities",
  },
];

// Bento home showcase tabs: AI SaaS, multi-tenant e-commerce, real-time systems, a marketplace.
export const showcase = ["zasmate", "shopmart", "social-matchmaking", "aatbaazar"];

// Old /work/<slug> addresses: a renamed project points at its new page, a removed one at /work.
// src/proxy.ts redirects these. A next.config redirect for /work/* never runs on Netlify,
// because the proxy runs first and sends unknown slugs to the 404.
export const movedProjects = new Map([
  ["tinder-clone", "/work/social-matchmaking"],
  ["yumdispatch", "/work"],
  ["vanilla-amazon", "/work"],
  ["scrollfeed", "/work"],
]);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
