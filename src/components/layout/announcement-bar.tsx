import { ArrowRight } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 border-b border-border bg-background">
      <div className="page-shell flex min-h-10 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[0.8125rem]">
        <p className="flex min-w-0 items-center gap-2 text-foreground">
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
          <span className="truncate sm:whitespace-normal">
            Designed for Indian climates. Engineered for higher living standards.
          </span>
        </p>
        <a
          href="#product-range"
          className="group inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          Explore our window systems
          <ArrowRight
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}
