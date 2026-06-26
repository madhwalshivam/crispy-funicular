import { Check, Sparkles } from "lucide-react";
import { plans } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-ink section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="Pricing"
          title="Invest In"
          highlight="Yourself."
          description="Simple, transparent plans. No contracts, cancel anytime. Every plan includes the Gravics app and community."
        />

        <div className="section-gap grid items-stretch gap-4 sm:gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <article
                className={`relative flex h-full flex-col card-radius border card-pad transition-all duration-300 ${
                  plan.featured
                    ? "border-brand bg-gradient-to-b from-brand/15 to-surface red-glow lg:-translate-y-4 lg:scale-[1.02]"
                    : "border-line bg-surface/50 hover:border-brand/40 hover:shadow-premium"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-brand">
                    <Sparkles className="h-3.5 w-3.5" /> Most Popular
                  </span>
                )}

                <h3 className="font-heading text-2xl font-semibold uppercase tracking-wide text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm text-mute">{plan.description}</p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl text-white sm:text-6xl">{plan.price}</span>
                  <span className="mb-2 text-sm text-mute">{plan.period}</span>
                </div>

                <a
                  href="#contact"
                  className={`mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${
                    plan.featured
                      ? "bg-brand text-white shadow-brand hover:bg-brand-dark"
                      : "border border-white/25 text-white hover:border-white hover:bg-white/5"
                  }`}
                >
                  {plan.cta}
                </a>

                <ul className="mt-8 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-white/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="mt-10 text-center text-sm text-mute">
            All plans include a <span className="font-semibold text-white">7-day money-back guarantee</span>. Need a team or corporate plan?{" "}
            <a href="#contact" className="font-semibold text-brand hover:underline">
              Talk to us
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
