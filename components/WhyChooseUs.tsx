import { whyChooseUs } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";

export default function WhyChooseUs() {
  return (
    <section className="relative bg-ink section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Everything You Need"
          highlight="To Win."
          description="A complete coaching ecosystem — not just workouts. We obsess over the details so you only have to focus on showing up."
        />

        <div className="section-gap grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {whyChooseUs.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-surface/60 card-pad transition-all duration-300 hover:border-brand/40 hover:bg-surface/55">
                <span className="absolute right-6 top-6 font-display text-4xl text-white/5 transition-colors duration-300 group-hover:text-brand/20">
                  0{i + 1}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon name={f.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold uppercase tracking-wide text-white sm:mt-6">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{f.description}</p>
                <span className="mt-6 block h-0.5 w-0 bg-brand transition-all duration-500 group-hover:w-12" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
