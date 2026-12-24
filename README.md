# Mujibul Haque Tanim

Backend-focused AI engineer in Chattogram, Bangladesh. I build multi-tenant backends, real-time
systems and AI agents, mostly in TypeScript.

**Portfolio:** [mujibulhaquetanim.dev](https://mujibulhaquetanim.dev)<br>
**Resume:** [PDF](https://mujibulhaquetanim.dev/Mujibulhaquetanim-resume.pdf)<br>
**Email:** [info@mujibulhaquetanim.dev](mailto:info@mujibulhaquetanim.dev)<br>
**LinkedIn:** [in/mujibulhaquetanim](https://www.linkedin.com/in/mujibulhaquetanim/)

## Current work

At [MeshEver](https://meshever.com) I build [Zasmate](https://zasmate.com), an AI agent that
answers customer messages for businesses on WhatsApp, Messenger, Instagram, web chat, email,
Telegram and SMS. It replies in Bangla, Banglish or English from each business's own catalogue.

How a message is handled, from webhook to reply:

```mermaid
flowchart LR
  A["Channel webhook"] --> B["Signature check"]
  B --> C{"Event id already<br>claimed in Redis?"}
  C -- yes --> X["Dropped"]
  C -- no --> D["BullMQ queue"]
  D --> E{"Tenant resolved?"}
  E -- no --> Q["Quarantined"]
  E -- yes --> F["Plan limits and<br>policy engine"]
  F --> G["LangGraph agent searches<br>the tenant's data under RLS"]
  G --> H{"Confident and<br>not sensitive?"}
  H -- yes --> I["Reply through the channel<br>adapter, plus an audit entry"]
  H -- no --> J["Handed to a person"]
```

My contributions:

- Tenant isolation with PostgreSQL row-level security, plus a startup check that fails if the
  database connection could bypass it.
- The RAG agent (pgvector plus keyword search), which hands the conversation to a person when it
  isn't confident and always hands over refunds and other sensitive requests.
- Webhook processing that never answers the same event twice: each provider event is claimed in
  Redis, failed jobs retry on BullMQ, and a message the AI can't answer is handed to a person.
- Meta Graph API webhooks for messages and replies to Facebook comments.

<details>
<summary>What happens when each part fails</summary>

- **Meta delivers the same webhook twice:** the second delivery finds its event id claimed and
  is dropped. If Redis doesn't answer within a second, the delivery fails and Meta retries it
  later, because a lost dedupe would answer the customer twice.
- **The model provider is down:** calls retry with backoff. A job that still fails after five
  attempts goes to the dead-letter queue, and the customer is told a person will reply. That
  step runs no model, so it works when the model is what's down.
- **The embeddings service is down:** retrieval reports a failure instead of an empty result,
  and the reply is held for a person instead of drafted without the knowledge base.
- **The model cites a passage it wasn't given:** citations are checked against the passages
  actually provided, and a wrong one is logged as a hallucination signal.
- **The database role could bypass row-level security:** the startup check fails instead of
  logging a warning and serving requests.

</details>

The [case study](https://mujibulhaquetanim.dev/work/zasmate) walks through the design decisions
in full.

## Experience

- **2026 to now: Full-Stack AI Engineer, MeshEver.** Building Zasmate, described above.
- **2025: Full-Stack Developer, 3Zero Digital.** Designed a worker pool with batched writes
  that raised backend throughput by 45% and cut latency in half. Shipped agentic RAG on MCP
  servers for support triage, which cut support tickets by about 25%, and added structured
  logging, tracing and rate limiting.
- **2023 to 2024: Freelance.** Client work across full builds, features on larger codebases
  (backend, database or frontend) and bug fixing, mostly authentication, real-time APIs and
  performance tuning.

## Selected work

| Project | What it is | Built with |
| --- | --- | --- |
| [Zasmate](https://zasmate.com) | Multi-channel AI customer messaging SaaS | NestJS, PostgreSQL (RLS), pgvector, LangGraph, BullMQ, Redis, Meta Graph API |
| [Shopmart](https://shopmart.mujibulhaquetanim.dev) | Multi-vendor store with vendor and admin dashboards and per-tenant data isolation | NestJS, Next.js, PostgreSQL (RLS), Drizzle, CASL |
| [Social match-making](https://mujibulhaquetanim.dev/work/social-matchmaking) | Live video chat, video reels and swipe matching drawn from a graph | WebRTC, Socket.io, NATS, Redis, Neo4j, FFmpeg/HLS, AWS ECS |
| [AatBaazar](https://aat-baazar.mujibulhaquetanim.dev) | Marketplace with search, accounts and Stripe checkout | Next.js, PostgreSQL, Stripe |

These are a selection from 20+ projects delivered since 2023. More, with screenshots, are on
[the portfolio](https://mujibulhaquetanim.dev/work).
Smaller experiments live in [Backend-Functionalities](https://github.com/mujibulhaquetanim/Backend-Functionalities)
and [Frontend-Functionalities](https://github.com/mujibulhaquetanim/Frontend-Functionalities).

## Stack

| Area | Tools |
| --- | --- |
| Every day | TypeScript, Node.js, NestJS, PostgreSQL, Redis, BullMQ, LangGraph, Next.js, Docker, AWS |
| Backend | Fastify, GraphQL, gRPC, tRPC, Zod, Python, FastAPI, Go |
| Real-time and messaging | WebRTC, Socket.io, NATS, RabbitMQ, Kafka, FFmpeg, HLS |
| AI | LangChain, MCP, A2A, OpenAI SDK, Gemini API, pgvector, Qdrant, n8n |
| Data | Prisma, Drizzle, MongoDB, Neo4j |
| Auth and access | OAuth, JWT, RBAC, ABAC, CASL, Better Auth, Passport |
| Delivery and observability | GitHub Actions, Terraform, Kubernetes, NGINX, Cloudflare, OpenTelemetry, Prometheus, Grafana, Linux |
| Frontend | React, React Native, TanStack Query, Redux, Tailwind CSS, shadcn/ui |

## How I work

- Model the domain before the database.
- Make the secure option the default one.
- Ship small changes often, and watch them in production.

## Research

M.Sc. in Computer Science and Engineering, International Islamic University Chittagong (2026).
B.Sc. in Computer Science and Engineering, Port City International University (2023).

- [Leakage-aware multi-class detection of AI-generated phishing emails](https://github.com/mujibulhaquetanim/Multi-Class-Detection-of-AI-Generated-Phishing)
  using stylometric features and stacked ensembles (M.Sc. research)
- E-commerce demand forecasting compared across machine learning models, with explainable AI
- Gender prediction of Bengali names with ensembles and BERT (B.Sc. research)

## GitHub activity

Daily commits since 1 January 2024.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=mujibulhaquetanim&theme=dark&hide_border=true&border_radius=6" />
  <img src="https://streak-stats.demolab.com?user=mujibulhaquetanim&theme=default&hide_border=true&border_radius=6" height="180" alt="GitHub contribution streak for mujibulhaquetanim" />
</picture>

## Open to

Backend, AI application and full-stack roles, remote or on-site, and project collaborations. Reach me by
[email](mailto:info@mujibulhaquetanim.dev) or on [LinkedIn](https://www.linkedin.com/in/mujibulhaquetanim/).
