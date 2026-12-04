"use client";

import { useEffect, useRef, useState } from "react";

/** Sparkles that trail the mouse. Desktop pointers only; off for reduced motion. */
export function CursorTrail() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const glyphs = ["✶", "♡", "✦", "★", "✧"];
    const colors = ["#f29cc0", "#e0a526", "#c9b6e4", "#d9435f", "#8fb3d9"];
    let last = 0;
    let n = 0;
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 45) return;
      last = now;
      const s = document.createElement("span");
      s.className = "trail-spark";
      s.textContent = glyphs[n % glyphs.length];
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      s.style.color = colors[n % colors.length];
      s.style.setProperty("--dx", `${(Math.random() - 0.5) * 40}px`);
      n++;
      document.body.appendChild(s);
      window.setTimeout(() => s.remove(), 800);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

/** Wraps a sticker so visitors can pick it up and move it around. */
export function Draggable({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const start = useRef({ px: 0, py: 0, x: 0, y: 0 });

  return (
    <div
      ref={ref}
      className={`touch-none select-none ${dragging ? "cursor-grabbing" : "cursor-grab"} ${className}`}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${dragging ? 1.15 : 1})`, transition: dragging ? "none" : "transform 200ms ease" }}
      onPointerDown={(e) => {
        ref.current?.setPointerCapture(e.pointerId);
        start.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y };
        setDragging(true);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        setPos({ x: start.current.x + e.clientX - start.current.px, y: start.current.y + e.clientY - start.current.py });
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      aria-hidden
    >
      {children}
    </div>
  );
}

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

/** ↑↑↓↓←→←→BA summons the cat wizard. Also says hi in the console. */
export function EasterEggs() {
  const [wizard, setWizard] = useState(false);

  useEffect(() => {
    console.log(
      "%c✶ hi, you opened devtools ✶%c\nyou're clearly my kind of person. I'm open to 2027 internships → monik.work07@gmail.com\n(psst: try the konami code on the page)",
      "font: 700 20px system-ui; color: #e2709f",
      "font: 13px system-ui; color: inherit",
    );
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const want = KONAMI[i];
      if (e.key.toLowerCase() === want.toLowerCase()) {
        i++;
        if (i === KONAMI.length) {
          setWizard(true);
          i = 0;
        }
      } else {
        i = e.key === KONAMI[0] ? 1 : 0;
      }
      if (e.key === "Escape") setWizard(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!wizard) return null;
  return (
    <div role="dialog" aria-label="Secret cat wizard" className="wizard-pop fixed bottom-6 right-6 z-[90] w-60 rotate-3 bg-white p-2 pb-3 shadow-2xl">
      <video className="aspect-square w-full object-cover" autoPlay loop muted playsInline poster="/memes/cat-wizard.jpg">
        <source src="/memes/cat-wizard.mp4" type="video/mp4" />
      </video>
      <p className="font-hand mt-1 text-center text-2xl text-[#231a1e]">you found the wizard ✶</p>
      <button type="button" onClick={() => setWizard(false)} className="absolute -right-3 -top-3 grid size-8 place-items-center rounded-full bg-[#231a1e] text-sm text-white">
        ✕<span className="sr-only">Close</span>
      </button>
    </div>
  );
}
