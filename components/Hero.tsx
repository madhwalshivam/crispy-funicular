"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import { images, google } from "@/lib/content";
import Avatar from "./ui/Avatar";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-28 pb-16">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={images.heroMobile}
          alt="Calisthenics athlete training"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%] opacity-55 lg:hidden"
        />
        <Image
          src={images.hero}
          alt="Calisthenics athlete training"
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center opacity-40 lg:block"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/45 to-ink/25 lg:from-ink lg:via-ink/85 lg:to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/50 lg:from-ink lg:to-ink/60" />
        <div className="grain absolute inset-0 opacity-40 lg:opacity-60" />
      </div>

      {/* Lighting glows */}
      <div className="animate-pulse-glow pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />
      <div className="animate-pulse-glow pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-brand-glow/20 blur-[120px]" />

      <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass-light px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90"
          >
            <span className="flex h-2 w-2 items-center justify-center">
              <span className="absolute h-2 w-2 animate-ping rounded-full bg-brand opacity-75" />
              <span className="h-2 w-2 rounded-full bg-brand" />
            </span>
            Premium Calisthenics Coaching
          </motion.div>

          <h1 className="font-heading text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
            {["Master Your Body.", "Build Real"].map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease }}
              >
                {line}
              </motion.span>
            ))}
            <motion.span
              className="block text-gradient-red"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease }}
            >
              Strength.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
          >
            Transform your body with professional calisthenics coaching, personalized
            programs, and expert guidance — from your first pull-up to the planche.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-brand transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_0_40px_-8px_rgba(214,0,0,0.9)]"
            >
              Join Now
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/5"
            >
              <Play className="h-4 w-4 fill-current" />
              Book Consultation
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Avatar key={i} className="h-10 w-10 ring-2 ring-ink" />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="flex items-center gap-0.5 text-brand">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span className="text-sm font-semibold text-white">{google.rating}</span>
              </div>
              <p className="text-sm text-mute">
                Rated on <span className="font-semibold text-white">Google</span> · {google.reviews} reviews
              </p>
            </div>
          </motion.div>
        </div>

        {/* Accent visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/10 shadow-premium">
            <Image
              src={images.heroAccent}
              alt="Athlete performing a calisthenics hold"
              fill
              sizes="(min-width:1024px) 40vw, 0px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-2xl glass px-6 py-4 shadow-premium">
            <p className="font-display text-4xl text-brand">95%</p>
            <p className="text-xs uppercase tracking-widest text-mute">Success Rate</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mute lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/25 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-brand"
          />
        </span>
      </motion.div>
    </section>
  );
}
