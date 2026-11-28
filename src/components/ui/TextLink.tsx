import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./icons";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Visually quieter variant for secondary links. */
  muted?: boolean;
};

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href) || href.endsWith(".pdf");

/** A link with a trailing arrow; external links open in a new tab and say so to screen readers. */
export function TextLink({ href, children, className = "", muted }: Props) {
  const external = isExternal(href);
  const cls = `group inline-flex items-center gap-1 text-sm ${
    muted ? "text-fg-2 hover:text-fg" : "text-fg hover:text-accent"
  } transition-colors ${className}`;

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight className="transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
