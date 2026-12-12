import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedHeading } from "@/components/animated-heading";
import { Section } from "@/components/section";
import { getPost } from "@/content/posts";
import { getProject, projects, type CaseStudy, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { jsonLd, pageMetadata, personId } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title}, ${project.kind}`,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: {
      url: project.image.src,
      width: project.image.width,
      height: project.image.height,
      alt: project.imageAlt,
    },
  });
}

// Project and breadcrumb structured data, so results can show the trail and the work's author.
function projectJsonLd(project: Project) {
  const url = `${site.url}/work/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        genre: project.kind,
        description: project.description,
        url,
        image: new URL(project.image.src, site.url).href,
        keywords: project.stack.join(", "),
        author: { "@id": personId },
        ...(project.live && { sameAs: project.live }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

  return (
    <article>
      <div className="mx-auto max-w-[1180px] px-5 pt-12 sm:px-8 lg:pt-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(projectJsonLd(project)) }} />
        <Link href="/work" className="link text-[0.9375rem] text-ink-2">
          All work
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <header className="lg:col-span-7">
            <p className="text-ink-2">{project.kind}</p>
            <AnimatedHeading
              text={project.title}
              className="mt-1 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.04em]"
            />
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed">{project.description}</p>
          </header>

          <dl className="grid content-start gap-6 text-[0.9375rem] lg:col-span-4 lg:col-start-9">
            <div className="border-t border-line pt-3">
              <dt className="font-bold">Built with</dt>
              <dd className="mt-1 text-ink-2">{project.stack.join(", ")}</dd>
            </div>
            <div className="border-t border-line pt-3">
              <dt className="font-bold">See it</dt>
              <dd className="mt-1 space-y-1 text-ink-2">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="link block text-ink">
                    Live at {host(project.live)}
                  </a>
                )}
                {project.source && (
                  <a href={project.source} target="_blank" rel="noopener noreferrer" className="link block text-ink">
                    Source on GitHub
                  </a>
                )}
                {!project.source && <p>The code is private. Ask me for a walkthrough.</p>}
              </dd>
            </div>
          </dl>
        </div>

        <figure className="mt-12 overflow-hidden rounded-md border border-line bg-paper-2">
          <Image
            src={project.image}
            alt={project.imageAlt}
            sizes="(min-width: 1180px) 1116px, 100vw"
            className="mx-auto max-h-[80vh] w-auto bg-white object-contain"
            preload
          />
        </figure>
      </div>

      {project.caseStudy && <CaseStudySections study={project.caseStudy} />}

      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <nav aria-label="Next project" className="mt-16 border-t border-line pt-6">
          <p className="text-[0.9375rem] text-ink-2">Next project</p>
          <Link
            href={`/work/${next.slug}`}
            className="mt-1 inline-block text-[1.75rem] font-extrabold tracking-tight decoration-2 underline-offset-[0.15em] hover:underline"
          >
            {next.title}
          </Link>
        </nav>
      </div>
    </article>
  );
}

function CaseStudySections({ study }: { study: CaseStudy }) {
  const articles = (study.articles ?? [])
    .map(getPost)
    .filter((post) => post?.status === "published" && post.body)
    .map((post) => post!);

  return (
    <>
      {study.flow && (
        <Section id="flow" title={study.flow.title} intro={study.flow.intro}>
          <ol className="reveal max-w-[68ch] list-decimal space-y-3 pl-5 marker:text-ink-2">
            {study.flow.steps.map((step) => (
              <li key={step} className="pl-1 leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </Section>
      )}

      <Section id="decisions" title="Decisions">
        <dl className="grid gap-8 md:grid-cols-2">
          {study.decisions.map((d) => (
            <div key={d.title} className="reveal border-t border-line pt-3">
              <dt className="font-bold">{d.title}</dt>
              <dd className="mt-2 leading-relaxed text-ink-2">{d.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {study.failures && (
        <Section id="failures" title="When something fails" intro="What the system does when part of it misbehaves.">
          <dl className="border-t border-line">
            {study.failures.map((f) => (
              <div
                key={f.when}
                className="reveal grid gap-1 border-b border-line py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6"
              >
                <dt className="font-bold">{f.when}</dt>
                <dd className="leading-relaxed text-ink-2">{f.then}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {articles.length > 0 && (
        <Section id="articles" title="Written about it" intro="Bugs I hit while building it, and what changed.">
          <ul className="border-t border-line">
            {articles.map((post) => (
              <li key={post.slug} className="reveal border-b border-line py-4">
                <Link href={`/writing/${post.slug}`} className="link font-bold">
                  {post.title}
                </Link>
                <p className="mt-1 max-w-[68ch] text-[0.9375rem] text-ink-2">{post.excerpt}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
