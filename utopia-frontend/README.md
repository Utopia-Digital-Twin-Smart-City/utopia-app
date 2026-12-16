# Utopia Smart City frontend

The React dashboard runs on Vite. It displays sample sensor readings and keeps the LED controls in local state. You can run it and its tests without the backend, a database, or API credentials.

## Set up on Ubuntu

Use Node.js 24 with npm. The project pins the tested release, 24.24.0, in `.nvmrc`. From the repository root, run the following with nvm installed.

```bash
cd utopia-frontend
nvm install
nvm use
node --version
npm ci
npm run dev
```

If Node.js 24 is already installed without nvm, skip the two nvm commands. Open the local URL Vite prints in the terminal. Press Ctrl+C to stop the server.

`npm ci` installs the versions recorded in `package-lock.json` and replaces any existing `node_modules`. Run it again when the lockfile changes.

## Check a change

Run these commands from `utopia-frontend/`.

| Command | Purpose |
| --- | --- |
| `npm test` | Run all tests once and exit. |
| `npm run test:watch` | Rerun affected tests while editing. |
| `npm run lint` | Check source and test code with ESLint. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Serve the most recent production build locally. |

Vitest runs `src/App.test.jsx` in jsdom, a simulated browser environment. React Testing Library renders the app, and user-event simulates clicks. The eight tests check sample readings, LED power and color selection, sidebar navigation, and four dashboard shortcuts. Live sensor requests and physical devices require separate integration tests.

## Dashboard banner

The stylesheet references `/images/city-banner.jpg`. Vite can build without it, but the photo will be missing unless the server provides that path. To bundle it with the app, place the image in `public/images/city-banner.jpg`.
