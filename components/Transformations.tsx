import { Quote, UserRound, ImagePlus } from "lucide-react";
import { transformationStats } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

function CompareCard({ label, badge }: { label: string; badge: string }) {
  const isAfter = badge === "After";
  return (
    <div
      className={`relative flex aspect-[3/4] flex-col items-center justify-center overflow-hidden rounded-2xl border ${
        isAfter ? "border-brand/40 bg-gradient-to-b from-brand/15 to-surface" : "border-white/10 bg-surface/60"
      }`}
    >
      <div className="grain absolute inset-0 opacity-40" />
      <UserRound
        className={`h-24 w-24 ${isAfter ? "text-brand" : "text-white/25"}`}
        strokeWidth={1}
        aria-hidden="true"
      />
      <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-mute">
        <ImagePlus className="h-3.5 w-3.5" /> Your photo here
      </span>
      <span
        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${
          isAfter ? "bg-brand text-white" : "bg-white/15 text-white backdrop-blur"
        }`}
      >
        {badge}
      </span>
      <span className="absolute bottom-3 left-3 text-sm font-medium text-white">{label}</span>
    </div>
  );
}

export default function Transformations() {
  return (
    <section id="transformations" className="relative overflow-hidden bg-ink-soft py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-brand/10 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Transformations"
          title="Real People."
          highlight="Real Results."
          description="No filters, no shortcuts — just consistent coaching and the proof of what it builds."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="grid grid-cols-2 gap-4">
              <CompareCard label="Week 0" badge="Before" />
              <CompareCard label="Week 12" badge="After" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="relative rounded-3xl border border-line bg-surface/60 p-8 shadow-premium">
                <Quote className="h-10 w-10 text-brand" />
                <p className="mt-4 text-lg leading-relaxed text-white/90">
                  &ldquo;In 12 weeks I lost 16kg, got my first muscle-up, and completely changed how
                  I see what my body can do. Gravics didn&apos;t just give me a workout — they gave me a
                  system I&apos;ll use for life.&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand/25 to-surface-2 text-brand ring-2 ring-brand/40">
                    <UserRound className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Arjun Mehta</p>
                    <p className="text-sm text-mute">Pro member · 12 weeks</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {transformationStats.map((s, i) => (
                <Reveal key={s.label} delay={0.1 + i * 0.08}>
                  <div className="rounded-2xl border border-line bg-surface/40 p-5 text-center">
                    <p className="font-display text-4xl text-gradient-red">
                      {s.value}
                      {s.suffix}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-mute">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
