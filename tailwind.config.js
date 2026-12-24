/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        anton: ['Anton', 'Impact', 'sans-serif'],
        grotesk: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      colors: {
        night: '#0a0a0a',
        bone: '#f2f2ee',
        paper: '#f1ede4',
        coal: '#141414',
        zest: '#c9ff3b',
        flame: '#ff4d1c',
        sun: '#ffb21f',
        lilac: '#cfc4ff',
        mist: '#bfe0ff',
      },
      maxWidth: {
        page: '1500px',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
