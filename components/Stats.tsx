import Image from "next/image";
import { stats, images } from "@/lib/content";
import Reveal from "./ui/Reveal";
import Counter from "./ui/Counter";

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-ink py-14 sm:py-20">
      <div className="absolute inset-0">
        <Image src={images.cta} alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand/20 via-ink/90 to-ink" />
      </div>
      <div className="container-x relative">
        <div className="grid gap-5 rounded-3xl border border-line glass px-5 py-8 sm:grid-cols-2 sm:gap-8 sm:px-6 sm:py-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center">
              <p className="font-display text-5xl text-white sm:text-6xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-mute">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
