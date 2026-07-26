import { cn } from "@/lib/utils";

interface SpecificationBadgeProps {
  label: string;
  tone?: "light" | "dark" | "solid";
  className?: string;
}

export function SpecificationBadge({ label, tone = "light", className }: SpecificationBadgeProps) {
  return (
    <span
      className={cn(
        "type-eyebrow inline-flex items-center rounded-full px-3 py-1.5",
        tone === "light" && "border border-border bg-background text-muted-foreground",
        tone === "dark" && "border border-charcoal-muted/30 text-charcoal-muted",
        tone === "solid" && "bg-primary text-primary-foreground",
        className,
      )}
    >
      {label}
    </span>
  );
}
