import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Vercel-inspired neutrals
        neutral: {
          0: '#ffffff',
          50: '#fafafa',
          100: '#ebebeb',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#808080',
          600: '#4d4d4d',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        // Stripe-inspired accents
        brand: {
          purple: '#533afd',
          'purple-hover': '#4434d4',
          'purple-light': '#b9b9f9',
          'purple-pale': '#ebf5ff',
          navy: '#061b31',
          'dark-navy': '#1c1e54',
          ruby: '#ea2261',
          magenta: '#f96bee',
          teal: '#0072f5',
        },
        // Semantic colors
        success: {
          500: '#15be53',
          600: '#108c3d',
        },
        warning: {
          500: '#9b6829',
        },
        error: {
          500: '#ea2261',
        },
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        'display-hero': ['3rem', { lineHeight: '1.0', letterSpacing: '-2.4px', fontWeight: '600' }],
        'display-large': ['2.5rem', { lineHeight: '1.15', letterSpacing: '-1.4px', fontWeight: '300' }],
        'section-heading': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-1.28px', fontWeight: '600' }],
        'sub-heading-lg': ['2rem', { lineHeight: '1.25', letterSpacing: '-0.96px', fontWeight: '600' }],
        'sub-heading': ['1.5rem', { lineHeight: '1.33', letterSpacing: '-0.64px', fontWeight: '600' }],
        'card-title': ['1.5rem', { lineHeight: '1.33', letterSpacing: '-0.96px', fontWeight: '600' }],
        'body-lg': ['1.25rem', { lineHeight: '1.8', fontWeight: '400' }],
        'body': ['1.125rem', { lineHeight: '1.56', fontWeight: '400' }],
        'body-sm': ['1rem', { lineHeight: '1.5', fontWeight: '400' }],
        'button': ['0.875rem', { lineHeight: '1.43', fontWeight: '500' }],
        'button-sm': ['0.875rem', { lineHeight: '1.0', fontWeight: '400' }],
        'caption': ['0.75rem', { lineHeight: '1.33', fontWeight: '400' }],
        'micro-badge': ['0.4375rem', { lineHeight: '1.0', fontWeight: '700', textTransform: 'uppercase' }],
        'mono-body': ['1rem', { lineHeight: '1.5', fontWeight: '400' }],
        'mono-caption': ['0.8125rem', { lineHeight: '1.54', fontWeight: '500' }],
        'mono-small': ['0.75rem', { lineHeight: '1.0', fontWeight: '500', textTransform: 'uppercase' }],
      },
      spacing: {
        '1px': '1px',
        '2px': '2px',
        '3px': '3px',
        '4px': '4px',
        '5px': '5px',
        '6px': '6px',
        '8px': '8px',
        '10px': '10px',
        '12px': '12px',
        '14px': '14px',
        '16px': '16px',
        '18px': '18px',
        '20px': '20px',
        '32px': '32px',
        '36px': '36px',
        '40px': '40px',
      },
      borderRadius: {
        'micro': '2px',
        'subtle': '4px',
        'standard': '6px',
        'comfortable': '8px',
        'image': '12px',
        'large': '64px',
        'xl': '100px',
        'pill': '9999px',
      },
      boxShadow: {
        'border': '0 0 0 1px rgba(0, 0, 0, 0.08)',
        'border-light': '0 0 0 1px rgb(235, 235, 235)',
        'subtle': '0 2px 2px rgba(0, 0, 0, 0.04)',
        'card': '0 0 0 1px rgba(0, 0, 0, 0.08), 0 2px 2px rgba(0, 0, 0, 0.04), 0 8px 8px -8px rgba(0, 0, 0, 0.04), 0 0 0 1px #fafafa',
        'card-hover': '0 0 0 1px rgba(0, 0, 0, 0.12), 0 4px 4px rgba(0, 0, 0, 0.06), 0 16px 16px -8px rgba(0, 0, 0, 0.06), 0 0 0 1px #fafafa',
        'stripe-ambient': 'rgba(23,23,23,0.06) 0px 3px 6px',
        'stripe-standard': 'rgba(23,23,23,0.08) 0px 15px 35px',
        'stripe-elevated': 'rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.1) 0px 18px 36px -18px',
        'stripe-deep': 'rgba(3,3,39,0.25) 0px 14px 21px -14px, rgba(0,0,0,0.1) 0px 8px 17px -8px',
        'focus': '0 0 0 2px hsla(212, 100%, 48%, 1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '200ms',
        'slow': '300ms',
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-up': 'slideUp 300ms ease-out-expo',
        'slide-down': 'slideDown 300ms ease-out-expo',
        'slide-left': 'slideLeft 300ms ease-out-expo',
        'slide-right': 'slideRight 300ms ease-out-expo',
        'scale-in': 'scaleIn 200ms ease-spring',
        'spin-slow': 'spin 3s linear infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}

export default config