# @lafke/tokens

Design tokens for Lafke products. Plain CSS, no JavaScript, no framework dependency.

```css
/* Plain CSS */
@import "@lafke/tokens";
```

For Tailwind CSS v4, the theme already includes the plain variables.

```css
@import "tailwindcss";
@import "@lafke/tokens/theme.css";
```

`@lafke/ui` depends on this package; install it directly in any project that imports
its CSS paths, including the Astro website.

## Markdown styles

`prose.css` styles rendered Markdown or MDX for any HTML. Put the HTML inside an
element with the class `lafke-prose`:

```css
@import "@lafke/tokens/prose.css";
```

```html
<div class="lafke-prose">…</div>
```

It covers headings, paragraphs, links, lists, quotes, rules, code blocks and tables. A code block
shows its language from `data-language` on the `<pre>`. It needs no JavaScript and no framework.

## Tailwind v4 reference

`variables.css` owns all values. `theme.css` imports it and maps names with `@theme inline`.
The same CSS works in Astro with the Tailwind Vite plugin. No React or UI package is needed.
See Foundations → Tokens in Storybook for the complete variable list and computed scales.

Zinc and brand scales are primitives. Use semantic roles in product UI. Reserve brand blue
for actions, links, selection and focus. Use a neutral canvas around white content, 0–6px
corners and thin dividers. Use feedback colors only for meaningful states.

At the default root size, `--lafke-control-sm`, `--lafke-control-md` and `--lafke-control-lg`
give 28, 36 and 44px controls. Fields use medium. `--lafke-row-height` gives 42px table
rows that can grow with content. Coarse pointers use 36, 44 and 48px controls and 48px rows.
Override these properties together on a container for local density changes.

| Purpose             | Utility examples and available names                                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Actions             | `bg-lafke-primary`, `hover:bg-lafke-primary-hover`, `active:bg-lafke-primary-active`, `text-lafke-on-primary`, `outline-lafke-focus`                                     |
| Containers          | `bg-lafke-surface`, `bg-lafke-surface-muted`, `border-lafke-line`, `bg-lafke-backdrop`, `border-lafke-divider-inverse`                                                   |
| Interactions        | `bg-lafke-surface-hover`, `bg-lafke-surface-active`, `bg-lafke-surface-selected`, `bg-lafke-surface-disabled`                                                            |
| Boundaries          | `bg-lafke-canvas`, `border-lafke-control-line`, `border-lafke-line-hover`, `border-lafke-line-strong`                                                                    |
| Contrast            | `bg-lafke-inverse`, `text-lafke-inverse-muted`, `bg-lafke-critical`                                                                                                      |
| Text                | `text-lafke-default`, `text-lafke-muted`, `text-lafke-disabled`                                                                                                          |
| Feedback            | `text-lafke-danger`, `bg-lafke-danger-subtle`. The same pair exists for info, success and warning. Also danger-hover and warning-solid.                                  |
| Code                | `bg-lafke-code-highlight`, `text-lafke-code-highlight-text`, `text-lafke-code-warning-text`, `text-lafke-code-success-text`                                              |
| Artwork             | `bg-lafke-brand-50` through `bg-lafke-brand-950`, badge-navy, badge-flat and badge-flat-dark                                                                             |
| Layout              | Use Tailwind spacing directly, including `gap-2`, `px-1.5`, `h-11` and `size-6`.                                                                                         |
| Corners and shadows | `rounded-xs` through `rounded-2xl`, `shadow-(--lafke-shadow-md)`, `shadow-(--lafke-shadow-lg)`, `shadow-(--lafke-shadow-xl)`, `shadow-(--lafke-shadow-thumb)`            |
| Typography          | `font-lafke-sans`, `font-lafke-mono`, `text-xs` through `text-4xl` with paired line heights, `tracking-tight`, `tracking-wider`                                          |
| Motion              | `ease-in`, `ease-out`, `ease-in-out`, `ease-lafke-sheet`, `duration-150`, `animate-spin`, `animate-lafke-progress`, `animate-lafke-marquee-x`, `animate-lafke-marquee-y` |

Component typography, radii, tracking and standard easing follow Tailwind. Spacing uses Tailwind’s `--spacing` (0.25rem by default). At a 16px root this matches the 4px `--lafke-spacing` used by plain CSS and prose. Changing the root size or Tailwind theme can change component dimensions and type. The plain CSS variables remain available for prose and non-Tailwind projects.

Colors work across background, text, border, outline, fill and stroke utilities. Prefer the role
over a brand shade. To theme an area, override the existing properties after the import.

```css
[data-theme="contrast"] {
  --lafke-surface: var(--lafke-zinc-950);
  --lafke-text: var(--lafke-zinc-50);
  --lafke-border: var(--lafke-zinc-300);
}
```

This example changes three roles. A complete dark theme also needs interactive, disabled, feedback
and focus colors. Put the attribute on html to include portaled content.

### Migration

The old theme assigned global Tailwind defaults. Move `bg-brand-600` to `bg-lafke-primary` for
actions, `bg-muted` to `bg-lafke-surface-muted`, `text-disabled` to `text-lafke-disabled` and
`text-danger` to `text-lafke-danger`. Use `font-lafke-sans`, `text-sm`, `rounded-md`
and `shadow-(--lafke-shadow-lg)` with the default Tailwind scale. Standard Tailwind names now retain the
application's defaults. Existing `--lafke-*` properties and plain CSS imports remain available.
