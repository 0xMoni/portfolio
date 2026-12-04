import Image from "next/image";
import { profile } from "@/content/profile";
import { CurlyArrow, Heart, Sparkle, Star } from "./Doodles";
import { Draggable } from "./Fun";

const stats = [
  { value: "20+", label: "real users" },
  { value: "5.0×", label: "faster than SQLite" },
  { value: "99.5%", label: "AI accuracy" },
];

export function ScrapHero() {
  return (
    <section aria-labelledby="hero-name" className="relative overflow-hidden">
      <div className="container-page relative pb-16 pt-8 md:pb-20 md:pt-10">
        {/* Handwritten greeting */}
        <p className="font-hand rise relative z-20 text-[2.4rem] leading-none text-fg md:text-[3.4rem]">
          Hi. Since you&apos;re new here.
        </p>
        <p className="font-hand rise rise-1 relative z-20 mt-1 text-right text-[2rem] leading-none text-fg md:-mt-4 md:mr-10 md:text-[2.8rem]">
          let me be ya tour guide <CurlyArrow className="inline size-10 -scale-x-100 rotate-[70deg] text-fg-2 md:size-12" />
        </p>

        <div className="relative mt-4 md:mt-0">
          {/* "This is" */}
          <p className="font-hand absolute -top-6 left-[2%] z-20 -rotate-6 text-[2.2rem] text-fg md:left-[12%] md:top-[10%] md:text-[3rem]">
            This is
          </p>

          {/* The name, huge, behind and over the photo */}
          <h1 id="hero-name" className="relative z-0 select-none text-center">
            <span className="sr-only">{profile.name}</span>
            <span
              aria-hidden
              className="font-bubble block -rotate-2 text-[clamp(6.5rem,24vw,19rem)] leading-[0.82] text-pink"
            >
              MONI
            </span>
          </h1>

          {/* Cutout photo */}
          <div className="pointer-events-none relative z-10 mx-auto -mt-[9vw] w-[min(31vw,220px)] -rotate-2 md:-mt-[13rem]">
            <Image
              src="/moni-full.png"
              alt={`Cut-out photo of ${profile.name} in a blue saree`}
              width={529}
              height={1609}
              priority
              sizes="(min-width: 768px) 220px, 31vw"
              className="h-auto w-full drop-shadow-[0_18px_24px_rgb(60_30_40/0.25)]"
            />
          </div>

          <p
            aria-hidden
            className="font-bubble hero-overlap relative z-20 -mt-[38vw] select-none text-center text-[clamp(5rem,19vw,15.5rem)] leading-[0.85] text-pink md:-mt-[24rem] md:rotate-1"
          >
            KUMARI
          </p>

          {/* Stickers: pick them up and move them */}
          <Draggable className="absolute right-[4%] top-[2%] z-30"><Star className="twinkle size-12 text-butter md:size-16" /></Draggable>
          <Draggable className="absolute right-[12%] top-[16%] z-30"><Star className="twinkle size-7 text-pink-ink [animation-delay:1.1s]" /></Draggable>
          <Draggable className="absolute left-[3%] top-[44%] z-30"><Sparkle className="twinkle size-9 text-lilac [animation-delay:.6s]" /></Draggable>
          <Draggable className="absolute bottom-[30%] right-[6%] z-30"><Heart className="bob size-10 text-berry [--r:12deg]" /></Draggable>
          <Draggable className="absolute right-[18%] top-[48%] z-30 hidden md:block">
            <span className="font-bubble grid size-20 rotate-12 place-items-center rounded-full bg-butter text-center text-sm leading-tight text-[#231a1e] shadow-md">
              100%<br />real<br />human
            </span>
          </Draggable>
          <p className="font-hand absolute right-[0%] top-[27%] z-20 hidden rotate-6 text-xl text-fg-3 md:block">(psst, drag the stickers)</p>

          {/* Stat pills, like the bubbles on a creator media kit */}
          <ul className="relative z-30 mt-10 flex flex-wrap justify-center gap-3 md:absolute md:bottom-[24%] md:left-0 md:mt-0 md:w-56 md:flex-col md:items-start">
            {stats.map((s, i) => (
              <li
                key={s.label}
                className="pill bob flex items-baseline gap-2 px-5 py-2.5"
                style={{ animationDelay: `${i * 0.7}s`, ["--r" as string]: `${[-3, 2, -1][i]}deg` }}
              >
                <span className="text-xl font-bold tracking-tight text-fg">{s.value}</span>
                <span className="text-xs text-fg-2">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer row of the "cover page" */}
        <div className="relative z-20 mt-10 flex flex-col items-start gap-6 md:mt-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="mb-3">
              <span className="label-strip -rotate-1 text-sm">open to 2027 internships ✶</span>
            </p>
            <p className="text-[15px] leading-relaxed text-fg-2">
              Software, backend, AI & data engineering. 
              CSE (Data Science) at CMR Institute of Technology, Bengaluru - class of 2028. I&apos;ve shipped a paid product
              to real students, written a SQL engine from scratch, and built AI systems that get{" "}
              <span className="marker text-fg">measured before they&apos;re trusted</span>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="font-bubble inline-flex h-12 -rotate-2 items-center rounded-full bg-fg px-6 text-lg text-bg transition-transform hover:rotate-0 hover:scale-105"
            >
              see my work ↓
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="scribble-ring font-hand ml-2 text-3xl text-fg hover:text-berry"
            >
              résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-fg-3">
          <span>Software engineer / Applied AI</span>
          <span className="hidden sm:inline">Portfolio · vol. 2026</span>
          <span>By Moni Kumari</span>
        </div>
      </div>
    </section>
  );
}
