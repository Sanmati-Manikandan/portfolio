/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        portfolio: {
          bg: '#e7e6fc',
          bgDark: '#0e1118',
          cardDark: '#161b26',
          cardDarkHover: '#1d2332',
          borderDark: '#283144',
          mint: '#A7F3D0',
          lavender: '#DDD6FE',
          sky: '#BAE6FD',
          peach: '#FED7AA',
          rose: '#FECDD3',
          slate: '#334155',
          navy: '#1e293b',
          charcoal: '#1e212d',
          purple: '#4c1d95',
          textMuted: '#64748b',
          textMutedDark: '#94a3b8',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 25px -5px rgba(120, 110, 180, 0.12), 0 8px 10px -6px rgba(120, 110, 180, 0.08)',
        'soft-lg': '0 20px 35px -10px rgba(120, 110, 180, 0.2), 0 10px 15px -5px rgba(120, 110, 180, 0.1)',
        'soft-dark': '0 10px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.3)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}

