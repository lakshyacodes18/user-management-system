/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F5F6F3",
        ink: "#16221B",
        muted: "#5B675E",
        line: "#DCDFD6",
        primary: {
          DEFAULT: "#1F6F50",
          dark: "#14503A",
          light: "#E7F1EB",
        },
        accent: {
          DEFAULT: "#D98E3B",
          dark: "#B8722A",
          light: "#FBEEDD",
        },
        danger: {
          DEFAULT: "#B3432B",
          light: "#FBEAE6",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22, 34, 27, 0.04), 0 8px 24px -12px rgba(22, 34, 27, 0.12)",
        lift: "0 12px 32px -12px rgba(22, 34, 27, 0.22)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        spin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.35s ease-out",
      },
    },
  },
  plugins: [],
};
