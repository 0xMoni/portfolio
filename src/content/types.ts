/**
 * Content model for the portfolio. Every page renders from these shapes, so
 * adding or editing a project means editing one entry in `projects.ts`.
 */

export type Link = { label: string; href: string };

/** A number worth reading, always paired with the conditions it was measured under. */
export type Metric = {
  value: string;
  label: string;
  /** Where the number comes from. Rendered next to the value, never hidden. */
  context: string;
};

export type FlowStep = { label: string; detail?: string };

export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "code"; lang: string; code: string; caption?: string }
  | { kind: "flow"; steps: FlowStep[]; caption: string; loop?: { from: number; to: number; label: string } }
  | { kind: "bars"; title: string; unit: string; rows: { label: string; value: number; note?: string }[]; caption: string }
  | { kind: "table"; head: string[]; rows: string[][]; caption?: string }
  | { kind: "callout"; title: string; text: string }
  | { kind: "image"; src: string; alt: string; width: number; height: number; frame: "phone" | "browser"; caption: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type Project = {
  slug: string;
  title: string;
  /** One line, shown everywhere the project is listed. */
  tagline: string;
  category: string;
  year: string;
  role: string;
  problem: string;
  stack: string[];
  repo: string;
  live?: string;
  metrics: Metric[];
  highlights: string[];
  /** Visual used on the homepage row. */
  preview:
    | { kind: "image"; src: string; alt: string; width: number; height: number; frame: "phone" | "browser" }
    | { kind: "flow"; steps: FlowStep[] }
    | { kind: "bars" }
    | { kind: "trace" };
  sections: Section[];
  /** Repository-backed sources for the claims on the page. */
  sources: Link[];
};

export type ArchiveProject = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  repo?: string;
  live?: string;
  context?: string;
};
