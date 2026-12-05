import Image from "next/image";
import { Sparkle, Star } from "./Doodles";

/** Classic meme caption: white Impact with a black outline. */
function Caption({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`meme-caption absolute inset-x-2 text-center text-[1.35rem] uppercase leading-[1.05] text-white sm:text-2xl ${className}`}
    >
      {children}
    </p>
  );
}

function Frame({ children, className = "", note }: { children: React.ReactNode; className?: string; note?: string }) {
  return (
    <figure className={`paper tilt relative p-3 pb-4 ${className}`}>
      <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-2" aria-hidden />
      {children}
      {note && <figcaption className="font-hand mt-2 text-center text-2xl leading-none text-fg-2">{note}</figcaption>}
    </figure>
  );
}

export function MemeWall() {
  return (
    <section aria-labelledby="memes-title" className="relative overflow-hidden py-20 md:py-28">
      <div className="container-page">
        <div className="relative text-center">
          <p className="font-hand text-3xl text-fg-2">an important part of my process:</p>
          <h2 id="memes-title" className="font-bubble mt-1 text-[clamp(3rem,10vw,7rem)] leading-[0.9] text-fg">
            certified <span className="text-pink">dev moments</span>
          </h2>
          <p className="font-mono mt-3 text-xs uppercase tracking-[0.2em] text-fg-3">every meme here is based on a real project. sadly.</p>
          <Star className="twinkle absolute left-[4%] top-0 hidden size-12 text-butter md:block" />
          <Sparkle className="twinkle absolute right-[6%] top-12 hidden size-10 text-pink-ink md:block" />
        </div>

        <div className="mt-14 grid items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {/* 1. Cat wizard */}
          <Frame className="-rotate-2" note="quarry, week 3">
            <div className="relative overflow-hidden bg-black">
              <video
                className="aspect-square w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster="/memes/cat-wizard.jpg"
                aria-label="A cat in a wizard hat typing furiously at an office keyboard"
              >
                <source src="/memes/cat-wizard.mp4" type="video/mp4" />
              </video>
              <Caption className="top-2">me at 3am</Caption>
              <Caption className="bottom-2">rewriting the query planner. again.</Caption>
            </div>
          </Frame>

          {/* 3. Red card cat */}
          <Frame className="-rotate-1" note="retryright, gate G3">
            <div className="relative bg-surface px-3 pt-3">
              <p className="text-[15px] font-semibold leading-snug text-fg">
                the AI: &ldquo;let&apos;s retry this payment!&rdquo;
                <br />
                <span className="text-fg-2">the mandate: revoked.</span>
                <br />
                my policy gate:
              </p>
              <Image
                src="/memes/red-card-cat.png"
                alt="A cat with a whistle in its mouth holding up a red card"
                width={599}
                height={700}
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                className="mx-auto mt-2 h-auto w-[85%]"
              />
            </div>
          </Frame>

          {/* Throne kitten */}
          <Frame className="rotate-1" note="unitrack">
            <div className="relative overflow-hidden bg-black">
              <Image
                src="/memes/throne-kitten.webp"
                alt="A tiny white kitten with a pink bow sitting on a giant demonic throne"
                width={720}
                height={701}
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                className="aspect-square w-full object-cover"
              />
              <Caption className="top-2">me, CEO of</Caption>
              <Caption className="bottom-2">20+ users</Caption>
            </div>
          </Frame>

          {/* 6. Tweet */}
          <Frame className="rotate-2">
            <div className="rounded-xl border border-line bg-surface p-4 text-fg">
              <div className="flex items-center gap-2.5">
                <div className="font-bubble grid size-10 place-items-center rounded-full bg-pink text-lg text-[#231a1e]" aria-hidden>m</div>
                <div className="leading-tight">
                  <p className="text-sm font-bold">moni ✶</p>
                  <p className="text-xs text-fg-3">@monii_k07</p>
                </div>
              </div>
              <p className="mt-3 text-[15px] leading-snug">
                students are paying ₹19 a month to find out exactly how many classes they can skip.
                <br />
                <br />
                capitalism, but make it attendance 💅
              </p>
              {/* Attached media, like a real post */}
              <div className="mt-3 overflow-hidden rounded-xl border border-line bg-black">
                <video
                  className="aspect-square w-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="/memes/money-cat.jpg"
                  aria-label="A cat operating a money-counting machine full of banknotes"
                >
                  <source src="/memes/money-cat.mp4" type="video/mp4" />
                </video>
              </div>
              <p className="mt-3 flex gap-5 text-xs text-fg-3" aria-hidden>
                <span>💬 20+</span><span>🔁 skip</span><span>♡ 75%</span>
              </p>
            </div>
          </Frame>

          {/* Bear pup */}
          <Frame className="-rotate-2" note="innovatex 4.0, 2 prototypes">
            <div className="relative overflow-hidden bg-black">
              <video
                className="aspect-square w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster="/memes/bear-pup.jpg"
                aria-label="A fluffy dark bear-like puppy staring at the camera, then side-eyeing in disbelief"
              >
                <source src="/memes/bear-pup.mp4" type="video/mp4" />
              </video>
              <Caption className="top-2">hour 8 of a</Caption>
              <Caption className="bottom-2">9-hour hackathon</Caption>
            </div>
          </Frame>

          {/* Smiling cat */}
          <Frame className="rotate-1" note="quarry (a rare event)">
            <div className="relative overflow-hidden bg-black">
              <Image
                src="/memes/smiling-cat.webp"
                alt="A blurry close-up of a cat with a wide, smug smile"
                width={719}
                height={720}
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                className="aspect-square w-full object-cover"
              />
              <Caption className="top-2">when all 68 tests</Caption>
              <Caption className="bottom-2">pass first try</Caption>
            </div>
          </Frame>

        </div>
      </div>
    </section>
  );
}
