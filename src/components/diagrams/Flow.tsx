import type { FlowStep } from "@/content/types";

type Props = {
  steps: FlowStep[];
  caption?: string;
  loop?: { from: number; to: number; label: string };
  compact?: boolean;
};

/**
 * A pipeline drawn as an ordered list, so it reads correctly to screen readers
 * and wraps instead of overflowing. Horizontal on wide screens, vertical on phones.
 */
export function Flow({ steps, caption, loop, compact }: Props) {
  // Long pipelines don't fit one row at article width; they wrap into a numbered
  // grid where the step numbers carry the order.
  const wrap = !compact && steps.length > 5;
  return (
    <figure className="my-8">
      <ol
        className={`rounded-lg border border-line bg-bg-2 p-2 ${
          wrap
            ? "grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            : `flex flex-col ${compact ? "" : "lg:flex-row lg:items-stretch"}`
        }`}
      >
        {steps.map((s, i) => {
          const inLoop = loop && i >= Math.min(loop.from, loop.to) && i <= Math.max(loop.from, loop.to);
          return (
            <li
              key={s.label}
              className={`flex items-stretch ${wrap ? "" : compact ? "flex-col" : "flex-col lg:flex-1 lg:flex-row"}`}
            >
              <div
                className={`flex-1 rounded-md border px-3 py-2.5 ${
                  inLoop ? "border-accent/40 bg-accent-soft" : "border-line bg-surface"
                }`}
              >
                <span className="font-mono text-[10px] text-fg-3">
                  {String(i + 1).padStart(2, "0")}
                  {wrap && i < steps.length - 1 && <span aria-hidden> →</span>}
                </span>
                <p className="text-[13px] leading-snug font-medium text-fg">{s.label}</p>
                {s.detail && <p className="mt-0.5 text-xs leading-snug text-fg-3">{s.detail}</p>}
              </div>
              {!wrap && i < steps.length - 1 && (
                <span
                  aria-hidden
                  className={`flex items-center justify-center text-fg-3 ${
                    compact ? "h-5" : "h-5 lg:h-auto lg:w-5"
                  }`}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" className={compact ? "rotate-90" : "rotate-90 lg:rotate-0"}>
                    <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" stroke="currentColor" fill="none" strokeWidth="1.2" />
                  </svg>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {(caption || loop) && (
        <figcaption className="mt-3 space-y-1 text-sm text-fg-3">
          {loop && (
            <span className="flex items-center gap-2 font-mono text-xs text-accent">
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.5h-2.5" />
              </svg>
              Loop over steps {String(loop.to + 1).padStart(2, "0")}-{String(loop.from + 1).padStart(2, "0")}: {loop.label}
            </span>
          )}
          {caption && <span className="block">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
