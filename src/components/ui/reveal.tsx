"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ComponentType, ElementType, ReactNode } from "react";
import { fadeUp, staggerParent, viewportOnce } from "@/lib/animation-variants";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  variants?: Variants;
}

/** Single element reveal on scroll. Content is always present in the DOM. */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  variants = fadeUp,
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  if (reduced) {
    const Tag = as as ComponentType<{ className?: string; children: ReactNode }>;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  stagger?: number;
}

/** Parent that staggers `RevealItem` children. */
export function RevealGroup({ children, className, as = "div", stagger = 0.09 }: RevealGroupProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  if (reduced) {
    const Tag = as as ComponentType<{ className?: string; children: ReactNode }>;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerParent(stagger)}
    >
      {children}
    </MotionTag>
  );
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  variants?: Variants;
}

export function RevealItem({
  children,
  className,
  as = "div",
  variants = fadeUp,
}: RevealItemProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  if (reduced) {
    const Tag = as as ComponentType<{ className?: string; children: ReactNode }>;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag className={cn(className)} variants={variants}>
      {children}
    </MotionTag>
  );
}
