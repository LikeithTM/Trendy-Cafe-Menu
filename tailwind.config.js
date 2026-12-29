/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#110C0A',
        espresso: {
          DEFAULT: '#18110E',
          soft: '#231916',
        },
        parchment: {
          DEFAULT: '#F5EFE6',
          deep: '#EBE2D4',
          border: '#D8CBB8',
        },
        burgundy: {
          DEFAULT: '#5B2328',
          dark: '#3D1519',
          light: '#762F35',
        },
        terracotta: {
          DEFAULT: '#B84A39',
          light: '#D06351',
        },
        gold: {
          DEFAULT: '#E5A93B',
          soft: '#F2C76B',
        },
        veg: {
          DEFAULT: '#2E7D4F',
          light: '#3E9B64',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
