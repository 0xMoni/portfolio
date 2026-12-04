import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/projects/Blocks";
import { MetricList } from "@/components/projects/MetricList";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { TextLink } from "@/components/ui/TextLink";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const description = `${p.tagline} ${p.problem}`.slice(0, 300);
  return {
    title: `${p.title} - case study`,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: "article", url: `/work/${p.slug}`, title: `${p.title} - case study`, description },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.findIndex((p) => p.slug === slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="container-page pt-12 sm:pt-16">
      <nav aria-label="Breadcrumb" className="font-mono text-xs text-fg-3">
        <Link href="/work" className="hover:text-fg">Work</Link>
        <span aria-hidden> / </span>
        <span aria-current="page" className="text-fg-2">{project.title}</span>
      </nav>

      <header className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1 className="font-bubble mt-3 -rotate-1 text-6xl leading-[0.9] text-pink sm:text-8xl">{project.title}</h1>
          <p className="mt-4 text-xl leading-snug text-fg">{project.tagline}</p>
          <p className="mt-4 max-w-prose leading-relaxed text-fg-2">{project.problem}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <TextLink href={project.repo}>Source on GitHub</TextLink>
            {project.live && <TextLink href={project.live}>Live app</TextLink>}
          </div>
        </div>
        <div>
          <ProjectPreview project={project} priority />
        </div>
      </header>

      <dl className="mt-14 grid gap-6 border-y border-line py-6 font-mono text-xs sm:grid-cols-3">
        <div>
          <dt className="text-fg-3">Role</dt>
          <dd className="mt-1 leading-relaxed text-fg">{project.role}</dd>
        </div>
        <div>
          <dt className="text-fg-3">Year</dt>
          <dd className="mt-1 text-fg">{project.year}</dd>
        </div>
        <div>
          <dt className="text-fg-3">Stack</dt>
          <dd className="mt-1 leading-relaxed text-fg">{project.stack.join(" · ")}</dd>
        </div>
      </dl>

      <section aria-label="Results" className="mt-12">
        <MetricList metrics={project.metrics} size="lg" />
      </section>

      <div className="mt-16 grid gap-12 lg:grid-cols-[12rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-24 space-y-2 border-l border-line pl-4 text-sm">
            {project.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-fg-3 hover:text-fg">{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="prose-cs min-w-0 max-w-[46rem]">
          {project.sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id} className="mb-16">
              <h2 id={s.id} className="font-serif mb-5 scroll-mt-24 text-3xl italic leading-tight text-fg sm:text-4xl">
                {s.title}
              </h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}

          <section aria-labelledby="sources" className="border-t border-line pt-8">
            <h2 id="sources" className="font-mono text-xs text-fg-3">Sources for this page</h2>
            <ul className="mt-3 space-y-1.5">
              {project.sources.map((s) => (
                <li key={s.href}>
                  <TextLink href={s.href} muted>{s.label}</TextLink>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <nav aria-label="Next project" className="mt-20 border-t border-line pt-8">
        <p className="eyebrow">Next case study</p>
        <Link href={`/work/${next.slug}`} className="group mt-2 inline-flex items-baseline gap-3">
          <span className="text-2xl font-semibold tracking-tight text-fg group-hover:text-accent">{next.title}</span>
          <span className="text-fg-2">{next.tagline}</span>
        </Link>
      </nav>
    </article>
  );
}
