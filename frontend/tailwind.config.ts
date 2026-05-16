import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#07121a",
        panel: "#0d1b24",
        panelAlt: "#122633",
        line: "#1d3747",
        neon: "#5be7ff",
        accent: "#80ffb5",
        hazard: {
          normal: "#4ade80",
          warning: "#facc15",
          critical: "#fb923c",
          emergency: "#ef4444"
        }
      },
      fontFamily: {
        display: ["Rajdhani", "sans-serif"],
        body: ["Space Grotesk", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 18px rgba(91, 231, 255, 0.2)",
        danger: "0 0 24px rgba(239, 68, 68, 0.35)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(91,231,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(91,231,255,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;

