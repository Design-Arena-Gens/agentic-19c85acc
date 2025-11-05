import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/features/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "facebook-blue": "#0866ff",
        "facebook-dark": "#050505"
      },
      boxShadow: {
        card: "0 12px 32px -12px rgba(5, 5, 5, 0.35)"
      },
      backgroundImage: {
        "story-gradient": "linear-gradient(180deg, rgba(0,0,0,0) 25%, rgba(0,0,0,0.85) 100%)"
      }
    }
  },
  plugins: []
};

export default config;
