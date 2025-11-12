import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#faf8f5',
          100: '#f5f1ea',
          200: '#ebe3d5',
          300: '#dfd1bb',
          400: '#d4bfa1',
          500: '#c9ad87',
          600: '#b89566',
          700: '#9a7a4f',
          800: '#7d6342',
          900: '#665238',
        },
        tan: {
          50: '#faf7f2',
          100: '#f4ede0',
          200: '#e9dbc1',
          300: '#ddc99d',
          400: '#d1b779',
          500: '#c5a555',
          600: '#a88a45',
          700: '#8b7039',
          800: '#6e5930',
          900: '#594927',
        },
        brown: {
          50: '#f8f5f2',
          100: '#f0e9e0',
          200: '#e0d3c1',
          300: '#d0bda2',
          400: '#c0a783',
          500: '#b09164',
          600: '#967750',
          700: '#7c6042',
          800: '#624c35',
          900: '#4f3d2b',
        },
      },
    },
  },
  plugins: [],
}
export default config
