import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx,js,jsx}', './components/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: { 50: '#fdf6f4', 100: '#f9ebe6', 200: '#f2d5cc', 300: '#e8b5a6', 400: '#d98e7a', 500: '#c96e54', 600: '#b55a42', 700: '#964838', 800: '#7d3d32', 900: '#68352d' },
        champagne: { 50: '#fdfcfa', 100: '#faf6ef', 200: '#f3eadc', 300: '#e8d9c2', 400: '#d6bf9e', 500: '#c4a57c', 600: '#b08f64', 700: '#947451', 800: '#7a6048', 900: '#65503e' },
        ivory: { 50: '#fefefe', 100: '#fdfcfa', 200: '#faf7f2', 300: '#f4efe6', 400: '#ece4d6', 500: '#e0d4c2', 600: '#d4c4ad', 700: '#c4b098', 800: '#b09a82', 900: '#96836d' },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        display: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
