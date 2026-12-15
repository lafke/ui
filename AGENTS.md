# AGENTS.md

Instructions for AI coding agents working in this repository. Humans: read
[README.md](README.md), which this file builds on. If the two disagree, README.md wins; if a
user's request disagrees with this file, the user wins.

## Project

`lafke/ui` is the design system for Lafke products: `@lafke/tokens` (CSS tokens and Markdown
styles) and `@lafke/ui` (React components), documented in Storybook. pnpm workspace, TypeScript,
React 19, Vite library mode, Base UI for complex widgets, Lucide for icons. Both packages are
published to npm by `release.yml` through OIDC trusted publishing; there is no npm token and no
GitHub Packages. The repository is public.

Other Lafke repositories: `lafke/brand` (logos, the source of `Logo`), `lafke/brand-kit` (the
badges, the source of `BrandBadge`) and `lafke/website`. Read them when needed; do not edit
them from here.

## Layout

- `packages/tokens/src`: `variables.css` (plain `--lafke-*` custom properties), `theme.css`
  (namespaced aliases in Tailwind 4 `@theme inline`), `prose.css` (the `.lafke-prose` Markdown styles) and
  `index.css`.
- `packages/ui/src/components/<name>/`: `<name>.tsx`, `<name>.test.tsx` and
  `index.ts`. Export new components from `src/index.ts`. `src/utils/` holds `cn`, shared slot classes, `hotkey` and
  `use-copy`. `scripts/styles.mjs` in the UI
  package builds the Tailwind and standalone entries after Vite emits the ESM files.
- `apps/storybook`: `stories/` has one story file per component. `.storybook/preview.ts` sets
  the fonts, the stylesheet and the viewports. `public/_headers` holds the cache headers that
  Cloudflare Workers serves with the built Storybook.
- `scripts/`: `sync-logo.mjs` and `sync-badges.mjs` generate the artwork data, `publish.sh`
  publishes to npm and `release-notes.sh` writes the notes of the GitHub release.
- `wrangler.jsonc`: the Workers static assets configuration for the Storybook deploy.

Generated files, never edit them by hand or redraw their artwork; change the source repository
and re-run the script:

- `components/logo/logo-data.ts` from `../brand/assets`: `node scripts/sync-logo.mjs`.
- `components/brand-badge/badge-data.ts` from `../brand-kit/badges`: `node scripts/sync-badges.mjs`.

## Commands

Run these from the repository root. CI runs the same checks, so a failure here is a failure there.

```bash
pnpm install
pnpm format:check             # `pnpm format` fixes it
pnpm build                    # builds both packages
pnpm typecheck
pnpm test
pnpm build-storybook
pnpm storybook                # http://127.0.0.1:6006
```

## Before you commit

Do not hand a failure to CI. Run the checks above, fix everything they report, and only then
commit. Do not pipe a check into `tail` or `grep` and read only its last line: the pipe hides the
exit code. A visual change also needs a look in Storybook at the component and at the states it
touches (hover, focus, disabled, a narrow viewport). If a check cannot run (no network, missing
tool), say so in your final message instead of committing as if it passed.

## Design rules

- Values come from the Figma design (Lafke brand file, "Web UI Components"). Read it with the
  Figma MCP tools. Do not add Figma files, exports or `figma.config.json` to this repository, and
  do not mention Figma in the README, package docs or code comments.
- Icons come from `lucide-react`. Do not hand-draw SVG icons. The wordmark and the badges come
  from the brand repositories through the generated data files above.
- Use Tailwind v4 utilities. Start with Button, Field, Dialog, Select, SeverityBadge, FindingCard,
  SourceSnippet and DriftDiff for the corresponding tasks. Preserve their roles and keyboard behavior.
- Use `bg-lafke-surface text-lafke-default border-lafke-line` on containers, `text-lafke-muted`
  for supporting text, `bg-lafke-primary text-lafke-on-primary` for actions and
  `bg-lafke-danger-subtle text-lafke-danger` for errors. See packages/tokens/README.md for the scale.
- Write complete class strings in typed maps with `satisfies Record<Variant, string>`.
  Pass consumer className last to `cn`. Use `buttonVariants` for button-styled links.
  Keep a stable `lafke-*` class on every element using utilities for standalone scoping.
- Keep component styles in TSX. Use named groups, peers and arbitrary variants for nested
  selectors and pseudo-elements. Keep shared keyframes and prose in `@lafke/tokens`.
  Check both style entries with and without Preflight.
  Never rely on a global reset. Do not import CSS from JavaScript entries.
- State goes in `data-*` attributes (`data-tone`, `data-size`), styled with Tailwind variants.
- Simple components are hand-written. Dialogs, selects, comboboxes and the like wrap Base UI.
- A component takes a `className` for its root element. Every interactive one needs a visible
  `:focus-visible` ring and a test for its accessible name or role.
- Popups animate with the separate `scale`, `translate` and `opacity` properties and Base UI's
  `data-starting-style` and `data-ending-style`, not with `transform`. Reuse `popupMotion` for anchored panels, respect `data-instant` and provide reduced-motion styles.

## Tailwind scales

The tokens follow Tailwind's scales, so a page built with Tailwind and this library agree.
Use standard Tailwind classes for matching scales, including `tracking-wider`, `duration-150`, `ease-in-out` and `animate-spin`. Define Lafke-specific values in `variables.css` and reference them from namespaced aliases in `theme.css`.
Use `gap-3`, `p-4`, `rounded-md`, `font-lafke-sans`, `text-sm`
and `shadow-(--lafke-shadow-lg)`. Extend the merge configuration and tests for new ambiguous names.

- Use paired Tailwind text sizes such as `text-sm`, or `text-xs/5` for a different line height. Plain CSS and prose use `--lafke-text-xs` to `--lafke-text-4xl` and
  `--lafke-text-<size>--line-height`. No `px` font sizes. A leading of 24px or 28px for reading
  text is written as `calc(var(--lafke-spacing) * 6)` or `* 7`.
- Use standard Tailwind spacing classes such as `gap-3`, `px-1.5` and `h-11`. Use `var(--spacing)` in arbitrary calculations. Plain tokens and prose retain `--lafke-spacing`. This holds
  for `gap`, `padding`, `margin`, and for widths, heights and offsets up to 64px. 1px hairlines
  stay `1px`; larger layout widths stay in `px`.
- Use neutral surfaces and separators for lists. Reserve blue for actions, links, selection
  and focus. Use `bg-lafke-surface-hover`, `bg-lafke-surface-selected` and
  `bg-lafke-surface-disabled` for their respective states. Match field, checkbox and radio borders to secondary
  buttons with `border-lafke-line-strong`. Use `border-lafke-control-line` in higher-contrast mode.
- Match controls with `h-(--lafke-control-md)` or the sm and lg variants. Use `tabular-nums`
  for comparisons and `font-lafke-mono` for code. See Product → Workspace in Storybook.
- Prefer square corners through `rounded-md` and reserve shadows for overlays. Shadows are `--lafke-shadow-md`, `-lg`
  and `-xl`, and use the Tailwind utilities `ease-in`, `ease-out`, `ease-in-out`, plus `ease-lafke-sheet` for the drawer
  curve. Never use the CSS keywords `ease` or `ease-out`: they are different curves.
- Durations are 75, 100, 150, 200, 300, 500, 700 or 1000ms.
- Breakpoints are 40rem, 48rem, 64rem, 80rem and 96rem. `z-index` stays between 0 and 50.
- Colors come from tokens. A new color gets a variable and a theme alias, not a hex value in a
  component. `#fff` is allowed.
- A change to a token value is a visible change in every product. Use `refactor` or `feat`, never
  `chore`, and name what changed in the subject.

## Storybook

Every component has a story file, with a story for each variant and argTypes for its props. Story decorators use `width: "100%"` with a `maxWidth`, so the story
shrinks in the Viewport toolbar, which follows the Tailwind breakpoints. The Viewport toolbar
only shows on a story page, not on a Docs page.

The Storybook is deployed by Cloudflare Workers Builds from `main`, as static assets. There is no
GitHub workflow for it. The build command is
`pnpm install --frozen-lockfile && pnpm build && pnpm build-storybook`, and the deploy command is
`npx wrangler deploy`.

## Code style

- Match the surrounding code: naming, comment density, idiom. Comments explain why.
- Keep changes small and focused. No drive-by refactors.
- Write the name `Lafke` with a capital L in prose, and lowercase `lafke` only for code,
  commands, package names and URLs. The README title is `# Lafke UI`.
- Keep dependencies few and commit `pnpm-lock.yaml` with every change.
- Code, comments, commit messages, and everything published to GitHub are in English.
- Every commit message follows Conventional Commits with no scope, is all lowercase, and is 30
  to 55 characters long, counting the whole subject line (e.g.
  `fix: center the select arrow in its trigger`). A commit has a subject line only: no body and
  no trailer. Check the length before committing: `printf '%s' "<subject>" | wc -c` must print
  30 to 55.

## Releasing

1. Set the same `version` in `packages/tokens/package.json` and `packages/ui/package.json`.
   Before 1.0 a breaking or visible change raises the minor number and a fix the patch number.
2. Commit it as `chore: release vX.Y.Z of tokens and ui`, push `main` and wait for CI to pass.
3. Tag that commit with a lightweight tag and push it:

```bash
git tag vX.Y.Z && git push origin vX.Y.Z
```

`release.yml` checks that the tag points at the current `main` commit and matches both package
versions, builds, and publishes through OIDC in the `npm` environment. It then creates the GitHub
release with notes that `scripts/release-notes.sh` writes from the commit subjects. `publish.sh`
skips a version that already exists. Never move a tag after it has been pushed, and never rewrite
`main` before the tag: the npm provenance of a release names its commit. A package needs a trusted
publisher on npmjs.com for this repository and for `release.yml` before its first OIDC release.
