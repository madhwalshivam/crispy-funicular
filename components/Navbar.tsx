"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-black/5 bg-white py-2 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]"
          : "bg-transparent py-4"
      }`}
    >
      <nav className="container-x flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="Gravics home">
          <span
            className={`relative h-11 w-11 overflow-hidden rounded-lg ring-1 ${
              scrolled ? "ring-black/10" : "ring-white/10"
            }`}
          >
            <Image src="/logo.png" alt="Gravics logo" fill sizes="44px" className="object-cover" priority />
          </span>
          <span
            className={`font-display text-2xl leading-none tracking-wider ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            GRA<span className="text-brand">VICS</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`group relative text-sm font-medium transition-colors ${
                  scrolled ? "text-ink/70 hover:text-ink" : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-brand transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white shadow-brand transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_0_30px_-5px_rgba(214,0,0,0.8)] sm:px-6 sm:py-2.5 sm:text-sm"
          >
            Join Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg lg:hidden ${
              scrolled ? "border border-black/10 bg-black/5 text-ink" : "glass-light text-white"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`overflow-hidden lg:hidden ${scrolled ? "bg-white" : "glass"}`}
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      scrolled
                        ? "text-ink/70 hover:bg-black/5 hover:text-ink"
                        : "text-white/80 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <li className="px-4 pt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-brand px-6 py-3 text-center text-sm font-semibold text-white"
                >
                  Join Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
