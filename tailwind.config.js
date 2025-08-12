/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'jp-deep-violet': '#4A00E0',
        'jp-bright-purple': '#8E2DE2',
        'jp-dark-bg': '#0f0f1a', // dark background
        'jp-dark-text': '#f4f4f8', // light text for dark background
      },
      backgroundImage: {
        'jp-gradient': 'linear-gradient(to right, #4A00E0, #8E2DE2)',
        'rings-pattern':
          'repeating-radial-gradient(circle at center, rgba(74,0,224,0.15) 0, rgba(74,0,224,0.15) 1px, transparent 1px, transparent 100px)',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-rings': 'pulse-rings 6s ease-in-out infinite',
      },
      keyframes: {
        'pulse-rings': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
};
