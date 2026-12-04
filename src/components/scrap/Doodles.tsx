/** Hand-drawn bits: stars, squiggles, arrows, a paperclip. All decorative. */

type P = { className?: string; style?: React.CSSProperties };

export function Star({ className = "", style, filled = true }: P & { filled?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        d="M50 4 L61 37 L96 38 L68 59 L79 94 L50 73 L21 94 L32 59 L4 38 L39 37 Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={filled ? 0 : 4}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Four-point sparkle. */
export function Sparkle({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0 Z" fill="currentColor" />
    </svg>
  );
}

/** A loose, looping arrow, drawn left to right. */
export function LoopArrow({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 260 90" fill="none" className={className} style={style} aria-hidden>
      <path
        d="M4 60 C40 70 60 20 96 30 C130 40 104 80 82 66 C60 52 110 8 150 22 C190 36 210 60 246 44"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="7 7"
      />
      <path d="M232 34 L248 43 L236 57" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Short curved arrow pointing down-right. */
export function CurlyArrow({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} style={style} aria-hidden>
      <path d="M10 14 C60 6 96 30 96 84" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M82 72 L96 90 L108 70" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Squiggle({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 200 24" fill="none" className={className} style={style} aria-hidden>
      <path
        d="M2 12 C18 2 26 22 42 12 C58 2 66 22 82 12 C98 2 106 22 122 12 C138 2 146 22 162 12 C178 2 186 22 198 12"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Paperclip({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 40 100" fill="none" className={className} style={style} aria-hidden>
      <path
        d="M28 30 V78 C28 90 12 90 12 78 V18 C12 6 34 6 34 18 V72 C34 96 6 96 6 72 V32"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A heart, slightly lopsided. */
export function Heart({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 92" className={className} style={style} aria-hidden>
      <path d="M50 90 C14 62 2 44 6 26 C10 8 34 2 50 24 C64 2 92 6 95 26 C98 46 84 62 50 90 Z" fill="currentColor" />
    </svg>
  );
}

/** Little underline swoosh. */
export function Swoosh({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 220 30" fill="none" className={className} style={style} aria-hidden>
      <path d="M4 22 C60 6 150 4 216 14" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
