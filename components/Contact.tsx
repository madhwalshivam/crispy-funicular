"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { contact, socials, goals } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Social from "./ui/Social";

const details = [
  { icon: Phone, label: "Call us", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email us", value: contact.email, href: `mailto:${contact.email}` },
  { icon: MapPin, label: "Visit us", value: contact.address },
  { icon: Clock, label: "Hours", value: contact.hours },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-soft section-y">
      <div className="pointer-events-none absolute -left-20 top-0 h-96 w-96 rounded-full bg-brand/10 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Contact"
          title="Start Your"
          highlight="Transformation."
          description="Tell us your goal and we'll build the path. A coach replies within 24 hours."
        />

        <div className="section-gap grid gap-6 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Form */}
          <Reveal direction="right">
            <form
              onSubmit={onSubmit}
              className="card-radius border border-line bg-surface/50 card-pad shadow-premium"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="Your full name" required />
                <Field label="Phone" name="phone" type="tel" placeholder="+91 00000 00000" required />
                <Field label="Email" name="email" type="email" placeholder="you@email.com" required />
                <div className="flex flex-col gap-2">
                  <label htmlFor="goal" className="text-sm font-medium text-white/80">
                    Goal
                  </label>
                  <select
                    id="goal"
                    name="goal"
                    className="rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-brand"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a goal
                    </option>
                    {goals.map((g) => (
                      <option key={g} value={g} className="bg-ink">
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-white/80">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your current level and what you want to achieve…"
                  className="resize-none rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-mute focus:border-brand"
                />
              </div>

              <button
                type="submit"
                disabled={sent}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-brand transition-all duration-300 hover:bg-brand-dark disabled:opacity-70"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Message sent — we&apos;ll be in touch!
                  </>
                ) : (
                  <>
                    Send Message <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </Reveal>

          {/* Details + map */}
          <Reveal>
            <div className="flex h-full flex-col gap-5">
              <div className="grid gap-3 sm:grid-cols-2">
                {details.map((d) => (
                  <div key={d.label} className="rounded-2xl border border-line bg-surface/50 p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <d.icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <p className="mt-3 text-xs uppercase tracking-widest text-mute">{d.label}</p>
                    {d.href ? (
                      <a href={d.href} className="mt-1 block text-sm font-medium text-white hover:text-brand">
                        {d.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-white">{d.value}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="relative min-h-48 flex-1 overflow-hidden rounded-2xl border border-line">
                <iframe
                  title="Gravics Calisthenics location"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale-[0.3] contrast-[1.05]"
                  style={{ border: 0 }}
                />
              </div>

              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/50 text-white/80 transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <Social name={s.icon} className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-white/80">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-mute focus:border-brand"
      />
    </div>
  );
}
