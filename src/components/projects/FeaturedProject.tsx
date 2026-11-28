import Link from "next/link";
import type { Project } from "@/content/types";
import { TextLink } from "../ui/TextLink";
import { MetricList } from "./MetricList";
import { ProjectPreview } from "./ProjectPreview";

/**
 * One flagship project on the homepage. The layout varies with the preview:
 * screenshots sit beside the text, diagrams and traces run full width beneath it,
 * so the list doesn't read as five identical cards.
 */
export function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const side = project.preview.kind === "image" || project.preview.kind === "bars";
  const flip = side && index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  const text = (
    <div className="min-w-0">
      <p className="eyebrow">
        {num} · {project.category}
      </p>
      <h3 id={`p-${project.slug}`} className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-[1.75rem]">
        <Link href={`/work/${project.slug}`} className="hover:text-accent">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 text-lg leading-snug text-fg">{project.tagline}</p>
      <p className="mt-4 max-w-prose leading-relaxed text-fg-2">{project.problem}</p>
      <ul className="mt-5 space-y-2">
        {project.highlights.slice(0, 2).map((h) => (
          <li key={h} className="flex gap-3 text-sm leading-relaxed text-fg-2">
            <span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0 bg-fg-3" />
            {h}
          </li>
        ))}
      </ul>
      <p className="mt-5 font-mono text-xs leading-relaxed text-fg-3">{project.stack.join(" · ")}</p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <TextLink href={`/work/${project.slug}`}>Read case study</TextLink>
        <TextLink href={project.repo} muted>Source</TextLink>
        {project.live && <TextLink href={project.live} muted>Live</TextLink>}
      </div>
    </div>
  );

  return (
    <article className="border-t border-line py-14 sm:py-16" aria-labelledby={`p-${project.slug}`}>
      {side ? (
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className={flip ? "lg:order-2" : ""}>{text}</div>
          <div className={flip ? "lg:order-1" : ""}>
            <ProjectPreview project={project} priority={index === 0} />
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {text}
          <div className="self-center">
            <ProjectPreview project={project} />
          </div>
        </div>
      )}
      <div className="mt-10">
        <MetricList metrics={project.metrics} />
      </div>
    </article>
  );
}
