"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="relative py-28 sm:py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Education"
          title="An academic path across two countries."
          description="From foundational schooling in Kismayo to a Bachelor of Commerce abroad, each stage built toward a single discipline: finance."
        />

        <div className="mt-14 space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass group relative overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:border-gold-400/30 sm:p-9"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06]">
                    <GraduationCap size={22} className="text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-ink-100 sm:text-2xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-2 text-ink-400">{edu.degree}</p>
                    <div className="mt-3 flex items-center gap-1.5 text-sm text-ink-500">
                      <MapPin size={14} />
                      {edu.location}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 rounded-xl border border-gold-400/20 bg-gold-400/[0.05] px-5 py-3 text-left sm:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gold-400/80">
                    {edu.period}
                  </p>
                  <p className="mt-1 font-display text-lg text-gold-200">
                    {edu.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
