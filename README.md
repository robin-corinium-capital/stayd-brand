# stayd Brand Guidelines

Canonical style reference for all stayd apps. When starting a new project, copy `tailwind/stayd-preset.ts` and the `logos/` directory, then point your Tailwind config at the preset.

---

## Logo

| Variant | File | Use |
|---------|------|-----|
| Horizontal black | `logos/stayd-horizontal-black.svg` | Light backgrounds, nav bars |
| Horizontal green | `logos/stayd-horizontal-green.svg` | Light backgrounds, formal/branded contexts |
| Stacked black | `logos/stayd-stacked-black.svg` | Splash screens, app icons, marketing |
| Stacked green | `logos/stayd-stacked-green.svg` | Splash screens on light backgrounds |
| Stacked white | `logos/stayd-stacked-white.svg` | Dark backgrounds, overlays |

**Rules:**
- Minimum clear space around the logo = height of the chevron (^) on all sides
- Never stretch, rotate, or recolor the logo — use the provided variants
- On dark backgrounds use the white variant; on light backgrounds use black or green
- Horizontal logo for headers/nav; stacked logo for splash/loading/icons
- Logo font is **Inter 600** with `-2.2` letter-spacing (built into the SVGs)

### Logo Component (Next.js)

Every app should use a shared `StaydLogo` component. Copy this into `components/ui/stayd-logo.tsx`:

```tsx
import Image from 'next/image'

export function StaydLogo({ variant = 'dark' }: { variant?: 'light' | 'dark' }) {
  const src = variant === 'dark'
    ? '/brand/stayd-horizontal-white.svg'
    : '/brand/stayd-horizontal-black.svg'
  return (
    <div className="flex justify-end px-2 py-4">
      <Image src={src} alt="stayd" width={250} height={49} className="h-10 w-auto" priority />
    </div>
  )
}
```

The component is **self-contained** — it renders its own right-aligned wrapper. Just drop `<StaydLogo />` at the top of any page.

**Placement rules:**
- Always **top-right** of every screen
- Fixed height: `h-10` (40px), width scales proportionally
- `variant="dark"` on dark backgrounds, `variant="light"` on light backgrounds
- The component includes its own `flex justify-end px-2 py-4` wrapper — no extra markup needed
- In header bars with a page title, put both inside `flex items-center justify-between` (the component's inner div still handles right-alignment)

---

## Colour Palette

### Primary — Racing Green
The core brand colour, extracted from the logo SVGs.

| Token | Hex | Usage |
|-------|-----|-------|
| `brand` | `#00402E` | Headers, primary buttons, key brand UI |
| `brand-light` | `#005C42` | Hover states on brand elements |
| `brand-dim` | `rgba(0,64,46,0.10)` | Subtle brand tint backgrounds |
| `brand-mid` | `rgba(0,64,46,0.25)` | Medium emphasis backgrounds |

### Accent — Bright Green
High-energy action colour for CTAs and success states.

| Token | Hex | Usage |
|-------|-----|-------|
| `accent` | `#00E5A0` | Buttons, CTAs, success indicators |
| `accent-dim` | `rgba(0,229,160,0.13)` | Subtle success backgrounds |
| `accent-mid` | `rgba(0,229,160,0.33)` | Medium emphasis highlights |

### Neutrals
Black-and-white first, with warm greys for secondary elements.

| Token | Hex | Usage |
|-------|-----|-------|
| `neutral-950` | `#0a0a0a` | Primary text (light mode) |
| `neutral-900` | `#171717` | Headings |
| `neutral-700` | `#404040` | Body text |
| `neutral-500` | `#737373` | Secondary / muted text |
| `neutral-400` | `#a3a3a3` | Placeholder text, disabled states |
| `neutral-200` | `#e5e5e5` | Borders, dividers |
| `neutral-100` | `#f5f5f5` | Page background (light) |
| `neutral-50` | `#fafafa` | Card backgrounds (light) |

### Surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| `surface` | `#f8f9fa` | Light mode page background |
| `surface-card` | `#ffffff` | Cards, modals |
| `surface-border` | `#e5e7eb` | Light mode borders |

### Dark Mode

| Token | Hex | Usage |
|-------|-----|-------|
| `dark-bg` | `#0f1419` | Dark mode page background |
| `dark-card` | `#1a2332` | Dark mode cards |
| `dark-border` | `#1e2a45` | Dark mode borders |

### Status

| Token | Hex | Usage |
|-------|-----|-------|
| `status-pass` | `#00E5A0` | Success, passed checks |
| `status-flag` | `#ffa726` | Warnings, flagged items |
| `status-critical` | `#ff4757` | Errors, critical issues |

---

## Typography

| Role | Family | Weight | Notes |
|------|--------|--------|-------|
| Headings | Plus Jakarta Sans | 600–700 | `font-sans` in Tailwind |
| Body | Plus Jakarta Sans | 400–500 | `font-sans` |
| Code / data | JetBrains Mono | 400 | `font-mono` |
| Logo (SVG) | Inter | 600 | Built into logo files, not used in app UI |

**Setup (Next.js):**
```tsx
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })
```

---

## Spacing & Radius

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-card` | 12px | Cards, modals, panels |
| `rounded-btn` | 8px | Buttons, inputs |
| `rounded-badge` | 20px | Pills, badges, tags |

General spacing follows Tailwind's default 4px scale. Prefer `p-4` (16px) for card padding, `gap-3` (12px) for list items, `gap-6` (24px) between sections.

---

## Component Patterns

### Buttons

| Variant | Style |
|---------|-------|
| **Primary** | `bg-accent text-gray-900 font-semibold` — bright green, dark text |
| **Brand** | `bg-brand text-white font-semibold` — racing green, white text |
| **Secondary** | `border border-surface-border bg-transparent text-gray-700` |
| **Ghost** | `bg-transparent hover:bg-surface text-gray-600` |
| **Destructive** | `bg-status-critical text-white font-semibold` |

Sizes: `sm` (px-3 py-1.5), `md` (px-4 py-2.5), `lg` (px-6 py-3.5 min-h-[48px])

### Cards
- Light: `bg-surface-card border-surface-border rounded-card`
- Dark: `bg-dark-card border-dark-border rounded-card`

### Status Badges
- Pass: `bg-accent-dim text-brand` with pill radius
- Flag: `bg-orange-100 text-orange-800`
- Critical: `bg-red-100 text-red-800`

---

## Dark vs Light Mode

- Default to **light mode** for admin/management apps
- Use **dark mode** for operational/field apps (e.g., cleaning sessions)
- Dark backgrounds: `dark-bg` page, `dark-card` cards, `dark-border` borders
- In dark mode, use `accent` (#00E5A0) as the primary action colour — it has strong contrast on dark

---

## Iconography

Use [Lucide React](https://lucide.dev) for all icons. Size defaults: 16px inline, 20px in buttons, 24px standalone.

---

## Tailwind Preset

Copy `tailwind/stayd-preset.ts` into your project. Wire it up:

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss'
import staydPreset from './lib/stayd-preset'

const config: Config = {
  presets: [staydPreset],
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
}
export default config
```

All brand tokens (`brand`, `accent`, `dark-*`, `surface-*`, `status-*`, `neutral-*`, font families, border radii) are then available automatically.
