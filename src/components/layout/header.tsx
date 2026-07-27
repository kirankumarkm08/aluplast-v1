"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Search, X } from "lucide-react";
import { mainNavigation } from "@/lib/navigation";
import { Cta } from "@/components/ui/cta";
import { cn } from "@/lib/utils";
import { EASE_BRAND } from "@/lib/animation-variants";
import { MobileNavigation } from "./mobile-navigation";
import { LocaleSwitcher } from "./locale-switcher";

const SECTION_IDS = [
  "product-range",
  "benefits",
  "business",
  "contact",
  "consultation",
  "projects",
] as const;

function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const targets = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5] },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Header() {
  const scrolled = useScrolled();
  const active = useActiveSection();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const solid = scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        solid
          ? "border-b border-border bg-background/92 shadow-soft backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="page-shell flex min-h-18 items-center justify-between gap-6 py-3">
        <a href="#top" className="block h-10 shrink-0 sm:h-11 lg:h-12">
          <img src="/veer-windows-logo.png" alt="Veer Windows" className="h-full w-auto" />
        </a>

        <nav ref={navRef} aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNavigation.map((item) => {
              const isActive = active === item.href;
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openMenu === item.label;
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenMenu(item.label)}
                  onMouseLeave={() => hasChildren && setOpenMenu(null)}
                >
                  {hasChildren ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(isOpen ? null : item.label)}
                      className={cn(
                        "group relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors",
                        solid
                          ? "text-foreground hover:text-primary"
                          : "text-white/85 hover:text-white",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-300",
                          isOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                      <NavUnderline visible={isActive || isOpen} />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "group relative inline-flex items-center rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors",
                        solid
                          ? "text-foreground hover:text-primary"
                          : "text-white/85 hover:text-white",
                      )}
                    >
                      {item.label}
                      <NavUnderline visible={isActive} />
                    </a>
                  )}

                  <AnimatePresence>
                    {hasChildren && isOpen ? (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.28, ease: EASE_BRAND }}
                        className="absolute left-0 top-full w-80 pt-3"
                      >
                        <ul className="overflow-hidden rounded-3xl border border-border bg-background p-2 shadow-lift">
                          {item.children?.map((child) => (
                            <li key={child.label}>
                              <a
                                href={child.href}
                                onClick={() => setOpenMenu(null)}
                                className="block rounded-2xl px-4 py-3 transition-colors hover:bg-surface"
                              >
                                <span className="block text-[0.95rem] font-medium text-foreground">
                                  {child.label}
                                </span>
                                {child.description ? (
                                  <span className="mt-0.5 block text-[0.8rem] text-muted-foreground">
                                    {child.description}
                                  </span>
                                ) : null}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
            className={cn(
              "grid size-11 place-items-center rounded-full transition-colors",
              solid ? "text-foreground hover:bg-surface" : "text-white hover:bg-white/12",
            )}
          >
            {searchOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Search className="size-5" aria-hidden="true" />
            )}
          </button>

          {/* <LocaleSwitcher solid={solid} /> */}

          <a
            href="#contact"
            className={cn(
              "hidden min-h-11 items-center px-2 text-[0.9rem] font-medium transition-colors lg:inline-flex",
              solid ? "text-foreground hover:text-primary" : "text-white/85 hover:text-white",
            )}
          >
            Find a Dealer
          </a>

          <Cta asChild size="sm" className="hidden sm:inline-flex">
            <a href="#consultation">Get a Quote</a>
          </Cta>

          <MobileNavigation solid={solid} />
        </div>
      </div>

      <AnimatePresence>
        {searchOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: EASE_BRAND }}
            className="overflow-hidden border-t border-border bg-background"
          >
            <form
              className="page-shell flex items-center gap-3 py-4"
              onSubmit={(event) => event.preventDefault()}
              role="search"
            >
              <label htmlFor="site-search" className="sr-only">
                Search aluplast India
              </label>
              <input
                id="site-search"
                type="search"
                placeholder="Search window systems, finishes, documents"
                className="min-h-11 w-full rounded-full border border-border bg-surface px-5 text-[0.95rem] text-foreground outline-none placeholder:text-subtle-foreground focus:border-primary"
              />
              <Cta type="submit" size="sm">
                Search
              </Cta>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function NavUnderline({ visible }: { visible: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute bottom-1 left-3 h-px bg-primary transition-all duration-300",
        visible ? "w-[calc(100%-1.5rem)]" : "w-0 group-hover:w-[calc(100%-1.5rem)]",
      )}
    />
  );
}
