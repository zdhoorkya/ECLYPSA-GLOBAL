import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        tablet: "768px",
        desktop: "1024px",
      },
      colors: {
        ink: "#050505",
        paper: "#ffffff",
        mist: "#f3f3f0",
        line: "#deded9",
      },
      letterSpacing: {
        micro: "0.16em",
      },
    },
  },
  plugins: [],
};

export default config;
