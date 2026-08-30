/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B1018',
          deep: '#0B1018',
          mid: '#151C26',
          soft: '#1C2532',
          line: '#2A3340',
        },
        gold: {
          DEFAULT: '#C9A96E',
          soft: '#D4BC8C',
          dim: '#9C8456',
          deep: '#8A7345',
        },
        ivory: '#F4F1EA',
        muted: '#9CA3AF',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        '2xl': '0.3em',
      },
      maxWidth: {
        editorial: '1400px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        '700': '700ms',
        '1000': '1000ms',
        '1200': '1200ms',
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        lineGrow: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        scrollHint: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '50%': { transform: 'translateY(8px)', opacity: '1' },
        },
      },
      animation: {
        reveal: 'reveal 900ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'line-grow': 'lineGrow 1100ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scroll-hint': 'scrollHint 2200ms ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
