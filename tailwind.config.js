/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'void':         '#080503',
        'sand-dark':    '#2A1A0A',
        'sand-mid':     '#8B6914',
        'amber':        '#D4821A',
        'amber-hot':    '#FFB347',
        'crimson-deep': '#5C0A0A',
        'crimson-blood':'#8B1A1A',
        'bone':         '#E8D5A3',
        'rust':         '#6B3A2A',
        'rune-core':    '#FF6B1A',
      },
      fontFamily: {
        title: ['"Cinzel Decorative"', 'serif'],
        body:  ['"Cinzel"', 'serif'],
        lore:  ['"IM Fell English SC"', 'serif'],
        mono:  ['"Fira Code"', 'monospace'],
      },
      letterSpacing: {
        rune: '0.15em',
        wide: '0.2em',
      },
    },
  },
  plugins: [],
}
