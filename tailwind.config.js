/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        destructive: {
          DEFAULT: "#e53e3e", // red button background
          foreground: "#ffffff", // white text
        },
        primary: {
          DEFAULT: "#2563eb",
          foreground: "#ffffff",
        },
        red: {
          DEFAULT: "#e53e3e",
          foreground: "#ffffff",
        },
      },
    },
  },
  plugins: [],
};
