/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          black: '#111111',
          cyan: '#22d3ee',
          lime: '#bef264',
          blue: '#7dd3fc',
          gray: '#f3f4f6',
        }
      },
      animation: {
        'marquee': 'marquee 50s linear infinite',
        'gradient-x': 'gradient-x 10s ease infinite', // New smooth color shuffle
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        // This moves the background position to create the color shuffle effect
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
      }
    },
  },
  plugins: [
    require('lightswind/plugin'),],
}