# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project overview

This repository is a React 19 application bootstrapped with the official Vite React template. Tooling is configured via Vite (for dev/build/preview) and ESLint (for linting JavaScript/JSX).

Entry points and core files:
- `index.html` – HTML shell with a `#root` div where the React app is mounted.
- `src/main.jsx` – React entry point; creates the root with `createRoot` and renders `<App />` inside `React.StrictMode`.
- `src/App.jsx` – Main application component. Currently the default Vite+React counter example and is the primary place to start adding application UI.
- `src/index.css` and `src/App.css` – Global and app-level styles.
- `vite.config.js` – Vite configuration using `@vitejs/plugin-react`.

## Commands

All commands below assume `node` and a package manager (npm, pnpm, or yarn) are installed. Replace `npm` with your preferred package manager as needed.

### Install dependencies

```bash path=null start=null
npm install
```

### Run the development server

Starts Vite dev server with HMR on the default port (typically 5173):

```bash path=null start=null
npm run dev
```

### Build for production

Produces an optimized production build in `dist/`:

```bash path=null start=null
npm run build
```

### Preview the production build

Builds (if needed) and serves the contents of `dist/` locally:

```bash path=null start=null
npm run preview
```

### Linting

ESLint is configured via `eslint.config.js` and targets all `*.js`/`*.jsx` files. The `dist/` directory is globally ignored.

Run the full lint:

```bash path=null start=null
npm run lint
```

Key lint configuration details:
- Based on `@eslint/js` recommended rules.
- Includes `eslint-plugin-react-hooks` recommended config.
- Includes `eslint-plugin-react-refresh` Vite config.
- Custom rule: `no-unused-vars` is an error, but variables matching `^[A-Z_]` (e.g. constants) are ignored.

## Testing

There is currently no test runner or `test` script defined in `package.json`. Before tests can be run (including individual tests), a test framework (e.g. Vitest, Jest, etc.) and corresponding `test`/`test:*` npm scripts must be added.

## Notes for future Warp agents

- The app is currently a minimal Vite+React counter example. Expect the main application logic to evolve from `src/App.jsx` into additional components and modules under `src/`.
- When adding new JavaScript/JSX files, they will automatically be covered by the existing ESLint configuration as long as they match `**/*.{js,jsx}` and are not in `dist/`.