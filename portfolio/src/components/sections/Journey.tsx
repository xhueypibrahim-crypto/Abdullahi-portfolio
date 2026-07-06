"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, GraduationCap, Award, Compass, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journey } from "@/lib/data";

const icons = [MapPin, MapPin, GraduationCap, Award, Sparkles];

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative py-28 sm:py-32">
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Journey"
          title="A route from Kismayo to a global finance career."
          description="Every stage of this path has been deliberate — a route charted toward becoming a finance leader who gives back to Somalia."
          align="center"
        />

        <div ref={containerRef} className="relative mt-20">
          {/* Route line (desktop) */}
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/[0.06] md:block" />
          <svg
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 md:block"
            width="2"
            height="100%"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="1"
              y1="0"
              x2="1"
              y2="100%"
              stroke="url(#goldLine)"
              strokeWidth="2"
              style={{ pathLength }}
            />
            <defs>
              <linearGradient id="goldLine" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F5EAC5" />
                <stop offset="100%" stopColor="#8A6C18" />
              </linearGradient>
            </defs>
          </svg>

          {/* Route line (mobile) */}
          <div className="pointer-events-none absolute left-6 top-0 h-full w-px bg-gradient-to-b from-gold-200 via-gold-500 to-gold-700/40 md:hidden" />

          <div className="space-y-10 md:space-y-0">
            {journey.map((step, i) => {
              const Icon = icons[i % icons.length];
              const isLeft = i % 2 === 0;
              const isLast = i === journey.length - 1;

              return (
                <div
                  key={step.label}
                  className={`relative flex items-start gap-6 md:grid md:grid-cols-2 md:items-center md:gap-0 ${
                    !isLast ? "md:pb-16" : ""
                  }`}
                >
                  {/* Mobile node */}
                  <div className="relative z-10 shrink-0 md:hidden">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-400/40 bg-navy-800 shadow-gold-sm">
                      <Icon size={18} className="text-gold-400" />
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className={`hidden md:block ${
                      isLeft ? "md:col-start-1 md:pr-14 md:text-right" : "md:col-start-2 md:pl-14"
                    }`}
                  >
                    <JourneyCard label={step.label} description={step.description} align={isLeft ? "right" : "left"} />
                  </motion.div>

                  {/* Center node (desktop) */}
                  <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold-400/50 bg-navy-800 shadow-gold-sm">
                      <Icon size={20} className="text-gold-400" />
                    </div>
                  </div>

                  {/* Mobile content */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex-1 pb-2 md:hidden"
                  >
                    <JourneyCard label={step.label} description={step.description} align="left" />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Destination marker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex justify-center"
        >
          <div className="glass inline-flex items-center gap-3 rounded-full px-6 py-3">
            <Compass size={16} className="text-gold-400" />
            <span className="text-sm text-ink-300">
              Currently charting the next leg: graduate scholarship applications.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function JourneyCard({
  label,
  description,
  align,
}: {
  label: string;
  description: string;
  align: "left" | "right";
}) {
  return (
    <div className={`glass inline-block rounded-2xl p-6 ${align === "right" ? "text-right" : "text-left"} max-w-sm`}>
      <h3 className="font-display text-lg text-ink-100 sm:text-xl">{label}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-400">{description}</p>
    </div>
  );
}
