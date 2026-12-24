/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#080909',
        surface: '#0B0C0C',
        card: '#161818',
        elevated: '#1D1F1F',
        line: {
          DEFAULT: '#2B2D2D',
          soft: '#222424',
        },
        ink: {
          DEFAULT: '#F4F3EF',
          muted: '#A6A6A2',
          faint: '#6E6F6B',
        },
        accent: {
          DEFAULT: '#D96B57',
          hover: '#E47C68',
          dim: '#B54F3D',
          soft: 'rgba(217,107,87,0.12)',
        },
        ok: { DEFAULT: '#5FA97C', soft: 'rgba(95,169,124,0.14)' },
        warn: { DEFAULT: '#D9A557', soft: 'rgba(217,165,87,0.14)' },
        bad: { DEFAULT: '#D95C5C', soft: 'rgba(217,92,92,0.14)' },
        info: { DEFAULT: '#5C8FD9', soft: 'rgba(92,143,217,0.14)' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
