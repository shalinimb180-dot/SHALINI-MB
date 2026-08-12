export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#0b1120',
        surface2: '#10192e',
        electric: '#6b6dff',
        violet: '#8c4dff',
        aqua: '#3ad4ff'
      },
      boxShadow: {
        glow: '0 30px 80px rgba(35, 107, 255, 0.18)',
        soft: '0 20px 50px rgba(0, 0, 0, 0.35)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top left, rgba(107,109,255,0.18), transparent 35%), radial-gradient(circle at bottom right, rgba(138,77,255,0.16), transparent 30%)'
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        fadeUp: 'fadeUp 0.9s ease forwards'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};
