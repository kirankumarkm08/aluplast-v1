"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const ctaVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-[background-color,color,box-shadow,transform] duration-300 disabled:pointer-events-none disabled:opacity-55 min-h-11",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-soft hover:bg-primary-deep",
        outline:
          "border border-border bg-background text-foreground hover:border-foreground/30 hover:bg-surface",
        ghost: "text-foreground hover:text-primary",
        light: "bg-background text-foreground shadow-soft hover:bg-surface",
        onDark:
          "border border-charcoal-muted/35 text-charcoal-foreground hover:border-charcoal-foreground/70",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-[0.95rem]",
        lg: "px-7 py-4 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type CtaProps = ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof ctaVariants> & { asChild?: boolean };

export function Cta({ className, variant, size, asChild = false, ...props }: CtaProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(ctaVariants({ variant, size }), className)} {...props} />;
}

export { ctaVariants };
