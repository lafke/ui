# @lafke/tokens

Design tokens for Lafke products. Plain CSS, no JavaScript, no framework dependency.

```css
/* any project */
@import "@lafke/tokens";

/* Tailwind CSS 4 */
@import "tailwindcss";
@import "@lafke/tokens/theme.css";
```

`@lafke/ui` depends on this package; install it directly only for projects that do not use
the React components, such as the Astro website.

## Markdown styles

`prose.css` styles rendered Markdown or MDX to match the Figma design. Put the HTML inside an
element with the class `lafke-prose`:

```css
@import "@lafke/tokens/prose.css";
```

```html
<div class="lafke-prose">…</div>
```

It covers headings, paragraphs, links, lists, quotes, rules, code blocks and tables. A code block
shows its language from `data-language` on the `<pre>`. It needs no JavaScript and no framework.
