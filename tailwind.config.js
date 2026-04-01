/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          500: '#6366f1',
          600: '#4f46e5',
          900: '#1e1b4b',
        },
        surface: {
          DEFAULT: '#0f0f14',
          card: '#1a1a24',
          muted: '#2a2a38',
        },
        accent: {
          green: '#22c55e',
          amber: '#f59e0b',
          rose: '#f43f5e',
          violet: '#a78bfa',
        },
        textcolor: {
          primary: '#f1f5f9',
          secondary: '#94a3b8',
          muted: '#475569',
        },
      },
    },
  },
  plugins: [],
};
