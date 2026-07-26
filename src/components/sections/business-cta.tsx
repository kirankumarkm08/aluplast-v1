import { ArrowRight } from "lucide-react";
import { Cta } from "@/components/ui/cta";
import { Reveal } from "@/components/ui/reveal";

export function BusinessCta() {
  return (
    <section
      id="business"
      aria-labelledby="business-heading"
      className="relative overflow-hidden bg-charcoal"
    >
      <div aria-hidden="true" className="architectural-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/12 blur-3xl"
      />

      <div className="page-shell relative py-20 sm:py-28 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20">
          <Reveal className="flex flex-col gap-6">
            <span className="type-eyebrow flex items-center gap-3 text-charcoal-muted">
              <span aria-hidden="true" className="h-px w-8 bg-primary" />
              Business clients
            </span>
            <h2
              id="business-heading"
              className="type-section max-w-[22ch] text-charcoal-foreground"
            >
              Planning a residential or commercial project?
            </h2>
            <p className="measure leading-relaxed text-charcoal-muted">
              Speak with our technical team about profile selection, design requirements,
              fabrication support and project-specific window solutions.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-wrap gap-3 lg:justify-end">
            <Cta asChild size="lg">
              <a href="#consultation">
                Talk to our project team
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </Cta>
            <Cta asChild variant="onDark" size="lg">
              <a href="#consultation">Become a business partner</a>
            </Cta>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-charcoal-muted/20 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Architects", copy: "System data, sections and specification support." },
            { title: "Fabricators", copy: "Profile supply, tooling guidance and training." },
            { title: "Dealers", copy: "Showroom material and territory partnership." },
            { title: "Builders", copy: "Project quantities, schedules and site support." },
          ].map((item) => (
            <li key={item.title} className="bg-charcoal p-7">
              <h3 className="text-lg text-charcoal-foreground">{item.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-charcoal-muted">{item.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
