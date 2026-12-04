/** A strip of tape with words scrolling across it. */
export function Marquee({ items, tone = "pink", tilt = "-rotate-1" }: { items: string[]; tone?: "pink" | "ink" | "butter"; tilt?: string }) {
  const bg = { pink: "bg-pink text-[#231a1e]", ink: "bg-fg text-bg", butter: "bg-butter text-[#231a1e]" }[tone];
  const row = [...items, ...items];
  return (
    <div className={`relative z-30 -mx-4 overflow-hidden py-3 shadow-[0_8px_20px_-12px_rgb(0_0_0/0.4)] ${bg} ${tilt}`} aria-hidden>
      <div className="marquee flex w-max gap-8 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="font-bubble text-xl tracking-wide md:text-2xl">
            {t} <span className="mx-3">✶</span>
          </span>
        ))}
      </div>
    </div>
  );
}
