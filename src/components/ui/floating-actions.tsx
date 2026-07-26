"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { COMPANY } from "@/lib/constants";
import { EASE_BRAND } from "@/lib/animation-variants";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            aria-label="Back to top of page"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.35, ease: EASE_BRAND }}
            className="pointer-events-auto grid size-12 place-items-center rounded-full border border-border bg-background text-foreground shadow-soft transition-colors hover:border-foreground/25 hover:text-primary"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>

      <motion.a
        href={COMPANY.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with aluplast India on WhatsApp"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_BRAND, delay: 1.1 }}
        className="pointer-events-auto grid size-13 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition-transform duration-300 hover:-translate-y-1"
      >
        <MessageCircle className="size-6" aria-hidden="true" />
      </motion.a>
    </div>
  );
}
