/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1F3A",
          darker: "#071428",
          lighter: "#12315C",
        },
        gold: {
          DEFAULT: "#C9A24D",
          light: "#E6C27A",
          dark: "#A8812F",
          border: "rgba(201, 162, 77, 0.35)",
        },
        cream: "#FAF7F0",
        text: {
          dark: "#0B1F3A",
          muted: "#5B6575",
          light: "#FFFFFF",
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E6C27A, #C9A24D)",
      },
      maxWidth: {
        "container": "80rem",
      },
    },
  },
  plugins: [],
};
