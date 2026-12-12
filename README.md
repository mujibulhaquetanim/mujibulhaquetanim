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

My contributions:

- Tenant isolation with PostgreSQL row-level security, plus a startup check that fails if the
  database connection could bypass it.
- The RAG agent (pgvector plus keyword search), which hands the conversation to a person when it
  isn't confident and always hands over refunds and other sensitive requests.
- Webhook processing that never answers the same event twice: each provider event is claimed in
  Redis, failed jobs retry on BullMQ, and a message the AI can't answer is handed to a person.
- Meta Graph API webhooks for messages and replies to Facebook comments.

The [case study](https://mujibulhaquetanim.dev/work/zasmate) walks through the message flow, the
design decisions and what happens when each part fails.

## Experience

- **2026 to now: Full-Stack AI Engineer, MeshEver.** Building Zasmate, described above.
- **2025: Full-Stack Developer, 3Zero Digital.** Designed a worker pool with batched writes
  that raised backend throughput by 45% and cut latency in half. Shipped agentic RAG on MCP
  servers for support triage, which cut support tickets by about 25%.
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

**Every day:** TypeScript, Node.js, NestJS, PostgreSQL, Redis, BullMQ, Next.js, React, Docker, AWS<br>
**Real-time and messaging:** WebRTC, Socket.io, NATS, RabbitMQ, Kafka<br>
**AI:** LangGraph, LangChain, MCP, OpenAI SDK, pgvector, n8n<br>
**Also worked with:** Go, Python, FastAPI, GraphQL, gRPC, tRPC, MongoDB, Neo4j, Drizzle, NGINX,
Terraform, Kubernetes, Grafana, Tailwind CSS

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
