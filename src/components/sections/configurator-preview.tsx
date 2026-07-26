"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { finishes } from "@/data/benefits";
import { SectionHeading } from "@/components/ui/section-heading";
import { Cta } from "@/components/ui/cta";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const frameStyles = [
  { id: "flat", label: "Flat sash" },
  { id: "sculpted", label: "Sculpted sash" },
  { id: "slim", label: "Slim sightline" },
] as const;

const hardwareFinishes = [
  { id: "silver", label: "Brushed silver" },
  { id: "white", label: "Signal white" },
  { id: "black", label: "Matt black" },
] as const;

const faces = [
  { id: "exterior", label: "Exterior" },
  { id: "interior", label: "Interior" },
] as const;

export function ConfiguratorPreview() {
  const [face, setFace] = useState<(typeof faces)[number]["id"]>("exterior");
  const [exteriorFinish, setExteriorFinish] = useState(finishes[1].id);
  const [interiorFinish, setInteriorFinish] = useState(finishes[0].id);
  const [frameStyle, setFrameStyle] = useState<string>(frameStyles[0].id);
  const [hardware, setHardware] = useState<string>(hardwareFinishes[0].id);

  const activeFinishId = face === "exterior" ? exteriorFinish : interiorFinish;
  const activeFinish = finishes.find((finish) => finish.id === activeFinishId) ?? finishes[0];
  const setActiveFinish = face === "exterior" ? setExteriorFinish : setInteriorFinish;

  return (
    <section id="customisation" aria-labelledby="customisation-heading" className="bg-surface">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Customisation"
          headingId="customisation-heading"
          title="Made to belong in your home."
          copy="A visual preview of finish combinations. Selections here are not saved — our team confirms exact colours and hardware with you."
        />

        <div className="mt-12 grid gap-8 sm:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal className="rounded-3xl bg-background p-6 shadow-soft sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <span className="type-eyebrow text-muted-foreground">Preview</span>
              <div
                role="group"
                aria-label="Show interior or exterior face"
                className="flex rounded-full border border-border p-1"
              >
                {faces.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={face === option.id}
                    onClick={() => setFace(option.id)}
                    className={cn(
                      "min-h-9 rounded-full px-4 text-[0.8rem] font-medium transition-colors",
                      face === option.id
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* CSS window preview: fixed ratio so switching finishes never shifts layout. */}
            <div className="mt-8 aspect-[4/5] w-full rounded-2xl bg-surface-strong p-5 sm:p-8">
              <div
                className={cn(
                  "flex size-full items-stretch gap-2 rounded-lg p-2.5 transition-colors duration-500",
                  activeFinish.frameClass,
                  frameStyle === "slim" && "p-1.5",
                  frameStyle === "sculpted" && "rounded-2xl p-4",
                )}
              >
                {[0, 1].map((pane) => (
                  <div
                    key={pane}
                    className={cn(
                      "relative flex-1 rounded-sm bg-[linear-gradient(150deg,oklch(0.93_0.02_230)_0%,oklch(0.86_0.03_215)_45%,oklch(0.95_0.01_120)_100%)] ring-2 transition-colors duration-500",
                      activeFinish.id === "white" ? "ring-white/70" : "ring-black/10",
                    )}
                  >
                    {pane === 1 ? (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-1/2 -left-1 h-10 w-2 -translate-y-1/2 rounded-full transition-colors duration-500",
                          hardware === "silver" && "bg-[#c7ccd1]",
                          hardware === "white" && "bg-white",
                          hardware === "black" && "bg-[#1d1d1d]",
                        )}
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-[0.9rem] text-muted-foreground">
              <span className="font-medium text-foreground">{activeFinish.label}</span> ·{" "}
              {activeFinish.note}
            </p>
          </Reveal>

          <div className="flex flex-col gap-10">
            <fieldset>
              <legend className="type-eyebrow text-muted-foreground">
                {face === "exterior" ? "Exterior finish" : "Interior finish"}
              </legend>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {finishes.map((finish) => {
                  const selected = finish.id === activeFinishId;
                  return (
                    <li key={finish.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveFinish(finish.id)}
                        className={cn(
                          "flex w-full min-h-11 items-center gap-3 rounded-2xl border p-2.5 text-left transition-colors",
                          selected
                            ? "border-primary bg-background"
                            : "border-border bg-background/60 hover:border-foreground/25",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-8 shrink-0 rounded-xl border border-black/10",
                            finish.swatchClass,
                          )}
                        />
                        <span className="min-w-0 truncate text-[0.85rem] font-medium">
                          {finish.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </fieldset>

            <ToggleRow
              legend="Frame style"
              options={frameStyles}
              value={frameStyle}
              onChange={setFrameStyle}
            />
            <ToggleRow
              legend="Hardware finish"
              options={hardwareFinishes}
              value={hardware}
              onChange={setHardware}
            />

            <Cta asChild className="self-start">
              <a href="#consultation">
                Open colour configurator
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ToggleRowProps {
  legend: string;
  options: readonly { readonly id: string; readonly label: string }[];
  value: string;
  onChange: (id: string) => void;
}

function ToggleRow({ legend, options, value, onChange }: ToggleRowProps) {
  return (
    <fieldset>
      <legend className="type-eyebrow text-muted-foreground">{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className={cn(
              "min-h-11 rounded-full px-5 text-[0.875rem] font-medium transition-colors",
              value === option.id
                ? "bg-foreground text-background"
                : "border border-border bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
