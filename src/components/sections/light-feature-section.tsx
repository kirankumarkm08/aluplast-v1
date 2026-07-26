import lightImage from "@/assets/aluplast-hero-wide.jpg";
import { ImagePanel } from "@/components/ui/image-panel";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { lightMetrics } from "@/data/projects";

export function LightFeatureSection() {
  return (
    <section id="light" aria-labelledby="light-heading" className="bg-surface">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <ImagePanel
            src={lightImage.src}
            alt="Minimal white living room where a wide glazed opening fills the room with daylight"
            width={2560}
            height={1439}
            ratio="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          <span
            aria-hidden="true"
            className="absolute top-8 bottom-8 left-1/2 hidden w-px -translate-x-1/2 bg-primary/35 lg:block"
          />

          <div className="flex flex-col gap-8 lg:pl-8">
            <Reveal className="flex flex-col gap-6">
              <span className="type-eyebrow flex items-center gap-3 text-muted-foreground">
                <span aria-hidden="true" className="h-px w-8 bg-primary" />
                Light is life
              </span>
              <h2 id="light-heading" className="type-section max-w-[16ch]">
                Designed to let more daylight in.
              </h2>
              <p className="measure leading-relaxed text-muted-foreground">
                Natural light supports comfort, well-being and the feeling of openness inside a
                home. Aluplast systems use narrow profile geometries to increase the visible glass
                area without compromising structural performance.
              </p>
            </Reveal>

            <RevealGroup
              as="ul"
              className="flex flex-col divide-y divide-border border-y border-border"
            >
              {lightMetrics.map((metric, index) => (
                <RevealItem as="li" key={metric.label} className="flex items-start gap-5 py-5">
                  <span className="type-eyebrow pt-1 text-primary">{`0${index + 1}`}</span>
                  <div>
                    <h3 className="text-lg leading-snug">{metric.label}</h3>
                    <p className="mt-1.5 text-[0.925rem] leading-relaxed text-muted-foreground">
                      {metric.detail}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
