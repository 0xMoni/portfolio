import Image from "next/image";
import Link from "next/link";
import { education, profile } from "@/content/profile";
import { LoopArrow, Paperclip, Sparkle, Star } from "./Doodles";

const idCard = [
  ["name", profile.name],
  ["based in", "Bengaluru, India"],
  ["studying", "CSE (Data Science)"],
  ["at", "CMR Institute of Technology"],
  ["class of", "2028"],
  ["cgpa", education.cgpa],
  ["off-duty", "basketball, art, trips"],
  ["currently", "open to 2027 internships!"],
];

export function ScrapAbout() {
  return (
    <section aria-labelledby="about-title" className="relative py-20 md:py-28">
      <div className="container-page grid items-start gap-14 md:grid-cols-[1.1fr_1fr] md:gap-10">
        {/* Left: the note */}
        <div className="relative">
          <h2 id="about-title" className="flex flex-wrap items-baseline gap-x-4">
            <span className="label-strip -rotate-2 text-4xl md:text-5xl">hello!</span>
            <span className="font-hand -rotate-3 text-6xl leading-none text-berry md:text-7xl">about me</span>
          </h2>

          <div className="mt-8 max-w-xl space-y-4 text-[16px] leading-relaxed text-fg-2">
            <p>
              I like building things that have to survive contact with reality - a subscription app that{" "}
              <span className="marker text-fg">real students pay for</span>, a query engine checked result-for-result against
              SQLite, an AI pipeline that&apos;s allowed to be wrong because the code around it isn&apos;t.
            </p>
            <p>
              I live somewhere between backend engineering, database internals, applied AI and developer tools - mostly
              obsessing over how to make software faster, more reliable, and <em className="font-serif text-xl text-fg">honestly</em>{" "}
              measured.
            </p>
          </div>

          <p className="font-hand mt-8 max-w-md -rotate-1 text-3xl leading-tight text-fg">
            “most of my projects start because I get annoyed by a problem and decide to build the solution.”
          </p>
          <LoopArrow className="mt-2 hidden w-64 text-fg-3 md:block" />

          <ul className="mt-6 flex flex-wrap gap-3" aria-label="Things I love off the keyboard">
            {[
              ["🏀", "basketball", "bg-pink -rotate-3"],
              ["🎨", "art, always", "bg-butter rotate-2"],
              ["🧳", "trips to new places", "bg-[#bfe3cf] -rotate-1"],
            ].map(([e, t, c]) => (
              <li key={t} className={`wiggle inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#231a1e] shadow-[0_3px_0_rgb(0_0_0/0.12)] ${c}`}>
                <span aria-hidden>{e}</span>
                {t}
              </li>
            ))}
          </ul>

          <Link href="/about" className="font-mono mt-4 inline-block text-sm text-fg underline decoration-pink decoration-2 underline-offset-4 hover:text-berry">
            the longer version →
          </Link>
        </div>

        {/* Right: polaroid + ID card */}
        <div className="relative mx-auto w-full max-w-md">
          <figure className="paper tilt relative z-10 ml-auto w-64 rotate-3 p-3 pb-12 md:w-72">
            <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden />
            <Image
              src={profile.photo}
              alt={`Photo of ${profile.name}`}
              width={460}
              height={576}
              sizes="288px"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="font-hand absolute bottom-2 left-0 right-0 text-center text-2xl text-fg-2">
              hi, it&apos;s me ♡
            </figcaption>
          </figure>

          <div className="lined paper tilt relative -mt-16 w-[min(100%,22rem)] -rotate-2 px-6 pb-6 pl-14 pt-7">
            <Paperclip className="absolute -top-7 right-8 h-16 w-6 rotate-12 text-fg-3" />
            <dl className="font-hand space-y-0 text-[1.6rem] leading-[1.85rem] text-fg">
              {idCard.map(([k, v]) => (
                <div key={k} className="flex gap-2">
                  <dt className="text-berry">{k}:</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Suit cat, very serious */}
          <figure className="wiggle absolute -bottom-6 right-0 z-20 w-28 -rotate-6 sm:w-32 md:-right-20 md:-bottom-24 md:w-36">
            <Image
              src="/memes/suit-cat.png"
              alt="A kitten's head on a body in a black suit and tie, fingers steepled"
              width={409}
              height={520}
              sizes="160px"
              className="h-auto w-full drop-shadow-[0_10px_14px_rgb(0_0_0/0.25)]"
            />
            <figcaption className="font-hand mt-1 text-center text-xl leading-none text-fg md:text-2xl">professional mode: activated</figcaption>
          </figure>
          <Star className="twinkle absolute -left-2 top-10 size-10 text-pink" />
          <Sparkle className="twinkle absolute bottom-6 right-0 size-8 text-lilac [animation-delay:.8s]" />
        </div>
      </div>
    </section>
  );
}
