/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          50:  '#fdf2f2',
          100: '#fde8e8',
          200: '#fbd5d5',
          300: '#f8b4b4',
          400: '#f98080',
          500: '#8B1A1A',
          600: '#7B1515',
          700: '#6B1010',
          800: '#5A0D0D',
          900: '#4A0A0A',
          DEFAULT: '#8B1A1A',
        },
        gold: {
          50:  '#fffdf0',
          100: '#fffacc',
          200: '#fff399',
          300: '#ffe866',
          400: '#FFD700',
          500: '#D4AF37',
          600: '#B8960C',
          700: '#9A7D0A',
          800: '#7D6608',
          900: '#5F4D06',
          DEFAULT: '#D4AF37',
        },
        cream: {
          50:  '#FDFBF7',
          100: '#FAF6EE',
          200: '#F5EDD8',
          300: '#EFE3C2',
          400: '#E8D9AC',
          DEFAULT: '#FAF6EE',
        },
        charcoal: {
          DEFAULT: '#2C2C2C',
          light: '#3D3D3D',
          dark: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backgroundImage: {
        'marawa-gradient': 'linear-gradient(135deg, #8B1A1A 0%, #2C2C2C 50%, #D4AF37 100%)',
        'hero-gradient': 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)',
      },
    },
  },
  plugins: [],
}
