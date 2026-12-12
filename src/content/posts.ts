import { ragFailuresLookEmpty } from "@/content/articles/rag-failures-look-empty";
import { rlsConnectionRole } from "@/content/articles/rls-connection-role";
import { zasmateMetaIntegration } from "@/content/articles/zasmate-meta-integration";

/** Article content. `code` spans and blocks keep their text exactly; inline `backticks` render as code. */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang: string; code: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  topics: string[];
  readMinutes: number;
  status: "draft" | "published";
  /** ISO date the article went up. */
  date?: string;
  /** The article itself, for posts published on this site. */
  body?: Block[];
  /** Where a published article lives, for posts published elsewhere. */
  url?: string;
};

// Published articles first (written from real Zasmate troubleshooting logs), then drafts.
export const posts: Post[] = [
  zasmateMetaIntegration,
  ragFailuresLookEmpty,
  rlsConnectionRole,
  {
    slug: "webhooks-arrive-twice",
    title: "Every webhook arrives twice: idempotency and dead letters in Zasmate",
    excerpt:
      "How each provider event is claimed in Redis before it's processed, why that claim fails closed when Redis is slow, and what happens to a customer's message after its last retry.",
    topics: ["Distributed systems", "Redis", "BullMQ"],
    readMinutes: 7,
    status: "draft",
  },
  {
    slug: "testing-ai-handoff",
    title: "Testing when an AI agent should hand off to a person",
    excerpt:
      "A small eval harness that sweeps the handoff threshold over fixed cases, so a change in the results comes from the threshold and not from the setup.",
    topics: ["AI agents", "Evals", "RAG"],
    readMinutes: 6,
    status: "draft",
  },
  {
    slug: "clean-architecture-typescript",
    title: "Clean architecture in TypeScript: start with the domain",
    excerpt:
      "Why I write the domain layer first, and how it keeps large codebases from collapsing under their own weight.",
    topics: ["TypeScript", "Architecture"],
    readMinutes: 10,
    status: "draft",
  },
  {
    slug: "postgres-fts-vs-pgvector",
    title: "PostgreSQL full-text search or pgvector: when to use which",
    excerpt:
      "A practical comparison for AI-assisted search, with the tradeoffs and a hybrid approach that handles both keyword and semantic queries.",
    topics: ["PostgreSQL", "Search"],
    readMinutes: 7,
    status: "draft",
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
