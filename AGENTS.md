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
- Write mobile-first CSS: put the smallest-screen layout in base declarations and add larger-screen enhancements with ascending `@media (min-width: ...)` breakpoints.
- Reserve `max-width` media queries for a specific bounded or small-screen-only exception, and document why a mobile-first override cannot express it cleanly.
- `max-width` sizing properties remain appropriate for content containers, readable line lengths, and responsive media; this breakpoint preference does not prohibit those size constraints.
- Use this CSS property order:
  1. `width` / `height`
  2. Positioning, including `position`, `top`, `right`, `bottom`, `left`, and `z-index`
  3. `transform`
  4. Display and layout, preferring flexbox where practical
  5. `margin` / `padding`
  6. Font and text styles
  7. Background styles
  8. `overflow`
  9. `transition`
  10. `animation`
- Place each selector’s media queries immediately after its base rule, before the next selector. Keep breakpoints in ascending order within that selector’s group. Do not combine unrelated selectors into shared breakpoint blocks at the end of a stylesheet.
- Prefer flexbox unless another layout pattern is clearly better suited.

## Formatting and Generated Files

- Use the checked-in Prettier and EditorConfig settings: 100-column width, two spaces, single quotes, no trailing commas, semicolons, and parenthesized arrow parameters.
- Run `npm run format` to format maintained files and `npm run format:check` to check them. VS Code format-on-save is configured in `.vscode/settings.json`.
- Infer the parser from each file so HTML, JavaScript, JSON, and Markdown use their correct parsers; do not globally force Babel.
- Follow `.prettierignore` so formatting does not rewrite dependencies, build output, or lockfiles.
- Run `npm run check` and `npm run build` for source changes.
