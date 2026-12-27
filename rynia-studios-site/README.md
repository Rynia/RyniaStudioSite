# Rynia Studios website

Source of [ryniastudios.com.tr](https://ryniastudios.com.tr). Vite and TypeScript, no UI framework. Turkish is served at `/` and English at `/en/`, both as static HTML rendered at build time.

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
- `public/studio-privacy.html`, `cerez-politikasi.html`, `kullanim-kosullari.html`: privacy (KVKK), cookie and terms pages of this website.
- `public/_headers`: cache and security headers. Update the main CSP hash when the inline script in the TR or EN homepage changes. Aurelia uses a separate policy with local CSS, JS and fonts.

## Images

```bash
node scripts/capture-work.mjs   # screenshots of the live Cunda site
node scripts/build-og.mjs       # social image and demo screenshots
```

Both scripts need Chrome. Set `CHROME_PATH` if it is not in the default Windows location.

Hosted on Cloudflare Pages.
