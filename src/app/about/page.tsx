import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CurlyArrow, Heart, Paperclip, Sparkle, Star, Squiggle } from "@/components/scrap/Doodles";
import { Draggable } from "@/components/scrap/Fun";
import { ScrapContact } from "@/components/scrap/ScrapContact";
import { education, profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Moni Kumari - CSE (Data Science) undergraduate at CMR Institute of Technology, Bengaluru, building production software, database internals and reliable AI systems.",
  alternates: { canonical: "/about" },
};

/** Every entry is from the master résumé or a linked repository. */
const timeline: { when: string; title: string; note: string; href?: string; color: string }[] = [
  { when: "2024", title: "Started at CMRIT", note: "B.E. CSE (Data Science), Bengaluru.", color: "#d9435f" },
  { when: "2025", title: "NMIT SparkLab", note: "Designathon: UI mockups and user flows, team of four.", color: "#e0a526" },
  { when: "Jan–May 2026", title: "Shipped UniTrack", note: "Paid attendance SaaS. 20+ users, real subscribers.", href: "/work/unitrack", color: "#3f8f5a" },
  { when: "Apr 2026", title: "INNOVATEX 4.0", note: "Two working prototypes in nine hours.", color: "#3a6fc4" },
  { when: "Apr 2026", title: "Google Solution Challenge", note: "SahayakAI: multilingual emergency triage.", color: "#c55aa8" },
  { when: "Jul 2026", title: "First merged open-source PR", note: "TBE-Web, a TypeScript/Next.js monorepo.", color: "#7a5cc9" },
  { when: "Aug 2026", title: "Wrote Quarry", note: "A SQL engine, 5× faster than SQLite (median).", href: "/work/quarry", color: "#e0722e" },
  { when: "2026", title: "Razorpay AI Buildathon", note: "Shortlisted for technical interviews with RetryRight.", href: "/work/retryright", color: "#2f9aa0" },
];

const stamps = ["Python Hands-On · Udemy", "Infosys Springboard", "EF SET English", "NPTEL"];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* ---------- Intro ---------- */}
      <section className="container-page relative grid items-start gap-14 pb-16 pt-14 md:grid-cols-[1.15fr_1fr] md:gap-10 md:pt-20">
        <div className="relative z-10">
          <h1 className="flex flex-wrap items-baseline gap-x-4">
            <span className="label-strip -rotate-2 text-5xl sm:text-7xl">hi!</span>
            <span className="font-hand -rotate-2 text-6xl text-berry sm:text-8xl">I&apos;m Moni.</span>
          </h1>
          <p className="font-hand mt-3 text-3xl text-fg-2">the longer version, as promised</p>

          <div className="lined paper relative mt-10 -rotate-1 px-6 pb-8 pl-14 pt-8 sm:pl-16">
            <span className="tape -top-3 left-10 -rotate-6" aria-hidden />
            <Paperclip className="absolute -top-8 right-10 h-16 w-6 rotate-12 text-fg-3" />
            <div className="space-y-4 text-[16px] leading-[1.85rem] text-fg">
              <p>
                I&apos;m a Computer Science &amp; Engineering (Data Science) undergraduate at CMR Institute of Technology,
                Bengaluru, graduating in 2028.
              </p>
              <p>
                I enjoy building software that goes <span className="marker">past the prototype</span>. That has meant
                launching UniTrack, a paid attendance app that real students use; writing Quarry, a SQL query engine, from
                the lexer up; and building AI systems like RetryRight and Debug Squad where the model&apos;s output is
                checked by code, tests or policy before anything acts on it.
              </p>
              <p>
                My interests span backend engineering, database internals, applied AI and developer tools. I&apos;m most
                interested in how software can be made faster, more reliable and genuinely useful - and in being{" "}
                <em className="font-serif text-xl">honest</em>{" "}about where it isn&apos;t yet.
              </p>
            </div>
            <p className="font-hand mt-4 text-right text-3xl text-berry">- Moni ♡</p>
          </div>
        </div>

        {/* Photos */}
        <div className="relative mx-auto h-[34rem] w-full max-w-md">
          <figure className="paper tilt absolute right-2 top-0 z-10 w-64 rotate-3 p-3 pb-12 sm:w-72">
            <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" aria-hidden />
            <Image
              src={profile.photo}
              alt={`Photo of ${profile.name}`}
              width={460}
              height={576}
              sizes="288px"
              priority
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="font-hand absolute bottom-2 left-0 right-0 text-center text-2xl text-fg-2">
              the official photo
            </figcaption>
          </figure>

          <div className="paper tilt absolute -bottom-10 left-0 z-20 w-56 -rotate-6 bg-butter p-5 text-[#231a1e]">
            <span className="tape -top-3 left-6 rotate-3" aria-hidden />
            <dl className="font-hand space-y-0.5 text-[1.45rem] leading-7">
              <div><dt className="inline text-[#8a1c3f]">studying: </dt><dd className="inline">CSE (Data Science)</dd></div>
              <div><dt className="inline text-[#8a1c3f]">class of: </dt><dd className="inline">2028</dd></div>
              <div><dt className="inline text-[#8a1c3f]">cgpa: </dt><dd className="inline">{education.cgpa}</dd></div>
              <div><dt className="inline text-[#8a1c3f]">based in: </dt><dd className="inline">Bengaluru</dd></div>
            </dl>
          </div>

          <Draggable className="absolute -right-2 bottom-24 z-30">
            <span className="font-bubble grid size-24 rotate-12 place-items-center rounded-full bg-pink text-center text-[15px] leading-tight text-[#231a1e] shadow-md">
              open to
              <br />
              2027
              <br />
              internships
            </span>
          </Draggable>
          <Star className="twinkle absolute left-6 top-6 size-10 text-pink" />
          <Sparkle className="twinkle absolute bottom-0 right-24 size-8 text-lilac [animation-delay:.8s]" />
        </div>
      </section>

      {/* ---------- Timeline ---------- */}
      <section aria-labelledby="timeline-title" className="relative py-16 md:py-24">
        <div className="container-page">
          <div className="text-center">
            <p className="font-hand text-3xl text-fg-2">so far, in order</p>
            <h2 id="timeline-title" className="font-bubble mt-1 text-[clamp(3rem,9vw,6.5rem)] leading-[0.9] text-pink">
              how I got <span className="text-fg">here</span>
            </h2>
            <Squiggle className="mx-auto mt-3 w-44 text-berry" />
          </div>

          <ol className="relative mx-auto mt-14 max-w-4xl">
            {/* The string */}
            <span aria-hidden className="absolute bottom-4 left-5 top-4 w-0.5 border-l-2 border-dashed border-fg-3/50 md:left-1/2" />
            {timeline.map((t, i) => {
              const left = i % 2 === 0;
              const card = (
                <div
                  className={`paper tilt relative block p-4 sm:p-5 ${left ? "md:-rotate-1" : "md:rotate-1"}`}
                  style={{ borderTop: `4px solid ${t.color}` }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-3">{t.when}</p>
                  <h3 className="mt-1 text-lg font-black uppercase leading-tight tracking-tight text-fg">
                    {t.title}
                    {t.href && " →"}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-fg-2">{t.note}</p>
                </div>
              );
              return (
                <li key={t.title} className="relative mb-6 pl-14 md:mb-2 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                  {/* Pin on the string */}
                  <span
                    aria-hidden
                    className="absolute left-3 top-5 z-10 size-5 rounded-full shadow-[0_2px_2px_rgb(0_0_0/0.35)] md:left-1/2 md:-translate-x-1/2"
                    style={{ background: `radial-gradient(circle at 35% 35%, #fff8 0 18%, ${t.color} 22%)` }}
                  />
                  <div className={left ? "md:pr-2" : "md:col-start-2 md:pl-2"}>
                    {t.href ? (
                      <Link href={t.href} className="block">
                        {card}
                      </Link>
                    ) : (
                      card
                    )}
                  </div>
                </li>
              );
            })}
            <li className="relative pl-14 md:pl-0 md:text-center">
              <span aria-hidden className="font-bubble absolute left-1.5 top-0 text-3xl text-pink md:static md:block">?</span>
              <p className="font-hand text-3xl text-fg md:mt-2">2027: your team, maybe? <CurlyArrow className="inline size-10 rotate-[100deg] text-fg-3" /></p>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- Off the keyboard + currently ---------- */}
      <section aria-labelledby="offline-title" className="container-page py-16 md:py-20">
        <h2 id="offline-title" className="flex flex-wrap items-baseline justify-center gap-x-3 text-center">
          <span className="label-strip -rotate-1 text-4xl md:text-5xl">off the</span>
          <span className="font-hand text-5xl text-berry md:text-6xl">keyboard</span>
        </h2>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { emoji: "🏀", title: "I play basketball.", body: "On an actual court, away from any screen.", bg: "bg-pink", tilt: "-rotate-3", tape: "rotate-2" },
            { emoji: "🎨", title: "I'm really into art.", body: "I make it whenever I can - which is probably why this site has glue-stick energy.", bg: "bg-butter", tilt: "rotate-2", tape: "-rotate-3" },
            { emoji: "🧳", title: "I love trips to new places.", body: "New cities, new streets, new food.", bg: "bg-[#bfe3cf]", tilt: "-rotate-1", tape: "rotate-6" },
            { emoji: "🐈", title: "The cats are interns.", body: "Unpaid, very professional, and all over this site.", bg: "bg-lilac", tilt: "rotate-3", tape: "-rotate-2" },
          ].map((n) => (
            <div key={n.title} className={`tilt relative ${n.tilt} ${n.bg} p-6 pt-8 text-[#231a1e] shadow-[0_12px_24px_-14px_rgb(60_30_40/0.5)]`}>
              <span className={`tape -top-3 left-1/2 -translate-x-1/2 ${n.tape}`} aria-hidden />
              <p className="text-5xl" aria-hidden>{n.emoji}</p>
              <p className="font-hand mt-3 text-3xl leading-tight">{n.title}</p>
              <p className="mt-2 text-sm">{n.body}</p>
            </div>
          ))}
        </div>

        {/* Currently board + stamps */}
        <div className="mx-auto mt-20 grid max-w-4xl items-start gap-12 md:grid-cols-[1.2fr_1fr]">
          <div className="paper relative -rotate-1 p-6 sm:p-8">
            <span className="tape -top-3 right-10 rotate-6" aria-hidden />
            <p className="font-hand text-4xl text-fg">currently…</p>
            <ul className="mt-4 space-y-3 text-[15px] text-fg">
              <li className="flex gap-3"><span aria-hidden>🔎</span><span><b>Looking for</b> 2027 internships: software, backend, AI and data engineering.</span></li>
              <li className="flex gap-3"><span aria-hidden>🛠️</span><span><b>Last shipped:</b> <Link href="/work/quarry" className="underline decoration-pink decoration-2 underline-offset-2">Quarry</Link>, a SQL engine written from scratch.</span></li>
              <li className="flex gap-3"><span aria-hidden>📍</span><span><b>Based in</b> Bengaluru, India.</span></li>
              <li className="flex gap-3"><span aria-hidden>🎓</span><span><b>Studying</b> {education.degree}, {education.years}.</span></li>
            </ul>
          </div>

          <div className="relative">
            <p className="font-hand -rotate-2 text-3xl text-fg">certified, apparently:</p>
            <ul className="mt-4 flex flex-wrap gap-4">
              {stamps.map((s, i) => (
                <li
                  key={s}
                  className={`rounded-md border-[3px] border-double border-berry px-3 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-berry opacity-90 ${["-rotate-6", "rotate-3", "-rotate-2", "rotate-6"][i % 4]}`}
                >
                  {s}
                </li>
              ))}
            </ul>
            <Heart className="bob absolute -bottom-10 right-4 size-10 text-pink-ink [--r:10deg]" />
          </div>
        </div>
      </section>

      <ScrapContact />
    </div>
  );
}
