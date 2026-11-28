import type { Project } from "@/content/types";
import { Flow } from "../diagrams/Flow";
import { Frame } from "./Frame";

/** Real decision output from RetryRight's README (`npm run demo -- groq`). */
const TRACE = [
  { id: "pay_0002", amt: "Rs 4,999", saw: "BAD_REQUEST_ERROR: Account balance is insufficient", cls: "INSUFFICIENT_FUNDS @ 1.00", rule: "R1_INSUFFICIENT_FUNDS -- balance may refill; bounded retries over days", did: "SCHEDULE_RETRY, attempt 1 of 3", tone: "ok" },
  { id: "pay_0031", amt: "Rs 2,999", saw: "UPI Autopay mandate revoked by payer", cls: "MANDATE_REVOKED @ 1.00", rule: "G3_MANDATE_GATE -- automated debit is not authorised", did: "ESCALATE   retry: NEVER", tone: "block" },
  { id: "pay_0000", amt: "Rs 999", saw: "Timeout while communicating with the bank", cls: "TEMPORARY_FAILURE @ 1.00", rule: "E1_STATE_RECHECK -- payment is SUCCEEDED at execution time", did: "NO_ACTION   cost: 0", tone: "skip" },
] as const;

export function ProjectPreview({ project, priority }: { project: Project; priority?: boolean }) {
  const p = project.preview;

  if (p.kind === "image") {
    return <Frame {...p} url={project.live} priority={priority} />;
  }

  if (p.kind === "flow") {
    return <Flow steps={p.steps} compact />;
  }

  if (p.kind === "bars") {
    return (
      <figure className="rounded-lg border border-line bg-bg-2 p-5 font-mono text-xs">
        <p className="mb-4 text-fg-2">GROUP BY region · 1M rows</p>
        <div aria-hidden className="space-y-3">
          <div>
            <div className="mb-1 flex justify-between text-fg-3"><span>object strings</span><span>731 ms</span></div>
            <div className="h-2.5 w-full rounded-sm bg-fg-3/40" />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-fg"><span>dictionary-encoded</span><span>53 ms</span></div>
            <div className="h-2.5 rounded-sm bg-accent" style={{ width: "7.3%" }} />
          </div>
        </div>
        <figcaption className="mt-4 border-t border-line pt-3 leading-relaxed text-fg-3">
          <span className="sr-only">Single-key GROUP BY dropped from 731 milliseconds to 53 milliseconds. </span>
          13.8× faster from changing how strings are stored. Median of 5 runs.
        </figcaption>
      </figure>
    );
  }

  // trace
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-bg-2">
      <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[11px] text-fg-3">
        <span>npm run demo -- groq</span>
        <span>excerpt</span>
      </div>
      <ul className="divide-y divide-line font-mono text-[11.5px] leading-relaxed">
        {TRACE.map((t) => (
          <li key={t.id} className="grid gap-x-4 px-4 py-3 sm:grid-cols-[5.5rem_1fr]">
            <span className="text-fg-2">
              {t.id}
              <span className="block text-fg-3">{t.amt}</span>
            </span>
            <dl className="mt-1 grid grid-cols-[5rem_1fr] gap-x-2 sm:mt-0">
              <dt className="text-fg-3">saw</dt>
              <dd className="text-fg-2">{t.saw}</dd>
              <dt className="text-fg-3">called it</dt>
              <dd className="text-fg-2">{t.cls}</dd>
              <dt className="text-fg-3">rule</dt>
              <dd className="text-fg">{t.rule}</dd>
              <dt className="text-fg-3">did</dt>
              <dd className={`whitespace-pre-wrap ${t.tone === "ok" ? "text-accent" : "text-fg"}`}>{t.did}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </figure>
  );
}
