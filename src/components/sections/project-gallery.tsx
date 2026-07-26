import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const spanClasses: Record<string, string> = {
  wide: "lg:col-span-2 aspect-[16/10]",
  tall: "aspect-[4/5]",
  regular: "aspect-[4/3]",
};

export function ProjectGallery() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-surface">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Inspiration"
          headingId="projects-heading"
          title="Designed for real spaces."
          copy="Residential and commercial installations where casement systems shape daylight, comfort and facade rhythm."
        />

        <RevealGroup as="ul" className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-3" stagger={0.08}>
          {projects.map((project) => (
            <RevealItem
              as="li"
              key={project.id}
              className={cn("group relative", project.span === "wide" && "lg:col-span-2")}
            >
              <a
                href="#consultation"
                className="block h-full overflow-hidden rounded-3xl bg-background focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4"
              >
                <div className={cn("relative overflow-hidden", spanClasses[project.span])}>
                  <img
                    src={project.image}
                    alt={project.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="size-full object-cover transition-transform duration-[900ms] ease-[var(--ease-brand)] group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,oklch(0.2_0_0/0.78)_100%)] opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <div className="min-w-0">
                      <h3 className="text-lg leading-snug text-white sm:text-xl">{project.type}</h3>
                      <p className="mt-1 text-[0.85rem] text-white/75">
                        {project.location} · {project.system}
                      </p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-white opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                      <span className="sr-only">View project</span>
                    </span>
                  </div>
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
