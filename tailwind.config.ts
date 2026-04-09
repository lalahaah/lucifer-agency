import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#000000",
        white: "#FFFFFF",
        ivory: "#FFFAF0",
        gray: {
          50: "#F9F9F9",
          100: "#F5F5F5",
          200: "#EEEEEE",
          400: "#999999",
          600: "#666666",
          900: "#1A1A1A",
        },
      },
      spacing: {
        "safe-x": "clamp(1.5rem, 5vw, 3.75rem)",
      },
      fontSize: {
        xs: ["0.875rem", { lineHeight: "1.25rem" }],
        sm: ["1rem", { lineHeight: "1.5rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["2rem", { lineHeight: "2.5rem" }],
        "4xl": ["2.5rem", { lineHeight: "3rem" }],
        "5xl": ["3rem", { lineHeight: "3.5rem" }],
        "6xl": ["3.5rem", { lineHeight: "4rem" }],
        "7xl": ["4.5rem", { lineHeight: "5.5rem" }],
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-pretendard)", "system-ui"],
      },
      animation: {
        "scroll-left": "scroll-left 25s linear infinite",
      },
      keyframes: {
        "scroll-left": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
