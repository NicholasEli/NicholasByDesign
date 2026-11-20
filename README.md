# NicholasByDesign

A framework-free site using plain HTML, CSS, and JavaScript. The page is an
intentionally blank canvas for a handcrafted v2.

## V2 starting point

The site is intentionally blank while a handcrafted v2 is developed. The previous
hero, navigation, footer, wireframe, contact form, section markup, animations, and
presentation styles have been removed. No reference layout has been recreated.

The visual foundation comes from [Miguel Recio](https://miguelrecio.es/).
`styles/styles.css` contains the extracted light and dark palette tokens, the theme
aliases below, the existing font variables, and minimal body defaults. The dark
palette is opt-in with `data-theme="dark"` on the root element; there is no theme
switcher yet.

`styles/reset.css` provides the local browser reset and loads before the theme
stylesheet. It normalizes spacing, box sizing, heading and form typography, media,
and tables while preserving native focus indicators. No reset package is needed.

| Theme token | Value                           |
| ----------- | ------------------------------- |
| `--bg`      | `var(--paper-bg)` · `#edeef1`   |
| `--fg`      | `var(--paper-fg)` · `#161618`   |
| `--mut`     | `var(--paper-mut)` · `#5b6074`  |
| `--ln`      | `var(--paper-ln)` · `#16161829` |
| `--ring`    | `var(--paper-fg)` · `#161618`   |
| `--em`      | `#8e44ad` · custom v2 emphasis  |
| `--card`    | `var(--paper2-bg)` · `#dfe1e6`  |

The original reference accent is retained separately as `--infra: #ff3a3a`.
Use `--em` for the site's purple emphasis. Other extracted colors include the
secondary paper surface, lighter paper surface, ink surfaces, graphite, muted
variants, and success green.

| Existing font variable | V2 font                                                   |
| ---------------------- | --------------------------------------------------------- |
| `--font-headline`      | Anton, matching the reference                             |
| `--font-body`          | Switzer (500/600), matching the reference; Inter fallback |
| `--font-label`         | JetBrains Mono, matching the reference                    |
| `--font-handwritten`   | La Belle Aurore, preserved for future handcrafted details |

Google Fonts loads Anton, Inter, JetBrains Mono, La Belle Aurore, and Plus Jakarta
Sans through CSS. All existing font variables remain available, including the
original family variables and heading/body size tokens. Switzer loads from the
Fontshare CSS API; Inter is its fallback.

## Directory guide

- `index.html`: Blank page shell with search and social metadata.
- `styles/reset.css`: Browser reset, loaded before the theme.
- `styles/styles.css`: Fonts, palette, preserved variables, and base body styles.
- `scripts/main.js`: Browser JavaScript entry point, ready for future interactions.
- `components/`: Reserved for reusable HTML fragments or JavaScript components.
- `public/`: Icons, social preview image, crawler files, and other static assets.
- `tools/`: Small Node.js scripts for local preview and copying the publish files.
- `dist/`: Generated static site output, excluded from Git.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000/. Refresh after editing files. Set `PORT` to use another
port. The Node.js server only serves site files; it does not expose repository
configuration or environment files. `npm start` runs the same local preview.
You can also open `index.html` directly in a browser.

There are no runtime dependencies. Node.js 20 or later is used for development
tools; Prettier is the only package dependency. No environment variables are
required. Local environment files are ignored by Git.

## Check and build

```sh
npm run format
npm run format:check
npm run check
npm run build
```

The check command validates JavaScript syntax. The build copies the HTML, styles,
scripts, components, and assets to `dist/` without bundling or compilation. Public
assets are also copied to the output root to preserve existing icon, social image,
robots, and sitemap URLs. Deploy only `dist/`.

## Metadata and hosting

Edit title, description, canonical URL, Open Graph, and Twitter metadata directly
in `index.html`. The canonical origin remains **https://nicholasbydesign.com**.
Crawler files are maintained in `public/robots.txt` and `public/sitemap.xml`.
The existing icon and social preview assets remain available in `public/`.

Netlify runs `npm run build` and publishes `dist/` as static files. The existing
`/home-page` URL redirects to `/`, both locally and on Netlify. No server adapter,
CMS connection, or client framework is required.

## Coding standards

Follow `AGENTS.md`: JavaScript with file/function JSDoc, snake_case locals, object
parameters, BEM classes, mobile-first CSS, and the prescribed CSS property order.
Use the checked-in Prettier and EditorConfig settings. VS Code format-on-save is
configured; dependencies, build output, and the lockfile are excluded from formatting.
