/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Commissioner', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
      },
      colors: {
        mood: {
          black:   '#0A0A0A',
          charcoal:'#111111',
          surface: '#1A1A1A',
          border:  '#2A2A2A',
          muted:   '#3A3A3A',
          ash:     '#888888',
          smoke:   '#BBBBBB',
          ivory:   '#F0EDE6',
          amber:   '#D4841A',
          gold:    '#E9A83A',
          'amber-dim': '#8B5410',
        },
      },
      screens: {
        xs: '375px',
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      letterSpacing: {
        'ultra': '0.3em',
        'widest': '0.2em',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'slide-in': 'slideIn 0.3s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
