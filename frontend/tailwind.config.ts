import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12253b",
        moss: "#1d4ed8",
        mint: "#e8f0ff",
        sand: "#f4f7fb",
      },
      boxShadow: {
        panel:
          "0 2px 6px rgba(15, 23, 42, 0.04), 0 10px 28px rgba(15, 23, 42, 0.035)",
      },
    },
  },
  plugins: [],
};

export default config;
