import { ArrowRight, Download } from "lucide-react";
import { products } from "@/data/products";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpecificationBadge } from "@/components/ui/specification-badge";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

export function ProductRange() {
  return (
    <section id="product-range" aria-labelledby="product-range-heading" className="bg-background">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Product range"
          headingId="product-range-heading"
          title="Our IDEAL window range."
          copy="Two casement systems, one engineering philosophy: stable profiles, clean sightlines and long service life."
        />

        <RevealGroup as="ul" className="mt-14 grid gap-6 sm:mt-16 lg:grid-cols-2" stagger={0.12}>
          {products.map((product) => (
            <RevealItem as="li" key={product.id} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-surface transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative aspect-[5/4] overflow-hidden bg-background">
                  <img
                    src={product.image}
                    alt={product.alt}
                    width={1200}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="size-full object-contain p-8 transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <SpecificationBadge
                    tone="solid"
                    label={`${product.depth} depth`}
                    className="absolute top-5 left-5"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-6 p-7 sm:p-9">
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                      {product.name}
                    </h3>
                    <p className="type-eyebrow mt-2 text-primary">{product.tagline}</p>
                  </div>

                  <p className="leading-relaxed text-muted-foreground">{product.description}</p>

                  <ul className="mt-auto flex flex-col divide-y divide-border border-y border-border">
                    {product.features.map((feature) => (
                      <li key={feature} className="py-2.5 text-[0.925rem] text-foreground">
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      href="#consultation"
                      className="group/link inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-foreground transition-colors hover:text-primary"
                    >
                      View product details
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href="#consultation"
                      className="inline-flex min-h-11 items-center gap-2 text-[0.95rem] text-muted-foreground transition-colors hover:text-primary"
                    >
                      <Download className="size-4" aria-hidden="true" />
                      Download brochure
                    </a>
                  </div>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
