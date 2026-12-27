import { NextResponse, type NextRequest } from "next/server";
import { posts } from "@/content/posts";
import { movedProjects, projects } from "@/content/projects";
import { recommendations } from "@/content/recommendations";

const known = {
  work: new Set(projects.map((p) => p.slug)),
  writing: new Set(posts.map((p) => p.slug)),
};

const forwarded = new Map(
  posts.filter((p) => !p.body && p.status === "published" && p.url).map((p) => [p.slug, p.url!]),
);

// These have to run before rendering: notFound() or redirect() after streaming
// starts turns into a 500 on Netlify.
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (section === "recommendations" && !slug && !recommendations.enabled) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
  const moved = section === "work" && slug ? movedProjects.get(slug) : undefined;
  if (moved) return NextResponse.redirect(new URL(moved, request.url), 308);
  if ((section === "work" || section === "writing") && slug && !known[section].has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
  const external = section === "writing" && slug ? forwarded.get(slug) : undefined;
  if (external) return NextResponse.redirect(external, 307);
  return NextResponse.next();
}

export const config = {
  matcher: ["/work/:slug", "/writing/:slug", "/recommendations"],
};
