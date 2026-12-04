import { profile } from "@/content/profile";
import { CopyEmail } from "../ui/CopyEmail";
import { Heart, Star } from "./Doodles";

export function ScrapContact() {
  const links = [
    { label: "github", href: profile.links.github },
    { label: "linkedin", href: profile.links.linkedin },
    { label: "x / twitter", href: profile.links.x },
    { label: "résumé (pdf)", href: profile.resume },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-20 overflow-hidden pb-10 pt-20 md:pt-28">
      <div className="container-page relative">
        <h2 id="contact-title" className="relative z-0 text-right font-black leading-[0.85] tracking-[-0.05em] text-fg-3">
          <span className="block text-[clamp(4rem,13vw,10rem)]">and</span>
          <span className="block text-[clamp(4rem,13vw,10rem)]">that&apos;s</span>
        </h2>

        {/* Envelope + letter */}
        <div className="relative z-10 mx-auto mt-6 max-w-2xl md:-mt-10">
          <div className="lined paper relative z-10 mx-auto w-[92%] -rotate-2 px-6 pb-8 pl-14 pt-8 sm:px-10 sm:pl-16">
            <p className="font-hand text-[1.75rem] leading-[1.85rem] text-fg">
              Thank you so much for taking the time to look through my portfolio! I&apos;m open to 2027 internships in
              software, backend, AI and data engineering - if you&apos;re interested in working together, I&apos;d love to chat.
            </p>
            <p className="font-hand mt-4 text-right text-[1.75rem] text-berry">- Moni ♡</p>
            <div className="mt-6">
              <CopyEmail email={profile.email} />
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-fg underline decoration-pink decoration-2 underline-offset-4 hover:text-berry">
                    {l.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Envelope body */}
          <div aria-hidden className="relative z-0 -mt-24 h-48 rounded-b-xl bg-pink shadow-[0_18px_30px_-16px_rgb(60_30_40/0.5)] sm:h-56">
            <div className="absolute inset-x-0 top-0 h-full rounded-b-xl bg-pink-ink/40 [clip-path:polygon(0_0,50%_62%,100%_0,100%_100%,0_100%)]" />
          </div>
          <Heart className="absolute -bottom-4 left-1/2 z-20 size-12 -translate-x-1/2 text-berry" />
          <Star className="twinkle absolute -left-6 top-6 size-10 text-butter" />
        </div>

        <p className="relative z-20 mt-8 font-black leading-[0.85] tracking-[-0.05em] text-fg-3">
          <span className="text-[clamp(4rem,13vw,10rem)]">a wrap.</span>
        </p>
      </div>
    </section>
  );
}
