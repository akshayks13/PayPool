import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#182438",
        moss: "#3154ce",
        mint: "#edf2ff",
        sand: "#f7f8fa",
        blue: {
          50: "#f1f4ff",
          100: "#e4eaff",
          200: "#c7d4fb",
          300: "#a1b5f4",
          400: "#7695ed",
          500: "#5074df",
          600: "#385bd4",
          700: "#2947b8",
          800: "#263d90",
          900: "#24366e",
          950: "#15214a",
        },
        slate: {
          50: "#f7f8fa",
          100: "#eff1f5",
          200: "#e2e6ed",
          300: "#d0d7e2",
          400: "#8c99ad",
          500: "#65738b",
          600: "#4a5a71",
          700: "#354359",
          800: "#243248",
          900: "#182438",
          950: "#0c1423",
        },
      },
      boxShadow: {
        panel:
          "0 1px 2px rgba(25, 38, 57, .035), 0 3px 10px rgba(25, 38, 57, .025)",
        float:
          "0 5px 12px rgba(25, 38, 57, .06), 0 24px 70px rgba(25, 38, 57, .10)",
      },
    },
  },
  plugins: [],
};

export default config;
