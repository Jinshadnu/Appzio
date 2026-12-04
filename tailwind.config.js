/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Appzio Logo Palette mapped to Reference Architecture */
        ink: {
          DEFAULT: '#070B14',
          2: '#0B1120',
          3: '#10182B',
          4: '#17223B',
        },
        bone: '#F8FAFC',
        paper: '#F4F7FC',
        accent: {
          DEFAULT: '#16BDEB',
          cyan: '#16BDEB',
          blue: '#2364D8',
          deep: '#252B9B',
          purple: '#6326C5',
          'deep-purple': '#42158D',
        },
        brand: {
          cyan: '#16BDEB',
          blue: '#2364D8',
          'deep-blue': '#252B9B',
          purple: '#6326C5',
          'deep-purple': '#42158D',
          dark: '#070B14',
          'dark-surface': '#0B1120',
          'dark-card': '#10182B',
          'dark-border': '#1E293B',
          light: '#F4F7FC',
          'light-subtle': '#EDF2FA',
          'light-card': '#FFFFFF',
          'light-border': '#DCE4F2',
          'text-dark': '#070B14',
          'text-primary': '#0F172A',
          'text-secondary': '#475569',
          'text-muted': '#64748B',
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(120deg, #16BDEB 0%, #2364D8 50%, #6326C5 100%)',
        'brand-gradient-hover': 'linear-gradient(120deg, #16BDEB 0%, #2364D8 40%, #42158D 100%)',
        'brand-cta': 'linear-gradient(125deg, #16BDEB 0%, #2364D8 48%, #6326C5 100%)',
      },
      boxShadow: {
        'brand-sm': '0 4px 20px -2px rgba(35, 100, 216, 0.25)',
        'brand': '0 8px 32px -4px rgba(99, 38, 197, 0.35)',
        'cyan': '0 8px 30px -4px rgba(22, 189, 235, 0.35)',
      },
    },
  },
  plugins: [],
};
