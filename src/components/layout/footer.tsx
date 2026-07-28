"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { footerColumns } from "@/lib/navigation";
import { COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";

const legalLinks = [
  { label: "Imprint", href: "#footer-support" },
  { label: "General Terms", href: "#footer-support" },
  { label: "Data Protection", href: "#footer-support" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/aluplast/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <footer className="bg-charcoal text-charcoal-foreground">
      <div className="page-shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-8">
            <div>
              <img src="/veer-windows-logo.png" alt="Veer Windows" className="h-8 w-auto" />
              <p className="measure-tight mt-4 text-[0.95rem] leading-relaxed text-charcoal-muted">
                uPVC window and door systems engineered in Germany, manufactured in India for local
                climates, architecture and construction practice.
              </p>
            </div>

            <div>
              <h2 className="max-w-sm text-xl leading-snug">
                Architecture, products and ideas delivered occasionally.
              </h2>
              <form
                className="mt-5 flex max-w-md flex-col gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email.trim())) {
                    setError("Enter a valid email address.");
                    return;
                  }
                  setError(null);
                  setSubscribed(true);
                }}
                noValidate
              >
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for the Veer Windows newsletter
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={error ? "newsletter-error" : undefined}
                    placeholder="you@example.com"
                    className="min-h-12 w-full rounded-full border border-charcoal-muted/30 bg-transparent px-5 text-[0.95rem] text-charcoal-foreground outline-none placeholder:text-charcoal-muted/70 focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-[0.95rem] font-medium text-primary-foreground transition-colors hover:bg-primary-deep"
                  >
                    Subscribe
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
                <p aria-live="polite" className="min-h-5 text-[0.8rem]">
                  {error ? (
                    <span id="newsletter-error" className="text-primary">
                      {error}
                    </span>
                  ) : subscribed ? (
                    <span className="inline-flex items-center gap-1.5 text-charcoal-muted">
                      <Check className="size-3.5" aria-hidden="true" /> Thank you — we will be in
                      touch occasionally.
                    </span>
                  ) : null}
                </p>
              </form>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <nav key={column.id} id={column.id} aria-label={column.title}>
                <h2 className="type-eyebrow text-charcoal-muted">{column.title}</h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[0.925rem] text-charcoal-foreground/85 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-charcoal-muted/20">
        <div className="page-shell flex flex-col gap-5 py-6 text-[0.8125rem] text-charcoal-muted lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("transition-colors hover:text-primary")}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
