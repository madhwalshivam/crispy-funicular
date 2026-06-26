"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials, type Testimonial } from "@/lib/content";
import Avatar from "./ui/Avatar";

const ease = [0.22, 1, 0.36, 1] as const;

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col card-radius border border-line bg-surface/50 card-pad shadow-premium">
      <div className="flex items-center gap-1 text-brand">
        {Array.from({ length: t.rating }).map((_, s) => (
          <Star key={s} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-base leading-relaxed text-white/85 sm:text-lg">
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
  );
}

export default function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const count = testimonials.length;

  const goTo = useCallback((next: number) => {
    setIndex((next + count) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % count);
  }, [count]);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => goNext(), 6000);
    return () => clearInterval(id);
  }, [goNext, reduceMotion]);

  return (
    <div className="relative section-gap">
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={testimonials[index].name}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -48 }}
            transition={{ duration: 0.45, ease }}
            drag={reduceMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60 || info.velocity.x < -400) goNext();
              else if (info.offset.x > 60 || info.velocity.x > 400) goPrev();
            }}
          >
            <TestimonialCard t={testimonials[index]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4 sm:mt-8">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous review"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/50 text-white transition-colors hover:border-brand/40 hover:bg-surface"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show review from ${t.name}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-brand" : "w-2 bg-white/25 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next review"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface/50 text-white transition-colors hover:border-brand/40 hover:bg-surface"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
