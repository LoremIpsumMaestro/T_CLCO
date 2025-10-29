/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          blue: '#2563eb',
          red: '#dc2626',
          orange: '#f97316',
          yellow: '#eab308',
          green: '#16a34a',
          gray: '#6b7280',
        },
      },
    },
  },
  plugins: [],
}

