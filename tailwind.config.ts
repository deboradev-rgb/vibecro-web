// frontend/tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Seulement 3 couleurs
        primary: {
          50: '#fef6e6',
          100: '#fdeccc',
          200: '#fbd999',
          300: '#f9c666',
          400: '#f7b333',
          500: '#e38f00',
          600: '#cc8100',
          700: '#b67300',
          800: '#9f6600',
          900: '#885800',
        },
        // Blanc avec dégradés
        white: {
          DEFAULT: '#ffffff',
          50: '#ffffff',
          100: '#f9f9f9',
          200: '#f2f2f2',
          300: '#e6e6e6',
          400: '#d9d9d9',
          500: '#cccccc',
        },
        // Noir avec dégradés
        black: {
          DEFAULT: '#000000',
          50: '#1a1a1a',
          100: '#333333',
          200: '#4d4d4d',
          300: '#666666',
          400: '#808080',
          500: '#999999',
        },
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'primary': '0 10px 30px rgba(227, 143, 0, 0.3)',
        'primary-lg': '0 20px 60px rgba(227, 143, 0, 0.4)',
        'primary-xl': '0 25px 80px rgba(227, 143, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
export default config