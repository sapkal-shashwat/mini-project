/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        zeal: {
          bg: '#09061a',
          surface: '#130e2f',
          card: '#19123d',
          border: '#4c2c96',
          purple: '#8b5cf6',
          fuchsia: '#d946ef',
          blue: '#3b82f6',
          cyan: '#22d3ee',
        },
      },
      boxShadow: {
        neon: '0 0 24px rgba(168, 85, 247, 0.35)',
        'neon-strong': '0 0 36px rgba(217, 70, 239, 0.45)',
        'neon-green': '0 0 28px rgba(34, 197, 94, 0.45)',
      },
    },
  },
  plugins: [],
};
