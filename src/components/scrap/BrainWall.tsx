"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { archive } from "@/content/profile";
import { projects } from "@/content/projects";
import type { ArchiveProject, Project } from "@/content/types";
import { Sparkle, Star } from "./Doodles";

/** Thread colours, like the embroidery floss in a corkboard mind map. */
const THREADS = ["#d9435f", "#3f8f5a", "#3a6fc4", "#e0a526", "#c55aa8", "#7a5cc9", "#e0722e", "#2f9aa0"];

type Item =
  | { kind: "project"; p: Project; n: number }
  | { kind: "archive"; a: ArchiveProject };

/** Flagships and archive pieces interleaved so the wall reads as one collage. */
function buildWall(): Item[] {
  const flag: Item[] = projects.map((p, n) => ({ kind: "project", p, n }));
  const arch: Item[] = archive.map((a) => ({ kind: "archive", a }));
  const out: Item[] = [];
  const pattern = [0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1];
  let f = 0;
  let a = 0;
  for (const t of pattern) {
    if (t === 0 && f < flag.length) out.push(flag[f++]);
    else if (a < arch.length) out.push(arch[a++]);
  }
  while (f < flag.length) out.push(flag[f++]);
  while (a < arch.length) out.push(arch[a++]);
  return out;
}

const tilt = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-[-1.5deg]", "rotate-[1.5deg]"];
const drop = ["md:mt-0", "md:mt-10", "md:mt-4", "md:mt-14", "md:mt-2", "md:mt-8"];

function Pin({ color }: { color: string }) {
  return (
    <span
      aria-hidden
      className="absolute -top-2 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full shadow-[0_2px_2px_rgb(0_0_0/0.35)]"
      style={{ background: `radial-gradient(circle at 35% 35%, #fff8 0 18%, ${color} 22%)` }}
    />
  );
}

function ProjectClipping({ p, n, color }: { p: Project; n: number; color: string }) {
  const img = p.preview.kind === "image" ? p.preview : null;
  const top = p.metrics[0];
  return (
    <Link href={`/work/${p.slug}`} className="block bg-[#fbf8f2] p-3 text-[#1d1719] outline-offset-4">
      <p className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#6b5e63]">
        <span>No. {String(n + 1).padStart(2, "0")}</span>
        <span>{p.year}</span>
      </p>
      <h3 className="mt-1 text-[1.65rem] font-black uppercase leading-[0.9] tracking-[-0.03em]">{p.title}</h3>
      {img ? (
        <div className={`mt-2 overflow-hidden bg-[#e9e2d6] ${img.frame === "phone" ? "h-40" : "h-28"}`}>
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="240px"
            className="h-full w-full object-cover object-top grayscale-[30%] contrast-[1.05]"
          />
        </div>
      ) : (
        <div className="mt-2 grid h-28 place-items-center bg-[#1d1719] px-3 text-center text-[#fbf8f2]">
          <div>
            <p className="text-4xl font-black leading-none tracking-tight" style={{ color }}>
              {top.value}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">{top.label}</p>
          </div>
        </div>
      )}
      <p className="font-serif mt-2 text-[15px] italic leading-snug">{p.tagline}</p>
      <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-[#6b5e63]">
        {p.category}
      </p>
      <p className="mt-2 text-[12px] font-semibold underline decoration-2 underline-offset-2" style={{ textDecorationColor: color }}>
        read the story →
      </p>
    </Link>
  );
}

function ArchiveClipping({ a }: { a: ArchiveProject }) {
  const href = a.live ?? a.repo;
  const body = (
    <div className="bg-[#fbf8f2] p-3 text-[#1d1719]">
      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#6b5e63]">{a.year}{a.context ? ` · ${a.context}` : ""}</p>
      <h3 className="mt-1 text-lg font-black uppercase leading-none tracking-tight">{a.title}</h3>
      <p className="mt-1.5 text-[12px] leading-snug text-[#4f4448]">{a.description}</p>
      <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#6b5e63]">{a.stack.slice(0, 3).join(" · ")}</p>
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block outline-offset-4">
      {body}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    body
  );
}

type Line = { d: string; color: string; i: number };

export function BrainWall() {
  const wall = buildWall();
  const wrap = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const [lines, setLines] = useState<Line[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState<number | null>(null);

  const measure = useCallback(() => {
    const root = wrap.current;
    const h = head.current;
    if (!root || !h) return;
    const r = root.getBoundingClientRect();
    const hr = h.getBoundingClientRect();
    const x0 = hr.left + hr.width / 2 - r.left;
    const y0 = hr.top + hr.height / 2 - r.top;
    const next: Line[] = [];
    cards.current.forEach((el, i) => {
      if (!el) return;
      const c = el.getBoundingClientRect();
      // Each thread lands at a slightly different spot along the card's bottom edge.
      const x1 = c.left + c.width * (0.35 + ((i * 37) % 30) / 100) - r.left;
      const y1 = c.bottom - 6 - r.top;
      const sag = Math.max(60, (y0 - y1) * 0.55);
      const spread = (x1 - x0) * 0.15;
      next.push({
        d: `M ${x0} ${y0} C ${x0 + spread} ${y0 - sag}, ${x1} ${y1 + sag * 0.9}, ${x1} ${y1}`,
        color: THREADS[i % THREADS.length],
        i,
      });
    });
    setSize({ w: r.width, h: r.height });
    setLines(next);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    // Fonts and images change card heights after first paint.
    document.fonts?.ready.then(measure);
    window.addEventListener("load", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("load", measure);
    };
  }, [measure]);

  return (
    <section id="work" aria-labelledby="work-title" className="relative scroll-mt-20 overflow-hidden py-20 md:py-28">
      <div className="container-page">
        <div className="relative mb-12 text-center md:mb-16">
          <p className="font-hand text-3xl text-fg-2 md:text-4xl">what&apos;s been living in my head lately</p>
          <h2 id="work-title" className="font-bubble mt-1 text-[clamp(3.5rem,11vw,8rem)] leading-[0.9] text-pink">
            selected <span className="text-fg">works</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-fg-2">
            Five big ones with full write-ups - how they&apos;re built, how they were tested, and what they still can&apos;t
            do - plus the side quests. Pull a thread.
          </p>
          <Star className="twinkle absolute left-[6%] top-2 hidden size-12 text-butter md:block" />
          <Sparkle className="twinkle absolute right-[8%] top-10 hidden size-9 text-lilac md:block" />
        </div>

        <div ref={wrap} className="relative">
          {/* Threads, behind the cards; desktop only */}
          <svg
            className="pointer-events-none absolute inset-0 z-0 hidden md:block"
            width={size.w}
            height={size.h}
            viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
            aria-hidden
          >
            {lines.map((l) => (
              <path
                key={l.i}
                d={l.d}
                fill="none"
                stroke={l.color}
                strokeWidth={active === l.i ? 3 : 1.4}
                strokeLinecap="round"
                opacity={active === null ? 0.75 : active === l.i ? 1 : 0.18}
                style={{ transition: "opacity 200ms ease, stroke-width 200ms ease" }}
              />
            ))}
          </svg>

          <ul className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-x-6 md:gap-y-4">
            {wall.map((item, i) => {
              const color = THREADS[i % THREADS.length];
              const big = item.kind === "project";
              return (
                <li
                  key={item.kind === "project" ? item.p.slug : item.a.title}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className={`tilt relative self-start shadow-[0_10px_22px_-12px_rgb(40_20_30/0.55)] ${tilt[i % tilt.length]} ${drop[i % drop.length]} ${
                    big ? "" : "md:scale-[0.92]"
                  }`}
                >
                  <Pin color={color} />
                  {item.kind === "project" ? (
                    <ProjectClipping p={item.p} n={item.n} color={color} />
                  ) : (
                    <ArchiveClipping a={item.a} />
                  )}
                </li>
              );
            })}
          </ul>

          {/* The head the threads come from */}
          <div className="relative z-20 mx-auto mt-16 w-56 md:mt-40 md:w-72">
            <span ref={head} className="absolute left-[47%] top-[9%] size-2" aria-hidden />
            {/* Electrode stickers, very scientific */}
            {[
              [30, 8, -12],
              [44, 4, 8],
              [58, 7, -4],
              [38, 14, 15],
              [52, 13, -9],
              [64, 15, 6],
            ].map(([l, t, r], k) => (
              <span
                key={k}
                aria-hidden
                className="absolute z-10 size-3.5 bg-white shadow-[0_1px_2px_rgb(0_0_0/0.3)]"
                style={{ left: `${l}%`, top: `${t}%`, transform: `rotate(${r}deg)` }}
              />
            ))}
            <Image
              src="/moni-cutout.png"
              alt=""
              width={656}
              height={897}
              sizes="288px"
              className="h-auto w-full"
            />
            <p className="font-hand mt-3 text-center text-2xl text-fg md:absolute md:left-full md:top-[16%] md:ml-6 md:mt-0 md:w-56 md:-rotate-3 md:text-left md:text-3xl md:leading-tight">
              <span className="hidden md:inline">← </span>me, thinking about databases
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
