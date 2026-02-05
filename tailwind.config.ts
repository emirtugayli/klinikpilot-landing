import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0b397b",
          secondary: "#2f88b7"
        }
      },
      maxWidth: {
        content: "72rem"
      },
      boxShadow: {
        subtle: "0 10px 30px rgba(15, 23, 42, 0.06)"
      },
      borderRadius: {
        xl: "0.9rem"
      }
    }
  },
  plugins: []
};

export default config;

