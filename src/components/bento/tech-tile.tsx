"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { IconType } from "react-icons";
import { FaAws, FaGolang } from "react-icons/fa6";
import { LuArrowUpRight } from "react-icons/lu";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SiNatsdotio,
  SiOpentelemetry,
  SiPrisma,
  SiCloudflare,
  SiDocker,
  SiDrizzle,
  SiFastapi,
  SiGithubactions,
  SiGraphql,
  SiLangchain,
  SiMongodb,
  SiNestjs,
  SiNeo4J,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiWebrtc,
  SiZod,
} from "react-icons/si";

const ICONS: [string, IconType][] = [
  ["TypeScript", SiTypescript],
  ["NestJS", SiNestjs],
  ["Next.js", SiNextdotjs],
  ["React", SiReact],
  ["PostgreSQL", SiPostgresql],
  ["Redis", SiRedis],
  ["WebRTC", SiWebrtc],
  ["NATS", SiNatsdotio],
  ["LangChain", SiLangchain],
  ["Prisma", SiPrisma],
  ["OpenTelemetry", SiOpentelemetry],
  ["OpenAI", RiOpenaiFill],
  ["Docker", SiDocker],
  ["AWS", FaAws],
  ["GitHub Actions", SiGithubactions],
  ["Cloudflare", SiCloudflare],
  ["Go", FaGolang],
  ["Python", SiPython],
  ["FastAPI", SiFastapi],
  ["GraphQL", SiGraphql],
  ["MongoDB", SiMongodb],
  ["Neo4j", SiNeo4J],
  ["Drizzle", SiDrizzle],
  ["Zod", SiZod],
  ["TanStack Query", SiReactquery],
  ["Tailwind CSS", SiTailwindcss],
];

// Each copy scrolls its own width plus the gap, so repeated copies loop seamlessly.
const COPIES = 3;

type Tip = { name: string; x: number; y: number };

export function TechTile() {
  // The strip and the tile clip their overflow, so the name is drawn on the body, above the icon.
  const [tip, setTip] = useState<Tip | null>(null);

  // A fixed tooltip would stay behind if the page moved under it.
  useEffect(() => {
    if (!tip) return;
    const hide = () => setTip(null);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", hide);
      window.removeEventListener("resize", hide);
    };
  }, [tip]);

  return (
    <Link
      href="/about#toolbox"
      className="tile tile-link group flex h-full items-center gap-2 overflow-hidden py-2 pl-4 pr-1 xl:pl-5"
    >
      <h2 className="flex shrink-0 items-center gap-1 text-lg font-bold tracking-tight text-white lg:text-base xl:text-xl">
        Tech stack
        <LuArrowUpRight
          aria-hidden
          className="size-4 opacity-60 transition-all duration-300 ease-out-quint group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100 xl:size-5"
        />
      </h2>
      <span className="sr-only">{ICONS.map(([name]) => name).join(", ")}</span>
      {/* Mask-based edge fade works on any tile colour, including hover. */}
      <div
        aria-hidden
        className="flex min-w-0 flex-1 overflow-hidden p-2 [--duration:45s] [--gap:2rem] [gap:var(--gap)] [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
      >
        {Array.from({ length: COPIES }, (_, copy) => (
          <div key={copy} className="marquee-track flex shrink-0 [gap:var(--gap)]">
            {ICONS.map(([name, Icon]) => (
              <span
                key={name}
                className="shrink-0"
                onPointerEnter={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setTip({ name, x: r.left + r.width / 2, y: r.top });
                }}
                onPointerLeave={() => setTip(null)}
              >
                <Icon className="size-10 text-white sm:size-12 lg:size-8 xl:size-11 short:size-8" />
              </span>
            ))}
          </div>
        ))}
      </div>
      {tip &&
        createPortal(
          <span
            aria-hidden
            style={{ left: tip.x, top: tip.y }}
            className="tech-tip pointer-events-none fixed z-50 whitespace-nowrap rounded-md border border-white/10 bg-slate-900/95 px-2 py-1 text-xs font-semibold text-white shadow-lg shadow-black/40"
          >
            {tip.name}
          </span>,
          document.body,
        )}
    </Link>
  );
}
