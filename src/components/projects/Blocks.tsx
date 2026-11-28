import type { Block } from "@/content/types";
import { Bars } from "../diagrams/Bars";
import { Flow } from "../diagrams/Flow";
import { Frame } from "./Frame";


export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "p":
            return (
              <p key={i} className="mt-4 first:mt-0">
                {b.text}
              </p>
            );
          case "list":
            return (
              <ul key={i} className="mt-4 space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-[0.8rem] h-px w-3 shrink-0 bg-fg-3" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "code":
            return (
              <figure key={i} className="my-6">
                <pre
                  tabIndex={0}
                  aria-label={b.caption ?? `${b.lang} code`}
                  className="overflow-x-auto rounded-lg border border-line bg-[var(--code-bg)] p-4 font-mono text-[12.5px] leading-relaxed text-fg"
                >
                  <code>{b.code}</code>
                </pre>
                {b.caption && <figcaption className="mt-2 font-mono text-xs text-fg-3">{b.caption}</figcaption>}
              </figure>
            );
          case "flow":
            return <Flow key={i} steps={b.steps} caption={b.caption} loop={b.loop} />;
          case "bars":
            return <Bars key={i} title={b.title} unit={b.unit} rows={b.rows} caption={b.caption} />;
          case "table":
            return (
              <figure key={i} className="my-6">
                <div className="overflow-x-auto rounded-lg border border-line" tabIndex={0} role="region" aria-label={b.caption ?? "Table"}>
                  <table className="w-full min-w-[32rem] text-left text-sm">
                    <thead className="bg-bg-2">
                      <tr>
                        {b.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-2.5 font-mono text-xs font-normal text-fg-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {b.rows.map((r) => (
                        <tr key={r.join("|")}>
                          {r.map((c, j) =>
                            j === 0 ? (
                              <th key={j} scope="row" className="px-4 py-2.5 align-top font-medium text-fg">
                                {c}
                              </th>
                            ) : (
                              <td key={j} className="px-4 py-2.5 align-top text-fg-2">
                                {c}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.caption && <figcaption className="mt-2 text-xs leading-relaxed text-fg-3">{b.caption}</figcaption>}
              </figure>
            );
          case "callout":
            return (
              <aside key={i} className="my-6 border-l-2 border-accent bg-accent-soft py-3 pr-4 pl-4">
                <p className="text-sm font-medium text-fg">{b.title}</p>
                <p className="mt-1 text-sm leading-relaxed">{b.text}</p>
              </aside>
            );
          case "image":
            return (
              <figure key={i} className="my-8">
                <Frame src={b.src} alt={b.alt} width={b.width} height={b.height} frame={b.frame} sizes="(min-width: 1024px) 720px, 100vw" />
                <figcaption className="mt-3 text-xs text-fg-3">{b.caption}</figcaption>
              </figure>
            );
        }
      })}
    </>
  );
}
