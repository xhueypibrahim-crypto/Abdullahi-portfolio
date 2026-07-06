"use client";

import { motion } from "framer-motion";
import { Download, Mail, Compass, MapPin, User } from "lucide-react";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Button } from "@/components/ui/Button";
import { personal } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <AnimatedBackground />

      <div className="container-px relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Text content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-400/[0.06] px-4 py-1.5"
          >
            <MapPin size={13} className="text-gold-400" />
            <span className="font-mono text-xs tracking-wide text-gold-200">
              {personal.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-medium leading-[1.08] text-ink-100 sm:text-5xl md:text-6xl lg:text-[4.2rem] text-balance"
          >
            {personal.name.split(" ")[0]}{" "}
            <span className="italic text-ink-300">{personal.name.split(" ").slice(1).join(" ")}</span>
            <br />
            <span className="gold-text">{personal.headline}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            {personal.titles.map((title) => (
              <span
                key={title}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-ink-300"
              >
                {title}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-ink-400 sm:text-lg"
          >
            {personal.careerGoal}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button as="a" href="/Abdullahi-Ibrahim-Ahmed-CV.pdf" variant="primary">
              <Download size={16} />
              Download CV
            </Button>
            <Button as="a" href="#contact" variant="secondary">
              <Mail size={16} />
              Contact Me
            </Button>
            <Button as="a" href="#journey" variant="ghost">
              <Compass size={16} />
              Explore My Journey
            </Button>
          </motion.div>
        </div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto flex justify-center lg:justify-end"
        >
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
            {/* Rotating ring */}
            <div className="absolute -inset-4 rounded-full border border-gold-400/20 animate-spin-slow" />
            <div className="absolute -inset-8 rounded-full border border-dashed border-gold-400/10" />

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-gold-gradient opacity-20 blur-3xl" />

            {/* Image placeholder */}
            <div className="glass-strong relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-gold-400/30 shadow-gold">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-700 to-navy-900">
                <User size={96} className="text-gold-400/40" strokeWidth={1} />
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -bottom-4 -left-6 rounded-2xl px-4 py-3 shadow-glass"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-gold-400">
                CGPA
              </p>
              <p className="font-display text-lg text-ink-100">6.93 / 10</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="glass absolute -top-2 -right-4 rounded-2xl px-4 py-3 shadow-glass"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-gold-400">
                Focus
              </p>
              <p className="text-sm text-ink-100">Finance & FinTech</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-500">
          Scroll
        </span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-gold-400/60 to-transparent" />
      </motion.div>
    </section>
  );
}
