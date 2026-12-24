/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Newsreader Variable"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        panel: '#0c0e10',
        ink: '#f4f5f6',
        sub: '#a6adb2',
        faint: '#8d979e',
        accent: '#ffa229',
        line: 'rgb(214 235 253 / 0.16)',
        'line-strong': 'rgb(214 235 253 / 0.38)',
      },
      maxWidth: {
        page: '1120px',
      },
    },
  },
  plugins: [],
};
