import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
};

export function Button({ href, children, variant = "primary", external }: Props) {
  const cls =
    "inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium transition-colors " +
    (variant === "primary"
      ? "bg-fg text-bg hover:bg-fg/85"
      : "border border-line-strong text-fg hover:border-fg-3 hover:bg-bg-2");
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
