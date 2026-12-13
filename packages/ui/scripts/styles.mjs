import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import postcss from "postcss";
import { transform } from "lightningcss";

// Flatten only local imports. Package imports must resolve relative to the installed UI.
const components = readFileSync("src/styles.css", "utf8").replace(/@import "(.+)";/g, (_, file) =>
  readFileSync("src/" + file, "utf8"),
);
writeFileSync("dist/components.css", components);
writeFileSync(
  "dist/tailwind.css",
  `@import "@lafke/tokens/theme.css";
@import "@lafke/tokens/prose.css";
@import "./components.css" layer(utilities);
@source "./**/*.js";
`,
);

// No Preflight or application scan. Keep generic selectors like .flex local to Lafke elements.
writeFileSync(
  "dist/input.css",
  `@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/utilities.css" layer(utilities) source(none);
@import "./tailwind.css";
`,
);
const css = postcss.parse(
  execFileSync("tailwindcss", ["-i", "dist/input.css"], { encoding: "utf8" }),
);
rmSync("dist/input.css");
const scope = ':where([class^="lafke-"], [class*=" lafke-"])';
css.walkAtRules("layer", (layer) => {
  if (layer.params === "utilities")
    for (const rule of layer.nodes ?? []) {
      if (rule.type === "rule" && !rule.selector.startsWith(".lafke-"))
        rule.selector = scope + rule.selector;
    }
  if (layer.params === "properties")
    layer.walkRules((rule) => {
      rule.selector = scope;
    });
  if (layer.params === "theme")
    layer.walkRules((rule) => {
      if (rule.selector.includes(":root")) rule.selector = scope;
    });
});
writeFileSync(
  "dist/styles.css",
  transform({
    filename: "styles.css",
    code: Buffer.from(css.toString()),
    minify: true,
    targets: { safari: 0x100400 },
  }).code,
);
