import type {Config} from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './app/**/*.{ts,tsx,js,jsx}',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        fieldwork: ['var(--fieldwork)', 'sans-serif'],
        roboto: ['var(--roboto)', 'sans-serif'],
        sans: ['var(--roboto)', 'sans-serif'],
      },
      fontSize: {
        lg: ['1.125rem', '1.375rem'],
        md: ['1rem', '1.25rem'],
        sm: ['0.875rem', '1.125rem'],
        xs: ['0.75rem', '1rem'],
      },
      fontWeight: {
        regular: '400',
        bold: '700',
      },

      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          dark: '#1F211F',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
          teal: '#00CCC0',
          purple: '#7885FF',
        },
        warning: {
          DEFAULT: '#F8B900',
        },
        error: {
          DEFAULT: '#E75340',
        },
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
        },
        info: {
          DEFAULT: '#464BB9',
          300: '#C7C9E7',
          100: '#ECEDF7',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {height: '0'},
          to: {height: 'var(--radix-accordion-content-height)'},
        },
        'accordion-up': {
          from: {height: 'var(--radix-accordion-content-height)'},
          to: {height: '0'},
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    plugin(function ({addUtilities, theme}) {
      addUtilities({
        '.display1': {
          fontSize: theme('fontSize.6xl'),
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.display2': {
          fontSize: theme('fontSize.5xl'),
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.h1': {
          fontSize: '2.5rem',
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.h2': {
          fontSize: theme('fontSize.4xl'),
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.h3': {
          fontSize: '1.75rem',
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.h4': {
          fontSize: theme('fontSize.2xl'),
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.h5': {
          fontSize: theme('fontSize.xl'),
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.h6': {
          fontSize: theme('fontSize.lg'),
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.h7': {
          fontSize: theme('fontSize.base'),
          fontFamily: theme('fontFamily.fieldwork'),
          lineHeight: 'auto',
        },
      });
      addUtilities({
        '.link': {
          textDecoration: 'underline',
          color: theme('colors.secondary.purple'),
          cursor: 'pointer',
        },
      });
      addUtilities({
        '.link:hover': {
          textDecoration: 'underline',
          color: theme('colors.primary.dark'),
        },
      });
    }),
  ],
} satisfies Config;

export default config;
