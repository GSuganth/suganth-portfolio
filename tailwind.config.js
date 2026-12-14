/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#060913',
        surface: {
          DEFAULT: '#0B1120',
          elevated: '#111827',
          card: 'rgba(15, 23, 42, 0.72)',
        },
        accent: {
          blue: '#3B82F6',
          electric: '#60A5FA',
          indigo: '#6366F1',
          violet: '#8B5CF6',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      boxShadow: {
        'card-subtle': '0 1px 2px rgba(0, 0, 0, 0.35), 0 12px 32px -12px rgba(2, 6, 23, 0.7)',
        'accent-glow': '0 8px 30px -8px rgba(59, 130, 246, 0.35)',
        'indigo-glow': '0 8px 30px -8px rgba(99, 102, 241, 0.3)',
      },
    },
  },
  plugins: [],
};
