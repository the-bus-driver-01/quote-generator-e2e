# Architecture

## Tech Stack
- **Framework**: React 19 with TypeScript 6
- **Build Tool**: Vite 8
- **Linting**: ESLint 9 (flat config)
- **Formatting**: Prettier 3
- **Module System**: ESM (`"type": "module"`)

## Project Structure
```
├── src/
│   ├── main.tsx          # App entry point
│   ├── App.tsx           # Root component
│   ├── App.css           # App styles
│   ├── index.css         # Global styles
│   └── assets/           # Static assets (images, SVGs)
├── public/               # Public static files
├── eslint.config.js      # ESLint flat config
├── .prettierrc           # Prettier config
├── tsconfig.json         # TypeScript root config (project references)
├── tsconfig.app.json     # TypeScript app config
├── tsconfig.node.json    # TypeScript node config (vite.config.ts)
└── vite.config.ts        # Vite configuration
```

## NPM Scripts
| Script | Command | Purpose |
|--------|---------|---------|
| `dev` | `vite` | Start dev server |
| `build` | `tsc -b && vite build` | Type-check and build for production |
| `preview` | `vite preview` | Preview production build |
| `lint` | `eslint .` | Lint all files |
| `lint:fix` | `eslint . --fix` | Auto-fix lint issues |
| `format` | `prettier --write "src/**/*.{ts,tsx,css,json}"` | Format source files |
| `format:check` | `prettier --check "src/**/*.{ts,tsx,css,json}"` | Check formatting |
| `typecheck` | `tsc -b --noEmit` | Type-check without emitting |
