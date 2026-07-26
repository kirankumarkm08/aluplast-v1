"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronUp } from "lucide-react";
import { activeLocaleId, locales } from "@/lib/locales";
import { cn } from "@/lib/utils";
import { EASE_BRAND } from "@/lib/animation-variants";

export function LocaleSwitcher({ solid = true }: { solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const current = locales.find((locale) => locale.id === activeLocaleId) ?? locales[0];

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node))
        setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
      <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Change region — current region ${current.country}`}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex min-h-11 items-center gap-1.5 rounded-full px-2.5 transition-colors",
          solid ? "text-foreground hover:bg-surface" : "text-white hover:bg-white/12",
        )}
      >
        <span className="text-lg leading-none" aria-hidden="true">
          {current.flag}
        </span>
        <ChevronUp
          className={cn(
            "size-3.5 transition-transform duration-300",
            open ? "rotate-0" : "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.ul
            role="listbox"
            aria-label="Select region"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.26, ease: EASE_BRAND }}
            className="absolute top-full right-0 z-50 mt-2 max-h-[70vh] w-72 overflow-y-auto rounded-3xl border border-border bg-background p-2 shadow-lift"
          >
            {locales.map((locale) => {
              const isCurrent = locale.id === activeLocaleId;
              return (
                <li key={locale.id} role="option" aria-selected={isCurrent}>
                  <a
                    href={locale.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[0.9rem] transition-colors hover:bg-surface",
                      isCurrent ? "text-primary" : "text-foreground",
                    )}
                  >
                    <span className="text-base leading-none" aria-hidden="true">
                      {locale.flag}
                    </span>
                    <span className={cn("truncate", isCurrent && "font-semibold")}>
                      {locale.country}
                      {locale.language ? (
                        <span className="text-muted-foreground"> | {locale.language}</span>
                      ) : null}
                    </span>
                  </a>
                </li>
              );
            })}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
