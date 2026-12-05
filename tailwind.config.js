/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          50: '#EEF4FF',
          100: '#E0EAFF',
          200: '#C7D6FE',
          300: '#A4BBFC',
          400: '#8198F8',
          500: '#6075F0',
          600: '#4B55E0',
          700: '#1D4ED8',
          800: '#1E3FAF',
          900: '#1E3A8A',
          950: '#172554',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(29, 78, 216, 0.10)',
        lift: '0 20px 45px rgba(29, 78, 216, 0.20)',
        glow: '0 0 40px rgba(2, 132, 199, 0.25)',
      },
    },
  },
  plugins: [],
};
