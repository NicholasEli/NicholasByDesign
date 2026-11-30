# Project Instructions

## General

- Read `README.md` before making changes and update it when behavior or setup changes.
- Use plain HTML, CSS, and JavaScript. Keep the site framework-free.
- Use `snake_case` for application variables and helper functions. Use PascalCase for components and classes.
- Preserve external API property names and library-required signatures.
- Add file-level JSDoc to every maintained JavaScript/TypeScript source file and JSDoc to every function. JSON, Markdown, tool-owned declarations, and generated files are exempt.
- Pass function parameters as an object. Framework handlers, callbacks, and library-required signatures are exempt.
- Prefer early returns or separate `if` statements over `else` and `else if`.
- Do not nest ternary operators. Each ternary must have only two outcomes.
- Use explicit return values. Use `null` for an intentional empty value, except where a library requires another return contract.
- Preserve existing environment URLs, connection settings, and commented environment alternatives unless the user requests changing them.

## Import Order

Separate applicable import groups with a blank line:

1. Node.js built-ins for development tools
2. Third-party packages
3. Components
4. Data
5. API
6. Helpers, with `theme_variables` last when present
7. Styles

## CSS / Styling

- Use BEM (`block__element--modifier`) class names.
- Reuse the shared section heading/body styles and body typography tokens for new sections. Treat current user-adjusted typography as the source of truth; do not introduce separate title/body font scales unless requested.
- Write mobile-first CSS: put the smallest-screen layout in base declarations and add larger-screen enhancements with ascending pixel-based media-query breakpoints.
- Use a 16px reference scale (`1rem = 16px` at the browser's default font size). Keep the root font size at 100% to respect browser preferences.
- Use rem lengths in multiples of `0.25rem` for typography, spacing, dimensions, offsets, borders, and effects; zero is allowed. Use percentages for proportional sizing and viewport units only for full-viewport sizing. Unitless ratios, font weights, SVG geometry/strokes, and color values are not spacing lengths.
- Do not use `clamp()` or viewport-based fluid typography/spacing. Change fixed rem values at explicit breakpoints.
- Optical hairline dividers may use `1px` when explicitly requested to match the reference; document the exception beside the declaration. Keep other layout and typography lengths on the quarter-rem scale.
- Base styles cover the smallest screens (including 0–320px) and continue until overridden. Always use pixels, never rem or em, for media-query thresholds. Prefer only `@media (width > 600px)`, `(width > 768px)`, and `(width > 1200px)`. Use additional thresholds at 480px, 960px, or 1600px only when the layout requires them. Do not add empty or unnecessary breakpoints.
- Cap shared content containers at `100rem` (1600px), center them, and keep header/footer backgrounds full-width.
- Reserve `max-width` media queries for a specific bounded or small-screen-only exception, and document why a mobile-first override cannot express it cleanly.
- `max-width` sizing properties remain appropriate for content containers, readable line lengths, and responsive media; this breakpoint preference does not prohibit those size constraints.
- Use this CSS property order:
  1. `width` / `height`
  2. Positioning, including `position`, `top`, `right`, `bottom`, `left`, and `z-index`
  3. `transform`
  4. Display and layout using flexbox
  5. `margin` / `padding`
  6. Font and text styles
  7. Background styles
  8. `overflow`
  9. `transition`
  10. `animation`
- Place each selector’s media queries immediately after its base rule, before the next selector. Keep breakpoints in ascending order within that selector’s group. Do not combine unrelated selectors into shared breakpoint blocks at the end of a stylesheet.
- Use flexbox for page and component layouts. Do not use CSS Grid (`display: grid`, `inline-grid`, or `grid-*` properties). Use nested flex containers, wrapping, and responsive ordering for multi-column compositions.

## Formatting and Generated Files

- Use the checked-in Prettier and EditorConfig settings: 100-column width, two spaces, single quotes, no trailing commas, semicolons, and parenthesized arrow parameters.
- Run `npm run format` to format maintained files and `npm run format:check` to check them. VS Code format-on-save is configured in `.vscode/settings.json`.
- Infer the parser from each file so HTML, JavaScript, JSON, and Markdown use their correct parsers; do not globally force Babel.
- Follow `.prettierignore` so formatting does not rewrite dependencies, build output, or lockfiles.
- Run `npm run check` and `npm run build` for source changes.
