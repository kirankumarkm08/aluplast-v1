import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { Reveal } from "@/components/ui/reveal";

export function ContactStrip() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-background">
      <div className="page-shell pb-20 sm:pb-28">
        <Reveal className="grid gap-8 rounded-3xl bg-surface p-7 sm:p-10 lg:grid-cols-3 lg:gap-12">
          <h2 id="contact-heading" className="sr-only">
            Contact aluplast India
          </h2>

          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-background text-primary">
              <MapPin className="size-5" aria-hidden="true" strokeWidth={1.6} />
            </span>
            <div>
              <span className="type-eyebrow text-subtle-foreground">Head office</span>
              <address className="mt-2 text-[0.95rem] leading-relaxed text-foreground not-italic">
                <span className="block font-medium">{COMPANY.name}</span>
                {COMPANY.addressLines.map((line) => (
                  <span key={line} className="block text-muted-foreground">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-background text-primary">
              <Phone className="size-5" aria-hidden="true" strokeWidth={1.6} />
            </span>
            <div>
              <span className="type-eyebrow text-subtle-foreground">Toll-free</span>
              <p className="mt-2">
                <a
                  href={COMPANY.tollFreeHref}
                  className="font-display text-2xl font-bold tracking-tight text-foreground transition-colors hover:text-primary"
                >
                  {COMPANY.tollFree}
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-background text-primary">
              <Mail className="size-5" aria-hidden="true" strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <span className="type-eyebrow text-subtle-foreground">Email</span>
              <p className="mt-2 min-w-0">
                <a
                  href={COMPANY.emailHref}
                  className="block truncate text-[1.05rem] font-medium text-foreground transition-colors hover:text-primary"
                >
                  {COMPANY.email}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
