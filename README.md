# my-react-app

A small React + TypeScript app using Vite and TailwindCSS that lists Star Wars characters from the SWAPI and provides search/filtering, pagination and a character detail modal.

This README documents how to run, build and debug the project and explains the main project structure and troubleshooting steps (including blank/white screen debugging).

## Tech stack

- React 19 + TypeScript
- Vite (dev server & build)
- Tailwind CSS for styling
- ESLint for linting

## Prerequisites

- Node.js 18+ (or compatible). Verify with:

```powershell
node -v
npm -v
```

- A package manager: npm (used in examples below).

## Install

1. From the project root, install dependencies:

```powershell
cd c:\task\zippee-task\my-react-app
npm install
```

## Available scripts

The `package.json` includes these scripts:

- `npm run dev` — start Vite dev server
- `npm run build` — build for production (runs `tsc -b` then `vite build`)
- `npm run preview` — locally preview the production build
- `npm run lint` — run ESLint

Example (start dev server):

```powershell
npm run dev
```

The app entry is `index.html` (mount target: `<div id="root"></div>`). Vite loads `src/main.tsx`, where the app is mounted into that `#root` element.

## Project structure (important parts)

src/

- main.tsx — app entry, wraps App with `AuthProvider` and mounts to DOM
- index.css — Tailwind entry and global styles
- Component/
  - App.tsx — main application component with data fetching, filters and layout
  - auth/
    - AuthProvider.tsx — authentication provider
    - LoginScreen.tsx
  - layout/ — Header, Pagination
  - ui/ — shared UI components (Button, CharacterCard, CharacterModal, FilterSelect, LoadingSpinner, SearchBar, Select)
- hooks/ — custom hooks (useAuth, useCharacters, useFilters)
- services/ — API client wrapper (swapi)
- tests/ — UI unit tests (example: CharacterModal.test.tsx)
- types/ — TypeScript types

## Features

- Fetches and lists Star Wars characters from SWAPI
- Search, filters (homeworld, film, species)
- Pagination
- Character detail modal
- Authentication wrapper (AuthProvider + LoginScreen)

## Styling

- TailwindCSS is used. The config is in `tailwind.config.js`. Global CSS at `src/index.css` imports Tailwind layers.

## Debugging a blank/white screen

If the app loads a blank or white page, try these steps (fast checklist):

1. Open the browser DevTools Console (F12) and look for runtime errors — they usually point to missing imports, runtime exceptions, or hooks failing during render.
2. Check Network tab for failed requests (e.g., to local modules or to the SWAPI). A failed import or a thrown exception during initial render will result in a blank page.
3. Confirm the mount target exists and matches the code. In this project `index.html` has:

```html
<div id="root"></div>
```

and `src/main.tsx` mounts to `document.getElementById('root')` — this must match exactly.
4. Look for case-sensitive path mismatches in imports (especially when moving between Windows and case-sensitive file systems). Example: `./Component/App` vs `./component/App` must match file casing.
5. Temporarily simplify the render to isolate the problem. Edit `src/main.tsx` to mount a very small test element:

```tsx
ReactDOM.createRoot(document.getElementById('root')!).render(
  <div>hello</div>
);
```

If "hello" appears, the issue is inside your React tree (likely an exception thrown in a provider or component). Revert and binary-search the component tree to find the failing piece.
6. If using an AuthProvider or a hook (e.g., `useAuth`) check those for thrown runtime exceptions or early returns that render nothing. For example `useAuth()` might return `{user: null}` and the app returns `<LoginScreen />` — but if `LoginScreen` throws or returns null unexpectedly you'll see a blank area.
7. Check the terminal running Vite for compile-time errors. Fix TypeScript or import errors printed by Vite.

Common fixes:

- Ensure Node & dependencies are installed.
- Restart the dev server after changing config files.
- Fix typos in import paths and ensure default vs named import usage matches the exported symbol.

## Tests

There is a `tests/` folder containing unit tests (e.g., `CharacterModal.test.tsx`). Currently the repo does not include a test runner script in `package.json`. To run tests locally, consider adding a test runner like Vitest or Jest and a matching script in `package.json`. Example (suggestion):

```json
// package.json (example additions)
"devDependencies": {
  "vitest": "^1.0.0",
  "@testing-library/react": "^14.0.0"
},
"scripts": {
  "test": "vitest"
}
```

## Troubleshooting network errors to SWAPI

The app requests data from `https://swapi.dev/api`. If those requests fail (CORS/network), the app gracefully shows an error UI — check the console and the app error messages. You can also stub/mock the API during development.

## Contributing

- Create issues for bugs or feature requests.
- Open a PR with a clear description and tests where possible.

## Notes / Next improvements

- Add a `test` script & configure Vitest/Jest for the `tests/` folder.
- Add CI (GitHub Actions) to run lint and tests.
- Add error boundaries for better UX when components throw during render.

---

If you want, I can also:

- add a `test` script and configure Vitest so `npm run test` works,
- or help debug the blank-screen issue interactively by checking the console output or inspecting `AuthProvider` and `useAuth` behavior.

— End of README
