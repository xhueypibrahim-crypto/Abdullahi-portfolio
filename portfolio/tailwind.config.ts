import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#05070D",
          900: "#0A0E1A",
          850: "#0D1220",
          800: "#0F1526",
          700: "#141B30",
          600: "#1B2440",
          500: "#26314F",
        },
        gold: {
          50: "#FBF6E9",
          100: "#F5EAC5",
          200: "#EEDDA0",
          300: "#E5C158",
          400: "#D4AF37",
          500: "#C9A227",
          600: "#B08A1E",
          700: "#8A6C18",
        },
        ink: {
          100: "#F8F9FC",
          200: "#E7E9F0",
          300: "#C7CCDB",
          400: "#9AA2B8",
          500: "#7C8399",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F5EAC5 0%, #D4AF37 45%, #8A6C18 100%)",
        "navy-radial": "radial-gradient(circle at 50% -20%, #1B2440 0%, #0A0E1A 60%)",
        "grid-glow": "linear-gradient(180deg, rgba(212,175,55,0.08) 0%, rgba(10,14,26,0) 100%)",
      },
      boxShadow: {
        gold: "0 0 40px -8px rgba(212,175,55,0.35)",
        "gold-sm": "0 0 20px -6px rgba(212,175,55,0.4)",
        glass: "0 8px 32px 0 rgba(0,0,0,0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "spin-slow": "spin-slow 20s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
