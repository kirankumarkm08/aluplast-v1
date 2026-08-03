"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { StaticImageData } from "next/image";
import siteVisitImage from "@/assets/project-villa.jpg";
import designImage from "@/assets/profile-cutaway.jpg";
import fabricationImage from "@/assets/product-ideal-4000.jpg";
import installationImage from "@/assets/project-commercial.jpg";
import { EASE_BRAND, viewportOnce } from "@/lib/animation-variants";

interface ProcessStep {
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Site Visit",
    description:
      "We offer a complimentary site visit at your convenience to assess your space and understand your requirements.",
    image: siteVisitImage,
    imageAlt: "Veer Windows specialists reviewing a residential project site",
  },
  {
    title: "Measure and Design",
    description:
      "We take precise on-site measurements and provide custom design recommendations tailored to your architectural vision.",
    image: designImage,
    imageAlt: "Detailed window profile used during the design process",
  },
  {
    title: "Fabricate",
    description:
      "Your windows and doors are manufactured using advanced fabrication techniques to ensure a perfect fit and finish.",
    image: fabricationImage,
    imageAlt: "Precision-engineered window system ready for fabrication",
  },
  {
    title: "Execute and Install",
    description:
      "Our professional installation team ensures a seamless setup, backed by attentive after-sales service for peace of mind.",
    image: installationImage,
    imageAlt: "Completed modern window installation on a commercial building",
  },
];

export function ProcessSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 45%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.35 });

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="overflow-hidden bg-background"
    >
      <div className="page-shell py-20 sm:py-24 lg:py-32 xl:py-36">
        <motion.h2
          id="process-heading"
          initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65, ease: EASE_BRAND }}
          className="text-4xl tracking-[-0.045em] text-foreground sm:text-5xl"
        >
          Our Process
        </motion.h2>

        <div className="relative mt-14 sm:mt-18 lg:mt-24">
          <div
            aria-hidden="true"
            className="absolute top-5 right-0 left-0 hidden h-px bg-border lg:block"
          >
            <motion.span
              style={reducedMotion ? { scaleX: 1 } : { scaleX: progress }}
              className="block h-full origin-left bg-primary"
            />
          </div>

          <motion.ol
            initial={reducedMotion ? undefined : "hidden"}
            whileInView={reducedMotion ? undefined : "visible"}
            viewport={viewportOnce}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
            }}
            className="grid gap-x-8 gap-y-16 sm:grid-cols-2 sm:gap-y-20 lg:grid-cols-4 lg:gap-0"
          >
            {PROCESS_STEPS.map((step, index) => (
              <ProcessCard
                key={step.title}
                step={step}
                index={index}
                reducedMotion={Boolean(reducedMotion)}
              />
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}

function ProcessCard({
  step,
  index,
  reducedMotion,
}: {
  step: ProcessStep;
  index: number;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <motion.li
      ref={cardRef}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: EASE_BRAND },
        },
      }}
      className="group flex min-w-0 flex-col lg:border-l lg:border-border lg:first:border-l-0"
    >
      <div className="flex flex-col pb-9 sm:min-h-72 sm:pb-10 lg:min-h-80 lg:px-8 lg:pb-12 lg:first:pl-0 lg:last:pr-0 xl:px-10">
        <motion.span
          variants={{
            hidden: { scale: 0.5, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: { duration: 0.55, ease: EASE_BRAND },
            },
          }}
          className="relative z-10 grid size-10 place-items-center rounded-full border border-primary bg-background text-xs font-semibold tracking-[0.08em] text-primary shadow-[0_0_0_7px_var(--color-background)]"
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
        <h3 className="mt-7 text-xl tracking-[-0.025em] text-foreground sm:text-2xl">
          {step.title}
        </h3>
        <p className="mt-4 max-w-[31ch] text-base leading-7 text-muted-foreground sm:mt-5">
          {step.description}
        </p>
      </div>

      <div className="relative aspect-[1.04/1] overflow-hidden bg-surface">
        <motion.img
          src={step.image.src}
          alt={step.imageAlt}
          width={step.image.width}
          height={step.image.height}
          loading="lazy"
          style={reducedMotion ? undefined : { y: imageY }}
          initial={reducedMotion ? undefined : { scale: 1.13 }}
          whileInView={reducedMotion ? undefined : { scale: 1.04 }}
          viewport={viewportOnce}
          transition={{ duration: 1.2, delay: index * 0.08, ease: EASE_BRAND }}
          className="h-[110%] w-full object-cover transition-[filter] duration-700 group-hover:brightness-105"
        />
        <motion.span
          aria-hidden="true"
          initial={reducedMotion ? undefined : { scaleX: 1 }}
          whileInView={reducedMotion ? undefined : { scaleX: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.95, delay: 0.14 + index * 0.1, ease: EASE_BRAND }}
          className="absolute inset-0 origin-right bg-background"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>
    </motion.li>
  );
}
