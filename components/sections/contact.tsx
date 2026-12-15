"use client";

import { ArrowRight, Check, Clock, Mail, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { MagneticButton } from "@/components/ui/buttons";
import { SectionHeading } from "@/components/ui/reveal";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { company, contactChannels } from "@/lib/content";
import { cn } from "@/lib/utils";

const SERVICE_OPTIONS = [
  "Website or online store",
  "Billing / stock / booking software",
  "Google or Meta ads",
  "AI automation",
  "Not sure yet",
];
const BUDGET_OPTIONS = ["Under ₹20,000", "₹20,000 – ₹50,000", "₹50,000 – ₹1,00,000", "Not sure yet"];

type Values = { name: string; email: string; company: string; message: string; website: string };
type Status = "idle" | "submitting" | "success";

const channelIcons = {
  Email: Mail,
  Phone: Phone,
  WhatsApp: MessageSquare,
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
  Location: MapPin,
} as const;

export function Contact() {
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    company: "",
    message: "",
    website: "",
  });
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (key: keyof Values) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: "" } : prev));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (values.name.trim().length < 2) nextErrors.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
      nextErrors.email = "A valid work email helps us reply.";
    if (values.message.trim().length < 10) nextErrors.message = "A little more detail, please.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, service, budget }),
      });
      const data = (await response.json()) as { ok: boolean; errors?: Record<string, string> };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? { form: "Something went wrong. Please email us directly." });
        setStatus("idle");
        return;
      }

      setStatus("success");
    } catch {
      setErrors({ form: `Network error — please try again or email ${company.email}.` });
      setStatus("idle");
    }
  };

  return (
    <section id="contact" className="section-pad relative scroll-mt-24">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* left: context — min-w-0 keeps the nowrap/truncate address from
            forcing the grid column wider than the container on phones */}
        <div className="flex min-w-0 flex-col gap-9">
          <SectionHeading
            align="left"
            eyebrow="Contact"
            title="Tell us what your business needs,"
            highlight="we will reply"
            description="Write in plain words what you want to build, sell or automate. We will reply within one working day with what is possible and what it costs."
          />

          <ul className="flex flex-col gap-3">
            {contactChannels.map((channel) => {
              const Icon = channelIcons[channel.label as keyof typeof channelIcons] ?? Mail;
              return (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noreferrer noopener" }
                      : {})}
                    className="group glass hover:border-border-strong flex items-center gap-4 rounded-2xl p-4 transition-colors"
                  >
                    <span className="from-brand/20 to-brand-2/20 text-brand-3 grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br">
                      <Icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="text-muted text-[0.68rem] font-medium tracking-[0.18em] uppercase">
                        {channel.label}
                      </span>
                      {/* break-words, not truncate: the Gmail address is
                          longer than the row is at phone widths. */}
                      <span className="text-fg text-sm font-medium break-words">
                        {channel.value}
                      </span>
                    </span>
                    <ArrowRight className="text-muted ml-auto size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="glass flex flex-col gap-4 rounded-3xl p-6">
            <span className="text-muted text-[0.68rem] font-semibold tracking-[0.2em] uppercase">
              What happens next
            </span>
            <ol className="flex flex-col gap-3">
              {[
                "We read your message and reply within one working day.",
                "A short call to understand how your business works today.",
                "One page with what we will do, the timeline and a fixed price.",
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm">
                  <span className="gradient-brand mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[0.62rem] font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="text-muted">{step}</span>
                </li>
              ))}
            </ol>
            <div className="text-muted flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-4 text-xs">
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" /> Reply in about one working day
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-3.5" /> Fixed price before we start
              </span>
            </div>
          </div>
        </div>

        {/* right: form / success */}
        <div className="min-w-0">
          <div className="glass-strong relative overflow-hidden rounded-4xl p-6 sm:p-9">
            <div className="bg-grid absolute inset-0 opacity-30" aria-hidden />
            <div className="relative">
              {status === "success" ? (
                <SuccessPanel
                  onReset={() => {
                    setValues({ name: "", email: "", company: "", message: "", website: "" });
                    setStatus("idle");
                  }}
                />
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  {/* Honeypot: off-canvas for humans, irresistible to bots.
                      The API silently drops any submission that fills it. */}
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(event) => set("website")(event.target.value)}
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="from-brand/25 to-brand-2/25 text-brand-3 grid size-10 place-items-center rounded-xl bg-gradient-to-br">
                      <MessageSquare className="size-4" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">Tell us what you need</h3>
                      <p className="text-muted text-xs">Takes about two minutes</p>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FloatingField
                      id="name"
                      label="Full name"
                      value={values.name}
                      onChange={set("name")}
                      error={errors.name}
                      autoComplete="name"
                    />
                    <FloatingField
                      id="email"
                      label="Email"
                      type="email"
                      value={values.email}
                      onChange={set("email")}
                      error={errors.email}
                      autoComplete="email"
                    />
                  </div>

                  <FloatingField
                    id="company"
                    label="Shop / company name"
                    value={values.company}
                    onChange={set("company")}
                    autoComplete="organization"
                  />

                  <ChipGroup
                    legend="What service do you need?"
                    options={SERVICE_OPTIONS}
                    value={service}
                    onChange={setService}
                  />

                  <ChipGroup
                    legend="Approximate budget"
                    options={BUDGET_OPTIONS}
                    value={budget}
                    onChange={setBudget}
                  />

                  <FloatingField
                    id="message"
                    label="Tell us a little more"
                    value={values.message}
                    onChange={set("message")}
                    error={errors.message}
                    multiline
                  />

                  {errors.form && (
                    <p className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                      {errors.form}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-muted max-w-[15rem] text-xs leading-relaxed">
                      We only use your details to reply. No lists, no sequences.
                    </p>
                    <MagneticButton
                      type="submit"
                      disabled={status === "submitting"}
                      icon={status === "submitting" ? undefined : <ArrowRight className="size-4" />}
                    >
                      {status === "submitting" ? "Sending…" : "Send message"}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingField({
  id,
  label,
  value,
  onChange,
  type = "text",
  multiline = false,
  error,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  multiline?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  const [focused, setFocused] = useState(false);
  const floating = focused || value.length > 0;

  const shared = {
    id,
    name: id,
    value,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: cn(
      "peer w-full rounded-2xl border bg-[var(--surface)] px-4 pt-6 pb-2 text-sm outline-none transition-all duration-200 placeholder:text-transparent",
      error
        ? "border-rose-400/60 focus:border-rose-400"
        : focused
          ? "border-brand/70 shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand)_14%,transparent)]"
          : "border-[var(--border)] hover:border-[var(--border-strong)]",
      multiline && "min-h-[7.5rem] resize-y",
    ),
  };

  return (
    <div className="relative flex flex-col gap-1.5">
      <div className="relative">
        {multiline ? (
          <textarea {...shared} rows={4} />
        ) : (
          <input {...shared} type={type} autoComplete={autoComplete} />
        )}

        <label
          htmlFor={id}
          className={cn(
            "text-muted pointer-events-none absolute left-4 transition-all duration-200",
            floating ? "top-2 text-[0.62rem] font-medium tracking-[0.14em] uppercase" : "top-1/2 -translate-y-1/2 text-sm",
            focused && !error && "text-brand",
            multiline && !floating && "top-6 translate-y-0",
          )}
        >
          {label}
        </label>

        <span
          aria-hidden
          className="gradient-brand pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 transition-transform duration-300 peer-focus:scale-x-100"
        />
      </div>

      {error && (
        <span id={`${id}-error`} className="text-xs text-rose-400">
          {error}
        </span>
      )}
    </div>
  );
}

function ChipGroup({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="flex flex-col gap-2.5">
      <legend className="text-muted text-[0.68rem] font-medium tracking-[0.16em] uppercase">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = option === value;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option)}
              className={cn(
                "relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200",
                isActive ? "gradient-brand text-white" : "text-muted glass hover:text-fg",
              )}
            >
              <span className="relative z-10">{option}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Shown after a successful submission. */
function SuccessPanel({ onReset }: { onReset: () => void }) {
  return (
    <div className="animate-pop relative flex min-h-[26rem] flex-col items-center justify-center gap-6 text-center">
      <span className="from-brand/25 to-brand-3/25 text-brand grid size-20 place-items-center rounded-full bg-gradient-to-br">
        <Check className="size-9" strokeWidth={2.5} />
      </span>

      <div className="flex flex-col gap-3">
        <h3 className="text-2xl font-semibold">Message received — thank you.</h3>
        <p className="text-muted max-w-md text-sm leading-relaxed">
          We will reply within one working day with next steps and a suggested call time. Check your inbox (and spam,
          just in case).
        </p>
      </div>

      <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
        <span className="grid size-6 place-items-center rounded-full bg-emerald-400/20">
          <Check className="size-3.5 text-emerald-400" strokeWidth={3} />
        </span>
        <span className="text-muted text-xs">We usually reply the same working day</span>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="text-muted hover:text-fg cursor-pointer text-sm underline decoration-dotted underline-offset-4 transition-colors"
      >
        Send another message
      </button>
    </div>
  );
}
