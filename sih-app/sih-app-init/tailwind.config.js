/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class', // <-- enable class-based dark mode
  theme: {
    extend: {
      colors: {
        darkBg: '#1f2937',       // greyish dark background
        darkCard: '#2c3e50',     // darker card background
        darkText: '#e2e8f0',     // light text for dark mode
        darkButton: '#2563eb',   // dark blue button
      },
    },
  },
  plugins: [],
};
