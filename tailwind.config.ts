import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#030102", green: "#66B51F", olive: "#4F9724", silver: "#DFE3DD", gold: "#D2CA88" },
    fontFamily: { display: ["var(--font-space)", "sans-serif"], sans: ["var(--font-inter)", "sans-serif"] },
  } },
  plugins: [],
} satisfies Config;
