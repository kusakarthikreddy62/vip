/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          50: '#eef2fb',
          100: '#d7e0f5',
          200: '#aec0ea',
          300: '#7f9bdc',
          400: '#4f6fc9',
          500: '#2f4bb0',
          600: '#1e3a8a',
          700: '#182f70',
          800: '#14265c',
          900: '#0e1a40',
          950: '#0b1220'
        },
        gold: {
          50: '#fdf9ec',
          100: '#faf0cc',
          200: '#f3dd8e',
          300: '#e9c75c',
          400: '#dfb43e',
          500: '#d4af37',
          600: '#b6912a',
          700: '#8f7020',
          800: '#6e561a',
          900: '#4d3c12'
        },
        ink: {
          50: '#f6f7f9',
          100: '#e9ebf0',
          400: '#6b7280',
          600: '#3f4451',
          800: '#1f2430',
          900: '#151922'
        }
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        card: '0 1px 2px rgba(14,26,64,0.04), 0 8px 24px -8px rgba(14,26,64,0.10)',
        seal: '0 6px 18px -4px rgba(212,175,55,0.45)'
      },
      backgroundImage: {
        'royal-gradient': 'linear-gradient(135deg, #14265c 0%, #1e3a8a 55%, #2f4bb0 100%)',
        'gold-gradient': 'linear-gradient(135deg, #f3dd8e 0%, #d4af37 60%, #b6912a 100%)'
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } }
      },
      animation: {
        fadeUp: 'fadeUp 0.45s ease both',
        shimmer: 'shimmer 2.5s linear infinite'
      }
    }
  },
  plugins: []
}
