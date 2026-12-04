import { contributions } from "@/content/profile";
import { SectionHeading } from "../ui/SectionHeading";
import { TextLink } from "../ui/TextLink";

export function OpenSource() {
  return (
    <section aria-labelledby="oss-title" className="container-page py-16">
      <SectionHeading id="oss-title" index="03 - Open source" title="Open-source contributions" />
      <ul className="mt-10 md:ml-[12rem]">
        {contributions.map((c) => (
          <li key={c.url} className="rounded-lg border border-line p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-3">
              <a href={c.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                {c.repo}
              </a>
              <span aria-hidden>·</span>
              <span>#{c.pr}</span>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1.5 text-fg-2">
                <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="4" cy="3.5" r="1.5" />
                  <circle cx="4" cy="12.5" r="1.5" />
                  <circle cx="12" cy="12.5" r="1.5" />
                  <path d="M4 5v6M12 11V8a3 3 0 0 0-3-3H6" />
                </svg>
                {c.status} {c.date}
              </span>
            </div>
            <p className="mt-3 font-mono text-sm text-fg">{c.title}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-2">{c.summary}</p>
            <div className="mt-4">
              <TextLink href={c.url}>View pull request</TextLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
