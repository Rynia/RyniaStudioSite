# Rynia Studios website

Source of [ryniastudios.netlify.app](https://ryniastudios.netlify.app). Vite and TypeScript, no UI framework. Turkish is served at `/` and English at `/en/`, both as static HTML rendered at build time.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type check, then build to dist/
npm run preview
```

## Structure

- `src/data.ts`: every fact, link and version number. Edit wirepulse metrics and pull request statuses here only.
- `src/copy.ts`: Turkish and English text.
- `src/render.ts`: HTML templates, used by `vite.config.ts` at build time.
- `src/main.ts`: browser script for the mobile menu and copy buttons.
- `public/demos/aurelia/`: concept demo, excluded from search.
- `public/privacy.html`: privacy policy of an older mobile app. Store listings may link to it, so keep the URL.
- `public/studio-privacy.html`: privacy page of this website.

## Images

```bash
node scripts/capture-work.mjs   # screenshots of the live Cunda site
node scripts/build-og.mjs       # social image and demo thumbnail
```

Both scripts need Chrome. Set `CHROME_PATH` if it is not in the default Windows location.

Deployment settings are in `netlify.toml` at the repository root.
