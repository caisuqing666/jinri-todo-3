import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 纸质感配色系统
        paper: '#FAFAF8',
        ink: {
          DEFAULT: '#1A1A1A',
          light: '#5A5A5A',
          lighter: '#9A9A9A',
        },
        border: '#E8E8E6',
        accent: {
          DEFAULT: '#2D5F4F',
          light: '#E8F0ED',
        },
      },
      fontFamily: {
        serif: ['Crimson Pro', 'Source Serif Pro', 'Noto Serif SC', 'serif'],
        mono: ['DM Mono', 'SF Mono', 'Consolas', 'monospace'],
      },
      spacing: {
        'xs': '0.5rem',   // 8px
        'sm': '1rem',     // 16px (符合 8px 网格)
        'md': '1.5rem',   // 24px (符合 8px 网格)
        'lg': '2rem',     // 32px
        'xl': '3rem',     // 48px (符合 8px 网格)
        '2xl': '5rem',    // 80px (符合 8px 网格)
      },
      borderRadius: {
        'sm': '2px',
        'md': '4px',
        'lg': '8px',
      },
      boxShadow: {
        'paper': '0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03)',
        'paper-hover': '0 4px 12px rgba(0,0,0,0.08), 0 0 0 1px #1A1A1A',
        'toast': '0 8px 24px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}

export default config
