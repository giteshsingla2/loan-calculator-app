/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'primary': '#024731',
        'secondary': '#FFD700',
        'background': '#F3F4F6',
        'card': '#FFFFFF',
        'text-primary': '#000000',
        'text-secondary': '#4B5563',
      },
    },
  },
  plugins: [],
}

