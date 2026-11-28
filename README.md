# Portfolio site

A one-page portfolio in plain HTML, CSS and JavaScript. No build step, no login.

## Edit

- Projects: edit the `PROJECTS` array in `main.js` (add `demo`, `code`, `video` and `image` links as they become available).
- Contact links: replace the Upwork URL and `you@example.com` in `index.html` (search for `TODO`).
- Prices: the "from $…" starting prices are in the Services section of `index.html`. Adjust them to your rates.
- Project visuals are built-in product mockups (`MOCKS` in `main.js`), so the page looks finished without screenshots.
- Theme: dark by default (follows the visitor's system setting), with a light/dark toggle; colours are CSS variables at the top of `styles.css`.

## Preview locally

```bash
npx serve .
```

## Publish (free)

- **GitHub Pages:** push this folder to a repo, then Settings → Pages → deploy from the `main` branch.
- **Vercel / Netlify:** import the repo; no build command, output directory is the repo root.
