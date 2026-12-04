import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { archive } from "@/content/profile";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies for UniTrack, Quarry, RetryRight, Debug Squad and goIRL, plus an archive of earlier projects and hackathon builds.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="container-page pt-16 sm:pt-20">
      <p className="eyebrow">Work</p>
      <h1 className="font-bubble mt-4 max-w-[18ch] text-5xl leading-[0.95] text-fg sm:text-7xl">
        Products, systems and experiments.
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-fg-2">
        The five flagship projects each have a full case study. Everything below them is earlier work and hackathon
        builds, kept for context.
      </p>

      <section aria-labelledby="flagship" className="mt-16">
        <h2 id="flagship" className="font-mono text-xs text-fg-3">Case studies</h2>
        <ol className="mt-4 border-t border-line">
          {projects.map((p, i) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/work/${p.slug}`}
                className="group grid gap-x-6 gap-y-1 py-6 sm:grid-cols-[3rem_12rem_1fr_auto] sm:items-baseline"
              >
                <span className="font-mono text-xs text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-medium text-fg group-hover:text-accent">{p.title}</span>
                <span className="text-fg-2">
                  {p.tagline}
                  <span className="mt-1 block font-mono text-xs text-fg-3">{p.category}</span>
                </span>
                <span className="font-mono text-xs text-fg-3">{p.year}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="archive" className="mt-20">
        <h2 id="archive" className="font-mono text-xs text-fg-3">Project archive</h2>
        <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {archive.map((a) => (
            <li key={a.title} className="flex flex-col bg-bg p-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-black uppercase tracking-tight text-fg">{a.title}</h3>
                <span className="font-mono text-xs text-fg-3">{a.year}</span>
              </div>
              {a.context && <p className="mt-1 font-mono text-xs text-fg-3">{a.context}</p>}
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-2">{a.description}</p>
              <p className="mt-4 font-mono text-xs text-fg-3">{a.stack.join(" · ")}</p>
              {(a.repo || a.live) && (
                <div className="mt-3 flex gap-5">
                  {a.repo && <TextLink href={a.repo} muted>Source</TextLink>}
                  {a.live && <TextLink href={a.live} muted>Live</TextLink>}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
