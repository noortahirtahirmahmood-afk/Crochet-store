import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        offwhite: "#FFFDF9",
        nude: "#FDF6F0",
        "rose-gold": "#B76E79",
        blush: "#E8C5C8",
        beige: "#F5EBE6",
        mocha: "#4A3E3D",
        taupe: "#8C6D68",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(183, 110, 121, 0.1)",
        card: "0 8px 32px -8px rgba(74, 62, 61, 0.12)",
        glow: "0 0 0 2px rgba(232, 197, 200, 0.6), 0 8px 24px -4px rgba(183, 110, 121, 0.2)",
        float: "0 12px 40px -8px rgba(74, 62, 61, 0.18)",
      },
      animation: {
        float: "float 5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
