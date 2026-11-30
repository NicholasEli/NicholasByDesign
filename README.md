# NicholasByDesign

A framework-free site using plain HTML, CSS, and JavaScript. The page contains display-only header, hero, and footer components for a handcrafted v2.

## V2 starting point

The homepage now includes a static e-commerce introduction between the header and footer. The previous
hero, navigation, footer, wireframe, contact form, section markup, animations, and
presentation styles have been removed. The header, hero, and footer follow the reference; other sections have not been recreated.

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

- `index.html`: Page shell, search/social metadata, and slotted header navigation.
- `styles/reset.css`: Browser reset, loaded before the theme.
- `styles/styles.css`: Fonts, palette, preserved variables, and base body styles.
- `scripts/main.js`: Browser JavaScript entry point, ready for future interactions.
- `components/site-header.js`: Native header web component with an open Shadow DOM.
- `styles/site-header.css`: Responsive BEM styling for the header.
- `components/site-hero.js`: Static introduction without slots or interactions.
- `styles/site-hero.css`: Responsive hero composition using shared typography tokens.
- `components/site-footer.js`: Native footer web component with an open Shadow DOM.
- `styles/site-footer.css`: Dark contact row and slotted footer navigation.
- `public/`: Icons, social preview image, crawler files, and other static assets.
- `tools/`: Small Node.js scripts for local preview and copying the publish files.
- `dist/`: Generated static site output, excluded from Git.

## Header component

`<site-header>` exposes exactly three named slots: `work`, `about`, and `contact`.
Supply one `.site-header__nav-link` anchor per slot in `index.html`. The current
anchors have no destinations and use `aria-disabled="true"`. Brand, availability,
Menu, and the sun/moon control are internal to the component.

The header displays **NICHOLASBYDESIGN** and **AVAILABLE FOR WORK**. All controls
are display-only: navigation has no destinations, and Menu/theme buttons are
natively disabled. There are no click handlers, theme changes, menus, animations,
or persistent state. The theme control is always the rightmost element.

The availability badge appears above 768px. Navigation replaces the disabled
Menu control above 1200px. The fixed header is 4rem tall on smaller screens and
5.5rem above 1200px. The hero accounts for this fixed header height.

A deferred classic script registers the component before the browser entry point.
The Shadow DOM loads the shared reset and header stylesheet; fonts and palette
variables inherit from the document. This also supports opening `index.html`
directly without a module server.

## Hero component

`<site-hero>` has an open Shadow DOM and no slots. Its internal content is the
headline **Development that delivers E-Commerce.**, the supplied e-commerce
paragraph, a local portrait placeholder, a disabled **Let’s talk** button, and a
static CAPiTA Snowboards / “Stay Bad Ass” brand block. It has no animations,
transitions, image rotation, active links, event handlers, or booking functionality.
The audit link and booking-duration copy are omitted. The identity line includes
a muted square; the disabled CTA includes a circular arrow icon. Hero supporting
copy uses the base body size and Switzer medium weight rather than the larger
section-body scale.

The mobile reading order is headline/identity, paragraph/button, portrait, and
brand block. Above 768px, the headline sits beside the portrait with supporting
content below. Above 1200px, the headline sits beside the portrait/copy columns.
Nested flex containers, wrapping, and responsive ordering handle this composition; sizes use the shared typography,
quarter-rem increments, and selector-local breakpoints. Content caps at 100rem.

`public/hero-placeholder.svg` is a neutral 4:5 placeholder, not a real portrait.
`public/capita-skull-logo.jpg` is the static skull logo downloaded from the
[supplied Pinterest pin](https://in.pinterest.com/pin/capita-snowboards-skull-logo-png-vector--330029478964293132/). It is displayed as a
brand block, not a testimonial or endorsement. The skull is displayed at 3rem
without a tile, using multiply blending to visually remove its white JPEG ground
on the paper surface. A 1px muted divider matches the reference, as a documented
optical exception to the quarter-rem sizing rule. Both images are served locally.
Edit hero content directly in its component; no attributes or slots are exposed.

## Marquee component

`<site-marquee items="Development,E-Commerce,UI/UX">` renders comma-separated
labels inside its Shadow DOM and updates when the `items` attribute changes.
Empty entries are omitted. All marquee styles live in `styles/site-marquee.css`.
Each list item uses flexbox with a CSS-adjusted `*` separator inside a span.
Two matching lists, each at least as wide as the marquee, scroll by one list
width plus the gap for a continuous loop. The duplicate is hidden from assistive
technology. Reverse playback starts with the preceding copy offscreen to the
left so movement does not reveal an empty leading area. Add the boolean `reverse`
attribute to apply the reverse animation and alternate colors, for example
`<site-marquee items="Brands,Shopify,Small Business" reverse></site-marquee>`.
Remove the attribute to disable reverse; its presence enables it regardless of
its string value. Both attributes can be updated after mounting.

## Footer component

`<site-footer>` exposes exactly three named slots: `work`, `about`, and `contact`.
Supply one `.site-footer__nav-link` anchor per slot in `index.html`. The footer
uses the same Shadow DOM, shared reset, and deferred classic-script approach as
the header. All selectors use BEM; media queries follow each selector's base rule.

The dark footer contains `nicholasbydesign@gmail.com`, LinkedIn and GitHub icons,
then **Based in / Vancouver, Washington**, and Work/About/Contact navigation. It ends immediately after navigation, without
the reference's large callout, booking column, awards, newsletter, legal controls,
copyright, or wordmark. Contact groups stack through 768px and sit side by
side above 768px, wrapping when needed. The footer stays at the bottom through normal flex layout.

Everything remains display-only. Navigation and social anchors have no `href`
and are marked unavailable. Social destinations are retained as inert
`data-destination` attributes for future activation:

- LinkedIn: https://www.linkedin.com/in/nicholasbydesign/
- GitHub: https://github.com/NicholasEli/

Social icon paths use Bootstrap Icons; their MIT license remains in
`public/licenses/bootstrap-icons.txt`.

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
Use flexbox for all page and component layouts; do not use CSS Grid.
Place each selector’s media queries immediately below its base rule in ascending
breakpoint order; do not group unrelated selectors into shared breakpoint blocks.
Use a 16px reference scale with a 100% root font size. CSS lengths use multiples
of 0.25rem, including font sizes, spacing, dimensions, and borders. Percentages
remain appropriate for proportional sizing; unitless ratios and SVG geometry are
not spacing lengths. Do not use `clamp()` or fluid viewport-based sizing.

Base styles cover small screens, including 320px. Prefer changes only above
600px, 768px, and 1200px. The optional thresholds are 480px, 960px, and 1600px,
used only when needed. Always use pixels for media-query thresholds; retain rem
for layout dimensions, spacing, and typography.
Header and footer backgrounds span the viewport; their centered content is capped
at 100rem (1600px), including padding. The reference sizes assume default browser
font settings; rem sizing still respects the visitor's font preference.

Use the checked-in Prettier and EditorConfig settings. VS Code format-on-save is
configured; dependencies, build output, and the lockfile are excluded from formatting.
