"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/aluplast-interior-wide.jpg";
import { COMPANY } from "@/lib/constants";
import { EASE_BRAND } from "@/lib/animation-variants";

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative -mt-18 min-h-[42rem] overflow-hidden bg-black text-white sm:min-h-[46rem] lg:min-h-[calc(100svh-2.5rem)]"
    >
      <motion.img
        src={heroImage.src}
        alt="A contemporary living space framed by expansive Veer window systems"
        width={2560}
        height={1273}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        initial={reducedMotion ? undefined : { scale: 1.045 }}
        animate={reducedMotion ? undefined : { scale: 1 }}
        transition={{ duration: 2.2, ease: EASE_BRAND }}
        className="absolute inset-0 size-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,12,12,.6)_0%,rgba(0,12,12,.4)_50%,rgba(0,0,0,.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.28)_0%,transparent_35%,rgba(0,0,0,.66)_100%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-[21%] bg-black/90 lg:block"
      />

      <div className="page-shell relative z-10 flex min-h-[42rem] flex-col sm:min-h-[46rem] lg:min-h-[calc(100svh-2.5rem)]">
        <h1 id="hero-heading" className="sr-only">
          Veer Windows — trailblazing craftwork
        </h1>

        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 18 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_BRAND }}
          className="flex flex-1 items-center justify-center pb-24 lg:mr-[21%] lg:pb-16"
        >
          <img
            src="/veer-windows-logo.png"
            alt="Veer Windows"
            width={415}
            height={193}
            className="w-[min(76vw,49rem)] brightness-0 invert drop-shadow-[0_12px_32px_rgba(0,0,0,.35)]"
          />
        </motion.div>

        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: EASE_BRAND }}
          className="flex flex-col gap-7 pb-8 sm:pb-11 lg:mr-[2.5%] lg:flex-row lg:items-center lg:justify-between"
        >
          <p className="font-display text-[clamp(1.45rem,2.15vw,2.35rem)] font-normal tracking-[-0.035em] text-white">
            Trailblazing Craftwork Is Our Expertise
          </p>

          <a
            href={COMPANY.tollFreeHref}
            aria-label={`Call Veer Windows at ${COMPANY.tollFree}`}
            className="group inline-flex min-h-12 w-fit items-center gap-3 text-lg font-medium text-white transition-opacity hover:opacity-75 sm:text-xl lg:text-2xl"
          >
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.25}
              className="size-8 transition-transform duration-300 group-hover:translate-x-1 sm:size-9"
            />
            <span>Call Now {COMPANY.tollFree}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
