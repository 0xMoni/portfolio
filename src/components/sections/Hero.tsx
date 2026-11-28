import { profile } from "@/content/profile";
import { Button } from "../ui/Button";
import { ArrowDown } from "../ui/icons";

const heroMetrics = [
  { value: "20+", label: "active users on UniTrack, including paying subscribers" },
  { value: "5.0×", label: "median speedup over unindexed SQLite in Quarry's 1M-row benchmark" },
  { value: "99.5%", label: "classification accuracy across RetryRight's 208-payment synthetic evaluation" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-page pt-16 pb-16 sm:pt-24 sm:pb-20">
      <p className="rise inline-flex items-center gap-2 font-mono text-xs text-fg-2">
        <span className="relative inline-flex size-1.5 rounded-full bg-accent" aria-hidden />
        {profile.availability}
      </p>

      <h1
        id="hero-title"
        className="rise rise-1 mt-6 max-w-[18ch] text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.25rem]"
      >
        I build software that holds up outside the demo.
      </h1>

      <p className="rise rise-2 mt-6 max-w-[60ch] text-lg leading-relaxed text-fg-2">
        I&apos;m Moni Kumari, a Computer Science &amp; Engineering (Data Science) undergraduate at CMR Institute of
        Technology, Bengaluru, graduating in 2028. I&apos;ve shipped a paid product to real students, written a SQL
        engine from scratch, and built AI systems that are measured before they&apos;re trusted.
      </p>

      <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3">
        <Button href="#work">
          Explore my work <ArrowDown />
        </Button>
        <Button href={profile.resume} variant="secondary" external>
          View résumé
        </Button>
        <ul className="flex items-center gap-1 sm:ml-3">
          <li>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center px-2 text-sm text-fg-2 hover:text-fg">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center px-2 text-sm text-fg-2 hover:text-fg">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className="inline-flex h-10 items-center px-2 text-sm text-fg-2 hover:text-fg">
              Email
            </a>
          </li>
        </ul>
      </div>

      <dl className="mt-16 grid gap-6 border-t border-line pt-8 sm:grid-cols-3 sm:gap-8">
        {heroMetrics.map((m) => (
          <div key={m.value} className="flex flex-col">
            <dt className="order-2 mt-1 text-sm leading-relaxed text-fg-3">{m.label}</dt>
            <dd className="order-1 font-mono text-2xl tracking-tight text-fg">{m.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
