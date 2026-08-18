import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens — grounded in roofing materials, not template defaults.
        slate: {
          950: "#10151B", // deep slate roof at dusk
          900: "#161D25",
          800: "#1E2833",
          700: "#2B3946",
          600: "#3E505F",
        },
        paper: {
          DEFAULT: "#F1EEE7", // warm mortar gray, not cream
          dim: "#E7E2D8",
        },
        copper: {
          DEFAULT: "#B5622C", // standing-seam copper accent
          light: "#CC7A45",
          dark: "#8F4A20",
        },
        steel: {
          DEFAULT: "#3D6C87", // slate-blue metal roofing accent
          light: "#5A8AA3",
          dark: "#2A4E63",
        },
        signal: {
          DEFAULT: "#C2410C", // urgent CTA / lead alerts
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "roof-cut": "linear-gradient(115deg, transparent 49.3%, currentColor 49.3%, currentColor 50.7%, transparent 50.7%)",
      },
      boxShadow: {
        panel: "0 20px 60px -20px rgba(16, 21, 27, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
