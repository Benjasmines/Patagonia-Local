/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        // Neobrutalism palette - high contrast
        nb: {
          black: '#000000',
          white: '#FFFFFF',
          yellow: '#FFE600',
          red: '#FF3333',
          blue: '#0066FF',
          green: '#00CC66',
          orange: '#FF6600',
          pink: '#FF0099',
          purple: '#6633FF',
          gray: '#F0F0F0',
          darkgray: '#CCCCCC',
        },
        // Semantic aliases
        primary: {
          DEFAULT: '#000000',
          bg: '#FFFFFF',
          border: '#000000',
        },
        accent: {
          yellow: '#FFE600',
          red: '#FF3333',
          blue: '#0066FF',
          green: '#00CC66',
          orange: '#FF6600',
          pink: '#FF0099',
          purple: '#6633FF',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F0F0F0',
          border: '#000000',
        },
        text: {
          DEFAULT: '#000000',
          muted: '#333333',
          light: '#666666',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
        '6': '6px',
        '8': '8px',
      },
      boxShadow: {
        'nb': '4px 4px 0px 0px #000000',
        'nb-lg': '8px 8px 0px 0px #000000',
        'nb-xl': '12px 12px 0px 0px #000000',
        'nb-color': '4px 4px 0px 0px currentColor',
        'nb-inset': 'inset 4px 4px 0px 0px #000000',
      },
      borderRadius: {
        'none': '0',
        'sm': '0',
        'md': '0',
        'lg': '0',
        'xl': '0',
        '2xl': '0',
        'full': '0',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
    },
  },
  plugins: [],
};