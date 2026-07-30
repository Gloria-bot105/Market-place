import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rose: {
          50: "#fdf2f6",
          600: "#c2477a",
          700: "#a3355f",
        },
      },
    },
  },
  plugins: [],
};

export default config;
