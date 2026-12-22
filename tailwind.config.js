/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "rgb(var(--rgb-navy) / <alpha-value>)",
          darker: "rgb(var(--rgb-navy-darker) / <alpha-value>)",
          lighter: "rgb(var(--rgb-navy-lighter) / <alpha-value>)",
        },
        gold: {
          DEFAULT: "rgb(var(--rgb-gold) / <alpha-value>)",
          light: "rgb(var(--rgb-gold-light) / <alpha-value>)",
          dark: "rgb(var(--rgb-gold-dark) / <alpha-value>)",
          border: "var(--color-border)",
        },
        cream: "rgb(var(--rgb-cream) / <alpha-value>)",
        text: {
          dark: "var(--color-text-dark)",
          muted: "var(--color-text-muted)",
          light: "var(--color-text-light)",
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', "Georgia", "serif"],
        script: ['"Dancing Script"', "cursive"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "var(--gradient-gold)",
      },
      maxWidth: {
        container: "80rem",
      },
    },
  },
  plugins: [],
};