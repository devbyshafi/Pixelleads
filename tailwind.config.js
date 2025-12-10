/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",        // (in case you move later)
    "./components/**/*.{js,jsx,ts,tsx}", // (in case you move later)
  ],
  theme: {
    extend: {
      colors: {
        accent: "#7c8d84",
        brand: "#072f1f",
        "brand-hover": "#0b3b2a",
        teal: {
          300: "#7c8d84",
          400: "#7c8d84",
        },
      },
      keyframes: {
        "page-title": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "page-title": "page-title 0.6s ease 0.05s both",
      },
    },
  },
  plugins: [],
};
