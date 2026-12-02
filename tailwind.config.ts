import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#23211F",
        ink: "#1F1D1C",
        rich: "#211F1E",
        silver: "#ABA9AA",
        warm: "#4A4646",
        ivory: "#F5F2EF",
        champagne: "#C9BDB5",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { label: "0.28em", wide2: "0.18em" },
      backgroundImage: {
        "grad-charcoal": "linear-gradient(135deg, #23211F, #1F1D1C, #211F1E)",
        "grad-metal": "linear-gradient(135deg, #4A4646, #ABA9AA, #4A4646)",
        "grad-soft": "linear-gradient(135deg, #211F1E, #4A4646, #23211F)",
      },
    },
  },
  plugins: [],
};
export default config;
