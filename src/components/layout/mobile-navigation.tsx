"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { mainNavigation } from "@/lib/navigation";
import { COMPANY } from "@/lib/constants";
import { Cta } from "@/components/ui/cta";
import { cn } from "@/lib/utils";
import { drawerPanel, EASE_BRAND } from "@/lib/animation-variants";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/aluplast/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "YouTube", href: "https://www.youtube.com/" },
];

export function MobileNavigation({ solid }: { solid: boolean }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={cn(
          "grid size-11 place-items-center rounded-full transition-colors xl:hidden",
          solid ? "text-foreground hover:bg-surface" : "text-white hover:bg-white/12",
        )}
      >
        <Menu className="size-5.5" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            variants={drawerPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[70] flex flex-col bg-background xl:hidden"
          >
            <div className="page-shell flex min-h-18 items-center justify-between py-3">
              <img src="/veer-windows-logo.png" alt="Veer Windows" className="h-10 w-auto" />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-surface"
              >
                <X className="size-5.5" aria-hidden="true" />
              </button>
            </div>

            <div className="page-shell flex-1 overflow-y-auto pb-10">
              <nav aria-label="Mobile">
                <ul className="divide-y divide-border border-y border-border">
                  {mainNavigation.map((item, index) => {
                    const hasChildren = Boolean(item.children?.length);
                    const isExpanded = expanded === item.label;
                    return (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: EASE_BRAND, delay: 0.05 + index * 0.04 }}
                      >
                        {hasChildren ? (
                          <>
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => setExpanded(isExpanded ? null : item.label)}
                              className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-lg font-medium"
                            >
                              {item.label}
                              <ChevronDown
                                className={cn(
                                  "size-4 shrink-0 text-muted-foreground transition-transform duration-300",
                                  isExpanded && "rotate-180",
                                )}
                                aria-hidden="true"
                              />
                            </button>
                            <AnimatePresence initial={false}>
                              {isExpanded ? (
                                <motion.ul
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.32, ease: EASE_BRAND }}
                                  className="overflow-hidden pb-3"
                                >
                                  {item.children?.map((child) => (
                                    <li key={child.label}>
                                      <a
                                        href={child.href}
                                        onClick={() => setOpen(false)}
                                        className="flex min-h-11 items-center text-[0.95rem] text-muted-foreground transition-colors hover:text-primary"
                                      >
                                        {child.label}
                                      </a>
                                    </li>
                                  ))}
                                </motion.ul>
                              ) : null}
                            </AnimatePresence>
                          </>
                        ) : (
                          <a
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="flex min-h-14 items-center py-3 text-lg font-medium"
                          >
                            {item.label}
                          </a>
                        )}
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8 flex flex-col gap-4">
                <Cta asChild size="lg" className="w-full">
                  <a href="#consultation" onClick={() => setOpen(false)}>
                    Get a Quote
                  </a>
                </Cta>

                <div className="flex flex-col gap-2 text-[0.95rem]">
                  <a
                    href={COMPANY.tollFreeHref}
                    className="flex min-h-11 items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden="true" />
                    {COMPANY.tollFree}
                  </a>
                  <a
                    href={COMPANY.emailHref}
                    className="flex min-h-11 items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    {COMPANY.email}
                  </a>
                </div>

                <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="type-eyebrow flex min-h-11 items-center text-subtle-foreground transition-colors hover:text-primary"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
