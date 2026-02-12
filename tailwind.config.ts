import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // New Elegant Fonts
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'], // Keep mono for technical details
      },
      colors: {
        midnight: {
          950: "#050212",
          900: "#0D0225",
          800: "#140017",
        },
        // ... keep your other colors
        'lilac-glow': '#a855f7', // Example, make sure you have your colors defined
      },
      // ... rest of your theme config
    },
  },
  plugins: [],
};
export default config;