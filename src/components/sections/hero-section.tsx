"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import heroImage from "@/assets/aluplast-interior-wide.jpg";
import { Cta } from "@/components/ui/cta";
import { HERO_SPECS } from "@/lib/constants";
import { EASE_BRAND } from "@/lib/animation-variants";

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative -mt-18 flex min-h-[max(38rem,88svh)] items-end overflow-hidden pt-18"
    >
      <div className="absolute inset-0">
        <motion.img
          src={heroImage.src}
          alt="Bright modern living room with large white uPVC windows opening onto a balcony and treetops"
          width={2560}
          height={1273}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="size-full object-cover"
          initial={reduced ? undefined : { scale: 1.04 }}
          animate={reduced ? undefined : { scale: 1 }}
          transition={{ duration: 2.4, ease: EASE_BRAND }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.2_0_0/0.55)_0%,oklch(0.2_0_0/0.12)_38%,oklch(0.2_0_0/0.72)_100%)]"
        />
      </div>

      <div className="page-shell relative w-full pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <motion.div
            initial={reduced ? undefined : "hidden"}
            animate={reduced ? undefined : "visible"}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
            }}
            className="flex flex-col gap-7"
          >
            <motion.span variants={heroItem} className="type-eyebrow text-white/75">
              uPVC Casement Windows
            </motion.span>
            <motion.h1
              variants={heroItem}
              id="hero-heading"
              className="type-hero max-w-[18ch] text-white"
            >
              Windows designed for a higher standard of living.
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="max-w-[46ch] text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Bring more daylight, comfort, security and energy efficiency into every room with
              precision-engineered Veer Windows casement window systems.
            </motion.p>
            <motion.div variants={heroItem} className="flex flex-wrap items-center gap-3">
              <Cta asChild size="lg">
                <a href="#product-range">
                  Explore the range
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </Cta>
              <Cta asChild variant="onDark" size="lg">
                <a href="#consultation">Book a consultation</a>
              </Cta>
            </motion.div>
          </motion.div>

          <motion.aside
            aria-label="Key specifications"
            initial={reduced ? undefined : { opacity: 0, y: 28 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_BRAND, delay: 0.85 }}
            className="rounded-3xl border border-white/15 bg-background/95 p-7 shadow-panel backdrop-blur-sm sm:p-8 lg:mb-2"
          >
            <span className="type-eyebrow text-muted-foreground">System highlights</span>
            <ul className="mt-6 flex flex-col gap-4">
              {HERO_SPECS.map((spec) => (
                <li key={spec} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" aria-hidden="true" strokeWidth={3} />
                  </span>
                  <span className="text-[0.95rem] leading-snug text-foreground">{spec}</span>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>

        <div className="mt-12 flex items-center gap-3 text-white/70">
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          <span className="type-eyebrow">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}

const heroItem = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_BRAND } },
};
