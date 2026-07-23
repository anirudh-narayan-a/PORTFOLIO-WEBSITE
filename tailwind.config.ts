import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#070506",
          soft: "#10080A",
          raised: "#180A0E",
          card: "#211014",
        },
        signal: {
          DEFAULT: "#FF334F",
          dim: "#C91735",
          glow: "#FF8A9B",
          soft: "rgba(255,51,79,0.09)",
        },
        violet: {
          DEFAULT: "#FF5A36",
          dim: "#C62A18",
          glow: "#FFB09F",
          soft: "rgba(255,90,54,0.09)",
        },
        amber: {
          DEFAULT: "#FFB06A",
          soft: "rgba(255,176,106,0.09)",
        },
        ink: {
          DEFAULT: "#F1F5F9",
          muted: "#B7A2A7",
          faint: "#756367",
        },
        border: {
          DEFAULT: "rgba(255,203,210,0.10)",
          strong: "rgba(255,203,210,0.18)",
          glow: "rgba(255,51,79,0.32)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "sans-serif"],
      },
      backgroundImage: {
        "mesh-1":
          "radial-gradient(at 40% 20%, #A78BFA18 0px, transparent 50%), radial-gradient(at 80% 0%, #38BDF814 0px, transparent 50%), radial-gradient(at 0% 50%, #A78BFA0E 0px, transparent 50%)",
        "mesh-2":
          "radial-gradient(at 0% 0%, #38BDF80C 0px, transparent 50%), radial-gradient(at 50% 100%, #A78BFA14 0px, transparent 50%)",
        "gradient-cta":
          "linear-gradient(135deg, #38BDF8 0%, #A78BFA 100%)",
        "gradient-title":
          "linear-gradient(110deg, #F1F5F9 10%, #7DD3FC 42%, #A78BFA 78%, #F1F5F9 100%)",
      },
      keyframes: {
        "scan-sweep": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(300%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "aurora-drift": {
          "0%": { transform: "translate(0%, 0%) rotate(0deg)" },
          "33%": { transform: "translate(5%, 8%) rotate(5deg)" },
          "66%": { transform: "translate(-3%, 4%) rotate(-3deg)" },
          "100%": { transform: "translate(0%, 0%) rotate(0deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "border-spin": {
          "100%": { transform: "rotate(360deg)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        orb: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "25%": { transform: "translate(6%,10%) scale(1.05)" },
          "50%": { transform: "translate(-4%, 6%) scale(0.97)" },
          "75%": { transform: "translate(8%, -4%) scale(1.03)" },
        },
      },
      animation: {
        "scan-sweep": "scan-sweep 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "aurora-drift": "aurora-drift 24s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "border-spin": "border-spin 4s linear infinite",
        flicker: "flicker 4s ease-in-out infinite",
        orb: "orb 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
