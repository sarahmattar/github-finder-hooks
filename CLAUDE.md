# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

GitHub Finder: a React 19 single-page app, built with Vite, that searches GitHub users through the public GitHub API and shows a user's profile and recent repos. It is a tutorial app (Brad Traversy's "Modern React Front to Back") refactored from props/state to hooks + Context, and later moved off Create React App. Deployed on Netlify.

## Commands

Yarn 1 is the package manager (`yarn.lock`).

- `yarn install`: install dependencies
- `yarn dev` (or `yarn start`): Vite dev server on port 3000
- `yarn build`: production build into `build/` (not Vite's default `dist/`, so Netlify's publish directory stays the same)
- `yarn preview`: serve the production build locally
- `yarn lint`: ESLint flat config (`eslint.config.js`) with the react-hooks and react-refresh plugins
- There is no test runner and there are no tests.
- `package.json` `engines` requires Node 26 (`26.x`). Yarn refuses to run on another major version; use `nvm use` (reads `.nvmrc`) or pass `--ignore-engines`.

## Architecture

- `index.html` at the repo root is Vite's entry and loads `src/index.jsx`, which mounts with `createRoot` into `#app`. Static files (favicon, manifest) live in `public/`.
- Files containing JSX must use the `.jsx` extension. Reducers, contexts, and `types.js` stay `.js`.
- `src/App.jsx` nests the providers `GithubState` > `AlertState` > `BrowserRouter`. Routing uses **React Router 7**, imported from `react-router` (not `react-router-dom`): `<Routes>` with `element={<Page />}`, and pages read URL params with `useParams()`. Routes are `/`, `/about`, `/user/:login`, and a `*` catch-all `NotFound`.
- State lives in two Context + `useReducer` modules under `src/context/`, each split into three files:
  - `xContext.js`: `createContext()`
  - `xReducer.js`: a pure reducer
  - `XState.jsx`: the provider component, which holds the async actions (axios calls) and exposes state plus action functions through `Provider value`
- All action type constants are shared in `src/context/types.js`. A new action means adding the constant there, handling it in the reducer, and exposing a dispatcher from the `*State.jsx` provider.
- `GithubState` owns `users`, `user`, `repos`, and `loading`. Every fetch dispatches `SET_LOADING` first, and each success case in the reducer resets `loading: false`.
- `AlertState` holds a single alert, either `null` or `{ msg, type }`, which clears itself after 5 seconds.
- Components consume context with `useContext(GithubContext)` / `useContext(AlertContext)` instead of receiving props.
- The provider action functions are recreated on every render, so `useEffect` hooks deliberately leave them out of dependency arrays (see `User.jsx`). Adding them would cause a refetch loop.
- React 19 ignores `defaultProps` on function components and `propTypes` entirely. Use default values in parameter destructuring instead.

## GitHub API

All GitHub API calls are anonymous, with no credentials, so they get GitHub's anonymous rate limits per visitor's browser (search: 10 requests per minute). Don't put a token or OAuth secret in client code: anything in the bundle is public. Higher limits would need a server-side proxy, such as a Netlify function holding the token.

## Netlify / Node version

- Node is pinned to major version 26 in `.nvmrc` (`26`), `netlify.toml` (`NODE_VERSION = "26"`), and `package.json` `engines` (`26.x`). Update all three together.
- `netlify.toml` sets the build command (`yarn build`) and publish directory (`build`).
- If Netlify still shows old runtime behavior after a config change, use "Clear cache and deploy site".
