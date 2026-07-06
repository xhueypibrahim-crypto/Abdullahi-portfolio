"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { vision } from "@/lib/data";

export function Vision() {
  return (
    <section id="vision" className="relative py-28 sm:py-32">
      <div className="container-px mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-gold-400/15 bg-gradient-to-br from-navy-800 via-navy-850 to-navy-900 px-8 py-16 sm:px-14 sm:py-20">
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-400/10 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold-300/10 blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10 mx-auto max-w-3xl text-center"
          >
            <Quote className="mx-auto mb-8 text-gold-400/60" size={36} strokeWidth={1.5} />
            <p className="section-eyebrow mb-6">Vision</p>
            <p className="font-display text-2xl italic leading-relaxed text-ink-100 sm:text-3xl">
              {vision.statement}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
