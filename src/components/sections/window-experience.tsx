"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { windowExperiences } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { Cta } from "@/components/ui/cta";
import { tabPanel } from "@/lib/animation-variants";
import { cn } from "@/lib/utils";

export function WindowExperience() {
  const [activeId, setActiveId] = useState(windowExperiences[0].id);
  const active = windowExperiences.find((item) => item.id === activeId) ?? windowExperiences[0];

  return (
    <section id="window-experience" aria-labelledby="experience-heading" className="bg-surface">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Configurations"
          headingId="experience-heading"
          title={
            <span className="max-w-[20ch] block">See how the right window transforms a room.</span>
          }
          copy="Switch between the three most requested casement configurations to compare sightlines, openings and everyday use."
        />

        <div className="mt-12 flex flex-col gap-8 sm:mt-16 lg:grid lg:grid-cols-[1.6fr_1fr] lg:items-start lg:gap-14">
          <div className="relative order-1 aspect-[7/5] overflow-hidden rounded-3xl bg-background shadow-soft">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.alt}
                width={1400}
                height={1000}
                loading="lazy"
                decoding="async"
                variants={tabPanel}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
          </div>

          <div className="order-2 flex flex-col gap-8">
            <div role="tablist" aria-label="Window configurations" className="flex flex-wrap gap-2">
              {windowExperiences.map((item) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    id={`tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${item.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveId(item.id)}
                    onKeyDown={(event) => {
                      const index = windowExperiences.findIndex((entry) => entry.id === activeId);
                      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                        event.preventDefault();
                        const next =
                          event.key === "ArrowRight"
                            ? (index + 1) % windowExperiences.length
                            : (index - 1 + windowExperiences.length) % windowExperiences.length;
                        const target = windowExperiences[next];
                        setActiveId(target.id);
                        document.getElementById(`tab-${target.id}`)?.focus();
                      }
                    }}
                    className={cn(
                      "min-h-11 rounded-full px-5 text-[0.9rem] font-medium transition-colors duration-300",
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              className="min-h-[16rem]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  variants={tabPanel}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex flex-col gap-6"
                >
                  <h3 className="text-2xl leading-snug sm:text-3xl">{active.label}</h3>
                  <p className="measure leading-relaxed text-muted-foreground">{active.copy}</p>
                  <dl className="flex flex-col divide-y divide-border border-y border-border">
                    {active.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-6 py-3"
                      >
                        <dt className="type-eyebrow text-subtle-foreground">{spec.label}</dt>
                        <dd className="text-right text-[0.95rem] font-medium text-foreground">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>

            <Cta asChild variant="outline" className="self-start">
              <a href="#customisation">
                View configurations
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
