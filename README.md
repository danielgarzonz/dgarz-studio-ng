# dgarz studio

Website for **dgarz studio**, a design studio working on brand identity, websites and web apps, and building its own products.

Built with [Vite](https://vite.dev) and the [dgarz design](https://www.npmjs.com/package/dgarz-design) system. The site copy is in Spanish.

## Getting started

Requires Node.js 20.19+ or 22.12+ (needed by Vite).

```bash
npm install
npm run dev       # start the dev server
npm run build     # build to dist/
npm run preview   # preview the production build
```

## Pages

| Route        | File                  |
| ------------ | --------------------- |
| `/`          | `index.html`          |
| `/work/`     | `work/index.html`     |
| `/services/` | `services/index.html` |
| `/products/` | `products/index.html` |
| `/about/`    | `about/index.html`    |
| `/contact/`  | `contact/index.html`  |

To add a page, create `<name>/index.html` and add `<name>` to the `pages` list in `vite.config.js`.

## Project structure

```
partials/      Shared header and footer, injected into every page
src/main.js    Imports dgarz design and adds site behavior
src/style.css  Brand layer: tokens, logos and site-specific tweaks
public/        Static assets (favicon, icons, images)
```

Pages include the shared header and footer with `<!-- @header -->` and `<!-- @footer -->`. A small Vite plugin in `vite.config.js` replaces these markers at build time.

Layout and components come from dgarz design (`dg-*` classes). Keep `src/style.css` limited to brand-specific styles.

## Deployment

Hosted on Vercel at [www.dgarzstudio.com](https://www.dgarzstudio.com). Pushes to `main` deploy automatically. See [docs/deployment.md](docs/deployment.md) for the domain, DNS and SSL setup.
