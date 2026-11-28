"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname();
  // The menu is "open for" a specific route, so navigating anywhere closes it
  // without a state-syncing effect.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (v: boolean) => setOpenFor(v ? pathname : null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFor(null);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkCls = (active: boolean) =>
    `rounded-md px-3 py-2 text-sm transition-colors ${
      active ? "text-fg" : "text-fg-2 hover:text-fg"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="container-page flex h-14 items-center justify-between">
        <Link href="/" className="text-[15px] font-semibold tracking-tight text-fg" aria-label="Moni Kumari — home">
          Moni Kumari
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link key={item.href} href={item.href} className={linkCls(active)} aria-current={active ? "page" : undefined}>
                {item.label}
                {active && <span className="ml-1.5 inline-block size-1 translate-y-[-2px] rounded-full bg-accent" aria-hidden />}
              </Link>
            );
          })}
          <a href={profile.links.github} className={linkCls(false)} target="_blank" rel="noopener noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex h-8 items-center rounded-md border border-line-strong px-3 text-sm text-fg transition-colors hover:border-fg-3 hover:bg-bg-2"
          >
            Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
          <div className="ml-1">
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-9 items-center rounded-md px-3 text-sm text-fg-2 hover:bg-bg-2 hover:text-fg"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Primary"
        hidden={!open}
        className="border-t border-line md:hidden"
      >
        <ul className="container-page flex flex-col py-2">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-12 items-center text-base ${active ? "text-fg" : "text-fg-2"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center text-base text-fg-2">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center text-base text-fg">
              Résumé (PDF)<span className="sr-only"> opens in a new tab</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
