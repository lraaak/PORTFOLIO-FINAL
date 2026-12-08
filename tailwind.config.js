/** @type {import('tailwindcss').Config} */
import tailwindcssAnimate from 'tailwindcss-animate';

export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        // Soft warm-dark palette. Values live as RGB channels in src/index.css.
        deep: 'rgb(var(--c-deep) / <alpha-value>)',
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        raised: 'rgb(var(--c-raised) / <alpha-value>)',
        raised2: 'rgb(var(--c-raised2) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        cream: 'rgb(var(--c-cream) / <alpha-value>)',
        parchment: 'rgb(var(--c-parchment) / <alpha-value>)',
        linen: 'rgb(var(--c-linen) / <alpha-value>)',
        hush: 'rgb(var(--c-hush) / <alpha-value>)',
        sand: 'rgb(var(--c-sand) / <alpha-value>)',
        clay: 'rgb(var(--c-clay) / <alpha-value>)',
        mocha: 'rgb(var(--c-mocha) / <alpha-value>)',
        sage: 'rgb(var(--c-sage) / <alpha-value>)',
        rose: 'rgb(var(--c-rose) / <alpha-value>)',
        mist: 'rgb(var(--c-mist) / <alpha-value>)',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        float: 'float 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [tailwindcssAnimate],
}
