"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "../icons";

export type PrayerRow = { name: string; time: string };

/** "Namaz Timings" button in the top bar; opens today's prayer times. */
export function PrayerTimesPopover({ rows, dateLabel }: { rows: PrayerRow[]; dateLabel: string }) {
  const panelId = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  // Tied to the current path so it closes on navigation (routes stay mounted under <Activity>).
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((prev) => {
      const value = typeof next === "function" ? next(prev === pathname) : next;
      return value ? pathname : null;
    });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        button.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) setOpenOn(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-9 items-center gap-1 rounded-full px-2 font-semibold text-gold-200 underline-offset-4 hover:underline"
      >
        Namaz Timings
        <Icon name="chevronDown" className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-teal-100 bg-white p-4 text-teal-950 shadow-xl shadow-teal-950/20"
      >
        {rows.length ? (
          <>
            <p className="mb-3 text-xs font-semibold tracking-wide text-gold-700 uppercase">{dateLabel}</p>
            <dl className="divide-y divide-teal-50">
              {rows.map((r) => (
                <div key={r.name} className="flex items-center justify-between py-1.5 text-sm">
                  <dt className="text-muted">{r.name}</dt>
                  <dd className="font-semibold tabular-nums">{r.time}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className="text-sm text-muted">Prayer times are not available right now.</p>
        )}
      </div>
    </div>
  );
}
