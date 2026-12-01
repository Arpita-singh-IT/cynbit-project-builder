/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#f7fafa',
        'surface-lowest': '#ffffff',
        'surface-low': '#f1f4f4',
        'surface-container': '#ebeeee',
        'surface-high': '#e6e9e9',
        'surface-highest': '#e0e3e3',
        'inverse-surface': '#2d3131',
        primary: '#006067',
        'primary-hover': '#007b83',
        'primary-fixed': '#96f1fa',
        'on-primary-fixed': '#002022',
        secondary: '#12629d',
        'secondary-fixed': '#d0e4ff',
        tertiary: '#774e00',
        'tertiary-fixed': '#ffddb3',
        'on-tertiary-fixed': '#291800',
        'on-surface': '#181c1d',
        'on-surface-variant': '#3e494a',
        outline: '#6e797a',
        'outline-variant': '#bdc9ca',
        error: '#ba1a1a',
      },
      fontFamily: {
        headline: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
