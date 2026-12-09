"use client";

import { useState } from "react";
import { Icon } from "../icons";

/** Copies a value (e.g. an account number) to the clipboard and confirms it. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value.replace(/\s/g, ""));
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard blocked: the value is still visible to copy by hand */
        }
      }}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3 text-xs font-bold text-gold-700 transition-colors hover:border-gold-400 hover:bg-gold-100"
    >
      <Icon name={copied ? "check" : "copy"} className="size-4" />
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> {label}</span>
    </button>
  );
}
