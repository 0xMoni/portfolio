import Link from "next/link";
import { projects } from "@/content/projects";
import { skills } from "@/content/profile";
import { SectionHeading } from "../ui/SectionHeading";

const titleOf = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug;

export function Expertise() {
  return (
    <section aria-labelledby="skills-title" className="container-page py-16">
      <SectionHeading id="skills-title" index="02 - Skills" title="Technical expertise">
        Grouped by what I use them for. Where a skill has shipped in a project, the project is linked.
      </SectionHeading>
      <div className="mt-12 grid gap-x-10 gap-y-10 md:ml-[12rem] md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.name}>
            <h3 className="border-b border-line pb-2 font-mono text-xs text-fg-3">{g.name}</h3>
            <ul className="mt-3 space-y-2">
              {g.items.map((s) => (
                <li key={s.name} className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                  <span className="text-fg">{s.name}</span>
                  {s.usedIn && (
                    <span className="text-xs text-fg-3">
                      {s.usedIn.map((slug, i) => (
                        <span key={slug}>
                          {i > 0 && ", "}
                          <Link href={`/work/${slug}`} className="hover:text-accent">
                            {titleOf(slug)}
                          </Link>
                        </span>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
