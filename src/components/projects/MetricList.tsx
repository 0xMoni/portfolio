import type { Metric } from "@/content/types";

/** Numbers always ship with the conditions they were measured under. */
export function MetricList({ metrics, size = "sm" }: { metrics: Metric[]; size?: "sm" | "lg" }) {
  return (
    <dl className={`grid gap-x-6 gap-y-5 ${metrics.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {metrics.map((m) => (
        // Label is the <dt> (read first), value is shown above it visually.
        <div key={m.label} className="flex flex-col border-l border-line pl-4">
          <dt className="order-2 text-sm text-fg-2">{m.label}</dt>
          <dd className={`order-1 font-mono tracking-tight text-fg ${size === "lg" ? "text-2xl" : "text-lg"}`}>{m.value}</dd>
          <dd className="order-3 mt-1 text-xs leading-relaxed text-fg-3">{m.context}</dd>
        </div>
      ))}
    </dl>
  );
}
