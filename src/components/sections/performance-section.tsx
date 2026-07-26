"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import profileImage from "@/assets/profile-cutaway.jpg";
import thermalGood from "@/assets/thermal-good.jpg";
import thermalPoor from "@/assets/thermal-poor.jpg";
import { hotspots } from "@/data/benefits";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { EASE_BRAND } from "@/lib/animation-variants";
import { cn } from "@/lib/utils";

export function PerformanceSection() {
  const [activeId, setActiveId] = useState(hotspots[0].id);
  const active = hotspots.find((spot) => spot.id === activeId) ?? hotspots[0];

  return (
    <section id="performance" aria-labelledby="performance-heading" className="bg-background">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Performance"
          headingId="performance-heading"
          title={
            <span className="block max-w-[22ch]">
              High performance, hidden inside every profile.
            </span>
          }
          copy="Explore a profile section to see which elements do the quiet work of insulation, sealing and stability."
        />

        <div className="mt-12 grid gap-8 sm:mt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <Reveal className="relative overflow-hidden rounded-3xl bg-surface">
            <div className="relative aspect-[7/5]">
              <img
                src={profileImage.src}
                alt="Cutaway of a white uPVC window profile showing insulation chambers, reinforcement, gaskets and glazing edge"
                width={1400}
                height={1100}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="size-full object-cover"
              />
              {/* Hotspots are decorative on small screens; the accordion below is the mobile path. */}
              <div className="pointer-events-none absolute inset-0 hidden lg:block">
                {hotspots.map((spot) => {
                  const selected = spot.id === activeId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      aria-pressed={selected}
                      className={cn(
                        spot.spotClass,
                        "pointer-events-auto absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-all duration-300",
                        selected
                          ? "scale-110 border-primary bg-primary text-primary-foreground shadow-lift"
                          : "border-border bg-background/90 text-foreground hover:border-primary hover:text-primary",
                      )}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                      <span className="sr-only">{spot.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            {/* Desktop: explanation panel driven by the hotspots. */}
            <div className="hidden min-h-40 lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE_BRAND }}
                  className="rounded-3xl bg-surface p-8"
                >
                  <span className="type-eyebrow text-primary">Profile detail</span>
                  <h3 className="mt-4 text-2xl leading-snug">{active.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{active.copy}</p>
                </motion.div>
              </AnimatePresence>
              <ul className="mt-4 flex flex-wrap gap-2">
                {hotspots.map((spot) => (
                  <li key={spot.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      className={cn(
                        "min-h-11 rounded-full px-4 text-[0.85rem] font-medium transition-colors",
                        spot.id === activeId
                          ? "bg-foreground text-background"
                          : "border border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {spot.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile and tablet: accordion. */}
            <ul className="divide-y divide-border border-y border-border lg:hidden">
              {hotspots.map((spot) => {
                const expanded = spot.id === activeId;
                return (
                  <li key={spot.id}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setActiveId(expanded ? "" : spot.id)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left"
                    >
                      <span className="text-[1.05rem] font-medium">{spot.title}</span>
                      <Plus
                        className={cn(
                          "size-4 shrink-0 text-primary transition-transform duration-300",
                          expanded && "rotate-45",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE_BRAND }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                            {spot.copy}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid gap-8 rounded-3xl bg-surface p-7 sm:mt-20 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
          <Reveal className="flex flex-col gap-5">
            <span className="type-eyebrow text-muted-foreground">Thermal behaviour</span>
            <p className="measure leading-relaxed text-foreground">
              Windows may occupy only part of a building envelope, but poor-performing frames can
              contribute disproportionately to energy loss. Carefully engineered profile chambers,
              seals and compatible glazing help improve insulation and indoor comfort.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                src: thermalPoor.src,
                alt: "Thermal image of an ageing window showing warm colours around the frame, indicating heat loss",
                caption: "Ageing frame — visible heat loss",
              },
              {
                src: thermalGood.src,
                alt: "Thermal image of a modern insulated window showing cool, even colours across the frame",
                caption: "Insulated system — more even surface",
              },
            ].map((item) => (
              <figure key={item.caption} className="flex flex-col gap-3">
                <div className="aspect-[9/7] overflow-hidden rounded-2xl bg-background">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={900}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </div>
                <figcaption className="text-[0.8rem] leading-snug text-muted-foreground">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
