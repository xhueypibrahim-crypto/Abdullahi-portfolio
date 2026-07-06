"use client";

import {
  LineChart,
  Smartphone,
  BarChart3,
  Landmark,
  Cpu,
  Lightbulb,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { research } from "@/lib/data";

const icons = [LineChart, Smartphone, BarChart3, Landmark, Cpu, Lightbulb];

export function Research() {
  return (
    <section id="research" className="relative py-28 sm:py-32">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Research Interests"
          title="Where finance meets technology and policy."
          description="Areas of inquiry that shape how I think about Somalia's economic future."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {research.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <GlassCard key={item.title} delay={i * 0.08} className="group">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06] transition-colors duration-300 group-hover:bg-gold-400/[0.12]">
                  <Icon size={20} className="text-gold-400" />
                </div>
                <h3 className="font-display text-lg text-ink-100">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-400">
                  {item.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
