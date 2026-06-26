import { Star } from "lucide-react";
import { google } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import TestimonialsSlider from "./TestimonialsSlider";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-ink-soft section-y">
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
            className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-full border border-line bg-surface/50 px-5 py-2.5 transition-colors hover:border-brand/40 sm:mt-8"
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

        <Reveal delay={0.15}>
          <TestimonialsSlider />
        </Reveal>
      </div>
    </section>
  );
}
