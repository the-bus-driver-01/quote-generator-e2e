## TASK-007: Quote Display Component
**Author**: T | **Completed**: 2026-04-09

### What was done
- Created `src/components/QuoteDisplay.tsx` — a reusable component that accepts a `Quote` prop and renders the quote text and author with proper typography.
- Created `src/components/QuoteDisplay.css` — styles using existing CSS custom properties (`--heading`, `--text-h`, `--text`) for consistent theming. Uses curly quotes via CSS `::before`/`::after` pseudo-elements and an em-dash author attribution.
- Modified `src/App.tsx` to integrate the QuoteDisplay component with the quotes data, replacing the placeholder counter with a cycling quote display and "New Quote" button.

### Key decisions
- Used semantic HTML: `<blockquote>` for the quote container, `<p>` for text, `<footer>` for attribution — good accessibility and SEO.
- Kept the component simple with a single `quote: Quote` prop, making it easy to compose with future components (e.g., QuoteGenerator).
- Added CSS `transition: opacity 0.3s` on the container to enable smooth transitions when parent components add animation.
- Decorative quotes and em-dash are CSS-only (pseudo-elements), keeping the markup clean.
- Responsive font sizes: 28px desktop, 22px mobile.

### Information for future tasks
- The `QuoteDisplay` component is ready to be used inside a `QuoteGenerator` wrapper component.
- The `src/components/` directory now exists for future component files.
- App.tsx currently cycles through quotes sequentially via index; a future task may want to randomize this or extract the logic into a QuoteGenerator component.
