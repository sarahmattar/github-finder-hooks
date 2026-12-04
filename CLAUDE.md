# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

GitHub Finder: a Create React App (react-scripts 5, React 16) client that searches GitHub users through the public GitHub API and shows a user's profile and recent repos. It is a tutorial app (Brad Traversy's "Modern React Front to Back") refactored from props/state to hooks + Context. Deployed on Netlify.

## Commands

Yarn is the package manager (`yarn.lock`).

- `yarn install`: install dependencies
- `yarn start`: dev server
- `yarn build`: production build into `build/`
- `yarn test`: Jest in watch mode via react-scripts. No test files exist yet. To run one file once: `yarn test --watchAll=false src/path/to/File.test.js`, or filter by name with `-t "name"`.
- Linting is CRA's built-in ESLint (`react-app` config), which runs during `start` and `build`. There is no separate lint script.

## Architecture

- `src/App.js` nests the providers `GithubState` > `AlertState` > `Router` (react-router-dom **v5**: `Switch`, `Route component=`, not v6 APIs). Routes are `/`, `/about`, `/user/:login`, and a catch-all `NotFound`.
- State lives in two Context + `useReducer` modules under `src/context/`, each split into three files:
  - `xContext.js`: `createContext()`
  - `xReducer.js`: a pure reducer
  - `XState.js`: the provider component, which holds the async actions (axios calls) and exposes state plus action functions through `Provider value`
- All action type constants are shared in `src/context/types.js`. A new action means adding the constant there, handling it in the reducer, and exposing a dispatcher from the `*State.js` provider.
- `GithubState` owns `users`, `user`, `repos`, and `loading`. Every fetch dispatches `SET_LOADING` first, and each success case in the reducer resets `loading: false`.
- `AlertState` holds a single alert, either `null` or `{ msg, type }`, which clears itself after 5 seconds.
- Components consume context with `useContext(GithubContext)` / `useContext(AlertContext)` instead of receiving props.

## GitHub API credentials

`GithubState.js` reads `REACT_APP_GITHUB_CLIENT_ID` / `REACT_APP_GITHUB_CLIENT_SECRET` in development (put them in `.env.local`, which is gitignored). In production it reads `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`. CRA only inlines `REACT_APP_*` variables, so the production values are `undefined` in the built bundle. Also, the secret is appended as `&${secret}` with no `client_secret=` key. Keep both in mind when touching API auth.

## Netlify / Node version

- Node is pinned to `24.4.1` in **both** `.nvmrc` and `netlify.toml` (`NODE_VERSION`), and also in `package.json` `engines`. Update them together.
- `netlify.toml` sets `CI = "false"` so react-scripts doesn't turn the harmless autoprefixer warning into a build failure.
- The production `browserslist` in `package.json` is explicit on purpose, to avoid Babel target-resolution errors in CI (such as invalid `opera_mobile` targets). Don't widen it casually.
- If Netlify still shows old runtime behavior after a config change, use "Clear cache and deploy site".
