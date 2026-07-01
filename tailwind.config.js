/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "false",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        deepblue: "#0F0440",
        bloodred: "#E50600",
        parrotgreen: "#55E59A",
        basicwhite: "#FFFFFF",
        naranga: "#F97316",
      },
      fontFamily: {
        paul: ['PaulGrotesk', 'sans-serif'],
      },
      zIndex: {
        30: "1000",
      },
      keyframes: {
        slideInLeft: {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        scroll: {
    "0%": { transform: "translateX(0)" },
    "100%": { transform: "translateX(-33.333%)" },
  },
      },
      animation: {
        slideInLeft: "slideInLeft 0.5s ease-out forwards",
  slideInRight: "slideInRight 0.5s ease-out forwards",

  /* Infinite partner scroll */
  scroll: "scroll 25s linear infinite",
      },
    },
  },
  plugins: [],
};


