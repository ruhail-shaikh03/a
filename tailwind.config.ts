import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Our "Digital Love Letter" Palette
        'midnight-haze': '#1e0b36', // Deep, saturated violet shadow
        'violet-dream': '#6D28D9',  // Structural richness
        'lilac-glow': '#C084FC',    // Magical highlights
        'petal-pink': '#FBCFE8',    // Intimacy and softness
        'misty-rose': '#F5D0FE',    // Atmospheric accents
      },
      fontFamily: {
        // Matching the variables we set in layout.tsx
        serif: ['var(--font-serif)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-soft': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backgroundImage: {
        'nebula-gradient': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;