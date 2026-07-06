"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

export function GlassCard({ children, className, delay = 0, hover = true }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className={cn(
        "glass rounded-2xl p-6 sm:p-8 transition-all duration-300",
        hover && "hover:border-gold-400/30 hover:bg-white/[0.05] hover:-translate-y-1",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
