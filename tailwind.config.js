/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F7F5',
        ink: '#14171A',
        slate: '#6B6F76',
        line: '#E2E1DC',
        pine: '#2D5F4C',
        amber: '#B8862E',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        content: '52rem',
      },
    },
  },
  plugins: [],
}
