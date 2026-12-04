import Image from "next/image";
import Link from "next/link";
import { achievements, contributions, skills } from "@/content/profile";
import { Heart, Sparkle, Star } from "./Doodles";

const stickerStyles = [
  "bg-pink text-[#231a1e]",
  "bg-butter text-[#231a1e]",
  "bg-lilac text-[#231a1e]",
  "bg-surface text-fg border-2 border-fg",
  "bg-fg text-bg",
  "bg-[#bfe3cf] text-[#231a1e]",
];
const rot = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "rotate-1", "-rotate-2", "rotate-0"];

export function ScrapSkills() {
  let k = 0;
  return (
    <section aria-labelledby="skills-title" className="relative py-20 md:py-28">
      <div className="container-page">
        <h2 id="skills-title" className="font-bubble text-center text-[clamp(3.2rem,10vw,7rem)] leading-[0.9] text-pink">
          skills <span className="font-hand text-[0.6em] text-fg">&amp;</span> <span className="text-fg">stuff</span>
        </h2>
        <p className="font-hand mt-2 text-center text-3xl text-fg-2">a sticker sheet of things I actually use</p>

        <div className="paper relative mx-auto mt-12 max-w-5xl -rotate-[0.6deg] rounded-3xl p-6 sm:p-10">
          <span className="tape -top-3 left-12 -rotate-6" aria-hidden />
          <span className="tape -top-3 right-12 rotate-6" aria-hidden />
          <div className="grid gap-8 md:grid-cols-2">
            {skills.map((g) => (
              <div key={g.name}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-3">{g.name}</h3>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {g.items.map((s) => {
                    const i = k++;
                    const cls = `inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-semibold shadow-[0_3px_0_rgb(0_0_0/0.12)] ${stickerStyles[i % stickerStyles.length]} ${rot[i % rot.length]}`;
                    const first = s.usedIn?.[0];
                    return (
                      <li key={s.name}>
                        {first ? (
                          <Link href={`/work/${first}`} className={`${cls} transition-transform hover:rotate-0 hover:scale-110`} title={`Used in: ${s.usedIn!.join(", ")}`}>
                            {s.name}
                          </Link>
                        ) : (
                          <span className={cls}>{s.name}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <Star className="twinkle absolute -right-4 -top-5 size-12 text-butter" />
          <Heart className="bob absolute -bottom-4 -left-3 size-10 text-pink-ink [--r:-12deg]" />
        </div>
      </div>
    </section>
  );
}

export function ScrapWins() {
  const pr = contributions[0];
  return (
    <section aria-labelledby="wins-title" className="relative py-20">
      <div className="container-page grid items-start gap-14 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 id="wins-title" className="flex flex-wrap items-baseline gap-x-3">
            <span className="label-strip -rotate-1 text-4xl md:text-5xl">hackathons</span>
            <span className="font-hand text-5xl text-berry md:text-6xl">&amp; adventures</span>
          </h2>
          <ul className="mt-10 space-y-5">
            {achievements.map((a, i) => (
              <li key={a.title} className={`tilt relative flex ${i % 2 ? "rotate-1 md:ml-8" : "-rotate-1"}`}>
                {/* Ticket stub */}
                <div className="paper flex w-full overflow-hidden rounded-lg">
                  <div className="grid w-20 shrink-0 place-items-center border-r-2 border-dashed border-line-strong bg-pink/70 text-[#231a1e]">
                    <span className="font-bubble -rotate-90 text-2xl">{a.year}</span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="text-lg font-black uppercase tracking-tight text-fg">
                      {a.link ? (
                        <Link href={a.link} className="hover:text-berry">
                          {a.title} →
                        </Link>
                      ) : (
                        a.title
                      )}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-fg-2">{a.detail}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {pr && (
          <div className="relative">
            <figure className="wiggle mx-auto mb-10 w-64 rotate-2 md:w-72">
              <Image
                src="/memes/press-cat.png"
                alt="A kitten behind a wall of press-conference microphones"
                width={520}
                height={385}
                sizes="288px"
                className="h-auto w-full drop-shadow-[0_10px_14px_rgb(0_0_0/0.25)]"
              />
              <figcaption className="font-hand -mt-1 text-center text-2xl text-fg">me at every demo</figcaption>
            </figure>
            <p className="font-hand -rotate-3 text-4xl text-fg">open source receipt ↓</p>
            {/* Receipt */}
            <a
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="paper tilt mt-4 block rotate-2 bg-surface px-6 pb-8 pt-6 font-mono text-[13px] text-fg [mask:conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_50%/16px_100%]"
            >
              <p className="text-center text-xs uppercase tracking-[0.25em] text-fg-3">*** merged ***</p>
              <p className="mt-3 text-center font-bold">{pr.repo}</p>
              <p className="text-center text-fg-3">PR #{pr.pr} · {pr.date}</p>
              <p className="my-4 border-y border-dashed border-line-strong py-3 leading-relaxed">{pr.title}</p>
              <div className="space-y-1">
                <p className="flex justify-between"><span>files</span><span>{pr.stats.files}</span></p>
                <p className="flex justify-between"><span>additions</span><span className="text-[#3f8f5a]">+{pr.stats.additions}</span></p>
                <p className="flex justify-between"><span>deletions</span><span className="text-[#d9435f]">−{pr.stats.deletions}</span></p>
              </div>
              <p className="mt-4 border-t border-dashed border-line-strong pt-3 text-center text-xs text-fg-3">
                thank you for reviewing! view PR ↗
              </p>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Sparkle className="twinkle absolute -right-2 top-10 size-9 text-lilac" />
          </div>
        )}
      </div>
    </section>
  );
}
