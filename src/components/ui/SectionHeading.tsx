import type { ReactNode } from "react";

/** Numbered section label + heading. Numbers double as a table of contents for the homepage. */
export function SectionHeading({ id, index, title, children }: { id: string; index: string; title: string; children?: ReactNode }) {
  return (
    <div className="grid gap-3 md:grid-cols-[10rem_1fr] md:gap-8">
      <p className="eyebrow pt-1.5">{index}</p>
      <div>
        <h2 id={id} className="font-serif text-3xl italic leading-tight text-fg sm:text-4xl">
          {title}
        </h2>
        {children && <div className="mt-3 max-w-2xl leading-relaxed text-fg-2">{children}</div>}
      </div>
    </div>
  );
}
