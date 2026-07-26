import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  headingId?: string;
  level?: "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  tone = "light",
  className,
  headingId,
  level = "h2",
}: SectionHeadingProps) {
  const Heading = level;
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "type-eyebrow inline-flex items-center gap-3",
            tone === "dark" ? "text-charcoal-muted" : "text-muted-foreground",
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-primary" />
          {eyebrow}
        </span>
      ) : null}
      <Heading
        id={headingId}
        className={cn(
          "type-section",
          tone === "dark" ? "text-charcoal-foreground" : "text-foreground",
        )}
      >
        {title}
      </Heading>
      {copy ? (
        <div
          className={cn(
            "measure text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-charcoal-muted" : "text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {copy}
        </div>
      ) : null}
    </Reveal>
  );
}
