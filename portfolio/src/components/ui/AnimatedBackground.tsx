"use client";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base radial wash */}
      <div className="absolute inset-0 bg-navy-radial" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D4AF37 1px, transparent 1px), linear-gradient(to bottom, #D4AF37 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, black 20%, transparent 75%)",
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-gold-400/[0.12] blur-[120px] animate-float" />
      <div
        className="absolute top-1/3 right-[10%] h-[320px] w-[320px] rounded-full bg-gold-300/[0.08] blur-[100px] animate-float"
        style={{ animationDelay: "1.5s" }}
      />
      <div className="absolute bottom-0 left-[10%] h-[280px] w-[280px] rounded-full bg-navy-500/[0.35] blur-[100px] animate-pulse-glow" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-900" />
    </div>
  );
}
