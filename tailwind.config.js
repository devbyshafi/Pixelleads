/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",        // (in case you move later)
    "./components/**/*.{js,jsx,ts,tsx}", // (in case you move later)
  ],
  theme: {
    extend: {
      screens: {
        "3xl": "1800px",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      colors: {
        accent: "#7c8d84",
        brand: "#072f1f",
        "brand-hover": "#0b3b2a",
        teal: {
          300: "#7c8d84",
          400: "#7c8d84",
        },
      },
    },
  },
  plugins: [],
};
