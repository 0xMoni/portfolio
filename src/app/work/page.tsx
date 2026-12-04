import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CurlyArrow, Heart, Sparkle, Squiggle, Star } from "@/components/scrap/Doodles";
import { archive } from "@/content/profile";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies for UniTrack, Quarry, RetryRight, Debug Squad and goIRL, plus an archive of earlier projects and hackathon builds.",
  alternates: { canonical: "/work" },
};

const PIN = ["#d9435f", "#3f8f5a", "#3a6fc4", "#e0a526", "#c55aa8", "#7a5cc9", "#e0722e", "#2f9aa0"];
const STICKER = ["bg-pink", "bg-butter", "bg-lilac", "bg-[#bfe3cf]", "bg-pink"];

/** Right-hand side of a spread: the real screenshot, or the headline number on black card stock. */
function Cover({ p, i }: { p: Project; i: number }) {
  if (p.preview.kind === "image") {
    const phone = p.preview.frame === "phone";
    return (
      <div className={`paper relative mx-auto rotate-2 p-3 pb-10 ${phone ? "w-56" : "w-full max-w-md"}`}>
        <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden />
        <Image
          src={p.preview.src}
          alt={p.preview.alt}
          width={p.preview.width}
          height={p.preview.height}
          sizes={phone ? "224px" : "(min-width: 768px) 448px, 90vw"}
          className={`w-full object-cover object-top ${phone ? "aspect-[3/5]" : "aspect-[4/3]"}`}
        />
        <span className="font-hand absolute bottom-2 left-0 right-0 text-center text-2xl text-fg-2">
          {p.live ? "it's live!" : "screenshot"}
        </span>
      </div>
    );
  }
  const m = p.metrics[0];
  return (
    <div className="relative mx-auto w-full max-w-sm -rotate-2 bg-[#1d1719] p-8 text-center text-[#fbf8f2] shadow-[0_18px_30px_-16px_rgb(0_0_0/0.6)]">
      <span className="tape -top-3 left-8 -rotate-6" aria-hidden />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">the headline number</p>
      <p className="font-bubble mt-4 text-7xl leading-none" style={{ color: ["#f29cc0", "#f6e7a8", "#c9b6e4"][i % 3] }}>
        {m.value}
      </p>
      <p className="mt-2 text-sm font-semibold">{m.label}</p>
      <p className="mt-4 text-xs leading-relaxed opacity-70">{m.context}</p>
    </div>
  );
}

function Spread({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <article
      aria-labelledby={`w-${p.slug}`}
      className={`paper tilt relative grid items-center gap-10 p-6 sm:p-10 md:grid-cols-[1.15fr_1fr] ${flip ? "md:rotate-[0.6deg]" : "md:-rotate-[0.6deg]"}`}
    >
      <span className={`tape -top-3 ${flip ? "right-12 rotate-6" : "left-12 -rotate-6"}`} aria-hidden />
      <span
        aria-hidden
        className={`font-bubble absolute -top-7 ${flip ? "-left-4" : "-right-4"} grid size-16 -rotate-12 place-items-center rounded-full text-2xl text-[#231a1e] shadow-md ${STICKER[i % STICKER.length]}`}
      >
        {String(i + 1).padStart(2, "0")}
      </span>

      <div className={flip ? "md:order-2" : ""}>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-3">
          {p.category} · {p.year}
        </p>
        <h2 id={`w-${p.slug}`} className="mt-2 text-5xl font-black uppercase leading-[0.85] tracking-[-0.04em] text-fg sm:text-6xl">
          {p.title}
        </h2>
        <p className="font-serif mt-3 text-2xl italic leading-snug text-fg">{p.tagline}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-fg-2">{p.problem}</p>

        <ul className="mt-5 space-y-1.5 text-[14px] text-fg">
          {p.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-2">
              <span aria-hidden className="text-pink-ink">✶</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {p.metrics.map((m) => (
            <li key={m.label} className="pill flex items-baseline gap-1.5 border border-line px-3.5 py-1.5" title={m.context}>
              <span className="font-bold text-fg">{m.value}</span>
              <span className="text-xs text-fg-2">{m.label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href={`/work/${p.slug}`}
            className="font-bubble inline-flex h-11 items-center rounded-full bg-fg px-5 text-bg transition-transform hover:-rotate-2 hover:scale-105"
          >
            read the full story →<span className="sr-only"> of {p.title}</span>
          </Link>
          <a href={p.repo} target="_blank" rel="noopener noreferrer" className="font-hand text-2xl text-fg underline decoration-pink decoration-2 underline-offset-4 hover:text-berry">
            source<span className="sr-only"> code for {p.title} (opens in a new tab)</span>
          </a>
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="font-hand text-2xl text-fg underline decoration-pink decoration-2 underline-offset-4 hover:text-berry">
              live ↗<span className="sr-only"> {p.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      <div className={flip ? "md:order-1" : ""}>
        <Cover p={p} i={i} />
      </div>
    </article>
  );
}

export default function WorkPage() {
  return (
    <div className="overflow-hidden">
      {/* Header */}
      <header className="container-page relative pb-10 pt-14 text-center md:pt-20">
        <p className="font-hand text-3xl text-fg-2 md:text-4xl">the whole collection, unabridged</p>
        <h1 className="font-bubble mt-2 text-[clamp(4rem,14vw,11rem)] leading-[0.85] text-pink">
          the <span className="text-fg">work</span>
        </h1>
        <Squiggle className="mx-auto mt-4 w-52 text-berry" />
        <p className="mx-auto mt-6 max-w-xl text-fg-2">
          Five flagship projects, each with a full case study: how it&apos;s built, how it was tested, and what it still
          can&apos;t do. Then the side quests and hackathon builds.
        </p>
        <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <a
                href={`#w-${p.slug}`}
                className={`inline-flex rounded-full px-4 py-1.5 text-sm font-semibold text-[#231a1e] shadow-[0_3px_0_rgb(0_0_0/0.12)] transition-transform hover:rotate-0 hover:scale-110 ${STICKER[i % STICKER.length]} ${["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"][i]}`}
              >
                {p.title}
              </a>
            </li>
          ))}
        </ul>
        <Star className="twinkle absolute left-[6%] top-16 hidden size-14 text-butter md:block" />
        <Sparkle className="twinkle absolute right-[8%] top-24 hidden size-10 text-lilac md:block" />
        <Heart className="bob absolute bottom-6 right-[14%] hidden size-9 text-pink-ink md:block [--r:-10deg]" />
      </header>

      {/* Flagships */}
      <section aria-label="Case studies" className="container-page space-y-24 py-16">
        {projects.map((p, i) => (
          <div key={p.slug} id={`w-${p.slug}`} className="scroll-mt-28">
            <Spread p={p} i={i} />
          </div>
        ))}
      </section>

      {/* Archive corkboard */}
      <section aria-labelledby="archive-title" className="py-16 md:py-24">
        <div className="container-page">
          <h2 id="archive-title" className="flex flex-wrap items-baseline justify-center gap-x-3 text-center">
            <span className="label-strip -rotate-1 text-4xl md:text-5xl">side quests</span>
            <span className="font-hand text-5xl text-berry md:text-6xl">&amp; hackathon builds</span>
          </h2>
          <p className="font-hand mt-3 text-center text-2xl text-fg-2">
            smaller, scrappier, still mine <CurlyArrow className="inline size-9 rotate-[100deg] text-fg-3" />
          </p>

          <ul className="mt-14 grid gap-x-8 gap-y-12 rounded-3xl bg-[#c9a77c] p-6 shadow-[inset_0_2px_18px_rgb(0_0_0/0.25)] sm:grid-cols-2 sm:p-10 lg:grid-cols-3 [background-image:radial-gradient(rgb(0_0_0/0.08)_1px,transparent_1.5px)] [background-size:9px_9px] corkboard">
            {archive.map((a, i) => {
              const href = a.live ?? a.repo;
              return (
                <li key={a.title} className={`lined paper tilt relative pl-12 ${["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-[-1.5deg]", "rotate-[1.5deg]"][i % 6]}`}>
                  <span
                    aria-hidden
                    className="absolute -top-2 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full shadow-[0_2px_2px_rgb(0_0_0/0.35)]"
                    style={{ background: `radial-gradient(circle at 35% 35%, #fff8 0 18%, ${PIN[i % PIN.length]} 22%)` }}
                  />
                  <div className="p-5 pl-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-3">
                      {a.year}
                      {a.context ? ` · ${a.context}` : ""}
                    </p>
                    <h3 className="mt-1 text-xl font-black uppercase leading-none tracking-tight text-fg">{a.title}</h3>
                    <p className="mt-2 text-[13px] leading-[1.85rem] text-fg-2">{a.description}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-3">{a.stack.join(" · ")}</p>
                    {href && (
                      <div className="mt-2 flex gap-4">
                        {a.repo && (
                          <a href={a.repo} target="_blank" rel="noopener noreferrer" className="font-hand text-xl text-fg underline decoration-pink decoration-2 underline-offset-4 hover:text-berry">
                            source<span className="sr-only"> for {a.title} (opens in a new tab)</span>
                          </a>
                        )}
                        {a.live && (
                          <a href={a.live} target="_blank" rel="noopener noreferrer" className="font-hand text-xl text-fg underline decoration-pink decoration-2 underline-offset-4 hover:text-berry">
                            live ↗<span className="sr-only"> {a.title} (opens in a new tab)</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
