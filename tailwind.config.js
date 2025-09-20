/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 20%, 95%)',
        accent: 'hsl(30, 95%, 55%)',
        primary: 'hsl(210, 95%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(220, 15%, 15%)',
        'text-secondary': 'hsl(220, 15%, 40%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 15%, 15%, 0.1)',
      },
      fontSize: {
        'display': ['3rem', { fontWeight: '700' }],
        'heading': ['1.5rem', { fontWeight: '600' }],
        'body': ['1rem', { fontWeight: '400', lineHeight: '1.75' }],
        'caption': ['0.875rem', { fontWeight: '300' }],
      },
    },
  },
  plugins: [],
}