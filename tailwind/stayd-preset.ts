import type { Config } from 'tailwindcss'

/**
 * stayd brand Tailwind preset.
 *
 * Usage in any future app:
 *   import staydPreset from '@/lib/stayd-preset'
 *   export default { presets: [staydPreset], content: [...] } satisfies Config
 */
const staydPreset: Config = {
  content: [],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#00402E',       // racing green — primary brand color
          light: '#005C42',         // lighter racing green for hover states
          dim: 'rgba(0,64,46,0.10)',// subtle racing green background
          mid: 'rgba(0,64,46,0.25)',// medium emphasis racing green
        },
        accent: {
          DEFAULT: '#00E5A0',       // bright green — CTAs, success, highlights
          dim: 'rgba(0,229,160,0.13)',
          mid: 'rgba(0,229,160,0.33)',
        },
        dark: {
          bg: '#0f1419',            // deep dark background
          card: '#1a2332',          // dark card surface
          border: '#1e2a45',        // dark border
        },
        surface: {
          DEFAULT: '#f8f9fa',       // light background
          card: '#ffffff',          // card background
          border: '#e5e7eb',        // light border
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        status: {
          pass: '#00E5A0',          // green — success / pass
          flag: '#ffa726',          // orange — warning / needs attention
          critical: '#ff4757',      // red — critical / error
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
        brand: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
        badge: '20px',
      },
    },
  },
  plugins: [],
}

export default staydPreset
