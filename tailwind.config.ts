import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './demos/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        void: 'var(--space-void)',
        nebula: {
          surface: 'var(--space-surface)',
          glass: 'var(--space-glass)',
          indigo: 'var(--cosmic-indigo)',
          lavender: 'var(--cosmic-lavender)',
          ice: 'var(--cosmic-ice)'
        },
        starlight: {
          DEFAULT: 'var(--starlight-primary)',
          silver: 'var(--starlight-silver)',
          muted: 'var(--starlight-muted)'
        },
        line: {
          cosmic: 'var(--border-cosmic)',
          glow: 'var(--border-glow)'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
        arabic: ['var(--font-arabic)', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
