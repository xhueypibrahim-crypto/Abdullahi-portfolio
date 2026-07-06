"use client";

import { motion } from "framer-motion";
import { LineChart, Cpu, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { skills } from "@/lib/data";

const categoryIcons: Record<string, React.ElementType> = {
  Finance: LineChart,
  Technology: Cpu,
  Professional: Users,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit built for finance in a digital world."
          description="A blend of core financial discipline, technical literacy, and the professional judgment to apply both."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {Object.entries(skills).map(([category, items], i) => {
            const Icon = categoryIcons[category] ?? LineChart;
            return (
              <GlassCard key={category} delay={i * 0.1}>
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06]">
                  <Icon size={20} className="text-gold-400" />
                </div>
                <h3 className="font-display text-xl text-ink-100">{category}</h3>
                <ul className="mt-5 space-y-3">
                  {items.map((skill) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="flex items-center gap-3 text-sm text-ink-400"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
