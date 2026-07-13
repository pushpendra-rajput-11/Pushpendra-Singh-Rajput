/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A08',
        surface: '#14150F',
        surface2: '#1B1D14',
        line: '#2A2C20',
        olive: {
          DEFAULT: '#6B8E23',
          light: '#8AA83D',
        },
        lime: '#A9C23F',
        bone: '#E8E6DE',
        muted: '#8A8C7C',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(169, 194, 63, 0.35)',
      },
    },
  },
  plugins: [],
}
