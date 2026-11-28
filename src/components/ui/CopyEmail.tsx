"use client";

import { useState } from "react";
import { Check, Copy } from "./icons";

/** Email as a real mailto link, plus a copy button for people without a mail client set up. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (insecure context, permissions); the mailto link still works.
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      <a href={`mailto:${email}`} className="link-underline font-mono text-sm sm:text-base">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex size-8 items-center justify-center rounded-md text-fg-3 transition-colors hover:bg-bg-2 hover:text-fg"
        aria-label={copied ? "Email address copied" : "Copy email address"}
      >
        {copied ? <Check /> : <Copy />}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </span>
  );
}
