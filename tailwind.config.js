/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F5EF",
        champagne: "#D6BD91",
        beige: "#E8DED0",
        charcoal: "#242321",
        obsidian: "#151515",
        gold: "#B69A68",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', '"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};