"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { INDIAN_STATES, PROJECT_TYPES, PROPERTY_TYPES, WINDOW_COUNTS } from "@/lib/constants";
import {
  emptyConsultation,
  submitConsultation,
  validateConsultation,
  type ConsultationErrors,
  type ConsultationValues,
} from "@/lib/validation";
import { SectionHeading } from "@/components/ui/section-heading";
import { Cta } from "@/components/ui/cta";
import { cn } from "@/lib/utils";

const fieldClass =
  "min-h-11 w-full rounded-xl border border-border bg-background px-4 py-3 text-[0.95rem] text-foreground transition-colors placeholder:text-subtle-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-primary/40 focus-visible:outline-offset-1";

export function ConsultationForm() {
  const uid = useId();
  const [values, setValues] = useState<ConsultationValues>(emptyConsultation);
  const [errors, setErrors] = useState<ConsultationErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const fieldId = (name: keyof ConsultationValues) => `${uid}-${name}`;
  const errorId = (name: keyof ConsultationValues) => `${uid}-${name}-error`;

  function update<K extends keyof ConsultationValues>(name: K, value: ConsultationValues[K]) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateConsultation(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0] as keyof ConsultationValues;
      document.getElementById(fieldId(first))?.focus();
      return;
    }
    setStatus("sending");
    await submitConsultation(values);
    setStatus("done");
    setValues(emptyConsultation);
  }

  return (
    <section id="consultation" aria-labelledby="consultation-heading" className="bg-surface">
      <div className="page-shell py-20 sm:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Free consultation"
              headingId="consultation-heading"
              title="Get expert advice for your windows."
              copy="Share a few details about your project and our team will get in touch with system recommendations and next steps."
            />
            <ul className="flex flex-col gap-4 border-t border-border pt-8">
              {[
                "No-obligation guidance from a technical advisor",
                "System and glazing recommendations for your climate",
                "Connection to an authorised fabricator near you",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[0.95rem] text-muted-foreground">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-primary"
                    aria-hidden="true"
                    strokeWidth={1.6}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <p className="flex items-start gap-3 text-[0.85rem] leading-relaxed text-subtle-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Your details are used only to respond to this enquiry. This form is not connected to a
              backend yet, so submissions are captured in the browser only.
            </p>
          </div>

          <div className="rounded-3xl bg-background p-6 shadow-soft sm:p-10">
            <div aria-live="polite" className="empty:hidden">
              {status === "done" ? (
                <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
                  <h3 className="font-display text-xl font-semibold">
                    Thank you — request received.
                  </h3>
                  <p className="mt-2 text-[0.95rem] text-muted-foreground">
                    Our team will contact you within one working day. For anything urgent, call our
                    toll-free line.
                  </p>
                  <Cta variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
                    Send another request
                  </Cta>
                </div>
              ) : null}
            </div>

            {status !== "done" ? (
              <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <Field
                  id={fieldId("fullName")}
                  errorId={errorId("fullName")}
                  label="Full name"
                  error={errors.fullName}
                >
                  <input
                    id={fieldId("fullName")}
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(event) => update("fullName", event.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? errorId("fullName") : undefined}
                    className={cn(fieldClass, errors.fullName && "border-destructive")}
                    placeholder="Your name"
                  />
                </Field>

                <Field
                  id={fieldId("email")}
                  errorId={errorId("email")}
                  label="Email"
                  error={errors.email}
                >
                  <input
                    id={fieldId("email")}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? errorId("email") : undefined}
                    className={cn(fieldClass, errors.email && "border-destructive")}
                    placeholder="name@example.com"
                  />
                </Field>

                <Field
                  id={fieldId("phone")}
                  errorId={errorId("phone")}
                  label="Phone"
                  error={errors.phone}
                >
                  <input
                    id={fieldId("phone")}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={values.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? errorId("phone") : undefined}
                    className={cn(fieldClass, errors.phone && "border-destructive")}
                    placeholder="+91 00000 00000"
                  />
                </Field>

                <Field
                  id={fieldId("city")}
                  errorId={errorId("city")}
                  label="City"
                  error={errors.city}
                >
                  <input
                    id={fieldId("city")}
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    value={values.city}
                    onChange={(event) => update("city", event.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? errorId("city") : undefined}
                    className={cn(fieldClass, errors.city && "border-destructive")}
                    placeholder="Your city"
                  />
                </Field>

                <SelectField
                  id={fieldId("state")}
                  errorId={errorId("state")}
                  label="State"
                  error={errors.state}
                  value={values.state}
                  options={INDIAN_STATES}
                  placeholder="Select state"
                  onChange={(value) => update("state", value)}
                />

                <SelectField
                  id={fieldId("windowCount")}
                  errorId={errorId("windowCount")}
                  label="Approx. number of windows"
                  error={errors.windowCount}
                  value={values.windowCount}
                  options={WINDOW_COUNTS}
                  placeholder="Select range"
                  onChange={(value) => update("windowCount", value)}
                />

                <SelectField
                  id={fieldId("projectType")}
                  errorId={errorId("projectType")}
                  label="Project type"
                  error={errors.projectType}
                  value={values.projectType}
                  options={PROJECT_TYPES}
                  placeholder="Select project type"
                  onChange={(value) => update("projectType", value)}
                />

                <SelectField
                  id={fieldId("propertyType")}
                  errorId={errorId("propertyType")}
                  label="Property type"
                  error={errors.propertyType}
                  value={values.propertyType}
                  options={PROPERTY_TYPES}
                  placeholder="Select property type"
                  onChange={(value) => update("propertyType", value)}
                />

                <Field
                  id={fieldId("message")}
                  errorId={errorId("message")}
                  label="Message"
                  optional
                  className="sm:col-span-2"
                >
                  <textarea
                    id={fieldId("message")}
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(event) => update("message", event.target.value)}
                    className={cn(fieldClass, "min-h-28 resize-y")}
                    placeholder="Tell us about your project, openings or timelines."
                  />
                </Field>

                <div className="sm:col-span-2">
                  <label
                    htmlFor={fieldId("consent")}
                    className="flex cursor-pointer items-start gap-3 text-[0.875rem] leading-relaxed text-muted-foreground"
                  >
                    <input
                      id={fieldId("consent")}
                      name="consent"
                      type="checkbox"
                      required
                      checked={values.consent}
                      onChange={(event) => update("consent", event.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? errorId("consent") : undefined}
                      className="mt-0.5 size-5 shrink-0 rounded-sm border border-border accent-primary"
                    />
                    <span>
                      I agree to be contacted by aluplast India about my enquiry, and I have read
                      the privacy policy.
                    </span>
                  </label>
                  {errors.consent ? (
                    <p id={errorId("consent")} className="mt-2 text-[0.8rem] text-destructive">
                      {errors.consent}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                  <Cta type="submit" size="lg" disabled={status === "sending"}>
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        Sending request
                      </>
                    ) : (
                      "Request free consultation"
                    )}
                  </Cta>
                  <span className="text-[0.8rem] text-subtle-foreground">
                    Typical response time: 1 working day
                  </span>
                </div>
              </form>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  errorId: string;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}

function Field({ id, errorId, label, error, optional, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[0.8rem] font-medium text-foreground">
        {label}
        {optional ? <span className="ml-1 text-subtle-foreground">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={errorId} className="text-[0.8rem] text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  errorId: string;
  label: string;
  error?: string;
  value: string;
  options: readonly string[];
  placeholder: string;
  onChange: (value: string) => void;
}

function SelectField({
  id,
  errorId,
  label,
  error,
  value,
  options,
  placeholder,
  onChange,
}: SelectFieldProps) {
  return (
    <Field id={id} errorId={errorId} label={label} error={error}>
      <select
        id={id}
        name={id}
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(fieldClass, "appearance-none pr-10", error && "border-destructive")}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}
