/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { 500: '#4f46e5', 600: '#4338ca' }
      }
    }
  },
  plugins: []
};