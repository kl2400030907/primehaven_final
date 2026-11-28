/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#d9e2f1',
          200: '#b3c5e3',
          300: '#7e9bce',
          400: '#4a6faf',
          500: '#2d4f8e',
          600: '#1f3a6e',
          700: '#172c54',
          800: '#101f3c',
          900: '#0a162c',
          950: '#070f20',
        },
        teal: {
          50: '#effcf9',
          100: '#cbf7ef',
          200: '#98eee0',
          300: '#5ddbcc',
          400: '#2bbab3',
          500: '#149b94',
          600: '#0d7d77',
          700: '#0e645f',
          800: '#11514d',
          900: '#124340',
          950: '#042623',
        },
        success: {
          50: '#ecfdf5',
          100: '#d1fae5',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(16,31,60,0.08), 0 1px 2px -1px rgba(16,31,60,0.06)',
        cardhover: '0 10px 30px -10px rgba(16,31,60,0.18)',
        glow: '0 0 0 3px rgba(43,186,179,0.25)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-out',
        slideIn: 'slideIn 0.25s ease-out',
      },
    },
  },
  plugins: [],
}
