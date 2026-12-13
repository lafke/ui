# Lafke UI

A shared design system and reusable UI components for Lafke products.

| Package                            | What it is                                                |
| ---------------------------------- | --------------------------------------------------------- |
| [`@lafke/tokens`](packages/tokens) | CSS design tokens, Tailwind v4 theme and Markdown styles. |
| [`@lafke/ui`](packages/ui)         | React 19 components. Tailwind v4 and standalone CSS.      |
| [`apps/storybook`](apps/storybook) | Component catalog and visual reference.                   |

Storybook → Product → Workspace shows the security dashboard, findings list, advisory details,
package details, project settings and scan results. Use these examples for layout, density and
navigation. The [token reference](packages/tokens/README.md) covers state colors and control
sizes, and the [UI guide](packages/ui/README.md) covers typography and composition.

## Use

```bash
npm install @lafke/ui react react-dom @fontsource-variable/inter @fontsource/ibm-plex-mono
```

```tsx
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@lafke/ui/styles/standalone";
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

The standalone import includes the tokens and compiled utilities without Preflight.
The existing `@lafke/ui/styles.css` path loads the same file.

For Tailwind CSS v4, omit the standalone import and add these lines to the application stylesheet.

```css
@import "tailwindcss";
@import "@lafke/ui/styles/tailwind";
```

Lafke registers the installed JavaScript as a source. Import React components from
`@lafke/ui` or directly from `@lafke/ui/components/button` and other component folders.
See the [React guide](packages/ui/README.md) for `cn`, `buttonVariants` and class overrides.
The [token reference](packages/tokens/README.md) covers semantic utilities and migration from
the previous unprefixed theme. Tailwind defaults now belong to the application.

The example loads Inter Variable and IBM Plex Mono to match Storybook. You can also host the fonts yourself. Icons come from [Lucide](https://lucide.dev) (`lucide-react`), which is a dependency of `@lafke/ui`.

For projects without React, install `@lafke/tokens` directly. In an Astro project with Tailwind v4, use the following stylesheet.

```css
@import "tailwindcss";
@import "@lafke/tokens/theme.css";
```

## Components

90 component folders, every one shown in Storybook.

| Group        | Components                                                                                                                                                                                                                                                                                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions      | CopyButton, Button, ButtonGroup, IconButton, ToggleButton                                                                                                                                                                                                                                                                                                  |
| Forms        | FilterBuilder, KeyValueInput, InputGroup, Field, TextField, PasswordField, PasswordStrength, Textarea, WysiwygEditor, TransferList, NumberInput, Select, Combobox, MultiSelect, TagInput, DatePickerField, TimePickerField, ColorPickerField, OtpInput, Checkbox, Radio, Switch, Slider, RangeSlider, Rating, Calendar, FileUpload, FormLabel, SearchField |
| Navigation   | Sidebar, Tabs, SegmentedControl, Breadcrumb, Pagination, Stepper, DropdownMenu, Toolbar, TreeView                                                                                                                                                                                                                                                          |
| Feedback     | Alert, Banner, Toast, Progress, Spinner, Skeleton, EmptyState                                                                                                                                                                                                                                                                                              |
| Overlay      | Dialog, AlertDialog, Drawer, Popover, Tooltip, HoverCard, CommandPalette                                                                                                                                                                                                                                                                                   |
| Data display | DescriptionList, StatusBadge, Badge, SeverityBadge, Chip, Avatar, AvatarGroup, Card, ListItem, DataTable, Flow, Timeline, ChatBubble, ChatList, Marquee, Statistic, Accordion, Collapsible, CodeBlock, LogViewer, DiffViewer, KeyboardKey                                                                                                                  |
| Security     | SecretField, SeverityBar, FindingCard, FindingRow, FixCommand, SourceSnippet, VersionChange, ScanProgress, DriftDiff                                                                                                                                                                                                                                       |
| Typography   | Prose, ProsePre                                                                                                                                                                                                                                                                                                                                            |
| Brand        | Logo, BrandBadge                                                                                                                                                                                                                                                                                                                                           |
| Layout       | AppShell, Separator, ScrollArea, ResizablePanels                                                                                                                                                                                                                                                                                                           |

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

Both UI style entries include the Markdown styles. For HTML without the UI package, import the prose stylesheet directly.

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
pnpm build          # Storybook imports the built UI package
pnpm storybook      # http://localhost:6006
pnpm typecheck && pnpm test && pnpm format:check && pnpm build-storybook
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
then wait for CI to pass before tagging the release commit.

```bash
version=$(node -p "require('./packages/ui/package.json').version")
git tag "v$version" && git push origin "v$version"
```

`.github/workflows/release.yml` verifies the tag, builds, and publishes to npm through
[trusted publishing](https://docs.npmjs.com/trusted-publishers) (GitHub OIDC). No npm token is
stored. One-time setup on npmjs.com, for **each** package: _Settings → Trusted Publisher →
GitHub Actions_ with organization `lafke`, repository `ui`, workflow `release.yml` and
environment `npm`. npm attaches provenance automatically for this public repository.

Once both packages are published, the workflow creates the GitHub release. Its notes are the
commit subjects since the previous tag, grouped by type; `scripts/release-notes.sh v0.4.0`
prints them for a local tag.

## License

Apache-2.0
