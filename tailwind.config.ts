import type { Config } from 'tailwindcss'

const config = {
  content: ['./src/**/*.{svelte,ts,js}', './stories/**/*.{svelte,ts,js}'],
  theme: {
    extend: {
      colors: {
        // Tesla-inspired dark mode palette
        background: '#030303',
        foreground: '#ffffff',
        'tesla-gray': {
          50: '#f9f9f9',
          100: '#f2f2f2',
          200: '#e5e5e5',
          300: '#d1d1d1',
          400: '#949494',
          500: '#737373',
          600: '#535353',
          700: '#3d3d3d',
          800: '#262626',
          900: '#0f0f0f'
        },
        'tesla-accent': '#3b82f6', // Primary blue
        'tesla-success': '#10b981', // Success green
        'tesla-warning': '#f59e0b', // Warning amber
        'tesla-error': '#ef4444' // Error red
      },
      spacing: {
        '0.5': '2px',
        '1': '4px',
        '1.5': '6px',
        '2': '8px',
        '2.5': '10px',
        '3': '12px',
        '3.5': '14px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '7': '28px',
        '8': '32px'
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px', letterSpacing: '0px' }],
        sm: ['14px', { lineHeight: '20px', letterSpacing: '0px' }],
        base: ['16px', { lineHeight: '24px', letterSpacing: '0px' }],
        lg: ['18px', { lineHeight: '28px', letterSpacing: '0px' }],
        xl: ['20px', { lineHeight: '28px', letterSpacing: '0px' }],
        '2xl': ['24px', { lineHeight: '32px', letterSpacing: '0px' }],
        '3xl': ['30px', { lineHeight: '36px', letterSpacing: '0px' }],
        '4xl': ['36px', { lineHeight: '44px', letterSpacing: '-0.5px' }]
      },
      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800'
      },
      borderRadius: {
        none: '0',
        xs: '2px',
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
        full: '9999px'
      },
      duration: {
        fast: '150ms',
        normal: '300ms',
        slow: '500ms'
      },
      boxShadow: {
        'tesla-sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'tesla-md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'tesla-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'tesla-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
      }
    }
  }
} satisfies Config

export default config
