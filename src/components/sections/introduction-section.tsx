import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { introStats } from "@/data/projects";

export function IntroductionSection() {
  return (
    <section id="introduction" aria-labelledby="introduction-heading" className="bg-background">
      <div className="page-shell py-20 sm:py-28 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <Reveal>
            <span className="type-eyebrow flex items-center gap-3 text-muted-foreground">
              <span aria-hidden="true" className="h-px w-8 bg-primary" />
              The idea
            </span>
            <h2 id="introduction-heading" className="type-section mt-6 max-w-[14ch]">
              More light. More comfort. More life.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-6 lg:pt-4">
            <p className="measure text-lg leading-relaxed text-foreground">
              Windows are the connection between your interior and the outside world. They protect
              your home while allowing daylight, ventilation and warmth to shape the atmosphere
              inside.
            </p>
            <p className="measure leading-relaxed text-muted-foreground">
              Aluplast window systems use narrow, precisely engineered profiles to maximise the
              glazed area and bring more natural light into your living space.
            </p>
          </Reveal>
        </div>

        <RevealGroup
          as="ul"
          className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-border sm:mt-20 sm:grid-cols-3"
        >
          {introStats.map((stat, index) => (
            <RevealItem as="li" key={stat.label} className="bg-background p-7 sm:p-9">
              <span className="font-display text-4xl font-extrabold text-primary sm:text-5xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg leading-snug">{stat.label}</h3>
              <p className="mt-2 text-[0.925rem] leading-relaxed text-muted-foreground">
                {stat.detail}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
