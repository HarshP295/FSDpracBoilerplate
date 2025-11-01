/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': {
          DEFAULT: '#F5EFE6',
          light: '#F5EFE6',
        },
        'tan': {
          DEFAULT: '#E8DFCA',
          light: '#E8DFCA',
        },
        'blue': {
          DEFAULT: '#6D94C5',
          light: '#CBDCEB',
        },
      },
    },
  },
  plugins: [],
}
