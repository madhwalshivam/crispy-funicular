import { ArrowUpRight } from "lucide-react";
import { programs } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";

export default function Programs() {
  return (
    <section id="programs" className="relative bg-ink-soft py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Programs"
          title="Train For The"
          highlight="Skill You Want."
          description="Whatever your level, there's a Gravics path engineered to get you there — structured, progressive and coach-backed."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                  p.featured
                    ? "border-brand/50 bg-gradient-to-b from-brand/15 to-surface red-glow"
                    : "border-line bg-surface/50 hover:border-brand/40 hover:shadow-premium"
                }`}
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />

                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border border-line px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-mute">
                    {p.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-2xl font-semibold uppercase tracking-wide text-white">
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{p.description}</p>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-brand"
                >
                  Start this program
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
            </Reveal>
          ))}

          {/* CTA tile */}
          <Reveal delay={programs.length * 0.08}>
            <article className="flex h-full flex-col justify-between rounded-3xl border border-line bg-gradient-to-br from-brand to-brand-dark p-7 shadow-brand">
              <div>
                <h3 className="font-heading text-2xl font-semibold uppercase tracking-wide text-white">
                  Not sure where to start?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Book a free consultation and we&apos;ll map the perfect program to your goals,
                  schedule and current level.
                </p>
              </div>
              <a
                href="#contact"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
              >
                Book Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
