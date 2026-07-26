import { Check } from "lucide-react";
import choiceImage from "@/assets/exp-casement-window.jpg";
import { choicePoints } from "@/data/benefits";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePanel } from "@/components/ui/image-panel";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

export function ChoiceSection() {
  return (
    <section id="choice" aria-labelledby="choice-heading" className="bg-background">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Why casement"
              headingId="choice-heading"
              title="Always the right choice."
              copy="From a single replacement window to an entire facade, the casement principle keeps performing."
            />

            <RevealGroup as="ul" className="mt-10 flex flex-col" stagger={0.07}>
              {choicePoints.map((point) => (
                <RevealItem
                  as="li"
                  key={point}
                  className="group flex items-start gap-4 border-t border-border py-4 transition-colors last:border-b hover:bg-surface"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Check className="size-3.5" aria-hidden="true" strokeWidth={2.5} />
                  </span>
                  <span className="text-[1.05rem] leading-snug text-foreground">{point}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="lg:pt-24">
            <ImagePanel
              src={choiceImage.src}
              alt="White uPVC casement window and door assembly in a bright modern living room"
              width={1400}
              height={1000}
              ratio="aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
