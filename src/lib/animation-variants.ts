import type { Variants, Transition } from "motion/react";

export const EASE_BRAND: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const softTransition: Transition = { duration: 0.6, ease: EASE_BRAND };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: softTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: EASE_BRAND } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: EASE_BRAND } },
};

export const staggerParent = (stagger = 0.09, delayChildren = 0.05): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

export const maskReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0.4 },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_BRAND },
  },
};

export const tabPanel: Variants = {
  hidden: { opacity: 0, scale: 1.02 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE_BRAND } },
  exit: { opacity: 0, scale: 0.99, transition: { duration: 0.3, ease: EASE_BRAND } },
};

export const drawerPanel: Variants = {
  hidden: { opacity: 0, y: "-2%" },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_BRAND } },
  exit: { opacity: 0, y: "-2%", transition: { duration: 0.25, ease: EASE_BRAND } },
};

export const viewportOnce = { once: true, amount: 0.25 } as const;
