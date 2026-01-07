/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'academy-blue': '#1e3a8a', // Dark blue from logo
        'academy-green': '#84cc16', // Lime green from logo
      },
    },
  },
  plugins: [],
}