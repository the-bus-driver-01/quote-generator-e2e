# Styling Module

## Architecture

Two styling approaches coexist:
1. **Plain CSS** — co-located component files (`Component.css`) + global sheets in `src/styles/`
2. **CSS Modules** — scoped styles (`QuoteCard.module.css`) for class name isolation

## Import Order (src/main.tsx)

```
globals.css → gradient.css → index.css → responsive.css → mobile.css
```

Later imports override earlier ones at equal specificity.

## CSS Custom Properties

Defined in `src/index.css`:
- Layout: `--bg`, `--shadow`
- Typography: `--heading`, `--text-h`, `--text`, `--sans`
- Accent: `--accent`, `--accent-bg`, `--accent-border`
- Dark mode: overridden in `@media (prefers-color-scheme: dark)`

## Responsive Breakpoints

| Range          | Target   | File            |
|----------------|----------|-----------------|
| ≤ 480px        | Phone    | responsive.css  |
| 481–1024px     | Tablet   | responsive.css  |
| ≥ 1025px       | Desktop  | responsive.css  |
| `pointer:coarse`| Touch  | mobile.css      |

## Key Patterns
- Gradient: 135deg `#7b2ff7` → `#2a7bff`, fixed attachment
- Card: white bg, `var(--shadow)`, 16px border-radius, hover shadow lift
- Touch: 48px min targets (WCAG 2.5.8), tap highlight suppression
- Safe areas: `env(safe-area-inset-*)` for notched devices
