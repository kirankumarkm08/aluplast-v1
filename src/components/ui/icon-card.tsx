import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconCardProps {
  icon: LucideIcon;
  index: string;
  title: string;
  copy: string;
  className?: string;
}

export function IconCard({ icon: Icon, index, title, copy, className }: IconCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col gap-6 rounded-3xl bg-surface p-7 transition-[transform,box-shadow,background-color] duration-500 hover:-translate-y-1.5 hover:bg-background hover:shadow-lift sm:p-9",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-background text-primary transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-6" aria-hidden="true" strokeWidth={1.6} />
        </span>
        <span className="type-eyebrow text-subtle-foreground">{index}</span>
      </div>

      <div className="flex flex-col gap-3">
        <span
          aria-hidden="true"
          className="block h-px w-9 bg-primary transition-all duration-500 group-hover:w-16"
        />
        <h3 className="text-xl leading-snug sm:text-2xl">{title}</h3>
        <p className="text-[0.975rem] leading-relaxed text-muted-foreground">{copy}</p>
      </div>
    </article>
  );
}
