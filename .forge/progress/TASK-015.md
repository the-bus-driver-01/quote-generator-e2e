## TASK-015: Build Optimization
**Author**: T | **Completed**: 2026-04-09

### What was done
- Configured Vite production build optimizations in `vite.config.ts`:
  - `target: 'es2023'` — targets modern browsers, enabling smaller output
  - `modulePreload: { polyfill: false }` — drops the module preload polyfill (unnecessary for modern browsers)
  - `cssMinify: 'lightningcss'` — uses LightningCSS for faster, smaller CSS minification
  - `reportCompressedSize: true` — shows gzip sizes in build output
  - `chunkSizeWarningLimit: 200` — warns on chunks over 200 KB
  - `manualChunks` — splits React into a separate chunk for better caching
- Added `build:preview` convenience script to `package.json`

### Key decisions
- Used function form for `manualChunks` to satisfy Rollup 4 types
- Kept esbuild (Vite default) for JS minification — fast and produces good output
- Used LightningCSS for CSS minification — faster and produces smaller output than default
- Only separated `react` vendor chunk since the app has no other heavy dependencies

### Build output
| Asset | Size | Gzipped |
|-------|------|---------|
| react chunk | 189.59 kB | 59.63 kB |
| app JS | 5.06 kB | 1.71 kB |
| CSS | 6.63 kB | 2.05 kB |

### Information for future tasks
- Vendor chunk (`react`) is cached separately — app code changes won't invalidate it
- If new heavy dependencies are added, consider adding them to `manualChunks`
- Build target `es2023` means IE/legacy browsers are not supported
