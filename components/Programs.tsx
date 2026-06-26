import { ArrowUpRight } from "lucide-react";
import { programs } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";

export default function Programs() {
  return (
    <section id="programs" className="relative bg-ink-soft section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Programs"
          title="Train For The"
          highlight="Skill You Want."
          description="Whatever your level, there's a Gravics path engineered to get you there — structured, progressive and coach-backed."
        />

        <div className="section-gap grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article
                className={`group relative flex h-full flex-col overflow-hidden card-radius card-pad transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.65)] ${
                  p.featured
                    ? "bg-gradient-to-br from-brand/[0.14] via-surface/40 to-surface/30"
                    : "bg-surface/35 hover:bg-surface/50"
                }`}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl transition-opacity duration-500 ${
                    p.featured ? "bg-brand/20 opacity-100" : "bg-brand/10 opacity-0 group-hover:opacity-100"
                  }`}
                />

                <div className="relative flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white sm:h-14 sm:w-14">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-mute">
                    {p.tag}
                  </span>
                </div>

                <h3 className="relative mt-6 font-heading text-2xl font-semibold uppercase tracking-wide text-white">
                  {p.title}
                </h3>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-mute">{p.description}</p>

                <a
                  href="#contact"
                  className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-brand"
                >
                  Start this program
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
            </Reveal>
          ))}

          {/* CTA tile */}
          <Reveal delay={programs.length * 0.08}>
            <article className="group relative flex h-full flex-col justify-between overflow-hidden card-radius bg-gradient-to-br from-brand/[0.18] via-surface/45 to-surface/35 card-pad transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.65)]">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand/25 blur-3xl" />
              <div>
                <h3 className="relative font-heading text-2xl font-semibold uppercase tracking-wide text-white">
                  Not sure where to start?
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-white/80">
                  Book a free consultation and we&apos;ll map the perfect program to your goals,
                  schedule and current level.
                </p>
              </div>
              <a
                href="#contact"
                className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_0_30px_-8px_rgba(214,0,0,0.8)]"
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
