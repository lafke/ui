# Lafke UI

A shared design system and reusable UI components for Lafke products.

| Package                            | What it is                                                         |
| ---------------------------------- | ------------------------------------------------------------------ |
| [`@lafke/tokens`](packages/tokens) | Colors, typography and radius as CSS. No JavaScript, no framework. |
| [`@lafke/ui`](packages/ui)         | React 19 components. Ships one prebuilt stylesheet.                |
| [`apps/storybook`](apps/storybook) | Component catalog and visual reference.                            |

## Use

```bash
npm install @lafke/ui react react-dom
```

```tsx
import "@fontsource-variable/inter";
import "@lafke/ui/styles.css";
import { Button, SeverityBadge } from "@lafke/ui";

export function App() {
  return (
    <>
      <SeverityBadge severity="high" />
      <Button>Run scan</Button>
    </>
  );
}
```

`@lafke/ui/styles.css` is plain CSS built from the tokens, so the app does not need Tailwind.
Load Inter Variable yourself; the library only names the font family. Icons come from [Lucide](https://lucide.dev) (`lucide-react`), which is a dependency of `@lafke/ui`.

Projects without React, such as the Astro website, use the tokens alone:

```css
@import "tailwindcss";
@import "@lafke/tokens/theme.css";
```

## Components

68 component folders, every one shown in Storybook.

| Group        | Components                                                                                                                                                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Actions      | Button, ButtonGroup, IconButton, ToggleButton                                                                                                                                                                                                    |
| Forms        | TextField, PasswordField, Textarea, NumberInput, Select, Combobox, MultiSelect, DatePickerField, TimePickerField, ColorPickerField, OtpInput, Checkbox, Radio, Switch, Slider, RangeSlider, Rating, Calendar, FileUpload, FormLabel, SearchField |
| Navigation   | Tabs, SegmentedControl, Breadcrumb, Pagination, Stepper, DropdownMenu, Toolbar, TreeView                                                                                                                                                         |
| Feedback     | Alert, Banner, Toast, Progress, Spinner, Skeleton, EmptyState                                                                                                                                                                                    |
| Overlay      | Dialog, AlertDialog, Drawer, Popover, Tooltip, HoverCard, CommandPalette                                                                                                                                                                         |
| Data display | Badge, SeverityBadge, Chip, Avatar, AvatarGroup, Card, ListItem, DataTable, Timeline, Statistic, Accordion, CodeBlock, KeyboardKey                                                                                                               |
| Security     | FindingCard, FindingRow, FixCommand, SourceSnippet, VersionChange, ScanProgress, DriftDiff                                                                                                                                                       |
| Typography   | Prose, ProsePre                                                                                                                                                                                                                                  |
| Brand        | Logo, BrandBadge                                                                                                                                                                                                                                 |
| Layout       | Separator, ScrollArea, ResizablePanels                                                                                                                                                                                                           |

Simple ones are written here; anything with focus handling, popups or keyboard behavior builds on
[Base UI](https://base-ui.com). Icons are [Lucide](https://lucide.dev).

`Logo` is the `lafke` wordmark from the brand repository, in the Visual Center version by default
(`variant="original"` for the unadjusted artwork). The path data is generated, not drawn: run
`node scripts/sync-logo.mjs` after the brand files change.

`BrandBadge` draws the "Powered by Lafke" and "Scanned by Lafke" badges of the
[brand kit](https://github.com/lafke/brand-kit). The kit's nine styles differ only in their colors,
so the component keeps the artwork once per layout and sets the colors in CSS, instead of one SVG
per style. Its data is generated too: run `node scripts/sync-badges.mjs` after the brand kit changes.
The script fails if a style's artwork or colors no longer match.

### Markdown styles

The Markdown styles (headings, lists, quotes, code blocks, tables) is available two ways.

```css
/* Any page, with or without React */
@import "@lafke/tokens/prose.css";
```

```html
<div class="lafke-prose">…rendered Markdown or MDX…</div>
```

```tsx
// React: Prose adds the class, and ProsePre gives code blocks a Copy button
import { Prose, proseComponents } from "@lafke/ui";

<Prose>
  <Markdown components={proseComponents}>{text}</Markdown>
</Prose>;
```

The CSS styles elements placed directly inside `.lafke-prose`. A quote is plain body text with a bar;
it only gets the large italic style when it is written as a quote and its source (two paragraphs),
or has `class="lafke-quote"`. A code block takes its language label
from `data-language` on the `<pre>`.

## Develop

```bash
pnpm install
pnpm storybook      # http://localhost:6006
pnpm build && pnpm typecheck && pnpm test && pnpm format:check
```

## Storybook

Storybook is a static site served by a Cloudflare Worker with static assets, like the website
(see `wrangler.jsonc`). Cloudflare Workers Builds builds and deploys it on every push to `main`;
no GitHub Actions workflow is involved. In the Cloudflare dashboard, create a Worker named
`lafke-ui` from this repository (_Workers & Pages → Create → Import a repository_) and set:

| Setting        | Value                                                                  |
| -------------- | ---------------------------------------------------------------------- |
| Build command  | `pnpm install --frozen-lockfile && pnpm build && pnpm build-storybook` |
| Deploy command | `npx wrangler deploy`                                                  |
| Root directory | `/`                                                                    |
| Custom domain  | `ui.lafke.dev`, under the Worker's _Settings → Domains & Routes_       |

To deploy from your machine: `pnpm deploy`. To look at the built site locally: `pnpm cf:preview`.

## Release

Both packages share one version. Bump `version` in `packages/*/package.json`, merge to `main`,
then push a matching tag:

```bash
git tag v0.1.1 && git push origin v0.1.1
```

`.github/workflows/release.yml` verifies the tag, builds, and publishes to npm through
[trusted publishing](https://docs.npmjs.com/trusted-publishers) (GitHub OIDC). No npm token is
stored. One-time setup on npmjs.com, for **each** package: _Settings → Trusted Publisher →
GitHub Actions_ with organization `lafke`, repository `ui`, workflow `release.yml` and
environment `npm`. A package must exist before it can have a trusted publisher, so publish
`0.1.0` of each once from a maintainer's machine (`npm publish --access public`).

npm attaches provenance automatically only for public repositories. While this repository is
private, packages publish without it.

## License

Apache-2.0
