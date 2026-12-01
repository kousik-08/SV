/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#121417",
        gold: "#C99A4E",
        slate: "#2A2E35",
        offwhite: "#F8F7F4",
      },
    },
  },
  plugins: [],
}