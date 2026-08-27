/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f7ff",
          100: "#e6ecff",
          500: "#3b5bfd",
          600: "#2f47d6",
          900: "#131a3d",
        },
      },
    },
  },
  plugins: [],
};