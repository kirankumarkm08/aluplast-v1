"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { maskReveal, viewportOnce } from "@/lib/animation-variants";

interface ImagePanelProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  /** Tailwind aspect utility, e.g. "aspect-[4/5]" */
  ratio?: string;
  sizes?: string;
}

/**
 * Image container with a fixed aspect ratio (no layout shift) and a
 * mask reveal when it enters the viewport.
 */
export function ImagePanel({
  src,
  alt,
  width,
  height,
  className,
  imageClassName,
  priority = false,
  ratio = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ImagePanelProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn("relative overflow-hidden rounded-3xl bg-surface", ratio, className)}
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={viewportOnce}
      variants={maskReveal}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("size-full object-cover", imageClassName)}
      />
    </motion.div>
  );
}
