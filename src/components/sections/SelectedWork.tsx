import { projects } from "@/content/projects";
import { FeaturedProject } from "../projects/FeaturedProject";
import { SectionHeading } from "../ui/SectionHeading";
import { TextLink } from "../ui/TextLink";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-page py-16">
      <SectionHeading id="work-title" index="01 - Work" title="Selected engineering work">
        Five projects, each with a case study covering the architecture, the decisions behind it, how it was tested, and
        what it still can&apos;t do.
      </SectionHeading>
      <div className="mt-12">
        {projects.map((p, i) => (
          <FeaturedProject key={p.slug} project={p} index={i} />
        ))}
      </div>
      <div className="border-t border-line pt-8">
        <TextLink href="/work">All projects, including earlier work</TextLink>
      </div>
    </section>
  );
}
