/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bhh: {
          navy: '#102A43',
          blue: '#0B5CAD',
          light: '#EAF4FF',
          red: '#C62828',
          green: '#0F8A5F'
        }
      }
    }
  },
  plugins: []
};
