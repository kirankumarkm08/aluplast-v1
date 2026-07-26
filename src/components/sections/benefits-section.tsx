import { benefits } from "@/data/benefits";
import { IconCard } from "@/components/ui/icon-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

export function BenefitsSection() {
  return (
    <section id="benefits" aria-labelledby="benefits-heading" className="bg-background">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Added values"
          headingId="benefits-heading"
          title="Built around the way you live."
          copy="Six engineering priorities that decide how a window feels on the first day and on the thousandth."
        />

        <RevealGroup as="ul" className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <RevealItem as="li" key={benefit.id} className="h-full">
              <IconCard
                icon={benefit.icon}
                index={benefit.index}
                title={benefit.title}
                copy={benefit.copy}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
