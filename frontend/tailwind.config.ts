import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#F4F6F8",
          100: "#E6EBF0",
          200: "#C9D3DE",
          300: "#9FB0C1",
          400: "#6E8397",
          500: "#4C6579",
          600: "#2A5470",
          700: "#1A3A55",
          800: "#0F2A40",
          900: "#0B2545"
        },
        orange: {
          50: "#FFF3EC",
          100: "#FFE1CE",
          200: "#FFC29D",
          300: "#FF9E67",
          400: "#FB7D3B",
          500: "#F46A25",
          600: "#D2521A",
          700: "#A53F14"
        },
        mist: "#F4F6F8"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-sans)", "var(--font-inter)", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "gradient-hero": "linear-gradient(135deg, #2A5470 0%, #4C7D9B 100%)",
        "gradient-ink": "linear-gradient(135deg, #0B2545 0%, #1A3A55 60%, #2A5470 100%)",
        "gradient-orange": "linear-gradient(135deg, #F46A25 0%, #FB7D3B 100%)",
        noise:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/></svg>\")"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px -10px rgba(11,37,69,0.35)",
        "glow-orange": "0 0 0 1px rgba(244,106,37,0.18), 0 10px 40px -8px rgba(244,106,37,0.55)",
        soft: "0 10px 30px -12px rgba(11,37,69,0.2)",
        card: "0 1px 2px rgba(11,37,69,0.04), 0 12px 40px -16px rgba(11,37,69,0.18)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "fade-up": "fade-up 0.6s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
