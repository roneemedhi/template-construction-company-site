/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ------------------------------------------------------------------
      // BRAND COLORS — change these to rebrand the whole site in one place.
      // ------------------------------------------------------------------
      colors: {
        dove: '#D8D5CF', // main page background (soft dove grey)
        cobalt: '#10316B', // headers, buttons, and accents (dark cobalt blue)
        'cobalt-dark': '#0B2350', // darker cobalt for hover states
        ink: '#1C1C1E', // body text (near black)
      },
      // ------------------------------------------------------------------
      // FONTS — loaded from Google Fonts in index.html.
      // ------------------------------------------------------------------
      fontFamily: {
        heading: ['"Barlow Condensed"', 'sans-serif'], // headings
        body: ['Inter', 'sans-serif'], // body copy
      },
      lineHeight: {
        heading: '1.2', // 120% for headings
        body: '1.5', // 150% for body text
      },
    },
  },
  plugins: [],
};
