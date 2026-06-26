import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { aboutFeatures, images } from "@/lib/content";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        {/* Images */}
        <Reveal direction="right" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-premium">
            <Image
              src={images.about}
              alt="Coach guiding a calisthenics athlete"
              fill
              sizes="(min-width:1024px) 45vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-48 overflow-hidden rounded-2xl border border-white/10 shadow-premium sm:block">
            <div className="relative aspect-square">
              <Image
                src={images.aboutSmall}
                alt="Outdoor calisthenics training"
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -left-4 top-8 rounded-2xl glass px-5 py-4 shadow-premium">
            <p className="font-display text-3xl text-white">
              8<span className="text-brand">+</span>
            </p>
            <p className="text-xs uppercase tracking-widest text-mute">Years Coaching</p>
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              <span className="h-px w-8 bg-brand" />
              Why Gravics?
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-heading text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl">
              Strength built on <span className="text-gradient-red">science, not hype.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl leading-relaxed text-mute">
              Gravics is where serious calisthenics happens. We combine certified coaching,
              proven progressions and genuine community to take you from where you are to
              skills you didn&apos;t think were possible — sustainably and safely.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {aboutFeatures.map((f, i) => (
              <Reveal key={f.title} delay={0.12 + i * 0.06}>
                <div className="group flex items-start gap-4 rounded-2xl border border-line bg-surface/40 p-4 transition-colors duration-300 hover:border-brand/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon name={f.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{f.title}</h3>
                    <p className="mt-0.5 text-sm leading-snug text-mute">{f.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.5}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
              {["Certified", "Data-driven", "Community-first"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand" /> {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
