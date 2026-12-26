import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/utils/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142B49',
          50: '#EEF2F7',
          100: '#D4DFEC',
          600: '#1D3E69',
          700: '#142B49',
          800: '#0E1F36',
          900: '#091525',
        },
        gold: {
          DEFAULT: '#C5A15A',
          50: '#FAF6ED',
          100: '#F2E8D2',
          200: '#E5D1A5',
          500: '#C5A15A',
          600: '#B08B42',
          700: '#8E6E30',
        },
        ivory: {
          DEFAULT: '#F8F5ED',
          50: '#FCFBF7',
          100: '#F8F5ED',
          200: '#EFE8D8',
        },
        forest: {
          DEFAULT: '#263C32',
          50: '#EDF3F0',
          600: '#314E41',
          700: '#263C32',
          800: '#1B2B24',
        },
        charcoal: {
          DEFAULT: '#343A40',
          400: '#6C757D',
          500: '#495057',
          700: '#343A40',
          800: '#212529',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        heading: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(20, 43, 73, 0.06), 0 2px 8px -2px rgba(20, 43, 73, 0.04)',
        elevated: '0 12px 32px -4px rgba(20, 43, 73, 0.10)',
      },
    },
  },
  plugins: [],
};

export default config;
