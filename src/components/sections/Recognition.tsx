import Link from "next/link";
import { achievements, education } from "@/content/profile";
import { SectionHeading } from "../ui/SectionHeading";

export function Recognition() {
  return (
    <section aria-labelledby="ach-title" className="container-page py-16">
      <SectionHeading id="ach-title" index="04 — Record" title="Achievements & education" />
      <div className="mt-10 grid gap-12 md:ml-[12rem] lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="border-b border-line pb-2 font-mono text-xs text-fg-3">Hackathons & recognition</h3>
          <ul className="divide-y divide-line">
            {achievements.map((a) => (
              <li key={a.title} className="grid grid-cols-[3.25rem_1fr] gap-3 py-4">
                <span className="pt-0.5 font-mono text-xs text-fg-3">{a.year}</span>
                <div>
                  <p className="text-sm font-medium text-fg">
                    {a.link ? (
                      <Link href={a.link} className="hover:text-accent">
                        {a.title}
                      </Link>
                    ) : (
                      a.title
                    )}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-fg-2">{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="border-b border-line pb-2 font-mono text-xs text-fg-3">Education</h3>
          <div className="py-4">
            <p className="text-sm font-medium text-fg">{education.school}</p>
            <p className="mt-1 text-sm text-fg-2">{education.degree}</p>
            <dl className="mt-4 grid grid-cols-[5rem_1fr] gap-y-1.5 font-mono text-xs">
              <dt className="text-fg-3">Years</dt>
              <dd className="text-fg">{education.years}</dd>
              <dt className="text-fg-3">CGPA</dt>
              <dd className="text-fg">{education.cgpa}</dd>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
