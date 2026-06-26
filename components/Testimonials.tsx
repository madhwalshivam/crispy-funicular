import { Star } from "lucide-react";
import { testimonials, google } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Avatar from "./ui/Avatar";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-ink-soft py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved By"
          highlight="Our Athletes."
          description="Hundreds of members have rewritten what they thought their bodies could do. Here's what they say."
        />

        <Reveal delay={0.1}>
          <a
            href={google.url}
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-line bg-surface/50 px-5 py-2.5 transition-colors hover:border-brand/40"
          >
            <span className="flex items-center gap-1 text-brand">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span className="text-sm text-white/85">
              <span className="font-semibold text-white">{google.rating}</span> · {google.reviews} Google reviews
            </span>
          </a>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08}>
              <figure className="group flex h-full flex-col rounded-3xl border border-line bg-surface/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-premium">
                <div className="flex items-center gap-1 text-brand">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/85">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <Avatar className="h-11 w-11" />
                  <div>
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-brand">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
