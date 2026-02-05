/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cute, friendly color palette - Blue/Cyan theme
        primary: {
          DEFAULT: '#60A5FA', // Soft blue
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        cyan: {
          DEFAULT: '#22D3EE',
          50: '#ECFEFF',
          100: '#CFFAFE',
          200: '#A5F3FC',
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
          700: '#0E7490',
          800: '#155E75',
          900: '#164E63',
        },
        // Backgrounds
        bg: {
          DEFAULT: '#FFFFFF',
          soft: '#F0F9FF', // Very light blue
          card: '#FFFFFF',
        },
        // Text
        text: {
          primary: '#1E293B',
          secondary: '#64748B',
          light: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(59, 130, 246, 0.1)',
        'soft-lg': '0 4px 16px rgba(59, 130, 246, 0.15)',
        'soft-xl': '0 8px 24px rgba(59, 130, 246, 0.2)',
        'glow': '0 0 20px rgba(96, 165, 250, 0.3)',
      },
    },
  },
  plugins: [],
}

