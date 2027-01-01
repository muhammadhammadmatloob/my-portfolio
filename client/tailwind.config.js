/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        space: '#030817',
        nebula: '#080F25',
        violetGlow: '#8B5CF6',
        electric: '#2563EB',
        cyanGlow: '#22D3EE',
        starlight: '#F8FAFC',
        moon: '#A5B4CC'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px rgba(139,92,246,.35)',
        cyanGlow: '0 0 32px rgba(34,211,238,.28)'
      }
    }
  },
  plugins: []
};
