import Image from "next/image";
import { Quote } from "lucide-react";
import { featuredTransformation, transformationStats } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

function CompareCard({
  label,
  badge,
  src,
  alt,
  variant,
}: {
  label: string;
  badge: string;
  src: string;
  alt: string;
  variant: "before" | "after";
}) {
  const isAfter = variant === "after";
  return (
    <div
      className={`relative aspect-[3/4] overflow-hidden rounded-2xl border ${
        isAfter ? "border-brand/40" : "border-white/10"
      }`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 22vw, 45vw"
        className={
          isAfter
            ? "object-cover object-[center_42%] contrast-[1.05] saturate-[1.08]"
            : "object-cover object-[center_28%] scale-110 brightness-[1.06] contrast-[0.86] saturate-0"
        }
      />
      {!isAfter && <div className="absolute inset-0 bg-ink/25" />}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
      <div className="grain absolute inset-0 opacity-30" />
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
  const { name, role, quote, photo, beforeLabel, afterLabel } = featuredTransformation;

  return (
    <section id="transformations" className="relative overflow-hidden bg-ink-soft section-y">
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-brand/10 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Transformations"
          title="Real People."
          highlight="Real Results."
          description="No filters, no shortcuts — just consistent coaching and the proof of what it builds."
        />

        <div className="section-gap grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="grid grid-cols-2 gap-4">
              <CompareCard
                label={beforeLabel}
                badge="Before"
                src={photo}
                alt={`${name} before 12-week transformation`}
                variant="before"
              />
              <CompareCard
                label={afterLabel}
                badge="After"
                src={photo}
                alt={`${name} after 12-week transformation`}
                variant="after"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="relative card-radius border border-line bg-surface/60 card-pad shadow-premium">
                <Quote className="h-10 w-10 text-brand" />
                <p className="mt-4 text-lg leading-relaxed text-white/90">&ldquo;{quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-brand/40">
                    <Image
                      src={photo}
                      alt={name}
                      fill
                      sizes="48px"
                      className="object-cover object-[center_30%]"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{name}</p>
                    <p className="text-sm text-mute">{role}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="mt-6 grid grid-cols-3 gap-4 sm:mt-8">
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
