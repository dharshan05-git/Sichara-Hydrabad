/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#138D40',
          leaf: '#79BA36',
          deep: '#0F7234',
          forest: '#0B2E1A',
          mint: '#DBEEE2',
          'mint-soft': '#EFF7F2',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        heading: ['"Syne"', 'system-ui', 'sans-serif'],
        body: ['"Syne"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 32px -12px rgba(11, 46, 26, 0.08)',
        card: '0 4px 20px -4px rgba(11, 46, 26, 0.07)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
